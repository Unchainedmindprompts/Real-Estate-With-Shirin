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
import { IDX_NEW_CONSTRUCTION_COEUR_DALENE, IDX_SEARCH_BY_AREA } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/best-neighborhoods-coeur-dalene-idaho-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/lake-house-1604c7e6df.jpg'

const sources = [
  {
    label:
      'City of Coeur d’Alene — Municipal Parks, Waterfront, Centennial Trail & Planning Resources (checked December 2026): official municipal guidance on public lakefront parks (City Park, Independence Point, Tubbs Hill, McEuen Park), infill zoning, and neighborhood park corridors',
    url: 'https://www.cdaid.org/parks',
  },
  {
    label:
      'Coeur d’Alene Public Schools (School District 271) — School Attendance Boundaries & Enrollment Guide (checked December 2026): attendance zones serving central Coeur d’Alene, Coeur d’Alene Place, Sunshine Meadows, Riverstone, and Dalton Gardens',
    url: 'https://www.cdaschools.org/',
  },
  {
    label:
      'Kootenai Health — Level II Trauma, Heart & Cancer Regional Campus, 2003 Kootenai Health Way, Coeur d’Alene (checked December 2026): 330-bed acute-care hospital anchor adjacent to Ironwood clinics, Delcardo Village, and Meadow Ranch',
    url: 'https://www.kh.org/level-ii-trauma',
  },
  {
    label:
      'City of Dalton Gardens — Municipal Code & Residential Acreage Overview (checked December 2026): separate incorporated municipality immediately north of Coeur d’Alene featuring 1-to-2.5-acre single-family tracts and non-HOA detached shop flexibility',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'D.R. Horton Northern Idaho — Pinewood & Grand Mill Coeur d’Alene Community Releases (photographed on site December 11, 2026): brand-new 2-car-garage Coeur d’Alene residences from $449,995 at Pinewood (Downtown/Midtown border) and $639,995–$799,995 at Grand Mill (Spokane River beach & Centennial Trail)',
    url: 'https://www.drhorton.com/idaho/northern-idaho',
  },
  {
    label:
      'Idaho State Tax Commission — Homeowner’s Property Tax Exemption under Idaho Code § 63-602G (checked December 2026): exempts 50% of assessed value up to $125,000 on an owner-occupied primary residence and up to one acre of land',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/exemption/',
  },
]

export const metadata: Metadata = {
  title:
    'Best Neighborhoods in Coeur d’Alene, Idaho (2026 Buyer’s Guide): Sanders Beach, Midtown, Riverstone, CdA Place & 55+',
  description:
    'Honest 2026 neighborhood-by-neighborhood Coeur d’Alene buyer’s guide: comparing Sanders Beach & Fort Grounds, Midtown & Garden District, Spokane River / Riverstone / Grand Mill & Pinewood ($449,995+), CdA Place, Delcardo Village & Meadow Ranch 55+, and Dalton Gardens shop lots.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Coeur d’Alene Neighborhoods Compared (2026): Walkable Lake Core, River Trail, Greenbelts, 55+ & Shop Acreage',
    description:
      'Local REALTOR® & SRES® Shirin Abplanalp breaks down 6 Coeur d’Alene corridors by real 2026 prices, HOA & shop rules, Centennial Trail access, winter snow, and what to check before touring.',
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
        alt: 'Coeur d’Alene, Idaho residential architecture framed by pines near Lake Coeur d’Alene',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Neighborhoods in Coeur d’Alene, Idaho (2026 Buyer’s Guide)',
    description:
      'Compare Sanders Beach, Fort Grounds, Midtown, Riverstone & Grand Mill, Pinewood ($449,995+), CdA Place, 55+ enclaves, and Dalton Gardens.',
    images: [ogImageUrl],
  },
}

const neighborhoodMatrix = [
  {
    corridor: 'Sanders Beach & Fort Grounds',
    priceBand: '$850K – $3.5M+ (waterfront higher)',
    housingMix: 'Historic Craftsman, remodeled cottages & luxury infill near Lake CdA',
    hoaAndShopReality: 'Fort Grounds historic overlay / non-HOA grid streets; tight city lots (no RV shops)',
    bestFor: 'Walking to Sherman Ave, Tubbs Hill, City Beach & NIC shoreline without starting a car',
  },
  {
    corridor: 'Midtown & Garden District',
    priceBand: '$485K – $975K+',
    housingMix: '1920s–1960s tree-lined bungalows, brick Tudors & updated alley-garage homes',
    hoaAndShopReality: 'Mostly non-HOA city grid; alley garages; inspect older sewer lines & crawlspaces',
    bestFor: 'Mature canopy trees, walkable 4th Street cafés, and Pinewood new-build proximity ($449,995+)',
  },
  {
    corridor: 'Spokane River, Riverstone, Grand Mill & Pinewood',
    priceBand: '$449,995 (Pinewood) · $639,995–$1.6M+ (River/Riverstone)',
    housingMix: 'Brand-new 2-car-garage condos/townhomes, riverfront lofts & Bellerive custom homes',
    hoaAndShopReality: 'Condo/master HOAs cover snow, grounds & exterior rules; zero detached RV shops',
    bestFor: 'Direct Centennial Trail biking, Spokane River beach/boardwalk access & lock-and-leave ease',
  },
  {
    corridor: 'Coeur d’Alene Place & Sunshine Meadows',
    priceBand: '$515K – $785K',
    housingMix: '1995–2020s master-planned 1- and 2-story single-family homes on paved greenbelts',
    hoaAndShopReality: 'Active subdivision HOA (~$45–$95/mo); manicured parks; strict front-drive RV clocks',
    bestFor: 'Connected parks, flat walking loops, CdA #271 schools & central US-95 / I-90 convenience',
  },
  {
    corridor: 'Delcardo Village & Meadow Ranch (55+)',
    priceBand: '$475K – $675K (resale availability varies)',
    housingMix: 'Age-qualified 55+ slab-on-grade single-level twin homes, cottages & patio homes',
    hoaAndShopReality: '55+ HOPA HOAs handle lawn care & snow triggers; attached 2-car garages',
    bestFor: 'Step-free single-level living 5–8 minutes from Kootenai Health & Ironwood medical clinics',
  },
  {
    corridor: 'Dalton Gardens (Adjacent Shop-Acreage Contrast)',
    priceBand: '$875K – $1.85M+',
    housingMix: '1.0 to 2.5-acre flat irrigated estates, mid-century ranches & custom rebuilds',
    hoaAndShopReality: 'Separate city w/ zero subdivision HOAs on classic tracts; prime detached RV-shop zoning',
    bestFor: 'Keeping a 5-minute Coeur d’Alene grocery/hospital run while parking a 40-ft RV or wakeboat indoors',
  },
]

const faqs = [
  {
    q: 'How do Coeur d’Alene neighborhoods differ if the whole city takes 15 minutes to drive across?',
    a: 'Even though you can drive from the Spokane River corridor on the west to Tubbs Hill on the south or Dalton Gardens on the north in roughly 12 to 15 minutes, crossing a single arterial completely changes your lot geometry, HOA restrictions, utility age, and price per square foot. Historic South-of-Sherman streets (Sanders Beach, Fort Grounds, Garden District) trade garage depth for mature shade trees and lake walkability; north-central master plans (Coeur d’Alene Place, Sunshine Meadows) deliver wide sidewalks and pocket parks with strict RV parking clocks; the Spokane River corridor (Riverstone, Bellerive, Grand Mill, and nearby Pinewood) specializes in Centennial Trail and lock-and-leave convenience; and adjacent Dalton Gardens switches to 1-to-2.5-acre non-HOA parcels built for detached shops.',
  },
  {
    q: 'Where can I buy brand-new construction inside Coeur d’Alene city limits under $650,000?',
    a: 'Because Coeur d’Alene is bordered by Lake Coeur d’Alene, national forest hills, Post Falls, and Hayden, vacant infill land inside city limits is scarce. Checked on site in December 2026, the standout sub-$650,000 brand-new options with attached 2-car garages are D.R. Horton’s Pinewood community on the Downtown and Midtown Coeur d’Alene border (starting at $449,995 for the 3-bedroom, 1,529 sq ft Opal plan up to $529,995–$574,995 for 4-bedroom plans) and the entry plans at D.R. Horton’s Grand Mill on the Spokane River and Centennial Trail ($639,995–$799,995, featuring private neighborhood river-beach access). For detached single-family new builds on traditional yards in the $415,000–$560,000 band, most buyers also compare Post Falls 10 minutes west on I-90.',
  },
  {
    q: 'What inspections matter most when buying an older home in Midtown, the Garden District, or Sanders Beach?',
    a: 'On pre-1975 homes in Midtown, the Garden District, Fort Grounds, and Sanders Beach, I always advise running four checks beyond a standard general home inspection: (1) a sewer-line camera scope from the house cleanout all the way to the City of Coeur d’Alene street main to check for root intrusion in older clay or Orangeburg lateral pipes, (2) a continuous 48-hour EPA Zone 1 radon test, (3) an electrical panel and knob-and-tube / ungrounded branch-circuit evaluation for insurance eligibility, and (4) a crawlspace moisture, insulation, and sill-plate check, plus verifying whether the alley approach clears modern SUVs in winter snow berms.',
  },
  {
    q: 'Are there dedicated 55+ single-level neighborhoods inside Coeur d’Alene?',
    a: 'Yes. Coeur d’Alene has two established age-qualified 55+ communities — Delcardo Village (a gated 55+ pocket of modern slab-on-grade single-level attached twin homes on individually owned lots with walking paths and a community garden) and Meadow Ranch (an established 55+ enclave of single-level cottages and patio homes with mature landscaping). Both sit within minutes of Kootenai Health’s 330-bed Level II Trauma Center, Costco, and the US-95/Ironwood medical corridor. Because inventory in both is compact, many 55+ buyers compare them side by side against brand-new single-level cottages at Trutina at North Place in neighboring Post Falls ($415,000–$527,000).',
  },
  {
    q: 'Can I build a detached RV garage or shop in Coeur d’Alene Place or Riverstone?',
    a: 'Almost never. Master-planned Coeur d’Alene subdivisions such as Coeur d’Alene Place, Sunshine Meadows, The Landings, Riverstone, and Bellerive enforce recorded CC&Rs restricting outbuilding height, detached metal or oversize shop structures, and multi-day driveway RV or boat storage. If keeping a Class A/B/C motorhome, high-roof Sprinter van, or wakeboat in a heated 12-to-14-foot bay is on your must-have list while staying five minutes from Coeur d’Alene amenities, look immediately north across Hanley Avenue into Dalton Gardens (1–2.5 acre non-HOA parcels) or in Hayden and Rathdrum shop corridors.',
  },
  {
    q: 'How does winter snow Driving differ between flat Coeur d’Alene neighborhoods and view hillsides?',
    a: 'In-town Coeur d’Alene sits on a flat glacial outwash plain averaging roughly 45 to 50 inches of snow per winter — meaning neighborhoods like Midtown, Coeur d’Alene Place, Riverstone, Grand Mill, Pinewood, Delcardo Village, and Dalton Gardens drive on level, quickly plowed grids. Once you climb elevated lake-view benches such as Blackwell Hill, Armstrong Park, Fernan Hill, or East Coeur d’Alene Lake Drive, elevation, steeper grades, and north-facing timber shade hold ice weeks longer. Whenever a client considers a view-bench home remotely, I check driveway grade and sun exposure on video first.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Best Neighborhoods in Coeur d’Alene, Idaho (2026 Buyer’s Guide): Sanders Beach, Midtown, Riverstone, CdA Place & 55+',
  description:
    'Neighborhood-by-neighborhood Coeur d’Alene buyer’s guide comparing Sanders Beach & Fort Grounds, Midtown & Garden District, Spokane River / Riverstone / Grand Mill & Pinewood, Coeur d’Alene Place, Delcardo Village & Meadow Ranch 55+, and Dalton Gardens.',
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
    'best neighborhoods in Coeur dAlene Idaho',
    'Coeur dAlene neighborhoods guide',
    'where to live in Coeur dAlene ID',
    'Sanders Beach vs Midtown vs Riverstone vs Coeur dAlene Place',
    '55+ communities Coeur dAlene Delcardo Village Meadow Ranch',
    'Dalton Gardens vs Coeur dAlene real estate',
  ],
  articleSection: 'Relocation & Towns',
  wordCount: 2750,
  about: [placeStub('coeurDalene'), placeStub('kootenai')],
  spatialCoverage: placeStub('coeurDalene'),
  mentions: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('kootenai'),
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Coeur d’Alene Parks & Recreation',
      url: 'https://www.cdaid.org/parks',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Coeur d’Alene Public Schools (School District 271)',
      url: 'https://www.cdaschools.org/',
    },
    {
      '@type': 'Hospital',
      name: 'Kootenai Health',
      url: 'https://www.kh.org/level-ii-trauma',
    },
    {
      '@type': 'City',
      name: 'Dalton Gardens',
      url: 'https://daltongardens.govoffice.com/',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'D.R. Horton — Pinewood & Grand Mill Coeur d’Alene',
      url: 'https://www.drhorton.com/idaho/northern-idaho',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-602G — Homeowner’s Property Tax Exemption ($125,000 Cap)',
      legislationIdentifier: 'Idaho Code § 63-602G',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH6/SECT63-602G/',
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
      name: 'Best Neighborhoods in Coeur d’Alene, Idaho',
      item: articleUrl,
    },
  ],
}

export default function BestNeighborhoodsCoeurDaleneGuidePage() {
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
            <Link href="/areas/coeur-dalene-idaho" className="hover:text-[#8B5416] transition-colors">
              Coeur d’Alene Hub
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Coeur d’Alene Neighborhoods</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Coeur d’Alene Field Guide · Neighborhood Comparison
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">14 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Best Neighborhoods in Coeur d’Alene, Idaho (2026): An Honest Street-Level Buyer’s Guide
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            On a map, Coeur d’Alene looks simple enough — fifteen minutes end to end between the Spokane River and Lake Coeur d’Alene. On the ground, crossing a single avenue completely changes whether you can walk to a morning swim at Sanders Beach, ride the Centennial Trail from your garage door, park a Sprinter van in a heated shop, or live step-free five minutes from Kootenai Health. Here is how I walk my buyers through Coeur d’Alene’s six core residential corridors before we ever book showings.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, Coeur d'Alene and Post Falls REALTOR and SRES at BHHS Jacklin Real Estate"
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
                Licensed REALTOR® &amp; Seniors Real Estate Specialist® · BHHS Jacklin Real Estate (Riverstone Office) ·{' '}
                {LICENSE_SHORT_LABEL}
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">6 Corridors</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Lake · River · Parks · 55+
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                + Dalton Gardens shop contrast
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$449,995+</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                In-Town New Builds
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Pinewood · $601K city median
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">~45–50&quot;</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                In-Town Valley Snow
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Flat glacial grid vs. hill benches
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">35–45 Min</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Spokane Airport (GEG)
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Direct Interstate 90 corridor
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.78]">
              <p className="mb-6">
                When out-of-state or local buyers tell me they want to live in{' '}
                <Link href="/areas/coeur-dalene-idaho" className="text-[#8B5416] font-semibold hover:underline">
                  Coeur d’Alene
                </Link>
                , national portals lump every listing in <code>83814</code> and <code>83815</code> onto one pin map. That hides the three trade-offs that actually shape day-to-day life here: <strong>walkable historic lake &amp; river access vs. modern 2- and 3-car garage depth</strong>, <strong>subdivision HOA upkeep vs. detached shop freedom</strong>, and <strong>flat city-grid plowing vs. shaded hillside view driveways</strong>.
              </p>

              <p className="mb-8">
                My brokerage office at Berkshire Hathaway HomeServices Jacklin Real Estate sits right in Riverstone along the Spokane River corridor, so I am walking these exact streets every day. Below is our side-by-side Coeur d’Alene neighborhood matrix, followed by an honest breakdown of what to expect — and what to inspect — in each pocket.
              </p>

              {/* HTML Comparison Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                Coeur d’Alene Neighborhoods Compared Side by Side (2026)
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Neighborhood / Corridor</th>
                      <th className="py-3.5 px-4 font-semibold">2026 Price Band</th>
                      <th className="py-3.5 px-4 font-semibold">Home Styles &amp; Era</th>
                      <th className="py-3.5 px-4 font-semibold">HOA, Garage &amp; Shop Rules</th>
                      <th className="py-3.5 px-4 font-semibold">Everyday Fit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {neighborhoodMatrix.map((row) => (
                      <tr key={row.corridor} className="hover:bg-[#FAF7F2]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.corridor}
                        </td>
                        <td className="py-3.5 px-4 text-[#8B5416] font-semibold align-top">
                          {row.priceBand}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.housingMix}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.hoaAndShopReality}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section 1: Sanders Beach & Fort Grounds */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                1. Sanders Beach &amp; Fort Grounds: Coeur d’Alene’s Walkable Lakefront Core
              </h2>
              <p className="mb-5">
                If your picture of Coeur d’Alene is grabbing coffee on Sherman Avenue, walking under 90-year-old ponderosa pines to launch a paddleboard, or looping the 2.2-mile Tubbs Hill shoreline trail before dinner, you are picturing <strong>Sanders Beach</strong> (east of Tubbs Hill along 11th to 15th Streets) and <strong>Fort Grounds</strong> (immediately west of{' '}
                <a
                  href="https://www.cdaid.org/parks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Coeur d’Alene City Park and Independence Point
                </a>
                , wrapping toward North Idaho College and Yap-Keehn-Um Beach).
              </p>
              <p className="mb-6">
                <strong>What to check before writing an offer:</strong> Lot sizes here were platted a century ago. Even $1.2M–$2.5M remodeled cottages often rely on detached single-car or compact alley-load garages rather than modern 23-foot Crew-Cab bays. In Fort Grounds, verify historic architectural overlay guidelines before planning exterior additions, and around Sanders Beach, confirm public beach access points versus private littoral dock rights (we break down Lake Coeur d’Alene dock permits in our{' '}
                <Link
                  href="/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho lakefront property guide
                </Link>
                ).
              </p>

              {/* Section 2: Midtown & Garden District */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. Midtown &amp; the Garden District: Tree-Lined Character &amp; Non-HOA Flexibility
              </h2>
              <p className="mb-5">
                Running north from Downtown along 3rd, 4th, and Government Way toward Harrison Avenue, the <strong>Garden District</strong> and <strong>Midtown Coeur d’Alene</strong> offer some of the richest neighborhood character in North Idaho. The Garden District (roughly Foster to Harrison between 4th and 11th) blends early-1900s Craftsman porches and brick Tudors within a ten-minute walk of McEuen Park, while Midtown surrounds a lively local strip of independent restaurants, bakeries, coffee roasters, and bike shops along N 4th Street.
              </p>
              <p className="mb-6">
                <strong>My pre-offer inspection checklist here:</strong> Because most Midtown and Garden District blocks predate subdivision HOAs, you will not get letters about garden beds — and under Idaho’s 2026 ADU rules, alley-access lots often draw strong interest for detached carriage houses (see our{' '}
                <Link
                  href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene ADU &amp; guest-house zoning guide
                </Link>
                ). On pre-1970 homes, never skip a <strong>mainline sewer camera scope</strong> to the street main, an electrical panel review, a crawlspace moisture inspection, and a continuous 48-hour radon test.
              </p>

              {/* Section 3: Spokane River, Riverstone, Grand Mill & Pinewood */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Spokane River Corridor: Riverstone, Bellerive, Grand Mill &amp; In-Town Pinewood
              </h2>
              <p className="mb-5">
                West of Northwest Boulevard where Lake Coeur d’Alene flows into the Spokane River, life centers on water access and the paved <strong>North Idaho Centennial Trail</strong>. Mark and I have ridden bikes along this exact river stretch from DOMA Coffee Roasting Company straight into Downtown Coeur d’Alene more times than I can count. Along this corridor you will find four distinct options:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>Riverstone &amp; Bellerive:</strong> Mixed-use condos, restaurants, cinema, pond/park loop, and luxury custom riverfront homes ($575K condos up to $2.5M+ water-access residences).
                </li>
                <li>
                  <strong>
                    <a
                      href="https://www.drhorton.com/idaho/northern-idaho"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                    >
                      D.R. Horton at Grand Mill
                    </a>{' '}
                    ($639,995–$799,995):
                  </strong>{' '}
                  Brand-new 3-story gourmet homes with 2-car garages sitting directly beside the Centennial Trail in the Mill River / River Mill pocket, complete with private neighborhood Spokane River sandy beach and park access for paddleboarding into Lake Coeur d’Alene.
                </li>
                <li>
                  <strong>D.R. Horton at Pinewood ($449,995–$574,995):</strong> Positioned right on the Downtown and Midtown Coeur d’Alene border, delivering rare mid-$400K brand-new Coeur d’Alene construction with attached 2-car garages, quartz kitchens, central A/C, and snow/grounds/water/sewer HOA coverage.
                </li>
              </ul>
              <p className="mb-6">
                You can browse our 35 on-site Nikon Z 8 photos and 1080p walkthrough video in our dedicated{' '}
                <Link
                  href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene New Construction Guide (Pinewood, Grand Mill &amp; Custom Builders)
                </Link>{' '}
                or compare inclusions in the{' '}
                <Link
                  href="/new-construction-directory"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho New Construction Directory
                </Link>
                .
              </p>

              {/* Section 4: Coeur d'Alene Place & Sunshine Meadows */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. Coeur d’Alene Place &amp; Sunshine Meadows: Master-Planned Greenbelts &amp; Parks
              </h2>
              <p className="mb-5">
                Stretching across north-central Coeur d’Alene around Ramsey Road, Hanley Avenue, and Atlas Road, <strong>Coeur d’Alene Place</strong> ( originally master-planned by Greenstone across multiple phases) and neighboring <strong>Sunshine Meadows</strong> and <strong>The Landings</strong> are the city’s flagship greenbelt neighborhoods. Wide tree-lined boulevards, miles of off-street paved walking paths, soccer fields, and neighborhood elementary/middle schools inside{' '}
                <a
                  href="https://www.cdaschools.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Coeur d’Alene School District 271
                </a>{' '}
                make these streets effortless for daily walks and quick 10-minute hops to Costco, Prairie Shopping Center, or I-90.
              </p>
              <p className="mb-6">
                <strong>Trade-off to verify:</strong> Most resale homes here run <strong>$515,000 to $785,000</strong> with finished yards, sprinkler systems, and 2- to 3-car front or alley garages, but CC&amp;Rs strictly prohibit detached tall-door RV shops and long-term driveway trailer parking.
              </p>

              {/* Section 5: Delcardo Village & Meadow Ranch 55+ */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                5. Delcardo Village &amp; Meadow Ranch: 55+ Single-Level Pockets Near Kootenai Health
              </h2>
              <p className="mb-5">
                As a certified <strong>Seniors Real Estate Specialist® (SRES®)</strong>, one of the first things I point out to retiring buyers is where{' '}
                <a
                  href="https://www.kh.org/level-ii-trauma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Kootenai Health’s 330-bed Level II Trauma Center
                </a>{' '}
                and the Ironwood specialist clinics sit — right near the US-95 and I-90 hub in central Coeur d’Alene. Two age-qualified 55+ enclaves sit just minutes away on flat city grids:
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong>Delcardo Village (55+):</strong> Gated age-qualified community of modern slab-on-grade single-level attached twin homes on individually deeded lots, with HOA exterior/landscaping care, walking paths, and a community garden.
                </li>
                <li>
                  <strong>Meadow Ranch (55+):</strong> Established ~80-home active-adult enclave offering single-level detached cottages and patio homes with mature trees and quiet age-peer streets.
                </li>
              </ul>
              <p className="mb-6">
                Because resales in both pockets move quickly when they list, compare all 12 regional options — including brand-new single-level cottages at Trutina 55+ in Post Falls — inside our{' '}
                <Link
                  href="/55-plus-single-level-directory"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Verified 55+, Zero-Step &amp; Single-Level Directory
                </Link>{' '}
                and our flagship{' '}
                <Link
                  href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Retiring to North Idaho SRES® Guide
                </Link>
                .
              </p>

              {/* Section 6: Dalton Gardens Contrast */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                6. Dalton Gardens (&amp; View Benches): When You Want Coeur d’Alene Convenience Plus a Real RV Shop
              </h2>
              <p className="mb-5">
                Every month I talk with buyers who love Coeur d’Alene’s restaurants and lake access, then realize no in-town HOA will let them build a 36×48 heated shop for a motorhome, Sprinter van, or 25-foot wakeboat. Look one block north of Hanley Avenue into{' '}
                <a
                  href="https://daltongardens.govoffice.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Dalton Gardens
                </a>
                . Technically its own incorporated city — yet completely surrounded by the Coeur d’Alene / Hayden daily routine and served by Coeur d’Alene #271 schools — Dalton Gardens preserves flat <strong>1.0- to 2.5-acre single-family tracts</strong> without subdivision HOAs, with Dalton Water Association irrigation and wide setbacks built for detached RV garages.
              </p>
              <p className="mb-8">
                Compare Dalton Gardens parcel rules and tape-measured Hayden shop options in our{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene, Dalton Gardens &amp; Hayden RV-Shop Guide
                </Link>{' '}
                and remember to budget your primary-residence tax bill with Idaho’s{' '}
                <a
                  href="https://tax.idaho.gov/taxes/property/homeowners/exemption/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  $125,000 Homeowner’s Property Tax Exemption (Idaho Code § 63-602G)
                </a>
                .
              </p>

              {/* Inline Buyer Concierge Card */}
              <div className="my-10">
                <HandPickedListCard
                  variant="relocation-custom"
                  sourcePath="/articles/best-neighborhoods-coeur-dalene-idaho-buyer-guide"
                  defaultArea="Coeur d'Alene In-Town"
                  eyebrowOverride="PERSONAL COEUR D’ALENE HOME SEARCH"
                  headlineOverride="Comparing Coeur d’Alene Neighborhoods? Let Me Hand-Pick Homes That Fit How You Live."
                  subheadOverride="Tell me whether walkable lake/trail streets, low-maintenance 55+ living, new construction, or shop space matters most — or switch to Tab 2 and paste any Zillow link in Coeur d’Alene and I’ll check the full MLS notes and HOA rules for you."
                />
              </div>

              {/* Sources & Verification Scope */}
              <h2 className="font-cormorant text-2xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Sources &amp; Verification Scope
              </h2>
              <p className="text-sm text-[#66605A] mb-4">
                Price bands, HOA rules, and municipal references verified December 2026 against Coeur d’Alene MLS active/closed inventory and primary agency publications:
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
                Frequently Asked Questions About Coeur d’Alene Neighborhoods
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
                  From Shirin · Riverstone Office, Coeur d’Alene
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, Coeur d'Alene REALTOR and SRES"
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
                      Licensed REALTOR® &amp; Seniors Real Estate Specialist® · BHHS Jacklin Real Estate ·{' '}
                      {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#9A9590] leading-relaxed mb-6">
                  If you are narrowing down two or three Coeur d’Alene neighborhoods from out of town, I am always happy to walk a block on unedited video — showing real alley clearance, street traffic, neighbor sightlines, and winter sun exposure before you book flights.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/areas/coeur-dalene-idaho"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Explore the Coeur d’Alene Area Hub →
                  </Link>
                  <a
                    href={IDX_SEARCH_BY_AREA['coeur-dalene-idaho']}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Search Live Coeur d’Alene MLS ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Coeur d’Alene Quick Ledger
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Walkable Lake &amp; Cafés</p>
                      <p className="text-[#C4842A] font-semibold">Sanders Beach · Fort Grounds · Midtown</p>
                      <p className="text-xs text-[#9A9590]">Verify alley garage &amp; sewer scope</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">In-Town New Construction</p>
                      <p className="text-[#C4842A] font-semibold">$449,995+ Pinewood · $639,995+ Grand Mill</p>
                      <p className="text-xs text-[#9A9590]">2-car garages + snow/grounds HOA</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">55+ Single-Level Near Hospital</p>
                      <p className="text-[#C4842A] font-semibold">Delcardo Village &amp; Meadow Ranch</p>
                      <p className="text-xs text-[#9A9590]">5–8 min to 330-bed Kootenai Health</p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Detached RV &amp; Boat Shops</p>
                      <p className="text-[#C4842A] font-semibold">Dalton Gardens (1–2.5 Acres)</p>
                      <p className="text-xs text-[#9A9590]">Zero subdivision HOA shop bans</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Related Coeur d’Alene Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/areas/coeur-dalene-idaho"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        Coeur d’Alene Real Estate Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        CdA New Construction: Pinewood &amp; Grand Mill →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/how-much-do-homes-cost-coeur-dalene-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        How Much Do Homes Cost in Coeur d’Alene? →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/best-neighborhoods-post-falls-idaho-buyer-guide"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Compare: Best Neighborhoods in Post Falls →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/55-plus-single-level-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        55+ &amp; Single-Level Directory (12 Options) →
                      </Link>
                    </li>
                    <li>
                      <a
                        href={IDX_NEW_CONSTRUCTION_COEUR_DALENE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        57 Live CdA 2025+ New Builds (MLS) ↗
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
