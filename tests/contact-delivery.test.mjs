import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { test } from 'node:test'
import vm from 'node:vm'
import ts from 'typescript'
import * as business from '../lib/business.ts'
import * as inquiryValidation from '../lib/inquiry-validation.ts'

const require = createRequire(import.meta.url)
const project = resolve(import.meta.dirname, '..')
const compile = (relPath) =>
  ts.transpileModule(readFileSync(resolve(project, relPath), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText

const good = () => ({
  name: 'TEST ONLY Visitor',
  email: 'qa@northidahotest.org',
  phone: '',
  helpType: 'Relocating',
  message: 'TEST ONLY. Not a customer inquiry.',
  website: '',
  requestId: '12345678-1234-4123-8123-123456789abc',
})

function handler(options = {}) {
  const calls = []
  const logs = []
  const scope = {
    exports: {},
    Response,
    Request,
    TextDecoder,
    Uint8Array,
    AbortSignal,
    process: {
      env: {
        NODE_ENV: 'production',
        CONTACT_FORM_ENABLED: 'true',
        RESEND_API_KEY: 'test-only-not-a-real-key',
        CONTACT_FROM_EMAIL: 'website@northidahotest.org',
        ...options.env,
      },
    },
    require: (name) => {
      if (name === './business.ts' || name === '@/lib/business') return business
      if (name === './inquiry-validation.ts' || name === '@/lib/inquiry-validation') return inquiryValidation
      return require(name)
    },
    console: { error: (...args) => logs.push(args) },
    fetch: async (...args) => {
      calls.push(args)
      return options.fetch ? options.fetch(...args) : Response.json({ id: 'provider-test-id' })
    },
  }
  vm.runInNewContext(compile('lib/contact-delivery.ts'), scope)
  return { run: scope.exports.handleContact, calls, logs }
}

function request(data = good(), headers = {}) {
  return new Request('https://www.realestatewithshirin.com/api/contact', {
    method: 'POST',
    headers: {
      origin: 'https://www.realestatewithshirin.com',
      'content-type': 'application/json',
      ...headers,
    },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  })
}

test('accepts email-only and phone-only inquiries after provider acceptance, sends plain text with idempotency', async () => {
  const h = handler()
  const data = good()
  data.name = 'TEST & <Visitor>'
  const response = await h.run(request(data))
  assert.equal(response.status, 202)
  assert.deepEqual(await response.json(), { ok: true, status: 'accepted', reference: data.requestId })
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.equal(h.calls.length, 1)
  const [url, init] = h.calls[0]
  const body = JSON.parse(init.body)
  assert.equal(url, 'https://api.resend.com/emails')
  assert.deepEqual(body.to, [business.EMAIL])
  assert.equal(body.reply_to, data.email)
  assert.equal(body.subject, 'Website inquiry: Relocating')
  assert.equal(init.headers['Idempotency-Key'], `contact/${data.requestId}`)
  assert.equal(init.redirect, 'error')
  assert(body.text.includes(data.name))
  assert.equal(body.html, undefined)
  assert.equal(body.bcc, undefined)
  assert.equal(h.logs.length, 0)

  // Phone-only submission omits reply_to and succeeds cleanly
  const phoneOnly = { ...good(), email: '', phone: '(208) 555-0199', requestId: '87654321-1234-4123-8123-123456789abc' }
  const res2 = await h.run(request(phoneOnly))
  assert.equal(res2.status, 202)
  const body2 = JSON.parse(h.calls[1][1].body)
  assert.equal(body2.reply_to, undefined)
  assert(body2.text.includes('Phone: (208) 555-0199'))
})

test('rejects untrusted or missing origin before contacting provider', async () => {
  for (const origin of ['', 'https://attacker.invalid', 'https://www.realestatewithshirin.com.attacker.invalid']) {
    const h = handler()
    const response = await h.run(request(good(), { origin }))
    assert.equal(response.status, 403)
    assert.equal(h.calls.length, 0)
  }
})

test('accepts exactly configured preview and branch origins and rejects arbitrary previews', async () => {
  const h = handler({
    env: {
      VERCEL_URL: 'approved-preview.vercel.app',
      VERCEL_BRANCH_URL: 'approved-branch.vercel.app',
    },
  })
  assert.equal((await h.run(request(good(), { origin: 'https://approved-preview.vercel.app' }))).status, 202)
  assert.equal((await h.run(request(good(), { origin: 'https://approved-branch.vercel.app' }))).status, 202)
  assert.equal((await h.run(request(good(), { origin: 'https://other-preview.vercel.app' }))).status, 403)
})

test('rejects wrong content type, malformed JSON, oversized and streamed bodies', async () => {
  for (const [data, headers, expected] of [
    [good(), { 'content-type': 'text/plain' }, 415],
    ['not json', {}, 400],
    [good(), { 'content-length': '30000' }, 413],
    ['x'.repeat(24001), {}, 413],
  ]) {
    const h = handler()
    assert.equal((await h.run(request(data, headers))).status, expected)
    assert.equal(h.calls.length, 0)
  }
})

test('validates every field, rejects injection, missing contact channels, unknown fields and honeypot', async () => {
  const variants = [
    null,
    [],
    { ...good(), name: '   ' },
    { ...good(), name: 'x'.repeat(101) },
    { ...good(), name: 'Injected\nHeader' },
    { ...good(), email: '', phone: '' },
    { ...good(), email: 'bad email' },
    { ...good(), email: 'a@northidahotest.org\r\nBcc: other@northidahotest.org' },
    { ...good(), phone: 'x'.repeat(41) },
    { ...good(), helpType: 'Unknown' },
    { ...good(), message: 'x'.repeat(5001) },
    { ...good(), message: 42 },
    { ...good(), message: 'Nul\u0000character' },
    { ...good(), website: 'spam.invalid' },
    { ...good(), requestId: 'nope' },
    { ...good(), to: 'attacker@northidahotest.org' },
  ]
  for (const data of variants) {
    const h = handler()
    const res = await h.run(request(data))
    assert.equal(res.status, 400)
    assert.match(res.headers.get('content-type') || '', /^application\/problem\+json/i)
    const problem = await res.json()
    assert.equal(problem.ok, false)
    assert.equal(problem.status, 400)
    assert.ok(typeof problem.type === 'string' && problem.type.startsWith('https://'))
    assert.ok(typeof problem.title === 'string' && problem.title.length > 0)
    assert.equal(problem.detail, problem.error)
    assert.equal(h.calls.length, 0)
  }
})

test('5000-character Unicode messages fit body limit', async () => {
  const h = handler()
  assert.equal((await h.run(request({ ...good(), message: '界'.repeat(5000) }))).status, 202)
})

test('missing configuration fails honestly without sending', async () => {
  for (const env of [{ CONTACT_FORM_ENABLED: '' }, { RESEND_API_KEY: '' }, { CONTACT_FROM_EMAIL: '' }]) {
    const h = handler({ env })
    const response = await h.run(request())
    assert.equal(response.status, 503)
    assert.equal(h.calls.length, 0)
    assert.match((await response.json()).error, /has not been sent/)
  }
})

test('provider errors, invalid responses and timeouts cannot produce success or log inquiry data', async () => {
  const providers = [
    () => Response.json({ message: 'PRIVATE provider error' }, { status: 429 }),
    () => Response.json({ ok: true }),
    () => new Response('not-json'),
    () => {
      throw new Error('PRIVATE key or data in unexpected error')
    },
  ]
  for (const fetch of providers) {
    const h = handler({ fetch })
    const response = await h.run(request())
    assert.equal(response.status, 502)
    assert.equal((await response.json()).ok, false)
    const log = JSON.stringify(h.logs)
    for (const value of ['PRIVATE', good().email, good().name, good().message, 'test-only-not-a-real-key']) {
      assert(!log.includes(value))
    }
  }
})

test('best-effort rate limiting rejects sixth request with Retry-After', async () => {
  const h = handler()
  for (let i = 0; i < 5; i++) assert.equal((await h.run(request())).status, 202)
  const response = await h.run(request())
  assert.equal(response.status, 429)
  assert(Number(response.headers.get('retry-after')) > 0)
  assert.equal(h.calls.length, 5)
})

test('silently shadow-drops B2B REALTOR cold-outreach spam and blocks cross-site/instant-bot posts without calling Resend', async () => {
  const spamCases = [
    {
      ...good(),
      name: 'Kathleen Ramos',
      email: 'kathleen.ramos@team.moorcopse.co',
      phone: '(607) 463-9525',
      helpType: 'Buying',
      message:
        "Hi,\n\nMy family office is looking for one real estate agent to partner with this year, and you came up because you list homes.\n\nNot a pitch, just seeing if it's worth a conversation. Who's the right person to talk to about it?\n\nTalk soon,\nKathleen — Parrish Capital\n(607) 463-9525",
    },
    {
      ...good(),
      name: 'Growth Agency',
      email: 'alex@outreach.closerscale.co',
      helpType: 'Selling',
      message: "Who's the right person to talk to about lead generation for your team?",
    },
    {
      ...good(),
      name: 'SEO Blaster',
      email: 'seo@rankboost.com',
      helpType: 'Just Exploring',
      message: 'We can rank your website on page 1 of Google and send exclusive buyer leads.',
    },
    {
      ...good(),
      name: 'Burner TLD',
      email: 'promo@cheapleads.xyz',
      helpType: 'Buying',
      message: 'Call me back today.',
    },
    {
      ...good(),
      name: 'Link Spammer',
      email: 'links@promo.net',
      helpType: 'Buying',
      message: 'Check https://spam1.invalid/a https://spam2.invalid/b https://spam3.invalid/c',
    },
  ]

  for (const spam of spamCases) {
    const h = handler()
    const res = await h.run(request(spam))
    assert.equal(res.status, 202)
    assert.deepEqual(await res.json(), { ok: true, status: 'accepted', reference: spam.requestId })
    assert.equal(h.calls.length, 0, `expected Resend NOT to be called for spam from ${spam.email}`)
  }

  // Cross-site Sec-Fetch-Site rejected with 403
  const csrfHandler = handler()
  const csrfRes = await csrfHandler.run(request(good(), { 'sec-fetch-site': 'cross-site' }))
  assert.equal(csrfRes.status, 403)
  assert.equal(csrfHandler.calls.length, 0)

  // Sub-800ms robotic paste-and-submit gets polite 400 retry, then succeeds once human elapsed >= 800ms
  const speedHandler = handler()
  const tooFast = await speedHandler.run(request(good(), { 'x-client-elapsed-ms': '750' }))
  assert.equal(tooFast.status, 400)
  assert.equal(speedHandler.calls.length, 0)

  const humanSpeed = await speedHandler.run(
    request(good(), { 'x-client-elapsed-ms': '850', 'sec-fetch-site': 'same-origin' }),
  )
  assert.equal(humanSpeed.status, 202)
  assert.equal(speedHandler.calls.length, 1)
})

test('never false-positives genuine family-office buyers, out-of-state agent referrals, or multi-Zillow-link buyers', async () => {
  const realBuyersAndReferrals = [
    {
      ...good(),
      name: 'David & Claire Mercer',
      email: 'david@mercerfamilyoffice.co',
      phone: '(949) 555-0142',
      helpType: 'Buying',
      message:
        "Hi Shirin, our family office is relocating from Newport Beach and looking to buy a $2.2M home with a heated RV shop in Hayden or Coeur d'Alene this summer. Worth a quick conversation Friday?",
      requestId: '11111111-1234-4123-8123-123456789abc',
    },
    {
      ...good(),
      name: 'Sarah Jenkins, REALTOR',
      email: 'sarah.jenkins@bhhsaz.com',
      phone: '(480) 555-0188',
      helpType: 'Relocating',
      message:
        'Hi Shirin! I am a BHHS agent in Scottsdale looking for a Post Falls agent to partner with on a 25% referral — wonderful retiring couple ($950K cash budget) flying into Coeur d’Alene next month.',
      requestId: '22222222-1234-4123-8123-123456789abc',
    },
    {
      ...good(),
      name: 'Tom & Julie',
      email: 'tom@gmail.com',
      phone: '(206) 555-0192',
      helpType: 'Buying',
      message:
        'We want to tour these three listings: https://www.zillow.com/homedetails/1 https://www.redfin.com/ID/Hayden/2 https://shirinabplanalp.jacklinrealestate.com/property/263-269005',
      requestId: '33333333-1234-4123-8123-123456789abc',
    },
  ]

  for (const legit of realBuyersAndReferrals) {
    const h = handler()
    const res = await h.run(request(legit, { 'x-client-elapsed-ms': '6500', 'sec-fetch-site': 'same-origin' }))
    assert.equal(res.status, 202)
    assert.equal(h.calls.length, 1, `legitimate buyer/referral ${legit.name} must always reach Resend`)
  }
})
