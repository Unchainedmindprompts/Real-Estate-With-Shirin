import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FaqAccordion from '@/components/editorial/FaqAccordion'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import RvGarageDirectoryClient from '@/components/editorial/RvGarageDirectoryClient'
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
  RV_DIRECTORY_FAQS,
  RV_DIRECTORY_SOURCES,
  RV_MEASURED_HOMES,
  RV_TOWN_CHEAT_SHEETS,
} from '@/lib/rv-garage-directory'
import {
  AGENT_AUTHOR_STUB,
  AGENT_ID,
  BASE_URL,
  BRAND_PUBLISHER_STUB,
  BUSINESS_ID,
  BUSINESS_REF,
  jsonLdGraph,
  MARKET_AREA_SERVED,
  placeStub,
  serializeJsonLd,
  WEBSITE_REF,
} from '@/lib/schema-ids'
import { getVideoBySlug } from '@/lib/videos'

const PAGE_URL = `${BASE_URL}/rv-garage-directory`
const OG_IMAGE_URL = `${BASE_URL}/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden-og-1200x630.jpg`

const PAGE_TITLE =
  'North Idaho Verified RV Garage & Shop Directory (2026 Door, Depth & Sprinter Fit Specs) | Shirin Abplanalp'
const PAGE_DESCRIPTION =
  'Real drywall-to-door tape measurements on active North Idaho RV-shop homes plus a 6-town buyer cheat sheet across Hayden, Dalton Gardens, Post Falls, Rathdrum, Coeur d’Alene, and Sandpoint.'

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
        alt: 'Shirin Abplanalp inside a tape-measured 35-foot heated RV shop in Hayden, Idaho with a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked inside',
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

const video11059 = getVideoBySlug('11059-armonia-way-hayden-35ft-rv-shop-tour')!
const video11033 = getVideoBySlug('11033-armonia-way-hayden-rv-garage-tour')!
const video25817 = getVideoBySlug('25817-dickens-rd-north-idaho-barndominium-rv-shop-tour')!
const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!

const collectionPageSchema = {
  '@type': 'CollectionPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: WEBSITE_REF,
  about: [
    BUSINESS_REF,
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  mainEntity: { '@id': `${PAGE_URL}#directory-list` },
  hasPart: [
    { '@id': `${PAGE_URL}#video-11059-armonia` },
    { '@id': `${PAGE_URL}#video-11033-armonia` },
    { '@id': `${PAGE_URL}#video-25817-dickens` },
    { '@id': `${PAGE_URL}#video-11530-woolridge` },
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
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'City',
      name: 'Dalton Gardens',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'West Cliff Homes',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Atlas Building Group',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Monogram Homes',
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
      name: 'Idaho Code § 39-4116 — Building Code Adoption & Habitation Permit Rule',
      legislationIdentifier: 'Idaho Code § 39-4116',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Dalton Gardens',
      url: 'https://daltongardens.govoffice.com/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Bonner County Planning Department',
      url: 'https://www.bonnercountyid.gov/departments/Planning',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
  ],
  citation: RV_DIRECTORY_SOURCES.map((s) => ({
    '@type': 'WebPage',
    name: s.label,
    url: s.url,
  })),
}

const directoryServiceSchema = {
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'North Idaho RV-Garage, Detached Shop & Custom MLS Remarks Buyer Representation',
  serviceType: 'Buyer Representation & On-Site RV-Bay Tape-Measure Verification',
  description:
    'Independent buyer representation, Visit #1 builder lot registration, custom Coeur d’Alene MLS remarks searches, and on-site tape-measure door/depth verification across North Idaho.',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: MARKET_AREA_SERVED,
}

const allDirectoryListItems = [
  ...RV_MEASURED_HOMES.map((home) => ({
    id: home.id,
    name: home.title,
  })),
  ...RV_TOWN_CHEAT_SHEETS.map((town) => ({
    id: town.id,
    name: `${town.city} RV Garage & Detached Shop Corridor`,
  })),
]

const directoryItemListSchema = {
  '@type': 'ItemList',
  '@id': `${PAGE_URL}#directory-list`,
  name: 'North Idaho Verified RV Garage & Shop Directory Entries',
  numberOfItems: allDirectoryListItems.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: allDirectoryListItems.map((entry, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: entry.name,
    item: { '@id': `${PAGE_URL}#entry-${entry.id}` },
  })),
}

const measuredHomePlaceNodes = RV_MEASURED_HOMES.map((home) => ({
  '@type': 'Place',
  '@id': `${PAGE_URL}#entry-${home.id}`,
  name: home.title,
  description: `${home.subtitle} — ${home.clearDepthStat.value} clear depth × ${home.clearWidthStat.value} clear width × ${home.doorHeightStat.value} door (${home.powerClimateStat.value}). ${home.oneLineTakeaway}`,
  url: `${PAGE_URL}#${home.id}`,
  containedInPlace: placeStub(home.placeKey),
  address: {
    '@type': 'PostalAddress',
    streetAddress: home.streetAddress,
    addressLocality: home.city,
    addressRegion: 'ID',
    postalCode: home.postalCode,
    addressCountry: 'US',
  },
  image: `${BASE_URL}${home.photos[0].src}`,
}))

const townCorridorPlaceNodes = RV_TOWN_CHEAT_SHEETS.map((town) => ({
  '@type': 'Place',
  '@id': `${PAGE_URL}#entry-${town.id}`,
  name: `${town.city} RV Garage & Detached Shop Corridor`,
  description: `${town.typicalSetup} · ${town.whereToLook} · ${town.watchOutFor}`,
  url: `${PAGE_URL}#${town.id}`,
  containedInPlace: placeStub(town.placeKey),
}))

const directoryVideoNodes = [
  {
    '@type': 'VideoObject',
    '@id': `${PAGE_URL}#video-11059-armonia`,
    name: video11059.title,
    description: video11059.description,
    thumbnailUrl: `${BASE_URL}${video11059.thumbnail}`,
    uploadDate: video11059.publishedAt,
    duration: video11059.duration,
    contentUrl: video11059.contentUrl,
    embedUrl: video11059.embedUrl,
    url: `${PAGE_URL}#11059-armonia-way-wyoming-estates`,
    transcript: video11059.transcript,
    isPartOf: { '@id': `${PAGE_URL}#webpage` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
  {
    '@type': 'VideoObject',
    '@id': `${PAGE_URL}#video-11033-armonia`,
    name: video11033.title,
    description: video11033.description,
    thumbnailUrl: `${BASE_URL}${video11033.thumbnail}`,
    uploadDate: video11033.publishedAt,
    duration: video11033.duration,
    contentUrl: video11033.contentUrl,
    embedUrl: video11033.embedUrl,
    url: `${PAGE_URL}#11033-armonia-way-wyoming-estates`,
    transcript: video11033.transcript,
    isPartOf: { '@id': `${PAGE_URL}#webpage` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
  {
    '@type': 'VideoObject',
    '@id': `${PAGE_URL}#video-25817-dickens`,
    name: video25817.title,
    description: video25817.description,
    thumbnailUrl: `${BASE_URL}${video25817.thumbnail}`,
    uploadDate: video25817.publishedAt,
    duration: video25817.duration,
    contentUrl: video25817.contentUrl,
    embedUrl: video25817.embedUrl,
    url: `${PAGE_URL}#25817-dickens-rd-bunco-ranch`,
    transcript: video25817.transcript,
    isPartOf: { '@id': `${PAGE_URL}#webpage` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
  {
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
    url: `${PAGE_URL}#11530-woolridge-way-atlas-trossicks`,
    transcript: video11530.transcript,
    isPartOf: { '@id': `${PAGE_URL}#webpage` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
]

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Buyers', item: `${BASE_URL}/buyers` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Verified RV Garage & Shop Directory',
      item: PAGE_URL,
    },
  ],
}

const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  mainEntity: RV_DIRECTORY_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function RvGarageDirectoryPage() {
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
              ...measuredHomePlaceNodes,
              ...townCorridorPlaceNodes,
              ...directoryVideoNodes,
              breadcrumbSchema,
              faqSchema,
            ]),
          ),
        }}
      />

      {/* Magazine Split Field-Test Hero (Zero Crop, Zero Fog Scrim) */}
      <section
        className="w-full bg-[#14231B] pt-[88px] border-b border-white/10"
        aria-labelledby="rv-directory-hero-title"
      >
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Column: Breadcrumb, Headline, Intro & Quick Jump Actions */}
            <div className="lg:col-span-6">
              <nav
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2 mb-3.5"
                style={{ color: 'rgba(250, 247, 241, 0.76)' }}
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-[#E2B872] transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/buyers" className="hover:text-[#E2B872] transition-colors">
                  Buyers
                </Link>
                <span aria-hidden="true">·</span>
                <span style={{ color: '#FAF7F1' }}>Verified RV Garage &amp; Shop Directory</span>
              </nav>

              <p
                className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.18em] mb-2.5"
                style={{ color: '#E2B872' }}
              >
                On-Site Tape-Measured Clearances · 24’ 2&quot; Sprinter Fit-Tested
              </p>

              <h1
                id="rv-directory-hero-title"
                className="font-cormorant text-4xl sm:text-5xl lg:text-[54px] leading-[1.05] font-medium mb-4"
                style={{ color: '#FAF7F1' }}
              >
                North Idaho Verified{' '}
                <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.06em' }}>
                  RV Garage &amp; Shop
                </em>{' '}
                Directory
              </h1>

              <p
                className="text-sm md:text-base font-dm-sans max-w-xl leading-relaxed mb-6"
                style={{ color: 'rgba(250, 247, 241, 0.88)' }}
              >
                Real drywall-to-door tape measurements, 12-ft vs. 14-ft clear door heights, and
                1080p 60fps fit-test tours on active RV-shop homes — plus where to hunt across 6
                North Idaho towns.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#directory-filter-deck"
                  style={{ backgroundColor: '#E2B872', color: '#14231B' }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:opacity-95 transition-opacity"
                >
                  Filter by Rig Size <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#rv-alert-signup"
                  style={{
                    color: '#FAF7F1',
                    borderColor: 'rgba(250, 247, 241, 0.32)',
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#E2B872] transition-colors"
                >
                  Get Custom RV-Bay Alerts <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Right Column: Full Uncropped 3:2 Daylight Threshold Fit-Test Photo (Zero Fog) */}
            <figure className="lg:col-span-6 m-0">
              <div className="relative w-full aspect-[2880/1994] rounded-sm overflow-hidden border border-white/15 bg-[#0E1913] shadow-[0_18px_44px_rgba(0,0,0,0.38)]">
                <Image
                  src="/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp"
                  alt="Shirin Abplanalp standing in daylight at the 12-foot high-lift doorway of an active Hayden, Idaho detached heated RV shop with a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked completely inside"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption
                className="font-dm-sans text-[11px] leading-snug mt-2.5"
                style={{ color: 'rgba(250, 247, 241, 0.72)' }}
              >
                On-site fit test: Shirin Abplanalp with a 24’ 2&quot; high-roof Sprinter 170 EXT
                parked inside a Hayden heated RV shop (Built by West Cliff Homes · Listing courtesy
                of Jennifer Mandel, BHHS Jacklin Real Estate).
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 1-Row Rig Picker + Measured Homes + 6-Town Grid */}
      <section
        id="directory-filter-deck"
        className="scroll-mt-24 bg-[#F0E9DC] py-10 md:py-12 border-b border-[#E2D8C6]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <RvGarageDirectoryClient
            measuredHomes={RV_MEASURED_HOMES}
            townCheatSheets={RV_TOWN_CHEAT_SHEETS}
          />
        </div>
      </section>

      {/* Custom RV-Bay Alert Signup (#rv-alert-signup) */}
      <section id="rv-alert-signup" className="scroll-mt-24 bg-[#F5EFE6] py-14 border-b border-[#E5DCCB]">
        <div className="max-w-5xl mx-auto px-6">
          <HandPickedListCard
            variant="rv-shop"
            sourcePath="/rv-garage-directory"
            eyebrowOverride="CUSTOM MLS REMARKS ALERT · ON-SITE TAPE-MEASURE VERIFICATION"
            headlineOverride="Want newly listed RV-bay homes sent to you as soon as I measure them?"
            subheadOverride="Public portals miss unmarked RV garages and quote exterior slab footprints instead of usable interior depth. Tap your rig specs below — Shirin will personally pull active Coeur d’Alene MLS remark matches, protect your Visit #1 builder registration, and verify real door and bay dimensions on video."
          />

          {/* Connected Deep-Dive Series Strip */}
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5416]">
                Companion North Idaho Shop, RV-Garage &amp; Shouse Research Guides
              </p>
              <Link
                href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
              >
                New Field Survey: Side-Yard Pinch Points, Eave Overhangs &amp; Turning Math →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <Link
                href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#C4842A]/60 hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Field Survey · Must-Read
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Driveway Pinch Points, Eaves &amp; Turning Traps
                </p>
              </Link>

              <Link
                href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Corridor 1 · Prairie
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Post Falls &amp; Rathdrum RV Garages &amp; Shops
                </p>
              </Link>

              <Link
                href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Corridor 2 · Central US-95
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  CdA, Dalton Gardens &amp; Hayden Fit-Test Guide
                </p>
              </Link>

              <Link
                href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Corridor 3 · Hwy 95 North
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Sandpoint &amp; Bonner BLP Heavy-Snow Shops
                </p>
              </Link>

              <Link
                href="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Post-Frame &amp; Acreage
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Barndominiums &amp; Shop-Homes (“Shouses”)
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
            <p className="ed-eyebrow">Rig Clearance, Builder Rules &amp; Shop Permits</p>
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
          <FaqAccordion items={[...RV_DIRECTORY_FAQS]} />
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
              Primary Sources, Statutory Citations &amp; Verification Scope
            </h2>
            <div className="bg-[#FAF7F1] border border-[#DCD2C2] rounded-sm p-5">
              <ul className="space-y-2.5">
                {RV_DIRECTORY_SOURCES.map((source) => (
                  <li key={source.url}>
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
            <strong className="text-[#1C1A17]">MLS, Builder &amp; Brokerage Disclosures:</strong>{' '}
            Curated by {AGENT_NAME} ({LICENSE_LABEL}, {AGENT_DESIGNATION_FULL}) with{' '}
            {BROKERAGE_NAME}, {BROKERAGE_ADDRESS_LINE} (Brokerage Office: {BROKERAGE_PHONE_DISPLAY};
            Direct: {PHONE_DISPLAY}; Email: {EMAIL}). Active tape-measured Hayden listings (11059 N.
            Armonia Way, MLS #26-9005, and 11033 N. Armonia Way, MLS #26-11002) are built by West
            Cliff Homes and listed courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices
            Jacklin Real Estate; active Bunco Ranch barndominium listing 25817 N. Dickens Rd (MLS
            #26-10504) is listed courtesy of Brad Jordan &amp; Kaitlyn Jordan, Berkshire Hathaway
            HomeServices Jacklin Real Estate; active Rathdrum RV Super-Bay listing 11530 N.
            Woolridge Way (MLS #26-5259) is built by Atlas Building Group and listed courtesy of
            Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty. All prices, statuses, municipal lot-coverage rules, and builder
            specifications reflect point-in-time verification as dated on each card, are subject to
            change or prior sale without notice, and must be independently verified by the buyer
            during inspection and contract review. Browsing this directory or requesting a custom
            MLS list initiates a human conversation and does not establish an Idaho brokerage agency
            relationship (Idaho Code § 54-2085) until a written representation agreement is signed.{' '}
            {BHHS_FRANCHISEE_DISCLOSURE}
          </p>
        </div>
      </section>
    </div>
  )
}
