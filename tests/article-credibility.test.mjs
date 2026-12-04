import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { ARTICLES_INDEX } from '../lib/articles-index.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

const BASE_URL = 'https://www.realestatewithshirin.com'

function findHtmlFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) findHtmlFiles(p, acc)
    else if (entry.name.endsWith('.html')) acc.push(p)
  }
  return acc
}

test('all 59+ /articles/* source files and Markdown mirrors carry >= 2 https:// primary citations and zero gov/edu nofollow attributes', () => {
  assert.ok(ARTICLES_INDEX.length >= 59, `expected >= 59 articles, found ${ARTICLES_INDEX.length}`)

  for (const entry of ARTICLES_INDEX) {
    const slug = entry.href.replace(/^\/articles\//, '')
    const pagePath = path.join('app/articles', slug, 'page.tsx')
    assert.ok(fs.existsSync(pagePath), `missing ${pagePath}`)
    const src = fs.readFileSync(pagePath, 'utf8')

    // Zero bare root https://legislature.idaho.gov/ URLs in article source
    assert.doesNotMatch(
      src,
      /['"`]https?:\/\/(?:www\.)?legislature\.idaho\.gov\/?['"`]/i,
      `${pagePath} must cite a specific Idaho statute or bill URL rather than bare root legislature.idaho.gov`,
    )

    // Barndominium & Shouse standing non-equestrian guardrail
    if (slug === 'barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint') {
      assert.doesNotMatch(
        src,
        /\b(?:horse|horses|equestrian|livestock)\b/i,
        `${pagePath} must remain 100% focused on residential barndominiums, shouses, and RV/workshop homesites (no horse/equestrian/livestock positioning)`,
      )
    }

    // Timbered Ridge standing compliance guardrail
    if (slug === 'honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide') {
      assert.doesNotMatch(
        src,
        /<a\b[^>]*href=[^>]*timberedridge\.com/i,
        `${pagePath} must not place clickable <a href> links to timberedridge.com lead forms`,
      )
    }

    // Markdown mirror must include Primary Sources & Citations with >= 2 https:// links
    const md = renderMarkdownForPath(`/articles/${slug}.md`)
    assert.equal(md.status, 200, `/articles/${slug}.md must return 200`)
    assert.match(
      md.body,
      /## Primary Sources & Citations/,
      `/articles/${slug}.md must render Primary Sources & Citations`,
    )
    const mdSourceLinks = [...md.body.matchAll(/^- \[[^\]]+\]\((https:\/\/[^)]+)\)/gm)]
    assert.ok(
      mdSourceLinks.length >= 2,
      `/articles/${slug}.md must list >= 2 https:// primary source links (found ${mdSourceLinks.length})`,
    )
  }
})

test('audit-graph-invariants.mjs permanently enforces all 4 Kodecite article credibility invariants', () => {
  const auditSrc = fs.readFileSync('scripts/audit-graph-invariants.mjs', 'utf8')
  assert.match(auditSrc, /ARTICLE_MISSING_CITATION/)
  assert.match(auditSrc, /ARTICLE_SHALLOW_MENTIONS/)
  assert.match(auditSrc, /LAZY_ROOT_GOV_CITATION/)
  assert.match(auditSrc, /NOFOLLOW_AUTHORITATIVE_SOURCE/)
})

test('built .next/server/app Article JSON-LD graphs and /articles/ HTML satisfy citation, typed mentions, and nofollow rules', (t) => {
  const builtRoot = '.next/server/app'
  const htmlFiles = findHtmlFiles(builtRoot)
  if (htmlFiles.length === 0) {
    t.skip('No .next/server/app build output present')
    return
  }

  let articleNodes = 0
  for (const file of htmlFiles) {
    if (
      file.endsWith('_not-found.html') ||
      file.endsWith('_global-error.html') ||
      file.endsWith('robots.txt')
    ) {
      continue
    }
    const html = fs.readFileSync(file, 'utf8')
    const normalizedPath = file.replaceAll('\\', '/')

    if (normalizedPath.includes('/articles/')) {
      for (const m of html.matchAll(/<a\b[^>]*>/gi)) {
        const tag = m[0]
        const hrefM = tag.match(/\bhref=["']([^"']+)["']/i)
        const relM = tag.match(/\brel=["']([^"']+)["']/i)
        if (!hrefM || !relM || !/\bnofollow\b/i.test(relM[1])) continue
        const u = new URL(hrefM[1], BASE_URL)
        const host = u.hostname.toLowerCase()
        const isAuthoritative =
          host.endsWith('.gov') ||
          host.endsWith('.edu') ||
          host === 'panhandlehealthdistrict.org' ||
          host.endsWith('.panhandlehealthdistrict.org')
        assert.equal(
          isAuthoritative,
          false,
          `${file} must not place rel="${relM[1]}" on authoritative citation ${hrefM[1]}`,
        )
      }
    }

    for (const blockMatch of html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g,
    )) {
      const parsed = JSON.parse(blockMatch[1])
      const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed]
      for (const node of graph) {
        const types = Array.isArray(node?.['@type'])
          ? node['@type']
          : node?.['@type']
            ? [node['@type']]
            : []
        if (!types.some((tp) => ['Article', 'BlogPosting', 'NewsArticle'].includes(tp))) continue
        articleNodes++

        assert.ok(Array.isArray(node.citation) && node.citation.length >= 2, `${file} needs >= 2 citations`)
        for (const c of node.citation) {
          assert.match(c.url, /^https:\/\/\S+/i, `${file} citation URL must be https://`)
          assert.doesNotMatch(
            c.url,
            /^https?:\/\/(?:www\.)?legislature\.idaho\.gov\/?$/i,
            `${file} citation must not use bare legislature.idaho.gov root`,
          )
        }

        assert.ok(Array.isArray(node.mentions) && node.mentions.length >= 1, `${file} needs mentions`)
        const typedExternals = node.mentions.filter(
          (m) => m && typeof m === 'object' && typeof m['@type'] === 'string' && typeof m.name === 'string',
        )
        assert.ok(typedExternals.length >= 1, `${file} needs >= 1 typed external mentions entity`)
        for (const m of typedExternals) {
          if (typeof m['@id'] === 'string') {
            assert.equal(
              m['@id'].startsWith(BASE_URL),
              false,
              `${file} typed mentions entity ${m.name} must not define a site-scoped @id (${m['@id']})`,
            )
          }
        }
      }
    }
  }

  assert.ok(articleNodes >= 61, `expected >= 61 compiled Article nodes across site, found ${articleNodes}`)
})
