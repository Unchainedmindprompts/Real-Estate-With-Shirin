import Image from 'next/image'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import { heroMetadata, postFallsPrairieCard } from '@/lib/hero-share'
import {
  AGENT_DESIGNATION_FULL,
  AGENT_JOB_TITLE,
  AGENT_NAME,
  BHHS_FRANCHISEE_DISCLOSURE,
  BRAND_NAME,
  BROKERAGE_ADDRESS_LINE,
  BROKERAGE_NAME,
  BROKERAGE_PHONE_DISPLAY,
  BROKERAGE_SHORT_NAME,
  CAREER_TOP_PRODUCER_LABEL,
  CAREER_TOP_PRODUCER_STAT,
  CAREER_TRANSACTIONS_LABEL,
  CAREER_TRANSACTIONS_STAT,
  CAREER_YEARS_LABEL,
  CAREER_YEARS_STAT,
  EMAIL,
  LICENSE_LABEL,
  LICENSE_NUMBER,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import {
  AGENT_REF,
  BASE_URL,
  BUSINESS_REF,
  WEBSITE_REF,
  jsonLdGraph,
  placeStub,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { IDX_NEW_CONSTRUCTION_POST_FALLS, IDX_SEARCH_BY_AREA } from '@/lib/idx-search'

const PAGE_PATH = '/post-falls-realtor'
const PAGE_URL = `${BASE_URL}${PAGE_PATH}`
const PAGE_TITLE =
  'Post Falls, Idaho REALTOR® — Buyer, Seller & New Construction Agent | Shirin Abplanalp'
const PAGE_DESCRIPTION = `Comparing realtors in Post Falls, Idaho? Review checkable local criteria and work with ${AGENT_NAME} (${LICENSE_SHORT_LABEL}, SRES®, ${BROKERAGE_SHORT_NAME}) for Post Falls buying, selling, new construction, and relocation.`

export const metadata = heroMetadata(PAGE_PATH, PAGE_TITLE, PAGE_DESCRIPTION, postFallsPrairieCard)

const COMPARISON_CRITERIA = [
  {
    criterion: '01 · Active Idaho Real Estate License & Brokerage Standing',
    whyItMatters:
      'Portal agent directories frequently mix inactive profiles, out-of-area referral aggregators, and unverified team handoffs alongside active local brokers.',
    whatToVerify:
      'Confirm an active Idaho Real Estate Commission (IREC) license number, Coeur d’Alene Association of REALTORS® MLS access, and local managing-broker oversight.',
    shirinStandard: `${AGENT_NAME} holds active ${LICENSE_LABEL}, is a member of the National Association of REALTORS® and Coeur d’Alene Association of REALTORS®, and practices with ${BROKERAGE_NAME} (Riverstone office 10 minutes east at ${BROKERAGE_ADDRESS_LINE}; office ${BROKERAGE_PHONE_DISPLAY}).`,
  },
  {
    criterion: '02 · Post Falls New-Construction Builder Registration Protocol',
    whyItMatters:
      'Post Falls is Kootenai County’s primary building corridor. Under Idaho Code § 54-2085, on-site community listing agents represent the builder (the seller) — whereas connecting before Visit #1 puts a dedicated buyer’s agent specifically on your side (including Assigned Agency under Idaho Code § 54-2088 when BHHS Jacklin Real Estate represents the community).',
    whatToVerify:
      'Ask whether the agent registers or accompanies you prior to Visit #1 at Crown Reserve, Millsap Landing, Trutina 55+, Montrose, Foxtail, The Parkllyn, Wildflower Meadows, or Millworx, and audits finished cost vs. base price.',
    shirinStandard:
      'Handles first-visit registration across Hayden Homes, Lennar, Monogram Homes, Greenstone, Architerra, Viking, and Millworx, lines up independent pre-drywall and pre-closing inspections, and compares builder rate buydowns against true finished cost.',
  },
  {
    criterion: '03 · Cross-Border I-90 Licensing Reality (ID 83854 vs. WA)',
    whyItMatters:
      'Post Falls sits just five miles east of the Washington border on I-90. A Washington-only Spokane real estate license cannot legally write Idaho RE-21 contracts or represent buyers on the Idaho side of State Line.',
    whatToVerify:
      'Verify active Idaho licensure plus practical knowledge of daily I-90 commute times to Spokane Valley, downtown Spokane, Spokane International Airport (GEG), and Coeur d’Alene.',
    shirinStandard:
      'Dedicated Idaho representation in 83854 and surrounding Kootenai County corridors, advising cross-border commuters on east/west Post Falls interchange access, Idaho tax differences, and WA-licensed referral coordination when a client also sells in Washington.',
  },
  {
    criterion: '04 · Subdivision CC&Rs vs. Unincorporated Prairie Due Diligence',
    whyItMatters:
      'Crossing a single arterial in Post Falls can shift a property from municipal sewer and strict HOA parking clocks to unincorporated prairie acreage over the Spokane Valley–Rathdrum Prairie Aquifer.',
    whatToVerify:
      'Check whether your agent pulls recorded CC&Rs, Panhandle Health District septic bedroom caps, IDWR well logs, and measures real garage door clearances (12-ft vs. 14-ft doors) before earnest money goes hard.',
    shirinStandard:
      'Verifies city utility vs. septic/well permits, HOA street-parking and detached-shop rules, RV bay door height and depth for Sprinter vans or fifth-wheels, and EPA Zone 1 radon testing contingencies up front.',
  },
  {
    criterion: '05 · Resale Listing Strategy Against Active Builder Incentives',
    whyItMatters:
      'In Post Falls, resale listings between $400K and $650K compete directly down the street against brand-new spec homes advertising promotional mortgage rate buydowns and closing-cost credits.',
    whatToVerify:
      'Ask prospective listing agents how they quantify your finished upgrades — mature landscaping, backyard sod and sprinklers, vinyl fencing, window blinds, AC, or shop space — against bare builder base prices.',
    shirinStandard:
      'Prices from closed Coeur d’Alene MLS comps rather than inflated listing pitches, highlights the $15K–$45K+ in post-closing cash items already completed on your resale home, and pairs editorial presentation with out-of-state buyer reach.',
  },
  {
    criterion: '06 · 55+ Downsizing (SRES®) & Out-of-State Relocation Workflow',
    whyItMatters:
      'Roughly half of serious Post Falls inquiries involve either 55+ single-level transitions or households buying from Washington, California, Oregon, or Arizona before moving.',
    whatToVerify:
      'Look for Seniors Real Estate Specialist® (SRES®) training on zero-step living and HOA snow-removal scope, plus unedited remote video tours that show street noise and neighbor sightlines.',
    shirinStandard: `Holds the ${AGENT_DESIGNATION_FULL} designation, relocated her own family from Bend, Oregon to Post Falls, compares Trutina 55+ cottages against all-ages single-level ranchers, and records unedited street-and-interior video walkthroughs.`,
  },
]

const GOAL_MATRIX = [
  {
    goal: 'New Construction & Builder Negotiation',
    buyerOrSeller: 'Post Falls Buyers',
    whatShirinHandles:
      'Pre-tour builder registration so you keep independent representation, side-by-side floor plan and lot-premium analysis across all 10 Post Falls subdivisions, builder addendum review, and third-party pre-drywall + final + radon inspections.',
    links: [
      {
        label: 'North Idaho New Construction & 10-Builder Directory',
        href: '/new-construction-directory',
      },
      {
        label: 'Post Falls New Construction Hub (All 10 Communities)',
        href: '/areas/post-falls-idaho/new-construction',
      },
      {
        label: 'Hayden Homes at Crown Reserve: All 9 Floor Plans & Prices',
        href: '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
      },
      {
        label: 'Crown Reserve: Hayden vs. Lennar vs. Monogram',
        href: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
      },
      {
        label: 'Greenstone Homes Post Falls: Montrose vs. North Place vs. Trutina',
        href: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
      },
      {
        label: 'What Builders Exclude From Base Price',
        href: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
      },
    ],
  },
  {
    goal: 'RV-Garage, Sprinter & Shop Properties',
    buyerOrSeller: 'Buyers & Sellers',
    whatShirinHandles:
      'Custom Coeur d’Alene MLS remarks searches (catching listings Zillow and portal checkboxes miss), verifying 12-ft vs. 14-ft door heights, bay depth, Monogram & Millsap Landing RV-bay specs, HOA CC&R RV rules, and septic drainfield footprints.',
    links: [
      {
        label: 'North Idaho Verified RV Garage & Shop Directory',
        href: '/rv-garage-directory',
      },
      {
        label: 'Homes With Shops & RV Garages in Post Falls & Rathdrum',
        href: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
      },
    ],
  },
  {
    goal: 'Sub-$425K Twin Homes, Cottages & Townhomes',
    buyerOrSeller: 'Entry & Rightsizing Buyers',
    whatShirinHandles:
      'Comparing fee-simple zero-lot-line twin homes at Wildflower Meadows ($375,556+), alley-load cottages in North Place ($404K+), walkable Millworx townhomes ($405K–$420K), and entry detached homes in Crown Reserve ($414,990+) on total monthly payment.',
    links: [
      {
        label: 'New Construction Under $425K in Post Falls',
        href: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
      },
    ],
  },
  {
    goal: '55+ Active-Adult & Single-Level Ranchers',
    buyerOrSeller: '55+ Downsizers (SRES®)',
    whatShirinHandles:
      'Dedicated SRES® guidance comparing age-restricted Trutina 55+ club amenities, lawn care, and snow removal ($415K–$527K) against non-age-restricted single-level ranchers in Montrose, Foxtail, The Parkllyn, and Crown Reserve, plus Kootenai Health / Spokane medical access.',
    links: [
      {
        label: 'Verified 55+, Zero-Step & Single-Level Directory',
        href: '/55-plus-single-level-directory',
      },
      {
        label: '55+ & Single-Level New Construction in Post Falls',
        href: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
      },
      {
        label: 'Homes with ADUs, Guest Houses & In-Law Suites (SRES®)',
        href: '/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden',
      },
    ],
  },
  {
    goal: 'Relocating to Post Falls from Out of State',
    buyerOrSeller: 'Relocating Households',
    whatShirinHandles:
      'Corridor matching (Spokane River vs. North Prairie vs. Hwy 41 vs. Rathdrum), unedited remote video walkthroughs, ~40-inch valley snow and winter driving context, Idaho RE-21 contingencies, and mail-away or remote-notary closing coordination.',
    links: [
      { label: 'Post Falls Neighborhood & Living Guide', href: '/areas/post-falls-idaho' },
      {
        label: 'Best Neighborhoods in Post Falls (2026 Buyer’s Guide)',
        href: '/articles/best-neighborhoods-post-falls-idaho-buyer-guide',
      },
      {
        label: 'Moving From Oregon to North Idaho Guide',
        href: '/articles/moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide',
      },
      {
        label: 'Post Falls vs. Rathdrum Comparison',
        href: '/articles/post-falls-vs-rathdrum-which-is-right-for-you',
      },
      {
        label: 'Buying a North Idaho Home From Out of State',
        href: '/articles/buying-north-idaho-home-from-out-of-state',
      },
      { label: 'Relocating to North Idaho Pillar Guide', href: '/relocating-to-north-idaho' },
    ],
  },
  {
    goal: 'Selling a Post Falls Home',
    buyerOrSeller: 'Post Falls Homeowners',
    whatShirinHandles:
      'Street-level comparative market analysis grounded in closed Kootenai County sales, positioning finished resale value against competing builder spec incentives, high-ROI pre-listing prep, architectural photography, and steady net-sheet negotiation.',
    links: [
      { label: 'Seller Representation & Valuation Strategy', href: '/sellers' },
      {
        label: 'Post Falls Housing Market 2026 Report',
        href: '/articles/post-falls-idaho-housing-market-2026',
      },
      {
        label: 'How Much Do Homes Cost in Post Falls?',
        href: '/articles/how-much-do-homes-cost-post-falls-idaho',
      },
      {
        label: 'New Construction vs. Resale Value in North Idaho',
        href: '/articles/new-construction-vs-resale-north-idaho-better-value',
      },
      {
        label: 'Selling a Home With a Shop, RV Garage, or Acreage',
        href: '/articles/selling-home-with-shop-rv-garage-acreage-north-idaho',
      },
    ],
  },
]

const VERIFIED_CLIENT_REVIEWS = [
  {
    name: 'Paul Weaver',
    role: 'Repeat Buyer Client · Google',
    quote:
      'We have had the pleasure of working with Shirin on two home purchases. Shirin’s professionalism, attention to detail, communication and follow-up are second to none. Shirin carefully guided us through every step of our recent transaction.',
  },
  {
    name: 'Justine Kingston',
    role: 'Past Seller & Investor Client · Google',
    quote:
      'I’ve worked with Shirin twice in Bend, Oregon, once to list my home and once to buy a rental property, and she was fantastic both times. She is incredibly organized, friendly, and efficient, and she kept every step clear and on track.',
  },
  {
    name: 'Koval Dan',
    role: 'First-Time Buyer Client · Zillow',
    quote:
      'Shirin was able to help me locate the perfect house. As a first time buyer I really didn’t know much about the whole process but Shirin was there to help with any concerns. She is very pro active in searching for a home for her clients.',
  },
]

const FAQS = [
  {
    q: 'How do I choose between realtors in Post Falls, Idaho?',
    a: `Start by verifying an active Idaho Real Estate Commission license (#${LICENSE_NUMBER} for ${AGENT_NAME}) and Coeur d’Alene Association of REALTORS® MLS membership, then test local corridor fluency. A strong Post Falls REALTOR® should explain the practical tradeoffs between the Prairie Avenue new-build grid, Highway 41 commuter pockets, Spokane River neighborhoods, and unincorporated prairie parcels — including HOA shop/RV rules, builder first-visit registration policies, and how resale homes compete against builder rate buydowns.`,
  },
  {
    q: 'Do I need my own realtor when buying new construction in Post Falls?',
    a: 'Yes. Under Idaho Code § 54-2085, the on-site listing agents at a Post Falls model home represent the builder (the seller). Most builders in Crown Reserve, Montrose, North Place, Trutina 55+, Foxtail, The Parkllyn, Wildflower Meadows, and Millworx use a first-visit registration policy requiring your buyer’s agent to introduce or accompany you on Visit #1. Reaching out to Shirin before touring — including through Assigned Agency under Idaho Code § 54-2088 when BHHS Jacklin Real Estate represents the community — puts a dedicated buyer’s agent exclusively in your corner for floor-plan fit, finished-cost math, lender rate-buydown comparisons, and independent pre-drywall and radon inspections.',
  },
  {
    q: "How does buyer's agent representation and compensation work in Post Falls, Idaho?",
    a: 'Under current National Association of REALTORS® and Idaho Real Estate Commission rules, you and your buyer’s agent sign a clear written buyer representation agreement before touring homes that spells out exact duties, duration, and compensation terms with zero surprises. In the vast majority of Post Falls resale and new-construction purchases, buyer’s agent compensation is negotiated directly from the seller or builder as part of the offer or builder cooperative program; Shirin reviews every option transparently in your first conversation before you tour a single property.',
  },
  {
    q: "Where is Shirin Abplanalp's brokerage office located relative to Post Falls?",
    a: `Shirin is affiliated with ${BROKERAGE_NAME}, whose Riverstone brokerage office is located 10 minutes east of Post Falls via I-90 at ${BROKERAGE_ADDRESS_LINE} (brokerage office: ${BROKERAGE_PHONE_DISPLAY}). Shirin lives in Post Falls and works on the ground across Post Falls subdivisions, Spokane River neighborhoods, and Rathdrum Prairie parcels every week, meeting clients at the Riverstone office, at properties, or by video consultation.`,
  },
  {
    q: 'How does Shirin help Post Falls home sellers compete with new construction?',
    a: 'With 10 active new-construction communities in Post Falls advertising promotional rate buydowns and quick-move-in specs, overpricing a resale home causes it to sit while buyers tour models down the road. Shirin prices from verified closed Coeur d’Alene MLS comps, documents the real cash value of what your resale home already includes that bare base-price builds leave out — backyard sod, underground irrigation, vinyl fencing, window blinds, AC, mature trees, or shop space — and pairs focused pre-listing preparation with architectural photography and video walkthroughs.',
  },
  {
    q: 'Can Shirin help us buy a home in Post Falls from out of state?',
    a: 'Yes. Having relocated her own family from Bend, Oregon to Post Falls, Shirin built a step-by-step remote buying workflow for households moving from Washington, California, Oregon, Arizona, and across the country. That includes corridor narrowing by commute and winter microclimate, unedited video walkthroughs showing street noise, garage door clearances, and neighbor sightlines, Idaho RE-21 inspection contingencies (including radon, well, and septic where applicable), and coordinated mail-away or online-notary closings.',
  },
]

const jsonLdService = {
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Post Falls, Idaho Buyer, Seller, New Construction & Relocation Real Estate Representation',
  serviceType: 'Buyer, Seller, New Construction & Relocation Real Estate Representation',
  description:
    'Residential buyer representation, seller listing strategy, new construction model-home advocacy, 55+ SRES® downsizing guidance, and out-of-state relocation representation in Post Falls, Idaho.',
  provider: [BUSINESS_REF, AGENT_REF],
  areaServed: placeStub('postFalls'),
}

const jsonLdWebPage = {
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: WEBSITE_REF,
  about: [BUSINESS_REF, placeStub('postFalls')],
  mainEntity: { '@id': `${PAGE_URL}#service` },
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
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Post Falls, Idaho REALTOR®', item: PAGE_URL },
  ],
}

const jsonLdFaq = {
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  isPartOf: { '@id': `${PAGE_URL}#webpage` },
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function PostFallsRealtorPage() {
  const postFallsIdxUrl = IDX_SEARCH_BY_AREA['post-falls-idaho']

  return (
    <div className="ed-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq]),
          ),
        }}
      />

      {/* Forest Editorial Hero + Portrait Card */}
      <section className="ed-forest-hero" aria-labelledby="pf-realtor-hero-title">
        <div className="ed-hero-backdrop" aria-hidden="true" />
        <div className="ed-container ed-hero-grid">
          <div className="ed-hero-left">
            <div>
              <nav className="ed-nc-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">·</span>
                <span>Post Falls, Idaho REALTOR®</span>
              </nav>

              <p className="ed-eyebrow ed-eyebrow-light" style={{ marginTop: '18px' }}>
                Post Falls, Idaho (83854) · Buyer, Seller &amp; New Construction Agent
              </p>
              <h1 id="pf-realtor-hero-title">
                Post Falls, Idaho REALTOR® — <em>Local Representation, Checkable Facts.</em>
              </h1>
              <p className="ed-hero-lead" style={{ maxWidth: '640px' }}>
                Comparing realtors in Post Falls, Idaho? {AGENT_NAME} ({LICENSE_SHORT_LABEL},{' '}
                {AGENT_DESIGNATION_FULL}) lives in Post Falls and represents residential home
                buyers, sellers, new-construction shoppers, 55+ downsizers, and relocating families
                with <strong>{BROKERAGE_NAME}</strong> — backed by our Riverstone brokerage office
                10 minutes east in Coeur d’Alene ({BROKERAGE_ADDRESS_LINE}) and weekly boots-on-the-ground
                work across Post Falls subdivisions, Spokane River pockets, and Rathdrum Prairie
                acreage.
              </p>

              <div className="ed-photo-hero-actions">
                <Link className="ed-btn-alabaster" href="/contact">
                  Start a Post Falls Conversation <span aria-hidden="true">↗</span>
                </Link>
                <a className="ed-link-light" href={PHONE_HREF}>
                  Call or Text {PHONE_DISPLAY}
                </a>
                <a
                  className="ed-link-light"
                  href={postFallsIdxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Search Live Post Falls MLS <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <dl className="ed-hero-metrics" aria-label="Verified career credentials">
              <div>
                <dt>{CAREER_YEARS_LABEL}</dt>
                <dd>{CAREER_YEARS_STAT}</dd>
              </div>
              <div>
                <dt>{CAREER_TRANSACTIONS_LABEL}</dt>
                <dd>{CAREER_TRANSACTIONS_STAT}</dd>
              </div>
              <div>
                <dt>{CAREER_TOP_PRODUCER_LABEL}</dt>
                <dd>{CAREER_TOP_PRODUCER_STAT}</dd>
              </div>
            </dl>
          </div>

          <aside className="ed-portrait-card" aria-label={`Portrait of ${AGENT_NAME}`}>
            <div className="ed-portrait-frame">
              <Image
                src="/images/shirin-portrait-2026.png"
                alt={`${AGENT_NAME}, ${AGENT_JOB_TITLE} serving Post Falls, Idaho at ${BROKERAGE_SHORT_NAME}`}
                fill
                sizes="(max-width: 1020px) 320px, 340px"
                preload
              />
            </div>
            <div className="ed-portrait-caption">
              <div>
                <p className="ed-portrait-kicker">{LICENSE_SHORT_LABEL} · SRES®</p>
                <p className="ed-portrait-name">{AGENT_NAME}</p>
              </div>
              <span className="ed-portrait-sig" aria-hidden="true">
                Shirin
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* Orientation + Transparent Brokerage Posture */}
      <section className="ed-market-section" aria-labelledby="pf-why-local-title">
        <div className="ed-container ed-market-grid">
          <div className="ed-market-prose">
            <p className="ed-eyebrow">Choosing Representation in 83854</p>
            <h2 id="pf-why-local-title">
              Why Post Falls rewards <em>corridor-specific</em> representation.
            </h2>
            <p>
              Post Falls is no longer a quiet pass-through between Spokane and Coeur d’Alene. With
              tight resale supply (~1.4 months), 10 active new-construction communities spanning
              $375,556 twin homes to $659,000+ RV-garage specs and $2.5M+ Spokane River custom
              estates, the difference between a smooth closing and an expensive surprise comes down
              to what your agent verifies <strong>before</strong> you sign.
            </p>
            <p>
              National lead portals sell your phone number to whoever bought that zip code’s ad slot
              that month — sometimes an agent based across the state line in Washington who cannot
              legally write an Idaho purchase contract, or an agent who sends you into a Post Falls
              builder model home unrepresented. When you reach out to{' '}
              <strong>{BRAND_NAME}</strong>, you speak directly with {AGENT_NAME} — never a call
              center or junior showing assistant.
            </p>
            <p>
              <strong>Transparent office &amp; local footprint:</strong> {BROKERAGE_NAME}’s physical
              brokerage office sits 10 minutes east on I-90 in Coeur d’Alene’s Riverstone district (
              {BROKERAGE_ADDRESS_LINE}; brokerage office {BROKERAGE_PHONE_DISPLAY}). Living right
              here in Post Falls, Shirin spends every week walking Prairie Avenue new builds,
              checking garage door heights and CC&amp;Rs, and pricing resale homes street by street.
            </p>

            <div style={{ marginTop: '30px', display: 'flex', flexWrap: 'wrap', gap: '22px' }}>
              <a className="ed-link-underlined" href="#compare-realtors">
                6 Criteria to Compare Post Falls Realtors <span aria-hidden="true">↓</span>
              </a>
              <a className="ed-link-underlined" href="#representation-by-goal">
                Representation by Buyer &amp; Seller Goal <span aria-hidden="true">↓</span>
              </a>
              <Link className="ed-link-underlined" href="/areas/post-falls-idaho">
                Post Falls Living &amp; Neighborhood Guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <aside className="ed-advisor-card" aria-label="License and brokerage verification">
            <div className="ed-advisor-top">
              <Image
                src="/images/shirin-abplanalp.jpg"
                alt={`${AGENT_NAME}, Post Falls Idaho REALTOR®`}
                width={68}
                height={68}
              />
              <div>
                <p className="ed-portrait-kicker">Verified Standing</p>
                <p className="ed-portrait-name">{AGENT_NAME}</p>
                <p style={{ fontSize: '12px', color: 'rgba(247,244,238,0.72)', marginTop: '2px' }}>
                  {BROKERAGE_SHORT_NAME}
                </p>
              </div>
            </div>

            <blockquote className="ed-advisor-quote">
              “My job isn’t to talk you into a house in Post Falls — it’s to make sure you know what
              the builder contract, CC&amp;Rs, utilities, and closed comps actually say before you
              commit.”
            </blockquote>

            <dl className="ed-advisor-facts">
              <div>
                <dt>Idaho License</dt>
                <dd>{LICENSE_SHORT_LABEL} (IREC)</dd>
              </div>
              <div>
                <dt>Designation</dt>
                <dd>SRES® (55+ &amp; Downsizing)</dd>
              </div>
              <div>
                <dt>Home Base</dt>
                <dd>Lives in Post Falls, ID</dd>
              </div>
              <div>
                <dt>Brokerage Office</dt>
                <dd>Riverstone · CdA (10 min east)</dd>
              </div>
              <div>
                <dt>Direct Line</dt>
                <dd>
                  <a href={PHONE_HREF} style={{ textDecoration: 'underline' }}>
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>

            <div style={{ marginTop: '22px', display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <Link className="ed-btn-alabaster" href="/contact" style={{ width: '100%', justifyContent: 'center' }}>
                Request a 15-Min Intro Call <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* TABLE 1: How to Compare Realtors in Post Falls, Idaho */}
      <section
        id="compare-realtors"
        style={{
          padding: '92px 0',
          background: 'var(--alabaster-warm)',
          borderBottom: '1px solid var(--hairline)',
        }}
        aria-labelledby="compare-realtors-title"
      >
        <div className="ed-container">
          <div className="ed-section-header">
            <div style={{ maxWidth: '780px' }}>
              <p className="ed-eyebrow">Agent-Selection Checklist</p>
              <h2 id="compare-realtors-title">
                How to compare realtors in <em>Post Falls, Idaho</em> (6 checkable criteria).
              </h2>
              <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.76, color: 'var(--ink-muted)' }}>
                Whether you interview two agents or three, use these six objective Post Falls checks
                to separate active, detail-oriented local representation from generic portal
                marketing.
              </p>
            </div>
            <Link className="ed-link-underlined" href="/articles/best-realtor-north-idaho-how-to-choose">
              Regional North Idaho Agent Vetting Guide <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="ed-nc-table-wrap">
            <table className="ed-nc-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: '21%' }}>
                    Checkable Criterion
                  </th>
                  <th scope="col" style={{ width: '25%' }}>
                    Why It Matters in Post Falls
                  </th>
                  <th scope="col" style={{ width: '26%' }}>
                    What to Ask &amp; Verify
                  </th>
                  <th scope="col" style={{ width: '28%' }}>
                    How Shirin Abplanalp Operates
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_CRITERIA.map((row) => (
                  <tr key={row.criterion}>
                    <td>
                      <strong>{row.criterion}</strong>
                    </td>
                    <td>{row.whyItMatters}</td>
                    <td>{row.whatToVerify}</td>
                    <td>{row.shirinStandard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TABLE 2: Post Falls Representation by Buyer & Seller Goal */}
      <section
        id="representation-by-goal"
        style={{
          padding: '92px 0',
          background: 'var(--alabaster)',
          borderBottom: '1px solid var(--hairline)',
        }}
        aria-labelledby="goal-matrix-title"
      >
        <div className="ed-container">
          <div className="ed-section-header">
            <div style={{ maxWidth: '780px' }}>
              <p className="ed-eyebrow">Scope of Representation</p>
              <h2 id="goal-matrix-title">
                Post Falls representation <em>by buyer &amp; seller goal.</em>
              </h2>
              <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.76, color: 'var(--ink-muted)' }}>
                Every Post Falls move carries its own contract mechanics. Select your scenario below
                to see what Shirin handles directly and dive into the corresponding Post Falls data
                guides.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
              <a
                className="ed-btn-pine"
                href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse 2025+ Post Falls New Builds <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="ed-nc-table-wrap">
            <table className="ed-nc-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: '22%' }}>
                    Post Falls Goal
                  </th>
                  <th scope="col" style={{ width: '14%' }}>
                    Client Fit
                  </th>
                  <th scope="col" style={{ width: '38%' }}>
                    What Shirin Handles on the Ground
                  </th>
                  <th scope="col" style={{ width: '26%' }}>
                    Verified Post Falls Guides
                  </th>
                </tr>
              </thead>
              <tbody>
                {GOAL_MATRIX.map((row) => (
                  <tr key={row.goal}>
                    <td>
                      <strong>{row.goal}</strong>
                    </td>
                    <td>
                      <strong>{row.buyerOrSeller}</strong>
                    </td>
                    <td>{row.whatShirinHandles}</td>
                    <td>
                      <ul
                        style={{
                          listStyle: 'none',
                          padding: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                        }}
                      >
                        {row.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              style={{
                                color: 'var(--forest)',
                                textDecoration: 'underline',
                                textUnderlineOffset: '3px',
                                fontWeight: 500,
                                fontSize: '13.5px',
                              }}
                            >
                              {l.label} →
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ maxWidth: '880px', margin: '42px auto 0' }}>
            <HandPickedListCard
              variant="new-construction"
              sourcePath="/post-falls-realtor"
              defaultArea="Post Falls & Rathdrum"
            />
          </div>
        </div>
      </section>

      {/* Verified Credentials, Relocation Story & Past Client Reviews */}
      <section
        id="credentials-and-reviews"
        className="ed-forest-band"
        aria-labelledby="credentials-title"
      >
        <div className="ed-container">
          <div className="ed-section-header" style={{ marginBottom: '44px' }}>
            <div style={{ maxWidth: '760px' }}>
              <p className="ed-eyebrow ed-eyebrow-light">Track Record &amp; Client Experience</p>
              <h2 id="credentials-title" style={{ color: '#FAF7F1' }}>
                11+ years of steady advocacy — <em>and a personal move to Post Falls.</em>
              </h2>
              <p
                style={{
                  marginTop: '16px',
                  fontSize: '15.5px',
                  lineHeight: 1.78,
                  color: 'rgba(247, 244, 238, 0.82)',
                }}
              >
                Before relocating with her own family from Bend, Oregon to Post Falls, Shirin closed{' '}
                {CAREER_TRANSACTIONS_STAT} personal residential transactions and earned{' '}
                {CAREER_TOP_PRODUCER_STAT} career Top Producer recognition over {CAREER_YEARS_STAT}{' '}
                years in residential real estate. Today she pairs that contract discipline with{' '}
                {BROKERAGE_NAME}’s regional reach and personal knowledge of the exact questions
                relocating and local families weigh in Post Falls.
              </p>
            </div>
            <Link className="ed-link-light" href="/about">
              Read Shirin’s Full Story <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="ed-tier-grid">
            {VERIFIED_CLIENT_REVIEWS.map((rev, idx) => (
              <article key={rev.name} className="ed-tier-card">
                <span className="ed-tier-num">0{idx + 1}</span>
                <p
                  style={{
                    marginTop: 0,
                    fontSize: '15px',
                    lineHeight: 1.76,
                    color: '#FAF7F1',
                    fontStyle: 'italic',
                  }}
                >
                  “{rev.quote}”
                </p>
                <div
                  style={{
                    marginTop: '20px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(197, 170, 122, 0.24)',
                  }}
                >
                  <p style={{ fontFamily: 'var(--serif)', fontSize: '20px', color: '#FAF7F1', marginTop: 0 }}>
                    {rev.name}
                  </p>
                  <p
                    style={{
                      marginTop: '4px',
                      fontSize: '11px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--bronze-light)',
                    }}
                  >
                    {rev.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Question Server-Rendered Visible FAQ Section (100% DOM Parity) */}
      <section
        id="faq"
        style={{
          padding: '96px 0',
          background: 'var(--alabaster)',
          borderBottom: '1px solid var(--hairline)',
        }}
        aria-labelledby="pf-realtor-faq-title"
      >
        <div className="ed-container ed-faq-layout">
          <div>
            <p className="ed-eyebrow">Direct Answers</p>
            <h2
              id="pf-realtor-faq-title"
              style={{
                fontSize: 'clamp(32px, 3.2vw, 46px)',
                lineHeight: 1.1,
                marginTop: '14px',
                color: 'var(--pine)',
              }}
            >
              Post Falls REALTOR® <em>questions, answered.</em>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '15px', lineHeight: 1.76, color: 'var(--ink-muted)' }}>
              Straightforward answers on comparing agents, builder model-home registration, buyer
              representation agreements, office location, resale competition, and remote buying.
            </p>
            <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <Link className="ed-link-underlined" href="/buyers" style={{ width: 'fit-content' }}>
                Explore Buyer Representation <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/sellers" style={{ width: 'fit-content' }}>
                Explore Seller Strategy <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="ed-faq-list">
            {FAQS.map((faq, idx) => (
              <details key={faq.q} className="ed-faq-item" open={idx === 0}>
                <summary
                  className="ed-faq-trigger"
                  style={{ cursor: 'pointer', listStyle: 'none' }}
                >
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    style={{
                      fontFamily: 'var(--sans)',
                      fontSize: '18px',
                      color: 'var(--bronze)',
                      flexShrink: 0,
                    }}
                  >
                    +
                  </span>
                </summary>
                <div style={{ padding: '0 28px 26px 0' }}>
                  <p style={{ fontSize: '15px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Verification Note */}
      <section
        style={{
          padding: '36px 0',
          background: 'var(--alabaster-warm)',
          borderBottom: '1px solid var(--hairline)',
        }}
        aria-label="Brokerage and licensing disclosures"
      >
        <div className="ed-container">
          <p style={{ fontSize: '12.5px', lineHeight: 1.72, color: 'var(--ink-muted)' }}>
            <strong>Licensing &amp; Brokerage Notice:</strong> {AGENT_NAME} ({LICENSE_LABEL},{' '}
            {AGENT_DESIGNATION_FULL}) is affiliated with {BROKERAGE_NAME}, {BROKERAGE_ADDRESS_LINE}{' '}
            (Brokerage Office: {BROKERAGE_PHONE_DISPLAY}; Direct: {PHONE_DISPLAY}; Email: {EMAIL}).
            Browsing this page or submitting an online inquiry initiates a personal conversation and
            does not establish a brokerage agency relationship under Idaho Code § 54-2085 until a
            written representation agreement is signed. {BHHS_FRANCHISEE_DISCLOSURE}
          </p>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="ed-closing-band" aria-labelledby="pf-realtor-closing-title">
        <Image
          className="ed-closing-photo"
          src="/images/community-atlas/post-falls-idaho.webp"
          alt="Post Falls, Idaho residential boulevard with autumn maples and forested mountains"
          fill
          sizes="100vw"
        />
        <div className="ed-closing-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-closing-inner">
            <p className="ed-eyebrow ed-eyebrow-light">Ready When You Are</p>
            <h2 id="pf-realtor-closing-title">
              Buying, building, or selling <em>in Post Falls?</em>
            </h2>
            <p
              style={{
                marginTop: '18px',
                fontSize: '16px',
                lineHeight: 1.76,
                color: 'rgba(247, 244, 238, 0.88)',
              }}
            >
              Tell me what you’re weighing — a model home you want to tour this weekend, an RV-bay
              search, an out-of-state scouting trip, or what your Post Falls home would realistically
              net today. No pressure, no automated drip spam.
            </p>
            <div className="ed-photo-hero-actions">
              <Link className="ed-btn-alabaster" href="/contact">
                Message Shirin Directly <span aria-hidden="true">↗</span>
              </Link>
              <a className="ed-link-light" href={PHONE_HREF}>
                {PHONE_DISPLAY}
              </a>
              <a
                className="ed-link-light"
                href={postFallsIdxUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse Post Falls Homes <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
