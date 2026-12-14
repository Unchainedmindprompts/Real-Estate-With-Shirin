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

const PAGE_URL = `${BASE_URL}/areas/rathdrum-idaho`
const PAGE_TITLE =
  'Rathdrum, Idaho Real Estate (2026): Home Prices ($520K Median), 44-Ft RV Super-Bay Tour, Acreage & Barndos'
const PAGE_DESCRIPTION =
  'Explore Rathdrum, Idaho homes for sale (~$520,000 median): watch our on-site 1080p Atlas @ Trossicks 44 ft 2 in pull-through RV Super-Bay tour ($756,500), compare prairie acreage, barndominiums, Twin Lakes & Lakeland #272 neighborhoods.'

export const metadata = heroMetadata(
  '/areas/rathdrum-idaho',
  PAGE_TITLE,
  PAGE_DESCRIPTION,
  riverfrontCard,
)

const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!

const FAQS = [
  {
    q: 'What is the housing market like in Rathdrum Idaho in 2026?',
    a: 'Rathdrum has seen strong steady demand from buyers wanting newer construction, open prairie mountain views, RV-garage floor plans, and more land for their dollar, with a median sale price near $520,000.',
  },
  {
    q: 'What are the best neighborhoods in Rathdrum Idaho?',
    a: 'Popular pockets include newer RV-bay enclaves like Atlas @ Trossicks ($756.5K single-level pull-through RV Super-Bay builds), Thayer Farms, and Radiant Lake, established streets near Lakeland #272 schools, and 1- to 10-acre shop or lake-adjacent parcels stretching toward Twin Lakes.',
  },
  {
    q: 'How much do homes cost in Rathdrum Idaho?',
    a: 'New construction and resale entry homes start in the mid-$400Ks, core 3–4 bedroom homes run $500K–$675K, purpose-built RV Super-Bay ranchers sit in the mid-$700Ks, and 5-acre prairie shop homes, barndominiums, or Twin Lakes properties trade from $750K up to $1.3M+.',
  },
  {
    q: 'Can you buy new construction with a 40+ foot RV garage or build a barndominium near Rathdrum?',
    a: 'Yes — Rathdrum is one of North Idaho’s top corridors for both. Inside city limits, subdivisions like Atlas @ Trossicks deliver tape-measured 44 ft 2 in pull-through RV Super-Bays with 13 ft 11 in clear overhead doors on city utilities. Outside city limits on unincorporated Rathdrum Prairie parcels, buyers can purchase or build residentially permitted shop-homes (“shouses” / barndominiums) and detached 40×60 shops subject to Kootenai County building code and Panhandle Health District aquifer septic rules.',
  },
  {
    q: 'What should I check when buying acreage on the Rathdrum Prairie?',
    a: 'Always verify well depth and flow rate, Panhandle Health District septic permit and reserve drainfield placement over the Rathdrum Prairie Aquifer, winter snow-plowing responsibility on private roads, and recorded CCRs regarding detached shops.',
  },
]

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Real Estate Services — Rathdrum, Idaho',
  serviceType: 'Real estate representation',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: placeStub('rathdrum'),
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  about: [{ '@id': BUSINESS_ID }, placeStub('rathdrum')],
  mainEntity: { '@id': `${PAGE_URL}#service` },
  hasPart: [{ '@id': `${PAGE_URL}#video-11530-woolridge` }],
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  inLanguage: 'en-US',
}

const jsonLdRathdrumVideo = {
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#video-11530-woolridge`,
  name: video11530.title,
  description: video11530.description,
  thumbnailUrl: `${BASE_URL}${video11530.thumbnail}`,
  uploadDate: video11530.publishedAt,
  duration: video11530.duration,
  contentUrl: video11530.contentUrl,
  embedUrl: video11530.embedUrl,
  url: `${PAGE_URL}#rathdrum-field-tour`,
  transcript: video11530.transcript,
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
    { '@type': 'ListItem', position: 3, name: 'Rathdrum, Idaho', item: PAGE_URL },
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

export default function RathdrumAreaPage() {
  const idxUrl =
    IDX_SEARCH_BY_AREA['rathdrum-idaho'] || 'https://shirinabplanalp.jacklinrealestate.com'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([
              jsonLdWebPage,
              jsonLdService,
              jsonLdRathdrumVideo,
              jsonLdBreadcrumb,
              jsonLdFaq,
            ]),
          ),
        }}
      />

      <AreaGuideTemplate
        config={{
          eyebrow: 'Rathdrum, Idaho (83858) · 2026 Prairie, RV-Bay & Acreage Guide',
          titleLead: 'Rathdrum, Idaho',
          titleEm: 'Real Estate.',
          heroLead:
            'Median home: ~$520,000. Open Rathdrum Prairie mountain views, 44-foot pull-through RV Super-Bay new construction, shop & barndominium acreage, and Twin Lakes proximity.',
          heroImage: '/images/community-atlas/rathdrum-idaho.webp',
          heroAlt: 'Rathdrum, Idaho prairie views and forested mountain backdrop',
          idxUrl,
          idxLabel: 'Browse All Rathdrum MLS Listings',
          stats: [
            { value: '$520K', label: 'Median Sale Price', sub: 'Strong prairie value' },
            { value: 'Lakeland', label: 'School District #272', sub: 'Community-focused' },
            { value: '32 min', label: 'Spokane Commute', sub: 'Hwy 53 & I-90' },
            { value: '~45 in', label: 'Annual Snowfall', sub: 'Prairie microclimate' },
          ],
          marketHeadingLead: 'The Rathdrum market',
          marketHeadingEm: 'in 2026.',
          marketParagraphs: [
            'Rathdrum sits at the base of Rathdrum Mountain on the northern edge of the Rathdrum Prairie — offering small-town quiet, big mountain sightlines, and some of Kootenai County’s best RV-garage new construction and 1- to 5-acre shop value.',
            'With a median near $520,000 (virtually tied with Post Falls), buyers choose Rathdrum when they want true pull-through RV Super-Bays, shop-friendly prairie parcels, barndominium/shouse flexibility, or quick access to Twin Lakes and Spirit Lake.',
            'Whether you are touring a brand-new single-level rancher at Atlas @ Trossicks or evaluating 5 acres over the Spokane Valley–Rathdrum Prairie Aquifer, checking door clearances, well logs, and septic reserve drainfields upfront prevents expensive surprises.',
          ],
          marketLinks: [
            {
              label: 'Rathdrum New Construction & RV-Bay Builders Guide',
              href: '/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide',
            },
            {
              label: 'Verified RV Garage & Shop Directory',
              href: '/rv-garage-directory',
            },
            {
              label: 'North Idaho New Construction Directory',
              href: '/new-construction-directory',
            },
            {
              label: '55+ & Single-Level Rancher Directory',
              href: '/55-plus-single-level-directory',
            },
            {
              label: 'Barndominiums & Shop-Homes (“Shouses”) Guide',
              href: '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint',
            },
            {
              label: 'Homes with Shops & RV Garages (Post Falls & Rathdrum)',
              href: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
            },
            {
              label: 'Post Falls vs. Rathdrum Comparison',
              href: '/articles/post-falls-vs-rathdrum-which-is-right-for-you',
            },
            {
              label: '2026 Rathdrum Cost Guide',
              href: '/articles/how-much-do-homes-cost-rathdrum-idaho',
            },
          ],
          advisorRole: 'Rathdrum & Kootenai REALTOR®, SRES®',
          advisorQuote:
            'Rathdrum is where buyers find the garage depth, prairie sky, and shop acreage that tighter in-town lots simply cannot fit.',
          advisorFacts: [
            { label: 'Effective Property Tax', value: '~0.452% (Kootenai)' },
            { label: 'Spokane Drive', value: '30–35 min via Hwy 53' },
            { label: 'Coeur d’Alene Drive', value: '18–22 min south' },
            { label: 'School District', value: 'Lakeland #272' },
          ],
          hoodHeadingLead: 'Rathdrum corridors',
          hoodHeadingEm: 'buyers compare.',
          hoodIntro:
            'From tape-measured RV Super-Bay subdivisions on city sewer to 5-acre prairie shop homes and Twin Lakes retreats, here is how Rathdrum breaks down.',
          neighborhoods: [
            {
              name: 'Atlas @ Trossicks, Thayer Farms & Radiant Lake',
              tag: '01 · New Construction & RV Super-Bays ($455K–$780K)',
              img: '/images/field-guide/townhome-walk.webp',
              alt: 'Newer Rathdrum residential street',
              desc: 'Modern single-level and two-story builds near Lakeland schools — highlighted by Atlas @ Trossicks’ 44 ft 2 in pull-through RV Super-Bay ranchers with 13 ft 11 in doors.',
              href: '/new-construction-directory#atlas-trossicks-11530-woolridge-olympia-a',
              linkLabel: 'Inspect Atlas @ Trossicks Specs',
            },
            {
              name: 'Rathdrum Prairie Acreage & Shop Corridors',
              tag: '02 · 1–10 Acre Shops & Barndos ($675K–$1.25M+)',
              img: '/images/golf-4k.webp',
              alt: 'Open Rathdrum Prairie acreage',
              desc: 'Flat, sun-drenched parcels outside city HOA clocks where buyers build or buy detached 40×60 heated shops and residentially underwritten barndominiums.',
              href: '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint',
              linkLabel: 'Read North Idaho Barndominium Guide',
            },
            {
              name: 'Twin Lakes & Rathdrum Mountain Foothills',
              tag: '03 · Lake, Golf & Timbered Views ($575K–$1.4M+)',
              img: '/images/lake-life.jpeg',
              alt: 'Lake living north of Rathdrum near Twin Lakes',
              desc: 'Wooded benches, Twin Lakes Village golf and beach access, and private shoreline cabins 10 minutes north of downtown Rathdrum on Hwy 41.',
              href: '/articles/buying-property-prairie-wells-septic-roads',
              linkLabel: 'Read Wells, Septic & Private Roads Guide',
            },
          ],
          afterNeighborhoodsSlot: (
            <section
              id="rathdrum-field-tour"
              aria-labelledby="rathdrum-tour-heading"
              style={{
                padding: '76px 0 84px',
                background: 'var(--alabaster)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div className="ed-section-header" style={{ marginBottom: '32px' }}>
                  <div>
                    <p className="ed-eyebrow">On-Site Tape-Measured Rathdrum Video Tour</p>
                    <h2 id="rathdrum-tour-heading">
                      Inside Rathdrum’s 44’ 2&quot; <em>pull-through RV Super-Bay.</em>
                    </h2>
                  </div>
                  <p
                    style={{
                      maxWidth: '480px',
                      fontSize: '15px',
                      lineHeight: 1.7,
                      color: 'var(--ink-muted)',
                    }}
                  >
                    Watch our 54-second 1080p 60fps walkthrough of 11530 N. Woolridge Way at Atlas
                    @ Trossicks — verifying 13 ft 11 in door height, rear pull-through roll-up door,
                    and Crew-Cab pickup clearance.
                  </p>
                </div>

                <article
                  style={{
                    border: '1px solid var(--hairline)',
                    background: '#FFFFFF',
                    padding: '24px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                    gap: '28px',
                    alignItems: 'center',
                  }}
                >
                  <VideoPlayer
                    embedUrl={video11530.embedUrl}
                    thumbnail={video11530.thumbnail}
                    title={video11530.title}
                  />
                  <div>
                    <p className="ed-card-kicker" style={{ marginBottom: '8px' }}>
                      Atlas @ Trossicks · Single-Level “Olympia A” · MLS #26-5259
                    </p>
                    <h3
                      style={{
                        fontFamily: 'var(--serif)',
                        fontSize: '28px',
                        lineHeight: 1.18,
                        color: 'var(--pine)',
                      }}
                    >
                      11530 N. Woolridge Way — $756,500
                    </h3>
                    <p
                      style={{
                        marginTop: '12px',
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        color: 'var(--ink-muted)',
                      }}
                    >
                      2,100 sq ft single-level 3 bed / 2 bath rancher on 0.23 acres with a
                      partition-free 34 ft 11 in open-span garage combining a 44 ft 2 in × 14 ft
                      11 in pull-through RV Super-Bay (13 ft 11 in front overhead door + rear
                      roll-up door, 16 ft 2 in ceiling) alongside a 22 ft 7 in deep 2-car Crew-Cab
                      bay.
                    </p>
                    <div
                      style={{
                        marginTop: '18px',
                        paddingTop: '14px',
                        borderTop: '1px solid var(--hairline)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '18px',
                        fontSize: '13px',
                      }}
                    >
                      <Link
                        className="ed-link-underlined"
                        href="/rv-garage-directory#11530-woolridge-way-atlas-trossicks"
                      >
                        Full Tape-Measure Fit Ledger <span aria-hidden="true">→</span>
                      </Link>
                      {video11530.listingHref && (
                        <a
                          className="ed-link-underlined"
                          href={video11530.listingHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {video11530.listingLabel} <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <Link
                        className="ed-link-underlined"
                        href={`/videos#${video11530.slug}`}
                      >
                        Scene Transcript <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    {video11530.courtesyNote && (
                      <p
                        style={{
                          marginTop: '12px',
                          fontSize: '11.5px',
                          lineHeight: 1.5,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {video11530.courtesyNote}
                      </p>
                    )}
                  </div>
                </article>
              </div>
            </section>
          ),
          spotlightEyebrow: 'The Rathdrum Advantage',
          spotlightHeadingLead: 'Three reasons buyers choose',
          spotlightHeadingEm: 'Rathdrum.',
          spotlightIntro:
            'How Rathdrum separates itself from Post Falls and Coeur d’Alene for practical North Idaho buyers.',
          spotlightCards: [
            {
              num: '01',
              title: 'True RV Super-Bays & Shop Lots',
              desc: 'From 44-foot pull-through subdivision RV bays to unrestricted 2-to-5-acre prairie shop parcels, Rathdrum leads Kootenai County in garage and toy-storage utility per dollar.',
            },
            {
              num: '02',
              title: 'Open Prairie & Mountain Views',
              desc: 'Unobstructed Rathdrum Mountain sightlines and quieter small-town traffic while staying 12 minutes from Post Falls I-90 ramps and 20 minutes from CdA.',
            },
            {
              num: '03',
              title: 'Twin Lakes & Northern Trailheads',
              desc: 'Minutes from Twin Lakes boat launches, golf, and public timberlands without the heavier winter snow depths of Bonner County.',
            },
          ],
          budgetHeadingLead: 'Rathdrum homes',
          budgetHeadingEm: 'by price band.',
          costGuideHref: '/articles/how-much-do-homes-cost-rathdrum-idaho',
          costGuideLabel: 'Read Full Rathdrum Cost Guide',
          budgetBands: [
            {
              key: 'entry',
              range: '$430K – $500K',
              label: 'Entry Single-Family',
              title: 'Clean 3-bedroom starters & newer prairie floor plans.',
              desc: 'Established in-town homes near Lakeland schools and entry single-family builds.',
              pockets: 'In-town Rathdrum, Thayer Farms entry plans',
              pace: 'Steady absorption',
              note: 'Compare builder rate incentives against fenced/landscaped resales.',
            },
            {
              key: 'core',
              range: '$500K – $675K',
              label: 'Market Center',
              title: 'Modern 3–4 bedroom homes with 3-car garages.',
              desc: 'Newer subdivisions with wider lots, mountain views, and room for side-yard boat or trailer pads.',
              pockets: 'Radiant Lake, Thayer Farms, Timber Landings',
              pace: 'Balanced',
              note: 'Verify CCR fence and side-yard RV parking rules per phase.',
            },
            {
              key: 'rvshop',
              range: '$675K – $950K',
              label: 'RV Super-Bays & 1–5 Acres',
              title: '44-ft RV Super-Bay ranchers, shop homes & barndos.',
              desc: 'Purpose-built RV-bay new construction like Atlas @ Trossicks ($756.5K) alongside 1- to 5-acre prairie homes with detached heated workshops.',
              pockets: 'Atlas @ Trossicks, Rathdrum Prairie, Twin Lakes foothills',
              pace: 'High niche demand',
              note: 'Confirm overhead door clear height (12 ft vs. 14 ft) and septic reserve zones.',
            },
            {
              key: 'estate',
              range: '$950K+',
              label: 'Twin Lakes & Custom Estates',
              title: 'Waterfront cabins, 5–10+ acre shop compounds & view estates.',
              desc: 'Twin Lakes shoreline properties and custom timbered or prairie shop residences.',
              pockets: 'Twin Lakes shoreline, Rathdrum Mountain benches',
              pace: 'Selective',
              note: 'Verify well GPM logs, dock permits, and private winter road agreements.',
            },
          ],
          afterBudgetSlot: (
            <section
              aria-label="Request a custom Rathdrum RV-shop, new construction, and acreage list"
              style={{
                padding: '64px 0 72px',
                background: 'var(--alabaster-warm)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div style={{ maxWidth: '880px', margin: '0 auto' }}>
                  <HandPickedListCard
                    variant="rv-shop"
                    sourcePath="/areas/rathdrum-idaho"
                    defaultArea="Post Falls & Rathdrum"
                    eyebrowOverride="PERSONAL HOME SEARCH · RATHDRUM & PRAIRIE"
                    headlineOverride="Looking in Rathdrum? Let Me Pull RV-Bay Homes, Shop Acreage, or New Builds for You."
                    subheadOverride="Tap what needs to fit below (14-ft RV door, heated shop, 1–5+ non-HOA acres, or single-level new construction) and I’ll personally email active Rathdrum and Prairie matches."
                  />
                </div>
              </div>
            </section>
          ),
          faqHeadingLead: 'Rathdrum questions,',
          faqHeadingEm: 'answered honestly.',
          faqIntro:
            'Straight answers on Rathdrum prices, RV-garage new construction, barndominiums, and prairie acreage due diligence.',
          faqs: FAQS,
          closingEyebrow: 'Shirin Abplanalp — Rathdrum REALTOR®, SRES®',
          closingHeadingLead: 'Exploring',
          closingHeadingEm: 'Rathdrum?',
          closingCopy:
            'Tell me your rig size, acreage goal, or budget — I’ll send you the exact Rathdrum neighborhoods and prairie listings that fit.',
        }}
      />
    </>
  )
}
