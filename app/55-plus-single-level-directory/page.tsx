import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/editorial/FaqAccordion'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import SeniorSingleLevelDirectoryClient from '@/components/editorial/SeniorSingleLevelDirectoryClient'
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
  SENIOR_DIRECTORY_FAQS,
  SENIOR_DIRECTORY_SOURCES,
  SENIOR_TOWN_CHEAT_SHEETS,
  SENIOR_VERIFIED_ENTRIES,
} from '@/lib/senior-single-level-directory'
import { getVideoBySlug } from '@/lib/videos'

const PAGE_PATH = '/55-plus-single-level-directory'
const PAGE_URL = `${BASE_URL}${PAGE_PATH}`
const OG_IMAGE_URL = `${BASE_URL}/images/share/trutina-55-plus-cottages-winter-post-falls.jpg`

const PAGE_TITLE =
  'North Idaho 55+, Zero-Step & Single-Level Homes Directory (2026 Trutina, HOA Snow & Rancher Specs)'
const PAGE_DESCRIPTION =
  'Compare 12 verified North Idaho 55+ communities, zero-step cottages, HOA snow-removal rules, and all-ages single-level ranchers (Trutina 55+, Delcardo Village, Meadow Ranch, Syringa Gardens, Golden Spike & 44-ft RV Super-Bay ranchers) across Post Falls, Coeur d’Alene, Hayden & Rathdrum with SRES® Shirin Abplanalp.'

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
        alt: 'Row of single-level Greenstone Cottage Collection homes at Trutina at North Place (55+) in Post Falls with white picket fences and a cleared winter sidewalk',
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

const allDirectoryListItems = [
  ...SENIOR_VERIFIED_ENTRIES.map((entry) => ({
    id: entry.id,
    name: entry.title,
  })),
  ...SENIOR_TOWN_CHEAT_SHEETS.map((town) => ({
    id: town.id,
    name: `${town.city} 55+ & Single-Level Living Corridor`,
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
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  mainEntity: { '@id': `${PAGE_URL}#directory-list` },
  hasPart: [{ '@id': `${PAGE_URL}#video-11530-woolridge` }],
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
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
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
    },
    {
      '@type': 'Legislation',
      name: 'Housing for Older Persons Act (HOPA), 42 U.S.C. § 3607',
      legislationIdentifier: '42 U.S.C. § 3607',
      url: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons',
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
      '@type': 'GovernmentOrganization',
      name: 'Idaho State Tax Commission',
      url: 'https://tax.idaho.gov/taxes/property/homeowners/property-tax-reduction/',
    },
  ],
  citation: SENIOR_DIRECTORY_SOURCES.map((s) => ({
    '@type': 'WebPage',
    name: s.label,
    url: s.url,
  })),
}

const directoryServiceSchema = {
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'North Idaho 55+, Zero-Step & Single-Level SRES® Buyer Representation',
  serviceType: 'Seniors Real Estate Specialist® (SRES®) Buyer Representation & Video Accessibility Audits',
  description:
    'Independent SRES® buyer representation across North Idaho 55+ communities and all-ages single-level homes — including Visit #1 builder registration, HOA snow-removal matrix review, and unedited video threshold/step walkthroughs.',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: MARKET_AREA_SERVED,
}

const directoryItemListSchema = {
  '@type': 'ItemList',
  '@id': `${PAGE_URL}#directory-list`,
  name: 'North Idaho Verified 55+, Zero-Step & Single-Level Directory Entries',
  numberOfItems: allDirectoryListItems.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: allDirectoryListItems.map((entry, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: entry.name,
    item: { '@id': `${PAGE_URL}#entry-${entry.id}` },
  })),
}

const entryPlaceNodes = SENIOR_VERIFIED_ENTRIES.map((entry) => ({
  '@type': 'Place',
  '@id': `${PAGE_URL}#entry-${entry.id}`,
  name: entry.title,
  description: `${entry.subtitle} (${entry.priceLabel}). Age rule: ${entry.ageRuleStat.value}; Entry: ${entry.entryStepStat.value}; HOA: ${entry.hoaSnowLawnStat.value}. ${entry.oneLineTakeaway}`,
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

const townPlaceNodes = SENIOR_TOWN_CHEAT_SHEETS.map((town) => ({
  '@type': 'Place',
  '@id': `${PAGE_URL}#entry-${town.id}`,
  name: `${town.city} 55+ & Single-Level Living Corridor`,
  description: `${town.annualSnowBand} · ${town.hospitalAccess} · ${town.singleLevelWhereToLook}`,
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
  url: `${PAGE_URL}#11530-woolridge-way-single-level-rv-superbay`,
  transcript: video11530.transcript,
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
      name: 'Verified 55+, Zero-Step & Single-Level Directory',
      item: PAGE_URL,
    },
  ],
}

const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  mainEntity: SENIOR_DIRECTORY_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function SeniorSingleLevelDirectoryPage() {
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
              breadcrumbSchema,
              faqSchema,
            ]),
          ),
        }}
      />

      {/* Editorial SRES® Directory Hero */}
      <section
        className="w-full bg-[#14231B] pt-[84px]"
        aria-labelledby="senior-directory-hero-title"
      >
        <div className="relative w-full aspect-[2400/1000] max-h-[420px] overflow-hidden bg-[#14231B]">
          <Image
            src="/images/community-atlas/post-falls-idaho.webp"
            alt="Post Falls, Idaho single-level prairie corridor with autumn maples and forested mountains"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-[center_58%]"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#14231B] via-[#14231B]/35 to-transparent"
          />
        </div>

        <div className="bg-[#14231B] border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-6 md:py-8">
            <nav
              className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2 mb-3"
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
              <span style={{ color: '#FAF7F1' }}>
                Verified 55+, Zero-Step &amp; Single-Level Directory
              </span>
            </nav>

            <p
              className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.18em] mb-2"
              style={{ color: '#E2B872' }}
            >
              Curated by Shirin Abplanalp · Certified Seniors Real Estate Specialist® (SRES®)
            </p>

            <h1
              id="senior-directory-hero-title"
              className="font-cormorant text-3xl sm:text-5xl lg:text-[52px] leading-[1.06] font-medium mb-3"
              style={{ color: '#FAF7F1' }}
            >
              North Idaho Verified{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.08em' }}>
                55+, Zero-Step &amp; Single-Level
              </em>{' '}
              Directory
            </h1>

            <p
              className="text-sm md:text-base font-dm-sans max-w-3xl leading-relaxed"
              style={{ color: 'rgba(250, 247, 241, 0.88)' }}
            >
              Zillow and Redfin have zero checkboxes for zero-step garage entries, HOA alley snow plowing, HOPA 55+ age rules vs. all-ages resale liquidity, or single-level ranchers with 44-foot RV Super-Bays. Filter all 12 verified 55+ enclaves and single-level pockets across Post Falls, Coeur d’Alene, Hayden, and Rathdrum below.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Filter + 8 Verified Options + 5-Town SRES® Matrix */}
      <section
        id="senior-directory-deck"
        className="scroll-mt-24 bg-[#F0E9DC] py-10 md:py-12 border-b border-[#E2D8C6]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <SeniorSingleLevelDirectoryClient
            entries={SENIOR_VERIFIED_ENTRIES}
            townCheatSheets={SENIOR_TOWN_CHEAT_SHEETS}
          />
        </div>
      </section>

      {/* SRES® Custom Shortlist & Video Step-Count Check (#senior-shortlist-signup) */}
      <section
        id="senior-shortlist-signup"
        className="scroll-mt-24 bg-[#F5EFE6] py-14 border-b border-[#E5DCCB]"
      >
        <div className="max-w-5xl mx-auto px-6">
          <HandPickedListCard
            variant="senior-single-level"
            sourcePath="/55-plus-single-level-directory"
            defaultArea="Post Falls & Rathdrum"
            eyebrowOverride="SRES® PERSONAL SEARCH · SINGLE-LEVEL & 55+ HOMES"
            headlineOverride="Looking for a True Step-Free or 55+ Home? I’m Happy to Check Entry Steps on Video for You."
            subheadOverride="Tap what matters most below (zero-step garage entry, HOA snow and lawn care, Trutina 55+ vs. all-ages rancher, or single-level with an RV bay) and I’ll email active matches — or switch tabs if you already have a home you’d like me to look into."
          />

          {/* Companion Deep-Dive Research Strip */}
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5416]">
                Companion 55+, Downsizing, Healthcare &amp; Tax Guides
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/new-construction-directory"
                  className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                >
                  Compare All 10 North Idaho Home Builders &amp; 2026 Specs →
                </Link>
                <Link
                  href="/rv-garage-directory"
                  className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                >
                  Also Need a Shop or RV Bay? Open Verified RV Garage Directory →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#C4842A]/70 hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  2026–2027 SRES® Pillar Guide
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Retiring to North Idaho: ID vs. WA Taxes, Hospitals &amp; 55+ Living
                </p>
              </Link>

              <Link
                href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#C4842A]/60 hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  55+ vs. All-Ages
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Trutina 55+ Floor Plans, Buy vs. Rent &amp; HOA Rules
                </p>
              </Link>

              <Link
                href="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Builder Deep Dive
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Greenstone Homes: Montrose vs. North Place
                </p>
              </Link>

              <Link
                href="/articles/north-idaho-healthcare-kootenai-spokane"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Hospitals &amp; Trauma
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  Kootenai Health, NW Specialty &amp; Spokane
                </p>
              </Link>

              <Link
                href="/articles/idaho-property-tax-relief-circuit-breaker-exemptions"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  65+ Tax Relief
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  $125K Exemption &amp; Circuit Breaker Rules
                </p>
              </Link>

              <Link
                href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                className="p-4 rounded-sm bg-[#FAF7F1] border border-[#DCD2C2] hover:border-[#8B5416] transition-colors group"
              >
                <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-wider text-[#8B5416]">
                  Multi-Gen Living
                </p>
                <p className="font-cormorant text-xl font-semibold text-[#1C1A17] group-hover:text-[#8B5416] mt-1 leading-snug">
                  ADUs, Casitas &amp; In-Law Suites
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
            <p className="ed-eyebrow">Zero-Step Thresholds, HOPA 55+ Rules &amp; Senior Tax Relief</p>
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
          <FaqAccordion items={[...SENIOR_DIRECTORY_FAQS]} />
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
                {SENIOR_DIRECTORY_SOURCES.map((source) => (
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
            <strong className="text-[#1C1A17]">MLS, Builder, Fair Housing &amp; Brokerage Disclosures:</strong>{' '}
            Curated by {AGENT_NAME} ({LICENSE_LABEL}, {AGENT_DESIGNATION_FULL}) with{' '}
            {BROKERAGE_NAME}, {BROKERAGE_ADDRESS_LINE} (Brokerage Office: {BROKERAGE_PHONE_DISPLAY};
            Direct: {PHONE_DISPLAY}; Email: {EMAIL}). Active Rathdrum single-level RV Super-Bay
            listing 11530 N. Woolridge Way (MLS #26-5259) is built by Atlas Building Group and
            listed courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller
            Realty. Age-qualified 55+ housing information is provided in strict compliance with the
            Federal Fair Housing Act and the Housing for Older Persons Act (HOPA, 42 U.S.C. §
            3607). All prices, HOA maintenance inclusions, snow triggers, and floor-plan
            specifications reflect point-in-time verification as dated on each card, change without
            notice, and must be independently verified in writing on recorded CC&amp;Rs and builder
            contract addenda prior to closing. Browsing this directory or requesting a shortlist
            initiates a human conversation and does not establish an Idaho brokerage agency
            relationship (Idaho Code § 54-2085) until a written agreement is signed.{' '}
            {BHHS_FRANCHISEE_DISCLOSURE}
          </p>
        </div>
      </section>
    </div>
  )
}
