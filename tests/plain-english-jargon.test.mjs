import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { NEW_CONSTRUCTION_FAQS } from '../lib/new-construction-directory.ts'
import { ARTICLE_MARKDOWN_DATA } from '../lib/articles-markdown-data.ts'
import { renderMarkdownForPath } from '../lib/markdown.ts'

const BANNED_CAMERA_AND_SPEC_JARGON = [
  { label: '1080p / 720p / 2160p video spec', regex: /\b(?:1080p|720p|2160p)\b/i },
  { label: '60fps / 30fps / 24fps frame-rate spec', regex: /\b(?:24|30|60)\s*fps\b|60<span>fps/i },
  { label: '4K camera/media spec', regex: /(?<![$.])\b4k\b/i },
  { label: 'Nikon / Z8 camera model spec', regex: /\bnikon\b|\bz\s*8\b/i },
  { label: 'camera rig spec', regex: /\bcamera\s+rig\b/i },
]

const BANNED_VISIBLE_JARGON = [
  { label: 'boolean', regex: /\bboolean\b/i },
  { label: 'tokenize/tokenized/tokenizer', regex: /\btokenize[dr]?\b/i },
  { label: 'option flag', regex: /\boption flag\b/i },
  { label: 'kvCORE', regex: /\bkvcore\b/i },
  { label: 'fractured string', regex: /\bfractured string\b/i },
  { label: 'custom backend', regex: /\bcustom backend\b/i },
  { label: 'tape-measuring / tape-measures verb', regex: /\btape-measur(?:es|ing)\b/i },
  {
    label: 'pronoun/name + tape-measure(d) verb',
    regex: /\b(?:I|we|Shirin|she|they)\s+(?:always\s+|physically\s+|personally\s+)?tape-measured?\b/i,
  },
  ...BANNED_CAMERA_AND_SPEC_JARGON,
]

function stripAssetFilenamesAndComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/^\s*\/\/.*$/gm, ' ')
    .replace(/[a-z0-9/_-]*-4k\.(?:webp|avif|jpg|png)/gi, 'asset_image_file')
}

function stripCodeIdentifiersAndTypes(source) {
  return stripAssetFilenamesAndComments(source)
    .replace(/\bKVCORE_[A-Z0-9_]+\b/g, 'MLS_URL_CONST')
    .replace(/:\s*boolean\b/g, ': bool_type')
    .replace(/<\s*boolean\b/g, '<bool_type')
    .replace(/\|\s*boolean\b/g, '| bool_type')
    .replace(/\bRecord<string,\s*boolean>/g, 'Record<string, bool_type>')
    .replace(/\bBoolean\s*\(/g, ' BoolCast(')
    .replace(/\.filter\(Boolean\)/g, '.filter(BoolCast)')
}

function collectSourceFiles(rootDir, exts) {
  const results = []
  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    const full = path.join(rootDir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full, exts))
    } else if (
      exts.some((ext) => entry.name.endsWith(ext)) &&
      !entry.name.startsWith('articles-markdown-part')
    ) {
      results.push(full)
    }
  }
  return results
}

function collectPageFiles(rootDir) {
  const results = []
  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    const full = path.join(rootDir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectPageFiles(full))
    } else if (entry.name === 'page.tsx') {
      results.push(full)
    }
  }
  return results
}

test('New Construction Directory FAQ uses warm plain-English Coeur d’Alene MLS wording', () => {
  assert.equal(
    NEW_CONSTRUCTION_FAQS[0].q,
    'Why does checking “New Construction” on home-search sites miss so many new homes in North Idaho?',
  )
  assert.match(NEW_CONSTRUCTION_FAQS[0].a, /homes built in 2025 or newer/)
  assert.match(NEW_CONSTRUCTION_FAQS[0].a, /already set to 2025\+ homes for you/)
})

test('Directories, area hubs, articles, and Markdown mirrors contain zero software/database jargon (boolean, tokenize, option flag, kvCORE)', () => {
  const directoryFiles = fs
    .readdirSync('lib')
    .filter((f) => f.endsWith('-directory.ts') || f === 'post-falls-new-construction.ts')
    .map((f) => path.join('lib', f))

  const articleAndAreaFiles = [
    ...collectPageFiles(path.join('app', 'articles')),
    ...collectPageFiles(path.join('app', 'areas')),
  ]

  assert.ok(directoryFiles.length >= 4, 'expected at least 4 directory/data modules in lib/')
  assert.ok(articleAndAreaFiles.length >= 68, 'expected all 68+ article and area page.tsx files')

  for (const file of [...directoryFiles, ...articleAndAreaFiles]) {
    const raw = fs.readFileSync(file, 'utf8')
    const cleaned = stripCodeIdentifiersAndTypes(raw)
    for (const rule of BANNED_VISIBLE_JARGON) {
      assert.doesNotMatch(
        cleaned,
        rule.regex,
        `${file} contains developer jargon "${rule.label}" in buyer-visible source`,
      )
    }
  }

  for (const mdPath of [
    '/new-construction-directory.md',
    '/rv-garage-directory.md',
    '/55-plus-single-level-directory.md',
  ]) {
    const rendered = renderMarkdownForPath(mdPath)
    assert.equal(rendered.status, 200, `${mdPath} must return 200`)
    for (const rule of BANNED_VISIBLE_JARGON) {
      assert.doesNotMatch(
        rendered.body,
        rule.regex,
        `${mdPath} Markdown mirror still contains developer jargon "${rule.label}"`,
      )
    }
  }

  const allArticleSlugs = Object.keys(ARTICLE_MARKDOWN_DATA)
  assert.ok(allArticleSlugs.length >= 68, 'expected all 68+ synchronized article Markdown mirrors')
  for (const slug of allArticleSlugs) {
    const rendered = renderMarkdownForPath(`/articles/${slug}.md`)
    assert.equal(rendered.status, 200, `/articles/${slug}.md must return 200`)
    for (const rule of BANNED_VISIBLE_JARGON) {
      assert.doesNotMatch(
        rendered.body,
        rule.regex,
        `/articles/${slug}.md Markdown mirror still contains developer jargon "${rule.label}"`,
      )
    }
  }
})

test('Repo-wide UI, pages, components, data modules, and AI discovery files contain zero camera-store specs (1080p, 60fps, 4K, Nikon Z8)', () => {
  const allClientAndDataFiles = [
    ...collectSourceFiles('app', ['.ts', '.tsx']),
    ...collectSourceFiles('components', ['.ts', '.tsx']),
    ...collectSourceFiles('lib', ['.ts', '.tsx']),
    'public/llms.txt',
    'public/llms-full.txt',
    'public/agent.json',
  ]

  for (const file of allClientAndDataFiles) {
    const cleaned = stripAssetFilenamesAndComments(fs.readFileSync(file, 'utf8'))
    for (const rule of BANNED_CAMERA_AND_SPEC_JARGON) {
      assert.doesNotMatch(
        cleaned,
        rule.regex,
        `${file} contains camera-store spec language "${rule.label}"`,
      )
    }
  }

  for (const staticPath of ['/', '/buyers', '/sellers', '/post-falls-realtor', '/videos', '/areas/hayden-idaho', '/areas/rathdrum-idaho']) {
    const rendered = renderMarkdownForPath(staticPath)
    assert.equal(rendered.status, 200, `${staticPath} Markdown must return 200`)
    for (const rule of BANNED_CAMERA_AND_SPEC_JARGON) {
      assert.doesNotMatch(
        rendered.body,
        rule.regex,
        `${staticPath} Markdown mirror still contains camera-store spec language "${rule.label}"`,
      )
    }
  }
})
