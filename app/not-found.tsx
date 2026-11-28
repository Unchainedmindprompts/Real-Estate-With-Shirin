import Link from 'next/link'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'

export default function NotFound() {
  return (
    <div className="ed-page">
      <section className="ed-forest-hero" style={{ padding: '150px 0 88px' }}>
        <div className="ed-hero-backdrop" aria-hidden="true" />
        <div className="ed-container" style={{ position: 'relative', maxWidth: '880px' }}>
          <p className="ed-eyebrow ed-eyebrow-light">404 · Page Not Found</p>
          <h1 style={{ marginTop: '18px', fontSize: 'clamp(40px, 5vw, 66px)' }}>
            That page moved — let’s get you back to <em>North Idaho.</em>
          </h1>
          <p className="ed-hero-lead" style={{ maxWidth: '640px' }}>
            The link you followed doesn’t match an active page on Real Estate With Shirin. Choose one of our main guides below, or reach out to Shirin directly.
          </p>
          <div style={{ marginTop: '32px', display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            <Link href="/" className="ed-btn-alabaster">
              Return Home →
            </Link>
            <Link href="/contact" className="ed-link-light" style={{ alignSelf: 'center', marginLeft: '8px' }}>
              Contact Shirin ↗
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '72px 0 96px', background: 'var(--alabaster)' }}>
        <div className="ed-container" style={{ maxWidth: '1080px' }}>
          <p className="ed-eyebrow">Popular Destinations</p>
          <div
            style={{
              marginTop: '28px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '24px',
            }}
          >
            {[
              {
                tag: '01 · Buying',
                title: 'Buying in North Idaho',
                desc: 'Town-by-town guidance, remote walkthroughs, wells vs. city water, and buyer representation.',
                href: '/buyers',
              },
              {
                tag: '02 · New Construction',
                title: 'Post Falls New Builds',
                desc: 'All 10 verified Post Falls communities, 7 builders, 55+ Trutina cottages, and RV-garage pockets.',
                href: '/areas/post-falls-idaho/new-construction',
              },
              {
                tag: '03 · Research Library',
                title: 'North Idaho Buyer Guides',
                desc: 'Data-backed guides on property taxes, snow zones, commutes, schools, and relocation.',
                href: '/articles',
              },
              {
                tag: '04 · Selling',
                title: 'Selling Your Home',
                desc: 'Closed-sale pricing strategy, 4K editorial presentation, and out-of-state buyer reach.',
                href: '/sellers',
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '18px',
                  padding: '28px 26px',
                  background: 'var(--alabaster-card)',
                  border: '1px solid var(--hairline)',
                }}
              >
                <div>
                  <p style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--bronze)' }}>
                    {card.tag}
                  </p>
                  <h2 style={{ marginTop: '10px', fontSize: '26px', lineHeight: 1.18, color: 'var(--pine)' }}>
                    {card.title}
                  </h2>
                  <p style={{ marginTop: '10px', fontSize: '14px', lineHeight: 1.68, color: 'var(--ink-muted)' }}>
                    {card.desc}
                  </p>
                </div>
                <span className="ed-link-underlined" style={{ alignSelf: 'flex-start' }}>
                  Explore →
                </span>
              </Link>
            ))}
          </div>

          <p style={{ marginTop: '40px', fontSize: '14px', color: 'var(--ink-muted)' }}>
            Need something specific? Call Shirin directly at{' '}
            <a href={PHONE_HREF} style={{ textDecoration: 'underline', color: 'var(--pine)' }}>{PHONE_DISPLAY}</a> or email{' '}
            <a href={`mailto:${EMAIL}`} style={{ textDecoration: 'underline', color: 'var(--pine)' }}>{EMAIL}</a>.
          </p>
        </div>
      </section>
    </div>
  )
}
