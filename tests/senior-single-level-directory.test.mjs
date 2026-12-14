import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  SENIOR_DIRECTORY_FAQS,
  SENIOR_DIRECTORY_SOURCES,
  SENIOR_FILTER_OPTIONS,
  SENIOR_TOWN_CHEAT_SHEETS,
  SENIOR_VERIFIED_ENTRIES,
} from '../lib/senior-single-level-directory.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

test('SENIOR_VERIFIED_ENTRIES (12 options) and SENIOR_TOWN_CHEAT_SHEETS (5 towns) enforce SRES structure, MLS attribution, and citations', () => {
  assert.equal(SENIOR_VERIFIED_ENTRIES.length, 12)
  assert.equal(SENIOR_FILTER_OPTIONS[0].label, 'All 12 Verified Options')
  assert.equal(SENIOR_TOWN_CHEAT_SHEETS.length, 5)
  assert.equal(SENIOR_FILTER_OPTIONS.length, 5)
  assert.equal(SENIOR_DIRECTORY_FAQS.length, 6)
  assert.ok(SENIOR_DIRECTORY_SOURCES.length >= 8)

  const cda55Ids = SENIOR_VERIFIED_ENTRIES.filter((e) => e.city === "Coeur d'Alene").map(
    (e) => e.id,
  )
  assert.deepEqual(cda55Ids, ['delcardo-village-55-plus-cda', 'meadow-ranch-55-plus-cda'])

  const seenIds = new Set()

  for (const entry of SENIOR_VERIFIED_ENTRIES) {
    assert.equal(seenIds.has(entry.id), false, `duplicate entry id ${entry.id}`)
    seenIds.add(entry.id)
    assert.ok(entry.postalCode.length === 5, `${entry.id} needs 5-digit postalCode`)
    assert.equal(entry.sresBadges.length, 3, `${entry.id} must have 3 scannable SRES badges`)
    assert.ok(entry.idxHref.startsWith('https://'), `${entry.id} must have https idxHref`)
    assert.ok(entry.guideHref.startsWith('/'), `${entry.id} must have internal guideHref`)
    assert.doesNotMatch(entry.city, /athol/i, `${entry.id} must never expose Athol as a directory city`)

    if (entry.streetAddress) {
      assert.ok(
        entry.courtesyAttribution &&
          entry.courtesyAttribution.includes('Coldwell Banker Schneidmiller Realty') &&
          entry.courtesyAttribution.includes('Hayden Anderl & Leslie Clark'),
        `${entry.id} active MLS listing must carry mandatory courtesy attribution`,
      )
    }
  }

  for (const town of SENIOR_TOWN_CHEAT_SHEETS) {
    assert.equal(seenIds.has(town.id), false, `duplicate town id ${town.id}`)
    seenIds.add(town.id)
    assert.ok(town.idxHref.startsWith('https://'), `${town.id} must have https idxHref`)
  }

  for (const src of SENIOR_DIRECTORY_SOURCES) {
    assert.match(src.url, /^https:\/\/\S+/i)
  }
})

test('Phase 3 55+ Directory & Greenstone Homes guide enforce zero Athol leaks, zero weekly promises, zero equestrian terms, and zero dev jargon', () => {
  const targetFiles = [
    'lib/senior-single-level-directory.ts',
    'components/editorial/SeniorSingleLevelDirectoryClient.tsx',
    'app/55-plus-single-level-directory/page.tsx',
    'app/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide/page.tsx',
    'app/articles/55-plus-single-level-new-construction-post-falls-idaho/page.tsx',
    'app/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus/page.tsx',
  ]

  for (const file of targetFiles) {
    const src = fs.readFileSync(file, 'utf8')
    assert.doesNotMatch(src, /\bweekly\b/i, `${file} must not promise weekly updates`)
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
      /<a\b[^>]*href=[^>]*timberedridge\.com/i,
      `${file} must not link to timberedridge.com lead forms`,
    )
  }
})

test('/55-plus-single-level-directory and Greenstone Homes Post Falls guide return rich 200 Markdown mirrors', () => {
  for (const pathVariant of [
    '/55-plus-single-level-directory',
    '/55-plus-single-level-directory.md',
  ]) {
    const res = renderMarkdownForPath(pathVariant)
    assert.equal(res.status, 200)
    assert.equal(
      res.canonicalUrl,
      'https://www.realestatewithshirin.com/55-plus-single-level-directory',
    )
    assert.doesNotMatch(res.body, /noindex/i)
    assert.match(res.body, /Trutina at North Place/)
    assert.match(res.body, /Delcardo Village \(55\+\)/)
    assert.match(res.body, /Meadow Ranch \(55\+\)/)
    assert.match(res.body, /The Village at Syringa Gardens \(55\+\)/)
    assert.match(res.body, /Golden Spike Estates \(55\+\)/)
    assert.match(res.body, /11530 N\. Woolridge Way/)
    assert.match(res.body, /Hayden Anderl & Leslie Clark/)
    assert.match(res.body, /## 5-Town North Idaho SRES® Snow, Hospital & Downsizing Matrix/)
    assert.match(res.body, /## Primary Sources & Statutory Citations/)
  }

  const greenstoneMd = renderMarkdownForPath(
    '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide.md',
  )
  assert.equal(greenstoneMd.status, 200)
  assert.match(greenstoneMd.body, /Montrose/)
  assert.match(greenstoneMd.body, /Trutina/)
  assert.match(greenstoneMd.body, /## Primary Sources & Citations/)

  const retiringMd = renderMarkdownForPath(
    '/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus.md',
  )
  assert.equal(retiringMd.status, 200)
  assert.match(retiringMd.body, /Kootenai County, ID/)
  assert.match(retiringMd.body, /Spokane County, WA/)
  assert.match(retiringMd.body, /Delcardo Village/)
  assert.match(retiringMd.body, /## Primary Sources & Citations/)
})
