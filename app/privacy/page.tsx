import Link from 'next/link'
import { heroMetadata, riverfrontCard } from '@/lib/hero-share'
import {
  AGENT_NAME,
  AGENT_DESIGNATION_FULL,
  BASE_URL,
  BHHS_FRANCHISEE_DISCLOSURE,
  BRAND_NAME,
  BROKERAGE_ADDRESS_LINE,
  BROKERAGE_NAME,
  BROKERAGE_PHONE_DISPLAY,
  BROKERAGE_PHONE,
  EMAIL,
  KVCORE_URL,
  LICENSE_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import { BUSINESS_ID, WEBSITE_ID, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'

const PAGE_PATH = '/privacy'
const PAGE_URL = `${BASE_URL}${PAGE_PATH}`
const PAGE_TITLE = 'Privacy Policy & Real Estate Disclosures | Real Estate With Shirin'
const PAGE_DESCRIPTION =
  'Plain-English privacy policy, BHHS Jacklin Real Estate independent franchisee notice, Idaho Real Estate Commission agency disclosure, Fair Housing commitment, and MLS data disclaimers.'

export const metadata = heroMetadata(PAGE_PATH, PAGE_TITLE, PAGE_DESCRIPTION, riverfrontCard)

export default function PrivacyPage() {
  const webPageNode = {
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    inLanguage: 'en-US',
  }

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Privacy & Disclosures', item: PAGE_URL },
    ],
  }

  return (
    <div className="ed-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph([webPageNode, breadcrumbNode])) }}
      />

      <section className="ed-forest-hero" style={{ paddingBottom: '64px' }}>
        <div className="ed-hero-backdrop" aria-hidden="true" />
        <div className="ed-container" style={{ position: 'relative', maxWidth: '940px' }}>
          <p className="ed-eyebrow ed-eyebrow-light">Privacy Policy &amp; Brokerage Disclosures</p>
          <h1 style={{ marginTop: '18px', fontSize: 'clamp(38px, 4.6vw, 62px)' }}>
            Plain-English privacy &amp; <em>North Idaho disclosures.</em>
          </h1>
          <p className="ed-hero-lead" style={{ maxWidth: '720px' }}>
            How {BRAND_NAME} handles buyer and seller inquiries, along with our required Idaho real estate licensing, agency, Fair Housing, franchisee, and Coeur d’Alene MLS notices.
          </p>
          <p style={{ marginTop: '16px', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bronze-light)' }}>
            Updated November 2026
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 0 96px', background: 'var(--alabaster)' }}>
        <div className="ed-container" style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '44px' }}>
          <article style={{ borderBottom: '1px solid var(--hairline)', paddingBottom: '36px' }}>
            <p className="ed-eyebrow">01 · Practice &amp; Licensing Identity</p>
            <h2 style={{ fontSize: 'clamp(28px, 2.6vw, 36px)', marginTop: '10px', color: 'var(--pine)' }}>
              Who operates realestatewithshirin.com
            </h2>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              <strong>{BRAND_NAME}</strong> (<Link href="/" style={{ textDecoration: 'underline', color: 'var(--pine)' }}>{BASE_URL}</Link>) is the customer-facing real estate website of <strong>{AGENT_NAME}</strong>, Licensed REALTOR® and {AGENT_DESIGNATION_FULL}, holding <strong>{LICENSE_LABEL}</strong> and affiliated with <strong>{BROKERAGE_NAME}</strong> at {BROKERAGE_ADDRESS_LINE}. Direct inquiries go to Shirin at{' '}
              <a href={PHONE_HREF} style={{ textDecoration: 'underline', color: 'var(--pine)' }}>{PHONE_DISPLAY}</a> or{' '}
              <a href={`mailto:${EMAIL}`} style={{ textDecoration: 'underline', color: 'var(--pine)' }}>{EMAIL}</a>{' '}
              (Brokerage Office:{' '}
              <a href={`tel:${BROKERAGE_PHONE.replace(/-/g, '')}`} style={{ textDecoration: 'underline', color: 'var(--pine)' }}>{BROKERAGE_PHONE_DISPLAY}</a>).
            </p>
          </article>

          <article style={{ borderBottom: '1px solid var(--hairline)', paddingBottom: '36px' }}>
            <p className="ed-eyebrow">02 · Buyer &amp; Seller Inquiry Privacy</p>
            <h2 style={{ fontSize: 'clamp(28px, 2.6vw, 36px)', marginTop: '10px', color: 'var(--pine)' }}>
              Information you choose to share — and zero lead resale
            </h2>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              You can read every North Idaho community guide, relocation resource, and machine-readable discovery file on this website without creating an account or submitting personal information. When you submit an inquiry on <Link href="/contact" style={{ textDecoration: 'underline', color: 'var(--pine)' }}>/contact</Link> or request a local home valuation on <Link href="/sellers" style={{ textDecoration: 'underline', color: 'var(--pine)' }}>/sellers</Link>, we collect only the details you provide: your name, your preferred reply phone number or email address, how Shirin can help, and any property address, timeline, or questions you include.
            </p>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              <strong>No lead resale or automated spam:</strong> Your contact information is used solely for {AGENT_NAME} to review your request, prepare relevant North Idaho market context, and follow up with you personally. {BRAND_NAME} never sells, rents, or syndicates buyer or seller inquiries to third-party lead brokers, portal call centers, or outside marketing lists. Email or call anytime to request updates or deletion of prior inquiry correspondence.
            </p>
          </article>

          <article style={{ borderBottom: '1px solid var(--hairline)', paddingBottom: '36px' }}>
            <p className="ed-eyebrow">03 · Hosting, Delivery &amp; AI Assistants</p>
            <h2 style={{ fontSize: 'clamp(28px, 2.6vw, 36px)', marginTop: '10px', color: 'var(--pine)' }}>
              Technical infrastructure and automated requests
            </h2>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              This website is hosted on Vercel and delivers form submissions via transactional email infrastructure (Resend) directly to Shirin’s inbox. Standard server request metadata (such as IP address, path, and user-agent headers) is processed transiently to serve pages, cache assets, and enforce anti-abuse rate limits. When you follow external MLS search links to <a href={KVCORE_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'var(--pine)' }}>shirinabplanalp.jacklinrealestate.com</a>, your saved searches and portal account are governed by {BROKERAGE_NAME}’s MLS portal terms.
            </p>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              Public pages support Markdown content negotiation (<code>Accept: text/markdown</code>), <code>/llms.txt</code>, and Schema.org JSON-LD so search engines and customer AI assistants can verify public facts accurately. AI assistants may submit an inquiry form only when explicitly authorized by the user using that user’s genuine contact details. Submitting a form requests human follow-up and does not book a confirmed appointment.
            </p>
          </article>

          <article style={{ borderBottom: '1px solid var(--hairline)', paddingBottom: '36px' }}>
            <p className="ed-eyebrow">04 · Idaho Real Estate Commission Notice</p>
            <h2 style={{ fontSize: 'clamp(28px, 2.6vw, 36px)', marginTop: '10px', color: 'var(--pine)' }}>
              Idaho agency disclosure &amp; representation boundaries
            </h2>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              Under Idaho real estate law (Idaho Code § 54-2085), licensed Idaho real estate professionals provide consumers with the official <strong>Idaho Real Estate Commission (IREC) Agency Disclosure Brochure</strong> (“The Blue Brochure”) at the first substantial business contact to explain the duties owed to customers versus represented clients. Reading articles on this website, downloading guides, or sending an initial web or phone inquiry does <strong>not</strong> create a brokerage agency relationship, buyer representation agreement, or listing contract; formal client representation begins only after mutual execution of a written Idaho brokerage representation agreement.
            </p>
          </article>

          <article style={{ borderBottom: '1px solid var(--hairline)', paddingBottom: '36px' }}>
            <p className="ed-eyebrow">05 · Franchisee, Fair Housing &amp; MLS Disclaimers</p>
            <h2 style={{ fontSize: 'clamp(28px, 2.6vw, 36px)', marginTop: '10px', color: 'var(--pine)' }}>
              Equal Housing Opportunity, BHHS franchisee &amp; MLS data accuracy
            </h2>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              <strong>Independent Franchisee Notice:</strong> {BROKERAGE_NAME} is an independently owned and operated franchisee of BHH Affiliates, LLC. {BHHS_FRANCHISEE_DISCLOSURE}
            </p>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              <strong>Fair Housing Commitment:</strong> {BRAND_NAME} and {BROKERAGE_NAME} fully support the principles of the Federal Fair Housing Act (Title VIII of the Civil Rights Act of 1968, as amended), the Idaho Fair Housing laws, and the National Association of REALTORS® Code of Ethics. We provide equal professional service without regard to race, color, religion, sex, handicap/disability, familial status, national origin, sexual orientation, or gender identity.
            </p>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>
              <strong>Coeur d’Alene MLS / IDX &amp; Editorial Data Disclaimer:</strong> Community price bands, builder specifications, property tax summaries, snow/climate figures, and MLS listing references on this site are compiled from public records, builder releases, and the Coeur d’Alene Multiple Listing Service as of the verification dates noted on each page. All information is deemed reliable for general consumer education, is not guaranteed, and is subject to prior sale, price change, HOA/CC&amp;R amendment, or withdrawal without notice. Buyers and sellers should independently verify square footage, lot lines, water/septic permits, school district boundaries, and tax assessments during transaction due diligence, and consult qualified legal, tax, or inspection professionals for specialized advice.
            </p>
          </article>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '4px' }}>
            <Link href="/contact" className="ed-btn-pine">
              Questions? Contact Shirin ↗
            </Link>
            <Link href="/about" className="ed-link-underlined">
              Read Shirin’s Background &amp; Credentials →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
