import { MetadataRoute } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

// Local copy — importing @/lib/schema-ids from sitemap.ts makes Turbopack
// trace the whole project (fs/git in this file + identity module). The host
// string is also asserted by validate:routes.
const baseUrl = 'https://www.realestatewithshirin.com'

// Deterministic baseline for shallow CI/Vercel clones where a static file
// was not modified within the shallow fetch window (never fall back to fresh checkout mtime).
const BASELINE_LASTMOD_ISO = '2026-11-23T00:00:00.000Z'

function buildGitCommitDateMap(): Map<string, string> {
  const map = new Map<string, string>()
  try {
    const out = execFileSync(
      'git',
      ['log', '--format=COMMIT:%cI', '--name-only'],
      {
        encoding: 'utf-8',
        cwd: process.cwd(),
        stdio: ['ignore', 'pipe', 'ignore'],
        maxBuffer: 16 * 1024 * 1024,
      },
    )
    let currentIso = ''
    for (const rawLine of out.split('\n')) {
      const line = rawLine.trim()
      if (!line) continue
      if (line.startsWith('COMMIT:')) {
        const parsed = new Date(line.slice('COMMIT:'.length).trim())
        currentIso = Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString()
      } else if (currentIso && !map.has(line)) {
        map.set(line, currentIso)
      }
    }
  } catch {
    // Shallow or gitless environment falls back cleanly to explicit file dates / BASELINE_LASTMOD_ISO
  }
  return map
}

function newestIso(candidates: readonly (string | undefined)[]): string {
  let best = BASELINE_LASTMOD_ISO
  let bestMs = new Date(BASELINE_LASTMOD_ISO).getTime()
  for (const c of candidates) {
    if (!c) continue
    const ms = new Date(c).getTime()
    if (!Number.isNaN(ms) && ms > bestMs) {
      bestMs = ms
      best = new Date(ms).toISOString()
    }
  }
  return best
}

function extractInlineIsoDate(relPath: string): string | undefined {
  try {
    const content = fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), relPath), 'utf-8')
    const modMatch = content.match(/dateModified:\s*['"]([^'"]+)['"]/)
    if (modMatch) {
      const d = new Date(modMatch[1])
      if (!Number.isNaN(d.getTime())) return d.toISOString()
    }
    const pubMatch = content.match(/(?:datePublished|publishedAt):\s*['"]([^'"]+)['"]/)
    if (pubMatch) {
      const d = new Date(pubMatch[1])
      if (!Number.isNaN(d.getTime())) return d.toISOString()
    }
  } catch {
    // ignore missing file
  }
  return undefined
}

export default function sitemap(): MetadataRoute.Sitemap {
  const gitDates = buildGitCommitDateMap()
  const lastModFor = (...relPaths: string[]): string =>
    newestIso(
      relPaths.flatMap((rel) => [extractInlineIsoDate(rel), gitDates.get(rel)]),
    )

  const articlesDir = path.join(/*turbopackIgnore: true*/ process.cwd(), 'app', 'articles')
  const articleEntries: MetadataRoute.Sitemap = fs
    .readdirSync(articlesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(articlesDir, entry.name, 'page.tsx')))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => ({
      url: `${baseUrl}/articles/${entry.name}`,
      lastModified: lastModFor(`app/articles/${entry.name}/page.tsx`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))

  return [
    { url: baseUrl, lastModified: lastModFor('app/page.tsx', 'components/home/FieldGuide.tsx'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/post-falls-realtor`, lastModified: lastModFor('app/post-falls-realtor/page.tsx'), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/new-construction-directory`, lastModified: lastModFor('app/new-construction-directory/page.tsx', 'lib/new-construction-directory.ts', 'components/editorial/NewConstructionDirectoryClient.tsx'), changeFrequency: 'weekly', priority: 0.94 },
    { url: `${baseUrl}/rv-garage-directory`, lastModified: lastModFor('app/rv-garage-directory/page.tsx', 'lib/rv-garage-directory.ts'), changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/55-plus-single-level-directory`, lastModified: lastModFor('app/55-plus-single-level-directory/page.tsx', 'lib/senior-single-level-directory.ts'), changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/about`, lastModified: lastModFor('app/about/page.tsx'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/buyers`, lastModified: lastModFor('app/buyers/page.tsx'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/sellers`, lastModified: lastModFor('app/sellers/page.tsx'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/areas`, lastModified: lastModFor('app/areas/page.tsx'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/areas/post-falls-idaho`, lastModified: lastModFor('app/areas/post-falls-idaho/page.tsx'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/areas/post-falls-idaho/new-construction`, lastModified: lastModFor('app/areas/post-falls-idaho/new-construction/page.tsx', 'lib/post-falls-new-construction.ts'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/areas/coeur-dalene-idaho`, lastModified: lastModFor('app/areas/coeur-dalene-idaho/page.tsx'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/areas/hayden-idaho`, lastModified: lastModFor('app/areas/hayden-idaho/page.tsx'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/areas/rathdrum-idaho`, lastModified: lastModFor('app/areas/rathdrum-idaho/page.tsx'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/areas/sandpoint-idaho`, lastModified: lastModFor('app/areas/sandpoint-idaho/page.tsx'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/areas/kootenai-county`, lastModified: lastModFor('app/areas/kootenai-county/page.tsx'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/areas/bonner-county`, lastModified: lastModFor('app/areas/bonner-county/page.tsx'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/relocating-to-north-idaho`, lastModified: lastModFor('app/relocating-to-north-idaho/page.tsx'), changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/articles`, lastModified: lastModFor('app/articles/page.tsx', 'lib/articles-index.ts'), changeFrequency: 'weekly', priority: 0.7 },
    ...articleEntries,
    { url: `${baseUrl}/videos`, lastModified: lastModFor('app/videos/page.tsx', 'lib/videos.ts'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: lastModFor('app/contact/page.tsx'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: lastModFor('app/privacy/page.tsx'), changeFrequency: 'yearly', priority: 0.4 },
  ]
}
