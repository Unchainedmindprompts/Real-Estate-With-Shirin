import { heroMetadata, lakeHouseCard } from '@/lib/hero-share'
import Image from 'next/image'
import Link from 'next/link'
import { BROKERAGE_NAME, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { BASE_URL, AGENT_ID, BUSINESS_ID, WEBSITE_ID, MARKET_AREA_SERVED, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import BuyersSpecialtyGallery from '@/components/editorial/BuyersSpecialtyGallery'
import BuyersFitClient from '@/components/editorial/BuyersFitClient'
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph([jsonLdWebPage, jsonLdService, jsonLdBreadcrumb, jsonLdFaq])) }}
      />

      {/* Curtain Pair: Pinned Daylight Hero + Gliding Warm Limestone Welcome Sheet */}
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
                From your first Tuesday-morning lifestyle question to closing day — honest neighborhood reads, private on-the-ground showings, and steady local advocacy.
              </p>
              <div className="ed-photo-hero-actions">
                <Link className="ed-btn-brass" href="/contact">
                  Start the Conversation <span aria-hidden="true">↗</span>
                </Link>
                <a className="ed-link-light" href="#fit-finder">
                  Find Your Town Fit <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Gliding Warm Limestone Curtain Sheet */}
        <div className="ed-curtain-sheet">
          <section style={{ padding: 'clamp(76px, 8.5vw, 128px) 0', background: 'var(--alabaster)' }} aria-labelledby="process-title">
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
                    Look past the listing photos <em>before you make a move.</em>
                  </h2>
                  <p>
                    Listing photos never tell you how steep a driveway feels in January, whether an HOA quietly bans a detached shop, or why two streets a mile apart sit in completely different snow and commute zones.
                  </p>
                  <p>
                    Whether you already live ten minutes away in Kootenai County or you’re relocating here like my own family did, we start with how you actually live day to day — then verify every measurement, well log, builder addendum, and street sightline on the ground.
                  </p>
                  <div className="ed-human-sig-row">
                    <span className="ed-human-sig" aria-hidden="true">Shirin</span>
                    <Link className="ed-link-underlined" href="/relocating-to-north-idaho">
                      Out-of-State Relocation Guide <span aria-hidden="true">→</span>
                    </Link>
                    <a className="ed-link-underlined" href={PHONE_HREF}>
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                  <p style={{ marginTop: '14px', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                    {BROKERAGE_NAME} · {LICENSE_SHORT_LABEL}
                  </p>
                </div>
              </div>

              <div className="ed-process-grid" style={{ marginTop: 'clamp(56px, 6vw, 84px)' }}>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step One</span>
                    <span className="ed-process-num" aria-hidden="true">01</span>
                  </div>
                  <h3>Lifestyle Conversation</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Routine, commute, shop or single-level needs, and budget mapped out before pulling a single MLS sheet.
                  </p>
                </article>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step Two</span>
                    <span className="ed-process-num" aria-hidden="true">02</span>
                  </div>
                  <h3>Street-Level Shortlist</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Curated homes and builder pockets filtered for real garage clearances, CC&amp;Rs, and closed comps.
                  </p>
                </article>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step Three</span>
                    <span className="ed-process-num" aria-hidden="true">03</span>
                  </div>
                  <h3>On-the-Ground &amp; Video Tours</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Private local showings on your schedule — plus unedited FaceTime and 4K tours whenever you’re out of town.
                  </p>
                </article>
                <article className="ed-process-step">
                  <div className="ed-process-top">
                    <span className="ed-process-kicker">Step Four</span>
                    <span className="ed-process-num" aria-hidden="true">04</span>
                  </div>
                  <h3>Offer to Keys</h3>
                  <span className="ed-process-rule" aria-hidden="true" />
                  <p>
                    Idaho RE-21 contract strategy, radon/well/septic inspections, and builder walk-through protection.
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* OGroup-Inspired 4-Panel Interactive Expanding Specialty Showcase */}
          <BuyersSpecialtyGallery />
        </div>
      </div>

      {/* Viewport-Locked Panoramic Scroll Window — Page Scrolls Smoothly Over Lake Coeur d'Alene */}
      <section className="ed-scroll-window" aria-labelledby="buyers-window-title">
        <div className="ed-scroll-window-photo" aria-hidden="true">
          <Image
            src="/images/field-guide/cda-marina-still-water.jpeg"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="ed-scroll-window-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-scroll-window-head">
            <p className="ed-eyebrow ed-eyebrow-light">Ground Truth Over Guesswork</p>
            <h2 id="buyers-window-title">
              Five towns, <em>five completely different rhythms.</em>
            </h2>
          </div>

          <div className="ed-monumental-grid">
            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                5 <span>Towns</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Kootenai &amp; Bonner Corridors</p>
              <p className="ed-monumental-copy">
                Walkable lakefront blocks in CdA, new builds in Post Falls, prairie acreage in Rathdrum, Hayden Lake access, and Sandpoint ski life.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                1.4<span>–2.6m</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Months of Local Supply</p>
              <p className="ed-monumental-copy">
                Negotiating leverage shifts town by town — Post Falls moves tighter near ~1.4 months of supply while Coeur d’Alene offers ~2.6 months.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                100<span>%</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Buyer-Side Representation</p>
              <p className="ed-monumental-copy">
                Registering with Shirin before your first builder model-home visit gives you independent advocacy at no added builder base-price markup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BuyersFitClient />

      {/* 2-Tab Buyer's-Side Concierge & Pre-Tour Listing Sanity-Check (#hand-picked-list) */}
      <section
        style={{
          padding: '72px 0 24px',
          background: 'var(--alabaster)',
          borderBottom: '1px solid var(--hairline)',
        }}
        aria-label="Pre-tour listing sanity check and custom MLS match pull"
      >
        <div className="ed-container" style={{ maxWidth: '1040px' }}>
          <HandPickedListCard variant="relocation-custom" sourcePath="/buyers" />
        </div>
      </section>

      {/* Quiet Hairline Buyer FAQs */}
      <section style={{ padding: '96px 0', background: 'var(--alabaster)' }} id="faq" aria-labelledby="buyers-faq-title">
        <div className="ed-container ed-faq-layout">
          <div>
            <p className="ed-eyebrow">Common Questions</p>
            <h2 id="buyers-faq-title" style={{ fontSize: 'clamp(34px, 3.4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.03em', marginTop: '14px', color: 'var(--pine)' }}>
              Buyer questions, <em style={{ color: 'var(--bronze)' }}>answered clearly.</em>
            </h2>
            <p style={{ margin: '18px 0 28px', fontSize: '15px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
              Straightforward answers on representation, compensation, and how the North Idaho market really works.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <Link className="ed-btn-outline-pine" href="/articles">
                Browse All Buyer Guides <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <FaqAccordion items={BUYER_FAQS} />
        </div>
      </section>

      {/* Sunset Closing Band */}
      <section className="ed-closing-band" aria-labelledby="buyers-closing-title">
        <Image className="ed-closing-photo" src="/images/field-guide/sunset-marina-clear-2048.webp" alt="Calm sunset reflection over Lake Coeur d'Alene" fill sizes="100vw" />
        <div className="ed-closing-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-closing-inner">
            <p className="ed-eyebrow ed-eyebrow-light">Ready to Buy</p>
            <h2 id="buyers-closing-title">
              Let’s talk about <em>buying.</em>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '16px', lineHeight: 1.72, color: 'rgba(250,247,242,0.88)' }}>
              Whether you have early questions about the market or you’re ready to start touring — reach out. No pressure, no pitch, just honest local guidance.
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
