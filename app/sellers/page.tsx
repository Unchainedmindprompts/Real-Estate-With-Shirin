import { heroMetadata, lakeHouseCard } from '@/lib/hero-share'
import Image from 'next/image'
import Link from 'next/link'
import { BROKERAGE_NAME, LICENSE_SHORT_LABEL } from '@/lib/business'
import { BASE_URL, AGENT_ID, BUSINESS_ID, WEBSITE_ID, MARKET_AREA_SERVED, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import SellersStrategyClient from '@/components/editorial/SellersStrategyClient'
import FaqAccordion from '@/components/editorial/FaqAccordion'

export const metadata = heroMetadata(
  '/sellers',
  'Selling Your North Idaho Home | Shirin Abplanalp, REALTOR®',
  "Selling a home in Post Falls, Coeur d'Alene, or anywhere in North Idaho? Strategic pricing, professional presentation, and an honest read on the market.",
  lakeHouseCard,
)

const SELLER_FAQS = [
  {
    q: 'How do I sell my home fast in Post Falls or Coeur d’Alene?',
    a: 'Selling smoothly comes down to three things: accurate pricing, strong presentation, and maximum market exposure. Overpriced homes sit. Homes priced correctly for current closed comps, professionally photographed, and marketed to the right local and relocating buyer pool move quickly.',
  },
  {
    q: 'What is my home worth in Northern Idaho?',
    a: 'Home values vary significantly by location, condition, lot size, and current inventory. The most accurate picture comes from a comparative market analysis built from recent closed sales in your specific neighborhood — an honest range, not an inflated number designed to win your listing.',
  },
  {
    q: 'How long does it take to sell a home in Coeur d’Alene or Post Falls?',
    a: 'Days on market varies by price point and neighborhood. Well-priced homes in desirable Post Falls and Coeur d’Alene neighborhoods can go under contract in as few as 12 days, while higher price tiers or homes needing updates typically take longer. I’ll give you realistic expectations based on current data.',
  },
  {
    q: 'What should I do to prepare my home for sale?',
    a: 'The basics matter most: clean, declutter, address obvious deferred maintenance, and make sure the exterior creates a strong first impression. I’ll walk through your home before we list and give you a prioritized list of what’s worth doing — and what isn’t.',
  },
  {
    q: 'How do I choose the right realtor to sell my home?',
    a: 'Look for genuine local market knowledge, honest communication, and a clear pricing and marketing plan in your price range. I encourage every homeowner to interview a few agents and ask how they price, market, and negotiate — I’m always happy to be one of those conversations.',
  },
]

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/sellers#service`,
  name: 'Seller Representation — Northern Idaho Real Estate',
  description:
    "Seller representation for home sales in Post Falls, Coeur d'Alene, Hayden, Rathdrum, Sandpoint, and the surrounding North Idaho market.",
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: MARKET_AREA_SERVED,
  serviceType: 'Real Estate Seller Representation',
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/sellers#webpage`,
  url: `${BASE_URL}/sellers`,
  name: 'Selling Your North Idaho Home | Shirin Abplanalp, REALTOR®',
  description:
    "Selling a home in Post Falls, Coeur d'Alene, or anywhere in North Idaho? Strategic pricing, professional presentation, and an honest read on the market.",
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': BUSINESS_ID },
  mainEntity: { '@id': `${BASE_URL}/sellers#service` },
  breadcrumb: { '@id': `${BASE_URL}/sellers#breadcrumb` },
  inLanguage: 'en-US',
}

const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${BASE_URL}/sellers#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Sell', item: `${BASE_URL}/sellers` },
  ],
}

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${BASE_URL}/sellers#faq`,
  isPartOf: { '@id': `${BASE_URL}/sellers#webpage` },
  mainEntity: SELLER_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function SellersPage() {
  return (
    <div className="ed-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq])) }}
      />

      {/* Curtain Pair: Pinned Architectural Hero + Gliding Warm Limestone Walkthrough Sheet */}
      <div className="ed-curtain-pair">
        <section className="ed-photo-hero is-curtain" aria-labelledby="sellers-title">
          <Image
            className="ed-photo-hero-img"
            src="/images/field-guide/lake-house-editorial-4k.webp"
            alt="Editorial twilight architecture of a North Idaho home"
            fill
            sizes="100vw"
            preload
          />
          <div className="ed-photo-hero-scrim" aria-hidden="true" />
          <div className="ed-container" style={{ position: 'relative' }}>
            <div style={{ maxWidth: '680px' }}>
              <p className="ed-eyebrow ed-eyebrow-light">Seller Representation</p>
              <h1 id="sellers-title">
                Before the sign <em>goes up.</em>
              </h1>
              <p className="ed-hero-lead">
                Closed-sale pricing discipline, editorial presentation, and local-to-national reach — built to command attention in week one and protect your net proceeds through closing.
              </p>
              <div className="ed-photo-hero-actions">
                <a className="ed-btn-brass" href="#valuation">
                  Request a Local Valuation <span aria-hidden="true">↓</span>
                </a>
                <a className="ed-link-light" href="#strategy">
                  Explore the Strategy <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Gliding Warm Limestone Curtain Sheet */}
        <div className="ed-curtain-sheet">
          <section style={{ padding: 'clamp(76px, 8.5vw, 128px) 0', background: 'var(--alabaster)' }} aria-labelledby="seller-process-title">
            <div className="ed-container">
              <div className="ed-human-split">
                <div className="ed-human-media">
                  <div className="ed-human-photo is-landscape">
                    <Image
                      src="/images/atlas-trossicks-fit-test/11530-woolridge-charcoal-fireplace-floating-led-hearth.webp"
                      alt="Architectural charcoal tile fireplace with warm LED floating hearth lighting"
                      fill
                      sizes="(max-width: 1020px) 92vw, 44vw"
                    />
                  </div>
                  <div className="ed-human-badge">
                    <Image
                      src="/images/shirin-portrait-2026.png"
                      alt="Shirin Abplanalp"
                      width={52}
                      height={52}
                    />
                    <div>
                      <p style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--bronze-light)' }}>
                        Listing Walkthrough
                      </p>
                      <p style={{ fontFamily: 'var(--serif)', fontSize: '20px', lineHeight: 1.15, color: '#FAF7F2' }}>
                        Shirin Abplanalp
                      </p>
                    </div>
                  </div>
                  <div className="ed-human-caption">
                    <strong>Editorial Presentation</strong>
                    <span>{BROKERAGE_NAME} · {LICENSE_SHORT_LABEL}</span>
                  </div>
                </div>

                <div className="ed-human-copy">
                  <p className="ed-eyebrow">What I Provide</p>
                  <h2 id="seller-process-title">
                    Room-by-room clarity <em>before day one.</em>
                  </h2>
                  <p>
                    An inflated list price designed to win your listing signature almost always costs you more once days-on-market pile up. And half the pre-listing projects homeowners stress over never pay back at closing.
                  </p>
                  <p>
                    We start by walking through your home together — separating high-return light and curb-appeal updates from wasted expense, then pairing honest closed-sale pricing with magazine-grade photography and video.
                  </p>
                  <div className="ed-human-sig-row">
                    <span className="ed-human-sig" aria-hidden="true">Shirin</span>
                    <Link className="ed-link-underlined" href="/articles/selling-a-home-north-idaho-what-your-home-is-worth">
                      2026 Home Value Guide <span aria-hidden="true">→</span>
                    </Link>
                    <Link className="ed-link-underlined" href="/articles/selling-home-with-shop-rv-garage-acreage-north-idaho">
                      Selling a Shop, RV-Bay, or Acreage Home <span aria-hidden="true">→</span>
                    </Link>
                    <Link className="ed-link-underlined" href="/post-falls-realtor">
                      Post Falls Seller Hub <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="ed-process-grid" style={{ marginTop: 'clamp(56px, 6vw, 84px)' }}>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step One</span>
                    <span className="ed-process-num" aria-hidden="true">01</span>
                  </div>
                  <h3>Honest Market Analysis</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Accurate pricing built from closed neighborhood comps and active competition — never an inflated promise.
                  </p>
                </article>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step Two</span>
                    <span className="ed-process-num" aria-hidden="true">02</span>
                  </div>
                  <h3>High-ROI Prep Plan</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    A prioritized room-by-room walkthrough focused strictly on updates that move buyer perception and price.
                  </p>
                </article>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step Three</span>
                    <span className="ed-process-num" aria-hidden="true">03</span>
                  </div>
                  <h3>Editorial Launch</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Studio-graded photography, twilight/aerial media, and targeted exposure across local and relocating buyer pools.
                  </p>
                </article>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step Four</span>
                    <span className="ed-process-num" aria-hidden="true">04</span>
                  </div>
                  <h3>Negotiation &amp; Close</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Calm, fact-based protection of your net proceeds through inspections, appraisal, and Idaho RE-21 deadlines.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Viewport-Locked Panoramic Scroll Window — Page Scrolls Smoothly Over North Idaho Waterfront */}
      <section className="ed-scroll-window" aria-labelledby="sellers-window-title">
        <div className="ed-scroll-window-photo" aria-hidden="true">
          <Image
            src="/images/field-guide/waterfront-homes.webp"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="ed-scroll-window-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-scroll-window-head">
            <p className="ed-eyebrow ed-eyebrow-light">First Impressions Online</p>
            <h2 id="sellers-window-title">
              Win the buyer <em>before they book a showing.</em>
            </h2>
          </div>

          <div className="ed-monumental-grid">
            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                97<span>–98%</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">CdA List-to-Sale Ratio</p>
              <p className="ed-monumental-copy">
                Homes priced accurately against closed neighborhood sales command strong terms instead of chasing price cuts.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                Editorial <span>Media</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Architectural &amp; Twilight</p>
              <p className="ed-monumental-copy">
                Crisp natural-light photography, shop and lot dimensions, and clear flow built to top every weekend showing shortlist.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                BHHS <span>Reach</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Local · Spokane · National</p>
              <p className="ed-monumental-copy">
                Reaching Kootenai &amp; Bonner County move-up buyers, Spokane commuters, and national Berkshire Hathaway HomeServices buyers together.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SellersStrategyClient />

      {/* Quiet Hairline Seller FAQs */}
      <section style={{ padding: '96px 0', background: 'var(--alabaster)' }} id="faq" aria-labelledby="seller-faq-title">
        <div className="ed-container ed-faq-layout">
          <div>
            <p className="ed-eyebrow">Common Questions</p>
            <h2 id="seller-faq-title" style={{ fontSize: 'clamp(34px, 3.4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.03em', marginTop: '14px', color: 'var(--pine)' }}>
              Seller questions, <em style={{ color: 'var(--bronze)' }}>answered honestly.</em>
            </h2>
            <p style={{ margin: '18px 0 28px', fontSize: '15px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
              Real talk on timing, preparation, and what actually sells homes well in Kootenai and Bonner County.
            </p>
            <Link className="ed-btn-outline-pine" href="/contact">
              Schedule a Walkthrough <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <FaqAccordion items={SELLER_FAQS} />
        </div>
      </section>

      {/* Sunset Closing Band */}
      <section className="ed-closing-band" aria-labelledby="sellers-closing-title">
        <Image className="ed-closing-photo" src="/images/field-guide/sunset-marina-clear-2048.webp" alt="Calm sunset reflection over Lake Coeur d'Alene" fill sizes="100vw" />
        <div className="ed-closing-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-closing-inner">
            <p className="ed-eyebrow ed-eyebrow-light">Ready to Sell</p>
            <h2 id="sellers-closing-title">
              Let’s start with an <em>honest conversation.</em>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '16px', lineHeight: 1.72, color: 'rgba(250,247,242,0.88)' }}>
              No pressure and no inflated promises — just a clear read on your home’s value and what it takes to sell well in today’s North Idaho market.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
              <Link className="ed-btn-brass" href="/contact">
                Start the Conversation <span aria-hidden="true">↗</span>
              </Link>
              <span className="ed-signature" aria-hidden="true">Shirin</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
