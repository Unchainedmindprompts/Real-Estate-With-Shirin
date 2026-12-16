import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import {
  AGENT_AUTHOR_STUB,
  BRAND_PUBLISHER_STUB,
  jsonLdGraph,
  placeStub,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { BROKERAGE_NAME, EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/lake-house-1604c7e6df.jpg'

const sources = [
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2085 (Brokerage Representation & Written Agency Disclosure Duties)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2088 (Assigned Agency — Designating Separate Individual Licensees Within a Brokerage to Represent Buyer and Seller Respectively)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 63-317 (Occupancy Tax — Pro-Rated Property Tax Assessment on Newly Constructed Residential Improvements From First Occupancy Date)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH03/SECT63-317/',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 63-602G (Idaho Homeowner’s Property Tax Exemption — Exempting 50% of Assessed Value up to $125,000 on a Primary Residence and up to One Acre)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH06/SECT63-602G/',
  },
  {
    label:
      'Kootenai County Community Development — Residential Building Plan Review & Inspection Submittal Checklist (Unincorporated Kootenai County Structural & Site Plan Review)',
    url: 'https://www.kcgov.us/DocumentCenter/View/26392/Residential-Building-Plan-Review-Submittal-Checklist-PDF',
  },
  {
    label:
      'Bonner County Planning Department — Building Location Permits (BLP) & Unincorporated Structural Code Scope',
    url: 'https://www.bonnercountyid.gov/departments/Planning/building-location-permits',
  },
  {
    label:
      'Idaho Division of Occupational and Professional Licenses (DOPL) — Building, Construction and Real Estate Bureau (State Electrical, Plumbing & HVAC Trade Permits and Inspections)',
    url: 'https://dopl.idaho.gov/bcs/',
  },
  {
    label:
      'Idaho Department of Health and Welfare — Kootenai & Bonner County EPA Radon Zone 1 Indoor Radon Testing & Mitigation Guidance',
    url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
  },
]

export const metadata: Metadata = {
  title:
    'How to Buy New Construction in North Idaho (2026–2027): Visit #1, Builder Contracts, Inspections & Year-2 Taxes',
  description:
    'Step-by-step North Idaho new-build buyer protection guide: Idaho § 54-2085 & § 54-2088 Visit #1 representation, builder contracts vs. RE-21, Kootenai vs. Bonner inspections, EPA Zone 1 radon & § 63-317 Year-2 occupancy tax.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Buying New Construction in North Idaho: Visit #1 Rules, Builder Contracts, Inspections & Avoiding Year-2 Tax Shock',
    description:
      'Everything a North Idaho new-home buyer should know before stepping into a model home — from Idaho Assigned Agency and builder contract clauses to 11-month warranty inspections and occupancy tax.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-15T16:00:00-08:00',
    modifiedTime: '2026-12-15T16:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Modern North Idaho home exterior in Kootenai County',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Buy New Construction in North Idaho: Visit #1, Contracts, Inspections & Year-2 Taxes',
    description:
      'Step-by-step protection checklist covering Visit #1 registration, builder contracts vs. Idaho RE-21, Kootenai vs. Bonner inspections, and Idaho occupancy tax.',
    images: [ogImageUrl],
  },
}

const contractComparisonRows = [
  {
    clause: '1. Earnest Money & Upgrade Deposits',
    idahoRe21:
      'Typically 1%–3% held in neutral title/brokerage trust; refundable during inspection & financing contingency deadlines',
    builderContract:
      'Often splits earnest money from design-studio or structural option deposits (10%–50% of upgrades), which many builder forms mark non-refundable once materials are ordered',
  },
  {
    clause: '2. Third-Party Inspection Rights',
    idahoRe21:
      'Broad buyer inspection contingency allowing full negotiation, repair requests, or cancellation within the agreed inspection window',
    builderContract:
      'Usually restricts independent inspectors to specific milestone windows (pre-drywall & pre-closing) and limits remedies to code/builder-standard defects rather than open price renegotiation',
  },
  {
    clause: '3. Appraisal & Financing Contingencies',
    idahoRe21:
      'Standard financing and appraisal protection if the property appraises below contract price',
    builderContract:
      'Frequently ties appraisal or closing-credit incentives to applying with the builder’s affiliated lender within 3–5 days of signing and capping appraisal-gap liability',
  },
  {
    clause: '4. Completion Dates & Winter Delays',
    idahoRe21:
      'Fixed closing calendar date; any extension requires mutual written addendum signed by both parties',
    builderContract:
      'Estimated target window only — builders routinely reserve 12 to 24 months to complete construction with automatic extensions for North Idaho winter freeze, supply, or utility delays',
  },
  {
    clause: '5. Allowances & Change Orders',
    idahoRe21:
      'Not applicable — you are buying existing improvements visible during your showing',
    builderContract:
      'Post-signing changes often carry administrative fees ($250–$500+ per change order) plus full upfront cash payment; custom build “allowances” bill overages directly to the buyer',
  },
  {
    clause: '6. Post-Closing Defect & Warranty Rules',
    idahoRe21:
      'Sold in existing condition post-closing outside statutory seller property disclosure duties',
    builderContract:
      'Governed by the builder’s limited warranty (commonly 1-yr workmanship / 2-yr systems / 10-yr structural) plus mandatory arbitration clauses waiving standard courtroom litigation',
  },
]

const inspectionJurisdictionRows = [
  {
    jurisdiction: 'Incorporated Cities (Post Falls, Coeur d’Alene, Hayden, Rathdrum, Sandpoint)',
    municipalScope:
      'Full municipal plan review + city building code milestone inspections (footings, framing, rough-ins, insulation, final occupancy)',
    buyerAction:
      'Hire an independent inspector at Pre-Drywall (before insulation hides framing/plumbing), Final Walkthrough, and Month 11 + run an EPA Zone 1 radon test',
  },
  {
    jurisdiction: 'Unincorporated Kootenai County',
    municipalScope:
      'Full county residential building plan review & structural/code inspections through Kootenai County Community Development + Panhandle Health septic',
    buyerAction:
      'Verify county final inspection sign-off, well-flow / water-quality test, septic as-built map, independent pre-closing inspection, and indoor radon test',
  },
  {
    jurisdiction: 'Unincorporated Bonner County (Outside Sandpoint / Ponderay / Dover City Limits)',
    municipalScope:
      'Bonner County issues a Building Location Permit (BLP) checking setbacks/siting only — NO county structural framing inspection; State of Idaho DOPL inspects electrical, plumbing & HVAC trades',
    buyerAction:
      'Mandatory independent structural / framing / roof snow-load engineering verification before drywall + State DOPL trade sign-offs, well/septic checks & radon test',
  },
]

const faqs = [
  {
    q: 'Why should I connect with my own buyer’s agent before my very first North Idaho model-home visit?',
    a: 'Under Idaho Code § 54-2085, the sales agents inside a model home represent the builder, and most North Idaho builders require your buyer’s agent to introduce or accompany you on Visit #1 before you sign a guest tablet or web form. Reaching out to me beforehand preserves your option to have dedicated buyer-side representation at no added builder-price markup — and asking a question never locks you into an agency contract.',
  },
  {
    q: 'How does Assigned Agency work if BHHS Jacklin Real Estate lists the new-home community I like?',
    a: 'Several prominent North Idaho communities — including Hayden Homes at Crown Reserve in Post Falls, D.R. Horton at Pinewood in Coeur d’Alene, and Wyoming Estates in Hayden — are listed through Berkshire Hathaway HomeServices Jacklin Real Estate. Under Idaho Code § 54-2088 (Assigned Agency), our brokerage assigns a separate, dedicated agent — me — exclusively to represent your side as the buyer while the community listing team represents the builder.',
  },
  {
    q: 'How are North Idaho builder contracts different from the standard Idaho RE-21 purchase contract?',
    a: 'Most production builders write offers on their own proprietary 15- to 40-page builder agreements rather than the standard Idaho REALTORS® RE-21 form. Builder contracts commonly make upgrade deposits non-refundable, give the builder broad leeway on winter completion dates, restrict third-party inspection windows, and include mandatory arbitration clauses — so we review every addendum line by line before you sign.',
  },
  {
    q: 'How do unincorporated Bonner County building permits differ from Kootenai County and city new builds?',
    a: 'Inside Post Falls, Coeur d’Alene, Hayden, Rathdrum, Sandpoint, and unincorporated Kootenai County, municipal or county building inspectors check structural framing and code compliance. In unincorporated Bonner County, however, the county issues a Building Location Permit for setbacks without county structural framing inspections (while State DOPL inspects electrical, plumbing, and HVAC trades) — making independent third-party framing and snow-load inspections doubly important.',
  },
  {
    q: 'Why do Year-2 property taxes and monthly mortgage payments jump on so many brand-new Idaho homes?',
    a: 'In Year 1, lenders frequently set up your monthly tax escrow using the county’s prior assessment on the bare dirt lot. Once you move in, Idaho assesses pro-rated Occupancy Tax on the finished house from your occupancy date under Idaho Code § 63-317, triggering an escrow shortage in Year 2 if your lender under-collected. I help your lender budget full improved taxes upfront and remind you to file your $125,000 Homeowner’s Exemption (Idaho Code § 63-602G) right after closing.',
  },
  {
    q: 'When are the three best times to inspect a brand-new home in North Idaho?',
    a: 'First, at Pre-Drywall (after framing, roof, windows, electrical, and plumbing rough-ins are up, before insulation covers the walls). Second, 5 to 7 days before your Final Builder Orientation so punch-list, grading, and attic-insulation items are fixed before closing. Third, at Month 11 — pairing a full independent warranty inspection with a winter EPA Zone 1 radon test before your 1-year workmanship warranty expires.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'How to Buy New Construction in North Idaho (2026–2027): Visit #1, Builder Contracts, Inspections & Year-2 Taxes',
  description:
    'Step-by-step North Idaho new-construction buyer protection guide covering Idaho Code § 54-2085 & § 54-2088 Visit #1 representation, builder contracts vs. Idaho RE-21, Kootenai vs. Bonner County permit & inspection rules, EPA Zone 1 radon, and Idaho Code § 63-317 occupancy taxes.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-15T16:00:00-08:00',
  dateModified: '2026-12-15T16:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'buying new construction North Idaho',
    'Idaho occupancy tax new construction Year 2 escrow jump',
    'builder contract vs RE-21 Idaho',
    '11 month builder warranty inspection North Idaho',
    'Visit 1 model home registration Idaho buyer agent',
  ],
  articleSection: 'New Construction',
  wordCount: 2800,
  about: [placeStub('postFalls'), placeStub('coeurDalene'), placeStub('hayden'), placeStub('rathdrum'), placeStub('sandpoint'), placeStub('kootenai'), placeStub('bonner')],
  spatialCoverage: placeStub('northIdaho'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2085 — Brokerage Representation & Agency Disclosure',
      legislationIdentifier: 'Idaho Code § 54-2085',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2088 — Assigned Agency Representation',
      legislationIdentifier: 'Idaho Code § 54-2088',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-317 — Occupancy Tax on Newly Constructed Improvements',
      legislationIdentifier: 'Idaho Code § 63-317',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH03/SECT63-317/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-602G — Idaho Homeowner’s Property Tax Exemption ($125,000 Cap)',
      legislationIdentifier: 'Idaho Code § 63-602G',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH06/SECT63-602G/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/DocumentCenter/View/26392/Residential-Building-Plan-Review-Submittal-Checklist-PDF',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Bonner County Planning Department',
      url: 'https://www.bonnercountyid.gov/departments/Planning/building-location-permits',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Division of Occupational and Professional Licenses (DOPL)',
      url: 'https://dopl.idaho.gov/bcs/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Department of Health and Welfare',
      url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
    },
  ],
  citation: sources.map((s) => ({ '@type': 'WebPage', name: s.label, url: s.url })),
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${articleUrl}#faq`,
  isPartOf: { '@id': `${articleUrl}#article` },
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${articleUrl}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.realestatewithshirin.com' },
    { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.realestatewithshirin.com/articles' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'How to Buy New Construction in North Idaho',
      item: articleUrl,
    },
  ],
}

export default function HowToBuyNewConstructionNorthIdahoGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      {/* Editorial Header */}
      <section className="bg-[#F5EFE6] pt-36 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <nav className="text-sm text-[#66605A] mb-6 font-dm-sans" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#8B5416] transition-colors">
              Home
            </Link>
            <span className="mx-2">·</span>
            <Link href="/articles" className="hover:text-[#8B5416] transition-colors">
              Articles
            </Link>
            <span className="mx-2">·</span>
            <Link href="/new-construction-directory" className="hover:text-[#8B5416] transition-colors">
              New Construction Directory
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">New-Build Buyer Protection Guide</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              North Idaho New-Build Playbook · Visit #1 to Month-11 Warranty
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">13 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 15, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            How to Buy New Construction in North Idaho: Visit #1 Rules, Builder Contracts, Inspections &amp; Year-2 Taxes
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Buying a brand-new home in Post Falls, Coeur d’Alene, Hayden, Rathdrum, or Sandpoint feels wonderfully straightforward while you’re standing in a staged model kitchen — until you hit a 30-page builder contract, an unincorporated county permit quirk, or a surprise Year-2 mortgage escrow jump caused by Idaho’s occupancy tax. Here is the calm, step-by-step checklist I walk through with my own buyers from Visit #1 all the way to your 11-month warranty check.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, North Idaho REALTOR and SRES at BHHS Jacklin Real Estate"
                className="w-11 h-11 rounded-full object-cover"
                width={44}
                height={44}
                sizes="44px"
              />
              <div>
                <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">
                  Shirin Abplanalp, SRES®
                </p>
                <p className="font-dm-sans text-xs text-[#66605A]">
                  Post Falls Resident · REALTOR® &amp; SRES® · {BROKERAGE_NAME} · {LICENSE_SHORT_LABEL}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/new-construction-directory"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Browse All 12 Audited Specs →
              </Link>
              <a
                href="#hand-picked-list"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Ask Me Before Visiting ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Metric Dark Summary Bar */}
      <section className="bg-[#1C1A17] py-8 border-t border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">Visit #1</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Courtesy Registration
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Idaho Code § 54-2085 &amp; § 54-2088
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">3 Stages</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Independent Inspections
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Pre-Drywall · Final · Month 11 + Radon
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">§ 63-317</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Idaho Occupancy Tax
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Prevents Year-2 escrow catch-up shock
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$125,000</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Homeowner’s Exemption
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                File right after closing (§ 63-602G)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.78]">
              {/* Step 1: Visit #1 & Assigned Agency */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mb-4 font-semibold">
                Step 1: Understand Visit #1 Courtesy Registration &amp; Idaho Assigned Agency
              </h2>

              <p className="mb-5">
                It happens on sunny Saturday afternoons all the time: you spot model-home flags along Prairie Avenue in Post Falls or Northwest Boulevard in Coeur d’Alene, pop inside “just to grab a floor-plan flyer,” and type your name onto the welcome iPad. You only learn two weeks later that signing in unrepresented on Visit #1 waived your option to have your own buyer’s agent recognized by the builder.
              </p>

              <p className="mb-5">
                Here is how roles actually work under Idaho law — with zero hype and zero misleading promises about “secret agent-only incentives” (builder promotions apply based on the builder’s published schedule and lender terms, not secret handshakes):
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong>On-Site Community Listing Agents Represent the Builder (Seller):</strong> Under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Idaho Code § 54-2085
                  </a>
                  , the friendly, knowledgeable listing specialists inside a model home owe their fiduciary representation duties to the builder. Connecting with me before you sign in at a model desk or submit a builder web form preserves your option to have a dedicated advocate working solely on your behalf at zero added markup on the base price of the home.
                </li>
                <li>
                  <strong>How Assigned Agency Works on BHHS Jacklin-Listed Communities:</strong> When our brokerage, {BROKERAGE_NAME}, is the listing brokerage for a new-home community (such as{' '}
                  <Link
                    href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Hayden Homes at Crown Reserve
                  </Link>
                  , D.R. Horton at Pinewood, or West Cliff Homes at Wyoming Estates),{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Idaho Code § 54-2088 (Assigned Agency)
                  </a>{' '}
                  allows a separate, dedicated licensee — me — to be assigned exclusively to represent you as the buyer, keeping your confidential budget, resale comparisons, and inspection strategy 100% in your corner. And asking me a pre-visit question never locks you into an agency contract.
                </li>
              </ul>

              {/* Step 2: Builder Contract vs Idaho RE-21 */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                Step 2: Builder Purchase Contracts vs. the Standard Idaho RE-21 Agreement
              </h2>

              <p className="mb-5">
                When you buy an existing resale home anywhere in North Idaho, we write your offer on the standardized Idaho REALTORS® <strong>RE-21 Real Estate Purchase and Sale Agreement</strong> — a balanced contract designed to protect both buyer and seller equally. Production builders rarely use the RE-21. Instead, they write offers on their own proprietary builder contracts drafted by the builder’s legal counsel. Here are the six differences I check with you before you sign:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Contract Area</th>
                      <th className="py-3.5 px-4 font-semibold">Standard Idaho RE-21 (Resale)</th>
                      <th className="py-3.5 px-4 font-semibold">Typical Proprietary Builder Contract</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {contractComparisonRows.map((row, idx) => (
                      <tr
                        key={row.clause}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.clause}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.idahoRe21}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.builderContract}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-8">
                Before your pen touches a builder contract, we also attach or verify the written lot inclusion sheet — confirming whether{' '}
                <Link
                  href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  backyard sod, rear sprinkler zones, fencing, central A/C, blinds, and appliances
                </Link>{' '}
                are included, and comparing any affiliated-lender{' '}
                <Link
                  href="/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  rate buydown or closing credit
                </Link>{' '}
                against an independent local lender.
              </p>

              {/* Step 3: Kootenai vs Bonner Inspections + 3-Stage Schedule + Radon */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Step 3: Pre-Drywall, Final &amp; 11-Month Inspections (Plus Kootenai vs. Bonner County Rules)
              </h2>

              <p className="mb-5">
                One of the costliest myths in real estate is: <em>“It’s brand new and passed city inspection, so we don’t need to spend $500 on our own home inspector.”</em> Municipal code inspectors do important work, yet they often have 15 to 25 minutes on site to check minimum code compliance — and in parts of North Idaho, county structural inspections don’t even exist:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">North Idaho Jurisdiction</th>
                      <th className="py-3.5 px-4 font-semibold">Government Code Inspection Scope</th>
                      <th className="py-3.5 px-4 font-semibold">Recommended Independent Buyer Checks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {inspectionJurisdictionRows.map((row, idx) => (
                      <tr
                        key={row.jurisdiction}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.jurisdiction}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.municipalScope}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.buyerAction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-5">
                Pay special attention if you are buying a custom or spec home on acreage in <strong>unincorporated Bonner County</strong> (outside Sandpoint, Ponderay, or Dover city limits):{' '}
                <a
                  href="https://www.bonnercountyid.gov/departments/Planning/building-location-permits"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Bonner County issues Building Location Permits (BLPs)
                </a>{' '}
                verifying setbacks and siting rather than performing county structural framing inspections (while{' '}
                <a
                  href="https://dopl.idaho.gov/bcs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho’s Division of Occupational and Professional Licenses (DOPL)
                </a>{' '}
                inspects electrical, plumbing, and HVAC trades). By contrast,{' '}
                <a
                  href="https://www.kcgov.us/DocumentCenter/View/26392/Residential-Building-Plan-Review-Submittal-Checklist-PDF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Kootenai County Community Development
                </a>{' '}
                and incorporated cities perform full structural plan review and inspections.
              </p>

              <p className="mb-8">
                Regardless of county, I recommend <strong>three independent checkpoints</strong>: (1) a <strong>Pre-Drywall Inspection</strong> on dirt-start builds before insulation covers the studs; (2) a <strong>Pre-Closing Inspection</strong> 5 to 7 days before your final builder walk-through (checking attic blown-in insulation depth, roof flashing, crawlspace vapor barriers, and yard drainage); and (3) a <strong>Month-11 Warranty &amp; Radon Check</strong>. Because both Kootenai and Bonner Counties sit in{' '}
                <a
                  href="https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  EPA Radon Zone 1
                </a>
                , testing indoor radon during your first winter — and activating the passive radon vent pipe into an active fan system if levels reach or exceed 4.0 pCi/L — is one of the smartest health checks you can run (see my{' '}
                <Link
                  href="/articles/radon-north-idaho-testing-costs-mitigation"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho Radon Testing &amp; Mitigation Guide
                </Link>
                ).
              </p>

              {/* Step 4: Year-2 Occupancy Tax & $125K Homeowner's Exemption */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Step 4: Avoid the Year-2 Mortgage Escrow Jump (Idaho Occupancy Tax § 63-317 &amp; $125K Exemption § 63-602G)
              </h2>

              <p className="mb-5">
                If you only remember one financial tip from this entire guide, make it this one — because out-of-state lenders miss it constantly on North Idaho new construction:
              </p>

              <div className="my-6 p-6 bg-[#1C1A17] text-[#FAF7F1] rounded-sm border-l-4 border-[#C4842A] space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                  Why New-Build Mortgage Payments Jump in Year 2 (If Nobody Warns You)
                </p>
                <p className="text-sm text-[#E8DDD0] leading-relaxed">
                  On January 1 of the year your home was built, the county tax roll often showed only a <strong>$95,000 bare dirt lot</strong> — say, $450/year ($37.50/month) in property taxes. If an out-of-state lender sets your monthly mortgage escrow at $37.50/month instead of the full improved value of your finished $500,000 home, two things happen: first, Idaho bills pro-rated <strong>Occupancy Tax</strong> on the newly built structure from the day you move in under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH03/SECT63-317/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C4842A] underline"
                  >
                    Idaho Code § 63-317
                  </a>
                  ; second, in Year 2 your mortgage servicer hits you with a double whammy — the real improved tax rate <em>plus</em> a 12-month catch-up surcharge to repay Year 1’s escrow shortfall!
                </p>
              </div>

              <p className="mb-8">
                Protecting yourself takes two simple steps that I walk every buyer through at closing:
              </p>

              <ol className="list-decimal pl-6 space-y-3 mb-8">
                <li>
                  <strong>Instruct Your Lender to Escrow on Full Estimated Improved Value From Day 1:</strong> Never let a loan processor under-quote your monthly payment using dirt-only taxes just to make their Loan Estimate look artificially low. Setting aside the real ~0.45% Kootenai County (or Bonner County) improved tax estimate from month one eliminates any Year-2 escrow shortage shock.
                </li>
                <li>
                  <strong>File Your $125,000 Idaho Homeowner’s Property Tax Exemption Immediately After Closing:</strong> If the new build is your primary residence,{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH06/SECT63-602G/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Idaho Code § 63-602G
                  </a>{' '}
                  exempts 50% of the assessed value of your home and up to one acre of land, capped at <strong>$125,000</strong> — directly reducing your occupancy tax bill and every future annual tax bill. It is <em>not</em> automatic; you must file the 1-page application with the county assessor once you occupy the home. Walk through every detail in my{' '}
                  <Link
                    href="/articles/idaho-homestead-exemption-two-exemptions-explained"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Idaho Homeowner’s Exemption Guide
                  </Link>
                  .
                </li>
              </ol>

              {/* Inline Conversion Bridge */}
              <div className="my-10">
                <HandPickedListCard
                  variant="new-construction"
                  sourcePath="/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes"
                  defaultArea="Post Falls & Coeur d'Alene"
                  eyebrowOverride="ZERO-OBLIGATION PRE-VISIT GUIDANCE"
                  headlineOverride="Planning to Tour Model Homes Soon? Let Me Help You Compare Communities First."
                  subheadOverride="Share the builders or towns you’re curious about below — I’ll email current move-in-ready homes, real yard and HOA inclusions, and coordinate your Visit #1 registration with zero pressure or agency lock-in."
                />
              </div>

              {/* FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About Buying New Construction in North Idaho
              </h2>
              <div className="space-y-4 mb-12">
                {faqs.map((faq) => (
                  <div key={faq.q} className="border border-[#E8DDD0] rounded-sm p-6 bg-[#F5EFE6]">
                    <h3 className="font-dm-sans font-semibold text-[#1C1A17] text-base mb-3">
                      {faq.q}
                    </h3>
                    <p className="font-dm-sans text-[17px] text-[#5C5650] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>

              {/* Sources & Verification Scope */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Sources &amp; Verification Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-8">
                <p className="text-sm text-[#5C5650] mb-4 leading-relaxed">
                  Statutory citations reflect current Idaho Legislature Title 54 (Real Estate License Law, §§ 54-2085 and 54-2088) and Title 63 (Revenue and Taxation, §§ 63-317 Occupancy Tax and 63-602G Homestead Property Tax Exemption), alongside Kootenai County Community Development, Bonner County Planning Department, Idaho DOPL, and Idaho Department of Health and Welfare official publications verified December 2026. Individual builder contracts and limited warranties vary by builder; this guide is for general real estate buyer education and is not legal, CPA, or licensed home-inspection advice.
                </p>
                <ul className="space-y-3">
                  {sources.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#8B5416] hover:underline"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    Your North Idaho Buyer’s Agent
                  </p>
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp"
                    className="w-16 h-16 rounded-full object-cover mb-3"
                    width={64}
                    height={64}
                    sizes="64px"
                  />
                  <p className="font-cormorant text-xl text-[#1C1A17] font-semibold mb-1">
                    Shirin Abplanalp, SRES®
                  </p>
                  <p className="font-dm-sans text-xs text-[#66605A] mb-4">
                    Post Falls Resident · REALTOR® &amp; SRES® · {LICENSE_SHORT_LABEL}
                  </p>
                  <a
                    href="#hand-picked-list"
                    className="block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-4 transition-colors mb-3"
                  >
                    Ask Me Before Visiting ↓
                  </a>
                  <p className="font-dm-sans text-xs text-[#66605A] text-center">
                    <a href={PHONE_HREF} className="hover:underline">
                      {PHONE_DISPLAY}
                    </a>{' '}
                    ·{' '}
                    <a href={`mailto:${EMAIL}`} className="hover:underline">
                      {EMAIL}
                    </a>
                  </p>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    Connected New-Build Guides
                  </p>
                  <div className="space-y-4">
                    <Link href="/new-construction-directory" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        North Idaho Verified New Construction Directory →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        12 audited spec pockets, 10 builders &amp; finished-cost estimator
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Builder Rate Buydowns vs. Price Cuts
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Side-by-side monthly P&amp;I math &amp; CFPB lender checks
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          What Builders Leave Out of Base Price
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Rear sod, sprinklers, fencing, blinds &amp; true move-in math
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/idaho-homestead-exemption-two-exemptions-explained"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Idaho’s $125,000 Homeowner’s Exemption Explained
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          How &amp; when to file under Idaho Code § 63-602G
                        </p>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
