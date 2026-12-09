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
  PHONE_HREF,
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
  'North Idaho Verified New Construction & Builder Directory (2026 Specs, 9 Builders & True Finished Cost)'
const PAGE_DESCRIPTION =
  'Compare 2026 new construction homes and 9 builders across Post Falls, Rathdrum, Hayden, Coeur d’Alene & Sandpoint ($375,556 twins to $1.46M specs): rear sod/fence inclusions, Crew-Cab garage fit & rate promos.'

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

const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!
const video11059 = getVideoBySlug('11059-armonia-way-hayden-35ft-rv-shop-tour')!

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
  hasPart: [
    { '@id': `${PAGE_URL}#video-11530-woolridge` },
    { '@id': `${PAGE_URL}#video-11059-armonia` },
  ],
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
    'Independent buyer representation across North Idaho new construction communities and spec homes — including Visit #1 model-home registration, out-the-door sod/fence/upgrade pricing audits, Crew-Cab garage measurements, and pre-closing inspection coordination.',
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

const video11530Schema = {
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#video-11530-woolridge`,
  name: video11530.title,
  description: video11530.description,
  thumbnailUrl: `${BASE_URL}${video11530.thumbnail}`,
  uploadDate: video11530.publishedAt,
  duration: video11530.duration,
  contentUrl: video11530.contentUrl,
  embedUrl: video11530.embedUrl.startsWith('http')
    ? video11530.embedUrl
    : `${BASE_URL}${video11530.embedUrl}`,
  url: `${PAGE_URL}#atlas-trossicks-11530-woolridge-olympia-a`,
  transcript: video11530.transcript,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}

const video11059Schema = {
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#video-11059-armonia`,
  name: video11059.title,
  description: video11059.description,
  thumbnailUrl: `${BASE_URL}${video11059.thumbnail}`,
  uploadDate: video11059.publishedAt,
  duration: video11059.duration,
  contentUrl: video11059.contentUrl,
  embedUrl: video11059.embedUrl.startsWith('http')
    ? video11059.embedUrl
    : `${BASE_URL}${video11059.embedUrl}`,
  url: `${PAGE_URL}#wyoming-estates-west-cliff-luxury-hayden`,
  transcript: video11059.transcript,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}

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
              video11530Schema,
              video11059Schema,
              breadcrumbSchema,
              faqSchema,
            ]),
          ),
        }}
      />

      {/* Full-Width 4.5s Continuous-Motion Cinema Hero */}
      <NewConstructionHeroReel />

      {/* Visit #1 Builder Registration Protection Strip */}
      <section
        className="bg-[#FAF7F1] border-b border-[#E2D8C6] py-5"
        aria-label="Visit number one model home registration protection"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <p className="font-dm-sans text-[11px] font-bold uppercase tracking-[0.15em] text-[#8B5416]">
              Important Before You Tour Any Model Home · Visit #1 Rule
            </p>
            <p className="font-dm-sans text-xs sm:text-sm text-[#2E2A26] leading-relaxed">
              Model-home sales reps work under contract for the builder — and if you sign a builder’s
              tablet unescorted on Visit #1, most North Idaho builders refuse to recognize your
              buyer’s agent later. Text or call Shirin at{' '}
              <a href={PHONE_HREF} className="font-semibold text-[#1C1A17] underline">
                {PHONE_DISPLAY}
              </a>{' '}
              before your first stop so your independent contract review, sod/fence audit, and garage
              tape check are protected.
            </p>
          </div>
          <a
            href="#new-build-alert-signup"
            style={{ color: '#FAF7F1' }}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold uppercase tracking-[0.1em] transition-colors shrink-0"
          >
            Register Visit #1 Protection →
          </a>
        </div>
      </section>

      {/* Main Interactive Directory Deck (Filters + 8 Audited Cards + 9-Builder Matrix + 5 Towns) */}
      <section className="bg-[#F0E9DC] py-10 md:py-12 border-b border-[#E2D8C6]">
        <div className="max-w-6xl mx-auto px-6">
          <NewConstructionDirectoryClient
            entries={NEW_CONSTRUCTION_ENTRIES}
            builderMatrix={NORTH_IDAHO_BUILDER_MATRIX}
            townCheatSheets={NEW_BUILD_TOWN_CHEAT_SHEETS}
          />
        </div>
      </section>

      {/* Conversion Engine + Companion Deep-Dive Guides (#new-build-alert-signup) */}
      <section
        id="new-build-alert-signup"
        className="scroll-mt-24 bg-[#F5EFE6] py-14 border-b border-[#E5DCCB]"
      >
        <div className="max-w-5xl mx-auto px-6">
          <HandPickedListCard
            variant="new-construction"
            sourcePath="/new-construction-directory"
            defaultArea="Post Falls & Rathdrum"
            eyebrowOverride="FINISHED OUT-THE-DOOR AUDIT · VISIT #1 REGISTRATION & RATE-PROMO LIST"
            headlineOverride="Want Shirin’s active spec-home & builder rate-buydown shortlist for your budget?"
            subheadOverride="Tap your must-haves below (move-in-ready spec w/ rate buydown, single-level ranch, full rear sod & fence included, or Crew-Cab / RV garage depth) — Shirin will register your Visit #1 protection and send exact Coeur d’Alene MLS matches."
          />

          {/* Companion Deep-Dive Spoke Grid */}
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5416]">
                Companion New-Construction, Builder &amp; Specialty Directories
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/rv-garage-directory"
                  className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                >
                  Open Verified RV Garage Directory →
                </Link>
                <Link
                  href="/55-plus-single-level-directory"
                  className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                >
                  Open 55+ &amp; Single-Level Directory →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <Link
                href="/areas/post-falls-idaho/new-construction"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#C4842A]/60 hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  10 Subdivisions
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Post Falls New Construction Hub
                </p>
              </Link>

              <Link
                href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Finished-Price Math
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  What Base Prices Leave Out (Sod, Fence &amp; AC)
                </p>
              </Link>

              <Link
                href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  3 Builders Compared
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Crown Reserve: Hayden vs. Lennar vs. Monogram
                </p>
              </Link>

              <Link
                href="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  22 Floor Plans
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Greenstone: Montrose, North Place &amp; Trutina
                </p>
              </Link>

              <Link
                href="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Hayden Infill
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Honeysuckle Glade ($579K + $10K Promo)
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Visible FAQ Section (100% FAQPage DOM Parity via FaqAccordion) */}
      <section className="py-16 bg-[#FAF7F1] border-b border-[#E5DCCB]">
        <div className="ed-container">
          <div className="max-w-3xl mb-8">
            <p className="ed-eyebrow">
              Base-Price Exclusions, Crew-Cab Garage Clearance &amp; Visit #1 Rules
            </p>
            <h2
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(30px, 4vw, 44px)',
                lineHeight: 1.1,
                color: 'var(--ink)',
                marginTop: '10px',
              }}
            >
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={[...NEW_CONSTRUCTION_FAQS]} />
        </div>
      </section>

      {/* Primary Sources, Statutory Citations & Compliance Notice */}
      <section
        className="py-12 bg-[#F5EFE6] border-b border-[#E5DCCB]"
        aria-label="Primary sources and real estate disclosures"
      >
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          <div>
            <h2 className="font-cormorant text-2xl sm:text-3xl text-[#1C1A17] font-semibold mb-4">
              Primary Sources, Builder Schedules &amp; Statutory Citations
            </h2>
            <div className="bg-[#FAF7F1] border border-[#DCD2C2] rounded-sm p-5">
              <ul className="space-y-2.5">
                {NEW_CONSTRUCTION_SOURCES.map((source) => (
                  <li key={source.label}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-dm-sans text-xs sm:text-sm text-[#8B5416] hover:underline leading-relaxed"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="font-dm-sans text-xs text-[#66605A] leading-relaxed">
            <strong className="text-[#1C1A17]">
              MLS Courtesy Attribution, Builder &amp; Brokerage Disclosures:
            </strong>{' '}
            Curated by {AGENT_NAME} ({LICENSE_LABEL}, {AGENT_DESIGNATION_FULL}) with{' '}
            {BROKERAGE_NAME}, {BROKERAGE_ADDRESS_LINE} (Brokerage Office: {BROKERAGE_PHONE_DISPLAY};
            Direct: {PHONE_DISPLAY}; Email: {EMAIL}). Active MLS listings cited for consumer
            education carry their full listing brokerage attribution under Idaho Code § 54-2053:
            11530 N. Woolridge Way (MLS #26-5259) built by Atlas Building Group, courtesy of Hayden
            Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty; 8517 Avalanche Ln (MLS
            #26-5886) courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc.; 8429 Snowflake
            Ln (MLS #26-9250) courtesy of Chad Salsbury, Windermere/Hayden, LLC; and 11059 &amp;
            11033 N. Armonia Way (MLS #26-9005 &amp; #26-11002) built by West Cliff Homes, courtesy
            of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate. Builder base
            prices, quick-move-in availability, rate-buydown promotions, and standard feature
            schedules reflect point-in-time verification as dated on each card, change without
            notice, and must be confirmed in writing on builder contract addenda and recorded CC&amp;Rs
            prior to signing. Browsing this directory or requesting a shortlist initiates a human
            conversation and does not establish an Idaho brokerage agency relationship (Idaho Code §
            54-2085) until a written representation agreement is signed. {BHHS_FRANCHISEE_DISCLOSURE}
          </p>
        </div>
      </section>
    </div>
  )
}
