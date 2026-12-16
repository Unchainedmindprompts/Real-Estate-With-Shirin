import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/editorial/FaqAccordion'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import NewConstructionDirectoryClient from '@/components/editorial/NewConstructionDirectoryClient'
import NewConstructionHeroReel from '@/components/editorial/NewConstructionHeroReel'
import {
  AGENT_DESIGNATION_FULL,
  AGENT_NAME,
  BHHS_FRANCHISEE_DISCLOSURE,
  BRAND_NAME,
  BROKERAGE_ADDRESS_LINE,
  BROKERAGE_NAME,
  BROKERAGE_PHONE_DISPLAY,
  EMAIL,
  LICENSE_LABEL,
  PHONE_DISPLAY,
} from '@/lib/business'
import {
  AGENT_AUTHOR_STUB,
  AGENT_ID,
  BASE_URL,
  BRAND_PUBLISHER_STUB,
  BUSINESS_ID,
  BUSINESS_REF,
  MARKET_AREA_SERVED,
  WEBSITE_REF,
  jsonLdGraph,
  placeStub,
  serializeJsonLd,
} from '@/lib/schema-ids'
import {
  NEW_BUILD_TOWN_CHEAT_SHEETS,
  NEW_CONSTRUCTION_ENTRIES,
  NEW_CONSTRUCTION_FAQS,
  NEW_CONSTRUCTION_SOURCES,
  NORTH_IDAHO_BUILDER_MATRIX,
} from '@/lib/new-construction-directory'
import { getVideoBySlug } from '@/lib/videos'

const PAGE_PATH = '/new-construction-directory'
const PAGE_URL = `${BASE_URL}${PAGE_PATH}`
const OG_IMAGE_URL = `${BASE_URL}/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-og-1200x630.jpg`

const PAGE_TITLE =
  'New Construction Homes in North Idaho (2026): 10 Builders, Prices ($375K–$1.46M) & Spec Audits'
const PAGE_DESCRIPTION =
  'Browse 2026 new construction homes for sale across Coeur d’Alene, Post Falls, Hayden, Rathdrum & Sandpoint ($375,556 twins & $449,995 CdA builds to $1.46M shop estates): compare 10 builders, sod/fence/HOA inclusions & rate buydowns.'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Mountain-modern single-level new construction home in North Idaho with tall attached RV Super-Bay and 2-car garage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
}

const entriesWithVideo = NEW_CONSTRUCTION_ENTRIES.flatMap((entry) => {
  if (!entry.video) return []
  const canonicalVideo = getVideoBySlug(entry.video.slug)
  if (!canonicalVideo) return []
  return [{ entryId: entry.id, video: canonicalVideo }]
})

const allDirectoryListItems = [
  ...NEW_CONSTRUCTION_ENTRIES.map((entry) => ({
    id: entry.id,
    name: entry.title,
  })),
  ...NEW_BUILD_TOWN_CHEAT_SHEETS.map((town) => ({
    id: town.id,
    name: `${town.city} New Construction Corridor`,
  })),
]

const collectionPageSchema = {
  '@type': 'CollectionPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: WEBSITE_REF,
  about: [
    BUSINESS_REF,
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('hayden'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  mainEntity: { '@id': `${PAGE_URL}#directory-list` },
  hasPart: entriesWithVideo.map(({ video }) => ({
    '@id': `${PAGE_URL}#video-${video.slug}`,
  })),
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: OG_IMAGE_URL,
    width: 1200,
    height: 630,
  },
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  inLanguage: 'en-US',
  mentions: [
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('hayden'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'D.R. Horton',
      url: 'https://www.drhorton.com/idaho/northern-idaho',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes',
      url: 'https://greenstonehomes.com/community/trutina-at-north-place',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Hayden Homes',
      url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Lennar',
      url: 'https://www.lennar.com/new-homes/idaho/inland-northwest/post-falls/crown-reserve',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Monogram Homes',
      url: 'https://www.monogrambuilt.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Viking Construction',
      url: 'https://vikinghomes.com/north-idaho-communities/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Architerra Homes',
      url: 'https://myarchiterra.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Atlas Building Group',
      url: 'https://www.atlasbuildinggroup.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Timbered Ridge Homes',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'West Cliff Homes',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2053 — Real Estate Advertising & Brokerage Attribution',
      legislationIdentifier: 'Idaho Code § 54-2053',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2085 — Brokerage Representation & Agency Disclosure',
      legislationIdentifier: 'Idaho Code § 54-2085',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2088 — Assigned Agency Representation',
      legislationIdentifier: 'Idaho Code § 54-2088',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-317 — Occupancy Tax on Newly Constructed Improvements',
      legislationIdentifier: 'Idaho Code § 63-317',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH03/SECT63-317/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-602G — Idaho Homeowner’s Property Tax Exemption ($125,000 Cap)',
      legislationIdentifier: 'Idaho Code § 63-602G',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH06/SECT63-602G/',
    },
  ],
  citation: NEW_CONSTRUCTION_SOURCES.map((s) => ({
    '@type': 'WebPage',
    name: s.label,
    url: s.url,
  })),
}

const directoryServiceSchema = {
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'North Idaho New Construction Buyer Representation & Spec Home Audits',
  serviceType: 'Independent New Construction Buyer Representation',
  description:
    'Dedicated buyer representation across 10 North Idaho builders and 12 audited new construction communities and spec homes — including zero-lock-in pre-visit finished-cost checks, out-the-door sod/fence/HOA pricing audits, Crew-Cab garage measurements, and pre-closing inspection coordination.',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: MARKET_AREA_SERVED,
}

const directoryItemListSchema = {
  '@type': 'ItemList',
  '@id': `${PAGE_URL}#directory-list`,
  name: 'North Idaho Verified New Construction & Builder Directory Entries',
  numberOfItems: allDirectoryListItems.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: allDirectoryListItems.map((entry, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: entry.name,
    item: { '@id': `${PAGE_URL}#entry-${entry.id}` },
  })),
}

const entryPlaceNodes = NEW_CONSTRUCTION_ENTRIES.map((entry) => ({
  '@type': 'Place',
  '@id': `${PAGE_URL}#entry-${entry.id}`,
  name: entry.title,
  description: `${entry.subtitle} (${entry.priceLabel}). Yard/Fence: ${entry.yardFenceStat.value}; Garage: ${entry.garageTruckStat.value}; Plan: ${entry.floorplanLotStat.value}. ${entry.oneLineTakeaway}`,
  url: `${PAGE_URL}#${entry.id}`,
  containedInPlace: placeStub(entry.placeKey),
  address: {
    '@type': 'PostalAddress',
    ...(entry.streetAddress ? { streetAddress: entry.streetAddress } : {}),
    addressLocality: entry.city,
    addressRegion: 'ID',
    postalCode: entry.postalCode,
    addressCountry: 'US',
  },
  ...(entry.photos && entry.photos[0] ? { image: `${BASE_URL}${entry.photos[0].src}` } : {}),
}))

const townPlaceNodes = NEW_BUILD_TOWN_CHEAT_SHEETS.map((town) => ({
  '@type': 'Place',
  '@id': `${PAGE_URL}#entry-${town.id}`,
  name: `${town.city} New Construction Corridor`,
  description: `${town.active2025PlusSnapshot} · ${town.primaryBuildersAndPockets}`,
  url: `${PAGE_URL}#${town.id}`,
  containedInPlace: placeStub(town.placeKey),
}))

const directoryVideoSchemas = entriesWithVideo.map(({ entryId, video }) => ({
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#video-${video.slug}`,
  name: video.title,
  description: video.description,
  thumbnailUrl: `${BASE_URL}${video.thumbnail}`,
  uploadDate: video.publishedAt,
  duration: video.duration,
  contentUrl: video.contentUrl,
  embedUrl: video.embedUrl.startsWith('http') ? video.embedUrl : `${BASE_URL}${video.embedUrl}`,
  ...(video.sameAs ? { sameAs: video.sameAs } : {}),
  url: `${PAGE_URL}#${entryId}`,
  transcript: video.transcript,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}))

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Buyers', item: `${BASE_URL}/buyers` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Verified New Construction & Builder Directory',
      item: PAGE_URL,
    },
  ],
}

const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  mainEntity: NEW_CONSTRUCTION_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function NewConstructionDirectoryPage() {
  return (
    <div className="ed-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([
              collectionPageSchema,
              directoryServiceSchema,
              directoryItemListSchema,
              ...entryPlaceNodes,
              ...townPlaceNodes,
              ...directoryVideoSchemas,
              breadcrumbSchema,
              faqSchema,
            ]),
          ),
        }}
      />

      {/* Pinned Cinema Curtain Pair: Hero Reel + Gliding Warm Limestone Showroom Sheet */}
      <div className="ed-reel-curtain-pair">
        <NewConstructionHeroReel />

        <div className="ed-reel-sheet">
          {/* Command Bar + 12 Audited Cards + Lookbook Mosaic + 10 Builder Monoliths + 5 Photo Town Cards */}
          <section
            className="py-14 md:py-20 border-b border-[#1E2426]/12"
            style={{ background: 'var(--alabaster)' }}
          >
            <NewConstructionDirectoryClient
              entries={NEW_CONSTRUCTION_ENTRIES}
              builderMatrix={NORTH_IDAHO_BUILDER_MATRIX}
              townCheatSheets={NEW_BUILD_TOWN_CHEAT_SHEETS}
            />
          </section>

          {/* Conversion Engine + High-Contrast Companion Monolith Cards (#new-build-alert-signup) */}
          <section
            id="new-build-alert-signup"
            className="scroll-mt-24 py-16 md:py-20 border-b border-[#1E2426]/12"
            style={{ background: 'var(--alabaster-warm)' }}
          >
            <div className="ed-container">
              <div className="max-w-5xl mx-auto">
                <HandPickedListCard
                  variant="new-construction"
                  sourcePath="/new-construction-directory"
                  defaultArea="Post Falls & Rathdrum"
                  eyebrowOverride="FRIENDLY LOCAL GUIDANCE · NEW CONSTRUCTION"
                  headlineOverride="Touring a Model Home Soon? Let Me Share What’s Actually Included First."
                  subheadOverride="Asking a question is always free with zero obligation — I’ll email current move-in-ready homes, what’s actually included (like sod, sprinklers, fencing, and A/C), and how to keep your buyer-representation options open before signing in at a model home."
                />
              </div>

              {/* Companion Deep-Dive Spoke Grid — High-Contrast Charcoal-Slate Monolith Cards */}
              <div className="mt-16">
                <div className="ed-section-header">
                  <div>
                    <p className="ed-eyebrow">Builder Inclusions, Floor Plans &amp; Specialty Directories</p>
                    <h2>
                      Go deeper before <em>model-home visit #1.</em>
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-6">
                    <Link href="/rv-garage-directory" className="ed-link-underlined">
                      Verified RV Garage Directory <span aria-hidden="true">→</span>
                    </Link>
                    <Link href="/55-plus-single-level-directory" className="ed-link-underlined">
                      55+ &amp; Single-Level Directory <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      num: '01',
                      tag: '35 On-Site Photos + 2 Videos',
                      title: 'Coeur d’Alene New Construction: Pinewood ($449.9K) vs. Grand Mill & Custom Builders',
                      href: '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders',
                    },
                    {
                      num: '02',
                      tag: '10 Subdivisions · 7 Builders',
                      title: 'Post Falls New Construction Homes & 10-Community Hub',
                      href: '/areas/post-falls-idaho/new-construction',
                    },
                    {
                      num: '03',
                      tag: '44’ 2" RV Super-Bay Audit',
                      title: 'Rathdrum New Construction: Shop-Capable Subdivisions & RV Super-Bays',
                      href: '/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide',
                    },
                    {
                      num: '04',
                      tag: '9 Plans · From $414,990',
                      title: 'Hayden Homes at Crown Reserve: Single-Level Ranchers & 2-Story Plans',
                      href: '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
                    },
                    {
                      num: '05',
                      tag: '3-Builder Head-to-Head',
                      title: 'Crown Reserve Post Falls: Hayden Homes vs. Lennar vs. Monogram',
                      href: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
                    },
                    {
                      num: '06',
                      tag: 'Post Falls & Coeur d’Alene',
                      title: 'Architerra Homes: Foxtail, The Parkllyn, The Trails & The Enclave',
                      href: '/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide',
                    },
                    {
                      num: '07',
                      tag: '22 Floor Plans Compared',
                      title: 'Greenstone Homes: Montrose, North Place & Trutina 55+',
                      href: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
                    },
                    {
                      num: '08',
                      tag: 'SRES® 55+ & Zero-Step',
                      title: 'Trutina at North Place (55+) & Post Falls Single-Level New Construction',
                      href: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
                    },
                    {
                      num: '09',
                      tag: 'Entry Ownership · $375.6K+',
                      title: 'New Construction Under $425K in Post Falls: Twins, Cottages & Townhomes',
                      href: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
                    },
                    {
                      num: '10',
                      tag: 'Hayden Craftsman Infill',
                      title: 'Honeysuckle Glade in Hayden: Timbered Ridge Plans ($579K + $10K Promo)',
                      href: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide',
                    },
                    {
                      num: '11',
                      tag: 'Finished-Price Math',
                      title: 'What Builders Leave Out of Base Price: Sod, Sprinklers, Fencing & A/C',
                      href: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
                    },
                    {
                      num: '12',
                      tag: 'Monthly Payment Math',
                      title: 'Builder Rate Buydowns vs. Price Cuts in North Idaho (2026–2027)',
                      href: '/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide',
                    },
                    {
                      num: '13',
                      tag: 'Visit #1 · Contracts · Taxes',
                      title: 'How to Buy New Construction: Visit #1, Inspections & Year-2 Occupancy Tax',
                      href: '/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes',
                    },
                    {
                      num: '14',
                      tag: 'Turnkey vs. Brand-New',
                      title: 'New Construction vs. Resale in North Idaho: Where Is the Better Value?',
                      href: '/articles/new-construction-vs-resale-north-idaho-better-value',
                    },
                    {
                      num: '15',
                      tag: 'On-Your-Land $/Sq Ft',
                      title: 'Cost to Build a House in North Idaho: NAHB $/Sq Ft, Permits & Process',
                      href: '/articles/new-construction-north-idaho-builders-costs-process',
                    },
                  ].map((guide) => (
                    <Link
                      key={guide.href}
                      href={guide.href}
                      className="ed-builder-card group"
                      style={{ padding: '24px 22px 26px' }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            style={{ color: '#D6B384' }}
                            className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.2em]"
                          >
                            {guide.tag}
                          </span>
                          <span
                            style={{ color: 'rgba(214, 179, 132, 0.34)' }}
                            className="font-cormorant text-3xl leading-none"
                          >
                            {guide.num}
                          </span>
                        </div>
                        <h3
                          style={{ color: '#FAF7F2' }}
                          className="font-cormorant text-[22px] leading-[1.16] group-hover:text-[#D6B384] transition-colors"
                        >
                          {guide.title}
                        </h3>
                      </div>
                      <span
                        style={{ color: '#D6B384' }}
                        className="mt-5 inline-flex items-center gap-1.5 font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.16em]"
                      >
                        Read Guide <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Visible FAQ Section (100% FAQPage DOM Parity via FaqAccordion) */}
          <section
            style={{ padding: '96px 0', background: 'var(--alabaster)' }}
            className="border-b border-[#1E2426]/12"
          >
            <div className="ed-container ed-faq-layout">
              <div>
                <p className="ed-eyebrow">Base-Price Exclusions &amp; Visit #1 Rules</p>
                <h2
                  style={{
                    fontSize: 'clamp(34px, 3.5vw, 48px)',
                    lineHeight: 1.06,
                    letterSpacing: '-0.03em',
                    color: 'var(--pine)',
                    marginTop: '14px',
                  }}
                >
                  New-build questions,{' '}
                  <em style={{ color: 'var(--bronze)' }}>answered clearly.</em>
                </h2>
                <p
                  style={{
                    margin: '18px 0 28px',
                    fontSize: '15px',
                    lineHeight: 1.75,
                    color: 'var(--ink-muted)',
                  }}
                >
                  Straight answers on rear-yard exclusions, builder lender buydowns, third-party
                  inspections, and why registering on Visit #1 protects your representation.
                </p>
                <Link className="ed-btn-outline-pine" href="/contact">
                  Register With Shirin Before Touring <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <FaqAccordion items={[...NEW_CONSTRUCTION_FAQS]} />
            </div>
          </section>

          {/* Collapsed Primary Sources Vault & Compliance Notice */}
          <section
            style={{ padding: '48px 0 64px', background: 'var(--alabaster)' }}
            aria-label="Primary sources and real estate disclosures"
          >
            <div className="ed-container space-y-6">
              <details className="ed-nc-sources" style={{ marginTop: 0 }}>
                <summary>
                  Primary Sources, Builder Schedules &amp; Statutory Citations (
                  {NEW_CONSTRUCTION_SOURCES.length} Citations)
                </summary>
                <div className="ed-nc-sources-body">
                  <ul>
                    {NEW_CONSTRUCTION_SOURCES.map((source) => (
                      <li key={source.label}>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>

              <p className="font-dm-sans text-xs text-[#585A56] leading-relaxed">
                <strong className="text-[#1E2426]">
                  MLS Courtesy Attribution, Builder &amp; Brokerage Disclosures:
                </strong>{' '}
                Curated by {AGENT_NAME} ({LICENSE_LABEL}, {AGENT_DESIGNATION_FULL}) with{' '}
                {BROKERAGE_NAME}, {BROKERAGE_ADDRESS_LINE} (Brokerage Office:{' '}
                {BROKERAGE_PHONE_DISPLAY}; Direct: {PHONE_DISPLAY}; Email: {EMAIL}). Active MLS
                listings cited for consumer education carry their full listing brokerage attribution
                under Idaho Code § 54-2053: 11530 N. Woolridge Way (MLS #26-5259) built by Atlas
                Building Group, courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker
                Schneidmiller Realty; D.R. Horton at Grand Mill (3232 N. Grandmill Ln #103, MLS
                #26-3695 &amp; 3276 N. Grandmill Ln #101, MLS #26-3690) built by D.R. Horton,
                courtesy of Lilia Sandberg, DRH Realty Company, Inc.; D.R. Horton at Pinewood (1117,
                1123 &amp; 1129 W. Pinewood Loop, MLS #26-10112, #26-10114 &amp; #26-10113) built by
                D.R. Horton, courtesy of Felix Oleynik &amp; Dan Carpenter, Berkshire Hathaway
                HomeServices Jacklin Real Estate; 8517 Avalanche Ln
                (MLS #26-5886) courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc.; 8429
                Snowflake Ln (MLS #26-9250) courtesy of Chad Salsbury, Windermere/Hayden, LLC; and
                11059 &amp; 11033 N. Armonia Way (MLS #26-9005 &amp; #26-11002) built by West Cliff
                Homes, courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real
                Estate. Builder base prices,
                quick-move-in availability, rate-buydown promotions, and standard feature schedules
                reflect point-in-time verification as dated on each card, change without notice, and
                must be confirmed in writing on builder contract addenda and recorded CC&amp;Rs
                prior to signing. Browsing this directory or requesting a shortlist initiates a
                human conversation and does not establish an Idaho brokerage agency relationship
                (Idaho Code § 54-2085) until a written representation agreement is signed.{' '}
                {BHHS_FRANCHISEE_DISCLOSURE}
              </p>
            </div>
          </section>

          {/* Sunset Closing Band */}
          <section className="ed-closing-band" aria-labelledby="nc-closing-title">
            <Image
              className="ed-closing-photo"
              src="/images/field-guide/sunset-marina-clear-2048.webp"
              alt="Calm sunset reflection over Lake Coeur d'Alene"
              fill
              sizes="100vw"
            />
            <div className="ed-closing-scrim" aria-hidden="true" />
            <div className="ed-container">
              <div className="ed-closing-inner">
                <p className="ed-eyebrow ed-eyebrow-light">New Construction &amp; Builder Advocacy</p>
                <h2 id="nc-closing-title">
                  Touring a model home this weekend? <em>Call me first.</em>
                </h2>
                <p
                  style={{
                    marginTop: '18px',
                    fontSize: '16px',
                    lineHeight: 1.72,
                    color: 'rgba(250,247,242,0.88)',
                  }}
                >
                  Connecting before your first model-home stop puts a dedicated buyer’s agent in
                  your corner — helping you compare floor plans, finished lot inclusions, lender
                  rate buydowns, and independent inspections from day one.
                </p>
                <div
                  style={{
                    marginTop: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '32px',
                    flexWrap: 'wrap',
                  }}
                >
                  <Link className="ed-btn-brass" href="/contact">
                    Start the Conversation <span aria-hidden="true">↗</span>
                  </Link>
                  <span className="ed-signature" aria-hidden="true">
                    Shirin
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
