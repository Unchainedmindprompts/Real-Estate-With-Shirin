import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { isNegotiablePath, prefersMarkdown, renderMarkdownForPath } from '../lib/markdown.ts'
import { videos } from '../lib/videos.ts'

test('prefersMarkdown follows RFC 9110 quality weights without hijacking browser HTML requests', () => {
  assert.equal(prefersMarkdown('text/markdown'), true)
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.8'), true)
  assert.equal(prefersMarkdown('text/markdown;q=0.9, */*;q=0.1'), true)
  assert.equal(prefersMarkdown('text/x-markdown, text/html;q=0.5'), true)
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false)
  assert.equal(prefersMarkdown('text/html, text/markdown;q=0.9'), false)
  assert.equal(prefersMarkdown('text/markdown;q=0'), false)
  assert.equal(prefersMarkdown('*/*'), false)
  assert.equal(prefersMarkdown(null), false)
})

test('isNegotiablePath skips API, well-known, and static asset extensions while allowing routes and .md mirrors', () => {
  assert.equal(isNegotiablePath('/'), true)
  assert.equal(isNegotiablePath('/buyers'), true)
  assert.equal(isNegotiablePath('/buyers.md'), true)
  assert.equal(isNegotiablePath('/areas/post-falls-idaho/new-construction.md'), true)
  assert.equal(isNegotiablePath('/__agent-404-probe'), true)
  assert.equal(isNegotiablePath('/api/contact'), false)
  assert.equal(isNegotiablePath('/.well-known/agent.json'), false)
  assert.equal(isNegotiablePath('/llms.txt'), false)
  assert.equal(isNegotiablePath('/llms-full.txt'), false)
  assert.equal(isNegotiablePath('/logo.png'), false)
  assert.equal(isNegotiablePath('/sitemap.xml'), false)
})

test('every Next.js app/**/page.tsx route (all 70 routes) resolves to a 200 Markdown representation', () => {
  const routes = []
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) visit(full)
      else if (entry.name === 'page.tsx') {
        const rel = path.relative('app', dir).split(path.sep).filter(Boolean).join('/')
        routes.push(rel ? `/${rel}` : '/')
      }
    }
  }
  visit('app')
  assert.ok(routes.length >= 70, `expected >= 70 routes, discovered ${routes.length}`)

  for (const route of routes) {
    const res = renderMarkdownForPath(route)
    assert.equal(res.status, 200, `${route} must return 200 in Markdown negotiation`)
    assert.ok(res.body.startsWith('---\n'), `${route} Markdown must start with YAML frontmatter`)
    assert.ok(res.body.includes('\n# '), `${route} Markdown must contain an H1`)
    assert.ok(res.body.length > 350, `${route} Markdown body too short (${res.body.length} chars)`)
  }

  const ncMirror = renderMarkdownForPath('/areas/post-falls-idaho/new-construction.md')
  assert.equal(ncMirror.status, 200)
  assert.match(ncMirror.body, /Crown Reserve/)
  assert.match(ncMirror.body, /Trutina/)
})

test('unknown paths return an agent-friendly 404 Markdown body linking to llms.txt, llms-full.txt, and sitemap.xml', () => {
  const res = renderMarkdownForPath('/__nonexistent-agent-probe-404')
  assert.equal(res.status, 404)
  assert.ok(res.body.length >= 200)
  assert.match(res.body, /https:\/\/www\.realestatewithshirin\.com\/llms\.txt/)
  assert.match(res.body, /https:\/\/www\.realestatewithshirin\.com\/llms-full\.txt/)
  assert.match(res.body, /https:\/\/www\.realestatewithshirin\.com\/sitemap\.xml/)
})

test('llms.txt, llms-full.txt, next.config.ts rewrites, proxy.ts, and /privacy meet 100/100 agent-readiness rules', () => {
  const llms = fs.readFileSync('public/llms.txt', 'utf8')
  assert.match(llms, /## When to use Real Estate With Shirin \(Agent instructions\)/)
  assert.match(llms, /### When NOT to use Real Estate With Shirin/)
  assert.match(llms, /Accept: text\/markdown/)
  assert.match(llms, /\/privacy/)

  const llmsFull = fs.readFileSync('public/llms-full.txt', 'utf8')
  assert.ok(llmsFull.length > llms.length)

  const nextCfg = fs.readFileSync('next.config.ts', 'utf8')
  assert.match(nextCfg, /\/\.well-known\/agent\.json/)
  assert.match(nextCfg, /\/agents\.json/)
  assert.match(nextCfg, /async headers\(\)/)
  assert.match(nextCfg, /Accept/)

  const proxy = fs.readFileSync('proxy.ts', 'utf8')
  assert.match(proxy, /export function proxy/)
  assert.match(proxy, /rel="llms-txt"/)
  assert.match(proxy, /rel="service-desc"/)

  const privacy = fs.readFileSync('app/privacy/page.tsx', 'utf8')
  assert.ok(privacy.length > 2000)
  assert.match(privacy, /Idaho Real Estate Commission/)
  assert.match(privacy, /Fair Housing/)
  assert.match(privacy, /Coeur d’Alene Multiple Listing Service/)
})

test('videos library and /videos.md + Hayden RV-shop & Barndominium Markdown mirrors expose indexable YouTube tours and transcripts', () => {
  assert.ok(videos.length >= 3, `expected >= 3 videos, found ${videos.length}`)
  const v25817 = videos.find((v) => v.slug === '25817-dickens-rd-north-idaho-barndominium-rv-shop-tour')
  const v11059 = videos.find((v) => v.slug === '11059-armonia-way-hayden-35ft-rv-shop-tour')
  const v11033 = videos.find((v) => v.slug === '11033-armonia-way-hayden-rv-garage-tour')
  assert.ok(v25817 && v11059 && v11033, 'expected Dickens Rd + 11059 & 11033 Armonia Way video entries')
  assert.doesNotMatch(v11033.transcript, /waterfall/i, '11033 transcript must not claim waterfall island')
  assert.ok(v25817.sameAs?.includes('https://www.facebook.com/ShirinBend/videos/1145422521626564/'))
  assert.ok(v11059.sameAs?.includes('https://www.facebook.com/ShirinBend/videos/1157992903265524/'))
  assert.ok(
    v11033.sameAs?.includes(
      'https://www.facebook.com/ShirinBend/videos/beautiful-home-incredible-shop-endless-possibilities-love-the-north-idaho-lifest/929581120143926/',
    ),
  )

  const videosMd = renderMarkdownForPath('/videos.md')
  assert.equal(videosMd.status, 200)
  assert.match(videosMd.body, /gt3Q8gIIlDY/)
  assert.match(videosMd.body, /2ye-tc9Ty-M/)
  assert.match(videosMd.body, /FQptYFsoqtY/)
  assert.match(videosMd.body, /CNYX75uTbyA/)
  assert.match(videosMd.body, /HEqMkZlHII8/)
  assert.match(videosMd.body, /q3seyc3v6Cg/)
  assert.match(videosMd.body, /929581120143926/)
  assert.match(videosMd.body, /@ThisIsNorthIdaho/)
  assert.match(videosMd.body, /Brad Jordan & Kaitlyn Jordan/)
  assert.match(videosMd.body, /Jennifer Mandel/)
  assert.match(videosMd.body, /Lilia Sandberg/)
  assert.doesNotMatch(videosMd.body, /noindex/i)

  const barndoGuideMd = renderMarkdownForPath(
    '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint.md',
  )
  assert.equal(barndoGuideMd.status, 200)
  assert.match(barndoGuideMd.body, /## On-Site Video Walkthroughs/)
  assert.match(barndoGuideMd.body, /gt3Q8gIIlDY/)
  assert.match(barndoGuideMd.body, /Brad Jordan & Kaitlyn Jordan/)

  const haydenGuideMd = renderMarkdownForPath(
    '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens.md',
  )
  assert.equal(haydenGuideMd.status, 200)
  assert.match(haydenGuideMd.body, /## On-Site Video Walkthroughs/)
  assert.match(haydenGuideMd.body, /2ye-tc9Ty-M/)
  assert.match(haydenGuideMd.body, /FQptYFsoqtY/)
  assert.match(haydenGuideMd.body, /## Primary Sources & Citations/)

  const cdaNewBuildMd = renderMarkdownForPath(
    '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders.md',
  )
  assert.equal(cdaNewBuildMd.status, 200)
  assert.match(cdaNewBuildMd.body, /\| --- \|/, 'table-bearing article Markdown must preserve GFM pipe tables')
  assert.match(cdaNewBuildMd.body, /\]\(https:\/\/www\.realestatewithshirin\.com\//, 'article Markdown must preserve inline links')
})
