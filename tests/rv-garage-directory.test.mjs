import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  DIRECTORY_CITIES,
  RIG_FILTER_OPTIONS,
  RV_DIRECTORY_ANSWER_CHUNK,
  RV_DIRECTORY_FAQS,
  RV_DIRECTORY_SOURCES,
  RV_MEASURED_HOMES,
  RV_TOWN_CHEAT_SHEETS,
  TOWN_CHEAT_SHEET_CITIES,
} from '../lib/rv-garage-directory.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

test('RV_MEASURED_HOMES (4 homes) and RV_TOWN_CHEAT_SHEETS (6 towns) enforce V2 structure and strict MLS/address/geo boundaries', () => {
  assert.equal(RV_MEASURED_HOMES.length, 4)
  assert.equal(RV_TOWN_CHEAT_SHEETS.length, 6)
  assert.equal(RIG_FILTER_OPTIONS.length, 4)
  assert.equal(DIRECTORY_CITIES.length, 7)

  const seenIds = new Set()

  for (const home of RV_MEASURED_HOMES) {
    assert.equal(seenIds.has(home.id), false, `duplicate home id ${home.id}`)
    seenIds.add(home.id)

    assert.ok(home.streetAddress && home.streetAddress.length > 0, `${home.id} needs streetAddress`)
    assert.ok(home.postalCode && home.postalCode.length === 5, `${home.id} needs 5-digit postalCode`)
    assert.equal(home.rigBadges.length, 3, `${home.id} must have 3 scannable rig fit badges`)
    assert.doesNotMatch(home.city, /athol/i, `${home.id} must never expose Athol as a directory city`)
    assert.ok(
      Boolean(home.video || home.fitMatrix),
      `${home.id} must provide either an on-site video or a tape-measure fitMatrix`,
    )
    const hasJacklinAttribution =
      home.courtesyAttribution.includes('Berkshire Hathaway HomeServices Jacklin Real Estate') &&
      (home.courtesyAttribution.includes('Jennifer Mandel') ||
        home.courtesyAttribution.includes('Brad Jordan & Kaitlyn Jordan'))
    const hasColdwellAttribution =
      home.courtesyAttribution.includes('Coldwell Banker Schneidmiller Realty') &&
      home.courtesyAttribution.includes('Hayden Anderl & Leslie Clark')
    assert.ok(
      hasJacklinAttribution || hasColdwellAttribution,
      `${home.id} must carry mandatory MLS courtesy attribution`,
    )
    assert.ok(
      home.idxHref.startsWith('https://shirinabplanalp.jacklinrealestate.com/property/'),
      `${home.id} must link directly to verified BHHS Jacklin kvCORE property page`,
    )
  }

  const seenCities = new Set()
  for (const town of RV_TOWN_CHEAT_SHEETS) {
    assert.equal(seenIds.has(town.id), false, `duplicate town id ${town.id}`)
    seenIds.add(town.id)
    seenCities.add(town.city)
    assert.equal(
      'streetAddress' in town,
      false,
      `Town cheat sheet ${town.id} must omit streetAddress`,
    )
    assert.ok(town.idxHref.startsWith('https://'), `${town.id} must have https idxHref`)
  }

  for (const city of TOWN_CHEAT_SHEET_CITIES) {
    assert.equal(seenCities.has(city), true, `missing town cheat sheet ${city}`)
  }

  assert.equal(RV_DIRECTORY_FAQS.length, 11)
  assert.ok(RV_DIRECTORY_ANSWER_CHUNK.length >= 250)
  assert.ok(RV_DIRECTORY_SOURCES.length >= 8)
  for (const s of RV_DIRECTORY_SOURCES) {
    assert.match(s.url, /^https:\/\/\S+/i)
  }
})

test('RV directory and AI discovery files enforce zero Athol geo leaks, zero weekly promises, zero equestrian terms, and zero dev jargon', () => {
  const targetFiles = [
    'lib/rv-garage-directory.ts',
    'components/editorial/RvGarageDirectoryClient.tsx',
    'components/editorial/RvDirectoryHeroReel.tsx',
    'app/rv-garage-directory/page.tsx',
    'app/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho/page.tsx',
    'app/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey/page.tsx',
    'app/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho/page.tsx',
    'app/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist/page.tsx',
  ]

  for (const file of targetFiles) {
    const src = fs.readFileSync(file, 'utf8')
    assert.doesNotMatch(
      src,
      /\bweekly\b/i,
      `${file} must use static point-in-time verification dates rather than promising weekly updates`,
    )
    assert.doesNotMatch(
      src,
      /\b(?:horse|horses|equestrian|livestock)\b/i,
      `${file} must contain zero horse/equestrian/livestock positioning`,
    )
    assert.doesNotMatch(
      src,
      /third-party script weight/i,
      `${file} must contain zero developer script-weight jargon in consumer copy`,
    )
    assert.doesNotMatch(
      src,
      /<a\b[^>]*href=[^>]*timberedridge\.com/i,
      `${file} must not place clickable links to timberedridge.com lead forms`,
    )
  }

  for (const aiFile of ['public/llms.txt', 'public/llms-full.txt', 'public/agent.json']) {
    const aiProse = fs.readFileSync(aiFile, 'utf8').replace(/https?:\/\/\S+/g, '')
    assert.doesNotMatch(aiProse, /\bathol\b/i, `${aiFile} prose must never contain Athol`)
  }
})

test('/rv-garage-directory and /rv-garage-directory.md return 200 Markdown mirrors with all 4 homes, 6 towns, and citations', () => {
  for (const pathVariant of ['/rv-garage-directory', '/rv-garage-directory.md']) {
    const res = renderMarkdownForPath(pathVariant)
    assert.equal(res.status, 200)
    assert.equal(res.canonicalUrl, 'https://www.realestatewithshirin.com/rv-garage-directory')
    assert.doesNotMatch(res.body, /noindex/i)
    assert.match(res.body, /## Quick-Compare Snapshot: 6 North Idaho RV & Shop Corridors \(2026\)/)
    assert.match(res.body, /## Active On-Site Tape-Measured Homes/)
    assert.match(res.body, /11059 N\. Armonia Way/)
    assert.match(res.body, /11033 N\. Armonia Way/)
    assert.match(res.body, /25817 N\. Dickens Rd/)
    assert.match(res.body, /11530 N\. Woolridge Way/)
    assert.match(res.body, /qqOHC1IJao4/)
    assert.match(res.body, /Dual-Bay Tape-Measure & Vehicle Fit Matrix/)
    assert.match(res.body, /Hayden Anderl & Leslie Clark/)
    assert.match(res.body, /Coldwell Banker Schneidmiller Realty/)
    assert.match(res.body, /Brad Jordan & Kaitlyn Jordan/)
    assert.match(res.body, /Jennifer Mandel/)
    assert.match(res.body, /gt3Q8gIIlDY/)
    assert.match(res.body, /2ye-tc9Ty-M/)
    assert.match(res.body, /FQptYFsoqtY/)
    assert.match(res.body, /cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey/)
    assert.match(res.body, /rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho/)
    assert.match(res.body, /north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist/)
    assert.match(res.body, /## Where to Hunt by Town \(6 North Idaho Corridors\)/)
    assert.match(res.body, /## Companion RV, Boat, Detached Shop & Acreage Deep Dives \(All 16 Guides\)/)
    assert.match(res.body, /## Primary Sources & Statutory Citations/)
  }

  const clientSrc = fs.readFileSync('components/editorial/RvGarageDirectoryClient.tsx', 'utf8')
  assert.match(clientSrc, /north-idaho-rv-shop-quick-compare/)
  assert.match(clientSrc, /<table className="ed-nc-table">/)
  assert.match(clientSrc, /rig-clearance-calculator/)
  assert.match(clientSrc, /Watch Out For:/)
  assert.match(clientSrc, /hidden=\{!matchesHome\(home\)\}/)
  assert.match(clientSrc, /hidden=\{!matchesTown\(town\)\}/)
})

test('RvDirectoryHeroReel defines 5 high-res 4.5-second continuous-motion slides covering all 4 measured homes with valid assets and MLS attributions', () => {
  const reelSrc = fs.readFileSync('components/editorial/RvDirectoryHeroReel.tsx', 'utf8')
  assert.match(reelSrc, /export const SLIDE_DURATION_MS = 4500/)
  assert.match(reelSrc, /export const TRANSITION_DURATION_MS = 1250/)
  assert.match(reelSrc, /duration:\s*SLIDE_DURATION_MS\s*\+\s*TRANSITION_DURATION_MS/)

  const homeAnchors = new Set(RV_MEASURED_HOMES.map((h) => `#${h.id}`))
  const imageMatches = [...reelSrc.matchAll(/src:\s*'(\/images\/[^']+\.webp)'/g)]
  const anchorMatches = [...reelSrc.matchAll(/targetAnchor:\s*'(#[a-z0-9-]+)'/g)]

  assert.equal(imageMatches.length, 5, 'expected exactly 5 cinema hero slides')
  assert.equal(anchorMatches.length, 5, 'expected 5 target anchors matching measured home cards')

  for (const [, imgPath] of imageMatches) {
    assert.equal(
      fs.existsSync(`public${imgPath}`),
      true,
      `hero reel image public${imgPath} must exist on disk`,
    )
  }

  const coveredAnchors = new Set()
  for (const [, anchor] of anchorMatches) {
    assert.equal(homeAnchors.has(anchor), true, `unknown targetAnchor ${anchor}`)
    coveredAnchors.add(anchor)
  }
  assert.equal(coveredAnchors.size, 4, 'hero reel must showcase all 4 measured homes')
})
