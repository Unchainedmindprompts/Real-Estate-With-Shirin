import test from 'node:test'
import assert from 'node:assert/strict'
import {
  hasValidContactMethod,
  isSolicitationSpam,
  validateInquiry,
} from '../lib/inquiry-validation.ts'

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

test('safe-harbor whitelist allows buyers pasting multiple North Idaho builder, MLS, and portal links or Dossier headers', () => {
  const multiBuilderInquiry = validateInquiry(
    basePayload({
      email: 'relocating@partner.familyoffice.org',
      message: [
        '[Pre-Tour Listing & Builder Sanity Check — TIER A (Priority Ready · 0–90d)]',
        'Comparing these 5 sheets before flying in:',
        'https://www.drhorton.com/idaho/north-idaho/coeur-dalene/pinewood',
        'https://www.greenstonehomes.com/communities/post-falls/trutina/',
        'https://www.hayden-homes.com/idaho/post-falls/crown-reserve/',
        'https://www.lennar.com/new-homes/idaho/coeur-dalene',
        'https://www.flexmls.com/share/abc123/listing',
      ].join('\n'),
    }),
  )
  assert.ok(multiBuilderInquiry !== null)
  assert.equal(isSolicitationSpam(multiBuilderInquiry), false)

  const moreWhitelistedDomains = validateInquiry(
    basePayload({
      message: [
        '[North Idaho Buyer Dossier — TIER B (3–6m Narrowing)]',
        'https://www.architerragroup.com/communities/',
        'https://www.vikinghomes.com/communities/',
        'https://www.cdamls.com/listings/26-10112',
        'https://www.zillow.com/homedetails/123_zpid/',
      ].join('\n'),
    }),
  )
  assert.ok(moreWhitelistedDomains !== null)
  assert.equal(isSolicitationSpam(moreWhitelistedDomains), false)

  const sellerDossier = validateInquiry(
    basePayload({
      email: 'owner@team.localbusiness.com',
      helpType: 'Selling',
      message: '[North Idaho Seller Valuation — TIER B (3–6m Narrowing)]\nWorth a quick conversation on closed comps.',
    }),
  )
  assert.ok(sellerDossier !== null)
  assert.equal(isSolicitationSpam(sellerDossier), false)

  // Genuine B2B cold-outreach solicitation is still caught
  const coldPitch = validateInquiry(
    basePayload({
      email: 'sales@outreach.leadagency.io',
      message: 'We provide guaranteed buyer leads — one real estate agent per zip code.',
    }),
  )
  assert.ok(coldPitch !== null)
  assert.equal(isSolicitationSpam(coldPitch), true)
})
