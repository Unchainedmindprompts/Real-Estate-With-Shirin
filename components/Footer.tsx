'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  AGENT_NAME,
  BRAND_NAME,
  BROKERAGE_NAME,
  BROKERAGE_PHONE,
  BROKERAGE_PHONE_DISPLAY,
  BROKERAGE_STREET,
  BROKERAGE_CITY,
  BROKERAGE_STATE,
  BROKERAGE_POSTAL_CODE,
  BHHS_FRANCHISEE_DISCLOSURE,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LINKS,
  YOUTUBE_HANDLE,
  YOUTUBE_URL,
} from '@/lib/business'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1C1A17' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 pb-12" style={{ borderBottom: '1px solid #2C2A27' }}>
          {/* Brand */}
          <div className="lg:max-w-xs">
            <div className="mb-5">
              <Link href="/" aria-label={`${BRAND_NAME} — Home`} className="inline-flex items-center gap-3.5 group">
                <svg className="w-12 h-12 shrink-0" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                  <rect x="1" y="1" width="54" height="54" stroke="rgba(247,244,238,0.28)" strokeWidth="1" />
                  <path d="M11 23L28 11l17 12" stroke="#C5AA7A" strokeWidth="1.2" />
                  <text x="28" y="39" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="20" fontWeight="500" fill="#F7F4EE" letterSpacing="1.5">RS</text>
                </svg>
                <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '23px', color: '#FAF7F1', lineHeight: 1.15 }}>
                  Real Estate with Shirin
                </span>
              </Link>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Licensed REALTOR® serving Post Falls, Coeur d&apos;Alene, and North Idaho
            </p>
            <div className="mt-5">
              <Image
                src="/images/bhhs-jacklin-logo-white.png"
                alt={BROKERAGE_NAME}
                width={200}
                height={38}
                className="object-contain opacity-90"
                style={{ width: 'auto', height: '38px' }}
              />
            </div>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div>
              <p className="text-xs uppercase font-semibold tracking-widest mb-4" style={{ color: '#C4842A', fontFamily: "'DM Sans', system-ui, sans-serif", letterSpacing: '0.15em' }}>Navigate</p>
              <ul className="space-y-2">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'Buy', href: '/buyers' },
                  { label: 'Sell', href: '/sellers' },
                  { label: 'About', href: '/about' },
                  { label: 'Articles', href: '/articles' },
                  { label: 'Videos', href: '/videos' },
                  { label: 'Contact', href: '/contact' },
                  { label: 'Privacy & Disclosures', href: '/privacy' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase font-semibold tracking-widest mb-4" style={{ color: '#C4842A', fontFamily: "'DM Sans', system-ui, sans-serif", letterSpacing: '0.15em' }}>Services</p>
              <ul className="space-y-2">
                {[
                  { label: 'Post Falls REALTOR®', href: '/post-falls-realtor' },
                  { label: 'Verified New Construction Directory', href: '/new-construction-directory' },
                  { label: 'Verified RV Garage & Shop Directory', href: '/rv-garage-directory' },
                  { label: 'Verified 55+ & Single-Level Directory', href: '/55-plus-single-level-directory' },
                  { label: 'Buyers', href: '/buyers' },
                  { label: 'Post Falls New Construction Homes', href: '/areas/post-falls-idaho/new-construction' },
                  { label: 'Sellers', href: '/sellers' },
                  { label: 'Relocation', href: '/relocating-to-north-idaho' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase font-semibold tracking-widest mb-4" style={{ color: '#C4842A', fontFamily: "'DM Sans', system-ui, sans-serif", letterSpacing: '0.15em' }}>Service Areas</p>
              <ul className="space-y-2">
                {SERVICE_AREA_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase font-semibold tracking-widest mb-4" style={{ color: '#C4842A', fontFamily: "'DM Sans', system-ui, sans-serif", letterSpacing: '0.15em' }}>Contact</p>
              <ul className="space-y-2">
                <li>
                  <p className="text-sm font-semibold" style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}>{AGENT_NAME}</p>
                </li>
                <li>
                  <a
                    href={PHONE_HREF}
                    className="text-sm transition-colors"
                    style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                  >
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm transition-colors"
                    style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                  >
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors"
                    style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                  >
                    Instagram · {INSTAGRAM_HANDLE}
                  </a>
                </li>
                <li>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors"
                    style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C4842A')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#C4BDB4')}
                  >
                    YouTube · {YOUTUBE_HANDLE}
                  </a>
                </li>
                <li className="text-sm" style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                  {BROKERAGE_STREET}<br />
                  {BROKERAGE_CITY}, {BROKERAGE_STATE} {BROKERAGE_POSTAL_CODE}
                </li>
                <li className="text-xs pt-0.5" style={{ color: '#A8A199', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                  Brokerage Office:{' '}
                  <a
                    href={`tel:${BROKERAGE_PHONE.replace(/-/g, '')}`}
                    className="transition-colors hover:underline"
                    style={{ color: '#C4BDB4' }}
                  >
                    {BROKERAGE_PHONE_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-xs text-center lg:text-left" style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            © 2026 {BRAND_NAME} · {AGENT_NAME} · Licensed REALTOR® · {BROKERAGE_NAME} · {LICENSE_SHORT_LABEL}
          </p>
          <p className="text-xs" style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            Helping North Idaho buyers and sellers find their perfect home ·{' '}
            <Link href="/privacy" className="underline underline-offset-2 hover:opacity-80">
              Privacy &amp; Disclosures
            </Link>
          </p>
          <p className="text-xs" style={{ color: '#C4BDB4', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            Website by{' '}
            <a href="https://www.kodecite.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-80">
              Kodecite
            </a>
          </p>
        </div>

        {/* BHHS franchisee disclaimer — required by Berkshire Hathaway HomeServices for franchisees */}
        <div className="pt-8 mt-2 flex justify-center" style={{ borderTop: '1px solid #2C2A27' }}>
          <Image
            src="/images/bhhs-franchisee-disclaimer.png"
            alt={BHHS_FRANCHISEE_DISCLOSURE}
            width={1737}
            height={193}
            className="object-contain"
            style={{ width: '100%', maxWidth: '960px', height: 'auto' }}
          />
        </div>
      </div>
    </footer>
  )
}
