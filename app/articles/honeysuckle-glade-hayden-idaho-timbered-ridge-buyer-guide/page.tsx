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
import {
  BROKERAGE_NAME,
  EMAIL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import {
  IDX_NEW_CONSTRUCTION_HAYDEN,
  IDX_SEARCH_BY_AREA,
  IDX_SHOP_LOT_CANDIDATES_HAYDEN,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/honeysuckle-glade-hayden.jpg'

const KVCORE_8517_AVALANCHE_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-265886-8517-n-avalanche-ln-hayden-ID-83835'
const KVCORE_8429_SNOWFLAKE_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-269250-8429-n-snowflake-ln-hayden-ID-83835'
const KVCORE_8758_AVALANCHE_CONDO_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-2610759-8758-n-avalanche-ln-hayden-ID-83835'

const idxCitations = [
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX (checked December 2, 2026): 23 Active and Coming Soon Hayden listings with Year Built 2025+, starting at $549,000',
    url: IDX_NEW_CONSTRUCTION_HAYDEN,
  },
  {
    label:
      'Coeur d’Alene MLS #26-5886 — 8517 Avalanche Ln, Hayden, ID 83835 (Fernwood II, Lot 1 Block C, Active $579,000; listing courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc.; verified December 2, 2026)',
    url: KVCORE_8517_AVALANCHE_URL,
  },
  {
    label:
      'Coeur d’Alene MLS #26-9250 — 8429 Snowflake Ln, Hayden, ID 83835 (Fernwood, Lot 4 Block D, Active $579,000; listing courtesy of Chad Salsbury, Windermere/Hayden, LLC; verified December 2, 2026)',
    url: KVCORE_8429_SNOWFLAKE_URL,
  },
  {
    label:
      'Coeur d’Alene MLS #26-10759 — 8758 Avalanche Ln, Hayden, ID 83835 (2008 End-Unit Condo comparison, Active $459,000, $310/mo condo HOA; listing courtesy of Aimee Gerome, Keller Williams Realty Coeur d’Alene; verified December 2, 2026)',
    url: KVCORE_8758_AVALANCHE_CONDO_URL,
  },
  {
    label:
      'Kootenai County GIS (KC Earth) — Honeysuckle Glade parcel & subdivision street index near W Honeysuckle Ave & N Reed Rd (W Icefall Dr, N Avalanche Ln, N Frigg Ave, N Cornice Ln, Monashee Ct, N Snowflake Ln, and Snowpack Ln; checked December 2, 2026)',
    url: 'https://gis.kcgov.us/app/kcearth/',
  },
  {
    label:
      'Idaho Code Title 55, Chapter 32 — Homeowner’s Association Act (financial disclosure, CC&R fee schedules, and declarant turnover rules; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/',
  },
  {
    label:
      'Idaho Code § 54-2085 — Idaho Real Estate Brokerage Representation & Agency Disclosure Statute (seller/builder representation vs. written buyer client representation; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
]

const plainTextSources = [
  'Timbered Ridge Homes — Honeysuckle Glade (8551 Avalanche Ln, Hayden, ID 83835) published Phase 1 & Phase 2 community plat map, standard-features schedule, and $10,000 Phase 1 builder incentive notice (checked December 2, 2026; cited in plain text so buyers do not accidentally forfeit independent Visit #1 representation on a builder registration form).',
]

export const metadata: Metadata = {
  title:
    'Honeysuckle Glade Hayden, ID (Timbered Ridge Homes): 2026 Independent Buyer’s Guide',
  description:
    'Independent buyer-side guide to Honeysuckle Glade in Hayden, Idaho: Fernwood vs. Fernwood II ($579K + $10K incentive), 0.10-acre lot reality, $310/mo 2008 condo HOA distinction, and Phase 2 lots.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Honeysuckle Glade in Hayden, ID: Independent Floor-Plan, Lot & HOA Buyer’s Guide (2026)',
    description:
      'Saw Timbered Ridge Homes’ Honeysuckle Glade ad? Compare 8517 Avalanche Ln & 8429 Snowflake Ln ($579,000), Phase 2 lots, turnkey yard inclusions, 0.10-acre RV limits, and the 2008 condo HOA.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-02T12:00:00-08:00',
    modifiedTime: '2026-12-02T12:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const activeInventoryRows = [
  {
    point: 'Listing & Plan Name',
    fernwoodII: 'Fernwood II · 8517 Avalanche Ln (Lot 1 Block C · MLS #26-5886)',
    fernwood: 'Fernwood · 8429 Snowflake Ln (Lot 4 Block D · MLS #26-9250)',
    condo2008: '2008 Condo Section · 8758 Avalanche Ln (End-Unit Condo · MLS #26-10759)',
  },
  {
    point: 'Active Price & Promo (Dec 2, 2026)',
    fernwoodII: '$579,000 + $10,000 Phase 1 builder incentive',
    fernwood: '$579,000 + $10,000 Phase 1 builder incentive',
    condo2008: '$459,000 resale condo (no builder promo)',
  },
  {
    point: 'Bedrooms, Baths & Finished Sq Ft',
    fernwoodII: '5 bd / 2.5 ba · 2,042 sq ft (2026 new construction)',
    fernwood: '5 bd / 3 full ba · 2,004 sq ft (2026 new construction)',
    condo2008: '3 bd / 2.5 ba · 1,984 sq ft (Built 2008)',
  },
  {
    point: 'Recorded Lot / Footprint Size',
    fernwoodII: '4,356 sq ft (0.10 ac) fee-simple cottage lot',
    fernwood: '5,663 sq ft (0.10–0.13 ac) fee-simple cottage lot',
    condo2008: '2,178 sq ft (0.05 ac) condo footprint',
  },
  {
    point: 'Main-Floor vs. Upstairs Layout',
    fernwoodII:
      'Main-floor primary suite + main-floor office/5th bedroom + laundry; upstairs loft + 3 guest bedrooms & full bath',
    fernwood:
      'Main-floor primary suite + main-floor office + full main-floor bath; 3 upstairs bedrooms + 3rd full bath',
    condo2008: 'Attached end-unit condominium layout',
  },
  {
    point: 'Garage, Yard & HOA Structure',
    fernwoodII:
      '2-car insulated/drywalled garage · Front/rear sod, sprinklers & fenced yard included · Single-family HOA (verify Phase 1 dues)',
    fernwood:
      '2-car insulated/drywalled garage · Front/rear sod, sprinklers & fenced yard included · Single-family HOA (verify Phase 1 dues)',
    condo2008:
      'Attached garage · $310/mo condo HOA (covers lawn, snow removal, exterior maintenance & water)',
  },
]

const tierComparisonRows = [
  {
    community: 'Honeysuckle Glade — Hayden (Timbered Ridge Homes)',
    priceBand: '$579,000 (+$10K Phase 1 incentive)',
    lotAndGarage: '0.10–0.13 ac (4,356–5,663 sq ft) · 2-car garage (no RV/boat parking)',
    bestFit:
      'Lock-and-leave in-town Hayden buyers wanting turnkey front/back landscaping, main-floor primary living, and a community pickleball/gazebo park near Hayden Lake.',
    guideHref: '',
    guideLabel: 'Current Guide',
  },
  {
    community: 'Crown Reserve & Monogram Enclave — Post Falls',
    priceBand: '$414,990 – $629,999',
    lotAndGarage: 'Cottage to wide park-enclave lots · 2-car, 3-car & optional 32-ft RV bays',
    bestFit:
      'Buyers comparing lower Post Falls entry pricing (Hayden/Lennar) or needing a true single-level rancher with an attached 32-ft RV garage (Monogram).',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Read Crown Reserve Guide →',
  },
  {
    community: 'Wyoming Estates — Hayden (West Cliff Homes)',
    priceBand: '$1,440,000 – $1,460,000',
    lotAndGarage:
      '0.27 ac in-town Hayden · 3-car house garage + gated detached heated RV shop (26’5” to 35’0” clear depth)',
    bestFit:
      'Luxury Hayden Lake / golf-corridor buyers storing a 24-ft Sprinter 170 EXT, wakeboat, or coach indoors behind 12-ft high-lift doors with 50A shore power.',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'See Sprinter Fit Test →',
  },
  {
    community: 'Dalton Gardens & Rural Hayden Shop Tracts',
    priceBand: '$725,000 – $1.6M+ (resale & custom)',
    lotAndGarage: '1.0 – 2.5+ ac flat tracts · Custom 30×40 to 40×60 detached shops',
    bestFit:
      'Buyers needing zero subdivision HOA restrictions, multi-rig indoor storage, car lifts, or accessory workshops 5–10 minutes from Coeur d’Alene.',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'Read Dalton & Hayden Shop Rules →',
  },
]

const faqs = [
  {
    q: 'Where is Honeysuckle Glade located in Hayden, Idaho, and how many lots are left?',
    a: 'Honeysuckle Glade is an in-town residential infill pocket in Hayden, ID 83835 near the W Honeysuckle Avenue and N Reed Road corridor (anchored around 8551 Avalanche Ln, with internal streets including W Icefall Dr, N Avalanche Ln, N Frigg Ave, N Cornice Ln, Monashee Ct, N Snowflake Ln, and Snowpack Ln) — roughly 5 minutes from Honeysuckle Beach on Hayden Lake, Avondale Golf Course, and Hayden Lake Country Club. Checked December 2, 2026 across the 29 mapped Phase 1 and Phase 2 homesites, Phase 1 (Blocks C, D, E, and H) has 16 sold lots, 3 reserved lots, and 2 finished move-in-ready homes at $579,000 each (with a $10,000 Phase 1 builder incentive), while Block C Phase 2 has 8 open homesites (and 2 reserved) releasing next.',
  },
  {
    q: 'What is the difference between the Fernwood and Fernwood II floor plans at Honeysuckle Glade?',
    a: 'Both active Phase 1 homes are priced at $579,000 with a $10,000 Phase 1 builder incentive and put the primary bedroom suite plus a dedicated home office on the main floor, but they trade upstairs loft space against a third full bathroom and slightly wider lot footage. The Fernwood II at 8517 Avalanche Ln (MLS #26-5886) offers 2,042 sq ft with 5 bedrooms, 2.5 baths, and an upstairs loft on a 4,356 sq ft (0.10-acre) lot. The Fernwood at 8429 Snowflake Ln (MLS #26-9250) offers 2,004 sq ft with 5 bedrooms and 3 full bathrooms (including a full main-floor bath alongside the office/guest room) on a 5,663 sq ft (0.13-acre) lot.',
  },
  {
    q: 'Why do Google searches show a $310/month HOA in Honeysuckle Glade — is that the new-construction fee?',
    a: 'That $310/month figure belongs to the older 2008 condominium section on the adjacent Avalanche Lane phase — such as 8758 Avalanche Ln (MLS #26-10759, a 1,984 sq ft 3-bed / 2.5-bath end-unit condo listed at $459,000), where the condominium association covers exterior building maintenance, snow removal, lawn care, and water. Timbered Ridge Homes’ 2026 Phase 1 and Phase 2 releases are detached fee-simple single-family homes on 0.10-to-0.13-acre lots sharing a neighborhood pickleball court and gazebo park. Always have your buyer’s agent request the specific Phase 1/Phase 2 Single-Family CC&Rs, current HOA budget, and front-yard mowing/snow scope during your contract review.',
  },
  {
    q: 'Are backyard sod, sprinklers, fencing, and A/C included in Timbered Ridge’s $579,000 price at Honeysuckle Glade?',
    a: 'Yes — and that is one of Honeysuckle Glade’s strongest practical advantages over bare-dirt base pricing elsewhere in Kootenai County. Checked December 2, 2026, Timbered Ridge’s Phase 1 move-in-ready homes include front and rear landscaping, underground sprinklers, fenced backyards, covered patios, knotty alder cabinetry and trim, granite countertops with a 6×5-foot kitchen island, 9-foot main-floor ceilings, a 97%-efficient gas furnace, central air conditioning with a dedicated second upstairs HVAC zone, a tankless water heater, and R-49 ceiling / R-21 wall insulation. Always confirm the lot-specific inclusion addendum in writing before signing.',
  },
  {
    q: 'Can I park an RV, camper van, or Hayden Lake wakeboat at Honeysuckle Glade?',
    a: 'No. With compact 4,356-to-5,663-square-foot (0.10-to-0.13-acre) cottage lots, standard two-car garages, and residential HOA CC&Rs, Honeysuckle Glade is designed for low-maintenance lock-and-leave living rather than boat or RV storage. If keeping a wakeboat, trailer, or 24-foot Sprinter indoors at home is non-negotiable, compare Monogram’s 32-foot RV-bay enclave in Post Falls ($559,999+), West Cliff Homes’ 0.27-acre detached heated RV-shop builds in Hayden’s Wyoming Estates ($1.44M–$1.46M), or 1-to-2.5-acre no-HOA shop properties in nearby Dalton Gardens.',
  },
  {
    q: 'Does using Shirin Abplanalp as my independent buyer’s agent cost extra when buying a Timbered Ridge home?',
    a: 'No — the builder’s published home price is identical whether you walk in unrepresented or bring your own licensed buyer’s agent, provided your agent registers or introduces you before your first direct inquiry or model-home visit. Clicking “Request Details” on a builder’s Facebook ad routes you straight to the builder’s listing team (who legally owe fiduciary duties to the seller/builder). Texting or calling Shirin Abplanalp at BHHS Jacklin Real Estate first preserves independent buyer-side advocacy on $10,000 incentive structuring, third-party pre-closing inspections, HOA document review, and Phase 2 lot selection.',
  },
]

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Honeysuckle Glade in Hayden, Idaho (Timbered Ridge Homes): 2026 Independent Buyer’s Guide to Floor Plans, 0.10-Acre Lots & HOA Rules',
  description:
    'Independent buyer-side analysis of Honeysuckle Glade in Hayden, ID: comparing Fernwood & Fernwood II ($579,000 + $10,000 Phase 1 builder incentive), Phase 2 lots, turnkey inclusions, 0.10-acre lot limits, and the $310/mo 2008 condo HOA distinction.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
    caption:
      'Editorial architectural neighborhood illustration of Northwest Craftsman cottages, ponderosa pines, and a neighborhood pickleball and gazebo pocket park in Hayden, Idaho.',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-02T12:00:00-08:00',
  dateModified: '2026-12-02T12:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'Honeysuckle Glade Hayden Idaho',
    'Timbered Ridge Homes Honeysuckle Glade',
    'new construction homes Hayden ID',
    '8517 Avalanche Ln Hayden ID',
    '8429 Snowflake Ln Hayden ID',
    'Fernwood II floor plan Hayden Idaho',
    'Honeysuckle Glade HOA Hayden',
  ],
  articleSection: 'Hayden New Construction',
  wordCount: 2550,
  about: [placeStub('hayden')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('hayden'),
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Timbered Ridge Homes',
      url: 'https://timberedridge.com/',
    },
    {
      '@type': 'Place',
      name: 'Honeysuckle Glade, Hayden, Idaho',
    },
    {
      '@type': 'Place',
      name: 'Hayden Lake',
      sameAs: 'https://en.wikipedia.org/wiki/Hayden_Lake',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Hayden',
      url: 'https://www.haydenid.gov/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County GIS',
      url: 'https://gis.kcgov.us/app/kcearth/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2085 — Real Estate Agency Disclosure & Client Representation',
      legislationIdentifier: 'Idaho Code § 54-2085',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code Title 55, Chapter 32 — Homeowner’s Association Act',
      legislationIdentifier: 'Idaho Code Title 55, Ch. 32',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/',
    },
  ],
  citation: idxCitations.map((c) => ({ '@type': 'WebPage', name: c.label, url: c.url })),
}

const faqSchema = {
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
  '@type': 'BreadcrumbList',
  '@id': `${articleUrl}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.realestatewithshirin.com' },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Articles',
      item: 'https://www.realestatewithshirin.com/articles',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Honeysuckle Glade Hayden Buyer’s Guide',
      item: articleUrl,
    },
  ],
}

export default function HoneysuckleGladeHaydenBuyerGuidePage() {
  const haydenAllIdxUrl =
    IDX_SEARCH_BY_AREA['hayden-idaho'] || 'https://shirinabplanalp.jacklinrealestate.com'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      {/* Editorial Header + Independent Buyer Representation Disclosure */}
      <section className="bg-[#F5EFE6] pt-36 pb-12 border-b border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6">
          <nav className="text-sm text-[#66605A] mb-5 font-dm-sans" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#8B5416] transition-colors">
              Home
            </Link>
            <span className="mx-2">·</span>
            <Link href="/articles" className="hover:text-[#8B5416] transition-colors">
              Articles
            </Link>
            <span className="mx-2">·</span>
            <Link href="/areas/hayden-idaho" className="hover:text-[#8B5416] transition-colors">
              Hayden, Idaho
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Honeysuckle Glade Buyer’s Guide</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Independent Buyer-Side Neighborhood &amp; Floor-Plan Guide
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Verified December 2, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-[56px] text-[#1C1A17] leading-[1.08] mb-6 font-semibold">
            Honeysuckle Glade in Hayden, Idaho: Independent Buyer’s Guide to Timbered Ridge Floor
            Plans, 0.10-Acre Lots &amp; HOA Reality
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-4xl mb-6 leading-relaxed">
            If Timbered Ridge Homes’ Honeysuckle Glade ad popped up in your feed while researching{' '}
            <strong>Hayden, Idaho</strong>, you saw the headline numbers — brand-new Northwest
            Craftsman homes near Hayden Lake starting at <strong>$579,000</strong> with a{' '}
            <strong>$10,000 Phase 1 builder incentive</strong>. What a two-sentence social ad never
            explains is how the <strong>Fernwood</strong> and <strong>Fernwood II</strong> floor
            plans actually differ, why <strong>0.10-acre lots</strong> are ideal for lock-and-leave
            buyers (and wrong for boat/RV owners), or why googling “Honeysuckle Glade HOA” pulls up
            a <strong>$310/month 2008 condo fee</strong> from next door.
          </p>

          {/* Mandatory IREC / REALTOR® Independent Representation Notice */}
          <div className="mb-7 p-4 bg-white/90 border-l-4 border-[#8B5416] rounded-r-sm">
            <p className="font-dm-sans text-xs sm:text-sm text-[#3E3934] leading-relaxed">
              <strong className="text-[#1C1A17]">Independent Representation Notice:</strong>{' '}
              <strong>Shirin Abplanalp</strong>, licensed REALTOR® ({LICENSE_SHORT_LABEL}) &amp;
              SRES® with <strong>{BROKERAGE_NAME}</strong>, represents home buyers independently and
              is <strong>not</strong> the builder’s sales representative or listing agent for
              Timbered Ridge Homes. Active MLS listings referenced below are credited to their
              respective Coeur d’Alene MLS listing brokerages.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, independent buyer's agent and REALTOR at BHHS Jacklin Real Estate"
                className="w-11 h-11 rounded-full object-cover"
                width={44}
                height={44}
                sizes="44px"
              />
              <div>
                <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
                <p className="font-dm-sans text-xs text-[#66605A]">
                  Independent Buyer’s Agent · REALTOR® &amp; SRES® · BHHS Jacklin Real Estate ·{' '}
                  {LICENSE_SHORT_LABEL}
                </p>
              </div>
            </div>
            <a
              href="#active-inventory-table"
              className="text-xs font-dm-sans font-semibold uppercase tracking-widest text-[#8B5416] hover:underline"
            >
              Jump to Fernwood vs. Fernwood II vs. 2008 Condo Table ↓
            </a>
          </div>
        </div>
      </section>

      {/* 4-Stat Quick Snapshot Bar */}
      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$579,000</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                2 Move-In-Ready Specs
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                +$10,000 Phase 1 builder incentive
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">8 Open Lots</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Block C · Phase 2 Release
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                29 total Phase 1 &amp; 2 homesites
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0.10–0.13 Ac</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Turnkey Fenced Lots
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                4,356–5,663 sq ft · Front/back sod
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">~5 Mins</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Honeysuckle Beach &amp; Golf
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Avondale &amp; Hayden Lake CC corridor
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Article + Sticky Buyer Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              {/* First-Party Architectural Editorial Illustration */}
              <figure className="mb-10 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm">
                <Image
                  src="/images/field-guide/honeysuckle-glade-hayden-guide.webp"
                  alt="Editorial architectural watercolor illustration of Northwest Craftsman cottages with fenced front lawns, tall ponderosa pines, a timber gazebo pavilion, and a neighborhood pickleball court in Hayden, Idaho"
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#66605A] border-t border-[#E8DDD0] leading-relaxed">
                  <strong className="text-[#1C1A17]">First-Party Field-Guide Illustration:</strong>{' '}
                  Architectural rendering of Honeysuckle Glade’s compact Northwest Craftsman
                  single-family concept — landscaped 0.10-acre homesites, fenced yards, and a shared
                  community pickleball &amp; gazebo pocket park off Hayden’s Honeysuckle / Reed
                  corridor. (Editorial illustration — not a builder listing photo.)
                </figcaption>
              </figure>

              <p className="mb-6">
                In-town{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Hayden, Idaho
                </Link>{' '}
                has a chronic shortage of move-in-ready new construction under $600,000. Checked on
                December 2, 2026 across our live Coeur d’Alene MLS feed, all of Hayden carried only{' '}
                <strong>23 active or coming-soon listings built in 2025 or newer</strong> — and most
                newly built single-family homes east of Highway 95 quickly climb from $725,000 past
                $1.45M once custom acreage or detached shops enter the picture.
              </p>

              <p className="mb-10">
                That pricing gap is why <strong>Honeysuckle Glade</strong> (built by local builder{' '}
                <strong>Timbered Ridge Homes</strong>) catches the eye of relocating families, remote
                professionals, and downsizing couples right away. Priced at <strong>$579,000</strong>{' '}
                with a <strong>$10,000 Phase 1 builder incentive</strong>, its finished homes land
                within ~4.7% of Hayden’s ~$553,000 overall resale median while giving you brand-new
                mechanicals, a main-floor primary suite, and a fully landscaped and fenced yard from
                day one. Here is the complete, unvarnished buyer breakdown before you tour or click
                any builder registration form.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                1. Where Honeysuckle Glade Sits — and How Phase 1 vs. Phase 2 Breaks Down
              </h2>

              <p className="mb-6">
                Honeysuckle Glade sits in established central-east{' '}
                <strong>Hayden, ID 83835</strong> near the{' '}
                <strong>W Honeysuckle Avenue and N Reed Road</strong> corridor (anchored around the{' '}
                <strong>8551 Avalanche Ln</strong> entry, with quiet internal streets including{' '}
                <strong>W Icefall Dr</strong>, <strong>N Reed Rd</strong>,{' '}
                <strong>N Avalanche Ln</strong>, <strong>N Frigg Ave</strong>,{' '}
                <strong>N Cornice Ln</strong>, <strong>Monashee Ct</strong>,{' '}
                <strong>N Snowflake Ln</strong>, and <strong>Snowpack Ln</strong>). Unlike raw
                farmland subdivisions twenty minutes north on the prairie, this is true in-town
                Hayden infill:
              </p>

              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">5 minutes east to Hayden Lake:</strong> Public
                  sand beach, boat launch, and dock access at <strong>Honeysuckle Beach</strong>, plus
                  golf at <strong>Avondale Golf Club</strong> and{' '}
                  <strong>Hayden Lake Country Club</strong>.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">3–6 minutes west to daily errands:</strong>{' '}
                  Super 1 Foods, Government Way cafes, Prairie Shopping Center, and Highway 95.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">12–15 minutes south to Coeur d’Alene:</strong>{' '}
                  Kootenai Health’s regional medical campus, Riverstone, and downtown Sherman Avenue
                  (served by Coeur d’Alene School District #271).
                </li>
              </ul>

              <p className="mb-8">
                Across the <strong>29 mapped Phase 1 and Phase 2 single-family homesites</strong>{' '}
                verified on December 2, 2026, inventory breaks into two distinct paths depending on
                your timeline:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 my-6">
                <div className="p-5 bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-1.5">
                    30–45 Day Move-In Path
                  </p>
                  <h3 className="font-cormorant text-2xl text-[#1C1A17] font-semibold mb-2">
                    Phase 1 (Blocks C, D, E &amp; H)
                  </h3>
                  <p className="font-dm-sans text-sm text-[#5C5650] leading-relaxed">
                    <strong>16 sold · 3 reserved · 2 finished move-in-ready homes</strong> (
                    <strong>8517 Avalanche Ln</strong> &amp; <strong>8429 Snowflake Ln</strong>) at{' '}
                    <strong>$579,000</strong> each, eligible for Timbered Ridge’s{' '}
                    <strong>$10,000 Phase 1 builder incentive</strong>.
                  </p>
                </div>
                <div className="p-5 bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-1.5">
                    Pick-Your-Lot Presale Path
                  </p>
                  <h3 className="font-cormorant text-2xl text-[#1C1A17] font-semibold mb-2">
                    Block C · Phase 2 Release
                  </h3>
                  <p className="font-dm-sans text-sm text-[#5C5650] leading-relaxed">
                    <strong>8 open homesites</strong> (plus 2 already reserved) releasing next for
                    buyers who want to select backyard sun exposure, street position relative to the
                    pickleball park, and interior finish selections early.
                  </p>
                </div>
              </div>

              {/* Table 1: Active Inventory + 2008 Condo Comparison */}
              <div id="active-inventory-table" className="scroll-mt-28">
                <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                  2. Side-by-Side Comparison: Fernwood II vs. Fernwood vs. the 2008 Condo Next Door
                </h2>

                <p className="mb-6">
                  When out-of-state buyers look up “Avalanche Lane Hayden” on portals, they often see
                  two $579,000 detached 2026 homes right next to a $459,000 listing from 2008 carry
                  the same <em>Honeysuckle Glade</em> name. Putting all three active MLS listings
                  side by side clears up the confusion immediately:
                </p>

                <div className="my-6 border border-[#E8DDD0] rounded-sm overflow-hidden bg-white">
                  <div className="bg-[#1C1A17] px-5 py-4">
                    <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                      Table 1 · Verified Active Honeysuckle Glade MLS Options (Checked Dec 2, 2026)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                      <thead>
                        <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                          <th className="p-3.5 font-semibold w-[22%]">Comparison Point</th>
                          <th className="p-3.5 font-semibold w-[26%]">
                            Fernwood II (8517 Avalanche)
                          </th>
                          <th className="p-3.5 font-semibold w-[26%]">
                            Fernwood (8429 Snowflake)
                          </th>
                          <th className="p-3.5 font-semibold w-[26%]">
                            2008 Condo (8758 Avalanche)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeInventoryRows.map((row, idx) => (
                          <tr
                            key={row.point}
                            className={
                              idx % 2 === 0
                                ? 'bg-white border-b border-[#E8DDD0] align-top'
                                : 'bg-[#F5EFE6] border-b border-[#E8DDD0] align-top'
                            }
                          >
                            <td className="p-3.5 font-semibold text-[#1C1A17]">{row.point}</td>
                            <td className="p-3.5 text-[#5C5650]">{row.fernwoodII}</td>
                            <td className="p-3.5 text-[#5C5650]">{row.fernwood}</td>
                            <td className="p-3.5 text-[#5C5650]">{row.condo2008}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Direct Verified BHHS Jacklin kvCORE Property Links + Explicit MLS Brokerage Credits */}
                  <div className="p-4 bg-[#F5EFE6] border-t border-[#E8DDD0] space-y-3">
                    <div className="flex flex-wrap gap-4 text-xs font-dm-sans font-semibold text-[#8B5416]">
                      <a
                        href={KVCORE_8517_AVALANCHE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        View 8517 Avalanche Ln ($579K) on IDX ↗
                      </a>
                      <a
                        href={KVCORE_8429_SNOWFLAKE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        View 8429 Snowflake Ln ($579K) on IDX ↗
                      </a>
                      <a
                        href={KVCORE_8758_AVALANCHE_CONDO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        Compare 8758 Avalanche Condo ($459K) ↗
                      </a>
                    </div>
                    <div className="text-xs font-dm-sans text-[#66605A] leading-relaxed border-t border-[#E8DDD0] pt-2.5">
                      <strong className="text-[#1C1A17]">
                        Coeur d’Alene Association of REALTORS® MLS / IDX Attribution:
                      </strong>{' '}
                      Listing data verified December 2, 2026 via BHHS Jacklin Real Estate IDX.{' '}
                      <strong>8517 Avalanche Ln (MLS #26-5886):</strong>{' '}
                      <em>Listing courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc.</em>{' '}
                      · <strong>8429 Snowflake Ln (MLS #26-9250):</strong>{' '}
                      <em>Listing courtesy of Chad Salsbury, Windermere/Hayden, LLC.</em> ·{' '}
                      <strong>8758 Avalanche Ln (MLS #26-10759, 2008 Condo):</strong>{' '}
                      <em>
                        Listing courtesy of Aimee Gerome, Keller Williams Realty Coeur d’Alene.
                      </em>{' '}
                      Information deemed reliable but not guaranteed; subject to prior sale or price
                      change.
                    </div>
                  </div>
                </div>
              </div>

              <HandPickedListCard
                variant="new-construction"
                sourcePath="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide"
                defaultArea="Hayden, Dalton Gardens & CdA"
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Where Timbered Ridge Delivers Genuine Turnkey Value (Plus an SRES® Layout Win)
              </h2>

              <p className="mb-6">
                As an independent buyer’s agent, my job isn’t to cheerlead for a builder or nitpick
                for sport — it’s to show you where a spec sheet genuinely saves you money and where
                you need eyes wide open. On two big counts, Timbered Ridge’s Phase 1 homes punch
                above typical production tracts:
              </p>

              <p className="mb-6">
                <strong className="text-[#1C1A17]">
                  First: True Move-In Yard &amp; Mechanical Completeness.
                </strong>{' '}
                As we document in our{' '}
                <Link
                  href="/new-construction-directory"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  North Idaho New Construction &amp; 10-Builder Directory
                </Link>{' '}
                and our{' '}
                <Link
                  href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  line-item guide to what North Idaho builders exclude from base price
                </Link>
                , buying a “$525,000 base” tract build with bare cobble dirt in back easily turns
                into <strong>$15,000 to $28,000 in post-closing cash bills</strong> once you pay for
                topsoil, rear sprinklers, sod, perimeter fencing, and central air conditioning out of
                pocket. At Honeysuckle Glade, Phase 1 homes arrive with{' '}
                <strong>
                  front and rear landscaping, underground sprinklers, fenced backyards, and covered
                  patios already completed
                </strong>
                , paired with warm Northwest finishes rarely seen in entry-level spec boxes:
              </p>

              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">Cabinetry &amp; Millwork:</strong> Solid{' '}
                  <strong>knotty alder</strong> cabinets, interior doors, and trimwork, granite
                  countertops with a generous <strong>6×5-foot kitchen island</strong>, and{' '}
                  <strong>9-foot main-floor ceilings</strong>.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Dual-Zone Heating &amp; Cooling:</strong> A{' '}
                  <strong>97%-efficient natural gas furnace</strong>, full{' '}
                  <strong>central air conditioning with a separate upstairs HVAC zone</strong> (a
                  huge comfort upgrade during July/August afternoons in two-story homes), a{' '}
                  <strong>tankless water heater</strong>, and{' '}
                  <strong>R-49 ceiling / R-21 exterior wall insulation</strong>.
                </li>
              </ul>

              <p className="mb-8">
                <strong className="text-[#1C1A17]">
                  Second: The “Main-Floor Primary” MLS Filter Blind Spot (SRES® Perspective).
                </strong>{' '}
                Working with downsizing and 55+ buyers as a certified{' '}
                <strong>Seniors Real Estate Specialist® (SRES®)</strong>, I constantly watch buyers
                check <em>“Single-Story / 1-Story Only”</em> on Zillow or public IDX portals — which
                automatically hides both the <strong>Fernwood</strong> and{' '}
                <strong>Fernwood II</strong>. Yet look at how these two plans actually live day to
                day: your <strong>primary bedroom suite, walk-in shower, kitchen, great room, laundry, and main-floor home office</strong>{' '}
                all sit on the ground floor, so you never climb stairs for daily life. Meanwhile,
                three guest bedrooms (plus a loft in the Fernwood II or 3rd full bath in the
                Fernwood) sit upstairs — giving visiting adult children and grandkids their own wing
                and letting you shut the upstairs HVAC zone down to minimal conditioning the other
                46 weeks of the year. (Compare pure age-restricted 1-story living in our{' '}
                <Link
                  href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  55+ &amp; single-level new construction guide
                </Link>
                .)
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. The 4 Questions Timbered Ridge’s Ad Page Leaves Out
              </h2>

              <p className="mb-6">
                Before writing an offer on 8517 Avalanche Ln, 8429 Snowflake Ln, or one of the 8
                upcoming Block C Phase 2 lots, walk through four non-negotiable buyer checks:
              </p>

              <h3 className="font-cormorant text-2xl text-[#1C1A17] mt-8 mb-3 font-semibold">
                Check #1: Compact 0.10-Acre Lots Mean Zero RV, Sprinter, or Wakeboat Storage
              </h3>
              <p className="mb-6">
                A <strong>4,356-to-5,663-square-foot lot (0.10 to 0.13 acres)</strong> is a genuine
                blessing if you hate spending Saturdays mowing half an acre. You get a fenced patch
                of grass for a dog, a covered patio for evening grilling, and a short walk to the
                neighborhood pickleball court and gazebo. However, with narrow side setbacks, standard{' '}
                <strong>2-car garages</strong>, and neighborhood CC&amp;Rs,{' '}
                <strong>
                  you cannot park a Hayden Lake wakeboat, travel trailer, or high-roof Sprinter van
                  at Honeysuckle Glade
                </strong>
                . Look at the physical lot-scale difference across Hayden’s three main residential
                footprints:
              </p>

              {/* First-Party Custom Inline SVG Lot-Scale Diagram */}
              <figure
                className="my-8 p-5 sm:p-6 bg-[#1C1A17] border border-[#2C2A27] rounded-sm"
                aria-label="Proportional lot-size comparison in Hayden and Dalton Gardens"
              >
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                  Visual Lot-Scale Reality: Hayden Cottage Infill vs. RV-Shop &amp; Acreage Parcels
                </p>
                <svg
                  viewBox="0 0 680 210"
                  role="img"
                  aria-labelledby="hayden-lot-scale-title"
                  className="w-full h-auto"
                >
                  <title id="hayden-lot-scale-title">
                    Scale comparison of a 0.10-acre Honeysuckle Glade cottage lot (4,356 sq ft), a
                    0.27-acre Wyoming Estates RV-shop lot (11,761 sq ft), and a 1.00-acre Dalton
                    Gardens no-HOA shop tract (43,560 sq ft)
                  </title>
                  {/* 0.10 Ac Box */}
                  <rect
                    x="16"
                    y="62"
                    width="82"
                    height="82"
                    fill="#2A3A30"
                    stroke="#E2B872"
                    strokeWidth="2"
                  />
                  <rect x="33" y="80" width="48" height="42" fill="#E2B872" opacity="0.85" />
                  <text
                    x="57"
                    y="42"
                    textAnchor="middle"
                    fill="#FAF7F1"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    0.10 Acre
                  </text>
                  <text
                    x="57"
                    y="165"
                    textAnchor="middle"
                    fill="#E2B872"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    Honeysuckle Glade
                  </text>
                  <text
                    x="57"
                    y="181"
                    textAnchor="middle"
                    fill="#C4BDB4"
                    fontSize="10"
                    fontFamily="sans-serif"
                  >
                    4,356 sq ft · 2-Car
                  </text>

                  {/* 0.27 Ac Box */}
                  <rect
                    x="152"
                    y="40"
                    width="135"
                    height="104"
                    fill="#233128"
                    stroke="#C4842A"
                    strokeWidth="2"
                  />
                  <rect x="168" y="64" width="60" height="54" fill="#FAF7F1" opacity="0.8" />
                  <rect x="242" y="56" width="30" height="62" fill="#C4842A" opacity="0.9" />
                  <text
                    x="220"
                    y="24"
                    textAnchor="middle"
                    fill="#FAF7F1"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    0.27 Acre (2.7× Area)
                  </text>
                  <text
                    x="220"
                    y="165"
                    textAnchor="middle"
                    fill="#E2B872"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    Wyoming Estates (Hayden)
                  </text>
                  <text
                    x="220"
                    y="181"
                    textAnchor="middle"
                    fill="#C4BDB4"
                    fontSize="10"
                    fontFamily="sans-serif"
                  >
                    11,761 sq ft + Detached RV Shop
                  </text>

                  {/* 1.00 Ac Box */}
                  <rect
                    x="342"
                    y="16"
                    width="320"
                    height="128"
                    fill="#19261E"
                    stroke="#8FB399"
                    strokeWidth="2"
                    strokeDasharray="5,3"
                  />
                  <rect x="366" y="54" width="74" height="56" fill="#FAF7F1" opacity="0.8" />
                  <rect x="476" y="42" width="90" height="74" fill="#8FB399" opacity="0.85" />
                  <text
                    x="502"
                    y="36"
                    textAnchor="middle"
                    fill="#FAF7F1"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    1.00 Acre (10× Area · 43,560 sq ft)
                  </text>
                  <text
                    x="502"
                    y="165"
                    textAnchor="middle"
                    fill="#8FB399"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    Dalton Gardens / Rural Hayden Shop Tract
                  </text>
                  <text
                    x="502"
                    y="181"
                    textAnchor="middle"
                    fill="#C4BDB4"
                    fontSize="10"
                    fontFamily="sans-serif"
                  >
                    No HOA · 30×40 to 40×60 Custom Shop Footprint
                  </text>
                </svg>
                <figcaption className="mt-3 text-xs text-[#9AA3AF] font-dm-sans leading-relaxed">
                  Honeysuckle Glade’s 0.10-acre homesites maximize house square footage and minimal
                  yard upkeep. Buyers who own boats, campers, or collector cars should pivot to RV-bay
                  or acreage tiers below before signing.
                </figcaption>
              </figure>

              {/* Table 2: Comparing Hayden & Post Falls New-Construction Tiers */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden bg-white">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Table 2 · Comparing Hayden &amp; Post Falls New-Construction Tiers (Dec 2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm min-w-[660px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="p-3.5 font-semibold w-[24%]">Community / Tier</th>
                        <th className="p-3.5 font-semibold w-[19%]">Verified Price</th>
                        <th className="p-3.5 font-semibold w-[25%]">Lot &amp; Garage / RV Spec</th>
                        <th className="p-3.5 font-semibold w-[32%]">Ideal Buyer Match</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tierComparisonRows.map((row, idx) => (
                        <tr
                          key={row.community}
                          className={
                            idx % 2 === 0
                              ? 'bg-white border-b border-[#E8DDD0] align-top'
                              : 'bg-[#F5EFE6] border-b border-[#E8DDD0] align-top'
                          }
                        >
                          <td className="p-3.5 font-semibold text-[#1C1A17]">{row.community}</td>
                          <td className="p-3.5 font-semibold text-[#8B5416]">{row.priceBand}</td>
                          <td className="p-3.5 text-[#5C5650]">{row.lotAndGarage}</td>
                          <td className="p-3.5 text-[#5C5650]">
                            <p>{row.bestFit}</p>
                            {row.guideHref ? (
                              <Link
                                href={row.guideHref}
                                className="inline-block mt-1.5 text-xs font-semibold text-[#8B5416] hover:underline"
                              >
                                {row.guideLabel}
                              </Link>
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <h3 className="font-cormorant text-2xl text-[#1C1A17] mt-8 mb-3 font-semibold">
                Check #2: Separating Single-Family HOA Dues from the $310/Mo 2008 Condo Association
              </h3>
              <p className="mb-6">
                This is the #1 point of confusion for out-of-state buyers researching{' '}
                <a
                  href="https://gis.kcgov.us/app/kcearth/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Honeysuckle Glade parcels on Kootenai County GIS
                </a>
                . Because the adjacent 2008 condominium phase on Avalanche Lane (such as{' '}
                <a
                  href={KVCORE_8758_AVALANCHE_CONDO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  8758 Avalanche Ln
                </a>
                , listed at $459,000) shares the Honeysuckle Glade
                name and carries a <strong>$310/month condominium HOA assessment</strong> (covering
                building exteriors, snow, lawn, and water), search engines frequently conflate the
                2008 condo association with Timbered Ridge’s 2026 detached single-family release.
              </p>
              <p className="mb-6">
                During your contract inspection window on any Phase 1 or Phase 2 single-family lot,
                have your buyer’s agent request the{' '}
                <strong>
                  recorded Single-Family CC&amp;Rs, current annual HOA budget, common-area reserve
                  schedule for the pickleball court and gazebo park, front-yard lawn/snow maintenance
                  matrix, and short-/long-term rental rules
                </strong>{' '}
                under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Idaho’s Homeowner’s Association Act (Title 55, Ch. 32)
                </a>{' '}
                (see our{' '}
                <Link
                  href="/articles/hoa-north-idaho-subdivisions-fees-rules-what-to-check"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  North Idaho subdivision HOA due-diligence checklist
                </Link>
                ).
              </p>

              <h3 className="font-cormorant text-2xl text-[#1C1A17] mt-8 mb-3 font-semibold">
                Check #3: Structuring the $10,000 Phase 1 Builder Incentive Strategically
              </h3>
              <p className="mb-6">
                Timbered Ridge advertises a <strong>$10,000 Phase 1 builder incentive</strong> on its
                remaining completed homes. Rather than reflexively taking $10,000 off the top line
                (which trims a 30-year principal-and-interest payment by roughly $60/month), run the
                math with your lender on applying that $10,000 toward a{' '}
                <strong>permanent mortgage interest-rate buydown</strong>,{' '}
                <strong>prepaid closing costs</strong>, or specific move-in items such as window
                blinds and a French-door refrigerator. And if you prefer one of the{' '}
                <strong>8 open Block C Phase 2 lots</strong>, ask in writing before reserving how
                Phase 2 lot pricing, build-time escalators, and lender credits compare against
                standing Phase 1 inventory.
              </p>

              <h3 className="font-cormorant text-2xl text-[#1C1A17] mt-8 mb-3 font-semibold">
                Check #4: The First-Visit Builder Registration Rule (Don’t Waive Representation on an Ad Form)
              </h3>
              <p className="mb-8">
                Here is the quiet rule every Facebook ad leaves out: when you type your name, email,
                and phone number into a builder’s “Request Floor Plans” landing page — or walk into
                an open model home unannounced — you are registering directly with the builder’s
                Windermere listing team. Under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Idaho brokerage law (Idaho Code § 54-2085)
                </a>
                , those agents represent the{' '}
                <strong>seller/builder</strong>, not you. Most North Idaho builders enforce strict{' '}
                <strong>first-contact registration policies</strong> that refuse buyer-agent
                cooperation if you inquired directly first (see how representation works post-settlement
                in our{' '}
                <Link
                  href="/articles/buying-home-without-agent-nar-settlement-north-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  North Idaho unrepresented-buyer guide
                </Link>
                ). Texting or calling me <strong>before</strong> submitting any builder form costs you
                nothing extra over the $579,000 published price while locking in independent
                representation on comparable sales, pre-closing sewer-scope/roof/attic inspections
                (including EPA Zone 1{' '}
                <Link
                  href="/articles/radon-north-idaho-testing-costs-mitigation"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  radon testing
                </Link>
                ), and contract deadlines.
              </p>

              {/* Dark Pine Independent Buyer Action Callout */}
              <div className="my-10 p-7 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                  Protect Your Visit #1 · Independent Buyer Representation
                </p>
                <h3 className="font-cormorant text-2xl md:text-3xl text-[#F5EFE6] font-semibold mb-3">
                  Want Me to Register You at Honeysuckle Glade — or Walk Both $579K Homes on Video?
                </h3>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed mb-5">
                  Before clicking a builder ad form, call, text, or message me directly. I will
                  register your Visit #1 to protect your independent representation, pull the exact
                  Phase 1 / Phase 2 Single-Family CC&amp;Rs and inclusion sheets, and film an
                  unedited walkthrough of 8517 Avalanche Ln, 8429 Snowflake Ln, and the Block C Phase
                  2 lot stakes if you are shopping from out of state.
                </p>
                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-block bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Request Independent Honeysuckle Glade Tour →
                  </Link>
                  <a
                    href={IDX_NEW_CONSTRUCTION_HAYDEN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border border-[#C4842A] text-[#F5EFE6] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Browse All 23 Live Hayden New Builds ↗
                  </a>
                  <a
                    href={PHONE_HREF}
                    className="inline-block border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Call / Text {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions: Honeysuckle Glade Hayden, ID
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

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Primary Sources, IDX Credits &amp; Verification Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-6">
                <ul className="space-y-3">
                  {idxCitations.map((c) => (
                    <li key={c.url}>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#8B5416] hover:underline"
                      >
                        {c.label}
                      </a>
                    </li>
                  ))}
                  {plainTextSources.map((txt) => (
                    <li key={txt} className="text-sm text-[#5C5650] leading-relaxed">
                      {txt}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-[#66605A] leading-relaxed mb-6">
                Published December 2, 2026 by Shirin Abplanalp, licensed REALTOR® ({LICENSE_SHORT_LABEL})
                &amp; SRES® at {BROKERAGE_NAME}, acting strictly as an independent buyer’s resource.
                Real Estate With Shirin is not affiliated with or endorsed by Timbered Ridge Homes,
                Windermere/Coeur d’Alene Realty Inc., Windermere/Hayden, LLC, or Keller Williams
                Realty Coeur d’Alene. Active prices, Phase 1 incentives, Phase 2 lot availability,
                standard feature specifications, and HOA assessments change without notice and must be
                verified in writing per lot prior to contract execution.
              </p>
            </article>

            {/* Sticky Independent Buyer Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Honeysuckle Glade Snapshot
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Builder & Corridor',
                        val: 'Timbered Ridge Homes · Honeysuckle / N Reed Rd, Hayden',
                      },
                      {
                        label: 'Fernwood II (8517 Avalanche)',
                        val: '$579K · 5 bd / 2.5 ba · 2,042 sq ft · 0.10 ac (MLS #26-5886)',
                      },
                      {
                        label: 'Fernwood (8429 Snowflake)',
                        val: '$579K · 5 bd / 3 ba · 2,004 sq ft · 0.13 ac (MLS #26-9250)',
                      },
                      {
                        label: 'Phase 1 Builder Promo',
                        val: '$10,000 incentive on standing Phase 1 homes',
                      },
                      {
                        label: 'Block C · Phase 2',
                        val: '8 open homesites (2 reserved) releasing next',
                      },
                      {
                        label: 'RV / Boat Storage?',
                        val: 'No — 2-car garages on 0.10-ac lock-and-leave lots',
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="border-b border-[#2C2A27] last:border-0 pb-3 last:pb-0"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#F5EFE6]">
                          {item.label}
                        </p>
                        <p className="font-dm-sans text-xs text-[#C4BDB4] mt-0.5">{item.val}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#2C2A27] space-y-2.5">
                    <Link
                      href="/contact"
                      className="block text-center bg-[#C4842A] hover:bg-[#A96F1F] text-[#1C1A17] font-dm-sans font-semibold text-xs uppercase tracking-wider py-2.5 px-4 transition-colors"
                    >
                      Register Visit #1 With Shirin →
                    </Link>
                    <a
                      href={IDX_NEW_CONSTRUCTION_HAYDEN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Hayden 2025+ New Builds (23) ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_HAYDEN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Need a Shop? Hayden 0.25+ Ac (26) ↗
                    </a>
                    <a
                      href={haydenAllIdxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      All Active Hayden Homes ↗
                    </a>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-3">
                    Independent Buyer Advisor
                  </p>
                  <div className="flex items-center gap-3.5 mb-3">
                    <Image
                      src="/images/shirin-headshot-studio.webp"
                      alt="Shirin Abplanalp"
                      className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                      width={56}
                      height={56}
                      sizes="56px"
                    />
                    <div>
                      <p className="font-cormorant text-xl text-[#1C1A17] font-semibold leading-tight">
                        Shirin Abplanalp
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-0.5">
                        REALTOR® &amp; SRES® · BHHS Jacklin · {LICENSE_SHORT_LABEL}
                      </p>
                    </div>
                  </div>
                  <p className="font-dm-sans text-xs text-[#5C5650] leading-relaxed mb-3">
                    Not the builder’s sales agent — 100% buyer-aligned representation across Hayden,
                    Coeur d’Alene, Dalton Gardens, and Post Falls.
                  </p>
                  <p className="font-dm-sans text-xs text-[#66605A]">
                    <a href={PHONE_HREF} className="font-semibold text-[#8B5416] hover:underline">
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
                    Compare Hayden &amp; New Builds
                  </p>
                  <div className="space-y-4">
                    <Link href="/areas/hayden-idaho" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        Hayden, Idaho Real Estate Hub
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Price bands, Avondale golf corridor &amp; Hayden Lake guide
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Hayden &amp; Dalton Gardens RV-Shop Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Wyoming Estates Sprinter fit test, Trail Creek Estates &amp; 1–2 ac rules
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Crown Reserve Post Falls Comparison
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Hayden Homes ($415K+), Lennar &amp; Monogram RV-bay enclave
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Builder Base-Price vs. Turnkey Yard Math
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Why included rear sod, sprinklers, fence &amp; A/C save $15K–$28K
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          55+ &amp; Single-Level New Construction
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Trutina 55+ vs. all-ages single-level floor plans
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
