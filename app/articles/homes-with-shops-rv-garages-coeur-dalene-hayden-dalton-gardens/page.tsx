import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  AGENT_AUTHOR_STUB,
  BRAND_PUBLISHER_STUB,
  jsonLdGraph,
  placeStub,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import {
  IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
  IDX_SHOP_LOT_CANDIDATES_HAYDEN,
  IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/community-atlas/hayden-idaho.webp'

const sources = [
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin kvCORE IDX live filter check (checked November 30, 2026): Active + Coming Soon single-family homes on 0.25+ acres returned 28 results in Coeur d’Alene ($499,000+), 26 results in Hayden ($430,000+), and 259 results across Kootenai County on 0.50+ acres',
    url: IDX_SHOP_LOT_CANDIDATES_HAYDEN,
    ownIdx: true,
  },
  {
    label:
      'Timbered Ridge Homes — Trail Creek Estates (1455 W Dakota Ave, Hayden, ID 83835), Ridge Series & Custom Series (checked November 30, 2026): half-acre Hayden homesites with custom build options for detached or attached shops and ADUs; Ridge Series (2,221–3,401 sq ft, R-19 insulated 3-car garages with insulated overhead doors), Custom Series (2,500+ sq ft sprawling garages/workshops), 5-acre Lone Mountain Estates packages, and Bring Your Own Land',
    url: 'https://timberedridge.com/communities/trail-creek-estates/',
    ownIdx: false,
  },
  {
    label:
      'City of Dalton Gardens Municipal Code & Planning Standards (checked November 2026): residential zoning caps total parcel lot coverage at 40% (counting principal residence, accessory shops/outbuildings, and paved driveways/patios), restricts residential accessory building height to 25 feet or 2 stories, requires structural building permits above 200 sq ft, and prohibits building over Dalton Gardens Irrigation District (DGID) pipeline easements',
    url: 'https://www.daltongardens.gov/',
    ownIdx: false,
  },
  {
    label:
      'Kootenai County Community Development — Building & Snow-Load Engineering Standards (checked November 2026): accessory structures over 200 sq ft in unincorporated Kootenai County require structural building permits and compliance with parcel-specific ground/roof snow-load zones derived from University of Idaho snow-load guidelines',
    url: 'https://www.kcgov.us/196/Community-Development',
    ownIdx: false,
  },
  {
    label:
      'Panhandle Health District — Subsurface Sewage & Aquifer Protection Rules (checked November 2026): parcels outside municipal sewer over the Spokane Valley–Rathdrum Prairie Aquifer must preserve both an active drainfield and an unencumbered 100% replacement reserve drainfield area',
    url: 'https://panhandlehealthdistrict.org/environmental-health/land-development-and-sewage/',
    ownIdx: false,
  },
]

export const metadata: Metadata = {
  title:
    'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden, ID (2026 Guide)',
  description:
    'Why Coeur d’Alene HOA subdivisions block RV parking, how Dalton Gardens 1–2.5 acre no-HOA shop lots and Hayden semi-custom RV-bay builds (Trail Creek Estates, Lancaster/Rimrock) compare, plus wakeboat + fifth-wheel door math.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden, ID (2026 Guide)',
    description:
      'Compare Coeur d’Alene foothills, Dalton Gardens 1–2.5 acre shop tracts, and Hayden semi-custom RV-garage builds — verified November 30, 2026.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-11-30T00:00:00-08:00',
    modifiedTime: '2026-11-30T00:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const submarketMatrix = [
  {
    submarket: 'In-Town Coeur d’Alene Subdivisions (CdA Place, The Landings, Hawk’s Nest)',
    lotProfile: '0.14 – 0.24 ac municipal-sewer lots',
    hoaReality: 'Strict CC&Rs: 24–72 hr RV/boat driveway limit; detached shops rarely allowed',
    shopArchetype: 'Extended 3-car tandem bays; rare custom attached RV bays on corner/cul-de-sac lots',
    verifiedSupply: '28 active 0.25+ ac CdA SFH ($499K+, mostly outer benches & county islands)',
  },
  {
    submarket: 'Outer Coeur d’Alene Foothills (Canfield, Nettleton Gulch, Fernan, East CdA)',
    lotProfile: '0.35 – 5+ ac sloped view & timbered parcels',
    hoaReality: 'Mixed road-maintenance agreements or older custom CC&Rs; verify slope & aprons',
    shopArchetype: 'Tuck-under RV bays, daylight-basement boat storage, terraced detached workshops',
    verifiedSupply: 'Included in 28 CdA 0.25+ ac & 259 Kootenai 0.50+ ac active feeds',
  },
  {
    submarket: 'Dalton Gardens (Hanley Ave to Prairie Ave · US-95 East)',
    lotProfile: 'Flat 1.0 – 2.5 ac historic irrigated grid tracts',
    hoaReality: 'No subdivision HOA on classic tracts; governed by City of Dalton Gardens code',
    shopArchetype: '30×40 to 40×60 detached heated stick-frame or steel shops, car lifts & RV barns',
    verifiedSupply: 'Scarce turnover; check 40% total lot-coverage cap & DGID irrigation easements',
  },
  {
    submarket: 'Hayden & Hayden Lake West (Trail Creek Estates, Lancaster, Rimrock, Wyoming)',
    lotProfile: '0.35 – 2+ ac flat-to-wooded lots near Hayden Lake',
    hoaReality: 'Shop-friendly semi-custom subdivisions + non-HOA half-acre and 1–2 acre pockets',
    shopArchetype: 'Attached 12–14 ft RV + wakeboat bays & custom detached shop/ADU packages',
    verifiedSupply: '26 active 0.25+ ac Hayden SFH ($430K+, checked Nov 30, 2026)',
  },
]

const dualToyMatrix = [
  {
    combo: '22–25 ft Wake / Surf Boat on Tandem Trailer (Honeysuckle / Tobler Launch Rig)',
    heightCheck: '8.5–9.5 ft tower folded · 11.0–11.8 ft tower up w/ bimini & speakers',
    doorSpec: '10 ft door minimum (folded) · 12 ft × 12 ft door for tower-up pull-in',
    bayFootprint: '32–36 ft clear depth (check swing-tongue + swim platform) + trench floor drain',
  },
  {
    combo: 'High-Roof Sprinter 3500 / Revel / Sportsmobile (w/ Rooftop A/C + Cargo Box)',
    heightCheck: '10.5–11.5 ft loaded height',
    doorSpec: '12 ft high (144") overhead door + high-lift tracks & side-mount jackshaft opener',
    bayFootprint: '30–36 ft depth × 14+ ft bay width + dedicated 30A/50A wall receptacle',
  },
  {
    combo: 'Fifth-Wheel, Class A Diesel Pusher or Triple-Axle Toy Hauler',
    heightCheck: '12.6–13.6 ft roof A/C & Winegard/Starlink height',
    doorSpec: '14 ft high (168") × 12–14 ft wide commercial insulated door',
    bayFootprint: '45–52+ ft depth (or pull-through front/rear 14-ft doors) + level approach apron',
  },
  {
    combo: 'Dual Rig: Wakeboat + Fifth-Wheel / Car-Collector Lift Setup (Dalton / N. Hayden)',
    heightCheck: '12 ft two-post lift peak + 13.5 ft coach clearance',
    doorSpec: 'Twin bays: one 12-ft door + one 14-ft door (mind Dalton Gardens 25-ft ridge cap)',
    bayFootprint: '36×48 or 40×60 detached shop w/ 200A subpanel, 6" 4,000-PSI slab & radiant heat',
  },
]

const faqs = [
  {
    q: 'Why is it so hard to find a home with an RV garage inside Coeur d’Alene city limits?',
    a: 'Most post-1995 subdivisions inside Coeur d’Alene city limits — including Coeur d’Alene Place, The Landings at Waterford, and infill pockets — sit on 0.14-to-0.22-acre municipal lots with HOA CC&Rs that prohibit detached metal/pole buildings, cap accessory roof ridges below RV-door height, and restrict driveway RV or boat parking to 24-to-72-hour loading windows. Checked on November 30, 2026, only 28 active single-family listings in Coeur d’Alene sat on 0.25+ acres ($499,000+), mostly on older county islands or sloped foothill lots where driveway departure angles can still scrape a long trailer. Driving five minutes north across Hanley Avenue into Dalton Gardens or Hayden opens up flat 0.5-to-2.5-acre shop country.',
  },
  {
    q: 'Does Dalton Gardens have HOAs, and what are the rules for building a shop there?',
    a: 'Classic 1-to-2.5-acre residential tracts in Dalton Gardens generally have no subdivision HOA, making it the most sought-after close-in shop neighborhood near Coeur d’Alene. However, Dalton Gardens is an incorporated city with three strict municipal checks: (1) total residential lot coverage generally cannot exceed 40% of the parcel — and Dalton Gardens counts your house, detached shop, covered patios, AND paved asphalt/concrete driveways toward that 40%; (2) residential accessory structures are typically capped at 25 feet in height (or two stories) and require a structural building permit above 200 sq ft; and (3) you cannot pour a slab or build over a Dalton Gardens Irrigation District (DGID) buried pipeline easement.',
  },
  {
    q: 'Can you build a new construction home with a shop or RV garage in Hayden, Idaho?',
    a: 'Yes. Hayden is the top corridor near Lake Coeur d’Alene and Hayden Lake for semi-custom and custom shop builds. For example, Timbered Ridge Homes builds on half-acre homesites at Trail Creek Estates (off Ramsey Road and W Dakota Avenue in Hayden) with custom options for attached or detached shops and ADUs alongside R-19 insulated 3-car garages in its Ridge Series (2,221–3,401 sq ft) and Custom Series (2,500+ sq ft), plus Bring-Your-Own-Land builds on 0.5-to-5-acre parcels along Lancaster, Rimrock, and Wyoming Avenue. Always register your buyer’s agent before contacting a builder directly so you retain independent contract and inspection representation.',
  },
  {
    q: 'What garage door size do I need to store a Hayden Lake wakeboat or surf boat at home?',
    a: 'A modern 22-to-25-foot wake/surf boat on a tandem trailer typically measures 27 to 31 feet long even with a folding swing-tongue (and 32+ feet fixed) and stands roughly 8.5 to 9.5 feet tall with the tower folded — or 11 to nearly 12 feet with the tower, speakers, and bimini left up. A standard 7- or 8-foot residential door will not clear it even folded. Target a minimum 10-foot-tall by 12-foot-wide door for tower-folded storage, or a 12-foot-tall by 12-foot-wide door with 34 to 38 feet of clear bay depth if you want to back straight in from Honeysuckle Beach without dropping the tower every evening.',
  },
  {
    q: 'How does Dalton Gardens and Hayden compare to Rathdrum or Athol for shop properties?',
    a: 'Dalton Gardens and Hayden win on location: you sit 5 to 12 minutes from downtown Coeur d’Alene, Kootenai Health, Sherman Avenue dining, and Hayden Lake boat launches, which commands a substantial land-value premium on 1-to-2-acre shop properties. If your budget prioritizes maximum shop square footage or 2-to-5+ acres per dollar and you don’t mind adding 10 to 20 minutes to the Coeur d’Alene drive, Rathdrum (west on the Prairie) and Athol/Spirit Lake (north up US-95) deliver noticeably lower entry prices for similar shop dimensions.',
  },
  {
    q: 'What utility checks matter most on Dalton Gardens and unincorporated Hayden shop lots?',
    a: 'Verify four items during your inspection window: (1) sewer vs. septic — in-town Hayden subdivisions often connect to Hayden Area Regional Sewer Board lines, whereas Dalton Gardens and northern Hayden acreage rely on septic systems where Panhandle Health District requires a protected 100% replacement drainfield that a shop slab cannot cover; (2) irrigation easements — locate DGID or Avondale/Hayden Lake Irrigation District lines before planning a driveway or shop addition; (3) electrical service — confirm whether the meter base is 200A or 320A/400A if running a 100A–200A shop subpanel, welder, lift, and 50A RV outlet; and (4) permitted status of existing shops with Kootenai County or city building records.',
  },
]

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden, ID (2026 Buyer’s Guide)',
  description:
    'Why Coeur d’Alene HOA subdivisions block RV parking, how Dalton Gardens 1–2.5 acre no-HOA shop lots and Hayden semi-custom RV-bay builds (Trail Creek Estates, Lancaster/Rimrock) compare, plus wakeboat + fifth-wheel door math.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1400,
    height: 1050,
    caption:
      'Boat slip and timbered shoreline on Hayden Lake in Kootenai County, minutes from Hayden and Dalton Gardens shop-home neighborhoods.',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-11-30T00:00:00-08:00',
  dateModified: '2026-11-30T00:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'homes with RV garage Coeur dAlene Idaho',
    'homes for sale with shop Hayden Idaho',
    'Dalton Gardens homes with shops',
    'new construction RV garage Hayden ID',
    'Trail Creek Estates Hayden Timbered Ridge Homes',
    'wakeboat garage door height Hayden Lake',
  ],
  articleSection: 'Buyer Resources',
  wordCount: 2400,
  about: [
    placeStub('coeurDalene'),
    placeStub('hayden'),
    {
      '@type': 'City',
      name: 'Dalton Gardens',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
  ],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
  ],
  citation: sources.map((s) => ({ '@type': 'WebPage', name: s.label, url: s.url })),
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
      name: 'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden',
      item: articleUrl,
    },
  ],
}

export default function ShopsAndRvGaragesCdaHaydenDaltonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      {/* Editorial Header */}
      <section className="bg-[#F5EFE6] pt-36 pb-14">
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
              Coeur d’Alene
            </Link>
            <span className="mx-2">·</span>
            <Link href="/areas/hayden-idaho" className="hover:text-[#8B5416] transition-colors">
              Hayden
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Shops &amp; RV Garages</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              North Idaho RV Garage &amp; Shop Series · Corridor 2 of 3
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Verified November 30, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Homes with Shops &amp; RV Garages in Coeur d’Alene, Dalton Gardens &amp; Hayden, Idaho:
            HOA Walls, 1–2 Acre Tracts &amp; Wakeboat Clearance
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Type <em>“homes with RV garage Coeur d’Alene”</em> into a national listing portal and you
            run straight into a geographic mismatch: inside Coeur d’Alene city limits, standard
            subdivision HOAs restrict driveway boat and RV parking to 24–72 hours and ban tall
            outbuildings — yet five minutes north across Hanley Avenue sits{' '}
            <strong>Dalton Gardens</strong> (flat 1-to-2.5-acre no-HOA shop country) and{' '}
            <strong>Hayden</strong> (semi-custom half-acre RV-bay builds and Hayden Lake wakeboat
            storage). Here is how the central Kootenai corridor actually works.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, licensed REALTOR at BHHS Jacklin Real Estate in Coeur d'Alene, Idaho"
              className="w-10 h-10 rounded-full object-cover"
              width={40}
              height={40}
              sizes="40px"
            />
            <div>
              <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
              <p className="font-dm-sans text-xs text-[#66605A]">
                Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate (Riverstone, CdA) ·{' '}
                {LICENSE_SHORT_LABEL}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#E8DDD0]" />

      {/* 4-Metric Snapshot Bar */}
      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">28 vs. 26</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                CdA vs. Hayden 0.25+ Ac SFH
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Live MLS check · Nov 30, 2026
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">1 – 2.5 Ac</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Dalton Gardens Tracts
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                40% lot-coverage cap · 25-ft ridge
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0.50 Ac+</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Hayden Shop-Build Lots
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Trail Creek Estates &amp; N. Hayden
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">12–14 ft</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Wakeboat &amp; Coach Doors
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Tower-up surf boats vs. fifth-wheels
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sculpted Sticky Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              {/* Hayden Lake Feature Photo */}
              <figure className="mb-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/community-atlas/hayden-idaho.webp"
                    alt="Private boat dock and forested shoreline on Hayden Lake, minutes from Hayden and Dalton Gardens shop-friendly neighborhoods"
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                    priority
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-[#66605A] border-t border-[#E8DDD0]">
                  Hayden Lake’s public launches (Honeysuckle Beach, Sportsman’s Park, Tobler Marina)
                  and Lake Coeur d’Alene’s ramps drive intense demand for 34-to-50-foot indoor boat
                  and RV bays across Dalton Gardens and Hayden.
                </figcaption>
              </figure>

              <p className="mb-6">
                Relocating buyers who anchor their search on{' '}
                <Link
                  href="/areas/coeur-dalene-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Coeur d’Alene
                </Link>{' '}
                almost always want the same combination: ten-minute access to Sherman Avenue, Tubbs
                Hill, and Lake Coeur d’Alene — plus a heated shop or tall indoor bay for a 24-foot
                surf boat, Sprinter camper van, or fifth-wheel. Then they tour three neighborhoods in
                town and realize every garage door stops at 8 feet tall and every CC&amp;R packet bans
                side-yard trailers.
              </p>

              <p className="mb-10">
                Unlike the flat commuter prairie covered in Part 1 of our series (
                <Link
                  href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Homes with Shops &amp; RV Garages in Post Falls &amp; Rathdrum
                </Link>
                ), the central US-95 corridor splits sharply at Hanley Avenue. Understanding where
                Coeur d’Alene’s municipal grid ends — and where{' '}
                <strong>Dalton Gardens</strong> and{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Hayden
                </Link>{' '}
                begin — saves months of dead-end showings.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                1. Why Searching “RV Garage Coeur d’Alene” Hits an HOA Wall — and Where to Look 5
                Minutes North
              </h2>

              <p className="mb-6">
                Inside Coeur d’Alene city limits, land scarcity between Lake Coeur d’Alene, I-90, and
                Canfield Mountain pushed almost all 1995–2026 subdivision development onto 6,000-to-9,500-square-foot
                city-sewer parcels. In master-planned neighborhoods such as{' '}
                <strong>Coeur d’Alene Place</strong>, <strong>The Landings at Waterford</strong>, and{' '}
                <strong>Hawk’s Nest</strong>, recorded CC&amp;Rs typically enforce two rules that rule
                out year-round rig storage:
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">24-to-72-hour driveway staging clocks:</strong>{' '}
                  Boats, campers, high-roof vans, and enclosed trailers cannot remain on streets or
                  front driveways past a brief seasonal prep window, and 6-foot side fences rarely
                  conceal an 11-foot wake tower or Sprinter A/C shroud.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Outbuilding footprint &amp; ridge caps:</strong>{' '}
                  Detached steel or pole shops are prohibited outright in most in-town HOAs, while
                  tight 5-to-10-foot side setbacks prevent trailering into the backyard.
                </li>
              </ul>

              <p className="mb-8">
                When we audited live Coeur d’Alene MLS inventory on <strong>November 30, 2026</strong>{' '}
                filtering for active single-family homes on <strong>0.25+ acres</strong>, all of Coeur
                d’Alene returned just <strong>28 listings</strong> (starting at $499,000) — clustered
                almost entirely on older mid-century county islands, Nettleton Gulch / Canfield
                foothill slopes, and East Coeur d’Alene / Fernan benches. On sloped foothill lots, watch
                driveway apron breakover angles closely: a steep uphill transition from street to slab
                will drag a fifth-wheel tail or wake-trailer prop guard even if the garage door itself
                is 14 feet tall.
              </p>

              {/* Table 1: CdA vs Dalton Gardens vs Hayden Matrix */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Coeur d’Alene vs. Dalton Gardens vs. Hayden: Shop &amp; RV-Bay Reality (Checked
                    Nov 30, 2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Micro-Market</th>
                        <th className="py-3 px-4 font-semibold">Typical Lot</th>
                        <th className="py-3 px-4 font-semibold">HOA &amp; Zoning Reality</th>
                        <th className="py-3 px-4 font-semibold">Primary Shop / RV Setup</th>
                        <th className="py-3 px-4 font-semibold">Verified MLS Context</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submarketMatrix.map((row, idx) => (
                        <tr
                          key={row.submarket}
                          className={
                            idx % 2 === 0
                              ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                              : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                          }
                        >
                          <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">{row.submarket}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.lotProfile}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.hoaReality}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.shopArchetype}</td>
                          <td className="py-3.5 px-4 font-semibold text-[#8B5416]">
                            {row.verifiedSupply}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. Dalton Gardens: 1-to-2.5-Acre No-HOA Shop Country Right Across Hanley Avenue
              </h2>

              <p className="mb-6">
                Cross Hanley Avenue immediately north of Coeur d’Alene Place (east of US-95 toward
                Canfield Mountain), and the streetscape transforms instantly into{' '}
                <strong>Dalton Gardens</strong>: wide, flat, grid-platted{' '}
                <strong>1-to-2.5-acre</strong> pasture and pine properties where nearly every driveway
                leads back to a <code>30×40</code>, <code>36×48</code>, or <code>40×60</code> detached
                shop, horse setup, or RV barn — with Costco, Kootenai Health, and downtown Coeur d’Alene
                five to ten minutes away.
              </p>

              <p className="mb-6">
                Because classic Dalton Gardens tracts are not governed by a private subdivision HOA,
                out-of-state buyers sometimes assume “anything goes.” In reality, Dalton Gardens is its
                own incorporated municipality, and planning a new shop — or verifying an existing one
                during inspection — requires checking four city-specific rules:
              </p>

              <div className="my-8 p-6 bg-[#1C1A17] rounded-sm space-y-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                  The 4 Dalton Gardens Shop &amp; Acreage Due-Diligence Rules
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    1. The 40% Total Lot-Coverage Calculation (Includes Driveways):
                  </strong>{' '}
                  In Dalton Gardens’ standard residential district, total parcel coverage generally
                  cannot exceed <strong>40%</strong> — and the municipal code counts not only your home,
                  covered porches, and detached shop footprint, but also{' '}
                  <strong>impervious asphalt and concrete driveways and RV pads</strong>. Always total
                  existing hardscape before assuming you can pave a long circular coach drive plus a
                  2,400-square-foot shop.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    2. The 25-Foot Accessory Ridge Cap &amp; Permits Over 200 Sq Ft:
                  </strong>{' '}
                  Residential accessory buildings are typically capped at <strong>25 feet in height</strong>{' '}
                  (or two stories, vs. 32 feet for the primary residence). A 14-foot RV door easily fits
                  under a 25-foot ridge with proper eave and roof-pitch design, and any structure over
                  200 square feet requires a structural building permit engineered for local snow loads.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    3. Dalton Gardens Irrigation District (DGID) Easements:
                  </strong>{' '}
                  Much of Dalton Gardens is served by historic DGID buried pressurized irrigation lines.
                  District rights-of-way and pipeline easements cross many rear and side yards — you{' '}
                  <strong>cannot</strong> pour a shop footing or permanent structure over an active
                  irrigation easement. Pull the plat and call DGID during due diligence.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    4. Septic Primary &amp; 100% Reserve Drainfield Footprint:
                  </strong>{' '}
                  Dalton Gardens homes run on individual septic systems over the aquifer rather than
                  Coeur d’Alene municipal sewer. Request the{' '}
                  <Link
                    href="/articles/buying-property-prairie-wells-septic-roads"
                    className="text-[#C4842A] hover:underline"
                  >
                    Panhandle Health District septic site map
                  </Link>{' '}
                  on day one so you know exactly where both the active drainfield and protected 100%
                  replacement area sit.
                </p>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Hayden &amp; Hayden Lake: Semi-Custom RV Bays, Trail Creek Estates &amp; Wakeboat
                Storage
              </h2>

              <p className="mb-6">
                Immediately north of Dalton Gardens,{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Hayden
                </Link>{' '}
                delivers the corridor’s strongest mix of <strong>new-construction RV-garage builds</strong>{' '}
                and wooded 0.35-to-2-acre shop properties within minutes of Honeysuckle Beach, Avondale
                Golf Course, and Hayden Lake Country Club. Checked on November 30, 2026, Hayden showed{' '}
                <strong>26 active single-family listings on 0.25+ acres</strong> starting at{' '}
                <strong>$430,000</strong> and stretching into $850K–$1.6M+ custom shop estates along{' '}
                <strong>W Wyoming Avenue</strong>, <strong>W Prairie / Hayden Avenue</strong>,{' '}
                <strong>Lancaster Road</strong>, and <strong>N Rimrock Road</strong>.
              </p>

              <p className="mb-6">
                For buyers specifically hunting <strong>new construction in Hayden</strong> without the
                cookie-cutter HOA restrictions of dense tract developments, semi-custom builder{' '}
                <strong>Timbered Ridge Homes</strong> develops{' '}
                <strong>Trail Creek Estates</strong> off Ramsey Road and W Dakota Avenue (`1455 W Dakota
                Ave, Hayden`) on roughly <strong>half-acre lots</strong> specifically designed around
                big-lot in-town living with custom options for{' '}
                <strong>attached or detached shops and Accessory Dwelling Units (ADUs)</strong>. Across
                Timbered Ridge’s lineup — from its <strong>Ridge Series</strong> (eight 1- and 2-story
                plans from <strong>2,221 to 3,401 sq ft</strong> with standard <strong>R-19 wall and
                ceiling insulated 3-car garages</strong> and insulated overhead doors) to its{' '}
                <strong>Custom Series (2,500+ sq ft)</strong> and{' '}
                <strong>5-acre Lone Mountain Estates</strong> / Bring-Your-Own-Land packages — custom lot
                and shop pricing is quoted per build specification rather than fixed tract base sheets.
              </p>

              <p className="mb-8">
                <em>Model-home &amp; custom-builder tip:</em> Just like production subdivisions in Post
                Falls, always have your independent{' '}
                <Link href="/buyers" className="text-[#8B5416] hover:underline font-medium">
                  North Idaho buyer’s agent
                </Link>{' '}
                introduce and register you <strong>before</strong> submitting an online inquiry or
                visiting a Hayden builder’s sales office so your independent contract, draw-schedule,
                and pre-drywall inspection advocacy is protected from day one.
              </p>

              {/* Table 2: Wakeboat + Fifth-Wheel Dual Clearance Matrix */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. Hayden Lake Wakeboat + Fifth-Wheel Clearance Math
              </h2>

              <p className="mb-6">
                In Hayden and Coeur d’Alene, the #1 dimensional surprise isn’t a motorhome — it’s a{' '}
                <strong>modern surf boat on a tandem-axle trailer</strong>. Buyers measure hull length
                (say, 23 feet) and forget the fixed swim platform on the stern, the trailer tongue on
                the bow, and the wake tower with board racks and speaker cans overhead:
              </p>

              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Wakeboat, Sprinter &amp; Coach Door + Bay Spec Matrix (CdA &amp; Hayden)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[660px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Rig / Lake Setup</th>
                        <th className="py-3 px-4 font-semibold">Real Loaded Height</th>
                        <th className="py-3 px-4 font-semibold">Target Door Spec</th>
                        <th className="py-3 px-4 font-semibold">Bay Depth &amp; Shop Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dualToyMatrix.map((r, idx) => (
                        <tr
                          key={r.combo}
                          className={
                            idx % 2 === 0
                              ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                              : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                          }
                        >
                          <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">{r.combo}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{r.heightCheck}</td>
                          <td className="py-3.5 px-4 font-semibold text-[#8B5416]">{r.doorSpec}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{r.bayFootprint}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3-Corridor Series Navigator Block */}
              <div className="my-10 p-6 bg-[#F5EFE6] border-2 border-[#C4842A]/45 rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                  North Idaho RV Garage &amp; Shop Series — Compare All 3 Corridors
                </p>
                <h3 className="font-cormorant text-2xl text-[#1C1A17] font-semibold mb-4">
                  Weighing Coeur d’Alene &amp; Hayden against the Prairie or Bonner County?
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Link
                    href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                    className="block p-4 bg-white border border-[#E8DDD0] hover:border-[#8B5416] transition-colors"
                  >
                    <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                      Corridor 1 · West Prairie &amp; I-90
                    </p>
                    <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                      Post Falls &amp; Rathdrum RV-Garage &amp; Shop Guide →
                    </p>
                    <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                      Production RV-bay new builds ($539,999–$659,000), Sprinter door math &amp; fastest
                      Spokane commute.
                    </p>
                  </Link>
                  <Link
                    href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                    className="block p-4 bg-white border border-[#E8DDD0] hover:border-[#8B5416] transition-colors"
                  >
                    <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                      Corridor 3 · US-95 North &amp; Bonner County
                    </p>
                    <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                      Athol, Spirit Lake, Sagle &amp; Sandpoint Shop Guide →
                    </p>
                    <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                      1–10 acre timbered pole barns, 60–100+ psf snow loads &amp; Bonner County BLP
                      permit rules.
                    </p>
                  </Link>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Sources and Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-6">
                <ul className="space-y-3">
                  {sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel={source.ownIdx ? 'noopener noreferrer' : 'nofollow noopener noreferrer'}
                        className="text-sm text-[#8B5416] hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm mb-10">
                Published and verified November 30, 2026. Active Coeur d’Alene, Hayden, and Kootenai
                County lot-size counts shift daily on the Coeur d’Alene MLS; zoning lot-coverage caps,
                irrigation district easements, builder specifications, and HOA CC&amp;Rs must be verified
                per parcel during buyer due diligence. General real estate education only — not
                municipal zoning, engineering, or legal advice.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions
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

              {/* Bottom Custom MLS Search CTA */}
              <div className="bg-[#1C1A17] rounded-sm p-8 mt-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                  Custom Coeur d’Alene, Dalton Gardens &amp; Hayden Shop Search
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, Coeur d'Alene and Hayden REALTOR"
                    className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                    width={56}
                    height={56}
                    sizes="56px"
                  />
                  <div>
                    <p className="font-cormorant text-2xl text-[#F5EFE6] font-semibold mb-1">
                      Shirin Abplanalp
                    </p>
                    <p className="font-dm-sans text-sm text-[#C4BDB4]">
                      Licensed REALTOR® · BHHS Jacklin Real Estate (1927 W. Riverstone Dr, CdA) ·{' '}
                      {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#C4BDB4] leading-relaxed mb-6">
                  Send me your boat or RV dimensions, target shop footprint, and budget. From our
                  Riverstone office in Coeur d’Alene, I’ll pull a custom MLS remarks and outbuilding
                  feed across Dalton Gardens, Hayden, and outer Coeur d’Alene — and verify DGID
                  easements, septic reserve maps, and real door heights before you write an offer.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Send Shirin Your Boat / RV Specs
                  </Link>
                  <a
                    href={IDX_SHOP_LOT_CANDIDATES_HAYDEN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Hayden 0.25+ Ac Homes (26) ↗
                  </a>
                  <a
                    href={IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    CdA 0.25+ Ac Homes (28) ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    CdA · Dalton · Hayden Quick Specs
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Dalton Gardens Lot Cap',
                        val: '40% max total coverage (includes paved drives)',
                      },
                      {
                        label: 'Dalton Accessory Height',
                        val: '25 ft max (or 2 stories) · Permit > 200 sq ft',
                      },
                      {
                        label: 'DGID Easement Rule',
                        val: 'No permanent slabs over irrigation pipelines',
                      },
                      {
                        label: 'Trail Creek Estates (Hayden)',
                        val: '0.50-acre Timbered Ridge shop & ADU lots',
                      },
                      {
                        label: 'Wakeboat Tower-Up Door',
                        val: '12 ft × 12 ft door + 34–38 ft clear depth',
                      },
                      {
                        label: 'Direct Line (Shirin)',
                        val: PHONE_DISPLAY,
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
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center bg-[#C4842A] hover:bg-[#A96F1F] text-[#1C1A17] font-dm-sans font-semibold text-xs uppercase tracking-wider py-2.5 px-4 transition-colors"
                    >
                      Browse Kootenai 0.5+ Ac (259) ↗
                    </a>
                    <a
                      href={PHONE_HREF}
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Call / Text {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    3-Corridor Series &amp; Area Guides
                  </p>
                  <div className="space-y-4">
                    <Link
                      href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                      className="block group"
                    >
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        Corridor 1: Post Falls &amp; Rathdrum Shops
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Thayer Farms North, Millsap Landing &amp; Sprinter door math
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Corridor 3: Athol, Spirit Lake &amp; Sandpoint
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          1–10 acre timbered shops, snow loads &amp; Bonner County BLPs
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/coeur-dalene-idaho" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Coeur d’Alene Real Estate Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Neighborhoods, waterfront, schools &amp; market medians
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/hayden-idaho" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Hayden &amp; Hayden Lake Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Honeysuckle corridor, Avondale golf &amp; acreage pockets
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/kootenai-county" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Kootenai County Overview
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Tax rates, aquifer rules &amp; countywide buyer representation
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/post-falls-realtor" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Post Falls &amp; Prairie REALTOR® Hub
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Compare representation &amp; builder-registration rules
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
