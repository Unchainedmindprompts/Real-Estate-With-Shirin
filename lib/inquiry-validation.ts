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
