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
import {
  IDX_NEW_CONSTRUCTION_COEUR_DALENE,
  IDX_NEW_CONSTRUCTION_POST_FALLS,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/post-falls-prairie.jpg'

const sources = [
  {
    label:
      'Architerra Homes — Official North Idaho Communities, Collections & Financing Promotions (checked November–December 2026): Foxtail ($468,900–$611,600 available specs), The Parkllyn (mid-$400Ks start; $470,500–$1,002,880 active specs), The Post (83 upcoming 2-car townhomes from high $300Ks) in Post Falls; The Trails & gated The Enclave in Coeur d’Alene across Debut, Iconic & Signature lines; plus Year-End 4.99% FHA / 5.49% Conventional 30-year fixed financing via Loan Peak Financial on eligible move-in-ready homes',
    url: 'https://myarchiterra.com/',
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate (checked November–December 2026): Active & Coming Soon Post Falls new-construction homes (built 2025+) sorted lowest price first',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate (checked December 2026): Active & Coming Soon Coeur d’Alene new-construction homes (built 2025+) sorted lowest price first',
    url: IDX_NEW_CONSTRUCTION_COEUR_DALENE,
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2085 (Brokerage Representation & Written Agency Disclosure Duties)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2088 (Assigned Agency — Designating Separate Dedicated Licensees Within a Brokerage)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
  },
  {
    label:
      'Consumer Financial Protection Bureau (CFPB) — Official Loan Estimate Explainer (Comparing Builder-Affiliated Lender APRs, Fees & Permanent Rate Buydowns)',
    url: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
  },
]

export const metadata: Metadata = {
  title:
    'Architerra Homes in Post Falls & Coeur d’Alene (2026–2027): Foxtail, The Parkllyn, The Trails & Buyer’s Guide',
  description:
    'Local Post Falls REALTOR® & SRES® guide to Architerra Homes across Foxtail, The Parkllyn, The Post, The Trails & The Enclave ($468.9K–$1M+): compare Debut, Iconic & Signature lines, 3–7 bed plans, yard inclusions & 4.99%/5.49% buydowns.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Architerra Homes in Post Falls & Coeur d’Alene: Comparing Foxtail, The Parkllyn, The Trails & The Enclave',
    description:
      'Compare all 5 Architerra Homes North Idaho communities, Debut vs. Iconic vs. Signature finish tiers, 3-to-7 bedroom layouts, rear-yard & 3-car garage checks, and Loan Peak rate-buydown math.',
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
        alt: 'Post Falls and Coeur d’Alene North Idaho new construction corridor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architerra Homes North Idaho Guide: Foxtail, The Parkllyn, The Trails & The Enclave',
    description:
      'Compare Architerra’s 5 Post Falls & Coeur d’Alene neighborhoods ($468.9K–$1M+), Debut/Iconic/Signature tiers, yard inclusions & Loan Peak rate buydowns.',
    images: [ogImageUrl],
  },
}

const communityRows = [
  {
    community: 'Foxtail (Post Falls)',
    location: 'East Post Falls · N. Darwin Fox St adjacent to Treaty Rock Elementary',
    collections: 'Debut & Iconic',
    priceBand: '$468,900 – $611,600 (active specs)',
    footprint: '1,336 – 3,000+ sq ft · 3–5 bd / 2–3 ba',
    bestFit:
      'Fastest I-90 commute between Spokane Valley and Coeur d’Alene; pocket parks, connected greenbelts & single-level ranch options',
  },
  {
    community: 'The Parkllyn (Post Falls)',
    location: 'North Hwy 41 Corridor · N. Cassiopeia St',
    collections: 'Debut & Iconic (including Executive Estate Specs)',
    priceBand: 'Mid-$400Ks start · $470,500 – $1,002,880 active specs',
    footprint: '1,300 – 3,870 sq ft · 3–7 bd / 2–4 ba',
    bestFit:
      'Widest footprint range in Post Falls — from ~1,300 sq ft single-level ranches up to 5–7 bedroom multi-gen layouts & 3-car bays',
  },
  {
    community: 'The Post (Post Falls · Coming Soon)',
    location: 'Central Post Falls Infill Corridor',
    collections: '2-Car Garage Townhome Collection',
    priceBand: 'High $300,000s expected start (Pre-release)',
    footprint: '1,458 – 1,600 sq ft · Attached 2-car garage',
    bestFit:
      '83 planned townhomes for buyers 3–9 months out wanting two full enclosed garage stalls near or below $400K',
  },
  {
    community: 'The Trails (Coeur d’Alene)',
    location: 'North-Central Coeur d’Alene · Near parks, shopping & Kootenai Health',
    collections: 'Debut & Iconic',
    priceBand: 'Verify current release (~$575K – $850K+ typical band)',
    footprint: 'Single-level ranch & 2-story Northwest elevations',
    bestFit:
      'In-town Coeur d’Alene address with modern Northwest architecture and paved trail connectivity without waterfront pricing',
  },
  {
    community: 'The Enclave (Coeur d’Alene)',
    location: 'Gated Coeur d’Alene Luxury Pocket',
    collections: 'Signature Collection (Exclusive)',
    priceBand: 'Upper-tier luxury band (verify active Signature lots)',
    footprint: 'Expansive single-level & executive floor plans',
    bestFit:
      'Gated privacy, elevated architectural timber/stone detailing, and Architerra’s highest interior specification tier',
  },
]

const collectionRows = [
  {
    tier: 'Debut Collection',
    whereBuilt: 'Foxtail, The Parkllyn & select phases at The Trails',
    interiorProfile:
      'Clean contemporary Northwest lines, open kitchen islands, durable hard-surface main living, and efficient 3- to 4-bedroom layouts',
    lotAndGarageCheck:
      'Standard 2-car garages (~19.5–20+ ft — tape-measure for Crew-Cab trucks); verify rear sod, sprinkler zones & side fencing per lot',
  },
  {
    tier: 'Iconic Collection',
    whereBuilt: 'Foxtail, The Parkllyn & The Trails',
    interiorProfile:
      'Higher ceiling volumes, larger kitchen islands & walk-in pantries, statement fireplace surrounds, main-floor suites, and 4- to 7-bedroom flex layouts up to 3,870 sq ft',
    lotAndGarageCheck:
      'Frequent 3-car tandem or wide 3-bay garages on wider lots; confirm covered patio gas stub, central A/C, and rear yard landscaping addendum',
  },
  {
    tier: 'Signature Collection',
    whereBuilt: 'Exclusively inside gated The Enclave (Coeur d’Alene)',
    interiorProfile:
      'Gourmet appliance suites, custom cabinetry & millwork elevations, spa-grade primary baths, and indoor-outdoor covered living spaces',
    lotAndGarageCheck:
      'Gated HOA standards, deeper 3-car bays, and fuller landscape architecture packages — verify HOA gate/snow dues and CC&Rs before offering',
  },
]

const faqs = [
  {
    q: 'Where does Architerra Homes build in North Idaho right now?',
    a: 'Architerra Homes actively builds across five North Idaho neighborhoods in Kootenai County: Foxtail and The Parkllyn in Post Falls (with an 83-unit 2-car-garage townhome community, The Post, coming soon in central Post Falls), plus The Trails and the gated Signature-series community The Enclave in Coeur d’Alene. Because each neighborhood carries different lot widths, school zones, and price ceilings, I help you compare them side by side before your first model tour.',
  },
  {
    q: 'What is the difference between Architerra’s Debut, Iconic, and Signature collections?',
    a: 'Debut is Architerra’s most attainable single-family line, focusing on efficient 1,300 to ~2,000 sq ft single-level ranch and two-story plans starting in the mid-$400Ks in Post Falls. Iconic steps up into wider lots, taller ceilings, 3-car garage options, and 4- to 7-bedroom layouts stretching up to 3,870 sq ft ($550K–$1,002,880). Signature is Architerra’s luxury tier built exclusively inside gated The Enclave in Coeur d’Alene.',
  },
  {
    q: 'How should I choose between Foxtail and The Parkllyn in Post Falls?',
    a: 'Choose Foxtail ($468,900–$611,600 active specs) if your top priority is walking distance to Treaty Rock Elementary, connected pocket-park greenbelts, and effortless 2-minute access onto I-90 toward Spokane Valley or Coeur d’Alene. Choose The Parkllyn ($470,500–$1,002,880 active specs) off North Highway 41 if you want wider mountain-view open space, quick Prairie shopping access, or one of Architerra’s large 5- to 7-bedroom executive plans.',
  },
  {
    q: 'Does Architerra include backyard sod, sprinklers, and fencing in its base price?',
    a: 'It depends on whether you are buying a to-be-built lot or a completed quick-move-in spec home. Front-yard landscaping is typically included, whereas rear sod, backyard irrigation zones, perimeter fencing, window blinds, and refrigerators vary lot by lot. Before you write an offer on any Foxtail, Parkllyn, or Trails home, I pull the exact written lot inclusion sheet so you know your true Day-1 move-in cost.',
  },
  {
    q: 'How does Architerra’s Loan Peak Financial 4.99% / 5.49% rate-buydown promotion work?',
    a: 'During our late-2026 audit, Architerra advertised permanent 30-year fixed promotional rates (such as 4.99% FHA and 5.49% Conventional) through its affiliated lender, Loan Peak Financial, on eligible move-in-ready homes. On a $525,000 home, a permanent buydown into the mid-5% range often saves $300+ per month compared to standard market rates — though I always have buyers compare Loan Peak’s official CFPB Loan Estimate and APR against an independent local lender.',
  },
  {
    q: 'Should I contact my own buyer’s agent before visiting an Architerra model home?',
    a: 'Yes. Under Idaho Code § 54-2085, the sales agents inside Foxtail, The Parkllyn, The Trails, and The Enclave model homes represent the builder, and Architerra uses a Visit #1 registration policy requiring your buyer’s agent to introduce or accompany you on your very first visit. Connecting with me beforehand costs zero added markup on the home and gives you dedicated representation on lot selection, finished-cost math, and independent pre-closing and radon inspections.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Architerra Homes in Post Falls & Coeur d’Alene (2026–2027): Foxtail, The Parkllyn, The Trails & Buyer’s Guide',
  description:
    'Independent local REALTOR® & SRES® guide to Architerra Homes across Post Falls (Foxtail, The Parkllyn, The Post) and Coeur d’Alene (The Trails, The Enclave): comparing Debut, Iconic & Signature lines ($468.9K–$1M+), 3–7 bed plans, yard inclusions, and Loan Peak rate-buydown math.',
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
    'Architerra Homes Post Falls Idaho',
    'Foxtail Post Falls Architerra',
    'The Parkllyn Post Falls floor plans',
    'The Trails The Enclave Coeur d Alene Architerra',
    'The Post townhomes Post Falls Architerra',
  ],
  articleSection: 'New Construction',
  wordCount: 2550,
  about: [placeStub('postFalls'), placeStub('coeurDalene'), placeStub('kootenai')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Architerra Homes',
      url: 'https://myarchiterra.com/',
    },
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
      '@type': 'GovernmentOrganization',
      name: 'Consumer Financial Protection Bureau (CFPB)',
      url: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
      sameAs: 'https://en.wikipedia.org/wiki/Consumer_Financial_Protection_Bureau',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Post Falls',
      url: 'https://www.postfallsidaho.org/',
      sameAs: 'https://en.wikipedia.org/wiki/Post_Falls,_Idaho',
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
      name: 'Architerra Homes Post Falls & Coeur d’Alene Buyer’s Guide',
      item: articleUrl,
    },
  ],
}

export default function ArchiterraHomesBuyerGuidePage() {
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
            <span className="text-[#5C5650]">Architerra Homes Guide</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              North Idaho Builder Deep Dive · Post Falls &amp; Coeur d’Alene
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 15, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Architerra Homes in Post Falls &amp; Coeur d’Alene: Comparing Foxtail, The Parkllyn, The Trails &amp; The Enclave
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            If you want contemporary Northwest architecture — timber-accented gables, bright oversized windows, pocket parks, and floor plans stretching from 1,300-square-foot single-level ranches up to 7-bedroom, 3,870-square-foot multi-generational layouts —{' '}
            <a
              href="https://myarchiterra.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8B5416] font-semibold hover:underline"
            >
              Architerra Homes
            </a>{' '}
            is one of Kootenai County’s signature regional homebuilders. Living right here in Post Falls, I help buyers compare all five of Architerra’s Post Falls and Coeur d’Alene neighborhoods on real finished cost, garage depth, and monthly rate-buydown math before Visit #1.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, Post Falls resident REALTOR and SRES at BHHS Jacklin Real Estate"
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
                href="/new-construction-directory#architerra-foxtail-parkllyn-and-cda-trails"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Open Audited Directory Card →
              </Link>
              <a
                href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Browse Live 2025+ MLS Specs ↗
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">5 Pockets</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Post Falls &amp; Coeur d’Alene
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                4 active + The Post townhomes soon
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$468.9K–$1M+</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Single-Family Spec Band
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Plus high-$300Ks upcoming townhomes
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">1,300–3,870 sf</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                3 to 7 Bedrooms
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Debut · Iconic · Signature lines
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">4.99% / 5.49%</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Published Promo Check
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                FHA / Conv on select QMIs via Loan Peak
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
              <p className="mb-6">
                Unlike national publicly traded tract builders that stamp identical elevations from Florida to Idaho, <strong>Architerra Homes</strong> grew right out of the Inland Northwest. When relocating buyers drive through{' '}
                <Link href="/areas/post-falls-idaho/new-construction" className="text-[#8B5416] font-semibold hover:underline">
                  Post Falls’ new-construction corridors
                </Link>{' '}
                or tour northern{' '}
                <Link href="/areas/coeur-dalene-idaho" className="text-[#8B5416] font-semibold hover:underline">
                  Coeur d’Alene
                </Link>
                , Architerra’s steep roof pitches, dark board-and-batten siding, natural wood accents, and connected greenbelt parks stand out immediately.
              </p>

              <p className="mb-8">
                At the same time, shopping Architerra without a clear map can get confusing fast — because they build three completely different finish tiers (<strong>Debut</strong>, <strong>Iconic</strong>, and <strong>Signature</strong>) across five different Kootenai County locations. Here is my street-level breakdown of how each neighborhood lives day to day, what to check on lot addenda before signing, and how to evaluate their preferred-lender rate buydowns.
              </p>

              {/* Section 1: 5-Community Matrix */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                1. All 5 Architerra Homes Communities in Post Falls &amp; Coeur d’Alene Compared
              </h2>

              <p className="mb-5">
                Start by matching your daily commute, school or hospital proximity, and square-footage target to the right neighborhood:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[700px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Community</th>
                      <th className="py-3.5 px-3.5 font-semibold">Corridor &amp; Location</th>
                      <th className="py-3.5 px-3.5 font-semibold">Collection(s)</th>
                      <th className="py-3.5 px-3.5 font-semibold">Verified Price Band</th>
                      <th className="py-3.5 px-3.5 font-semibold">Sq Ft &amp; Beds</th>
                      <th className="py-3.5 px-4 font-semibold">Best Daily Fit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {communityRows.map((row, idx) => (
                      <tr
                        key={row.community}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.community}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.location}</td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.collections}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#1C1A17] font-medium align-top">
                          {row.priceBand}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.footprint}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.bestFit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section 2: Foxtail vs. The Parkllyn vs. The Post */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. Inside Post Falls: Foxtail vs. The Parkllyn (&amp; Upcoming “The Post” Townhomes)
              </h2>

              <p className="mb-5">
                Most of my Post Falls buyers end up touring <strong>Foxtail</strong> and <strong>The Parkllyn</strong> on the very same afternoon because they sit less than ten minutes apart — yet they serve noticeably different priorities:
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>Foxtail ($468,900–$611,600 active move-in specs):</strong> Tucked off N. Darwin Fox Street right beside Treaty Rock Elementary on the east side of Post Falls, Foxtail is built around walkable greenbelts, playgrounds, and fast I-90 freeway access. You are roughly 10 to 12 minutes from Coeur d’Alene’s Riverstone dining and Kootenai Health, and ~25 minutes from Spokane Valley. If you want a sharp 3- or 4-bedroom single-level ranch or family two-story in the high-$400Ks to mid-$500Ks, start here.
                </li>
                <li>
                  <strong>The Parkllyn (Mid-$400Ks base to $1,002,880 executive specs):</strong> Set farther north off the Highway 41 prairie corridor along N. Cassiopeia Street, The Parkllyn opens up wider mountain sightlines across open green space and stretches much higher in square footage. Alongside ~1,300 sq ft entry ranches, The Parkllyn is one of the very few places in Post Falls where you can buy a brand-new <strong>5- to 7-bedroom, 3,500–3,870 sq ft home</strong> with a main-floor guest suite and 3-car garage without waiting 14 months on a custom build.
                </li>
                <li>
                  <strong>The Post (Coming Soon · High $300,000s expected start):</strong> If your budget sits near $400,000 and you have 3 to 9 months of flexibility, Architerra’s planned 83-residence townhome community in central Post Falls advertises 1,458 to 1,600 sq ft floor plans with <strong>attached 2-car garages</strong> — a strong upcoming alternative to compare against{' '}
                  <Link
                    href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Wildflower Meadows twins ($375.6K), North Place cottages ($404K+), and Hayden Homes at Crown Reserve ($414,990+)
                  </Link>
                  .
                </li>
              </ul>

              {/* Section 3: Coeur d'Alene — The Trails & The Enclave */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Inside Coeur d’Alene: The Trails vs. Gated Signature Living at The Enclave
              </h2>

              <p className="mb-5">
                Inside{' '}
                <Link
                  href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene’s new-construction market
                </Link>
                , detached single-family land is scarce — which is why 24 of Coeur d’Alene’s 57 active 2025+ new builds are condominiums like D.R. Horton’s Pinewood ($449,995+) and Grand Mill ($639,995–$799,995). When buyers want a brand-new <strong>detached single-family house</strong> with a Coeur d’Alene address, Architerra’s two northern pockets fill a major gap:
              </p>

              <p className="mb-6">
                <strong>The Trails</strong> brings Debut and Iconic single-level and two-story plans within minutes of Coeur d’Alene parks, US-95 shopping, and Kootenai Health’s main hospital campus. Right nearby, <strong>The Enclave</strong> is a gated luxury pocket reserved exclusively for Architerra’s <strong>Signature Collection</strong> — stepping up into elevated stone-and-timber architecture, deeper 3-car garages, chef’s kitchens, and covered outdoor living rooms designed for buyers downsizing from larger acreage or relocating from higher-priced Western metros.
              </p>

              {/* Section 4: Debut vs Iconic vs Signature Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. Debut vs. Iconic vs. Signature: What Changes Inside (&amp; Out Back)
              </h2>

              <p className="mb-5">
                Before comparing an Architerra listing price against Greenstone in Montrose, Hayden Homes at Crown Reserve, or an established resale home, check which collection the home belongs to and what is included on that specific lot:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[660px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Collection</th>
                      <th className="py-3.5 px-3.5 font-semibold">Communities</th>
                      <th className="py-3.5 px-4 font-semibold">Interior &amp; Floor-Plan Profile</th>
                      <th className="py-3.5 px-4 font-semibold">Garage, Yard &amp; Addendum Watch-Out</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {collectionRows.map((row, idx) => (
                      <tr
                        key={row.tier}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.tier}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.whereBuilt}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.interiorProfile}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.lotAndGarageCheck}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-6">
                My biggest practical tip: never guess whether rear sod, backyard sprinkler zones, side-yard fencing, window blinds, or a kitchen refrigerator are included from listing photos alone. As I walk through in{' '}
                <Link
                  href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  What Post Falls Builders Don’t Include in Base Price
                </Link>
                , those items can swing your Day-1 cash outlay by $15,000 to $30,000+. And if you drive a full-size Crew-Cab pickup (19 ft 4 in+ bumper to bumper), ask me to put a physical tape measure inside the garage bay before we write an offer.
              </p>

              {/* Section 5: Loan Peak Rate Buydowns & Visit #1 Protection */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                5. Evaluating Loan Peak 4.99% / 5.49% Rate Buydowns &amp; Visit #1 Representation
              </h2>

              <p className="mb-5">
                One of Architerra’s strongest draws on completed move-in-ready homes has been its published <strong>4.99% FHA / 5.49% Conventional 30-year fixed financing promotions</strong> offered through its affiliated lender, Loan Peak Financial, on eligible quick-move-in inventory. On a $500,000 to $600,000 purchase, locking a permanent 30-year rate in the high-4% or mid-5% range often reduces your monthly principal-and-interest payment far more than negotiating a $15,000 price drop — see the exact dollar math in my{' '}
                <Link
                  href="/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho Builder Rate Buydowns vs. Price Cuts Guide
                </Link>
                .
              </p>

              <p className="mb-8">
                At the same time, always request an official{' '}
                <a
                  href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  CFPB Loan Estimate
                </a>{' '}
                and compare APR, origination charges, and credit-score tiers against an independent local mortgage broker. And before you step inside a model home at Foxtail, The Parkllyn, The Trails, or The Enclave — or fill out an online inquiry card — remember that under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho Code § 54-2085
                </a>
                , the on-site community sales agents represent the builder. Reaching out to me before Visit #1 preserves your option to have a dedicated buyer’s agent on your side (including Assigned Agency under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho Code § 54-2088
                </a>{' '}
                whenever {BROKERAGE_NAME} represents a listing) at zero added builder-price markup.
              </p>

              {/* Inline Conversion Bridge */}
              <div className="my-10">
                <HandPickedListCard
                  variant="new-construction"
                  sourcePath="/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide"
                  defaultArea="Post Falls & Coeur d'Alene"
                  eyebrowOverride="FRIENDLY LOCAL GUIDANCE · ARCHITERRA HOMES"
                  headlineOverride="Comparing Foxtail, The Parkllyn, The Trails, or The Enclave? Let Me Pull the Exact Spec Sheets."
                  subheadOverride="Share your budget, bedroom needs, or a specific Architerra home link below — I’ll email current move-in-ready specs, rear-yard and fence inclusions, and Loan Peak rate-buydown comparisons with zero obligation."
                />
              </div>

              {/* FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About Architerra Homes in North Idaho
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
                  Community locations, collection tiers, square-footage bands, active quick-move-in price ranges, and promotional financing terms were verified directly against Architerra Homes’ official North Idaho release schedules and the Coeur d’Alene MLS via {BROKERAGE_NAME} in November–December 2026. Builder prices, standing spec inventory, lot addenda, and lender promotions change without notice and must be verified in writing on the specific lot contract before signing. General real estate education, not legal or mortgage lending advice.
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
                    Your Post Falls &amp; CdA Advisor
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
                    Ask About an Architerra Spec ↓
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
                        All 12 audited spec pockets &amp; 10 builders compared
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Builder Rate Buydowns vs. Price Cuts in North Idaho
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Monthly payment math on 4.99% / 5.49% forward commitments
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          How to Buy New Construction: Visit #1, Contracts &amp; Taxes
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Pre-drywall checks, 11-month warranty &amp; Year-2 occupancy tax
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Hayden Homes at Crown Reserve: All 9 Plans ($414,990+)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Compare Post Falls’ entry detached single-family alternative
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
