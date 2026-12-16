import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  NEW_BUILD_CITIES,
  NEW_BUILD_FILTER_OPTIONS,
  NEW_BUILD_TOWN_CHEAT_SHEETS,
  NEW_CONSTRUCTION_ENTRIES,
  NEW_CONSTRUCTION_FAQS,
  NEW_CONSTRUCTION_SOURCES,
  NORTH_IDAHO_BUILDER_MATRIX,
} from '../lib/new-construction-directory.ts'
import { AGENT_NODE, BUSINESS_BASE_NODE } from '../lib/schema-ids.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

test('NEW_CONSTRUCTION_ENTRIES (12 options), NORTH_IDAHO_BUILDER_MATRIX (10 builders), and NEW_BUILD_TOWN_CHEAT_SHEETS (5 towns) enforce structure and MLS courtesy rules', () => {
  assert.equal(NEW_CONSTRUCTION_ENTRIES.length, 12)
  assert.equal(NEW_BUILD_FILTER_OPTIONS[0].label, 'All 12 Audited Specs & Enclaves')
  assert.equal(NORTH_IDAHO_BUILDER_MATRIX.length, 10)
  assert.equal(NEW_BUILD_TOWN_CHEAT_SHEETS.length, 5)
  assert.equal(NEW_BUILD_CITIES.length, 5)
  assert.equal(NEW_BUILD_FILTER_OPTIONS.length, 5)
  assert.equal(NEW_CONSTRUCTION_FAQS.length, 11)
  assert.ok(NEW_CONSTRUCTION_SOURCES.length >= 15)

  const seenIds = new Set()

  for (const entry of NEW_CONSTRUCTION_ENTRIES) {
    assert.equal(seenIds.has(entry.id), false, `duplicate entry id ${entry.id}`)
    seenIds.add(entry.id)
    assert.ok(['active', 'pending', 'sold'].includes(entry.listingStatus))
    assert.equal(entry.postalCode.length, 5, `${entry.id} needs 5-digit postalCode`)
    assert.equal(entry.auditBadges.length, 3, `${entry.id} must have 3 scannable audit badges`)
    assert.ok(entry.idxHref.startsWith('https://'), `${entry.id} must have https idxHref`)
    assert.ok(entry.guideHref.startsWith('/'), `${entry.id} must have internal guideHref`)
    assert.doesNotMatch(entry.city, /athol/i, `${entry.id} must never expose Athol as a directory city`)

    if (entry.mlsNumber) {
      assert.ok(
        entry.courtesyAttribution && entry.courtesyAttribution.length > 20,
        `${entry.id} citing ${entry.mlsNumber} must carry mandatory Idaho Code § 54-2053 courtesy attribution`,
      )
    }

    for (const photo of entry.photos ?? []) {
      assert.equal(
        fs.existsSync(`public${photo.src}`),
        true,
        `${entry.id} photo public${photo.src} must exist on disk`,
      )
    }
  }

  const drHortonIds = [
    'dr-horton-grand-mill-spokane-river-cda',
    'dr-horton-pinewood-sapphire-plan-cda',
    'dr-horton-pinewood-opal-plan-cda',
  ]
  for (const id of drHortonIds) {
    const found = NEW_CONSTRUCTION_ENTRIES.find((e) => e.id === id)
    assert.ok(found, `expected D.R. Horton entry ${id}`)
    assert.equal(found.city, "Coeur d'Alene")
    assert.ok((found.photos ?? []).length >= 10, `${id} must include at least 10 curated Nikon Z 8 photos`)
    assert.ok(found.courtesyAttribution?.includes('D.R. Horton'), `${id} must include D.R. Horton attribution`)
  }
  assert.match(
    NEW_CONSTRUCTION_ENTRIES.find((e) => e.id === 'dr-horton-grand-mill-spokane-river-cda')
      ?.courtesyAttribution ?? '',
    /Lilia Sandberg, DRH Realty Company, Inc\./,
    'Grand Mill must credit listing agent Lilia Sandberg, DRH Realty Company, Inc.',
  )
  for (const pinewoodId of [
    'dr-horton-pinewood-sapphire-plan-cda',
    'dr-horton-pinewood-opal-plan-cda',
  ]) {
    assert.match(
      NEW_CONSTRUCTION_ENTRIES.find((e) => e.id === pinewoodId)?.courtesyAttribution ?? '',
      /Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate/,
      `${pinewoodId} must credit listing agents Felix Oleynik & Dan Carpenter, BHHS Jacklin Real Estate`,
    )
  }
  const grandMillEntry = NEW_CONSTRUCTION_ENTRIES.find(
    (e) => e.id === 'dr-horton-grand-mill-spokane-river-cda',
  )
  assert.equal(grandMillEntry?.video?.watchUrl, 'https://www.youtube.com/watch?v=q3seyc3v6Cg')
  assert.equal(
    grandMillEntry?.video?.embedUrl,
    'https://www.youtube-nocookie.com/embed/q3seyc3v6Cg?rel=0',
  )
  const sapphireEntry = NEW_CONSTRUCTION_ENTRIES.find(
    (e) => e.id === 'dr-horton-pinewood-sapphire-plan-cda',
  )
  assert.equal(sapphireEntry?.video?.watchUrl, 'https://www.youtube.com/watch?v=HEqMkZlHII8')
  assert.equal(
    sapphireEntry?.video?.embedUrl,
    'https://www.youtube-nocookie.com/embed/HEqMkZlHII8?rel=0',
  )
  assert.ok(
    NORTH_IDAHO_BUILDER_MATRIX.some((b) => b.id === 'builder-dr-horton'),
    'NORTH_IDAHO_BUILDER_MATRIX must include D.R. Horton',
  )

  const haydenCrownEntry = NEW_CONSTRUCTION_ENTRIES.find(
    (e) => e.id === 'hayden-homes-crown-reserve-post-falls',
  )
  assert.ok(haydenCrownEntry, 'expected dedicated Hayden Homes at Crown Reserve directory entry')
  assert.equal(haydenCrownEntry.city, 'Post Falls')
  assert.equal(haydenCrownEntry.priceLabel, 'From $414,990')
  assert.equal(haydenCrownEntry.mlsNumber, undefined)
  assert.equal(haydenCrownEntry.photos, undefined, 'omit stock photos ahead of on-site Nikon Z 8 shoot')
  assert.deepEqual(haydenCrownEntry.filters, ['under-450k', 'single-level', 'family-4-5-bed'])
  assert.equal(
    haydenCrownEntry.guideHref,
    '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
  )
  const haydenBuilderRow = NORTH_IDAHO_BUILDER_MATRIX.find((b) => b.id === 'builder-hayden-homes')
  assert.equal(
    haydenBuilderRow?.guideHref,
    '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
  )
  const architerraBuilderRow = NORTH_IDAHO_BUILDER_MATRIX.find((b) => b.id === 'builder-architerra')
  assert.equal(
    architerraBuilderRow?.guideHref,
    '/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide',
  )

  for (const builder of NORTH_IDAHO_BUILDER_MATRIX) {
    assert.equal(seenIds.has(builder.id), false, `duplicate builder id ${builder.id}`)
    seenIds.add(builder.id)
    assert.ok(builder.guideHref.startsWith('/'))
  }

  for (const town of NEW_BUILD_TOWN_CHEAT_SHEETS) {
    assert.equal(seenIds.has(town.id), false, `duplicate town id ${town.id}`)
    seenIds.add(town.id)
    assert.ok(town.idxHref.includes('yearbuilt=2025'), `${town.id} must use numeric yearbuilt=2025 MLS filter`)
  }
})

test('NewConstructionHeroReel defines 5 continuous-motion 4.5s slides matching valid assets and anchors', () => {
  const reelSrc = fs.readFileSync('components/editorial/NewConstructionHeroReel.tsx', 'utf8')
  assert.match(reelSrc, /export const SLIDE_DURATION_MS = 4500/)
  assert.match(reelSrc, /export const TRANSITION_DURATION_MS = 1250/)
  assert.match(reelSrc, /duration:\s*SLIDE_DURATION_MS\s*\+\s*TRANSITION_DURATION_MS/)

  const entryAnchors = new Set(NEW_CONSTRUCTION_ENTRIES.map((e) => `#${e.id}`))
  const imageMatches = [...reelSrc.matchAll(/src:\s*'(\/images\/[^']+\.webp)'/g)]
  const anchorMatches = [...reelSrc.matchAll(/targetAnchor:\s*'(#[a-z0-9-]+)'/g)]

  assert.equal(imageMatches.length, 5)
  assert.equal(anchorMatches.length, 5)

  for (const [, imgPath] of imageMatches) {
    assert.equal(fs.existsSync(`public${imgPath}`), true, `missing hero asset public${imgPath}`)
  }
  for (const [, anchor] of anchorMatches) {
    assert.equal(entryAnchors.has(anchor), true, `unknown hero targetAnchor ${anchor}`)
  }
})

test('New Construction Directory files & Facebook entity link enforce standing Kodecite guardrails', () => {
  assert.ok(BUSINESS_BASE_NODE.sameAs.includes('https://www.facebook.com/ShirinBend'))
  assert.ok(AGENT_NODE.sameAs.includes('https://www.facebook.com/ShirinBend'))
  assert.ok(!BUSINESS_BASE_NODE.sameAs.includes('https://www.facebook.com/ShirinRealty'))

  const targetFiles = [
    'lib/new-construction-directory.ts',
    'components/editorial/NewConstructionHeroReel.tsx',
    'components/editorial/NewConstructionDirectoryClient.tsx',
    'app/new-construction-directory/page.tsx',
  ]

  for (const file of targetFiles) {
    const src = fs.readFileSync(file, 'utf8')
    assert.doesNotMatch(src, /\bweekly\b/i, `${file} must not promise weekly updates`)
    assert.doesNotMatch(src, /\bathol\b/i, `${file} must contain zero Athol geo leaks`)
    assert.doesNotMatch(
      src,
      /\b(?:horse|horses|equestrian|livestock)\b/i,
      `${file} must contain zero horse/equestrian/livestock positioning`,
    )
    assert.doesNotMatch(
      src,
      /third-party script weight/i,
      `${file} must contain zero developer script-weight jargon`,
    )
    assert.doesNotMatch(
      src,
      /timberedridge\.com/i,
      `${file} must not link to builder lead-capture domain timberedridge.com`,
    )
  }
})

test('/new-construction-directory and /new-construction-directory.md return rich 200 Markdown mirrors', () => {
  for (const pathVariant of ['/new-construction-directory', '/new-construction-directory.md']) {
    const res = renderMarkdownForPath(pathVariant)
    assert.equal(res.status, 200)
    assert.equal(
      res.canonicalUrl,
      'https://www.realestatewithshirin.com/new-construction-directory',
    )
    assert.doesNotMatch(res.body, /noindex/i)
    assert.match(res.body, /# New Construction Homes in North Idaho \(2026\)/)
    assert.match(res.body, /11530 N\. Woolridge Way/)
    assert.match(res.body, /D\.R\. Horton at Grand Mill/)
    assert.match(res.body, /D\.R\. Horton at Pinewood/)
    assert.match(res.body, /DOMA Coffee Roasting Company/)
    assert.match(res.body, /q3seyc3v6Cg/)
    assert.match(res.body, /HEqMkZlHII8/)
    assert.match(res.body, /Felix Oleynik & Dan Carpenter/)
    assert.match(res.body, /Lilia Sandberg/)
    assert.match(res.body, /Crown Reserve/)
    assert.match(res.body, /Honeysuckle Glade/)
    assert.match(res.body, /## Part 02 — 10 Active North Idaho Homebuilders Compared/)
    assert.match(res.body, /## Part 03 — 5-Town New Construction Cheat-Sheets/)
    assert.match(res.body, /## Primary Sources & Statutory Citations/)
  }

  const cdaSpokeMd = renderMarkdownForPath(
    '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders.md',
  )
  assert.equal(cdaSpokeMd.status, 200)
  assert.match(cdaSpokeMd.body, /Pinewood/)
  assert.match(cdaSpokeMd.body, /Grand Mill/)
  assert.match(cdaSpokeMd.body, /Felix Oleynik & Dan Carpenter/)
  assert.match(cdaSpokeMd.body, /Lilia Sandberg/)

  const pageSrc = fs.readFileSync('app/new-construction-directory/page.tsx', 'utf8')
  const heroSrc = fs.readFileSync('components/editorial/NewConstructionHeroReel.tsx', 'utf8')
  const clientSrc = fs.readFileSync('components/editorial/NewConstructionDirectoryClient.tsx', 'utf8')
  assert.match(pageSrc, /New Construction Homes in North Idaho \(2026\)/)
  assert.match(heroSrc, /New Construction Homes/)
  assert.match(clientSrc, /true-finished-cost-estimator/)
  assert.match(clientSrc, /north-idaho-new-construction-quick-compare/)
  assert.match(clientSrc, /<table className="ed-nc-table">/)
  assert.match(clientSrc, /hidden=\{!matchesFilters\(entry\)\}/)
  assert.match(clientSrc, /hidden=\{!townMatches\}/)
})
