import test from 'node:test'
import assert from 'node:assert/strict'
import { hasValidContactMethod, validateInquiry } from '../lib/inquiry-validation.ts'

const VALID_UUID = '550e8400-e29b-41d4-a716-446655440000'

function basePayload(overrides = {}) {
  return {
    name: 'Alex Morgan',
    email: 'alex@morganfamily.org',
    phone: '(208) 555-0199',
    helpType: 'Buying',
    message: 'Planning a scouting trip to Post Falls in June.',
    website: '',
    requestId: VALID_UUID,
    ...overrides,
  }
}

test('accepts phone-only inquiries (e.g. Request a 15-Min Call without email)', () => {
  const res = validateInquiry(basePayload({ email: '', phone: '(208) 555-0142', helpType: 'Relocating' }))
  assert.ok(res !== null)
  assert.equal(res.email, '')
  assert.equal(res.phone, '(208) 555-0142')
})

test('accepts email-only inquiries without phone', () => {
  const res = validateInquiry(basePayload({ email: 'buyer@northidahohome.net', phone: '' }))
  assert.ok(res !== null)
  assert.equal(res.email, 'buyer@northidahohome.net')
  assert.equal(res.phone, '')
})

test('accepts inquiries when both phone and email are provided and valid', () => {
  const res = validateInquiry(basePayload())
  assert.ok(res !== null)
  assert.equal(res.name, 'Alex Morgan')
})

test('rejects inquiries when neither phone nor email is provided', () => {
  assert.equal(hasValidContactMethod({ email: '', phone: '' }), false)
  assert.equal(validateInquiry(basePayload({ email: '   ', phone: '' })), null)
})

test('rejects malformed email or too-short phone even if the other field is valid', () => {
  assert.equal(validateInquiry(basePayload({ email: 'not-an-email', phone: '(208) 555-0199' })), null)
  assert.equal(validateInquiry(basePayload({ email: 'alex@morganfamily.org', phone: '12345' })), null)
})

test('rejects honeypot spam, CRLF/control-character injection, invalid helpType, and unknown fields', () => {
  assert.equal(validateInquiry(basePayload({ website: 'https://spam.invalid' })), null)
  assert.equal(validateInquiry(basePayload({ name: 'Alex\r\nBcc: victim@domain.com' })), null)
  assert.equal(validateInquiry(basePayload({ message: 'Null byte \u0000 payload' })), null)
  assert.equal(validateInquiry(basePayload({ helpType: 'Renting' })), null)
  assert.equal(validateInquiry(basePayload({ requestId: 'not-a-uuid' })), null)
  assert.equal(validateInquiry({ ...basePayload(), extraField: 'unexpected' }), null)
})
