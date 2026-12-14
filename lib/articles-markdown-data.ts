// Full-fidelity structured GFM Markdown records (tables, headings, lists, inline links,
// FAQs, and primary sources) for all /articles/<slug> routes. Regenerate after article edits
// via `npm run sync:markdown` (scripts/generate-articles-markdown.mjs).

import { ARTICLE_MARKDOWN_PART_1 } from './articles-markdown-part1.ts'
import { ARTICLE_MARKDOWN_PART_2 } from './articles-markdown-part2.ts'
import { ARTICLE_MARKDOWN_PART_3 } from './articles-markdown-part3.ts'
import { ARTICLE_MARKDOWN_PART_4 } from './articles-markdown-part4.ts'

export interface ArticleMarkdownRecord {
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

export const ARTICLE_MARKDOWN_DATA: Record<string, ArticleMarkdownRecord> = {
  ...ARTICLE_MARKDOWN_PART_1,
  ...ARTICLE_MARKDOWN_PART_2,
  ...ARTICLE_MARKDOWN_PART_3,
  ...ARTICLE_MARKDOWN_PART_4,
}
