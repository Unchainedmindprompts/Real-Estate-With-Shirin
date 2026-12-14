import { heroMetadata, lakeHouseCard } from '@/lib/hero-share'
import Image from 'next/image'
import Link from 'next/link'
import { BROKERAGE_NAME, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import {
  BASE_URL,
  AGENT_ID,
  BUSINESS_ID,
  WEBSITE_ID,
  MARKET_AREA_SERVED,
  jsonLdGraph,
  serializeJsonLd,
} from '@/lib/schema-ids'
import BuyersSpecialtyGallery from '@/components/editorial/BuyersSpecialtyGallery'
import FaqAccordion from '@/components/editorial/FaqAccordion'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'

export const metadata = heroMetadata(
  '/buyers',
  'Buying a Home in North Idaho | Shirin Abplanalp, REALTOR®',
  "Buying a home in Post Falls, Coeur d'Alene, or anywhere in North Idaho? A local REALTOR's honest read on neighborhoods, prices, and what actually matters.",
  lakeHouseCard,
)

const BUYER_FAQS = [
  {
    q: "What does a buyer's agent do in Northern Idaho?",
    a: "A buyer's agent represents your interests throughout the home purchase process — from identifying properties that match your needs and lifestyle, to negotiating offers, managing inspections, and guiding you through closing. In Northern Idaho's competitive market, having an experienced local agent means deep neighborhood knowledge, honest guidance on pricing, and an advocate working exclusively for you.",
  },
  {
    q: "How much does it cost to use a buyer's agent in Idaho?",
    a: "In most transactions, the buyer's agent compensation is negotiated as part of the sale. Idaho follows transparent real estate commission practices. During our first conversation, I'll walk you through exactly how compensation works so there are zero surprises.",
  },
  {
    q: "What is the housing market like in Post Falls and Coeur d'Alene?",
    a: "Northern Idaho's real estate market is active and driven by both local growth and buyers relocating from higher-cost western markets. Inventory and negotiating leverage vary significantly by price point and town — Coeur d'Alene currently offers ~2.6 months of supply compared to ~1.4 in Post Falls. Schedule a quick conversation and I'll walk you through your exact target range.",
  },
  {
    q: 'What neighborhoods in Post Falls are best for families?',
    a: "Post Falls has several strong family-friendly pockets depending on your priorities. Areas near the Centennial Trail offer easy outdoor access, while neighborhoods near Prairie View and Summit Ridge are popular for proximity to schools and parks. I'll narrow down the exact pockets based on your commute, school preferences, and budget.",
  },
  {
    q: 'How do I start the process of buying a home in Northern Idaho?',
    a: "The first step is a simple conversation. Before pulling a single listing, I want to understand how you want to live — your lifestyle, priorities, timeline, and budget. From there, we'll map out what's realistic right now and which towns fit best.",
  },
]

const jsonLdService = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/buyers#service`,
  name: 'Buyer Representation — Northern Idaho Real Estate',
  description:
    "Buyer representation for home purchases in Post Falls, Coeur d'Alene, Hayden, Rathdrum, Sandpoint, and the surrounding North Idaho market.",
  provider: [{ '@id': BUSINESS_ID }, { '@id': AGENT_ID }],
  areaServed: MARKET_AREA_SERVED,
  serviceType: 'Real Estate Buyer Representation',
}

const jsonLdWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/buyers#webpage`,
  url: `${BASE_URL}/buyers`,
  name: 'Buying a Home in North Idaho | Shirin Abplanalp, REALTOR®',
  description:
    "Buying a home in Post Falls, Coeur d'Alene, or anywhere in North Idaho? A local REALTOR's honest read on neighborhoods, prices, and what actually matters.",
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': BUSINESS_ID },
  mainEntity: { '@id': `${BASE_URL}/buyers#service` },
  breadcrumb: { '@id': `${BASE_URL}/buyers#breadcrumb` },
  inLanguage: 'en-US',
}

const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${BASE_URL}/buyers#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Buy', item: `${BASE_URL}/buyers` },
  ],
}

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${BASE_URL}/buyers#faq`,
  isPartOf: { '@id': `${BASE_URL}/buyers#webpage` },
  mainEntity: BUYER_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function BuyersPage() {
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

      {/* Section 1 & 2 Curtain Pair: Daylight Hero + Personal Intro & 4-Panel Specialty Directories */}
      <div className="ed-curtain-pair">
        <section className="ed-photo-hero is-curtain" aria-labelledby="buyers-title">
          <Image
            className="ed-photo-hero-img"
            src="/images/field-guide/townhome-walk.webp"
            alt="Sunlit tree-lined residential neighborhood in North Idaho"
            fill
            sizes="100vw"
            preload
          />
          <div className="ed-photo-hero-scrim" aria-hidden="true" />
          <div className="ed-container" style={{ position: 'relative' }}>
            <div style={{ maxWidth: '680px' }}>
              <p className="ed-eyebrow ed-eyebrow-light">Buyer Representation</p>
              <h1 id="buyers-title">
                Find your place <em>in North Idaho.</em>
              </h1>
              <p className="ed-hero-lead">
                Friendly, honest local guidance from your first question to closing day — helping
                you find the right North Idaho town, neighborhood, and home at your own pace.
              </p>
              <div className="ed-photo-hero-actions">
                <a className="ed-btn-brass" href="#hand-picked-list">
                  Ask About a Home or Get Matched <span aria-hidden="true">↓</span>
                </a>
                <a className="ed-link-light" href="#collections">
                  Browse New Builds, RV Shops &amp; 55+ <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Concise Personal Intro With Shirin + Immediate 4-Panel Visual Specialty Directories (#collections) */}
        <div className="ed-curtain-sheet">
          <section
            style={{
              padding: 'clamp(72px, 8vw, 112px) 0 clamp(44px, 5vw, 68px)',
              background: 'var(--alabaster)',
            }}
            aria-labelledby="process-title"
          >
            <div className="ed-container">
              <div className="ed-human-split">
                <div className="ed-human-media">
                  <div className="ed-human-photo">
                    <Image
                      src="/images/shirin-portrait-2026.png"
                      alt="Shirin Abplanalp, North Idaho REALTOR® and SRES®"
                      fill
                      sizes="(max-width: 1020px) 92vw, 40vw"
                    />
                  </div>
                  <div className="ed-human-caption">
                    <strong>Shirin Abplanalp</strong>
                    <span>REALTOR® · SRES® · Post Falls &amp; CdA</span>
                  </div>
                </div>

                <div className="ed-human-copy">
                  <p className="ed-eyebrow">Working Together</p>
                  <h2 id="process-title">
                    Finding a home that actually fits <em>your life.</em>
                  </h2>
                  <p>
                    Buying a home is a big decision, and listing photos only tell half the story.
                    You want to know what a neighborhood actually feels like, how the drive looks in
                    winter, and whether a home really works for the way you live every day.
                  </p>
                  <p>
                    Whether you already live right here in North Idaho or you’re relocating like my
                    own family did, we start with a simple, no-pressure conversation about what
                    matters most to you — and when a home catches your eye, I’m here to walk through
                    it with you, share honest feedback, and handle the details all the way to
                    closing.
                  </p>
                  <div className="ed-human-sig-row">
                    <span className="ed-human-sig" aria-hidden="true">
                      Shirin
                    </span>
                    <Link className="ed-link-underlined" href="/relocating-to-north-idaho">
                      Out-of-State Relocation Guide <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      className="ed-link-underlined"
                      href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                    >
                      Retiring &amp; 55+ SRES® Guide <span aria-hidden="true">→</span>
                    </Link>
                    <a className="ed-link-underlined" href={PHONE_HREF}>
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                  <p
                    style={{
                      marginTop: '14px',
                      fontSize: '11px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {BROKERAGE_NAME} · {LICENSE_SHORT_LABEL}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BuyersSpecialtyGallery />
        </div>
      </div>

      {/* Section 3: Single Unified 3-Tab Personal Home Search (#fit-finder + #hand-picked-list) */}
      <section
        id="fit-finder"
        className="ed-forest-band"
        style={{ scrollMarginTop: '88px' }}
        aria-labelledby="fit-title"
      >
        <div className="ed-container" style={{ maxWidth: '1040px' }}>
          <div style={{ maxWidth: '720px' }}>
            <p className="ed-eyebrow ed-eyebrow-light">How Can I Help?</p>
            <h2
              id="fit-title"
              style={{
                fontSize: 'clamp(34px, 3.8vw, 52px)',
                lineHeight: 1.06,
                letterSpacing: '-0.032em',
                marginTop: '12px',
                color: '#FAF7F2',
              }}
            >
              Have a home in mind —{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--bronze-light)' }}>
                or want a personal list?
              </em>
            </h2>
            <p
              style={{
                marginTop: '14px',
                fontSize: '15.5px',
                lineHeight: 1.72,
                color: 'rgba(250,247,242,0.84)',
              }}
            >
              Share any home link or new-build community and I’ll pull the full MLS notes, HOA
              rules, and builder inclusions for you — or tell me what matters most and I’ll
              hand-pick active North Idaho homes that fit.
            </p>
          </div>

          <HandPickedListCard
            variant="relocation-custom"
            sourcePath="/buyers"
            enableTownFitTab
          />
        </div>
      </section>

      {/* Section 4: Compact Buyer FAQs (#faq) */}
      <section
        style={{ padding: '88px 0', background: 'var(--alabaster)' }}
        id="faq"
        aria-labelledby="buyers-faq-title"
      >
        <div className="ed-container ed-faq-layout">
          <div>
            <p className="ed-eyebrow">Common Questions</p>
            <h2
              id="buyers-faq-title"
              style={{
                fontSize: 'clamp(34px, 3.4vw, 48px)',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginTop: '14px',
                color: 'var(--pine)',
              }}
            >
              Buyer questions, <em style={{ color: 'var(--bronze)' }}>answered clearly.</em>
            </h2>
            <p
              style={{
                margin: '18px 0 28px',
                fontSize: '15px',
                lineHeight: 1.75,
                color: 'var(--ink-muted)',
              }}
            >
              Straightforward answers on representation, compensation, and how the North Idaho
              market really works.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 18px', alignItems: 'center' }}>
              <Link className="ed-btn-outline-pine" href="/articles">
                Browse All Buyer Guides <span aria-hidden="true">→</span>
              </Link>
              <Link className="ed-link-underlined" href="/55-plus-single-level-directory">
                55+ &amp; Single-Level Directory <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="ed-link-underlined"
                href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
              >
                Trutina 55+ Guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <FaqAccordion items={BUYER_FAQS} />
        </div>
      </section>

      {/* Section 5: Sunset Closing Band */}
      <section className="ed-closing-band" aria-labelledby="buyers-closing-title">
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
            <p className="ed-eyebrow ed-eyebrow-light">Ready When You Are</p>
            <h2 id="buyers-closing-title">
              Let’s talk about <em>buying.</em>
            </h2>
            <p
              style={{
                marginTop: '18px',
                fontSize: '16px',
                lineHeight: 1.72,
                color: 'rgba(250,247,242,0.88)',
              }}
            >
              Whether you spotted a home online today or you’re six months out from a scouting trip
              — reach out anytime. No pressure, no pitch, just friendly local guidance.
            </p>
            <div
              style={{
                marginTop: '32px',
                display: 'flex',
                alignItems: 'center',
                gap: '24px 32px',
                flexWrap: 'wrap',
              }}
            >
              <a className="ed-btn-brass" href="#hand-picked-list">
                Ask About a Home or Get Matched <span aria-hidden="true">↑</span>
              </a>
              <a className="ed-link-light" href={PHONE_HREF}>
                Call / Text {PHONE_DISPLAY}
              </a>
              <span className="ed-signature" aria-hidden="true">
                Shirin
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
