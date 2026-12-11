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

const PAGE_URL = `${BASE_URL}/areas/hayden-idaho`
const PAGE_TITLE =
  'Hayden, Idaho Real Estate (2026): Home Prices ($553K Median), New Builds, RV-Shop Tours & Lake Guide'
const PAGE_DESCRIPTION =
  'Explore Hayden, Idaho homes for sale ($553,000 median, 2.1 mo supply): Honeysuckle Glade $579K new builds, on-site 1080p Wyoming Estates RV-shop video tours, Avondale golf & Hayden Lake waterfront.'

export const metadata = heroMetadata('/areas/hayden-idaho', PAGE_TITLE, PAGE_DESCRIPTION, riverfrontCard)

const video11059 = getVideoBySlug('11059-armonia-way-hayden-35ft-rv-shop-tour')!
const video11033 = getVideoBySlug('11033-armonia-way-hayden-rv-garage-tour')!

const FAQS = [
  {
    q: 'What is the housing market like in Hayden Idaho in 2026?',
    a: 'Hayden has been one of Kootenai County’s strongest appreciating submarkets, with a median sale price near $553,000 and tight supply around 2.1 months. Demand stays steady from families and retirees looking for quieter streets and larger lots just north of Coeur d’Alene.',
  },
  {
    q: 'How much do homes cost in Hayden Idaho?',
    a: 'Entry-level single-family homes start in the mid-$400Ks, the core market sits between $500K and $700K, and Hayden Lake waterfront and view properties trade well above $1M — pricing independently of the inland city median.',
  },
  {
    q: 'Is Hayden Idaho a good place to live?',
    a: 'Yes — Hayden offers a quieter, more residential pace than Coeur d’Alene while keeping you 10–15 minutes from downtown CdA and minutes from Hayden Lake, Avondale Golf Club, and English Point trails.',
  },
  {
    q: 'How does Hayden compare to Coeur d’Alene?',
    a: 'Hayden trades Sherman Avenue walkability for larger lots, quieter neighborhoods, and slightly lower median prices (~$553K vs. ~$601K). Many buyers tour both on the same day before deciding which feel they prefer.',
  },
  {
    q: 'How does Hayden Lake waterfront price compared to Lake Coeur d’Alene?',
    a: 'Hayden Lake is its own distinct, private-feeling lake market with limited shoreline inventory and strong multi-generational demand. Waterfront homes frequently start above $1.3M depending on frontage, dock, and water depth.',
  },
  {
    q: 'Where can I find new construction homes in Hayden, Idaho in 2026?',
    a: 'Unlike Post Falls’ huge production tracts, Hayden new construction concentrates in smaller boutique and custom enclaves: Honeysuckle Glade offers timbered-ridge Northwest Craftsman builds starting at $579,000 (with a $10,000 Phase 1 builder incentive), while north Hayden pockets such as Wyoming Estates ($1.44M–$1.46M custom homes with matching detached heated RV shops) and Trail Creek deliver semi-custom and custom builds on quarter-acre to half-acre lots. Contact Shirin before your first site or model visit so your independent representation is registered upfront.',
  },
  {
    q: 'Can you get a heated RV garage, detached shop, or ADU on an in-town Hayden lot?',
    a: 'Yes — select north and west Hayden subdivisions allow detached shops or integrated RV bays on 0.25- to 0.35-acre city-utility lots (for example, our on-site tape-measured 35 ft 0 in and 26 ft 5 in heated RV shops in Wyoming Estates), whereas buyers wanting 1- to 2.5-acre shop parcels or detached guest houses compare north Hayden unincorporated pockets and neighboring Dalton Gardens. Always verify subdivision CC&Rs, clear overhead door height, side-yard gate turning radius, and City of Hayden vs. Kootenai County ADU owner-occupancy rules before writing an offer.',
  },
]

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Real Estate Services — Hayden, Idaho',
  serviceType: 'Real estate representation',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: placeStub('hayden'),
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  about: [{ '@id': BUSINESS_ID }, placeStub('hayden')],
  mainEntity: { '@id': `${PAGE_URL}#service` },
  hasPart: [
    { '@id': `${PAGE_URL}#video-11059-armonia` },
    { '@id': `${PAGE_URL}#video-11033-armonia` },
  ],
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  inLanguage: 'en-US',
}

const haydenVideoNodes = [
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
    url: `${PAGE_URL}#hayden-field-tours`,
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
    url: `${PAGE_URL}#hayden-field-tours`,
    transcript: video11033.transcript,
    isPartOf: { '@id': `${PAGE_URL}#webpage` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
]

const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Areas', item: `${BASE_URL}/areas` },
    { '@type': 'ListItem', position: 3, name: 'Hayden, Idaho', item: PAGE_URL },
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

export default function HaydenAreaPage() {
  const idxUrl = IDX_SEARCH_BY_AREA['hayden-idaho'] || 'https://shirinabplanalp.jacklinrealestate.com'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq, ...haydenVideoNodes]),
          ),
        }}
      />

      <AreaGuideTemplate
        config={{
          eyebrow: 'Hayden, Idaho · Community Field Guide',
          titleLead: 'Hayden',
          titleEm: 'Real Estate.',
          heroLead:
            'Median home: ~$553,000. Larger lots, quieter residential streets, Hayden Lake access, and golf-course neighborhoods — just 10–15 minutes north of downtown Coeur d’Alene.',
          heroImage: '/images/community-atlas/hayden-idaho.webp',
          heroAlt: 'Hayden, Idaho',
          idxUrl,
          idxLabel: 'Search Hayden Homes',
          stats: [
            { value: '$553K', label: 'Median Sale Price', sub: 'Strong YoY growth' },
            { value: '2.1 mo', label: 'Months of Supply', sub: 'Tighter than CdA' },
            { value: '12 min', label: 'To Downtown CdA', sub: 'Easy Hwy 95 access' },
            { value: 'CdA #271', label: 'School District', sub: 'Highly requested' },
          ],
          marketHeadingLead: 'The Hayden market',
          marketHeadingEm: 'right now.',
          marketParagraphs: [
            'Hayden sits immediately north of Coeur d’Alene and has become a top destination for buyers who want quieter streets, larger lots, and proximity to Hayden Lake without paying downtown CdA premiums.',
            'With a median near $553,000 and roughly 2.1 months of supply, Hayden is actually tighter on inventory than Coeur d’Alene (2.6 months). Well-kept single-level homes and golf-course properties around Avondale and Hayden Lake Country Club draw steady competition.',
            'Importantly, Hayden Lake is its own separate waterfront market with distinct pricing, dock rules, and shoreline topography compared to Lake Coeur d’Alene.',
          ],
          marketLinks: [
            { label: 'Verified New Construction Directory', href: '/new-construction-directory' },
            { label: 'Verified North Idaho RV Garage & Shop Directory', href: '/rv-garage-directory' },
            { label: '55+ & Zero-Step Single-Level Directory', href: '/55-plus-single-level-directory' },
            { label: 'Honeysuckle Glade New-Build Buyer’s Guide ($579K)', href: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide' },
            { label: 'Homes with Shops & RV Garages (CdA, Dalton & Hayden)', href: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens' },
            { label: 'Homes with ADUs, Guest Houses & Shop Apartments', href: '/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden' },
            { label: '2026 Hayden Cost Guide', href: '/articles/how-much-do-homes-cost-hayden-idaho' },
            { label: 'Coeur d’Alene Guide', href: '/areas/coeur-dalene-idaho' },
          ],
          advisorRole: 'Hayden & Kootenai REALTOR®',
          advisorQuote: 'Hayden is where buyers land when they love Coeur d’Alene’s lifestyle but want more breathing room at home.',
          advisorFacts: [
            { label: 'Effective Property Tax', value: '~0.452% (Kootenai)' },
            { label: 'Downtown CdA', value: '10–15 min south' },
            { label: 'Spokane Airport (GEG)', value: '42–48 min' },
            { label: 'Lake & Trails', value: 'Hayden Lake · English Point' },
          ],
          hoodHeadingLead: 'Hayden',
          hoodHeadingEm: 'neighborhoods.',
          hoodIntro: 'From established golf communities to quiet lake-adjacent pockets and newer prairie subdivisions.',
          neighborhoods: [
            {
              name: 'Avondale & Golf Corridor',
              tag: 'Established · Tree-Lined',
              img: '/images/golf-4k.webp',
              alt: 'Avondale golf course neighborhood in Hayden',
              desc: 'Mature pines, generous lots, and classic North Idaho character surrounding Avondale Golf Club — minutes from Hayden Lake’s Honeysuckle Beach.',
              href: '/55-plus-single-level-directory',
              linkLabel: 'Compare Hayden Single-Level Homes',
            },
            {
              name: 'Hayden Lake & East Shore',
              tag: 'Waterfront · Views',
              img: '/images/lake-life.jpeg',
              alt: 'Hayden Lake waterfront lifestyle',
              desc: 'Private-feeling shoreline, deep clear water, and wooded hillsides. Prices independently of inland Hayden comps.',
              href: '/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille',
              linkLabel: 'Hayden Lake Dock & Shoreline Guide',
            },
            {
              name: 'Stoddard & North Hayden',
              tag: 'Newer Builds · Space',
              img: '/images/field-guide/lake-house-editorial-4k.webp',
              alt: 'Newer residential homes in North Hayden',
              desc: 'Newer 3–4 bedroom homes, RV bays, and quiet cul-de-sacs with quick access to Highway 95 and Coeur d’Alene schools.',
              href: '/rv-garage-directory',
              linkLabel: 'Browse Hayden RV-Shop Fit Tests',
            },
          ],
          afterNeighborhoodsSlot: (
            <section
              id="hayden-field-tours"
              aria-labelledby="hayden-tours-heading"
              style={{
                padding: '88px 0',
                background: 'var(--alabaster)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div className="ed-section-header" style={{ marginBottom: '36px' }}>
                  <div style={{ maxWidth: '760px' }}>
                    <p className="ed-eyebrow">On-Site Hayden Proof · Tape-Measured 1080p 60fps Tours</p>
                    <h2
                      id="hayden-tours-heading"
                      style={{
                        fontSize: 'clamp(30px, 3.3vw, 44px)',
                        lineHeight: 1.1,
                        marginTop: '12px',
                        color: 'var(--pine)',
                      }}
                    >
                      Real Hayden new construction &amp;{' '}
                      <em>heated RV-shop walkthroughs.</em>
                    </h2>
                    <p style={{ marginTop: '14px', fontSize: '15px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
                      National portals show scraped thumbnails without stepping inside the shop bay. Below are two active Hayden new-construction homes in <strong>Wyoming Estates</strong> where Shirin physically parked a 24’ 2&quot; high-roof Mercedes-Benz Sprinter 170 EXT inside each detached mini-split heated shop and pulled drywall-to-door tape measurements — followed by our deep-dive Hayden new-build, RV-bay, and ADU buyer guides.
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
                    <Link className="ed-btn-outline-pine" href="/rv-garage-directory">
                      Open Full RV Garage Directory <span aria-hidden="true">→</span>
                    </Link>
                    <Link className="ed-link-underlined" href="/videos">
                      All 1080p Video Tours &amp; Transcripts <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
                    gap: '28px',
                  }}
                >
                  {[
                    {
                      video: video11059,
                      kicker: 'Wyoming Estates · Hayden, ID · $1,460,000 · MLS #26-9005',
                      heading: '11059 N. Armonia Way — 35’ 0" × 21’ 0" Heated RV Shop',
                      specs: '3,549 sq ft · 4 bd / 3 ba · 0.27 ac · 12’ high-lift door · 14’ 3" ceiling · 50A NEMA 14-50R',
                      fitBadge: '✓ 24’ 2" Sprinter 170 EXT Parked Indoors (+10’ 10" length spare)',
                      dirAnchor: '/rv-garage-directory#11059-armonia-way-wyoming-estates',
                    },
                    {
                      video: video11033,
                      kicker: 'Wyoming Estates · Hayden, ID · $1,440,000 · MLS #26-11002',
                      heading: '11033 N. Armonia Way — 26’ 5" Detached Heated RV Garage',
                      specs: '3,397 sq ft · 3 bd + office / 3.5 ba · 0.27 ac · 12’ high-lift door · 14’ 3" ceiling · 50A shore power',
                      fitBadge: '✓ 24’ 2" Sprinter 170 EXT Verified Inside (~27" total length buffer)',
                      dirAnchor: '/rv-garage-directory#11033-armonia-way-wyoming-estates',
                    },
                  ].map((item) => (
                    <article
                      key={item.video.slug}
                      style={{
                        border: '1px solid var(--hairline)',
                        background: '#FFFFFF',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <VideoPlayer
                        embedUrl={item.video.embedUrl}
                        thumbnail={item.video.thumbnail}
                        title={item.video.title}
                      />
                      <div style={{ padding: '24px 26px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <p className="ed-card-kicker" style={{ marginBottom: '8px' }}>
                          {item.kicker}
                        </p>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '23px', lineHeight: 1.2, color: 'var(--pine)' }}>
                          {item.heading}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '13.5px', lineHeight: 1.6, color: 'var(--ink-muted)' }}>
                          {item.specs}
                        </p>
                        <p
                          style={{
                            marginTop: '12px',
                            display: 'inline-block',
                            alignSelf: 'flex-start',
                            padding: '5px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            background: 'rgba(20, 35, 27, 0.07)',
                            color: 'var(--pine)',
                          }}
                        >
                          {item.fitBadge}
                        </p>
                        <div
                          style={{
                            marginTop: '16px',
                            paddingTop: '14px',
                            borderTop: '1px solid var(--hairline)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '18px',
                            fontSize: '13px',
                          }}
                        >
                          <Link className="ed-link-underlined" href={item.dirAnchor}>
                            Full Tape-Measure Specs <span aria-hidden="true">→</span>
                          </Link>
                          {item.video.listingHref && (
                            <a
                              className="ed-link-underlined"
                              href={item.video.listingHref}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.video.listingLabel || 'View on MLS'} <span aria-hidden="true">↗</span>
                            </a>
                          )}
                          <Link className="ed-link-underlined" href={`/videos#${item.video.slug}`}>
                            Scene Transcript <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                        {item.video.courtesyNote && (
                          <p style={{ marginTop: '12px', fontSize: '11.5px', lineHeight: 1.5, color: 'var(--ink-muted)' }}>
                            {item.video.courtesyNote}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: '28px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                    gap: '20px',
                  }}
                >
                  <article style={{ padding: '22px 24px', border: '1px solid var(--hairline)', background: 'var(--alabaster-warm)' }}>
                    <p className="ed-card-kicker" style={{ marginBottom: '8px' }}>Sub-$600K Hayden New Construction</p>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '21px', lineHeight: 1.22, color: 'var(--pine)' }}>
                      Honeysuckle Glade ($579,000)
                    </h3>
                    <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: 1.65, color: 'var(--ink-muted)' }}>
                      Timbered-ridge Northwest Craftsman infill near Hayden Lake &amp; Honeysuckle Beach, including Phase 1 $10,000 builder incentive details and Visit #1 registration rules.
                    </p>
                    <div style={{ marginTop: '14px' }}>
                      <Link className="ed-link-underlined" href="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide">
                        Read Honeysuckle Glade Buyer Guide <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>

                  <article style={{ padding: '22px 24px', border: '1px solid var(--hairline)', background: 'var(--alabaster-warm)' }}>
                    <p className="ed-card-kicker" style={{ marginBottom: '8px' }}>Hayden vs. Dalton Gardens Shops</p>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '21px', lineHeight: 1.22, color: 'var(--pine)' }}>
                      RV-Shop &amp; Side-Yard Gate Fit Guide
                    </h3>
                    <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: 1.65, color: 'var(--ink-muted)' }}>
                      Compare 0.27-acre in-town Hayden shop subdivisions against Dalton Gardens 1–2.5 acre shop parcels, 12-ft vs. 14-ft doors, and driveway turning-radius traps.
                    </p>
                    <div style={{ marginTop: '14px' }}>
                      <Link className="ed-link-underlined" href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens">
                        Read CdA, Hayden &amp; Dalton Shop Guide <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>

                  <article style={{ padding: '22px 24px', border: '1px solid var(--hairline)', background: 'var(--alabaster-warm)' }}>
                    <p className="ed-card-kicker" style={{ marginBottom: '8px' }}>Multi-Gen &amp; Shop Apartments</p>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '21px', lineHeight: 1.22, color: 'var(--pine)' }}>
                      Hayden &amp; Kootenai ADU Rules
                    </h3>
                    <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: 1.65, color: 'var(--ink-muted)' }}>
                      City of Hayden vs. unincorporated Kootenai County guest-house square-footage caps, owner-occupancy covenants, and septic sizing for multi-generational buyers.
                    </p>
                    <div style={{ marginTop: '14px' }}>
                      <Link className="ed-link-underlined" href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden">
                        Read Hayden &amp; Kootenai ADU Guide <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                </div>
              </div>
            </section>
          ),
          spotlightEyebrow: 'The Hayden Advantage',
          spotlightHeadingLead: 'Why buyers zero in on',
          spotlightHeadingEm: 'Hayden.',
          spotlightIntro: 'Three local realities that separate Hayden from neighboring Kootenai County cities.',
          spotlightCards: [
            {
              num: '01',
              title: 'Space Without Isolation',
              desc: 'Larger lots and quieter residential streets while staying 10–15 minutes from downtown Coeur d’Alene restaurants, Kootenai Health, and major retail.',
            },
            {
              num: '02',
              title: 'Hayden Lake & Golf',
              desc: 'Home to Honeysuckle Beach, English Point Recreation Area, Avondale Golf Club, and Hayden Lake Country Club — all within minutes of each other.',
            },
            {
              num: '03',
              title: 'Tight, Resilient Supply',
              desc: 'With 2.1 months of inventory and strong local school demand, well-maintained Hayden homes hold value remarkably well across market cycles.',
            },
          ],
          budgetHeadingLead: 'Hayden homes',
          budgetHeadingEm: 'by price band.',
          costGuideHref: '/articles/how-much-do-homes-cost-hayden-idaho',
          costGuideLabel: 'Read Full Hayden Cost Guide',
          budgetBands: [
            {
              key: 'entry',
              range: '$450K – $525K',
              label: 'Entry Level',
              title: 'Established 3-bedroom homes in central Hayden.',
              desc: 'Clean single-family homes on practical lots. Thin inventory band that rewards buyers who are ready to tour quickly.',
              pockets: 'Central Hayden, Hayden Meadows',
              pace: 'Fast-moving',
              note: 'Watch closely for updated roofs and HVAC systems on older builds.',
            },
            {
              key: 'core',
              range: '$525K – $700K',
              label: 'Market Center',
              title: 'Updated family homes & golf-proximate streets.',
              desc: 'The heart of Hayden — newer 3–4 bedroom floor plans, 3-car garages, mature trees, and access to CdA School District #271.',
              pockets: 'Avondale, Broadmoore, Stoddard Ranch',
              pace: 'Steady — 2.1 months supply',
              note: 'Single-level ranchers in this band draw both families and retirees.',
            },
            {
              key: 'upper',
              range: '$700K – $1.1M',
              label: 'Custom & Acreage',
              title: 'Shop properties, custom builds & lake views.',
              desc: 'Half-acre to multi-acre parcels, custom finishes, detached shops, and elevated Hayden Lake sightlines.',
              pockets: 'Hayden Lake hillside, Rimrock, North Hayden acreage',
              pace: 'Selective',
              note: 'Check well logs and septic capacity on larger rural-edge parcels.',
            },
            {
              key: 'lake',
              range: '$1.1M+',
              label: 'Hayden Lake Waterfront',
              title: 'Private shoreline & premier lakefront estates.',
              desc: 'Direct Hayden Lake frontage with private docks and deep-water access.',
              pockets: 'Hayden Lake perimeter, Mokins Bay, Sportsman Park edge',
              pace: 'Rare turnover',
              note: 'Sun exposure and winter road grade vary sharply around the lake.',
            },
          ],
          afterBudgetSlot: (
            <section
              aria-label="Request a custom Hayden and Hayden Lake home list"
              style={{
                padding: '64px 0 72px',
                background: 'var(--alabaster-warm)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div style={{ maxWidth: '880px', margin: '0 auto' }}>
                  <HandPickedListCard
                    variant="relocation-custom"
                    sourcePath="/areas/hayden-idaho"
                    defaultArea="Hayden, Dalton Gardens & CdA"
                    eyebrowOverride="Custom Hayden & Hayden Lake MLS Pull"
                    headlineOverride="Want Shirin’s hand-picked Hayden list — including RV shops, golf streets & new builds?"
                    subheadOverride="Tell me your budget band and must-haves (single-level, Avondale golf corridor, Honeysuckle Glade $579K new construction, heated detached shop, or Hayden Lake frontage) and I’ll pull the exact Hayden & Dalton Gardens matches."
                  />
                </div>
              </div>
            </section>
          ),
          faqHeadingLead: 'Hayden questions,',
          faqHeadingEm: 'answered honestly.',
          faqIntro: 'Straight answers on pricing, Hayden Lake waterfront, and how Hayden compares to Coeur d’Alene.',
          faqs: FAQS,
          closingEyebrow: 'Shirin — Hayden REALTOR®',
          closingHeadingLead: 'Exploring',
          closingHeadingEm: 'Hayden?',
          closingCopy: 'Tell me what kind of lot, home, or lake access you’re hoping for — I’ll give you an honest read on what’s available right now.',
        }}
      />
    </>
  )
}
