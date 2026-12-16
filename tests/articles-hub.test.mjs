import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {
  ARTICLE_HUB_CATEGORIES,
  ARTICLES_INDEX,
  articleMatchesCategory,
  getArticleCategories,
} from '../lib/articles-index.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

test('ARTICLES_INDEX (68+ guides) organizes every article into the 7 North Idaho specialty categories with zero orphans', () => {
  assert.deepEqual(ARTICLE_HUB_CATEGORIES, [
    'All',
    'New Construction',
    'RV, Shops & Acreage',
    '55+ & SRES®',
    'Relocation & Towns',
    'Prices, Taxes & Buying',
    'Sellers & Market',
  ])

  const validSpecialties = new Set(ARTICLE_HUB_CATEGORIES.filter((c) => c !== 'All'))

  // Every app/articles/*/page.tsx route must be registered in ARTICLES_INDEX
  const diskSlugs = fs
    .readdirSync(path.join('app', 'articles'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join('app', 'articles', d.name, 'page.tsx')))
    .map((d) => d.name)
    .sort()

  assert.equal(
    ARTICLES_INDEX.length,
    diskSlugs.length,
    `ARTICLES_INDEX (${ARTICLES_INDEX.length}) must match app/articles/*/page.tsx count (${diskSlugs.length})`,
  )
  assert.ok(ARTICLES_INDEX.length >= 75, `expected >= 75 guides, found ${ARTICLES_INDEX.length}`)

  const seenHrefs = new Set()
  for (const entry of ARTICLES_INDEX) {
    assert.equal(seenHrefs.has(entry.href), false, `duplicate article href ${entry.href}`)
    seenHrefs.add(entry.href)
    assert.equal(
      validSpecialties.has(entry.category),
      true,
      `${entry.href} primary category "${entry.category}" must belong to the 6 specialty tabs`,
    )
    for (const tag of getArticleCategories(entry)) {
      assert.equal(
        validSpecialties.has(tag),
        true,
        `${entry.href} category tag "${tag}" must belong to the 6 specialty tabs`,
      )
    }
    assert.equal(articleMatchesCategory(entry, 'All'), true)
  }

  // Spot-check expected counts & multi-category specialty matches
  const newConstruction = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, 'New Construction'))
  const rvShopsAcreage = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, 'RV, Shops & Acreage'))
  const seniorSres = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, '55+ & SRES®'))
  const relocationTowns = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, 'Relocation & Towns'))
  const pricesTaxesBuying = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, 'Prices, Taxes & Buying'))
  const sellersMarket = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, 'Sellers & Market'))

  assert.ok(newConstruction.length >= 10, `expected >= 10 New Construction guides, found ${newConstruction.length}`)
  assert.ok(rvShopsAcreage.length >= 13, `expected >= 13 RV, Shops & Acreage guides, found ${rvShopsAcreage.length}`)
  assert.ok(seniorSres.length >= 6, `expected >= 6 55+ & SRES® guides, found ${seniorSres.length}`)
  assert.ok(relocationTowns.length >= 16, `expected >= 16 Relocation & Towns guides, found ${relocationTowns.length}`)
  assert.ok(pricesTaxesBuying.length >= 22, `expected >= 22 Prices, Taxes & Buying guides, found ${pricesTaxesBuying.length}`)
  assert.ok(sellersMarket.length >= 8, `expected >= 8 Sellers & Market guides, found ${sellersMarket.length}`)

  // Verify the 5 blind-spot guides match their intended primary & multi-category tabs
  const bySlug = (slug) => ARTICLES_INDEX.find((a) => a.href === `/articles/${slug}`)
  assert.ok(articleMatchesCategory(bySlug('best-neighborhoods-coeur-dalene-idaho-buyer-guide'), 'Relocation & Towns'))
  assert.ok(articleMatchesCategory(bySlug('best-neighborhoods-post-falls-idaho-buyer-guide'), 'Relocation & Towns'))
  assert.ok(articleMatchesCategory(bySlug('selling-home-with-shop-rv-garage-acreage-north-idaho'), 'Sellers & Market'))
  assert.ok(articleMatchesCategory(bySlug('selling-home-with-shop-rv-garage-acreage-north-idaho'), 'RV, Shops & Acreage'))
  assert.ok(articleMatchesCategory(bySlug('new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide'), 'New Construction'))
  assert.ok(articleMatchesCategory(bySlug('new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide'), 'RV, Shops & Acreage'))
  assert.ok(articleMatchesCategory(bySlug('moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide'), 'Relocation & Towns'))
  assert.ok(articleMatchesCategory(bySlug('moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide'), '55+ & SRES®'))
  assert.ok(articleMatchesCategory(bySlug('cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey'), 'RV, Shops & Acreage'))
  assert.ok(articleMatchesCategory(bySlug('rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho'), 'RV, Shops & Acreage'))
  assert.ok(articleMatchesCategory(bySlug('north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist'), 'RV, Shops & Acreage'))

  // /articles.md mirror groups by the 6 specialty headings
  const articlesMd = renderMarkdownForPath('/articles.md')
  assert.equal(articlesMd.status, 200)
  for (const cat of validSpecialties) {
    assert.ok(
      articlesMd.body.includes(`## ${cat} (`),
      `/articles.md must render specialty section heading "## ${cat}"`,
    )
  }
})

test('built /articles SSR HTML renders 100% of ARTICLES_INDEX <a href> links in the initial DOM', (t) => {
  const builtArticlesHubPath = path.join('.next', 'server', 'app', 'articles.html')
  if (!fs.existsSync(builtArticlesHubPath)) {
    t.skip('No .next/server/app/articles.html present — run npm run build first')
    return
  }

  const html = fs.readFileSync(builtArticlesHubPath, 'utf8')
  for (const entry of ARTICLES_INDEX) {
    const escapedHref = entry.href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const anchorRe = new RegExp(`<a\\b[^>]*\\bhref=["']${escapedHref}["']`, 'i')
    assert.match(
      html,
      anchorRe,
      `built /articles SSR HTML is missing <a href="${entry.href}"> — slice() crawlability regression!`,
    )
  }
})
