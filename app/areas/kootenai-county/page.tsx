import Link from 'next/link'
import { heroMetadata, riverfrontCard } from '@/lib/hero-share'
import {
  BASE_URL,
  AGENT_ID,
  BUSINESS_ID,
  WEBSITE_ID,
  AGENT_AUTHOR_STUB,
  BRAND_PUBLISHER_STUB,
  placeStub,
  jsonLdGraph,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { IDX_SEARCH_BY_AREA } from '@/lib/idx-search'
import { getVideoBySlug } from '@/lib/videos'
import VideoPlayer from '@/components/VideoPlayer'
import AreaGuideTemplate from '@/components/editorial/AreaGuideTemplate'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'

const PAGE_URL = `${BASE_URL}/areas/kootenai-county`
const PAGE_TITLE =
  'Kootenai County, Idaho Real Estate (2026): Cities ($520K–$601K Medians), 0.452% Taxes, Acreage & Shop Tour'
const PAGE_DESCRIPTION =
  'Explore Kootenai County, Idaho homes for sale (~$569,900 county median): compare Coeur d’Alene, Post Falls, Hayden & Rathdrum, 0.452% property taxes, watch our 5-acre Bunco Ranch barndominium + 2,300 sq ft RV shop fit-test video, and browse verified directories.'

export const metadata = heroMetadata(
  '/areas/kootenai-county',
  PAGE_TITLE,
  PAGE_DESCRIPTION,
  riverfrontCard,
)

const video25817 = getVideoBySlug('25817-dickens-rd-north-idaho-barndominium-rv-shop-tour')!

const FAQS = [
  {
    q: 'What cities are in Kootenai County, Idaho?',
    a: 'Kootenai County includes Coeur d’Alene, Post Falls, Hayden, Rathdrum, Dalton Gardens, Spirit Lake, Athol, Harrison, Hauser, and Bayview — covering the heart of North Idaho’s lake and prairie communities.',
  },
  {
    q: 'What is the median home price in Kootenai County in 2026?',
    a: 'County-wide closed sales sit near a $569,900 median, ranging from ~$520K in Post Falls and Rathdrum to ~$553K in Hayden and ~$601K in Coeur d’Alene (with lakefront pricing in its own tier).',
  },
  {
    q: 'What is the property tax rate in Kootenai County?',
    a: 'Kootenai County’s effective property tax rate averages roughly 0.452%, well below most western states. Primary-residence buyers can also file for Idaho’s Homeowner’s Exemption (up to $125,000 off assessed value) after closing.',
  },
  {
    q: 'How is healthcare in Kootenai County?',
    a: 'Kootenai Health in Coeur d’Alene is the region’s primary medical center and holds an ACS-verified Level II Trauma designation — meaning most day-to-day and urgent care happens locally, with Spokane’s major hospitals 35 minutes west for select subspecialties.',
  },
]

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Real Estate Services — Kootenai County, Idaho',
  serviceType: 'Real estate representation',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: placeStub('kootenai'),
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  about: [{ '@id': BUSINESS_ID }, placeStub('kootenai')],
  mainEntity: { '@id': `${PAGE_URL}#service` },
  hasPart: [{ '@id': `${PAGE_URL}#video-25817-dickens` }],
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  inLanguage: 'en-US',
}

const jsonLdKootenaiVideo = {
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#video-25817-dickens`,
  name: video25817.title,
  description: video25817.description,
  thumbnailUrl: `${BASE_URL}${video25817.thumbnail}`,
  uploadDate: video25817.publishedAt,
  duration: video25817.duration,
  contentUrl: video25817.contentUrl,
  embedUrl: video25817.embedUrl,
  url: `${PAGE_URL}#kootenai-barndo-tour`,
  transcript: video25817.transcript,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}

const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Areas', item: `${BASE_URL}/areas` },
    { '@type': 'ListItem', position: 3, name: 'Kootenai County', item: PAGE_URL },
  ],
}

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function KootenaiCountyAreaPage() {
  const idxUrl = IDX_SEARCH_BY_AREA['kootenai-county'] || 'https://shirinabplanalp.jacklinrealestate.com'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq, jsonLdKootenaiVideo]),
          ),
        }}
      />

      <AreaGuideTemplate
        config={{
          eyebrow: 'Kootenai County, Idaho · County Overview',
          titleLead: 'Kootenai County',
          titleEm: 'Real Estate.',
          heroLead:
            'Home to Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Dalton Gardens. Understand county-wide pricing, property taxes, school districts, and how each city fits together.',
          heroImage: '/images/north-idaho-lake-hero.webp',
          heroAlt: 'Kootenai County, North Idaho',
          idxUrl,
          idxLabel: 'Search Kootenai County Homes',
          stats: [
            { value: '$570K', label: 'County Median', sub: '↑ 4.3% YTD' },
            { value: '0.452%', label: 'Effective Tax Rate', sub: '+ $125K exemption' },
            { value: '35 min', label: 'To Spokane (GEG)', sub: 'I-90 corridor' },
            { value: '3', label: 'School Districts', sub: 'CdA · Post Falls · Lakeland' },
          ],
          marketHeadingLead: 'Kootenai County',
          marketHeadingEm: 'at a glance.',
          marketParagraphs: [
            'Kootenai County is the economic and lifestyle hub of North Idaho — pairing Lake Coeur d’Alene, Hayden Lake, and the Spokane River with I-90 access to Spokane International Airport and regional healthcare at Kootenai Health.',
            'Rather than one uniform market, Kootenai County works as four distinct submarkets within 20 minutes of each other: walkable lakefront Coeur d’Alene, value-driven Post Falls, spacious residential Hayden, and prairie-and-acreage Rathdrum.',
            'Understanding county property taxes (~0.452% effective rate), open-enrollment school boundaries, and prairie aquifer rules helps relocating buyers choose the right town before touring.',
          ],
          marketLinks: [
            { label: 'Verified New Construction Directory', href: '/new-construction-directory' },
            { label: 'Verified RV-Garage & Shop Directory', href: '/rv-garage-directory' },
            { label: '55+ & Zero-Step Single-Level Directory', href: '/55-plus-single-level-directory' },
            { label: 'Barndominiums & Shop-Homes (“Shouses”) in North Idaho', href: '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint' },
            { label: 'CdA, Dalton Gardens & Hayden Shops / RV Garages', href: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens' },
            { label: 'Post Falls & Rathdrum Shops / RV Garages', href: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho' },
            { label: '5-City Honest Comparison', href: '/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint' },
            { label: 'North Idaho Property Tax Guide', href: '/articles/north-idaho-property-taxes-county-comparison' },
          ],
          advisorRole: 'Kootenai County REALTOR®',
          advisorQuote: 'Most buyers arrive thinking they know which city they want — and half of them end up choosing a neighbor 10 minutes away once we tour.',
          advisorFacts: [
            { label: 'Primary Medical', value: 'Kootenai Health (Level II)' },
            { label: 'Key Cities', value: 'CdA · Post Falls · Hayden · Rathdrum' },
            { label: 'Homeowner Exemption', value: 'Up to $125,000 off value' },
            { label: 'Major Lakes', value: 'CdA · Hayden · Twin · Spirit' },
          ],
          hoodHeadingLead: 'Kootenai County',
          hoodHeadingEm: 'submarkets.',
          hoodIntro: 'Compare the county’s core cities and small towns side by side.',
          neighborhoods: [
            {
              name: 'Coeur d’Alene & Hayden',
              tag: '$553K – $601K · Lakes & Core',
              img: '/images/field-guide/sunset-over-the-lake.webp',
              alt: "Lake Coeur d'Alene and Hayden corridor",
              desc: 'Downtown walkability, Sherman Avenue, Lake Coeur d’Alene, and Hayden’s larger lots and golf communities — all within CdA School District #271.',
              href: '/areas/coeur-dalene-idaho',
              linkLabel: 'Explore Coeur d’Alene Field Guide',
            },
            {
              name: 'Post Falls & State Line',
              tag: '~$521K · I-90 Commute',
              img: '/images/field-guide/townhome-walk.webp',
              alt: 'Post Falls residential neighborhoods',
              desc: 'Newer construction, light winter snowfall (~40 in), Spokane River trails, and the fastest daily drive into Spokane.',
              href: '/areas/post-falls-idaho',
              linkLabel: 'Explore Post Falls Field Guide',
            },
            {
              name: 'Rathdrum, Athol & Bayview',
              tag: 'Prairie · Acreage · Pend Oreille',
              img: '/images/golf-4k.webp',
              alt: 'Open prairie and northern Kootenai County',
              desc: 'Expanding north across the Rathdrum Prairie toward Twin Lakes, Farragut State Park, and the southern tip of Lake Pend Oreille.',
              href: '/areas/rathdrum-idaho',
              linkLabel: 'Explore Rathdrum Field Guide',
            },
          ],
          afterNeighborhoodsSlot: (
            <section
              id="kootenai-barndo-tour"
              aria-labelledby="kootenai-barndo-tour-title"
              style={{
                padding: '84px 0',
                background: 'var(--alabaster)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                    gap: '40px',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <VideoPlayer
                      embedUrl={video25817.embedUrl}
                      thumbnail={video25817.thumbnail}
                      title={video25817.title}
                      aspectRatio="16 / 9"
                    />
                    <p
                      style={{
                        marginTop: '12px',
                        fontSize: '12px',
                        lineHeight: 1.55,
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {video25817.courtesyNote}
                    </p>
                  </div>

                  <div style={{ maxWidth: '620px' }}>
                    <p className="ed-eyebrow">Northern Kootenai Acreage · @ThisIsNorthIdaho Fit-Test</p>
                    <h2
                      id="kootenai-barndo-tour-title"
                      style={{
                        fontSize: 'clamp(30px, 3.3vw, 44px)',
                        lineHeight: 1.1,
                        marginTop: '12px',
                        color: 'var(--pine)',
                      }}
                    >
                      5-acre Kootenai County barndominium +{' '}
                      <em>2,300+ sq ft heated RV shop tour.</em>
                    </h2>
                    <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
                      Watch Shirin physically fit-test a 24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT diagonally inside 25817 N. Dickens Rd in Bunco Ranch (5.08 timbered acres · 2,422 sq ft residential living wing with 50%+ living-to-shop ratio for conventional mortgage underwriting + 2,300+ sq ft pull-through heated RV shop with 14×14, 10×14 &amp; rear 8×8 insulated doors).
                    </p>
                    <div
                      style={{
                        marginTop: '24px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '22px',
                        alignItems: 'center',
                      }}
                    >
                      <Link
                        className="ed-link-underlined"
                        href="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint#dickens-barndominium-fit-test"
                      >
                        Full Barndominium Underwriting &amp; Fit-Test Guide <span aria-hidden="true">→</span>
                      </Link>
                      <Link className="ed-link-underlined" href="/rv-garage-directory">
                        Browse Verified RV-Garage &amp; Shop Directory <span aria-hidden="true">→</span>
                      </Link>
                      <Link className="ed-link-underlined" href={`/videos#${video25817.slug}`}>
                        Read Scene-by-Scene Video Transcript <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ),
          spotlightEyebrow: 'County-Level Essentials',
          spotlightHeadingLead: 'Three fundamentals every',
          spotlightHeadingEm: 'Kootenai buyer checks.',
          spotlightIntro: 'Taxes, schools, and infrastructure shape total ownership cost far more than list price alone.',
          spotlightCards: [
            {
              num: '01',
              title: 'Low Property Taxes',
              desc: 'Kootenai County’s ~0.452% effective rate paired with Idaho’s $125,000 Homeowner’s Exemption keeps annual holding costs dramatically lower than coastal metros.',
            },
            {
              num: '02',
              title: 'Open Enrollment Schools',
              desc: 'Three strong districts — Coeur d’Alene #271, Post Falls #273, and Lakeland #272 — plus Idaho’s open-enrollment and charter options give families flexibility.',
            },
            {
              num: '03',
              title: 'Regional Healthcare & Airport',
              desc: 'Full trauma and specialty care at Kootenai Health plus 35–45 minute access to Spokane International Airport (GEG) keep everyday logistics effortless.',
            },
          ],
          budgetHeadingLead: 'Kootenai County homes',
          budgetHeadingEm: 'by price band.',
          costGuideHref: '/articles/north-idaho-cost-of-living-comparison',
          costGuideLabel: 'Read Full Cost of Living Guide',
          budgetBands: [
            {
              key: 'entry',
              range: '$400K – $525K',
              label: 'Entry & Value',
              title: 'Best selection in Post Falls & Rathdrum.',
              desc: 'Move-in-ready 3-bedroom resales and entry new construction communities.',
              pockets: 'Post Falls, Rathdrum, Spirit Lake, Midtown CdA edges',
              pace: 'Fastest-moving band county-wide',
              note: 'Compare builder incentives carefully against resale inventory.',
            },
            {
              key: 'core',
              range: '$525K – $725K',
              label: 'County Core',
              title: 'Wide choice across all four major cities.',
              desc: 'Updated 3–4 bedroom homes, 3-car garages, and desirable school-zone neighborhoods.',
              pockets: 'Coeur d’Alene, Hayden, Post Falls, Rathdrum',
              pace: 'Balanced with room to negotiate',
              note: 'Tour at least two cities in this band to feel the lifestyle difference.',
            },
            {
              key: 'luxury',
              range: '$725K – $1.5M+',
              label: 'Acreage & Waterfront',
              title: 'Dalton Gardens acreage, views & lakefront.',
              desc: 'Custom shop properties, Blackwell Hill views, and Lake Coeur d’Alene or Hayden Lake frontage.',
              pockets: 'Sanders Beach, Blackwell Hill, Hayden Lake, Dalton Gardens',
              pace: 'Specialized',
              note: 'Waterfront and acreage both require dedicated local due diligence.',
            },
          ],
          afterBudgetSlot: (
            <section
              style={{
                padding: '72px 0',
                background: 'var(--alabaster-warm)',
                borderBottom: '1px solid var(--hairline)',
              }}
              aria-label="Request a hand-picked Kootenai County MLS list"
            >
              <div className="ed-container">
                <div style={{ maxWidth: '880px', margin: '0 auto' }}>
                  <HandPickedListCard
                    variant="barndominium"
                    sourcePath="/areas/kootenai-county"
                    defaultArea="Open Across North Idaho"
                    headlineOverride="Want Shirin’s Hand-Picked Kootenai County City, Shop-Home or Acreage Shortlist?"
                    subheadOverride="Not sure whether Coeur d’Alene, Hayden, Post Falls, or Rathdrum fits your budget and shop/lot goals best? Tap your setup below and Shirin will email active MLS matches across Kootenai County’s four core submarkets."
                  />
                </div>
              </div>
            </section>
          ),
          faqHeadingLead: 'Kootenai County questions,',
          faqHeadingEm: 'answered clearly.',
          faqIntro: 'County-wide facts on cities, taxes, healthcare, and choosing the right submarket.',
          faqs: FAQS,
          closingEyebrow: 'Shirin — Kootenai County REALTOR®',
          closingHeadingLead: 'Narrowing down',
          closingHeadingEm: 'Kootenai County?',
          closingCopy: 'Tell me what matters most — lake access, commute, schools, or acreage — and we’ll map out the exact pockets worth touring.',
        }}
      />
    </>
  )
}
