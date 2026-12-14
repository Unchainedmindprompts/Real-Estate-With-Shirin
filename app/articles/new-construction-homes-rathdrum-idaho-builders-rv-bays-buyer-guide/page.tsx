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
import { EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { IDX_NEW_CONSTRUCTION_RATHDRUM, IDX_SEARCH_BY_AREA } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/north-idaho-adu-guest-house.jpg'

const sources = [
  {
    label:
      'City of Rathdrum — Planning, Zoning & Municipal Utility Infrastructure (checked December 2026): official municipal guidance on Rathdrum city-sewer subdivision growth along Hwy 41 and Hwy 53, lot standards, and parks',
    url: 'https://www.rathdrum.gov/',
  },
  {
    label:
      'Lakeland Joint School District 272 — Attendance Boundaries & Schools Serving Rathdrum, Twin Lakes & Spirit Lake (checked December 2026): Lakeland High School, stem/career-technical pathways, and elementary zones across Rathdrum subdivisions',
    url: 'https://www.lakeland272.org/',
  },
  {
    label:
      'Atlas Building Group — Atlas @ Trossicks Rathdrum New Construction & On-Site Tape-Measure Audit of 11530 N. Woolridge Way (verified on site December 7, 2026): 2,100 sq ft single-level Olympia A ($756,500 · MLS #26-5259) featuring a partition-free 44 ft 2 in pull-through RV Super-Bay with 13 ft 11 in door + 22 ft 7 in Crew-Cab 2-car bay',
    url: 'https://www.atlasbuildinggroup.com/',
  },
  {
    label:
      'Monogram Homes — Thayer Farms North Rathdrum New Construction & Optional 24×32×12 Detached Shop Packages (checked December 2026): Rathdrum single-level and 2-story plans ($459,900–$539,999+ across phases) engineered for shop-capable homesites',
    url: 'https://www.monogrambuilt.com/',
  },
  {
    label:
      'Panhandle Health District — Septic Permits & Rathdrum Prairie Aquifer 5-to-10-Acre Density Rules (checked December 2026): distinguishes city-sewer Rathdrum subdivisions from unincorporated Rathdrum Prairie parcels over the sole-source aquifer',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Idaho Code § 54-2053 & § 54-2085 — Real Estate Advertising Attribution & Independent Buyer Representation (checked December 2026): statutory listing attribution rules and Visit #1 builder-desk buyer representation disclosures',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
  },
]

export const metadata: Metadata = {
  title:
    'New Construction Homes in Rathdrum, Idaho (2026 Buyer’s Guide): Atlas @ Trossicks 44’2" RV Super-Bay, Thayer Farms North & Builders',
  description:
    'On-site 2026 buyer’s guide to Rathdrum, Idaho new construction: comparing Atlas @ Trossicks ($558K+ to $756.5K tape-measured 44’2" pull-through RV Super-Bay), Thayer Farms North ($459.9K–$539,999+ shop-capable lots), Radiant Lake, Timber Landing, Lakeland #272 schools & Post Falls price math.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'New Construction Homes in Rathdrum, Idaho (2026): Builders, Shop Lots & 44’ 2" RV Super-Bay Audit',
    description:
      'Compare Rathdrum’s top 2026 builders and subdivisions — Atlas @ Trossicks, Monogram at Thayer Farms North, Radiant Lake & Timber Landing — plus city sewer vs. 5–10 acre prairie septic rules.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-14T12:00:00-08:00',
    modifiedTime: '2026-12-14T12:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Single-level North Idaho new construction home with RV garage and shop utility on the Rathdrum Prairie',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New Construction Homes in Rathdrum, Idaho (2026 Buyer’s Guide)',
    description:
      'Compare Atlas @ Trossicks (44’2" RV Super-Bay), Thayer Farms North (24×32×12 shops), Radiant Lake & Timber Landing on the flat Rathdrum Prairie.',
    images: [ogImageUrl],
  },
}

const rathdrumCommunitiesMatrix = [
  {
    community: 'Atlas @ Trossicks',
    builder: 'Atlas Building Group',
    priceBand: 'From $558,000+ · Measured Olympia A spec at $756,500',
    lotAndGarage:
      '~0.20–0.25+ ac city-sewer lots; integrated 3-car & tape-measured 44’ 2" pull-through RV Super-Bay (13’ 11" clear door + 22’ 7" Crew-Cab bay)',
    standoutNote:
      'Single-level custom-grade finishes (Bosch double wall ovens, linear LED slate hearth, walk-in spa shower) w/ zero stairs',
  },
  {
    community: 'Thayer Farms North',
    builder: 'Monogram Homes (& regional phases)',
    priceBand: '$459,900 baseline plans – $539,999+ active shop-lot releases',
    lotAndGarage:
      'Wider prairie city-utility homesites engineered for optional 24×32×12 detached shops financed right into the build',
    standoutNote:
      'Rare city-sewer subdivision where CC&Rs explicitly welcome matching detached workshops instead of banning them',
  },
  {
    community: 'Radiant Lake',
    builder: 'Regional Semi-Custom & Production Builders',
    priceBand: '$485,000 – $685,000 (resales & active phases)',
    lotAndGarage:
      'Single-level ranchers & 2-story plans around a private community pond/water feature, playground & paved walking paths',
    standoutNote:
      'Scenic central Rathdrum pocket w/ quick Hwy 41 south access into Post Falls and Coeur d’Alene',
  },
  {
    community: 'Timber Landing & Hwy 41 South Infill',
    builder: 'Regional Production & Spec Builders',
    priceBand: '$445,000 – $595,000',
    lotAndGarage:
      'Traditional 2- and 3-car garage subdivision lots on flat municipal water/sewer grid',
    standoutNote:
      'Lowest maintenance footprint for buyers commuting south along widened Highway 41 toward I-90',
  },
  {
    community: 'Unincorporated Rathdrum Prairie Custom / Simplicity',
    builder: 'Simplicity by Hayden Homes & Custom Design-Build',
    priceBand: '$162+/sq ft stick-build + land ($675K–$1.35M+ finished)',
    lotAndGarage:
      '2.0 to 10+ acre flat sun-exposed parcels; detached 40×60+ heated shops & barndominiums',
    standoutNote:
      'Outside city HOA clocks; requires private well + Panhandle Health 5-to-10-acre aquifer septic compliance',
  },
]

const faqs = [
  {
    q: 'How does buying new construction in Rathdrum compare with Post Falls 8 minutes south?',
    a: 'Rathdrum and Post Falls share the same flat, sun-exposed Rathdrum Prairie floor (~40 to 48 inches of annual valley snow — far drier than Sandpoint’s 60–65+ inches) and connect directly via widened four-lane Highway 41. The difference is what your budget buys in garage and lot utility. Post Falls offers lower sub-$425K attached twin-home and cottage entry points ($375,556–$420,000), whereas Rathdrum shines from $460,000 to $775,000+ when you want wider lots, Lakeland Joint School District 272 schools, factory-integrated 44-foot pull-through RV Super-Bays (like Atlas @ Trossicks), or subdivision lots engineered for a 24×32×12 detached shop (like Thayer Farms North).',
  },
  {
    q: 'What did your on-site tape-measure audit verify at 11530 N. Woolridge Way in Atlas @ Trossicks?',
    a: 'On December 7, 2026, Mark and I physically tape-measured and filmed 11530 N. Woolridge Way in Rathdrum’s Atlas @ Trossicks ($756,500 · MLS #26-5259 · 2,100 sq ft single-level “Olympia A” · 3 bed / 2 bath on 0.23 acres · Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty). Unlike standard tract garages with an interior wall cramping your doors, its partition-free 34 ft 11 in open-span garage combines a 44 ft 2 in deep × 14 ft 11 in wide pull-through RV Super-Bay (13 ft 11 in clear front overhead door, rear pull-through roll-up door, 16 ft 2 in ceiling) right beside a 20 ft 0 in × 22 ft 7 in 2-car bay that clears a 19 ft 4 in Crew-Cab pickup with over 3 feet to spare.',
  },
  {
    q: 'Can I build a detached shop or ADU on any Rathdrum new-construction lot?',
    a: 'It depends completely on two lines: recorded subdivision CC&Rs and whether the parcel sits on City of Rathdrum municipal sewer or unincorporated Rathdrum Prairie septic. Inside city-sewer subdivisions, communities like Thayer Farms North specifically design homesites for matching detached shops (such as Monogram’s 24×32×12 shop option), whereas denser traditional subdivisions prohibit tall metal outbuildings. Outside city limits on private septic over the Rathdrum Prairie Sole-Source Aquifer, Panhandle Health District generally requires 5 acres minimum for a standard single-family septic system and 10 acres to add a second septic-connected accessory living unit (ALU/ADU).',
  },
  {
    q: 'What do Rathdrum builders exclude from base price that I should budget for before signing?',
    a: 'Just like Post Falls, always check every Rathdrum spec sheet line by line for rear-yard sod vs. bare prairie gravel/topsoil, underground sprinkler zones, perimeter vinyl or cedar fencing, window blinds, central A/C, refrigerator/washer/dryer, and RV-pad concrete flatwork behind rear pull-through garage doors. Leaving out rear sod, sprinklers, and fencing on a 0.23-acre prairie lot easily adds $18,000 to $35,000 after closing if it is not negotiated into your builder contract up front.',
  },
  {
    q: 'How long is the drive from Rathdrum new-construction neighborhoods to hospitals, Coeur d’Alene, and Spokane Airport?',
    a: 'Thanks to widened Highway 41 connecting Rathdrum straight south to Interstate 90, most Rathdrum subdivisions reach Post Falls groceries and physician-owned Northwest Specialty Hospital in 10 to 14 minutes, Kootenai Health’s 330-bed Level II Trauma Center and Riverstone/Downtown Coeur d’Alene in 18 to 22 minutes, and Spokane International Airport (GEG) in roughly 35 to 42 minutes along flat prairie and freeway corridors.',
  },
  {
    q: 'Do I need to contact Shirin before visiting a Rathdrum model home or open spec house?',
    a: 'Yes — please reach out before Visit #1! Under Idaho Code § 54-2085, the agent sitting inside a builder’s model home or spec open house represents the builder’s price and contract terms, not yours. Most builders require your buyer’s agent to register or accompany you on your very first visit; sending me a quick note first costs you nothing, never locks you into an agency contract just to ask a question, and protects your right to independent comparable-sale math, yard-inclusion checks, and third-party pre-closing + radon inspections.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'New Construction Homes in Rathdrum, Idaho (2026 Buyer’s Guide): Atlas @ Trossicks 44’2" RV Super-Bay, Thayer Farms North & Builders',
  description:
    'Comprehensive 2026 Rathdrum, Idaho new-construction buyer’s guide covering Atlas @ Trossicks, Thayer Farms North, Radiant Lake, Timber Landing, Lakeland School District 272, city sewer vs. Rathdrum Prairie Aquifer septic rules, and Post Falls price comparisons.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-14T12:00:00-08:00',
  dateModified: '2026-12-14T12:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'new construction homes Rathdrum Idaho',
    'Rathdrum Idaho home builders',
    'Atlas at Trossicks Rathdrum RV garage',
    'Thayer Farms North Rathdrum Monogram Homes',
    'Radiant Lake and Timber Landing Rathdrum',
    'RV garage new construction Rathdrum ID',
  ],
  articleSection: 'New Construction',
  wordCount: 2800,
  about: [placeStub('rathdrum'), placeStub('postFalls'), placeStub('kootenai')],
  spatialCoverage: placeStub('rathdrum'),
  mentions: [
    placeStub('rathdrum'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('kootenai'),
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Rathdrum',
      url: 'https://www.rathdrum.gov/',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Lakeland Joint School District 272',
      url: 'https://www.lakeland272.org/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Atlas Building Group — Atlas @ Trossicks',
      url: 'https://www.atlasbuildinggroup.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Monogram Homes — Thayer Farms North',
      url: 'https://www.monogrambuilt.com/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2053 — Real Estate Advertising & Brokerage Attribution',
      legislationIdentifier: 'Idaho Code § 54-2053',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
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
      name: 'New Construction Homes in Rathdrum, Idaho',
      item: articleUrl,
    },
  ],
}

export default function NewConstructionRathdrumBuyerGuidePage() {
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
            <Link href="/areas/rathdrum-idaho" className="hover:text-[#8B5416] transition-colors">
              Rathdrum Hub
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Rathdrum New Construction</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              On-Site Measured Field Guide · Rathdrum Builders &amp; RV Bays
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">13 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            New Construction Homes in Rathdrum, Idaho (2026): Builders, Shop-Capable Subdivisions &amp; 44’ 2&quot; RV Super-Bays
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Ten minutes north of my front door in Post Falls, Rathdrum has quietly become Kootenai County’s capital for brand-new single-level ranchers that actually fit North Idaho toys — Crew-Cab pickups, high-roof Sprinter vans, wakeboats, fifth-wheels, and matching detached workshops. After tape-measuring and filming Rathdrum’s newest pull-through RV Super-Bay spec on site this month, I put together this complete buyer’s guide to Rathdrum’s builders, subdivisions, school boundaries, and prairie septic rules.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, Rathdrum and Post Falls new construction REALTOR and SRES"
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
                Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Metric Dark Bar */}
      <section className="bg-[#1C1A17] py-8 border-t border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">44’ 2&quot;</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Measured RV Super-Bay
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                13’ 11&quot; door · Atlas @ Trossicks
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$460K–$760K</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Core New-Build Band
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                City-sewer ranch &amp; shop lots
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">~42–48&quot;</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Flat Prairie Snowfall
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Wide, level Hwy 41 &amp; 53 grid
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">Lakeland #272</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Public School District
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                12 min to Post Falls · 20 min CdA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Article + Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.78]">
              <p className="mb-6">
                When buyers compare our{' '}
                <Link href="/areas/rathdrum-idaho" className="text-[#8B5416] font-semibold hover:underline">
                  Rathdrum, Idaho area guide
                </Link>{' '}
                against{' '}
                <Link
                  href="/areas/post-falls-idaho/new-construction"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Post Falls new construction
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene new construction
                </Link>
                , Rathdrum fills a specific gap that neither neighbor can match at the same dollar figure: <strong>flat, sun-drenched prairie lots with real garage depth and shop-friendly CC&amp;Rs</strong>, backed by Rathdrum Mountain views to the northwest and{' '}
                <a
                  href="https://www.lakeland272.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Lakeland Joint School District 272
                </a>
                .
              </p>

              {/* HTML Comparison Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                Rathdrum New-Construction Subdivisions &amp; Builders Compared (2026)
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Rathdrum Community</th>
                      <th className="py-3.5 px-4 font-semibold">Primary Builder(s)</th>
                      <th className="py-3.5 px-4 font-semibold">2026 Price Band</th>
                      <th className="py-3.5 px-4 font-semibold">Lot, RV Bay &amp; Shop Setup</th>
                      <th className="py-3.5 px-4 font-semibold">Why Buyers Pick It</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {rathdrumCommunitiesMatrix.map((row) => (
                      <tr key={row.community} className="hover:bg-[#FAF7F2]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.community}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.builder}</td>
                        <td className="py-3.5 px-4 text-[#8B5416] font-semibold align-top">
                          {row.priceBand}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.lotAndGarage}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.standoutNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section 1: Atlas @ Trossicks */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                1. Atlas @ Trossicks: Tape-Measured 44’ 2&quot; Pull-Through RV Super-Bay &amp; Custom-Grade Single-Level Living
              </h2>
              <p className="mb-5">
                Built by{' '}
                <a
                  href="https://www.atlasbuildinggroup.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Atlas Building Group
                </a>{' '}
                (with published community plans starting around <strong>$558,000+</strong> up into upper-$700K RV Super-Bay specs), <strong>Atlas @ Trossicks</strong> is the benchmark I show buyers who want luxury custom interior finishes paired with serious rig clearance on a manageable city-sewer lot.
              </p>
              <p className="mb-5">
                On December 7, 2026, Mark and I walked through, tape-measured, and filmed the completed <strong>2,100 sq ft single-level “Olympia A”</strong> spec at <strong>11530 N. Woolridge Way, Rathdrum, ID 83858</strong> (<strong>$756,500 · MLS #26-5259</strong> · <em>Built by Atlas Building Group · Listing courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty</em>). Here is what our physical tape measure confirmed:
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong>Partition-Free 34’ 11&quot; Open-Span Garage Width:</strong> Zero center dividing wall between the 2-car garage and the RV bay, so truck doors swing wide open without dinging fenders.
                </li>
                <li>
                  <strong>44’ 2&quot; × 14’ 11&quot; Pull-Through RV Super-Bay:</strong> Cleared by a <strong>13 ft 11 in tall front overhead door</strong>, a <strong>16 ft 2 in ceiling</strong>, and a rear pull-through roll-up door leading out to the backyard — easily swallowing our 24 ft 2 in high-roof Sprinter 170 EXT benchmark with 20 full feet to spare.
                </li>
                <li>
                  <strong>22’ 7&quot; Deep Crew-Cab 2-Car Side:</strong> Most production 2-car garages measure 19.5–20 feet and barely close behind a full-size pickup. At 22 ft 7 in deep × 20 ft 0 in wide, a 19 ft 4 in Crew-Cab truck parks comfortably with 3 ft 3 in of workbench walk-around space.
                </li>
                <li>
                  <strong>100% Step-Free Single-Level Interior:</strong> Floor-to-ceiling charcoal slate linear fireplace with floating LED hearth, waterfall quartz island, Bosch double wall ovens + Bosch 5-burner gas cooktop, secondary prep sink in the walk-in pantry, and a walk-in slate primary spa shower (watch the 54-second 1080p tour in our{' '}
                  <Link
                    href="/new-construction-directory#atlas-trossicks-11530-woolridge-olympia-a"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    New Construction Directory
                  </Link>{' '}
                  or{' '}
                  <Link
                    href="/rv-garage-directory#11530-woolridge-way-atlas-trossicks"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    RV Garage Directory
                  </Link>
                  ).
                </li>
              </ul>

              {/* Section 2: Thayer Farms North */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. Thayer Farms North: City-Sewer Subdivision Homesites Built for Detached Shops
              </h2>
              <p className="mb-5">
                If you prefer a detached workshop separated from your living room — without taking on 5 acres of pasture mowing, private-well maintenance, and snowplowing — <strong>Thayer Farms North</strong> in{' '}
                <a
                  href="https://www.rathdrum.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Rathdrum
                </a>{' '}
                solves that exact puzzle. Across its phases (from earlier $459,900 baseline plans up to{' '}
                <a
                  href="https://www.monogrambuilt.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Monogram Homes’
                </a>{' '}
                <strong>$539,999+</strong> active releases), Thayer Farms North pairs municipal utilities with generous side-yard access and optional <strong>24×32×12 detached shops</strong> financed directly into your construction package.
              </p>
              <p className="mb-6">
                Before picking a lot in Thayer Farms North (or any shop-lot subdivision), always let me check the specific lot’s side-yard setback and roof-eave overhang so an 8’6&quot;-wide boat trailer or travel trailer has a straight, unobstructed shot past the house corner.
              </p>

              {/* Section 3: Radiant Lake & Timber Landing */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Radiant Lake &amp; Timber Landing: Pond Paths &amp; Easy Hwy 41 Commuting
              </h2>
              <p className="mb-6">
                Not every Rathdrum buyer needs a 44-foot RV door. If you want a quiet, flat, friendly neighborhood with mountain views and lower cost per square foot than central Coeur d’Alene, <strong>Radiant Lake</strong> centers around a private neighborhood water feature, walking loop, and park space ($485K–$685K across single-level and 2-story plans), while <strong>Timber Landing</strong> and south-side Hwy 41 infill pockets ($445K–$595K) give Spokane and Coeur d’Alene commuters the quickest straight shot south onto four-lane Highway 41 toward Interstate 90.
              </p>

              {/* Section 4: City Sewer vs. Rathdrum Prairie Aquifer Septic */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. Crucial Rathdrum Rule: City Sewer Subdivisions vs. 5–10 Acre Prairie Septic
              </h2>
              <p className="mb-5">
                Rathdrum sits atop the <strong>Rathdrum Prairie Sole-Source Aquifer</strong>, which supplies clean drinking water to hundreds of thousands of Inland Northwest residents. Because{' '}
                <a
                  href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Panhandle Health District
                </a>{' '}
                protects that groundwater strictly, utility lines dictate what you can build:
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong>Inside City of Rathdrum Municipal Sewer Subdivisions (Atlas @ Trossicks, Thayer Farms North, Radiant Lake, Timber Landing):</strong> You can own a low-upkeep 0.18- to 0.30-acre lot without septic drainfield reserve restrictions — and under Idaho’s 2026 city ADU law, city-sewer lots follow municipal zoning rather than 10-acre septic minimums.
                </li>
                <li>
                  <strong>Unincorporated Rathdrum Prairie Acreage (On-Your-Land Custom / Simplicity Builds):</strong> New septic permits over the aquifer typically require a <strong>5.0-acre minimum parcel</strong> for one residence and <strong>10.0 acres</strong> to add a second septic-connected guest house or shop apartment (see our{' '}
                  <Link
                    href="/articles/buying-property-prairie-wells-septic-roads"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Prairie Wells, Septic &amp; Roads Guide
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/articles/new-construction-north-idaho-builders-costs-process"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Cost to Build On Your Land in North Idaho
                  </Link>
                  ).
                </li>
              </ul>

              {/* Section 5: Rathdrum vs Post Falls Math */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                5. Rathdrum vs. Post Falls New-Build Math: Which Fits You Better?
              </h2>
              <p className="mb-8">
                Even though overall city median sale prices in Post Falls (~$521K–$525K) and Rathdrum (~$520K) sit almost neck-and-neck (see our{' '}
                <Link
                  href="/articles/post-falls-vs-rathdrum-which-is-right-for-you"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Post Falls vs. Rathdrum Buyer Comparison
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/how-much-do-homes-cost-rathdrum-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  How Much Do Homes Cost in Rathdrum?
                </Link>
                ), your dollar buys two different shapes of real estate. Choose <strong>Post Falls</strong> if you want sub-$425K twin homes/cottages, age-qualified 55+ living at Trutina, or a 5-minute I-90 ramp to Spokane. Choose <strong>Rathdrum</strong> if you want breathing room against Rathdrum Mountain, Lakeland #272 schools, and purpose-built Crew-Cab, detached-shop, or 44-foot RV Super-Bay new construction.
              </p>

              {/* New Construction Concierge Card (variant="new-construction", defaultArea="Post Falls & Rathdrum") */}
              <div className="my-10">
                <HandPickedListCard
                  variant="new-construction"
                  sourcePath="/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide"
                  defaultArea="Post Falls & Rathdrum"
                  eyebrowOverride="FRIENDLY LOCAL GUIDANCE · RATHDRUM NEW CONSTRUCTION"
                  headlineOverride="Comparing Rathdrum Builders or RV-Bay Specs? Let Me Check What’s Included Before You Visit."
                  subheadOverride="Tell me your rig length, shop wish list, or target budget and I’ll send over active Rathdrum & Prairie builds — or tap Tab 2 to paste any spec listing and I’ll check rear sod, fencing, A/C inclusions, and garage depth for you."
                />
              </div>

              {/* Sources & Verification Scope */}
              <h2 className="font-cormorant text-2xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Sources &amp; Verification Scope
              </h2>
              <p className="text-sm text-[#66605A] mb-4">
                On-site tape measurements, MLS attributions (Idaho Code § 54-2053), builder schedules, and aquifer septic rules verified December 2026:
              </p>
              <ul className="space-y-2.5 text-sm text-[#5C5650] mb-12 list-disc pl-5">
                {sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] hover:underline font-medium"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* 6 DOM-Synced FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-6 font-semibold">
                Frequently Asked Questions About Rathdrum New Construction
              </h2>
              <div className="space-y-6 mb-10">
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="p-6 bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm"
                  >
                    <h3 className="font-dm-sans font-semibold text-[#1C1A17] text-base mb-3">
                      {faq.q}
                    </h3>
                    <p className="font-dm-sans text-[16.5px] text-[#5C5650] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>

              {/* Warm Author Closing Card */}
              <div className="bg-[#1C1A17] rounded-sm p-8 mt-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                  From Shirin · On-Site Tape-Measure &amp; Builder Advocacy
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, Rathdrum new construction buyer's agent"
                    className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                    width={56}
                    height={56}
                    sizes="56px"
                  />
                  <div>
                    <p className="font-cormorant text-2xl text-[#F5EFE6] font-semibold mb-1">
                      Shirin Abplanalp, SRES®
                    </p>
                    <p className="font-dm-sans text-sm text-[#9A9590]">
                      Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#9A9590] leading-relaxed mb-6">
                  Have a specific truck, Sprinter, fifth-wheel, or wakeboat that has to clear the garage door? Send me the height and overall trailer length — I am happy to take a physical tape measure to any Rathdrum spec home before you tour or fly in.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/new-construction-directory"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Open Verified New Construction Directory →
                  </Link>
                  <a
                    href={IDX_NEW_CONSTRUCTION_RATHDRUM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Browse Live Rathdrum 2025+ Builds ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Rathdrum New-Build Snapshot
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Pull-Through RV Super-Bays</p>
                      <p className="text-[#C4842A] font-semibold">Atlas @ Trossicks ($558K–$756.5K)</p>
                      <p className="text-xs text-[#9A9590]">
                        11530 Woolridge measured 44’2&quot; × 13’11&quot; door
                      </p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Detached Shop Subdivision</p>
                      <p className="text-[#C4842A] font-semibold">Thayer Farms North ($539,999+)</p>
                      <p className="text-xs text-[#9A9590]">
                        Monogram Homes 24×32×12 shop option
                      </p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Pond &amp; Commuter Pockets</p>
                      <p className="text-[#C4842A] font-semibold">Radiant Lake &amp; Timber Landing</p>
                      <p className="text-xs text-[#9A9590]">
                        $445K–$685K along widened Hwy 41
                      </p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Aquifer Septic Rule</p>
                      <p className="text-[#C4842A] font-semibold">City Sewer vs. 5–10 Acres</p>
                      <p className="text-xs text-[#9A9590]">
                        Verify municipal sewer before planning ADUs
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Companion Rathdrum &amp; Shop Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/areas/rathdrum-idaho"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        Rathdrum, Idaho Area &amp; Video Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/new-construction-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        North Idaho New Construction Directory →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/rv-garage-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Tape-Measured RV Garage &amp; Shop Directory →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Post Falls &amp; Rathdrum RV-Shop Guide →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/post-falls-vs-rathdrum-which-is-right-for-you"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Post Falls vs. Rathdrum Comparison →
                      </Link>
                    </li>
                    <li>
                      <a
                        href={IDX_SEARCH_BY_AREA['rathdrum-idaho']}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        All Active Rathdrum MLS Listings ↗
                      </a>
                    </li>
                  </ul>
                  <div className="pt-3 border-t border-[#E8DDD0] text-xs text-[#66605A] space-y-1">
                    <p>
                      Direct / Text:{' '}
                      <a href={PHONE_HREF} className="text-[#8B5416] font-semibold hover:underline">
                        {PHONE_DISPLAY}
                      </a>
                    </p>
                    <p>
                      Email:{' '}
                      <a href={`mailto:${EMAIL}`} className="text-[#8B5416] hover:underline">
                        {EMAIL}
                      </a>
                    </p>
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
