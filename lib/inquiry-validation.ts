export const HELP_TYPES = ['Buying', 'Selling', 'Relocating', 'Just Exploring'] as const
export type HelpType = (typeof HELP_TYPES)[number]

export const EMAIL_PATTERN = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/
export const PHONE_CHARS_PATTERN = /^[0-9+().\-\s#xextEXT]+$/
export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/

export type ContactInquiry = {
  name: string
  email: string
  phone: string
  helpType: string
  message: string
  website: string
  requestId: string
}

export function isValidEmail(raw: string): boolean {
  const email = raw.trim()
  return email.length > 0 && email.length <= 254 && EMAIL_PATTERN.test(email)
}

export function isValidPhone(raw: string): boolean {
  const phone = raw.trim()
  if (!phone || phone.length > 40 || /[\r\n]/.test(phone) || !PHONE_CHARS_PATTERN.test(phone)) {
    return false
  }
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export function hasValidContactMethod(fields: { email?: string; phone?: string }): boolean {
  const email = (fields.email ?? '').trim()
  const phone = (fields.phone ?? '').trim()
  if (!email && !phone) return false
  if (email && !isValidEmail(email)) return false
  if (phone && !isValidPhone(phone)) return false
  return true
}

export function validateInquiry(input: unknown): ContactInquiry | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const data = input as Record<string, unknown>
  const fields = ['name', 'email', 'phone', 'helpType', 'message', 'website', 'requestId']
  if (Object.keys(data).some((key) => !fields.includes(key))) return null
  if (fields.some((key) => typeof data[key] !== 'string')) return null

  const inquiry = Object.fromEntries(
    fields.map((key) => [key, (data[key] as string).trim()]),
  ) as ContactInquiry

  if (Object.values(inquiry).some((value) => CONTROL_CHARACTERS.test(value))) return null
  if (!inquiry.name || inquiry.name.length > 100 || /[\r\n]/.test(inquiry.name)) return null

  // Require at least one valid reply channel (phone OR email); validate whichever are provided
  if (!hasValidContactMethod({ email: inquiry.email, phone: inquiry.phone })) return null

  if (!(HELP_TYPES as readonly string[]).includes(inquiry.helpType)) return null
  if (inquiry.message.length > 5_000 || inquiry.website || !UUID_PATTERN.test(inquiry.requestId)) {
    return null
  }
  return inquiry
}

const SPAM_ONLY_EMAIL_TLD =
  /@[a-z0-9.-]+\.(?:xyz|top|click|icu|buzz|monster|gq|tk|ml|cf|ga|loan|work)$/i

// Multi-inbox cold-outreach rotation subdomains spun up by Instantly / Smartlead / Mailforge
// (e.g., kathleen.ramos@team.moorcopse.co, alex@outreach.growthscale.io).
const COLD_OUTREACH_SUBDOMAIN =
  /@(?:team|outreach|try|get|go|grow|scale|reach|partner|partners|connect|engage|campaign|leads|mail\d+|inbox\d*)\.[a-z0-9-]+\.[a-z]{2,}$/i

// Dead-giveaway mass-scraped REALTOR® solicitation scripts that no genuine home buyer,
// home seller, or out-of-state referring agent writes.
const HARD_SOLICITATION_PATTERNS: readonly RegExp[] = [
  /looking for one (?:real estate )?agent to partner with this year/i,
  /you came up because you list homes/i,
  /\bnot a pitch\b[\s\S]{0,160}\b(?:right person to (?:talk|speak)|worth a conversation|partner with)\b/i,
  /\bone (?:real estate )?(?:agent|realtor) per (?:zip ?code|market|city|area)\b/i,
  /\b(?:guaranteed|pre-vetted|exclusive) (?:buyer|seller|listing) (?:leads|appointments)\b/i,
  /\bpay[- ]at[- ]closing (?:leads|appointments)\b/i,
  /\b(?:rank|ranking) (?:your (?:website|site)|on (?:page 1|the first page) of google)\b/i,
  /\b(?:virtual assistant|video editor)s? for (?:real estate agents|realtors)\b/i,
]

const SOFT_SOLICITATION_PATTERNS: readonly RegExp[] = [
  /\bnot a pitch\b|\bisn'?t a sales pitch\b/i,
  /\bwho(?:'s| is) the right person to (?:talk|speak) (?:to|with)\b/i,
  /\bworth a (?:quick )?conversation\b/i,
  /\b(?:lead generation|appointment[- ]setting|seo audit|backlinks|guest post|commission advance)\b/i,
  /\b(?:whatsapp|telegram)\s*[:+]?\s*\+?\d{7,}/i,
]

// Safe-harbor signal: genuine buyers, sellers, and out-of-state referring agents mention
// North Idaho places, MLS numbers, or use the structured Buyer Dossier / Sanity-Check selectors.
const NORTH_IDAHO_INTENT =
  /\b(?:idaho|post falls|coeur d'?alene|\bcda\b|hayden|rathdrum|sandpoint|dalton gardens|kootenai|bonner|sagle|spirit lake|athol|bunco|armonia|mls\s*#?\s*\d{2})\b|\[Hand-Picked MLS Match List Request|\[North Idaho Buyer Dossier|\[Pre-Tour Listing & Builder Sanity Check|\[North Idaho Seller Valuation/i

const ALLOWED_URL_HOST =
  /(?:^|\.)(?:realestatewithshirin\.com|jacklinrealestate\.com|zillow\.com|redfin\.com|realtor\.com|homes\.com|drhorton\.com|hayden-homes\.com|architerragroup\.com|vikinghomes\.com|greenstonehomes\.com|lennar\.com|cdamls\.com|flexmls\.com|youtube\.com|youtu\.be|google\.com)$/i

function countSuspiciousExternalUrls(message: string): number {
  const matches = message.match(/https?:\/\/[^\s<>)"']+/gi) ?? []
  let suspicious = 0
  for (const rawUrl of matches) {
    try {
      const host = new URL(rawUrl).hostname.toLowerCase()
      if (!ALLOWED_URL_HOST.test(host)) suspicious++
    } catch {
      suspicious++
    }
  }
  return suspicious
}

/**
 * Conservative, zero-false-positive detector for automated B2B cold-outreach
 * campaigns targeting real estate agent contact forms.
 */
export function isSolicitationSpam(inquiry: ContactInquiry): boolean {
  const email = inquiry.email.trim().toLowerCase()
  const msg = inquiry.message.trim()

  if (email && SPAM_ONLY_EMAIL_TLD.test(email)) return true
  if (countSuspiciousExternalUrls(msg) >= 3) return true
  if (HARD_SOLICITATION_PATTERNS.some((re) => re.test(msg))) return true

  // Protect genuine North Idaho buyers, sellers, and out-of-state referring agents from soft rules
  if (NORTH_IDAHO_INTENT.test(msg)) return false

  let score = 0
  if (email && COLD_OUTREACH_SUBDOMAIN.test(email)) score += 1
  for (const re of SOFT_SOLICITATION_PATTERNS) {
    if (re.test(msg)) score += 1
  }

  return score >= 2
}
