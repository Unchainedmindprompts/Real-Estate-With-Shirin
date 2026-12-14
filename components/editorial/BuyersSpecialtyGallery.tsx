'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const COLLECTIONS = [
  {
    num: '01',
    tag: '10 Active Builders',
    title: 'New Construction & Specs',
    desc: 'Compare 2026 quick-move-in specs, sod & fence inclusions, and builder incentives across Post Falls, Rathdrum, Hayden, CdA, and Sandpoint.',
    href: '/new-construction-directory',
    cta: 'Explore New Construction',
    image: '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
    alt: 'Mountain-modern single-level new construction home in Rathdrum, Idaho',
  },
  {
    num: '02',
    tag: 'Tape-Measured On Site',
    title: 'RV Garage & Shop Homes',
    desc: 'Real drywall-to-door clearances, 12-ft vs. 14-ft doors, and Sprinter fit-test videos portals cannot filter.',
    href: '/rv-garage-directory',
    cta: 'Open RV & Shop Directory',
    image: '/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp',
    alt: 'Shirin Abplanalp standing in front of a high-roof Sprinter inside a heated North Idaho RV garage',
  },
  {
    num: '03',
    tag: 'SRES® Curated · 12 Options',
    title: '55+ & Single-Level Living',
    desc: 'Compare Trutina 55+, Coeur d’Alene 55+ enclaves, zero-step HOA cottages, and all-ages single-level ranchers near Kootenai Health.',
    href: '/55-plus-single-level-directory',
    cta: 'Explore 55+ & Single-Level',
    image: '/images/atlas-trossicks-fit-test/11530-woolridge-waterfall-quartz-kitchen-double-ovens.webp',
    alt: 'Sunlit single-level waterfall quartz kitchen and open great room',
  },
  {
    num: '04',
    tag: '5 North Idaho Towns',
    title: 'Lake, Prairie & Town Guides',
    desc: 'Honest neighborhood reads on Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint before you tour.',
    href: '/areas',
    cta: 'Compare All 5 Communities',
    image: '/images/field-guide/waterfront-homes.webp',
    alt: 'Custom North Idaho waterfront homes along clear lake water and timbered hills',
  },
] as const

export default function BuyersSpecialtyGallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      id="collections"
      style={{ scrollMarginTop: '88px' }}
      className="ed-expand-section"
      aria-labelledby="collections-title"
    >
      <div className="ed-container">
        <div className="ed-section-header">
          <div>
            <p className="ed-eyebrow">Curated Search Collections</p>
            <h2 id="collections-title">
              Where portals go blind, <em>we measure on site.</em>
            </h2>
          </div>
          <p style={{ maxWidth: '44ch', fontSize: '15px', lineHeight: 1.72, color: 'var(--ink-muted)' }}>
            Skip broken Zillow checkboxes. Hover or select any collection below to explore Shirin’s field-verified directories and neighborhood guides.
          </p>
        </div>
      </div>

      <div className="ed-expand-rail" role="list">
        {COLLECTIONS.map((item, idx) => {
          const isActive = activeIndex === idx
          return (
            <Link
              key={item.href}
              href={item.href}
              role="listitem"
              className="ed-expand-panel"
              data-active={isActive ? 'true' : 'false'}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
            >
              <Image
                className="ed-expand-photo"
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 1020px) 50vw, 42vw"
              />
              <div className="ed-expand-scrim" aria-hidden="true" />

              <div className="ed-expand-top">
                <span className="ed-expand-num">{item.num}</span>
                <span className="ed-expand-tag">{item.tag}</span>
              </div>

              <div className="ed-expand-bottom">
                <span className="ed-expand-bar" aria-hidden="true" />
                <h3 className="ed-expand-title">{item.title}</h3>
                <p className="ed-expand-desc">{item.desc}</p>
                <span className="ed-expand-cta">
                  {item.cta} <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="ed-expand-foot">
        <div className="ed-container ed-expand-foot-inner">
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--bronze-light)' }}>
            Direct Local Shortcuts
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 28px', alignItems: 'center' }}>
            <Link className="ed-link-light" href="/areas/post-falls-idaho/new-construction">
              Post Falls 10-Community Builder Hub <span aria-hidden="true">→</span>
            </Link>
            <Link className="ed-link-light" href="/post-falls-realtor">
              Post Falls REALTOR® Hub <span aria-hidden="true">→</span>
            </Link>
            <a
              className="ed-link-light"
              href="https://shirinabplanalp.jacklinrealestate.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Search Live MLS Listings <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
