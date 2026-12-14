#!/usr/bin/env node
/**
 * Generates full-fidelity structured GFM Markdown records for all /articles/<slug>
 * routes from the rendered Next.js App Router HTML (.next/server/app/articles/*.html),
 * preserving all HTML <table> comparison matrices as Markdown pipe tables, section
 * headings (<h2>/<h3>/<h4>), lists (<ul>/<ol>), blockquotes, and inline [text](url) links.
 *
 * Splits output across 3 <350KB TypeScript chunks (lib/articles-markdown-part1..3.ts)
 * re-exported by lib/articles-markdown-data.ts so Babel/ESLint never deoptimizes >500KB files
 * and proxy.ts serves 1:1 article Markdown at the edge with zero runtime fs calls.
 */

import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const BASE_URL = 'https://www.realestatewithshirin.com'
const BUILT_ARTICLES_DIR = path.join(ROOT, '.next', 'server', 'app', 'articles')
const ARTICLES_SRC_DIR = path.join(ROOT, 'app', 'articles')

if (!fs.existsSync(BUILT_ARTICLES_DIR)) {
  console.error(`Missing ${BUILT_ARTICLES_DIR}. Run 'npm run build' first.`)
  process.exit(1)
}

// Load articles-index metadata for human display dates and categories
const articlesIndexSrc = fs.readFileSync(path.join(ROOT, 'lib', 'articles-index.ts'), 'utf8')

function decodeEntities(str) {
  if (!str) return ''
  return str
    .replace(/&rsquo;|&#x27;|&#39;|&apos;/gi, '’')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&ldquo;/gi, '“')
    .replace(/&rdquo;|&quot;|&#34;/gi, '”')
    .replace(/&mdash;|&#8212;|&#x2014;/gi, '—')
    .replace(/&ndash;|&#8211;|&#x2013;/gi, '–')
    .replace(/&hellip;|&#8230;/gi, '…')
    .replace(/&bull;|&#8226;/gi, '·')
    .replace(/&reg;|&#174;/gi, '®')
    .replace(/&trade;|&#8482;/gi, '™')
    .replace(/&deg;|&#176;/gi, '°')
    .replace(/&times;|&#215;/gi, '×')
    .replace(/&plusmn;|&#177;/gi, '±')
    .replace(/&frac12;|&#189;/gi, '½')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&lt;|&#60;/gi, '<')
    .replace(/&gt;|&#62;/gi, '>')
    .replace(/&#x2F;|&#47;/gi, '/')
    .replace(/&amp;|&#38;/gi, '&')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
}

function resolveHref(rawHref, slug) {
  if (!rawHref) return null
  const href = decodeEntities(rawHref).trim()
  if (!href || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return href.startsWith('mailto:') || href.startsWith('tel:') ? href : null
  }
  if (href.startsWith('#')) {
    return `${BASE_URL}/articles/${slug}${href}`
  }
  if (href.startsWith('/')) {
    return `${BASE_URL}${href}`
  }
  if (/^https?:\/\//i.test(href)) {
    return href
  }
  return null
}

function inlineHtmlToMarkdown(html, slug) {
  if (!html) return ''
  let s = html

  // Line breaks
  s = s.replace(/<br\s*\/?>/gi, ' ')

  // Inline code
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const clean = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
    return clean ? `\`${clean}\`` : ''
  })

  // Links <a href="...">...</a>
  s = s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attrs, inner) => {
    const hrefM = attrs.match(/\bhref=["']([^"']+)["']/i)
    const text = decodeEntities(
      inner
        .replace(/<strong\b[^>]*>([\s\S]*?)<\/strong>/gi, '$1')
        .replace(/<b\b[^>]*>([\s\S]*?)<\/b>/gi, '$1')
        .replace(/<em\b[^>]*>([\s\S]*?)<\/em>/gi, '$1')
        .replace(/<[^>]+>/g, ' '),
    )
      .replace(/\s+/g, ' ')
      .trim()
    if (!text) return ''
    const resolved = hrefM ? resolveHref(hrefM[1], slug) : null
    if (!resolved) return text
    return `[${text}](${resolved})`
  })

  // Strong / Bold
  s = s.replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, (_, inner) => {
    const clean = inner.replace(/<[^>]+>/g, '').trim()
    if (!clean) return ''
    return `**${clean}**`
  })

  // Emphasis / Italic
  s = s.replace(/<(?:em|i)\b[^>]*>([\s\S]*?)<\/(?:em|i)>/gi, (_, inner) => {
    const clean = inner.replace(/<[^>]+>/g, '').trim()
    if (!clean) return ''
    return `*${clean}*`
  })

  // Strip remaining inline tags
  s = s.replace(/<[^>]+>/g, '')
  s = decodeEntities(s)

  // Collapse horizontal whitespace cleanly and tighten spaces before punctuation
  s = s
    .replace(/[ \t\r\n]+/g, ' ')
    .replace(/\s+([,.;:?!])/g, '$1')
    .trim()

  return s
}

function tableHtmlToMarkdown(tableHtml, slug) {
  const rows = []
  for (const trMatch of tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const trInner = trMatch[1]
    const cells = []
    for (const cellMatch of trInner.matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const cellMd = inlineHtmlToMarkdown(cellMatch[2], slug)
        .replace(/\|/g, '\\|')
        .replace(/\n+/g, ' ')
        .trim()
      cells.push(cellMd || '—')
    }
    if (cells.length > 0) rows.push(cells)
  }
  if (rows.length === 0) return ''

  const colCount = Math.max(...rows.map((r) => r.length))
  const padRow = (r) => {
    const copy = [...r]
    while (copy.length < colCount) copy.push('—')
    return `| ${copy.join(' | ')} |`
  }

  const headerLine = padRow(rows[0])
  const sepLine = `| ${Array(colCount).fill('---').join(' | ')} |`
  const bodyLines = rows.slice(1).map(padRow)
  return [headerLine, sepLine, ...bodyLines].join('\n')
}

function isTerminalBoilerplateHeading(headingText) {
  const norm = headingText.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()
  return (
    norm === 'frequently asked questions' ||
    norm === 'questions before you move' ||
    norm === 'sources and scope' ||
    norm === 'sources mls attributions scope' ||
    norm === 'sources mls attributions and scope' ||
    norm === 'sources and next checks' ||
    norm === 'sources and data verification' ||
    norm === 'primary sources citations' ||
    norm === 'primary sources and citations' ||
    norm === 'sources verification scope' ||
    norm === 'sources and verification scope' ||
    norm === 'start with the decisions that matter to you'
  )
}

function convertArticleBodyToMarkdown(articleInnerHtml, slug) {
  let html = articleInnerHtml

  // Remove scripts, styles, SVGs, forms, interactive concierge/sidebar asides, videos/iframes, and breadcrumbs
  html = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, '')
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, '')
    .replace(/<form\b[\s\S]*?<\/form>/gi, '')
    .replace(/<iframe\b[\s\S]*?<\/iframe>/gi, '')
    .replace(/<button\b[\s\S]*?<\/button>/gi, '')
    .replace(/<nav\b[^>]*aria-label=["']Breadcrumb["'][\s\S]*?<\/nav>/gi, '')
    .replace(/<h1\b[\s\S]*?<\/h1>/gi, '')

  // Tokenize block-level elements in document order:
  // tables, blockquotes, ul, ol, dl, h2, h3, h4, p, figcaption
  const blockRegex =
    /<(table|blockquote|ul|ol|dl|h2|h3|h4|p|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi

  const blocks = []
  let skipUntilNextEditorialH2 = false

  for (const match of html.matchAll(blockRegex)) {
    const tag = match[1].toLowerCase()
    const inner = match[2]

    if (tag === 'h2') {
      const text = inlineHtmlToMarkdown(inner, slug).replace(/\*\*/g, '')
      if (!text) continue
      if (isTerminalBoilerplateHeading(text)) {
        skipUntilNextEditorialH2 = true
        continue
      }
      // Also skip bottom CTA headings like "Want the Specific Tax Numbers..." if at end
      if (/^(?:want |ready to |planning a |thinking about |exploring |let’s talk|lets talk)/i.test(text)) {
        skipUntilNextEditorialH2 = true
        continue
      }
      skipUntilNextEditorialH2 = false
      blocks.push(`## ${text}`)
      continue
    }

    if (skipUntilNextEditorialH2) continue

    if (tag === 'h3') {
      const text = inlineHtmlToMarkdown(inner, slug).replace(/\*\*/g, '')
      if (text) blocks.push(`### ${text}`)
    } else if (tag === 'h4') {
      const text = inlineHtmlToMarkdown(inner, slug).replace(/\*\*/g, '')
      if (text) blocks.push(`#### ${text}`)
    } else if (tag === 'table') {
      const mdTable = tableHtmlToMarkdown(match[0], slug)
      if (mdTable) blocks.push(mdTable)
    } else if (tag === 'ul' || tag === 'ol') {
      const items = []
      let idx = 1
      for (const liMatch of inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
        const itemText = inlineHtmlToMarkdown(liMatch[1], slug)
        if (!itemText) continue
        items.push(tag === 'ol' ? `${idx++}. ${itemText}` : `- ${itemText}`)
      }
      if (items.length > 0) blocks.push(items.join('\n'))
    } else if (tag === 'dl') {
      const pairs = []
      const dts = [...inner.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>/gi)].map((m) =>
        inlineHtmlToMarkdown(m[1], slug),
      )
      const dds = [...inner.matchAll(/<dd\b[^>]*>([\s\S]*?)<\/dd>/gi)].map((m) =>
        inlineHtmlToMarkdown(m[1], slug),
      )
      const len = Math.min(dts.length, dds.length)
      for (let i = 0; i < len; i++) {
        if (dts[i] && dds[i]) pairs.push(`- **${dts[i]}:** ${dds[i]}`)
      }
      if (pairs.length > 0) blocks.push(pairs.join('\n'))
    } else if (tag === 'blockquote') {
      const text = inlineHtmlToMarkdown(inner, slug)
      if (text) blocks.push(`> ${text}`)
    } else if (tag === 'figcaption') {
      const text = inlineHtmlToMarkdown(inner, slug)
      if (text) blocks.push(`*${text}*`)
    } else if (tag === 'p') {
      const text = inlineHtmlToMarkdown(inner, slug)
      if (!text) continue
      // Skip author byline boilerplate if already in header
      if (/^Shirin Abplanalp$/i.test(text)) continue
      blocks.push(text)
    }
  }

  // Deduplicate adjacent identical blocks (e.g. if a <p> inside a <blockquote> matched twice)
  const deduped = []
  for (const b of blocks) {
    const prev = deduped[deduped.length - 1]
    if (prev === b) continue
    if (prev && prev.startsWith('> ') && prev.slice(2) === b) continue
    deduped.push(b)
  }

  return deduped.join('\n\n')
}

function extractArticleMetadataFromIndex(slug) {
  const escaped = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const blockRe = new RegExp(
    `\\{[^{}]*href:\\s*['"\`]/articles/${escaped}['"\`][^{}]*\\}`,
    'm',
  )
  const m = articlesIndexSrc.match(blockRe)
  if (!m) return {}
  const block = m[0]
  const pick = (key) => {
    const km = block.match(new RegExp(`${key}:\\s*(['"\`])([\\s\\S]*?)\\1`))
    return km ? km[2] : undefined
  }
  return {
    indexTitle: pick('title'),
    indexExcerpt: pick('excerpt'),
    category: pick('rawCategory') || pick('category') || 'North Idaho Real Estate Guide',
    date: pick('date') || '2026',
  }
}

const slugs = fs
  .readdirSync(ARTICLES_SRC_DIR, { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(ARTICLES_SRC_DIR, e.name, 'page.tsx')))
  .map((e) => e.name)
  .sort()

const records = {}
let totalTables = 0
let totalInlineLinks = 0

for (const slug of slugs) {
  const htmlPath = path.join(BUILT_ARTICLES_DIR, `${slug}.html`)
  if (!fs.existsSync(htmlPath)) {
    console.error(`Missing built HTML for /articles/${slug}: ${htmlPath}`)
    process.exit(1)
  }
  const html = fs.readFileSync(htmlPath, 'utf8')

  // Extract JSON-LD @graph
  const ldMatch = html.match(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i,
  )
  if (!ldMatch) {
    console.error(`Missing JSON-LD on ${slug}`)
    process.exit(1)
  }
  const parsed = JSON.parse(ldMatch[1])
  const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed]

  const articleNode = graph.find((n) => {
    const t = Array.isArray(n?.['@type']) ? n['@type'] : [n?.['@type']]
    return t.some((x) => ['Article', 'BlogPosting', 'NewsArticle'].includes(x))
  })
  const faqNode = graph.find((n) => {
    const t = Array.isArray(n?.['@type']) ? n['@type'] : [n?.['@type']]
    return t.includes('FAQPage')
  })

  const idxMeta = extractArticleMetadataFromIndex(slug)
  const title =
    articleNode?.headline ||
    idxMeta.indexTitle ||
    slug
  const excerpt =
    articleNode?.description ||
    idxMeta.indexExcerpt ||
    ''

  const faqs = Array.isArray(faqNode?.mainEntity)
    ? faqNode.mainEntity
        .map((q) => ({
          q: String(q?.name || '').trim(),
          a: String(q?.acceptedAnswer?.text || '').trim(),
        }))
        .filter((f) => f.q && f.a)
    : []

  const sources = Array.isArray(articleNode?.citation)
    ? articleNode.citation
        .map((c) => ({
          label: String(c?.name || c?.headline || c?.url || '').trim(),
          url: String(c?.url || '').trim(),
        }))
        .filter((s) => s.label && s.url)
    : []

  const artTagMatch = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)
  if (!artTagMatch) {
    console.error(`Missing <article> tag in ${slug}`)
    process.exit(1)
  }

  const bodyMarkdown = convertArticleBodyToMarkdown(artTagMatch[1], slug)
  const tableMatches = bodyMarkdown.match(/^\| --- \|/gm) || []
  const linkMatches = bodyMarkdown.match(/\]\(https?:\/\//g) || []
  totalTables += tableMatches.length
  totalInlineLinks += linkMatches.length

  records[slug] = {
    slug,
    title,
    excerpt,
    category: idxMeta.category || articleNode?.articleSection || 'North Idaho Real Estate',
    date: idxMeta.date || '2026',
    ...(articleNode?.datePublished ? { publishedIso: articleNode.datePublished } : {}),
    ...(articleNode?.dateModified ? { modifiedIso: articleNode.dateModified } : {}),
    bodyMarkdown,
    faqs,
    sources,
  }
}

// Split into 4 chunks so each TS file stays well under Babel/ESLint's 500KB threshold
const PART_COUNT = 4
const entries = Object.entries(records)
const chunkSize = Math.ceil(entries.length / PART_COUNT)
const chunks = Array.from({ length: PART_COUNT }, (_, idx) =>
  entries.slice(idx * chunkSize, (idx + 1) * chunkSize),
)

const typeHeader = `export interface ArticleMarkdownRecord {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  publishedIso?: string
  modifiedIso?: string
  bodyMarkdown: string
  faqs: { q: string; a: string }[]
  sources?: { label: string; url: string }[]
}
`

chunks.forEach((chunkEntries, idx) => {
  const partNum = idx + 1
  const obj = Object.fromEntries(chunkEntries)
  const content = `// Auto-generated by scripts/generate-articles-markdown.mjs — do not hand-edit.
import type { ArticleMarkdownRecord } from './articles-markdown-data.ts'

export const ARTICLE_MARKDOWN_PART_${partNum}: Record<string, ArticleMarkdownRecord> = ${JSON.stringify(obj, null, 2)}
`
  const outPath = path.join(ROOT, 'lib', `articles-markdown-part${partNum}.ts`)
  fs.writeFileSync(outPath, content, 'utf8')
  const kb = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1)
  console.log(`  wrote lib/articles-markdown-part${partNum}.ts (${chunkEntries.length} articles, ${kb} KB)`)
})

const indexContent = `// Full-fidelity structured GFM Markdown records (tables, headings, lists, inline links,
// FAQs, and primary sources) for all /articles/<slug> routes. Regenerate after article edits
// via \`npm run sync:markdown\` (scripts/generate-articles-markdown.mjs).

import { ARTICLE_MARKDOWN_PART_1 } from './articles-markdown-part1.ts'
import { ARTICLE_MARKDOWN_PART_2 } from './articles-markdown-part2.ts'
import { ARTICLE_MARKDOWN_PART_3 } from './articles-markdown-part3.ts'
import { ARTICLE_MARKDOWN_PART_4 } from './articles-markdown-part4.ts'

${typeHeader}
export const ARTICLE_MARKDOWN_DATA: Record<string, ArticleMarkdownRecord> = {
  ...ARTICLE_MARKDOWN_PART_1,
  ...ARTICLE_MARKDOWN_PART_2,
  ...ARTICLE_MARKDOWN_PART_3,
  ...ARTICLE_MARKDOWN_PART_4,
}
`

fs.writeFileSync(path.join(ROOT, 'lib', 'articles-markdown-data.ts'), indexContent, 'utf8')
console.log(
  `✅ Generated ${entries.length} full-fidelity article Markdown records (${totalTables} GFM pipe tables, ${totalInlineLinks} inline links).`,
)
