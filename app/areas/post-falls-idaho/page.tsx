import Link from 'next/link'
import { heroMetadata, postFallsPrairieCard } from '@/lib/hero-share'
import {
  BASE_URL,
  AGENT_ID,
  BUSINESS_ID,
  WEBSITE_ID,
  placeStub,
  jsonLdGraph,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { IDX_SEARCH_BY_AREA } from '@/lib/idx-search'
import AreaGuideTemplate from '@/components/editorial/AreaGuideTemplate'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'

const PAGE_URL = `${BASE_URL}/areas/post-falls-idaho`
const PAGE_TITLE =
  'Post Falls, Idaho Real Estate (2026): Home Prices ($521K Median), 10 New-Build Subdivisions & Shop Corridors'
const PAGE_DESCRIPTION =
  'Explore Post Falls, Idaho homes for sale (~$521,000 median, 1.4 mo supply, 25-min I-90 Spokane commute): compare all 10 2026 new-build communities ($375.6K twins to RV-bay homes), Trutina 55+, riverfront & shop corridors with REALTOR® Shirin Abplanalp.'

export const metadata = heroMetadata(
  '/areas/post-falls-idaho',
  PAGE_TITLE,
  PAGE_DESCRIPTION,
  postFallsPrairieCard,
)

const CORRIDOR_MATRIX = [
  {
    corridor: 'Crown Reserve, Foxtail & West Prairie',
    priceBand: '$399K – $625K',
    utilities: 'City water & sewer',
    hoaAndRvRules: 'HOA · Select Monogram RV-bay plans; fence/parking clocks apply',
    commute: '20–24 min to Spokane via State Line / Pleasant View I-90',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Crown Reserve 3-Builder Guide',
  },
  {
    corridor: 'Montrose, North Place & Trutina 55+',
    priceBand: '$375.6K – $725K',
    utilities: 'City water & sewer',
    hoaAndRvRules: 'HOA · Trutina 55+ includes snow/lawn + River Club; zero detached shops',
    commute: '24–28 min to Spokane · 10 min to CdA & Kootenai Health',
    guideHref: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
    guideLabel: 'Greenstone & Trutina 55+ Guide',
  },
  {
    corridor: 'Millsap Landing & RV-Bay Subdivisions',
    priceBand: '$560K – $875K',
    utilities: 'City water & sewer',
    hoaAndRvRules: 'HOA · Purpose-built 3-car & attached 12–14 ft RV garage floor plans',
    commute: '25–29 min to Spokane · 8 min to Riverstone CdA',
    guideHref: '/rv-garage-directory',
    guideLabel: 'Verified RV Garage Directory',
  },
  {
    corridor: 'Prairie View, Fieldstone & Tullamore',
    priceBand: '$465K – $660K',
    utilities: 'City water & sewer',
    hoaAndRvRules: 'Established HOA · Finished yards/fences save $15K–$35K vs. bare new builds',
    commute: '23–27 min to Spokane · 5 min to Post Falls #273 schools',
    guideHref: '/articles/how-much-do-homes-cost-post-falls-idaho',
    guideLabel: 'Post Falls Cost Breakdown',
  },
  {
    corridor: 'Unincorporated North Prairie Edge',
    priceBand: '$700K – $1.35M+',
    utilities: 'Private well & Panhandle Health septic',
    hoaAndRvRules: 'Non-HOA or light CCRs · Detached 30×40+ heated RV shops & barndo lots',
    commute: '27–33 min to Spokane via Hwy 41 / Pleasant View',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Post Falls & Rathdrum Shop Guide',
  },
  {
    corridor: 'Spokane Riverfront & Centennial Trail',
    priceBand: '$850K – $2.2M+',
    utilities: 'City utilities (select river-edge septic)',
    hoaAndRvRules: 'Varies by enclave · Verify IDWR dock permits & shoreline setbacks',
    commute: '22–26 min to Spokane · Direct boat navigation to Lake CdA',
    guideHref:
      '/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille',
    guideLabel: 'Waterfront & Dock Permit Guide',
  },
] as const

const FAQS = [
  {
    q: 'Where should I start when looking at Post Falls homes for sale?',
    a: 'Start by separating your budget, commute direction, and whether you want newer construction or an established neighborhood near the Spokane River. Post Falls stretches from the Washington state line east toward Coeur d’Alene, and each pocket differs sharply on HOA rules, yard inclusions, and shop/RV clearance.',
  },
  {
    q: 'Is Post Falls a practical place to live if I work in Spokane?',
    a: 'Yes — Post Falls is the closest Idaho city to Spokane on I-90, roughly 22–28 minutes to downtown Spokane off-peak and 30–35 minutes to Spokane International Airport (GEG). Many cross-border commuters choose Post Falls specifically for that drive.',
  },
  {
    q: 'Is Post Falls always cheaper than Coeur d’Alene?',
    a: 'At the median, Post Falls runs roughly $80,000 below Coeur d’Alene (~$521K vs. ~$601K) and delivers more square footage per dollar and newer builds. However, riverfront and custom acreage pockets in Post Falls can easily exceed standard CdA prices.',
  },
  {
    q: 'How does 2026 new construction work in Post Falls — and why register before visiting a model home?',
    a: 'Post Falls has 10 active new-construction communities across builders including Hayden Homes, Lennar, Greenstone (Montrose, North Place, Trutina 55+), Monogram, Architerra, Viking, and Millworx, spanning $375,556 twin homes up to $850K+ RV-bay ranchers. Because model-home sales reps represent the builder under contract, registering Shirin before your first visit or online builder sign-up protects your independent buyer representation at zero extra cost while preserving builder rate-buydown and closing-cost incentives.',
  },
  {
    q: 'Can you buy a home with an RV garage or detached shop in Post Falls?',
    a: 'Yes — Post Falls offers two distinct RV-garage paths: city-sewer subdivisions like Millsap Landing and select Monogram lots at Crown Reserve build integrated 12-ft to 14-ft attached RV bays on 0.18–0.28-acre lots, while unincorporated prairie parcels north of Prairie Avenue allow detached 30×40 to 40×60 heated shops on 0.5–5+ acres (subject to Panhandle Health District aquifer septic reserve footprints).',
  },
  {
    q: 'What is winter snowfall like in Post Falls?',
    a: 'Post Falls sits in one of North Idaho’s lighter snow zones, averaging roughly 40 inches per year — noticeably less than Sandpoint or higher-elevation pockets. Most residential streets are flat and straightforward to navigate in winter.',
  },
  {
    q: 'How competitive is the Post Falls housing market?',
    a: 'Post Falls runs tighter on inventory than Coeur d’Alene at roughly 1.4 months of supply. Well-priced move-in-ready homes under $550K move quickly, so having financing lined up before touring matters.',
  },
]

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Real Estate Services — Post Falls, Idaho',
  serviceType: 'Real estate representation',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: placeStub('postFalls'),
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  about: [{ '@id': BUSINESS_ID }, placeStub('postFalls')],
  mainEntity: { '@id': `${PAGE_URL}#service` },
  hasPart: { '@id': `${PAGE_URL}/new-construction#webpage` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${BASE_URL}${postFallsPrairieCard.path}`,
    width: 1200,
    height: 630,
    caption: postFallsPrairieCard.alt,
  },
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  inLanguage: 'en-US',
}

const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Areas', item: `${BASE_URL}/areas` },
    { '@type': 'ListItem', position: 3, name: 'Post Falls, Idaho', item: PAGE_URL },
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

export default function PostFallsAreaPage() {
  const idxUrl =
    IDX_SEARCH_BY_AREA['post-falls-idaho'] || 'https://shirinabplanalp.jacklinrealestate.com'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq]),
          ),
        }}
      />

      <AreaGuideTemplate
        config={{
          eyebrow: 'Post Falls, Idaho (83854) · 2026 Real Estate & Corridor Ledger',
          titleLead: 'Post Falls, Idaho',
          titleEm: 'Real Estate.',
          heroLead:
            'Median home: ~$521,000 (1.4 mo supply). 10 active new-construction communities, Spokane River & Centennial Trail living, ~40 inches of snow, and a 25-minute I-90 Spokane commute — roughly $80K below Coeur d’Alene.',
          heroImage: '/images/community-atlas/post-falls-idaho.webp',
          heroAlt:
            'Post Falls, Idaho residential boulevard with autumn maples, Prairie windmill entrance, and forested mountains',
          heroObjectPosition: 'center 62%',
          idxUrl,
          idxLabel: 'Browse All Post Falls MLS Listings',
          stats: [
            { value: '$521K', label: 'Median Sale Price', sub: '~$80K below CdA' },
            { value: '1.4 mo', label: 'Months of Supply', sub: 'Tightest in county' },
            { value: '25 min', label: 'Spokane Commute', sub: 'Direct I-90 access' },
            { value: '~40 in', label: 'Annual Snowfall', sub: 'Lightest snow zone' },
          ],
          marketHeadingLead: 'The Post Falls real estate market',
          marketHeadingEm: 'in 2026.',
          marketParagraphs: [
            'Post Falls is Kootenai County’s fastest-moving value and new-construction market, with a median sale price near $521,000 and roughly 1.4 months of supply. For buyers relocating from Washington, California, Oregon, or Arizona — as well as cross-border Spokane commuters — Post Falls consistently delivers newer floor plans, wider garages, and flatter winter driving per dollar than neighboring Coeur d’Alene.',
            'Because resale inventory under $550,000 moves briskly, smart Post Falls buyers compare turnkey resales (where $15,000–$35,000+ in rear sod, sprinklers, vinyl fencing, blinds, and A/C are already paid for) directly against active spec homes offering builder mortgage-rate buydowns and closing credits.',
            'Positioned five miles east of the Washington state line and 10 minutes west of downtown Coeur d’Alene and Kootenai Health, Post Falls gives you Spokane River launches and Lake Coeur d’Alene weekend access without downtown CdA pricing.',
          ],
          marketLinks: [
            { label: 'Work With a Post Falls, Idaho REALTOR®', href: '/post-falls-realtor' },
            {
              label: 'Best Neighborhoods in Post Falls (2026 Guide)',
              href: '/articles/best-neighborhoods-post-falls-idaho-buyer-guide',
            },
            {
              label: 'North Idaho Verified New Construction Directory',
              href: '/new-construction-directory',
            },
            {
              label: 'All 10 Post Falls Subdivisions & Builders',
              href: '/areas/post-falls-idaho/new-construction',
            },
            {
              label: 'Hayden Homes at Crown Reserve: All 9 Plans ($414,990+)',
              href: '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
            },
            {
              label: 'Verified RV Garage & Shop Directory',
              href: '/rv-garage-directory',
            },
            {
              label: '55+ & Single-Level Homes Directory (Trutina)',
              href: '/55-plus-single-level-directory',
            },
            {
              label: 'Post Falls vs. Rathdrum Comparison',
              href: '/articles/post-falls-vs-rathdrum-which-is-right-for-you',
            },
            {
              label: '2026 Post Falls Home Cost Guide',
              href: '/articles/how-much-do-homes-cost-post-falls-idaho',
            },
          ],
          advisorRole: 'Post Falls & Kootenai REALTOR®, SRES®',
          advisorQuote:
            'In Post Falls, crossing one street changes whether your backyard fence is included, whether an RV bay clears a 14-foot door, and how fast you hit I-90. Let’s check those details before you tour.',
          advisorFacts: [
            { label: 'Effective Property Tax', value: '~0.452% (Kootenai)' },
            { label: 'Spokane / GEG Drive', value: '25 min / 32 min I-90' },
            { label: 'Coeur d’Alene Drive', value: '10 min east' },
            { label: 'School District', value: 'Post Falls #273' },
          ],
          hoodHeadingLead: 'Six Post Falls corridors',
          hoodHeadingEm: 'buyers compare.',
          hoodIntro:
            'National portals lump all of 83854 together. Here is how Post Falls actually divides across new builds, 55+ living, established resales, RV-shop pockets, and riverfront.',
          neighborhoods: [
            {
              name: 'Crown Reserve, Foxtail & West Prairie',
              tag: '01 · Multi-Builder New Construction ($399K–$625K)',
              img: '/images/field-guide/townhome-walk.webp',
              alt: 'Newer residential street in Post Falls',
              desc: 'Side-by-side production and semi-custom builds from Hayden Homes, Lennar, Monogram, and Viking with fast Pleasant View / Beck Rd I-90 access to Spokane.',
              href: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
              linkLabel: 'Compare Hayden vs. Lennar vs. Monogram',
            },
            {
              name: 'Montrose, North Place & Trutina 55+',
              tag: '02 · Greenstone Master-Planned & 55+ ($375.6K–$725K)',
              img: '/images/field-guide/townhome-walk.webp',
              alt: 'Master-planned community trails in Post Falls',
              desc: 'Connected parks, sub-$425K twin homes and cottages, plus Trutina at North Place — Kootenai County’s premier gated 55+ riverfront-club enclave with HOA snow & lawn care.',
              href: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
              linkLabel: 'Read Greenstone & Trutina 55+ Guide',
            },
            {
              name: 'Millsap Landing & RV-Bay Subdivisions',
              tag: '03 · Attached 12–14 Ft RV Garages ($560K–$875K)',
              img: '/images/field-guide/lake-house-editorial-4k.webp',
              alt: 'Modern North Idaho home in Post Falls',
              desc: 'City-sewer subdivisions offering factory-framed 3-car and tall attached RV bays engineered for Class B Sprinter vans, wakeboats, and fifth-wheels without acreage upkeep.',
              href: '/rv-garage-directory',
              linkLabel: 'Check Verified RV-Bay Clearances',
            },
            {
              name: 'Prairie View, Fieldstone & Tullamore',
              tag: '04 · Turnkey Resale Family Core ($465K–$660K)',
              img: '/images/field-guide/townhome-walk.webp',
              alt: 'Established neighborhood in North Post Falls',
              desc: 'Move-in-ready 3–4 bedroom homes near Post Falls #273 schools with mature landscaping, sprinklers, vinyl fencing, and A/C already installed.',
              href: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
              linkLabel: 'See Resale vs. Bare Base-Price Math',
            },
            {
              name: 'Unincorporated North Prairie Shop Edge',
              tag: '05 · 0.5–5+ Acre Detached Shops ($700K–$1.35M+)',
              img: '/images/field-guide/lake-house-editorial-4k.webp',
              alt: 'Custom acreage property north of Post Falls',
              desc: 'Outside city HOA parking clocks between Post Falls and Rathdrum — ideal for detached 30×40+ heated workshops, barndominiums, and multi-generational shop-homes.',
              href: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
              linkLabel: 'Read Post Falls & Rathdrum Shop Guide',
            },
            {
              name: 'Centennial Trail & Spokane Riverfront',
              tag: '06 · Waterfront, Docks & Q’emiln Park ($850K–$2.2M+)',
              img: '/images/lake-life.jpeg',
              alt: 'Spokane River waterfront living in Post Falls',
              desc: 'Paved Centennial Trail access, Q’emiln climbing bluffs and beach, and deep-water riverfront estates that boat directly east into Lake Coeur d’Alene.',
              href: '/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille',
              linkLabel: 'Read Waterfront & Dock Permit Guide',
            },
          ],
          afterNeighborhoodsSlot: (
            <section
              id="post-falls-corridor-matrix"
              aria-labelledby="pf-matrix-heading"
              style={{
                padding: '76px 0 84px',
                background: 'var(--alabaster)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div className="ed-section-header" style={{ marginBottom: '32px' }}>
                  <div>
                    <p className="ed-eyebrow">2026 Corridor Specification Matrix</p>
                    <h2 id="pf-matrix-heading">
                      Compare Post Falls pockets <em>side by side.</em>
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
                    Use this quick field ledger to check utility setup, HOA shop/RV rules, and
                    Spokane I-90 drive times across Post Falls before booking showings.
                  </p>
                </div>

                <div style={{ overflowX: 'auto', border: '1px solid var(--hairline)' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      background: '#FFFFFF',
                      fontSize: '13.5px',
                      lineHeight: 1.55,
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: '#151A1C',
                          color: '#FAF7F2',
                          textAlign: 'left',
                          fontSize: '11px',
                          letterSpacing: '0.13em',
                          textTransform: 'uppercase',
                        }}
                      >
                        <th scope="col" style={{ padding: '14px 16px' }}>
                          Post Falls Corridor
                        </th>
                        <th scope="col" style={{ padding: '14px 16px' }}>
                          2026 Price Band
                        </th>
                        <th scope="col" style={{ padding: '14px 16px' }}>
                          Utilities
                        </th>
                        <th scope="col" style={{ padding: '14px 16px' }}>
                          HOA, Yard &amp; RV / Shop Reality
                        </th>
                        <th scope="col" style={{ padding: '14px 16px' }}>
                          Spokane / CdA Drive
                        </th>
                        <th scope="col" style={{ padding: '14px 16px' }}>
                          Deep-Dive Guide
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {CORRIDOR_MATRIX.map((row) => (
                        <tr
                          key={row.corridor}
                          style={{ borderTop: '1px solid var(--hairline)', color: 'var(--pine)' }}
                        >
                          <td style={{ padding: '14px 16px', fontWeight: 600 }}>{row.corridor}</td>
                          <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                            {row.priceBand}
                          </td>
                          <td style={{ padding: '14px 16px' }}>{row.utilities}</td>
                          <td style={{ padding: '14px 16px', color: 'var(--ink-muted)' }}>
                            {row.hoaAndRvRules}
                          </td>
                          <td style={{ padding: '14px 16px', color: 'var(--ink-muted)' }}>
                            {row.commute}
                          </td>
                          <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                            <Link className="ed-link-underlined" href={row.guideHref}>
                              {row.guideLabel} <span aria-hidden="true">→</span>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          ),
          spotlightEyebrow: 'What Buyers Weigh Most',
          spotlightHeadingLead: 'Three reasons buyers choose',
          spotlightHeadingEm: 'Post Falls.',
          spotlightIntro:
            'Understanding how Post Falls trades off against Coeur d’Alene and Rathdrum keeps your search focused from day one.',
          spotlightCards: [
            {
              num: '01',
              title: 'New Construction & Rate Buydowns',
              desc: 'Ten active Post Falls subdivisions start at $375.6K for twin homes and low-$400Ks for detached builds — often pairing builder rate buydowns or closing credits that beat resale monthly payments.',
            },
            {
              num: '02',
              title: 'Fastest Cross-Border I-90 Commute',
              desc: 'Five miles from the Washington border on I-90 — making Post Falls the primary Idaho home base for Spokane Valley, downtown Spokane, and frequent GEG Airport travelers.',
            },
            {
              num: '03',
              title: 'Lighter Prairie Winters (~40" Snow)',
              desc: 'Flat prairie avenues and roughly half the annual snowfall of Sandpoint make Post Falls a top choice for 55+ downsizers and first-time North Idaho winter drivers.',
            },
          ],
          budgetHeadingLead: 'Post Falls homes',
          budgetHeadingEm: 'by price band.',
          costGuideHref: '/articles/how-much-do-homes-cost-post-falls-idaho',
          costGuideLabel: 'Read Full Post Falls Cost Guide',
          budgetBands: [
            {
              key: 'entry',
              range: '$375K – $460K',
              label: 'Entry, Twins & Cottages',
              title: 'Move-in-ready starters, twin homes & newer townhomes.',
              desc: 'Sub-$425K Greenstone twin homes and cottages, newer townhomes, and established 3-bedroom starters. Fast-moving tier with strong first-time and downsizing demand.',
              pockets: 'Montrose, North Place, Crown Reserve, central Post Falls',
              pace: 'Very fast — pre-approval essential',
              note: 'Compare builder rate incentives and rear-yard inclusions against resale pricing.',
            },
            {
              key: 'core',
              range: '$460K – $625K',
              label: 'Market Center & Trutina 55+',
              title: 'The sweet spot for modern 3–4 bed homes & 55+ cottages.',
              desc: 'Updated single-family resales with 3-car garages and fenced yards alongside Trutina 55+ single-level homes and core new construction.',
              pockets: 'Prairie View, Fieldstone, Tullamore, Trutina 55+, Foxtail',
              pace: 'Active — 1.4 months supply keeps inventory lean',
              note: 'Typically $80K–$100K less than comparable square footage in Coeur d’Alene.',
            },
            {
              key: 'upper',
              range: '$625K – $900K',
              label: 'RV Bays, Custom & Golf',
              title: 'Attached RV garages, custom finishes & prairie shop lots.',
              desc: 'Semi-custom and custom ranchers with 12–14 ft RV doors, oversized corner lots, Highlands Golf proximity, or half-acre north-edge shop parcels.',
              pockets: 'Millsap Landing, Monogram @ Crown Reserve, Highlands, North Prairie',
              pace: 'Balanced — room for thoughtful negotiation',
              note: 'Verify exact overhead door clearance, bay depth, and HOA parking rules early.',
            },
            {
              key: 'river',
              range: '$900K+',
              label: 'Spokane Riverfront & Estates',
              title: 'Private river frontage, boat docks & multi-acre shop estates.',
              desc: 'Scarce Spokane River waterfront with private docks boating into Lake Coeur d’Alene, plus custom multi-acre shop residences.',
              pockets: 'Spokane River corridor, Riverbend, custom acreage pockets',
              pace: 'Specialized — limited annual turnover',
              note: 'Verify IDWR dock permits, shoreline setbacks, and septic/well logs up front.',
            },
          ],
          afterBudgetSlot: (
            <section
              aria-label="Request a custom Post Falls home and builder incentive list"
              style={{
                padding: '64px 0 72px',
                background: 'var(--alabaster-warm)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <div className="ed-container">
                <div style={{ maxWidth: '880px', margin: '0 auto' }}>
                  <HandPickedListCard
                    variant="new-construction"
                    sourcePath="/areas/post-falls-idaho"
                    defaultArea="Post Falls & Rathdrum"
                    eyebrowOverride="PERSONAL HOME SEARCH · POST FALLS, IDAHO"
                    headlineOverride="Shopping in Post Falls? I’m Happy to Share Active Resales, RV-Bay Homes & New Builds."
                    subheadOverride="Asking a question is always free with zero obligation — tap your priorities below and I’ll email matching Post Falls homes, what’s actually included on local new builds (sod, fencing, A/C), and how to keep your buyer-representation options open."
                  />
                </div>
              </div>
            </section>
          ),
          faqHeadingLead: 'Post Falls questions,',
          faqHeadingEm: 'answered honestly.',
          faqIntro:
            'Direct answers on Spokane commutes, 2026 new construction, RV garages, snow, and how Post Falls compares to Coeur d’Alene.',
          faqs: FAQS,
          closingEyebrow: 'Shirin Abplanalp — Post Falls REALTOR®, SRES®',
          closingHeadingLead: 'Considering',
          closingHeadingEm: 'Post Falls?',
          closingCopy:
            'Tell me your budget, commute, and garage or yard needs — I’ll send you the exact Post Falls neighborhoods and spec homes that fit.',
        }}
      />
    </>
  )
}
