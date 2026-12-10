import type { Metadata } from 'next'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import { videos } from '@/lib/videos'
import { YOUTUBE_HANDLE, YOUTUBE_URL } from '@/lib/business'
import { AGENT_AUTHOR_STUB, BASE_URL, BRAND_PUBLISHER_STUB, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'

const PAGE_URL = `${BASE_URL}/videos`
const OG_IMAGE_URL = `${BASE_URL}/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden-og-1200x630.jpg`

export const metadata: Metadata = {
  title: 'North Idaho Real Estate & RV-Shop Home Video Tours | Shirin Abplanalp',
  description:
    'Watch 1080p 60fps North Idaho home, shop, and RV-garage video walkthroughs with Shirin Abplanalp, REALTOR® & SRES® — including on-site tape-measured Hayden detached RV shop tours.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'North Idaho Real Estate & RV-Shop Home Video Tours | Shirin Abplanalp',
    description:
      'On-site North Idaho architectural tours, tape-measured RV-shop fit tests, and neighborhood walkthroughs from Shirin Abplanalp (@ThisIsNorthIdaho).',
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: 'Shirin Abplanalp inside the 35-foot heated RV shop at 11059 N. Armonia Way in Hayden, Idaho with a 24-foot Sprinter 170 EXT',
      },
    ],
  },
}

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${PAGE_URL}#collection`,
  name: 'North Idaho Real Estate & RV-Shop Home Video Tours — Shirin Abplanalp',
  url: PAGE_URL,
  description:
    'On-site North Idaho home, RV-garage, and neighborhood video walkthroughs from Shirin Abplanalp, Licensed REALTOR® & SRES® at Berkshire Hathaway HomeServices Jacklin Real Estate.',
  isPartOf: { '@id': `${BASE_URL}/#website` },
  about: { '@id': `${BASE_URL}/#agent` },
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  hasPart: videos.map((v) => ({ '@id': `${PAGE_URL}#${v.slug}` })),
  inLanguage: 'en-US',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Videos', item: PAGE_URL },
  ],
}

const videoSchemas = videos.map((v) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#${v.slug}`,
  name: v.title,
  description: v.description,
  thumbnailUrl: `${BASE_URL}${v.thumbnail}`,
  uploadDate: v.publishedAt,
  duration: v.duration,
  contentUrl: v.contentUrl,
  embedUrl: v.embedUrl.startsWith('http') ? v.embedUrl : `${BASE_URL}${v.embedUrl}`,
  ...(v.sameAs ? { sameAs: v.sameAs } : {}),
  url: `${PAGE_URL}#${v.slug}`,
  transcript: v.transcript,
  isPartOf: { '@id': `${PAGE_URL}#collection` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}))

export default function VideosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([collectionSchema, breadcrumbSchema, ...videoSchemas])),
        }}
      />

      {/* Hero */}
      <section className="relative flex items-center justify-center" style={{ minHeight: '50vh' }}>
        <div className="absolute inset-0 z-0" style={{ backgroundColor: '#1C1A17' }} />
        <div className="relative z-10 text-center px-6 lg:px-8 py-20 max-w-3xl mx-auto pt-36">
          <p className="eyebrow mb-4" style={{ color: '#C4842A' }}>
            VIDEOS · {YOUTUBE_HANDLE}
          </p>
          <h1
            className="mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 600,
              fontSize: 'clamp(36px, 6vw, 56px)',
              lineHeight: 1.1,
              color: '#FAFAF8',
            }}
          >
            North Idaho Home &amp; RV-Shop Video Tours
          </h1>
          <p
            className="mb-6"
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '17px',
              lineHeight: 1.7,
              color: '#E8DDD0',
            }}
          >
            Real-world architectural tours, tape-measured RV shop &amp; 5-acre barndominium fit tests,
            and neighborhood walkthroughs across Hayden, Rathdrum, Post Falls, Kootenai County, and
            Coeur d&apos;Alene &mdash; filmed for local and out-of-state buyers who want the real
            dimensions before booking a flight.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-90 rounded-sm"
              style={{
                backgroundColor: '#C4842A',
                color: '#1C1A17',
                fontFamily: "'DM Sans', system-ui, sans-serif",
              }}
            >
              Subscribe on YouTube ({YOUTUBE_HANDLE}) ↗
            </a>
            <Link
              href="/rv-garage-directory"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest border transition-colors hover:border-[#C4842A] rounded-sm"
              style={{
                borderColor: 'rgba(196, 132, 42, 0.65)',
                color: '#FAF7F1',
                fontFamily: "'DM Sans', system-ui, sans-serif",
              }}
            >
              Filter Verified RV Garage Directory →
            </Link>
            <Link
              href="/buyers"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest border transition-colors hover:border-[#C4842A] rounded-sm"
              style={{
                borderColor: 'rgba(232, 221, 208, 0.35)',
                color: '#FAF7F1',
                fontFamily: "'DM Sans', system-ui, sans-serif",
              }}
            >
              Request a Private Video Walkthrough →
            </Link>
          </div>
        </div>
      </section>

      {/* Video Catalog */}
      <section className="section-padding" style={{ backgroundColor: '#F5EFE6' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-20">
          {videos.map((v) => (
            <article
              key={v.slug}
              id={v.slug}
              className="scroll-mt-24 bg-[#FAFAF8] border border-[#E8DDD0] rounded-sm p-6 sm:p-8"
            >
              <header className="mb-6">
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 600,
                    fontSize: 'clamp(28px, 4vw, 38px)',
                    lineHeight: 1.2,
                    color: '#1C1A17',
                    marginBottom: '12px',
                  }}
                >
                  {v.title}
                </h2>
                <p
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '16px',
                    color: '#5C5650',
                    lineHeight: 1.7,
                  }}
                >
                  {v.description}
                </p>
              </header>

              <VideoPlayer
                embedUrl={v.embedUrl}
                thumbnail={v.thumbnail}
                title={v.title}
                aspectRatio={v.aspectRatio}
              />

              {v.courtesyNote && (
                <p
                  className="mt-4 text-xs"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    color: '#66605A',
                    lineHeight: 1.6,
                  }}
                >
                  {v.courtesyNote}
                </p>
              )}

              <div
                className="mt-4 pt-4 border-t border-[#E8DDD0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold"
                style={{ fontFamily: "'DM Sans', system-ui, sans-serif", color: '#8B5416' }}
              >
                {v.guideHref && (
                  <Link href={v.guideHref} className="hover:underline">
                    {v.guideLabel || 'Read Related Buyer Guide'} →
                  </Link>
                )}
                {v.listingHref && (
                  <a
                    href={v.listingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {v.listingLabel || 'View Active MLS Listing'} ↗
                  </a>
                )}
                <a
                  href={v.contentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {v.contentUrl.includes('youtube.com')
                    ? 'Watch on YouTube ↗'
                    : 'Watch 1080p Video ↗'}
                </a>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Channel {YOUTUBE_HANDLE} ↗
                </a>
              </div>

              {/* Transcript / summary — visible on-page text */}
              <details className="mt-5 group">
                <summary
                  className="cursor-pointer select-none"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '13px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#C4842A',
                  }}
                >
                  Transcript &amp; Summary
                </summary>
                <p
                  className="mt-4"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '15px',
                    color: '#5C5650',
                    lineHeight: 1.75,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {v.transcript}
                </p>
              </details>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
