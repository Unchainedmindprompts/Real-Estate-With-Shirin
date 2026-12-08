import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import crypto from 'node:crypto'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'
import * as business from '../lib/business.ts'
import * as inquiryValidation from '../lib/inquiry-validation.ts'
import {
  buildHandPickedInquiryPayload,
  HAND_PICKED_CONFIGS,
  normalizeCorridor,
} from '../lib/hand-picked-list.ts'
import { validateInquiry } from '../lib/inquiry-validation.ts'

const require = createRequire(import.meta.url)
const project = resolve(import.meta.dirname, '..')

const EXACT_SEVEN_KEYS = ['name', 'email', 'phone', 'helpType', 'message', 'website', 'requestId']

test('HandPickedListCard payload passes validateInquiry across all 6 variants with exact 7-key contract', () => {
  const variants = [
    'rv-shop',
    'adu-multigen',
    'new-construction',
    'senior-single-level',
    'barndominium',
    'relocation-custom',
  ]

  for (const variant of variants) {
    const cfg = HAND_PICKED_CONFIGS[variant]
    const requestId = crypto.randomUUID()

    const payload = buildHandPickedInquiryPayload({
      variant,
      sourcePath: `/articles/test-${variant}`,
      selectedChips: [cfg.chips[0], cfg.chips[2]],
      budget: cfg.defaultBudget,
      corridor: normalizeCorridor('Post Falls & Rathdrum'),
      name: 'Mark & Shirin Buyer',
      email: 'buyer@northidahotest.org',
      phone: '(208) 555-0199',
      note: '24-ft Sprinter 170 EXT with rooftop A/C; moving in July.',
      website: '',
      requestId,
    })

    assert.deepEqual(Object.keys(payload), EXACT_SEVEN_KEYS)
    assert.equal(payload.helpType, 'Buying')
    assert.equal(payload.website, '')
    assert.equal(payload.requestId, requestId)
    assert.ok(payload.message.includes(`[Hand-Picked MLS Match List Request — ${cfg.label}]`))
    assert.ok(payload.message.includes(`https://www.realestatewithshirin.com/articles/test-${variant}`))
    assert.ok(payload.message.includes(cfg.chips[0]))
    assert.ok(payload.message.includes(cfg.chips[2]))
    assert.ok(payload.message.includes(`Target Budget: ${cfg.defaultBudget}`))
    assert.ok(payload.message.includes('Preferred Corridor: Post Falls & Rathdrum'))

    const validated = validateInquiry(payload)
    assert.ok(validated !== null, `validateInquiry rejected ${variant} payload`)
    assert.equal(validated.helpType, 'Buying')
    assert.equal(validated.requestId, requestId)
  }

  assert.equal(HAND_PICKED_CONFIGS['rv-shop'].defaultBudget, '$700K–$1M')
  assert.equal(HAND_PICKED_CONFIGS['adu-multigen'].defaultBudget, '$700K–$1M')
  assert.equal(HAND_PICKED_CONFIGS['barndominium'].defaultBudget, '$700K–$1M')

  const barndoPayload = buildHandPickedInquiryPayload({
    variant: 'barndominium',
    sourcePath: '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint',
    selectedChips: [
      'Move-In-Ready Permitted Barndo / Shouse',
      'Integrated 12–14 Ft RV / Boat / Shop Bay',
    ],
    budget: '$700K–$1M',
    corridor: normalizeCorridor('Post Falls & Rathdrum'),
    name: 'Alex & Dana',
    email: 'alex@northidahotest.org',
    phone: '',
    note: '2,200 sq ft radiant single-level living + 40x60 shop bay',
    website: '',
    requestId: crypto.randomUUID(),
  })
  assert.ok(
    barndoPayload.message.includes(
      '[Hand-Picked MLS Match List Request — Barndominiums, Shouses & Barndo-Ready Acreage]',
    ),
  )
  assert.ok(validateInquiry(barndoPayload) !== null)
})

test('HandPickedListCard email-only submission, zero-chip fallback, CRLF stripping, and honeypot rejection work cleanly', () => {
  const requestId = crypto.randomUUID()
  const emailOnly = buildHandPickedInquiryPayload({
    variant: 'adu-multigen',
    sourcePath: '/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden',
    selectedChips: [],
    budget: 'Pooling Two Home Sales / Cash',
    corridor: normalizeCorridor('Hayden'),
    name: 'Jordan\r\nTaylor',
    email: 'jordan@familytrust.org',
    phone: '',
    note: 'Line 1\r\nLine 2\u0000stripped',
    website: '',
    requestId,
  })

  assert.equal(emailOnly.name, 'Jordan Taylor')
  assert.equal(emailOnly.phone, '')
  assert.ok(emailOnly.message.includes('Selected Criteria: Open — send best active matches'))
  assert.ok(emailOnly.message.includes('Preferred Corridor: Hayden, Dalton Gardens & CdA'))
  assert.ok(!emailOnly.message.includes('\u0000'))
  assert.ok(validateInquiry(emailOnly) !== null)

  // Honeypot filled must be rejected by validateInquiry
  const botAttempt = buildHandPickedInquiryPayload({
    variant: 'rv-shop',
    sourcePath: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    selectedChips: ["High-Roof Sprinter / Class B (12'+ Door)"],
    budget: '$700K–$1M',
    corridor: 'Post Falls & Rathdrum',
    name: 'Spam Bot',
    email: 'bot@spam.invalid',
    website: 'https://spam-link.invalid',
    requestId: crypto.randomUUID(),
  })
  assert.equal(validateInquiry(botAttempt), null)
})

test('HandPickedListCard component uses useId(), emits 0 JSON-LD scripts, and keeps package.json at 3 runtime deps', () => {
  const componentSrc = fs.readFileSync('components/editorial/HandPickedListCard.tsx', 'utf8')
  assert.ok(componentSrc.startsWith("'use client'"))
  assert.ok(componentSrc.includes('useId()'))
  assert.equal((componentSrc.match(/application\/ld\+json/g) || []).length, 0)

  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), ['next', 'react', 'react-dom'])
})

test('HandPickedListCard payload achieves end-to-end 202 Accepted through handleContact with structured buyer brief', async () => {
  const calls = []
  const compiled = ts.transpileModule(
    fs.readFileSync(resolve(project, 'lib/contact-delivery.ts'), 'utf8'),
    { compilerOptions: { module: ts.ModuleKind.CommonJS } },
  ).outputText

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
      },
    },
    require: (name) => {
      if (name === './business.ts' || name === '@/lib/business') return business
      if (name === './inquiry-validation.ts' || name === '@/lib/inquiry-validation') return inquiryValidation
      return require(name)
    },
    console: { error: () => {} },
    fetch: async (...args) => {
      calls.push(args)
      return Response.json({ id: 'resend-test-msg-001' })
    },
  }
  vm.runInNewContext(compiled, scope)

  const requestId = crypto.randomUUID()
  const payload = buildHandPickedInquiryPayload({
    variant: 'rv-shop',
    sourcePath: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    selectedChips: [
      "High-Roof Sprinter / Class B (12'+ Door)",
      'Heated Workshop / Lift Bay',
    ],
    budget: '$700K–$1M',
    corridor: 'Post Falls & Rathdrum',
    name: 'TEST ONLY Buyer',
    email: 'buyer@northidahotest.org',
    phone: '',
    note: '24-ft Sprinter 170 EXT; moving June 2027',
    website: '',
    requestId,
  })

  const req = new Request('https://www.realestatewithshirin.com/api/contact', {
    method: 'POST',
    headers: {
      origin: 'https://www.realestatewithshirin.com',
      'content-type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const res = await scope.exports.handleContact(req)
  assert.equal(res.status, 202)
  assert.deepEqual(await res.json(), { ok: true, status: 'accepted', reference: requestId })
  assert.equal(calls.length, 1)

  const emailBody = JSON.parse(calls[0][1].body)
  assert.deepEqual(emailBody.to, [business.EMAIL])
  assert.equal(emailBody.subject, 'Website inquiry: Buying')
  assert.ok(emailBody.text.includes('[Hand-Picked MLS Match List Request — RV-Garage & Shop Homes]'))
  assert.ok(emailBody.text.includes("High-Roof Sprinter / Class B (12'+ Door) · Heated Workshop / Lift Bay"))
  assert.ok(emailBody.text.includes('Buyer Note / Must-Haves: 24-ft Sprinter 170 EXT; moving June 2027'))
})

