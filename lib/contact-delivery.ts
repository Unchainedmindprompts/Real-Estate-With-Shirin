import { createHash } from 'node:crypto'
import { BASE_URL, BRAND_NAME, EMAIL } from './business.ts'
import { EMAIL_PATTERN, isSolicitationSpam, validateInquiry } from './inquiry-validation.ts'

const MIN_HUMAN_ELAPSED_MS = 800

const MAX_BODY_BYTES = 24_000
const WINDOW_MS = 10 * 60 * 1000
const MAX_ATTEMPTS = 5
const MAX_BUCKETS = 5_000
const buckets = new Map<string, { count: number; expiresAt: number }>()

const PROBLEM_TITLES: Record<number, { slug: string; title: string }> = {
  400: { slug: 'invalid-inquiry', title: 'Invalid Inquiry Input' },
  403: { slug: 'forbidden-origin', title: 'Origin Not Allowed' },
  413: { slug: 'payload-too-large', title: 'Inquiry Payload Too Large' },
  415: { slug: 'unsupported-media-type', title: 'Unsupported Content-Type' },
  429: { slug: 'rate-limit-exceeded', title: 'Rate Limit Exceeded' },
  502: { slug: 'upstream-delivery-error', title: 'Upstream Delivery Unconfirmed' },
  503: { slug: 'inquiry-service-unavailable', title: 'Inquiry Service Unavailable' },
}

function reply(
  status: number,
  error: string,
  opts?: { retryAfter?: number; field?: string },
) {
  const meta = PROBLEM_TITLES[status] ?? { slug: 'inquiry-error', title: 'Inquiry Error' }
  return Response.json(
    {
      ok: false,
      type: `${BASE_URL}/problems/${meta.slug}`,
      title: meta.title,
      status,
      detail: error,
      error,
      ...(opts?.field ? { field: opts.field } : {}),
    },
    {
      status,
      headers: {
        'Content-Type': 'application/problem+json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...(opts?.retryAfter ? { 'Retry-After': String(opts.retryAfter) } : {}),
      },
    },
  )
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  const bareApex = BASE_URL.replace('://www.', '://')
  const allowed = new Set([BASE_URL, bareApex])
  if (process.env.VERCEL_URL) allowed.add(`https://${process.env.VERCEL_URL}`)
  if (process.env.VERCEL_BRANCH_URL) allowed.add(`https://${process.env.VERCEL_BRANCH_URL}`)
  return allowed.has(origin)
}

async function readBody(request: Request): Promise<unknown> {
  const length = request.headers.get('content-length')
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES)) {
    throw new RangeError('Body too large')
  }
  if (!request.body) throw new SyntaxError('Missing body')
  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let lengthRead = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      lengthRead += value.byteLength
      if (lengthRead > MAX_BODY_BYTES) {
        await reader.cancel()
        throw new RangeError('Body too large')
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  const bytes = new Uint8Array(lengthRead)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
}

// Bounded, best-effort per-instance safeguard, paired with platform WAF protections.
function rateLimit(request: Request, contactIdentity: string): number {
  const now = Date.now()
  for (const [key, bucket] of buckets) if (bucket.expiresAt <= now) buckets.delete(key)
  const ip =
    process.env.VERCEL === '1'
      ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
      : 'local'
  const keys = [`ip:${ip}`, `contact:${contactIdentity.toLowerCase()}`].map((value) =>
    createHash('sha256').update(value).digest('hex'),
  )
  for (const key of keys) {
    const bucket = buckets.get(key)
    if (bucket && bucket.count >= MAX_ATTEMPTS) {
      return Math.max(1, Math.ceil((bucket.expiresAt - now) / 1000))
    }
    if (!bucket && buckets.size >= MAX_BUCKETS) return 60
  }
  for (const key of keys) {
    const bucket = buckets.get(key)
    if (bucket) bucket.count++
    else buckets.set(key, { count: 1, expiresAt: now + WINDOW_MS })
  }
  return 0
}

function identifyInvalidField(input: unknown): string | undefined {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return undefined
  const data = input as Record<string, unknown>
  if (typeof data.name !== 'string' || !data.name.trim() || data.name.trim().length > 100) {
    return 'name'
  }
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const phone = typeof data.phone === 'string' ? data.phone.trim() : ''
  if (!email && !phone) return 'email'
  if (email && !EMAIL_PATTERN.test(email)) return 'email'
  if (typeof data.helpType !== 'string' || !data.helpType.trim()) return 'helpType'
  return undefined
}

export async function handleContact(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return reply(403, 'Please send your inquiry from the contact page on this website.')
  }
  const secFetchSite = request.headers.get('sec-fetch-site')?.trim().toLowerCase()
  if (
    secFetchSite &&
    secFetchSite !== 'same-origin' &&
    secFetchSite !== 'same-site' &&
    secFetchSite !== 'none'
  ) {
    return reply(403, 'Please send your inquiry from the contact page on this website.')
  }
  if (
    request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !==
    'application/json'
  ) {
    return reply(415, 'Please use the contact form to send your inquiry.')
  }
  const elapsedHeader = request.headers.get('x-client-elapsed-ms')
  if (elapsedHeader !== null) {
    const elapsedMs = Number(elapsedHeader)
    if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_HUMAN_ELAPSED_MS) {
      return reply(400, 'Please take a moment to review your details and press Send again.', {
        field: 'elapsedMs',
      })
    }
  }

  let input: unknown
  try {
    input = await readBody(request)
  } catch (error) {
    return reply(
      error instanceof RangeError ? 413 : 400,
      'Please check your message and try again.',
    )
  }
  const inquiry = validateInquiry(input)
  if (!inquiry) {
    return reply(
      400,
      'Please enter your name, a valid phone number or email address, and how Shirin can help.',
      { field: identifyInvalidField(input) },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const sender = process.env.CONTACT_FROM_EMAIL
  if (
    process.env.CONTACT_FORM_ENABLED !== 'true' ||
    !apiKey ||
    !sender ||
    !EMAIL_PATTERN.test(sender)
  ) {
    return reply(
      503,
      'Online sending is temporarily unavailable. Your message has not been sent. Please use the email or phone link on this page.',
    )
  }

  const contactKey = inquiry.email || inquiry.phone.replace(/\D/g, '')
  const retryAfter = rateLimit(request, contactKey)
  if (retryAfter) {
    return reply(
      429,
      'Please wait before trying again, or contact Shirin directly by email or phone.',
      { retryAfter },
    )
  }

  // Silent shadow-drop for automated B2B cold-outreach & burner-domain spam:
  // skip Resend delivery while returning standard 202 Accepted so bots do not retry or adapt.
  if (isSolicitationSpam(inquiry)) {
    return Response.json(
      { ok: true, status: 'accepted', reference: inquiry.requestId },
      {
        status: 202,
        headers: { 'Cache-Control': 'no-store' },
      },
    )
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `contact/${inquiry.requestId}`,
      },
      body: JSON.stringify({
        from: `${BRAND_NAME} <${sender}>`,
        to: [EMAIL],
        ...(inquiry.email ? { reply_to: inquiry.email } : {}),
        subject: `Website inquiry: ${inquiry.helpType}`,
        text: [
          'New inquiry from realestatewithshirin.com',
          '',
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email || 'Not provided'}`,
          `Phone: ${inquiry.phone || 'Not provided'}`,
          `How Shirin can help: ${inquiry.helpType}`,
          '',
          inquiry.message || '(No additional message)',
          '',
          `Reference: ${inquiry.requestId}`,
        ].join('\n'),
        tags: [{ name: 'source', value: 'website-contact-form' }],
      }),
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
      redirect: 'error',
    })
    const result: unknown = await response.json().catch(() => null)
    if (
      !response.ok ||
      !result ||
      typeof result !== 'object' ||
      !('id' in result) ||
      typeof result.id !== 'string' ||
      !result.id
    ) {
      console.error('contact_delivery_failed', { status: response.status })
      return reply(
        502,
        'We could not confirm your inquiry was accepted. Please try again or contact Shirin directly. Your entries are still here.',
      )
    }
    return Response.json(
      { ok: true, status: 'accepted', reference: inquiry.requestId },
      {
        status: 202,
        headers: { 'Cache-Control': 'no-store' },
      },
    )
  } catch {
    console.error('contact_delivery_unconfirmed')
    return reply(
      502,
      'We could not confirm your inquiry was accepted. Please try again or contact Shirin directly. Your entries are still here.',
    )
  }
}
