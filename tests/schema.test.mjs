import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {
  AGENT_ID,
  AGENT_NODE,
  BASE_URL,
  BHHS_BRAND_ID,
  BRAND_LOGO,
  BUSINESS_BASE_NODE,
  BUSINESS_ID,
  JACKLIN_ID,
  JACKLIN_NODE,
  WEBSITE_ID,
  jsonLdGraph,
  serializeJsonLd,
} from '../lib/schema-ids.ts'
import { EMAIL, LICENSE_NUMBER, PHONE, YOUTUBE_URL } from '../lib/business.ts'

test('3-entity real estate graph cleanly separates #business, #agent, and #jacklin-real-estate', () => {
  assert.deepEqual(BUSINESS_BASE_NODE['@type'], ['RealEstateAgent', 'Organization'])
  assert.equal(BUSINESS_BASE_NODE['@id'], BUSINESS_ID)
  assert.equal(BUSINESS_BASE_NODE.founder['@id'], AGENT_ID)
  assert.equal(BUSINESS_BASE_NODE.memberOf['@id'], JACKLIN_ID)
  assert.ok(
    BUSINESS_BASE_NODE.sameAs.includes('https://www.youtube.com/@ThisIsNorthIdaho'),
    'BUSINESS_BASE_NODE.sameAs must include @ThisIsNorthIdaho YouTube channel',
  )

  assert.equal(AGENT_NODE['@type'], 'Person')
  assert.equal(AGENT_NODE['@id'], AGENT_ID)
  assert.equal(AGENT_NODE.worksFor['@id'], JACKLIN_ID)
  assert.equal(AGENT_NODE.affiliation['@id'], BUSINESS_ID)
  assert.equal(YOUTUBE_URL, 'https://www.youtube.com/@ThisIsNorthIdaho')
  assert.ok(
    AGENT_NODE.sameAs.includes('https://www.youtube.com/@ThisIsNorthIdaho'),
    'AGENT_NODE.sameAs must include @ThisIsNorthIdaho YouTube channel',
  )
  assert.ok(
    !JSON.stringify(AGENT_NODE).includes('Bend Premier'),
    'AGENT_NODE must stay anchored to North Idaho & BHHS Jacklin without former Oregon brokerage',
  )
  assert.ok(
    AGENT_NODE.hasCredential.some((c) => c.identifier === LICENSE_NUMBER),
    'AGENT_NODE must declare Idaho Real Estate License #1371861',
  )

  assert.equal(JACKLIN_NODE['@type'], 'Organization')
  assert.equal(JACKLIN_NODE['@id'], JACKLIN_ID)
  assert.equal(JACKLIN_NODE.brand['@id'], BHHS_BRAND_ID)
  assert.equal(JACKLIN_NODE.address['@type'], 'PostalAddress')
  assert.ok(Array.isArray(JACKLIN_NODE.contactPoint) && JACKLIN_NODE.contactPoint.length >= 1)
  assert.equal(JACKLIN_NODE.contactPoint[0]['@type'], 'ContactPoint')
  assert.ok(JACKLIN_NODE.contactPoint[0].contactType.length > 0)
  assert.ok(JACKLIN_NODE.contactPoint[0].telephone.length > 0)
  assert.equal(
    JACKLIN_NODE.contactPoint[0].email,
    undefined,
    '#jacklin-real-estate office ContactPoint must omit Shirin personal email',
  )
})

test('#business includes 512x512 square #brand-logo, PostalAddress, and ContactPoint', () => {
  assert.equal(BRAND_LOGO.url, `${BASE_URL}/logo.png`)
  assert.equal(BRAND_LOGO.width, 512)
  assert.equal(BRAND_LOGO.height, 512)
  assert.ok(fs.existsSync('public/logo.png'), 'public/logo.png must exist on disk')

  assert.equal(BUSINESS_BASE_NODE.address['@type'], 'PostalAddress')
  assert.equal(BUSINESS_BASE_NODE.address.streetAddress, '1927 W. Riverstone Drive')
  assert.equal(BUSINESS_BASE_NODE.address.postalCode, '83814')

  assert.ok(Array.isArray(BUSINESS_BASE_NODE.contactPoint) && BUSINESS_BASE_NODE.contactPoint.length >= 1)
  const cp = BUSINESS_BASE_NODE.contactPoint[0]
  assert.equal(cp['@type'], 'ContactPoint')
  assert.equal(cp.contactType, 'real estate buyer and seller inquiries')
  assert.equal(cp.telephone, PHONE)
  assert.equal(cp.email, EMAIL)
  assert.equal(cp.url, `${BASE_URL}/contact`)
})

test('serializeJsonLd escapes < characters and jsonLdGraph resolves all Place references without duplicates', () => {
  const graph = jsonLdGraph([
    {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/test#webpage`,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': BUSINESS_ID },
    },
  ])
  const ids = graph['@graph'].map((n) => n['@id']).filter(Boolean)
  assert.equal(ids.length, new Set(ids).size, 'jsonLdGraph must never emit duplicate @id definitions')

  const overriddenGraph = jsonLdGraph([
    { ...BUSINESS_BASE_NODE, description: 'Homepage override test' },
    { '@type': 'WebPage', '@id': `${BASE_URL}/#webpage`, isPartOf: { '@id': WEBSITE_ID } },
  ])
  const overriddenIds = overriddenGraph['@graph'].map((n) => n['@id']).filter(Boolean)
  assert.ok(
    overriddenIds.indexOf(BUSINESS_ID) < overriddenIds.indexOf(JACKLIN_ID),
    'jsonLdGraph must keep #business ahead of #jacklin-real-estate even when #business is overridden',
  )

  const serialized = serializeJsonLd({ html: '</script><script>alert(1)</script>' })
  assert.ok(!serialized.includes('</script>'))
  assert.ok(serialized.includes('\\u003c/script>'))
})

test('app/layout.tsx emits 0 JSON-LD scripts and all route templates use serializeJsonLd', () => {
  const layout = fs.readFileSync('app/layout.tsx', 'utf8')
  assert.equal((layout.match(/application\/ld\+json/g) || []).length, 0)

  const files = []
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name.endsWith('.tsx')) files.push(full)
    }
  }
  walk('app')
  walk('components')

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    const count = (content.match(/application\/ld\+json/g) || []).length
    assert.ok(count <= 1, `${file} emitted ${count} JSON-LD scripts (expected <= 1)`)
    if (count === 1) {
      assert.ok(
        content.includes('serializeJsonLd('),
        `${file} must serialize JSON-LD with serializeJsonLd() for < escaping`,
      )
      assert.ok(
        !content.includes('JSON.stringify('),
        `${file} still contains raw JSON.stringify() alongside application/ld+json`,
      )
    }
  }
})
