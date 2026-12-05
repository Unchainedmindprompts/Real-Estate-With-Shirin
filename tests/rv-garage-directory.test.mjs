import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  DIRECTORY_CITIES,
  RV_DIRECTORY_FAQS,
  RV_DIRECTORY_SOURCES,
  RV_GARAGE_DIRECTORY_ENTRIES,
} from '../lib/rv-garage-directory.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

test('RV_GARAGE_DIRECTORY_ENTRIES enforces all 10 benchmarks, 3 tiers, 6 cities, and strict MLS/address boundaries', () => {
  assert.equal(RV_GARAGE_DIRECTORY_ENTRIES.length, 10)

  const tierCounts = {
    'active-verified': 0,
    'builder-coming-soon': 0,
    'subdivision-reference': 0,
  }
  const seenCities = new Set()
  const seenIds = new Set()

  for (const entry of RV_GARAGE_DIRECTORY_ENTRIES) {
    assert.equal(seenIds.has(entry.id), false, `duplicate entry id ${entry.id}`)
    seenIds.add(entry.id)
    tierCounts[entry.tier]++
    seenCities.add(entry.city)

    if (entry.tier === 'active-verified') {
      assert.ok(entry.streetAddress && entry.streetAddress.length > 0, `${entry.id} needs streetAddress`)
      assert.ok(entry.postalCode && entry.postalCode.length === 5, `${entry.id} needs 5-digit postalCode`)
      assert.ok(
        entry.courtesyAttribution &&
          entry.courtesyAttribution.includes('Jennifer Mandel') &&
          entry.courtesyAttribution.includes('Berkshire Hathaway HomeServices Jacklin Real Estate'),
        `${entry.id} must carry mandatory MLS courtesy attribution`,
      )
      assert.ok(
        entry.idxHref.startsWith('https://shirinabplanalp.jacklinrealestate.com/property/'),
        `${entry.id} must link directly to verified BHHS Jacklin kvCORE property page`,
      )
    } else {
      assert.equal(
        entry.streetAddress,
        undefined,
        `Tier 2/3 entry ${entry.id} must omit streetAddress`,
      )
    }
  }

  assert.equal(tierCounts['active-verified'], 2)
  assert.equal(tierCounts['builder-coming-soon'], 4)
  assert.equal(tierCounts['subdivision-reference'], 4)

  for (const city of DIRECTORY_CITIES) {
    assert.equal(seenCities.has(city), true, `missing city ${city}`)
  }

  assert.equal(RV_DIRECTORY_FAQS.length, 6)
  assert.ok(RV_DIRECTORY_SOURCES.length >= 7)
  for (const s of RV_DIRECTORY_SOURCES) {
    assert.match(s.url, /^https:\/\/\S+/i)
  }
})

test('RV directory files enforce zero weekly update promises, zero equestrian terms, and zero builder lead-form leaks', () => {
  const targetFiles = [
    'lib/rv-garage-directory.ts',
    'components/editorial/RvGarageDirectoryClient.tsx',
    'app/rv-garage-directory/page.tsx',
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
      /<a\b[^>]*href=[^>]*timberedridge\.com/i,
      `${file} must not place clickable links to timberedridge.com lead forms`,
    )
  }
})

test('/rv-garage-directory and /rv-garage-directory.md return 200 Markdown dossiers with all 10 folios and citations', () => {
  for (const pathVariant of ['/rv-garage-directory', '/rv-garage-directory.md']) {
    const res = renderMarkdownForPath(pathVariant)
    assert.equal(res.status, 200)
    assert.equal(res.canonicalUrl, 'https://www.realestatewithshirin.com/rv-garage-directory')
    assert.doesNotMatch(res.body, /noindex/i)
    assert.match(res.body, /### Folio 01 — 11059 N\. Armonia Way/)
    assert.match(res.body, /### Folio 10 — Sandpoint, Sagle & Selle Valley/)
    assert.match(res.body, /Jennifer Mandel/)
    assert.match(res.body, /2ye-tc9Ty-M/)
    assert.match(res.body, /FQptYFsoqtY/)
    assert.match(res.body, /## Primary Sources & Statutory Citations/)
  }
})
