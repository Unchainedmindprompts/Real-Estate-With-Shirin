import Image from 'next/image'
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
import {
  IDX_NEW_CONSTRUCTION_COEUR_DALENE,
  IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE,
  IDX_SEARCH_BY_AREA,
} from '@/lib/idx-search'
import { getVideoBySlug } from '@/lib/videos'
import VideoPlayer from '@/components/VideoPlayer'
import CdaInteractiveClient from '@/components/editorial/CdaInteractiveClient'
import FaqAccordion from '@/components/editorial/FaqAccordion'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'

const PAGE_URL = `${BASE_URL}/areas/coeur-dalene-idaho`
const PAGE_TITLE =
  "Coeur d'Alene, Idaho Real Estate (2026): Home Prices ($601K Median), Neighborhoods, Waterfront & Buyer Guide"
const PAGE_DESCRIPTION =
  "Explore Coeur d'Alene, Idaho homes for sale (~$601,000 median): compare Fort Grounds, Sanders Beach, Midtown, Riverstone, Dalton Gardens & Blackwell Hill, understand 3-tier lakefront pricing, and browse verified North Idaho home directories."
const cdaWaterfrontVideo = getVideoBySlug('coeur-dalene-waterfront-floating-boardwalk-marina-tour')!

export const metadata = heroMetadata(
  '/areas/coeur-dalene-idaho',
  PAGE_TITLE,
  PAGE_DESCRIPTION,
  riverfrontCard,
)

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: "Real Estate Services — Coeur d'Alene, Idaho",
  serviceType: 'Real estate representation',
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: placeStub('coeurDalene'),
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  about: [{ '@id': BUSINESS_ID }, placeStub('coeurDalene')],
  mainEntity: { '@id': `${PAGE_URL}#service` },
  hasPart: [{ '@id': `${PAGE_URL}#video-cda-waterfront-boardwalk` }],
  mentions: [
    placeStub('coeurDalene'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'D.R. Horton',
      url: 'https://www.drhorton.com/idaho/northern-idaho',
    },
    {
      '@type': 'BodyOfWater',
      name: "Lake Coeur d'Alene",
      sameAs: "https://en.wikipedia.org/wiki/Lake_Coeur_d%27Alene",
    },
    {
      '@type': 'BodyOfWater',
      name: 'Spokane River',
      sameAs: 'https://en.wikipedia.org/wiki/Spokane_River',
    },
    {
      '@type': 'CafeOrCoffeeShop',
      name: 'DOMA Coffee Roasting Company',
      url: 'https://www.domacoffee.com/',
    },
  ],
  breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
  inLanguage: 'en-US',
}

const jsonLdCdaWaterfrontVideo = {
  '@type': 'VideoObject',
  '@id': `${PAGE_URL}#video-cda-waterfront-boardwalk`,
  name: cdaWaterfrontVideo.title,
  description: cdaWaterfrontVideo.description,
  thumbnailUrl: `${BASE_URL}${cdaWaterfrontVideo.thumbnail}`,
  uploadDate: cdaWaterfrontVideo.publishedAt,
  duration: cdaWaterfrontVideo.duration,
  contentUrl: cdaWaterfrontVideo.contentUrl,
  embedUrl: cdaWaterfrontVideo.embedUrl,
  url: `${PAGE_URL}#cda-waterfront-video`,
  transcript: cdaWaterfrontVideo.transcript,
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
    { '@type': 'ListItem', position: 3, name: "Coeur d'Alene, Idaho", item: PAGE_URL },
  ],
}

const NEIGHBORHOODS = [
  {
    n: 'Downtown CdA & Fort Grounds',
    tag: 'Walkable · Historic',
    img: '/images/river-and-rye-dining-4k.webp',
    alt: "Downtown Coeur d'Alene dining and walkable charm",
    d: 'Walkable access to Sherman Avenue, the lake, and the restaurant core. Among the most established and price-stable pockets in the city — you pay for the walkability and it holds.',
  },
  {
    n: 'Sanders Beach',
    tag: 'East Shore · Waterfront',
    img: '/images/lake-life.jpeg',
    alt: "Lake Coeur d'Alene waterfront lifestyle near Sanders Beach",
    d: 'Waterfront lifestyle on the eastern shore, with premium pricing to match. This is lake-adjacent living in its most literal form and it prices against waterfront demand, not city comps.',
  },
  {
    n: 'Midtown CdA',
    tag: 'Arts-Forward · Value',
    img: '/images/rivaura-cda-tasting-room-4k.webp',
    alt: 'Local tasting rooms and neighborhood character in Midtown CdA',
    d: 'More approachable pricing, eclectic character, and arts-forward energy — popular with buyers who want walkable proximity to downtown, coffee shops, and local restaurants without the downtown price premium.',
  },
  {
    n: 'Riverstone & Mill River',
    tag: 'Spokane River · Trail & Newer Builds',
    img: '/images/field-guide/townhome-walk.webp',
    alt: 'Walkable newer residences in Riverstone along the Spokane River',
    d: 'Master-planned along the Spokane River and Centennial Trail — connecting Riverstone dining, neighborhood river beaches, and DOMA Coffee straight into Downtown CdA with low-maintenance new construction.',
  },
  {
    n: 'Dalton Gardens',
    tag: 'Larger Lots · Quiet',
    img: '/images/golf-4k.webp',
    alt: 'Open green space and larger residential lots near Dalton Gardens',
    d: "Just north of town, with larger lots and a more rural feel while staying minutes from CdA amenities. A common landing spot for buyers who want space without leaving the city's orbit.",
  },
  {
    n: 'Blackwell Hill',
    tag: 'Panoramic Views · South',
    img: '/images/field-guide/lake-house-editorial-4k.webp',
    alt: 'Elevated lake and mountain views from Blackwell Hill',
    d: 'South of downtown, commanding some of the best lake and mountain views in the area. The view premium is real here, and it shows up clearly in the comps.',
  },
]

const FAQS = [
  {
    q: 'How does lakefront actually price in Coeur d’Alene?',
    a: 'Lakefront prices in its own market and does not track the city median in any useful way. Separate three tiers early: true Lake Coeur d’Alene frontage with private shoreline (the scarcest and most expensive); deeded or shared lake access without private frontage (carries a meaningful premium over inland homes at a fraction of true frontage); and view property like Blackwell Hill, where you pay for the sightline rather than water access.',
  },
  {
    q: 'Is Coeur d’Alene a good place to live?',
    a: 'For buyers who want a walkable lake town with a real downtown, it is genuinely hard to beat in the Inland Northwest. Sherman Avenue, the waterfront, dining, and Tubbs Hill are all reachable on foot from the right neighborhoods, and Spokane International Airport is 35–45 minutes west. The honest tradeoffs: you pay roughly $80,000–$100,000 more than Post Falls for comparable size, summer brings tourist traffic downtown, and buyers wanting acreage or maximum square footage per dollar often prefer Hayden, Rathdrum, or Post Falls.',
  },
  {
    q: 'Where can you buy new construction condos or townhomes in Coeur d’Alene (including under $500K or on the Spokane River)?',
    a: 'Two D.R. Horton communities deliver brand-new 2-car-garage living inside Coeur d’Alene city limits: Pinewood sits right on the Downtown and Midtown CdA border (walkable and bikeable to restaurants, coffee shops, wine bars, breweries, and Lake CdA) with 3-bedroom Opal plans starting at $449,995 and 4-bedroom Sapphire plans at $529,995 — ~$71K to $151K below Coeur d’Alene’s $601K median. Along the Spokane River corridor, Grand Mill ($639,995–$799,995 Emerald Series®) sits directly on the paved bike trail connecting DOMA Coffee Roasting Company and Riverstone straight into Downtown CdA, complete with neighborhood Spokane River beach access flowing directly into glacier-carved Lake Coeur d’Alene.',
  },
  {
    q: 'How does Coeur d’Alene compare to Post Falls for home buyers?',
    a: 'Coeur d’Alene carries a higher overall median price than Post Falls — roughly $601,000 versus $521,000 — in exchange for Lake Coeur d’Alene proximity, Sherman Avenue, and walkable Midtown/Riverstone corridors (though brand-new 2-car-garage condos at Pinewood in CdA start at $449,995). CdA also has 2.6 months of housing supply compared to Post Falls’s 1.4 months. Buyers wanting detached single-family new construction or 3-car/RV-bay yards find wider subdivision choice 10 minutes west on I-90 in Post Falls.',
  },
  {
    q: 'How does Coeur d’Alene compare to Hayden?',
    a: 'Hayden’s median runs about $553,000 against CdA’s $601,000, and the trade is space for walkability. Hayden delivers larger lots, quieter streets, and a strong school district; CdA delivers a downtown you can walk to and direct lake proximity. Because they sit 10–15 minutes apart, many buyers tour both before deciding which lifestyle tradeoff fits best.',
  },
  {
    q: 'How far is Coeur d’Alene from Spokane?',
    a: 'Coeur d’Alene sits roughly 33 miles east of Spokane on I-90 — about 33 minutes off-peak and closer to 40 during the morning commute. Spokane International Airport (GEG) is generally 35–45 minutes door to door depending on where in CdA you start.',
  },
  {
    q: 'Is Coeur d’Alene safe?',
    a: 'Coeur d’Alene and the surrounding Kootenai County communities consistently show lower crime rates than Spokane across the border. Safety still varies street by street the way it does anywhere, so if it’s a top priority, mention it early — it’s a reasonable filter to build a search around.',
  },
  {
    q: 'What are property taxes like in Coeur d’Alene?',
    a: 'Kootenai County’s effective property tax rate averages about 0.452% — dramatically below most West Coast metros. On a $601,000 CdA home that works out to roughly $2,150 per year after Idaho’s Homeowner’s Exemption, which removes up to $125,000 from the taxable assessed value of a primary residence. Remember to file with the Kootenai County Assessor after closing, as the exemption does not transfer automatically.',
  },
]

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

export default function CoeurDaleneAreaPage() {
  const idxUrl = IDX_SEARCH_BY_AREA['coeur-dalene-idaho'] || 'https://shirinabplanalp.jacklinrealestate.com'

  return (
    <div className="ed-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq, jsonLdCdaWaterfrontVideo]),
          ),
        }}
      />

      {/* Full-Bleed Lake Coeur d'Alene Hero */}
      <section className="ed-photo-hero is-tall" aria-labelledby="cda-title">
        <Image className="ed-photo-hero-img" src="/images/community-atlas/coeur-dalene-idaho.webp" alt="Coeur d'Alene, Idaho" fill sizes="100vw" preload />
        <div className="ed-photo-hero-scrim" aria-hidden="true" />
        <div className="ed-container ed-photo-hero-inner">
          <div style={{ maxWidth: '760px' }}>
            <p className="ed-eyebrow ed-eyebrow-light">Coeur d’Alene, Idaho · Community Field Guide</p>
            <h1 id="cda-title">
              Coeur d’Alene <em>Real Estate.</em>
            </h1>
            <p className="ed-hero-lead" style={{ maxWidth: '640px', color: 'rgba(247,244,238,0.88)' }}>
              Median home: $601,000. What each budget buys, every neighborhood from Fort Grounds to Blackwell Hill, and the thing most buyers misunderstand about how lakefront actually prices.
            </p>
            <div className="ed-photo-hero-actions">
              <a className="ed-btn-alabaster" href="#hand-picked-list">
                Get Hand-Picked CdA Matches <span aria-hidden="true">↓</span>
              </a>
              <a className="ed-link-light" href={idxUrl} target="_blank" rel="noopener noreferrer">
                Search CdA Homes <span aria-hidden="true">↗</span>
              </a>
              <a className="ed-link-light" href="#neighborhoods">
                Explore Neighborhoods <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <dl className="ed-stat-bar" aria-label="Coeur d'Alene market snapshot">
            <div className="ed-stat-cell">
              <dt>Median Sale Price</dt>
              <dd>$601K</dd>
              <span className="ed-stat-sub">↑ 4.6% YoY</span>
            </div>
            <div className="ed-stat-cell">
              <dt>Price Per Sq Ft</dt>
              <dd>$288</dd>
              <span className="ed-stat-sub">Early 2026</span>
            </div>
            <div className="ed-stat-cell">
              <dt>Months of Supply</dt>
              <dd>2.6 mo</dd>
              <span className="ed-stat-sub">Showings ↑ 46.2%</span>
            </div>
            <div className="ed-stat-cell">
              <dt>Sell Under List</dt>
              <dd>~70%</dd>
              <span className="ed-stat-sub">97–98% sale-to-list</span>
            </div>
          </dl>
        </div>
      </section>

      {/* Market Right Now + Local Advisor Card */}
      <section className="ed-market-section" aria-labelledby="market-title">
        <div className="ed-container ed-market-grid">
          <div className="ed-market-prose">
            <p className="ed-eyebrow">The Market</p>
            <h2 id="market-title">
              The Coeur d’Alene market <em>right now.</em>
            </h2>
            <p>
              The median sale price in Coeur d’Alene is approximately <strong>$601,000</strong>, up 4.6% year-over-year, with price per square foot around <strong>$288</strong>. Homes average about 49 days on market, though correctly priced ones move in as few as 12.
            </p>
            <p>
              Two numbers tell buyers most of what they need. Showings per listing are up <strong>46.2% year-over-year</strong> — demand is strengthening. But nearly <strong>70% of homes are closing under list price</strong>, at a sale-to-list ratio of 97–98%. Together those say a market with real buyer interest that still leaves negotiating room for anyone who comes in prepared.
            </p>
            <p>
              At <strong>2.6 months of supply</strong>, CdA also has more inventory than Post Falls (1.4) or Hayden (2.1), which is the closest thing to buyer leverage in this county. Demand is driven heavily by out-of-state buyers from California, Washington, and Oregon.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', flexWrap: 'wrap', gap: '28px' }}>
              <Link className="ed-link-underlined" href="/articles/best-neighborhoods-coeur-dalene-idaho-buyer-guide">
                Coeur d’Alene Neighborhoods Buyer’s Guide <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/new-construction-directory">
                Verified New Construction Directory <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/rv-garage-directory">
                Verified RV-Garage &amp; Shop Directory <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/55-plus-single-level-directory">
                55+ &amp; Zero-Step Single-Level Directory <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden">
                CdA ADUs, Guest Houses &amp; In-Law Suites <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens">
                CdA, Dalton Gardens &amp; Hayden Shops / RV Garages <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/areas/kootenai-county">
                Kootenai County Guide <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint">
                5-City Comparison <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <aside className="ed-advisor-card" aria-label="Local facts and advisor note">
            <div className="ed-advisor-top">
              <Image src="/images/shirin-portrait-2026.png" alt="Shirin Abplanalp" width={68} height={68} sizes="68px" />
              <div>
                <p style={{ fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--bronze-light)' }}>Local Perspective</p>
                <p style={{ fontFamily: 'var(--serif)', fontSize: '24px', color: '#FAF7F1', lineHeight: 1.15, marginTop: '2px' }}>Shirin Abplanalp</p>
                <p style={{ fontSize: '12px', color: 'rgba(247,244,238,0.68)', marginTop: '2px' }}>Coeur d’Alene REALTOR®</p>
              </div>
            </div>
            <blockquote className="ed-advisor-quote">
              “Tell me your budget and whether the lake is a must-have — that one answer changes the entire search.”
            </blockquote>
            <dl className="ed-advisor-facts">
              <div><dt>Effective Property Tax</dt><dd>~0.452% (~$2,150/yr*)</dd></div>
              <div><dt>Spokane Drive</dt><dd>33–40 min on I-90</dd></div>
              <div><dt>Spokane Airport (GEG)</dt><dd>35–45 min door-to-door</dd></div>
              <div><dt>School District</dt><dd>Coeur d’Alene #271</dd></div>
            </dl>
            <p style={{ fontSize: '11px', color: 'rgba(247,244,238,0.52)', marginTop: '14px', lineHeight: 1.5 }}>
              *Estimated on $601K primary residence after Idaho’s $125,000 Homeowner’s Exemption.
            </p>
            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <Link className="ed-btn-alabaster" href="/contact">
                Ask Shirin About CdA <span aria-hidden="true">↗</span>
              </Link>
              <span className="ed-portrait-sig" aria-hidden="true">Shirin</span>
            </div>
          </aside>
        </div>
      </section>

      {/* 6-Neighborhood Visual Lookbook */}
      <section style={{ padding: '92px 0', background: 'var(--alabaster-warm)', borderBottom: '1px solid var(--hairline)' }} id="neighborhoods" aria-labelledby="hoods-title">
        <div className="ed-container">
          <div className="ed-section-header">
            <div>
              <p className="ed-eyebrow">Where to Look</p>
              <h2 id="hoods-title">
                Coeur d’Alene <em>neighborhoods.</em>
              </h2>
            </div>
            <p style={{ maxWidth: '440px', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-muted)' }}>
              CdA is small enough to drive end to end in fifteen minutes — and varied enough that the neighborhood matters more than the square footage.
            </p>
          </div>

          <div className="ed-hood-grid">
            {NEIGHBORHOODS.map((h) => (
              <article key={h.n} className="ed-hood-card">
                <div className="ed-hood-body">
                  <p className="ed-card-kicker" style={{ marginBottom: '10px' }}>{h.tag}</p>
                  <h3>{h.n}</h3>
                  <p>{h.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* On-Site Photographed Coeur d'Alene New Construction Spotlights: Pinewood & Grand Mill */}
      <section
        id="cda-new-construction-spotlights"
        aria-labelledby="cda-new-builds-title"
        style={{
          padding: '88px 0',
          background: 'var(--alabaster)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div className="ed-container space-y-10">
          <div className="ed-section-header" style={{ marginBottom: 0 }}>
            <div>
              <p className="ed-eyebrow">Photographed on Site · Coeur d’Alene New Construction</p>
              <h2 id="cda-new-builds-title">
                Brand-new in Coeur d’Alene: <em>Midtown border &amp; Spokane River.</em>
              </h2>
            </div>
            <div className="space-y-3" style={{ maxWidth: '46ch' }}>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-muted)' }}>
                Most buyers assume new 2-car-garage construction inside Coeur d’Alene starts well above the $601K median. Tour our 35-photo on-site shoot across two distinct in-town corridors.
              </p>
              <Link
                href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                className="ed-link-underlined"
              >
                Read Complete Coeur d’Alene New Construction &amp; 4-Tier Builder Guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pinewood Card (Downtown & Midtown CdA Border) */}
            <article className="border border-[#1E2426]/15 bg-[#FFFFFF] overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151A1C]">
                  <Image
                    src="/images/new-construction-directory/pinewood-unit-2/02-pinewood-opal-fluted-wood-living-espresso-quartz-kitchen.webp"
                    alt="Fluted natural wood-slat accent wall, espresso Shaker cabinetry, and white quartz center island inside D.R. Horton Pinewood in Coeur d’Alene"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <span
                    style={{ backgroundColor: 'rgba(21, 26, 28, 0.86)', color: '#D6B384' }}
                    className="absolute top-3 left-3 px-3 py-1 font-dm-sans text-[10px] font-semibold uppercase tracking-[0.16em] border border-white/15 backdrop-blur-sm"
                  >
                    Downtown &amp; Midtown Border · From $449,995
                  </span>
                </div>
                <div className="p-6 sm:p-7 space-y-3.5">
                  <h3 className="font-cormorant text-2xl sm:text-3xl text-[#1E2426] leading-tight">
                    D.R. Horton at Pinewood (Opal &amp; Sapphire Plans)
                  </h3>
                  <p className="font-dm-sans text-sm text-[#585A56] leading-relaxed">
                    Walkable and bikeable to both <strong>Downtown Coeur d’Alene</strong> and{' '}
                    <strong>Midtown CdA</strong> for restaurants, coffee shops, wine bars, breweries,
                    boutiques, and Lake CdA amenities. Compare 3-bedroom Opal specs from{' '}
                    <strong>$449,995</strong> (1,529 sq ft) and 4-bedroom Sapphire specs w/ ground-floor
                    home office at <strong>$529,995</strong> (1,587 sq ft) — both with attached 2-car
                    garages, central A/C, quartz counters, and snow/lawn/water/sewer/trash HOA coverage.
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#1E2426]/10 space-y-3">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/new-construction-directory#dr-horton-pinewood-opal-plan-cda"
                    className="ed-btn-pine"
                  >
                    Tour $449,995 Opal (11 Photos) <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/new-construction-directory#dr-horton-pinewood-sapphire-plan-cda"
                    className="ed-link-underlined"
                  >
                    4-Bed Sapphire (Video + 12 Photos) <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <p className="font-dm-sans text-[11px] text-[#585A56] leading-snug">
                  Built by D.R. Horton · Active Pinewood MLS listings (#26-10112, #26-10113 &amp; #26-10114) courtesy of Felix Oleynik &amp; Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.
                </p>
              </div>
            </article>

            {/* Grand Mill Card (Spokane River & Centennial Trail) */}
            <article className="border border-[#1E2426]/15 bg-[#FFFFFF] overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151A1C]">
                  <Image
                    src="/images/new-construction-directory/grand-mill-spokane-river/04-grand-mill-natural-oak-gourmet-kitchen-double-ovens-island.webp"
                    alt="Warm natural-oak gourmet kitchen with double wall ovens and oversized white quartz island at D.R. Horton Grand Mill along the Spokane River in Coeur d’Alene"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <span
                    style={{ backgroundColor: 'rgba(21, 26, 28, 0.86)', color: '#D6B384' }}
                    className="absolute top-3 left-3 px-3 py-1 font-dm-sans text-[10px] font-semibold uppercase tracking-[0.16em] border border-white/15 backdrop-blur-sm"
                  >
                    Spokane River &amp; Trail · $639,995 – $799,995
                  </span>
                </div>
                <div className="p-6 sm:p-7 space-y-3.5">
                  <h3 className="font-cormorant text-2xl sm:text-3xl text-[#1E2426] leading-tight">
                    D.R. Horton at Grand Mill (Emerald Series®)
                  </h3>
                  <p className="font-dm-sans text-sm text-[#585A56] leading-relaxed">
                    Set directly on the paved trail connecting River Mill and Riverstone all the way
                    into Downtown Coeur d’Alene — Shirin and Mark have biked this exact stretch many
                    times from <strong>DOMA Coffee Roasting Company</strong> straight into Downtown
                    CdA. Includes private neighborhood <strong>Spokane River</strong> sandy beach &amp;
                    park access for paddleboarding, canoeing, picnicking, and jet skiing right into
                    thousands-of-years-old, glacier-carved <strong>Lake Coeur d’Alene</strong>.
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#1E2426]/10 space-y-3">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/new-construction-directory#dr-horton-grand-mill-spokane-river-cda"
                    className="ed-btn-pine"
                  >
                    Tour Grand Mill (12 Photos + Video) <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/videos#dr-horton-grand-mill-spokane-river-cda-tour"
                    className="ed-link-underlined"
                  >
                    Watch 2:31 Video Tour <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    href={IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link-underlined"
                  >
                    24 Live CdA 2025+ Condos <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={IDX_NEW_CONSTRUCTION_COEUR_DALENE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link-underlined"
                  >
                    All 57 CdA 2025+ Builds <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className="font-dm-sans text-[11px] text-[#585A56] leading-snug">
                  Built by D.R. Horton · Active Grand Mill MLS listings (#26-3695 &amp; #26-3690) courtesy of Lilia Sandberg, DRH Realty Company, Inc.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* On-Site Coeur d'Alene Waterfront & Floating Boardwalk Video Walkthrough */}
      <section
        id="cda-waterfront-video"
        aria-labelledby="cda-waterfront-video-title"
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <div>
              <VideoPlayer
                embedUrl={cdaWaterfrontVideo.embedUrl}
                thumbnail={cdaWaterfrontVideo.thumbnail}
                title={cdaWaterfrontVideo.title}
                aspectRatio="9 / 16"
              />
            </div>

            <div style={{ maxWidth: '620px' }}>
              <p className="ed-eyebrow">On the Shoreline · @ThisIsNorthIdaho Video Walk</p>
              <h2
                id="cda-waterfront-video-title"
                style={{
                  fontSize: 'clamp(30px, 3.3vw, 44px)',
                  lineHeight: 1.1,
                  marginTop: '12px',
                  color: 'var(--pine)',
                }}
              >
                Downtown Coeur d’Alene waterfront &amp;{' '}
                <em>the Floating Boardwalk Marina.</em>
              </h2>
              <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
                Why do downtown Coeur d’Alene, Fort Grounds, and Sanders Beach command their own pricing tier independent of inland Kootenai County subdivisions? Step onto the 3,300-foot Floating Boardwalk and 362-slip Boardwalk Marina overlooking Tubbs Hill and the seaplane dock — all reachable on foot from Sherman Avenue and downtown condos.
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
                  href="/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille"
                >
                  Lakefront Prices, Docks &amp; Encroachment Permits <span aria-hidden="true">→</span>
                </Link>
                <Link className="ed-link-underlined" href="/articles/how-much-do-homes-cost-coeur-dalene-idaho">
                  2026 CdA Home Cost Breakdown <span aria-hidden="true">→</span>
                </Link>
                <Link
                  className="ed-link-underlined"
                  href={`/videos#${cdaWaterfrontVideo.slug}`}
                >
                  Watch &amp; Read Scene Transcript <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Band: How Lakefront Actually Prices */}
      <section className="ed-forest-band" aria-labelledby="lakefront-title">
        <div className="ed-container">
          <div style={{ maxWidth: '720px', marginBottom: '52px' }}>
            <p className="ed-eyebrow ed-eyebrow-light">The Part Buyers Misunderstand</p>
            <h2 id="lakefront-title" style={{ fontSize: 'clamp(34px, 3.8vw, 54px)', lineHeight: 1.08, marginTop: '14px', color: '#FAF7F1' }}>
              How lakefront <em style={{ fontStyle: 'italic', color: 'var(--bronze-light)' }}>actually prices.</em>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '16px', lineHeight: 1.75, color: 'rgba(247,244,238,0.8)' }}>
              “Lakefront” is the single most overloaded word in this market, and it costs buyers real time. Lake property does not track the city median — it prices against waterfront demand. Separate these three tiers before you start touring:
            </p>
          </div>

          <div className="ed-tier-grid">
            <article className="ed-tier-card">
              <span className="ed-tier-num">01</span>
              <h3>True Lake Coeur d’Alene Frontage</h3>
              <p>Private shoreline on the lake itself. The scarcest and most expensive category, and the one where active inventory can often be counted on your hands at any given moment.</p>
            </article>
            <article className="ed-tier-card">
              <span className="ed-tier-num">02</span>
              <h3>Deeded or Shared Lake Access</h3>
              <p>No private shoreline, but a legal right to the water — a community dock, shared beach, or easement. Carries a meaningful premium over inland homes at a fraction of true frontage. Always verify exact access rights.</p>
            </article>
            <article className="ed-tier-card">
              <span className="ed-tier-num">03</span>
              <h3>View Property</h3>
              <p>You are paying for the sightline, not the water — Blackwell Hill is the classic example. A $900,000 view home and a $900,000 frontage home are entirely different assets with different resale behavior.</p>
            </article>
          </div>
        </div>
      </section>

      <CdaInteractiveClient idxUrl={idxUrl} />

      {/* Personal Coeur d'Alene MLS Match Card */}
      <section
        style={{
          padding: '72px 0',
          background: 'var(--alabaster-warm)',
          borderBottom: '1px solid var(--hairline)',
        }}
        aria-label="Request a hand-picked Coeur d'Alene MLS list"
      >
        <div className="ed-container">
          <div style={{ maxWidth: '880px', margin: '0 auto' }}>
            <HandPickedListCard
              variant="relocation-custom"
              sourcePath="/areas/coeur-dalene-idaho"
              defaultArea="Coeur d'Alene In-Town"
              headlineOverride="Looking Around Coeur d’Alene? I’d Love to Pull Homes That Fit Your Routine."
              subheadOverride="Whether you’re comparing walkable Fort Grounds and Midtown blocks, Riverstone & Spokane River living, Dalton Gardens shop lots, or Lake Coeur d’Alene access, tap what matters below and I’ll email active matches."
            />
          </div>
        </div>
      </section>

      {/* Quiet Hairline FAQ Accordions */}
      <section style={{ padding: '96px 0', background: 'var(--alabaster)' }} id="faq" aria-labelledby="cda-faq-title">
        <div className="ed-container ed-faq-layout">
          <div>
            <p className="ed-eyebrow">Common Questions</p>
            <h2 id="cda-faq-title" style={{ fontSize: 'clamp(34px, 3.4vw, 48px)', lineHeight: 1.1, marginTop: '14px', color: 'var(--pine)' }}>
              Coeur d’Alene questions, <em>answered honestly.</em>
            </h2>
            <p style={{ margin: '18px 0 28px', fontSize: '15px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
              Straight answers to the questions relocating buyers ask Shirin most before scheduling their first tour.
            </p>
            <Link className="ed-btn-outline-pine" href="/contact">
              Ask a Specific Question <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* Sunset Closing Band */}
      <section className="ed-closing-band" aria-labelledby="cda-closing-title">
        <Image className="ed-closing-photo" src="/images/field-guide/sunset-marina-clear-2048.webp" alt="Calm sunset reflection over Lake Coeur d'Alene marina" fill sizes="100vw" />
        <div className="ed-closing-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-closing-inner">
            <p className="ed-eyebrow ed-eyebrow-light">Shirin — Coeur d’Alene REALTOR®</p>
            <h2 id="cda-closing-title">
              Looking at <em>Coeur d’Alene?</em>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '16px', lineHeight: 1.72, color: 'rgba(247,244,238,0.84)' }}>
              Tell me your budget and whether the lake is a must-have — I’ll give you an honest read on what it buys right now and whether CdA or a neighboring town serves you better.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}>
              <Link className="ed-btn-alabaster" href="/contact">
                Start the Conversation <span aria-hidden="true">↗</span>
              </Link>
              <a className="ed-link-light" href={idxUrl} target="_blank" rel="noopener noreferrer">
                Browse Live MLS Listings <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
