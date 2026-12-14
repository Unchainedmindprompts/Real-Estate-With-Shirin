import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import {
  buildBuyerFitDossierPayload,
  evaluateNorthIdahoBuyerFit,
  toBuyerFitBudget,
} from '../lib/buyer-fit-scorecard.ts'
import { parseHandPickedPrefill } from '../lib/agent-handoff.ts'
import { isSolicitationSpam, validateInquiry } from '../lib/inquiry-validation.ts'

const EXACT_SEVEN_KEYS = ['name', 'email', 'phone', 'helpType', 'message', 'website', 'requestId']

test('evaluateNorthIdahoBuyerFit matches Under $500K new-construction buyers to Post Falls & Coeur d’Alene Pinewood options', () => {
  const fit = evaluateNorthIdahoBuyerFit({
    lifestyle: 'commute-convenience',
    specialty: 'new-construction',
    winter: 'hoa-plowed-turnkey',
    budget: 'Under $500K',
    timeline: '0-90-days',
    position: 'cash-preapproved',
  })

  assert.equal(fit.primaryCorridor.id, 'post-falls')
  assert.equal(fit.secondaryCorridor.id, 'coeur-dalene')
  assert.equal(fit.recommendedDirectory.href, '/new-construction-directory')
  assert.match(fit.recommendedDirectory.highlight, /\$375\.6K/)
  assert.match(fit.recommendedDirectory.highlight, /\$449,995/)
  assert.match(fit.recommendedDirectory.highlight, /Pinewood/)
  assert.equal(fit.readinessTier, 'Tier A (Priority Ready · 0–90d)')
})

test('evaluateNorthIdahoBuyerFit maps RV-shop, 55+ single-level, and mountain/lake inputs to verified corridors and hubs', () => {
  const rvFit = evaluateNorthIdahoBuyerFit({
    lifestyle: 'acreage-privacy',
    specialty: 'rv-garage-shop',
    winter: 'low-snow-prairie',
    budget: '$700K–$1M',
    timeline: '3-6-months',
    position: 'selling-first',
  })
  assert.equal(rvFit.primaryCorridor.id, 'rathdrum-prairie')
  assert.equal(rvFit.secondaryCorridor.id, 'hayden-dalton')
  assert.equal(rvFit.recommendedDirectory.href, '/rv-garage-directory')
  assert.equal(rvFit.readinessTier, 'Tier B (3–6m Narrowing)')

  const seniorFit = evaluateNorthIdahoBuyerFit({
    lifestyle: 'commute-convenience',
    specialty: 'single-level-55',
    winter: 'hoa-plowed-turnkey',
    budget: '$500K–$700K',
    timeline: '6-12-plus-months',
    position: 'exploring',
  })
  assert.equal(seniorFit.primaryCorridor.id, 'post-falls')
  assert.equal(seniorFit.recommendedDirectory.href, '/55-plus-single-level-directory')
  assert.equal(seniorFit.readinessTier, 'Tier C (6–12m+ Watch)')

  const lakeLuxuryFit = evaluateNorthIdahoBuyerFit({
    lifestyle: 'lake-water',
    specialty: 'residential',
    winter: 'mountain-timber-ok',
    budget: '$1.5M+',
    timeline: '3-6-months',
  })
  assert.equal(lakeLuxuryFit.primaryCorridor.id, 'coeur-dalene')
  assert.equal(lakeLuxuryFit.secondaryCorridor.id, 'sandpoint-bonner')
  assert.equal(lakeLuxuryFit.recommendedDirectory.href, '/relocating-to-north-idaho')
})

test('buildBuyerFitDossierPayload produces 7-key ContactInquiry and elevates pasted Zillow/builder links to Tier A Sanity-Check', () => {
  const fit = evaluateNorthIdahoBuyerFit({
    lifestyle: 'walkable-town',
    specialty: 'new-construction',
    winter: 'hoa-plowed-turnkey',
    budget: 'Under $500K',
    timeline: '6-12-plus-months',
    position: 'exploring',
  })
  assert.equal(fit.readinessTier, 'Tier C (6–12m+ Watch)')

  const standardPayload = buildBuyerFitDossierPayload({
    fit,
    name: 'Taylor Brooks',
    email: 'taylor@example.org',
    phone: '',
    listingOrNote: 'Interested in walkable coffee shops and Centennial Trail access.',
    requestId: crypto.randomUUID(),
    submittedAt: '2026-12-13T18:00:00.000Z',
  })
  assert.deepEqual(Object.keys(standardPayload), EXACT_SEVEN_KEYS)
  assert.equal(standardPayload.helpType, 'Relocating')
  assert.match(standardPayload.message, /^\[North Idaho Buyer Dossier — TIER C \(6–12m\+ Watch\)\]/)
  assert.ok(validateInquiry(standardPayload) !== null)
  assert.equal(isSolicitationSpam(standardPayload), false)

  const linkPayload = buildBuyerFitDossierPayload({
    fit,
    name: 'Taylor Brooks',
    email: 'taylor@example.org',
    phone: '(208) 555-0144',
    listingOrNote: 'Check https://www.zillow.com/homedetails/cda-pinewood/123_zpid/ and https://www.drhorton.com/idaho',
    requestId: crypto.randomUUID(),
    submittedAt: '2026-12-13T18:05:00.000Z',
  })
  assert.deepEqual(Object.keys(linkPayload), EXACT_SEVEN_KEYS)
  assert.equal(linkPayload.helpType, 'Buying')
  assert.match(
    linkPayload.message,
    /^\[Pre-Tour Listing & Builder Sanity Check — TIER A \(Priority Ready · 0–90d\)\]/,
  )
  assert.ok(validateInquiry(linkPayload) !== null)
  assert.equal(isSolicitationSpam(linkPayload), false)
})

test('unified 3-tab concierge supports town-fit + friendly URL aliases, shared budget mapping, and warm first-person language', () => {
  const prefill = parseHandPickedPrefill('?intent=town-fit&budget=650k&timeline=3-6-months', 'relocation-custom')
  assert.equal(prefill.intent, 'town-fit')
  assert.equal(prefill.budget, '$500K–$700K')
  assert.equal(prefill.timeline, '3-6-months')

  const listingAlias = parseHandPickedPrefill('?intent=listing-details&listing=11530+Woolridge', 'relocation-custom')
  assert.equal(listingAlias.intent, 'sanity-check')
  const askHomeAlias = parseHandPickedPrefill('?intent=ask-home', 'relocation-custom')
  assert.equal(askHomeAlias.intent, 'sanity-check')

  assert.equal(toBuyerFitBudget('Pooling Two Home Sales / Cash'), '$1M–$1.5M')
  assert.equal(toBuyerFitBudget('Under $500K'), 'Under $500K')

  const buyersPageSrc = fs.readFileSync('app/buyers/page.tsx', 'utf8')
  assert.match(buyersPageSrc, /<HandPickedListCard[\s\S]*?enableTownFitTab/)
  assert.equal(fs.existsSync('components/editorial/BuyersFitClient.tsx'), false)

  const conciergeSrc = fs
    .readFileSync('components/editorial/HandPickedListCard.tsx', 'utf8')
    .replace(/\s+/g, ' ')
  assert.ok(conciergeSrc.startsWith("'use client'"))
  assert.equal((conciergeSrc.match(/application\/ld\+json/g) || []).length, 0)
  assert.match(conciergeSrc, /Not Sure Which Town Fits Best\?/)
  assert.match(
    conciergeSrc,
    /Goes straight to my inbox at BHHS Jacklin Real Estate — never shared with a call center, and asking a question is always free with zero pressure or obligation\./,
  )
  assert.match(conciergeSrc, /Optional — only if you prefer a text or call/)
})
