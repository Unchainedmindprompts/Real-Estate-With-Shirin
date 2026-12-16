import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FaqAccordion from '@/components/editorial/FaqAccordion'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import RvDirectoryHeroReel from '@/components/editorial/RvDirectoryHeroReel'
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
    ...(video11059.sameAs ? { sameAs: video11059.sameAs } : {}),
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
    ...(video11033.sameAs ? { sameAs: video11033.sameAs } : {}),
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
    ...(video25817.sameAs ? { sameAs: video25817.sameAs } : {}),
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

      {/* Pinned Cinema Curtain Pair: Hero Reel + Gliding Warm Limestone Showroom Sheet */}
      <div className="ed-reel-curtain-pair">
        <RvDirectoryHeroReel />

        <div className="ed-reel-sheet">
          {/* Rig Configurator Command Bar + Showroom Cards + Scroll Window + 6 Photo Town Cards */}
          <section
            id="directory-filter-deck"
            className="scroll-mt-24 py-14 md:py-20 border-b border-[#1E2426]/12"
            style={{ background: 'var(--alabaster)' }}
          >
            <RvGarageDirectoryClient
              measuredHomes={RV_MEASURED_HOMES}
              townCheatSheets={RV_TOWN_CHEAT_SHEETS}
            />
          </section>

          {/* Custom RV-Bay Alert Signup (#rv-alert-signup) + High-Contrast Companion Monolith Cards */}
          <section
            id="rv-alert-signup"
            className="scroll-mt-24 py-16 md:py-20 border-b border-[#1E2426]/12"
            style={{ background: 'var(--alabaster-warm)' }}
          >
            <div className="ed-container">
              <div className="max-w-5xl mx-auto">
                <HandPickedListCard
                  variant="rv-shop"
                  sourcePath="/rv-garage-directory"
                  eyebrowOverride="PERSONAL NORTH IDAHO SEARCH · RV & SHOP HOMES"
                  headlineOverride="Want Newly Listed RV-Bay & Shop Homes Sent Over as Soon as They Hit?"
                  subheadOverride="Tap your rig requirements below and I’ll personally pull matching North Idaho homes — and I’m always happy to verify real door heights and bay depths with a tape measure or video walkthrough."
                />
              </div>

              {/* Companion Shop & Shouse Research Series — High-Contrast Charcoal-Slate Monolith Cards */}
              <div className="mt-16">
                <div className="ed-section-header">
                  <div>
                    <p className="ed-eyebrow">Field Engineering &amp; Zoning Guides</p>
                    <h2>
                      Go deeper by <em>corridor &amp; build type.</em>
                    </h2>
                  </div>
                  <Link href="/new-construction-directory" className="ed-link-underlined">
                    Explore Verified New Construction Directory <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      num: '01',
                      tag: 'Field Survey',
                      title: 'Driveway Pinch Points, Roof Eaves & 47-Ft Turning Traps',
                      href: '/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho',
                    },
                    {
                      num: '02',
                      tag: 'Prairie Corridor',
                      title: 'Post Falls & Rathdrum Homes With RV Garages & Shops',
                      href: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
                    },
                    {
                      num: '03',
                      tag: 'Central US-95',
                      title: 'Coeur d’Alene, Dalton Gardens & Hayden Sprinter Fit-Test Guide',
                      href: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
                    },
                    {
                      num: '04',
                      tag: 'Hwy 95 North',
                      title: 'Sandpoint & Bonner County Heavy-Snow Shop Homes',
                      href: '/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho',
                    },
                    {
                      num: '05',
                      tag: 'Post-Frame & Acreage',
                      title: 'Barndominiums & Shop-Homes (“Shouses”) in North Idaho',
                      href: '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint',
                    },
                    {
                      num: '06',
                      tag: 'Build vs. Buy Math',
                      title: 'Cost to Build a Detached Shop or RV Garage vs. Buying Turnkey',
                      href: '/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey',
                    },
                    {
                      num: '07',
                      tag: 'HOA Clocks & Storage',
                      title: 'RV, Camper Van & Boat Parking Rules in North Idaho Subdivisions',
                      href: '/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho',
                    },
                    {
                      num: '08',
                      tag: '50A · Heat · Septic',
                      title: 'Inside a Winter-Ready RV Garage: 50-Amp Power, Heating & Septic Rules',
                      href: '/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist',
                    },
                    {
                      num: '09',
                      tag: '44’ 2" Super-Bay',
                      title: 'Rathdrum New Construction: Shop Subdivisions & RV Super-Bays',
                      href: '/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide',
                    },
                    {
                      num: '10',
                      tag: '32-Ft RV Option',
                      title: 'Crown Reserve Post Falls: Hayden, Lennar & Monogram RV Enclave',
                      href: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
                    },
                    {
                      num: '11',
                      tag: 'Shop Guest Suites',
                      title: 'Homes With ADUs, Guest Houses & Shop Apartments (10-Ac Septic Rule)',
                      href: '/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden',
                    },
                    {
                      num: '12',
                      tag: 'Wells & Drainfields',
                      title: 'Buying Rathdrum Prairie Acreage: Wells, 100% Septic Reserves & Roads',
                      href: '/articles/buying-property-prairie-wells-septic-roads',
                    },
                    {
                      num: '13',
                      tag: 'Raw Land & Power',
                      title: 'Buying Land in North Idaho: Cost Per Acre, Perc Tests & 400A Power',
                      href: '/articles/buying-land-north-idaho-cost-per-acre-perc-power-access',
                    },
                    {
                      num: '14',
                      tag: 'Modular & Acreage',
                      title: 'Buying a Manufactured Home on Land in North Idaho: Foundations & Loans',
                      href: '/articles/buying-manufactured-home-on-land-north-idaho',
                    },
                    {
                      num: '15',
                      tag: 'CC&R Red Flags',
                      title: 'North Idaho Subdivision HOAs: Fees, Outbuilding Rules & What to Check',
                      href: '/articles/hoa-north-idaho-subdivisions-fees-rules-what-to-check',
                    },
                    {
                      num: '16',
                      tag: 'For Shop Sellers',
                      title: 'Selling a Home With a Shop or RV Garage: Capturing Full Appraisal Value',
                      href: '/articles/selling-home-with-shop-rv-garage-acreage-north-idaho',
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
                <p className="ed-eyebrow">Rig Clearance, Builder Rules &amp; Permits</p>
                <h2
                  style={{
                    fontSize: 'clamp(34px, 3.5vw, 48px)',
                    lineHeight: 1.06,
                    letterSpacing: '-0.03em',
                    color: 'var(--pine)',
                    marginTop: '14px',
                  }}
                >
                  RV &amp; shop questions,{' '}
                  <em style={{ color: 'var(--bronze)' }}>answered honestly.</em>
                </h2>
                <p
                  style={{
                    margin: '18px 0 28px',
                    fontSize: '15px',
                    lineHeight: 1.75,
                    color: 'var(--ink-muted)',
                  }}
                >
                  Real numbers on 12-ft vs. 14-ft headers, city lot-coverage caps, HOA driveway
                  clocks, and why portal checkboxes miss active shop homes.
                </p>
                <Link className="ed-btn-outline-pine" href="/contact">
                  Ask Shirin to Measure a Bay <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <FaqAccordion items={[...RV_DIRECTORY_FAQS]} />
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
                  Primary Sources, Municipal Codes &amp; Tape-Measure Verification Scope (
                  {RV_DIRECTORY_SOURCES.length} Citations)
                </summary>
                <div className="ed-nc-sources-body">
                  <ul>
                    {RV_DIRECTORY_SOURCES.map((source) => (
                      <li key={source.url}>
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
                  MLS, Builder &amp; Brokerage Disclosures:
                </strong>{' '}
                Curated by {AGENT_NAME} ({LICENSE_LABEL}, {AGENT_DESIGNATION_FULL}) with{' '}
                {BROKERAGE_NAME}, {BROKERAGE_ADDRESS_LINE} (Brokerage Office:{' '}
                {BROKERAGE_PHONE_DISPLAY}; Direct: {PHONE_DISPLAY}; Email: {EMAIL}). Active
                tape-measured Hayden listings (11059 N. Armonia Way, MLS #26-9005, and 11033 N.
                Armonia Way, MLS #26-11002) are built by West Cliff Homes and listed courtesy of
                Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate; active Bunco
                Ranch barndominium listing 25817 N. Dickens Rd (MLS #26-10504) is listed courtesy of
                Brad Jordan &amp; Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real
                Estate; active Rathdrum RV Super-Bay listing 11530 N. Woolridge Way (MLS #26-5259)
                is built by Atlas Building Group and listed courtesy of Hayden Anderl &amp; Leslie
                Clark, Coldwell Banker Schneidmiller Realty. All prices, statuses, municipal
                lot-coverage rules, and builder specifications reflect point-in-time verification as
                dated on each card, are subject to change or prior sale without notice, and must be
                independently verified by the buyer during inspection and contract review. Browsing
                this directory or requesting a custom MLS list initiates a human conversation and
                does not establish an Idaho brokerage agency relationship (Idaho Code § 54-2085)
                until a written representation agreement is signed. {BHHS_FRANCHISEE_DISCLOSURE}
              </p>
            </div>
          </section>

          {/* Sunset Closing Band */}
          <section className="ed-closing-band" aria-labelledby="rv-closing-title">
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
                <p className="ed-eyebrow ed-eyebrow-light">Buying or Selling a Shop Home</p>
                <h2 id="rv-closing-title">
                  Bring the tape measure — <em>or let me bring mine.</em>
                </h2>
                <p
                  style={{
                    marginTop: '18px',
                    fontSize: '16px',
                    lineHeight: 1.72,
                    color: 'rgba(250,247,242,0.88)',
                  }}
                >
                  Looking for a bay that actually clears your Sprinter, wakeboat, or coach — or
                  getting ready to sell a custom North Idaho shop home that deserves this caliber of
                  4K visual marketing? Let’s talk.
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
                  <Link
                    className="ed-link-light"
                    href="/articles/selling-home-with-shop-rv-garage-acreage-north-idaho"
                  >
                    Selling a Shop or RV-Bay Home? Read Seller Guide <span aria-hidden="true">→</span>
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
