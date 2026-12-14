import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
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
  SANITY_CHECK_FOCUS_CHIPS,
  scoreReadinessTier,
} from '../lib/hand-picked-list.ts'
import { isSolicitationSpam, validateInquiry } from '../lib/inquiry-validation.ts'

const require = createRequire(import.meta.url)
const project = resolve(import.meta.dirname, '..')

const EXACT_SEVEN_KEYS = ['name', 'email', 'phone', 'helpType', 'message', 'website', 'requestId']

test('scoreReadinessTier computes Priestley Tier A / B / C and elevates sanity-check or 0-90-days to Tier A', () => {
  assert.equal(
    scoreReadinessTier('mls-match', '0-90-days', 'exploring'),
    'Tier A (Priority Ready · 0–90d)',
  )
  assert.equal(
    scoreReadinessTier('mls-match', '3-6-months', 'cash-preapproved'),
    'Tier B (3–6m Narrowing)',
  )
  assert.equal(
    scoreReadinessTier('mls-match', '6-12-plus-months', 'exploring'),
    'Tier C (6–12m+ Watch)',
  )
  // Sanity-check with target listing or 3-arg default elevates to Tier A even on 6-12+ months
  assert.equal(
    scoreReadinessTier('sanity-check', '6-12-plus-months', 'exploring'),
    'Tier A (Priority Ready · 0–90d)',
  )
  assert.equal(
    scoreReadinessTier(
      'sanity-check',
      '6-12-plus-months',
      'exploring',
      'https://www.zillow.com/homedetails/11530-N-Woolridge-Way-Rathdrum-ID-83858/123_zpid/',
    ),
    'Tier A (Priority Ready · 0–90d)',
  )
  assert.equal(
    scoreReadinessTier('sanity-check', '6-12-plus-months', 'exploring', ''),
    'Tier C (6–12m+ Watch)',
  )
})

test('HandPickedListCard payload passes validateInquiry across all 7 variants with exact 7-key contract and dossier formatting', () => {
  const variants = [
    'rv-shop',
    'adu-multigen',
    'new-construction',
    'senior-single-level',
    'barndominium',
    'relocation-custom',
    'seller-valuation',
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
      name: 'Mark & Shirin Client',
      email: 'client@northidahotest.org',
      phone: '(208) 555-0199',
      note: '24-ft Sprinter 170 EXT with rooftop A/C; moving in July.',
      website: '',
      requestId,
      timeline: '3-6-months',
      position: 'cash-preapproved',
      via: 'direct',
      submittedAt: '2026-12-13T18:00:00.000Z',
    })

    assert.deepEqual(Object.keys(payload), EXACT_SEVEN_KEYS)
    const expectedHelpType =
      variant === 'seller-valuation'
        ? 'Selling'
        : variant === 'relocation-custom'
          ? 'Relocating'
          : 'Buying'
    assert.equal(payload.helpType, expectedHelpType)
    assert.equal(payload.website, '')
    assert.equal(payload.requestId, requestId)

    if (variant === 'seller-valuation') {
      assert.match(payload.message, /^\[North Idaho Seller Valuation — TIER B \(3–6m Narrowing\)\]/)
      assert.ok(payload.message.includes('Property Corridor: Post Falls & Rathdrum'))
    } else {
      assert.match(payload.message, /^\[North Idaho Buyer Dossier — TIER B \(3–6m Narrowing\)\]/)
      assert.ok(payload.message.includes(`Target Budget: ${cfg.defaultBudget}`))
      assert.ok(payload.message.includes('Preferred Corridor: Post Falls & Rathdrum'))
      assert.ok(payload.message.includes('Buying Position: Cash or Pre-Approved'))
    }

    assert.ok(payload.message.includes(`https://www.realestatewithshirin.com/articles/test-${variant}`))
    assert.ok(payload.message.includes(cfg.chips[0]))
    assert.ok(payload.message.includes(cfg.chips[2]))
    assert.ok(payload.message.includes('Referral Channel: direct'))
    assert.ok(payload.message.includes('Compiled UTC: 2026-12-13T18:00:00.000Z'))

    const validated = validateInquiry(payload)
    assert.ok(validated !== null, `validateInquiry rejected ${variant} payload`)
    assert.equal(validated.helpType, expectedHelpType)
    assert.equal(validated.requestId, requestId)
    assert.equal(isSolicitationSpam(validated), false)
  }

  // relocation-custom with 0-90-days switches helpType to Buying and Tier A
  const urgentReloc = buildHandPickedInquiryPayload({
    variant: 'relocation-custom',
    sourcePath: '/relocating-to-north-idaho',
    selectedChips: ['Low-Snow Prairie / HOA Plowed'],
    budget: '$500K–$700K',
    corridor: 'Post Falls & Rathdrum',
    name: 'Casey',
    email: 'casey@northidahotest.org',
    timeline: '0-90-days',
    position: 'cash-preapproved',
    requestId: crypto.randomUUID(),
  })
  assert.equal(urgentReloc.helpType, 'Buying')
  assert.match(
    urgentReloc.message,
    /^\[North Idaho Buyer Dossier — TIER A \(Priority Ready · 0–90d\)\]/,
  )

  // Tab 2 Sanity-Check mode elevates to Tier A and formats Pre-Tour Listing & Builder Sanity Check
  const sanityPayload = buildHandPickedInquiryPayload({
    variant: 'new-construction',
    sourcePath: '/new-construction-directory',
    mode: 'sanity-check',
    targetListing: 'https://www.drhorton.com/idaho/north-idaho/coeur-dalene/pinewood (MLS #26-10112)',
    selectedChips: [SANITY_CHECK_FOCUS_CHIPS[0], SANITY_CHECK_FOCUS_CHIPS[2]],
    budget: 'Under $500K',
    corridor: "Coeur d'Alene In-Town",
    name: 'Morgan Lee',
    email: 'morgan@northidahotest.org',
    timeline: '6-12-plus-months',
    position: 'exploring',
    via: 'agent',
    requestId: crypto.randomUUID(),
  })
  assert.equal(sanityPayload.helpType, 'Buying')
  assert.match(
    sanityPayload.message,
    /^\[Pre-Tour Listing & Builder Sanity Check — TIER A \(Priority Ready · 0–90d\)\]/,
  )
  assert.ok(sanityPayload.message.includes('Target Listing / Builder Sheet: https://www.drhorton.com/'))
  assert.ok(sanityPayload.message.includes('What’s Included in a New Build (Sod, Fence, A/C)'))
  assert.ok(sanityPayload.message.includes('Referral Channel: agent'))
  assert.ok(validateInquiry(sanityPayload) !== null)
  assert.equal(isSolicitationSpam(sanityPayload), false)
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

test('HandPickedListCard component uses useId(), emits 0 JSON-LD scripts, enforces warm first-person Shirin copy + zero cold jargon, and achieves 100% article coverage', () => {
  const componentSrc = fs.readFileSync('components/editorial/HandPickedListCard.tsx', 'utf8')
  const normalizedSrc = componentSrc.replace(/\s+/g, ' ')
  assert.ok(componentSrc.startsWith("'use client'"))
  assert.ok(componentSrc.includes('useId()'))
  assert.equal((componentSrc.match(/application\/ld\+json/g) || []).length, 0)
  assert.match(normalizedSrc, /Send Me a Hand-Picked List of Homes/)
  assert.match(normalizedSrc, /Have a Home in Mind\? Let Me Look Into It/)
  assert.match(normalizedSrc, /Not Sure Which Town Fits Best\?/)
  assert.match(normalizedSrc, /Spotted a Home Online\? I’m Happy to Look Into the Details for You\./)
  assert.match(normalizedSrc, /\+ Add phone number or specific question \(optional\)/)
  assert.doesNotMatch(normalizedSrc, />Buying Position</)
  assert.match(normalizedSrc, /Copy My Request/)
  assert.match(normalizedSrc, /Thank you, \{firstName\} — I got your note!/)
  assert.match(normalizedSrc, /Optional — only if you prefer a text or call/)
  assert.match(
    normalizedSrc,
    /Goes straight to my inbox at BHHS Jacklin Real Estate — never shared with a call center, and asking a question is always free with zero pressure or obligation\./,
  )

  // Regression guard: zero visible "Sanity-Check", "Hidden-Remarks", or "received your dossier"
  assert.doesNotMatch(componentSrc, /Sanity-Check/)
  assert.doesNotMatch(componentSrc, /Hidden-Remarks/i)
  assert.doesNotMatch(componentSrc, /received your dossier/i)
  const strippedIdentifiers = componentSrc.replace(
    /'sanity-check'|SANITY_CHECK_FOCUS_CHIPS/g,
    '',
  )
  assert.doesNotMatch(strippedIdentifiers, /sanity[- ]check/i)

  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), ['next', 'react', 'react-dom'])

  // /buyers renders ONE unified 3-tab HandPickedListCard (enableTownFitTab) with warm copy & zero jargon
  const buyersSrc = fs.readFileSync('app/buyers/page.tsx', 'utf8')
  const gallerySrc = fs.readFileSync('components/editorial/BuyersSpecialtyGallery.tsx', 'utf8')
  const ncClientSrc = fs.readFileSync(
    'components/editorial/NewConstructionDirectoryClient.tsx',
    'utf8',
  )
  assert.equal((buyersSrc.match(/<HandPickedListCard\b/g) || []).length, 1)
  assert.match(buyersSrc, /enableTownFitTab/)
  assert.match(buyersSrc, /Ask About a Home or Get Matched/)
  assert.doesNotMatch(buyersSrc, /Sanity-Check|sanity-checked|Hidden-Remarks|hidden-remarks|received your dossier|dossier/i)
  assert.doesNotMatch(buyersSrc, /<BuyersFitClient\b/)
  assert.doesNotMatch(buyersSrc, /ed-process-grid/)
  assert.doesNotMatch(buyersSrc, /ed-scroll-window/)
  assert.doesNotMatch(buyersSrc, /href="\/contact"/)
  assert.match(buyersSrc, /id="fit-finder"/)
  assert.match(buyersSrc, /href="#hand-picked-list"/)
  assert.match(buyersSrc, /href="#collections"/)
  assert.match(gallerySrc, /id="collections"/)
  assert.match(ncClientSrc, /Builder-by-Builder Guide/)
  assert.doesNotMatch(ncClientSrc, /Builder-by-Builder Dossier/)

  // 100% conversion coverage across /relocating-to-north-idaho and all 62 /articles/* routes
  assert.match(
    fs.readFileSync('app/relocating-to-north-idaho/page.tsx', 'utf8'),
    /<HandPickedListCard\b/,
  )
  assert.match(fs.readFileSync('components/RelocationGuide.tsx', 'utf8'), /<HandPickedListCard\b/)

  const articlesBase = path.join(project, 'app/articles')
  const articleSlugs = fs
    .readdirSync(articlesBase)
    .filter((d) => fs.existsSync(path.join(articlesBase, d, 'page.tsx')))
  assert.ok(articleSlugs.length >= 62, `expected >= 62 articles, found ${articleSlugs.length}`)

  for (const slug of articleSlugs) {
    const src = fs.readFileSync(path.join(articlesBase, slug, 'page.tsx'), 'utf8')
    const directCount = (src.match(/<HandPickedListCard\b/g) || []).length
    const relocCount = (src.match(/<RelocationGuide\b/g) || []).length
    assert.equal(
      directCount + relocCount,
      1,
      `app/articles/${slug}/page.tsx must render exactly 1 HandPickedListCard (found direct=${directCount}, RelocationGuide=${relocCount})`,
    )
  }
})

test('HandPickedListCard payload achieves end-to-end 202 Accepted through handleContact with structured buyer dossier', async () => {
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
      if (name === './inquiry-validation.ts' || name === '@/lib/inquiry-validation') {
        return inquiryValidation
      }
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
    mode: 'sanity-check',
    targetListing: 'https://www.zillow.com/homedetails/11530-N-Woolridge-Way-Rathdrum-ID/123_zpid/',
    selectedChips: [SANITY_CHECK_FOCUS_CHIPS[0], SANITY_CHECK_FOCUS_CHIPS[1]],
    budget: '$700K–$1M',
    corridor: 'Post Falls & Rathdrum',
    name: 'TEST ONLY Buyer',
    email: 'buyer@northidahotest.org',
    phone: '',
    note: '24-ft Sprinter 170 EXT; moving June 2027',
    timeline: '0-90-days',
    position: 'cash-preapproved',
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
  assert.ok(
    emailBody.text.includes(
      '[Pre-Tour Listing & Builder Sanity Check — TIER A (Priority Ready · 0–90d)]',
    ),
  )
  assert.ok(
    emailBody.text.includes(
      'Full MLS Notes & Seller Disclosures · HOA Rules, Shops & Short-Term Rentals',
    ),
  )
  assert.ok(emailBody.text.includes('Buyer Notes / Must-Haves: 24-ft Sprinter 170 EXT; moving June 2027'))
})
