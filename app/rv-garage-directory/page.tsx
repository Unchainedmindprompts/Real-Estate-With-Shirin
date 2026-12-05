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
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
  YOUTUBE_HANDLE,
  YOUTUBE_URL,
} from '@/lib/business'
import {
  RV_DIRECTORY_FAQS,
  RV_DIRECTORY_SOURCES,
  RV_GARAGE_DIRECTORY_ENTRIES,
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
  'Filter 10 verified North Idaho RV-garage homes, builder shop-lot series, and non-HOA shop corridors across Hayden, Post Falls, Rathdrum, Dalton Gardens, Coeur d’Alene, and Sandpoint — with real tape-measured interior depth, 12-ft vs. 14-ft door heights, and 50A shore-power notes.'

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
      '@type': 'HomeAndConstructionBusiness',
      name: 'Timbered Ridge Homes',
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

const directoryItemListSchema = {
  '@type': 'ItemList',
  '@id': `${PAGE_URL}#directory-list`,
  name: 'North Idaho Verified RV Garage & Shop Directory Entries',
  numberOfItems: RV_GARAGE_DIRECTORY_ENTRIES.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: RV_GARAGE_DIRECTORY_ENTRIES.map((entry, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: entry.title,
    item: { '@id': `${PAGE_URL}#entry-${entry.id}` },
  })),
}

const directoryEntryPlaceNodes = RV_GARAGE_DIRECTORY_ENTRIES.map((entry) => {
  const node: Record<string, unknown> = {
    '@type': 'Place',
    '@id': `${PAGE_URL}#entry-${entry.id}`,
    name: entry.title,
    description: `${entry.subtitle} — ${entry.bayDimensions} · ${entry.doorOpening}`,
    url: `${PAGE_URL}#${entry.id}`,
    containedInPlace: placeStub(entry.placeKey),
  }
  if (entry.streetAddress && entry.postalCode) {
    node.address = {
      '@type': 'PostalAddress',
      streetAddress: entry.streetAddress,
      addressLocality: entry.city,
      addressRegion: 'ID',
      postalCode: entry.postalCode,
      addressCountry: 'US',
    }
  }
  if (entry.photos && entry.photos.length > 0) {
    node.image = `${BASE_URL}${entry.photos[0].src}`
  }
  return node
})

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
              ...directoryEntryPlaceNodes,
              ...directoryVideoNodes,
              breadcrumbSchema,
              faqSchema,
            ]),
          ),
        }}
      />

      {/* Full-Bleed Architectural Field-Test Hero */}
      <section
        className="w-full bg-[#14231B] pt-[84px]"
        aria-labelledby="rv-directory-hero-title"
      >
        <div className="relative w-full aspect-[2816/2005] max-h-[640px] overflow-hidden bg-[#14231B]">
          <Image
            src="/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden.webp"
            alt="Shirin Abplanalp inside the tape-measured 35-foot-deep heated RV shop at 11059 N. Armonia Way in Hayden, Idaho with a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked completely inside"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-[center_54%]"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#14231B] via-[#14231B]/25 to-transparent"
          />
        </div>

        <div className="bg-[#14231B] border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <nav
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2"
                style={{ color: 'rgba(250, 247, 241, 0.78)' }}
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
              <span
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans"
                style={{ color: '#E2B872' }}
              >
                10 Verified North Idaho Benchmarks · Checked Dec 5, 2026
              </span>
            </div>

            <h1
              id="rv-directory-hero-title"
              className="font-cormorant text-3xl sm:text-5xl lg:text-[54px] leading-[1.06] font-medium mb-4"
              style={{ color: '#FAF7F1' }}
            >
              North Idaho Verified{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.08em' }}>
                RV Garage &amp; Shop
              </em>{' '}
              Directory
            </h1>

            <p
              className="text-sm md:text-base font-dm-sans max-w-4xl leading-relaxed mb-6"
              style={{ color: 'rgba(250, 247, 241, 0.88)' }}
            >
              Listing portals quote exterior slab footprints (<em>“20×30 shop”</em>) instead of
              usable drywall-to-door interior depth and fail to filter 12-ft vs. 14-ft overhead
              doors. Filter Shirin’s curated field index across{' '}
              <strong style={{ color: '#FAF7F1' }}>
                Hayden, Post Falls, Rathdrum, Dalton Gardens, Coeur d’Alene, and Sandpoint
              </strong>{' '}
              by inventory tier, door clearance, bay depth, and 50-amp shore power.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#directory-filter-deck"
                className="inline-flex items-center justify-center bg-[#C4842A] hover:bg-[#D39337] text-[#1C1A17] font-dm-sans text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 rounded-sm transition-colors"
              >
                Filter All 10 RV-Bay Entries ↓
              </a>
              <a
                href="#rv-alert-signup"
                className="inline-flex items-center justify-center border border-[#E2B872]/55 hover:border-[#E2B872] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 rounded-sm transition-colors"
              >
                Get Custom RV-Bay MLS Alerts ↓
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-dm-sans text-xs font-semibold text-[#E2B872] hover:underline ml-1"
              >
                Watch Fit Tests on YouTube ({YOUTUBE_HANDLE}) ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stat Engineering & Rig Clearance Strip */}
      <section className="bg-[#1C1A17] py-7 border-b border-[#2C2A27]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">3 Tiers</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Active · Builder · Corridor
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                2 On-Site Tested · 4 Builder · 4 Benchmarks
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">12’0” vs. 14’0”</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Door Clearance Split
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Sprinter / Boat vs. Class A / 5th-Wheel
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">35’0” vs. 26’5”</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Drywall-to-Door Reality
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Why Nominal “30-Ft” Callouts Mislead
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">6 Corridors</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Kootenai &amp; Bonner Coverage
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Hayden · PF · Rathdrum · Dalton · CdA · Sandpoint
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Measurement Tiers Work + Advisor Band */}
      <section className="bg-[#F5EFE6] py-10 border-b border-[#E5DCCB]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5416] mb-2">
                Honest Measurement Methodology · Zero Guesswork
              </p>
              <p className="font-dm-sans text-[15px] text-[#3E3934] leading-relaxed">
                Every entry below declares its exact measurement basis up front:{' '}
                <strong>Tier 1 (Active Verified)</strong> listings were personally tape-measured
                drywall-to-door and fit-tested on site with our{' '}
                <strong>24 ft 2 in Mercedes-Benz Sprinter 170 EXT 3500</strong>;{' '}
                <strong>Tier 2 (Builder / Coming Soon)</strong> documents published Post Falls,
                Rathdrum, and Hayden builder floor plans where Shirin registers and verifies clear
                door upgrades prior to Visit #1; and{' '}
                <strong>Tier 3 (Subdivision &amp; Municipal Reference)</strong> maps North Idaho’s
                premier shop corridors alongside live MLS search feeds.
              </p>
            </div>
            <div className="bg-[#FAF7F1] border border-[#DCD2C2] rounded-sm p-4 flex items-center gap-3.5">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, licensed REALTOR and SRES at BHHS Jacklin Real Estate"
                width={52}
                height={52}
                sizes="52px"
                className="w-13 h-13 rounded-full object-cover shrink-0"
              />
              <div>
                <p className="font-dm-sans text-sm font-semibold text-[#1C1A17]">{AGENT_NAME}</p>
                <p className="font-dm-sans text-xs text-[#66605A]">
                  REALTOR® &amp; SRES® · {LICENSE_SHORT_LABEL}
                </p>
                <a
                  href={PHONE_HREF}
                  className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                >
                  Direct / Text: {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filter Deck + 10 Directory Entries */}
      <section id="directory-filter-deck" className="scroll-mt-24 bg-[#F0E9DC] py-14 border-b border-[#E2D8C6]">
        <div className="max-w-6xl mx-auto px-6">
          <RvGarageDirectoryClient entries={RV_GARAGE_DIRECTORY_ENTRIES} />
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
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5416] mb-4">
              Companion North Idaho Shop, RV-Garage &amp; Shouse Research Guides
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            Direct: {PHONE_DISPLAY}; Email: {EMAIL}). Active MLS listings in Tier 1 (11059 N.
            Armonia Way, MLS #26-9005, and 11033 N. Armonia Way, MLS #26-11002) are built by West
            Cliff Homes and listed courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices
            Jacklin Real Estate. All prices, incentives, statuses, municipal lot-coverage rules, and
            builder specifications reflect point-in-time verification as dated on each card, are
            subject to change or prior sale without notice, and must be independently verified by
            the buyer during inspection and contract review. Browsing this directory or requesting a
            custom MLS list initiates a human conversation and does not establish an Idaho brokerage
            agency relationship (Idaho Code § 54-2085) until a written representation agreement is
            signed. {BHHS_FRANCHISEE_DISCLOSURE}
          </p>
        </div>
      </section>
    </div>
  )
}
