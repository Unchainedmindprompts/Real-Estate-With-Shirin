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
  IDX_SHOP_LOT_CANDIDATES_HAYDEN,
  IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE,
  IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-og-1200x630.jpg'

const sources = [
  {
    label:
      'Kootenai County Community Development — Residential Accessory Structure Building Permits (>200 sq ft), 24-Inch Frost Footings & Parcel-Specific Snow-Load Engineering Standards (stamped structural engineering required above 70 psf; checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'University of Idaho — Ground Snow Loads for Idaho (regional ground and roof snow-load tables spanning ~43 psf in Coeur d’Alene to 87 psf in Rathdrum and 70–150+ psf across Bonner County elevations; checked December 2026)',
    url: 'https://www.lib.uidaho.edu/digital/idahosnow/GroundSnowLoadsforIdaho2015.pdf',
  },
  {
    label:
      'City of Dalton Gardens Municipal Code — 40% Maximum Parcel Coverage Rule (counting primary house, detached shop, patios & paved driveways), 25-Foot Accessory Ridge Cap & DGID Irrigation Easements (checked December 2026)',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'Bonner County Planning Department — Building Location Permit (BLP) Thresholds (<=400 sq ft exempt, 401–1,080 sq ft Small Structure, >1,080 sq ft Full BLP) & 35% Shoreline Impervious Coverage Standards (checked December 2026)',
    url: 'https://www.bonnercountyid.gov/departments/Planning',
  },
  {
    label:
      'Panhandle Health District — Subsurface Sewage Disposal Permits & 100% Replacement Reserve Drainfield Protection Over the Spokane Valley–Rathdrum Prairie Aquifer (checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'State of Idaho Division of Occupational and Professional Licenses (DOPL) — Mandatory Statewide Electrical, Plumbing & HVAC Permitting for Residential Outbuildings and Detached Shops (checked December 2026)',
    url: 'https://dopl.idaho.gov/',
  },
  {
    label:
      'On-Site North Idaho Turnkey Shop & RV-Bay Benchmarks — 11530 N. Woolridge Way ($756,500, MLS #26-5259, built by Atlas Building Group, listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty), 25817 N. Dickens Rd ($998,000, MLS #26-10504, listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate), and 11059 N. Armonia Way ($1,460,000, MLS #26-9005, built by West Cliff Homes, listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate; verified December 2026)',
    url: 'https://www.realestatewithshirin.com/rv-garage-directory',
  },
  {
    label:
      'Idaho Code § 54-2053 — Idaho Real Estate Brokerage Attribution & Advertising Requirements (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
  },
]

export const metadata: Metadata = {
  title:
    'Cost to Build a Detached Shop or RV Garage in North Idaho vs. Buying Turnkey (2026–2027 Guide)',
  description:
    'Compare real 2026–2027 costs to build a 30×40 or 40×60 detached RV shop in Kootenai & Bonner County ($95K–$185K+ finished) against buying a turnkey North Idaho shop home — including snow-load trusses, 40% lot caps, and 100% septic reserves.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Cost to Build a Detached Shop or RV Garage in North Idaho vs. Buying Turnkey (2026–2027 Guide)',
    description:
      'Why adding a finished heated 30×40 or 40×60 RV shop after closing runs $95K–$185K+ in North Idaho — plus the 4 unbuildable-backyard permit traps and real turnkey comps.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-16T09:10:00-08:00',
    modifiedTime: '2026-12-16T09:10:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Mountain-modern single-level North Idaho home with attached 13 ft 11 in RV Super-Bay and 2-car garage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cost to Build a Detached Shop or RV Garage in North Idaho vs. Buying Turnkey',
    description:
      '2026–2027 Kootenai & Bonner County shop build costs ($52K pole shell to $185K+ stick-frame RV shop), unbuildable backyard traps, and turnkey resale math.',
    images: [ogImageUrl],
  },
}

const buildCostRows = [
  {
    tier: 'Uninsulated Pole-Barn Shell (24×32 to 30×40)',
    budgetBand: '$52,000 – $85,000+',
    slabAndFooting: 'Treated post piers below 24-in frost depth + 4"–5" poured concrete pad & gravel approach',
    snowLoadSpec: '43–150+ psf regional UI tables (stamped engineering >70 psf in unincorporated Kootenai)',
    powerAndHvac: 'Basic 60A–100A subpanel, LED bay lights & standard overhead door · unheated cold storage',
    appraisalTreatment: 'Modest contributory outbuilding adjustment (~45%–55% of cash outlay on resale)',
  },
  {
    tier: 'Insulated & Heated Post-Frame RV Shop (30×40 to 36×48)',
    budgetBand: '$95,000 – $145,000+',
    slabAndFooting: '24-in frost protection + 6" fiber/rebar RV slab over vapor barrier + paved driveway tie-in',
    snowLoadSpec: 'Engineered heavy-snow trusses + gable-end 12’–14’ insulated high-lift RV doors',
    powerAndHvac: '100A–200A subpanel · 50A NEMA 14-50R RV outlet + ceiling gas Modine or inverter mini-split',
    appraisalTreatment: 'Solid acreage contributory value (~55%–70% of replacement cost)',
  },
  {
    tier: '2×6 Stick-Frame Residential-Match Heated RV Shop (24×36 to 40×60)',
    budgetBand: '$125,000 – $185,000+',
    slabAndFooting: 'Continuous 24-in stem-wall frost footings + 6" reinforced slab & full concrete turning apron',
    snowLoadSpec: 'Full IRC structural framing matching house roof pitch, lap/board-and-batten siding & eaves',
    powerAndHvac: '200A/400A meter split · 50A RV + mini-split, gas unit heater, or hydronic radiant floor slab',
    appraisalTreatment: 'Highest buyer demand & appraisal line-item credit (~65%–75%+ of build cost)',
  },
]

const backyardTrapRows = [
  {
    jurisdiction: 'City of Dalton Gardens (1–2.5 Ac Grid)',
    permitThreshold: 'City building permit + mandatory parcel-wide lot-coverage sheet',
    coverageAndHeightTrap:
      '40% maximum total parcel coverage (counts house, shop, covered patios AND all paved concrete/asphalt driveways!) + 25-ft ridge height cap',
    septicAndEasements:
      'Buried Dalton Gardens Irrigation District (DGID) pressure lines + Panhandle Health septic & 100% reserve zones',
  },
  {
    jurisdiction: 'In-Town Post Falls, Hayden & Coeur d’Alene',
    permitThreshold: 'Municipal building permit + site plan showing both wall & roof-eave lines',
    coverageAndHeightTrap:
      '5-to-10-ft side/rear setbacks where 16"–24" house roof eaves pinch 8’6"-wide trailers + strict HOA metal-siding bans',
    septicAndEasements:
      'Municipal water/sewer avoids drainfields, yet post-2005 recorded CC&Rs often prohibit 12’–14’ detached structures altogether',
  },
  {
    jurisdiction: 'Unincorporated Kootenai County (Prairie & Rural)',
    permitThreshold: 'Full county IRC structural building permit on any accessory building >200 sq ft',
    coverageAndHeightTrap:
      '24-in frost footings + parcel-specific snow-load design (licensed Idaho engineer stamp required above 70 psf)',
    septicAndEasements:
      'Panhandle Health 100% replacement septic reserve blocks rear slabs; 5-acre (single home) / 10-acre (ALU) aquifer minimums',
  },
  {
    jurisdiction: 'Unincorporated Bonner County (Sagle & Sandpoint Rural)',
    permitThreshold:
      '<=400 sq ft exempt · 401–1,080 sq ft Small Structure · >1,080 sq ft (or plumbing) Full Building Location Permit (BLP)',
    coverageAndHeightTrap:
      '35% impervious coverage cap near lakes/streams; no county structural framing inspection since 1997 (hire independent truss review)',
    septicAndEasements:
      'Mandatory State of Idaho DOPL electrical, plumbing & HVAC permits + place tall RV doors on the GABLE end away from roof snow slides',
  },
]

const faqs = [
  {
    q: 'How much does it actually cost to build a finished 30×40 or 40×60 RV shop in North Idaho in 2026–2027?',
    a: 'While online kit ads quote $28,000 to $45,000 for bare lumber and metal skin, a finished, winter-ready 30×40 or 40×60 RV shop in Kootenai or Bonner County typically costs $95,000 to $185,000+ turn-key. Excavation, 24-inch frost footings, a 6-inch reinforced concrete slab, 70-to-90+ psf snow trusses, 12-to-14-foot high-lift doors, insulation, heating, and trenching 200-amp power easily double or triple the shell price.',
  },
  {
    q: 'Is it smarter financially to buy a North Idaho home with an existing shop or build one after closing?',
    a: 'Buying a turnkey home that already has a permitted, heated shop almost always wins on cash and equity math. Residential appraisers value detached workshops on a contributory outbuilding line item rather than dollar-for-dollar replacement cost, meaning you frequently acquire an existing $130,000 heated shop inside a resale purchase for roughly $75,000 to $95,000 — financed inside your primary 30-year mortgage instead of writing post-closing contractor checks.',
  },
  {
    q: 'Why do so many flat half-acre and one-acre North Idaho backyards turn out to be unbuildable for a shop?',
    a: 'Three hidden constraints kill backyard shop plans after closing: Panhandle Health District’s mandatory 100% replacement septic reserve zone (which you cannot pour concrete or drive an RV over), Dalton Gardens’ 40% total parcel-coverage limit (which counts your paved driveway toward the cap), and recorded subdivision CC&Rs banning metal siding or ridge heights tall enough to frame a 14-foot overhead door.',
  },
  {
    q: 'Do I need a building permit to put up a detached RV garage in Kootenai County vs. Bonner County?',
    a: 'Yes, though the two counties regulate shops very differently. Unincorporated Kootenai County requires a full structural IRC building permit for any accessory building over 200 square feet, including stamped snow-load engineering above 70 psf. Unincorporated Bonner County has had no county framing code since 1997 and issues a Building Location Permit (BLP) above 400 / 1,080 sq ft for setbacks, while State of Idaho DOPL permits still govern all electrical, plumbing, and HVAC work.',
  },
  {
    q: 'Can I finance a post-closing detached shop inside my initial home purchase mortgage?',
    a: 'A standard conventional purchase loan only finances structures already completed on the parcel at closing. If you buy a house without a shop and build later, you normally pay cash, pull a home-equity line, or take a separate construction loan at higher interest rates — whereas buying a turnkey shop home or a builder package like Atlas @ Trossicks or Monogram’s Thayer Farms North rolls the entire RV bay into one 30-year mortgage.',
  },
  {
    q: 'How can I verify a flat side yard can legally fit a 30×40 shop before my inspection contingency expires?',
    a: 'Before we remove contingencies on any shop-candidate parcel, I help you pull four records: the Panhandle Health septic permit drawing showing both primary and 100% reserve drainfields, the recorded plat and irrigation/utility easements, the exact subdivision CC&R outbuilding section, and the city or county lot-coverage and roof-eave setback worksheet.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Cost to Build a Detached Shop or RV Garage in North Idaho vs. Buying Turnkey (2026–2027 Guide)',
  description:
    'Real 2026–2027 finished costs to build a 30×40 or 40×60 detached RV shop in Kootenai and Bonner County ($95,000–$185,000+) compared against buying a turnkey North Idaho shop home — including snow-load engineering, Dalton Gardens 40% lot coverage, Bonner BLP rules, and 100% septic reserves.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-16T09:10:00-08:00',
  dateModified: '2026-12-16T09:10:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'cost to build detached shop North Idaho',
    'build RV garage Kootenai County Idaho cost',
    '30x40 heated shop cost Coeur d Alene Post Falls Rathdrum',
    'buy home with shop vs build shop North Idaho',
    'Dalton Gardens 40 percent lot coverage shop rules',
  ],
  articleSection: 'RV, Shops & Acreage',
  wordCount: 2650,
  about: [
    placeStub('rathdrum'),
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  spatialCoverage: placeStub('northIdaho'),
  mentions: [
    placeStub('rathdrum'),
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'City',
      name: 'Dalton Gardens',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Bonner County Planning Department',
      url: 'https://www.bonnercountyid.gov/departments/Planning',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'State of Idaho Division of Occupational and Professional Licenses (DOPL)',
      url: 'https://dopl.idaho.gov/',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'University of Idaho',
      url: 'https://www.uidaho.edu/',
      sameAs: 'https://en.wikipedia.org/wiki/University_of_Idaho',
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
      name: 'Cost to Build a Detached Shop or RV Garage vs. Buying Turnkey',
      item: articleUrl,
    },
  ],
}

export default function CostToBuildShopVsTurnkeyGuidePage() {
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
            <Link href="/rv-garage-directory" className="hover:text-[#8B5416] transition-colors">
              RV Garage &amp; Shop Directory
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Build a Shop vs. Buy Turnkey</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              North Idaho Shop &amp; RV-Bay Math · Kootenai &amp; Bonner County
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 16, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Cost to Build a Detached Shop or RV Garage in North Idaho vs. Buying Turnkey (2026–2027 Guide)
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Almost every week, a buyer relocating with a high-roof Sprinter camper van, wakeboat, or fifth-wheel tells me: <em>“If we can’t find the right shop home right away, we’ll just buy a house on a half-acre and throw up a 30×40 shop for forty grand after closing.”</em> Before you bet your savings on a bare side yard, let’s walk through what a snow-engineered, heated North Idaho RV shop actually costs out of pocket — and the four municipal and septic rules that quietly kill backyard shop plans.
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
                href="/rv-garage-directory"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Open Tape-Measured RV Directory →
              </Link>
              <a
                href={IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Browse Kootenai 0.5+ Ac Homes ↗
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$95K–$185K+</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Finished Heated RV Shop
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                30×40 to 40×60 w/ slab, doors &amp; power
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">55%–75%</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Turnkey Resale Capture
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Existing shops trade below build cost
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">43–150+ psf</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                North Idaho Snow Loads
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Stamped engineering &gt;70 psf in Kootenai
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">40% / 100%</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Coverage &amp; Septic Caps
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Dalton 40% cap · 100% septic reserve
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
              {/* Top 65-Word Direct Answer Chunk */}
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] border-l-4 border-l-[#A45F4B] p-6 mb-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                  The Bottom-Line North Idaho Shop Math
                </p>
                <p className="text-[#1C1A17] text-base leading-relaxed">
                  Adding a finished, snow-engineered, heated 30×40 or 40×60 RV shop after closing in Kootenai or Bonner County typically costs <strong>$95,000 to $185,000+</strong> once excavation, 24-inch frost footings, a 6-inch reinforced slab, 12-to-14-foot high-lift doors, and 200A/400A utility trenching are tallied. In contrast, buying a turnkey North Idaho shop home usually captures that existing shop at <strong>55% to 75% of replacement cost</strong> — without permit or drainfield surprises.
                </p>
              </div>

              <p className="mb-6">
                Why is there such a huge gap between a $35,000 national pole-barn flyer and a real North Idaho contractor bid? Because a kit flyer prices bare posts, trusses, and sheet metal sitting on a flatbed truck. It leaves out clearing pine stumps, hauling structural gravel fill, digging footings below our 24-inch frost line, engineering trusses for{' '}
                <a
                  href="https://www.lib.uidaho.edu/digital/idahosnow/GroundSnowLoadsforIdaho2015.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  University of Idaho ground snow loads
                </a>{' '}
                (which climb from ~43 psf in Coeur d’Alene to 87 psf on the Rathdrum Prairie and 90–150+ psf in Bonner County), pouring a 6-inch reinforced slab for a 16,000-pound coach, hanging commercial 12-to-14-foot insulated doors on high-lift tracks, and trenching a 200-amp electric feed from your meter base.
              </p>

              {/* Section 1: Cost Matrix Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                1. 2026–2027 North Idaho Shop Build Cost Matrix by Construction Tier
              </h2>

              <p className="mb-5">
                Here is how real turn-key contractor budgets break down across the three shop styles buyers compare in Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[720px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Shop Construction Tier</th>
                      <th className="py-3.5 px-3.5 font-semibold">Typical Finished Budget</th>
                      <th className="py-3.5 px-3.5 font-semibold">Slab &amp; Frost-Footing Spec</th>
                      <th className="py-3.5 px-3.5 font-semibold">Snow-Load Engineering</th>
                      <th className="py-3.5 px-3.5 font-semibold">Power &amp; Heating Scope</th>
                      <th className="py-3.5 px-4 font-semibold">Appraisal Treatment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {buildCostRows.map((row, idx) => (
                      <tr
                        key={row.tier}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.tier}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-semibold align-top">
                          {row.budgetBand}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.slabAndFooting}</td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.snowLoadSpec}</td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.powerAndHvac}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.appraisalTreatment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-6">
                Notice the right-hand column: <strong>appraisal contributory value vs. cash cost</strong>. When you pay $145,000 in cash after closing to build an insulated, heated 36×48 shop, a future residential appraiser does not multiply those 1,728 shop square feet by $300/sq ft main-house living value. Appraisers treat non-living workshops as a separate accessory line item — typically crediting 55% to 75% of construction cost. When you are the <em>second</em> buyer purchasing an already-built shop home, that depreciation rule works in your favor!
              </p>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden">
                <Image
                  src="/images/dickens-barndo-fit-test/25817-dickens-outside-14x14-10x14-shop-doors.webp"
                  alt="Insulated 14x14 and 10x14 overhead RV shop doors and wide paved concrete apron at 25817 N. Dickens Rd in Northern Kootenai County"
                  width={2400}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed">
                  <strong>Turnkey 14×14 &amp; 10×14 RV Shop Doors + Paved Apron (25817 N. Dickens Rd · $998,000 · MLS #26-10504):</strong> Replicating a 2,300+ sq ft drywall-finished, Modine-heated pull-through RV shop, 50A service, and wide paved acreage apron from scratch on raw timbered land requires six figures of site, concrete, snow-truss, and utility work. <em>Listing courtesy of Brad Jordan &amp; Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate.</em>
                </figcaption>
              </figure>

              {/* Section 2: Unbuildable Backyard Traps */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. The 4 “Unbuildable Backyard” Traps Across North Idaho Jurisdictions
              </h2>

              <p className="mb-5">
                Even when a buyer has $150,000 in cash set aside to build after closing, standing in a flat grassy side yard can be deceiving. Across Kootenai and Bonner Counties, four completely different rulebooks govern whether you can legally pour a shop slab:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[720px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">North Idaho Jurisdiction</th>
                      <th className="py-3.5 px-3.5 font-semibold">Permit &amp; Size Threshold</th>
                      <th className="py-3.5 px-4 font-semibold">Coverage, Height &amp; Setback Trap</th>
                      <th className="py-3.5 px-4 font-semibold">Septic, Easement &amp; Trade Rules</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {backyardTrapRows.map((row, idx) => (
                      <tr
                        key={row.jurisdiction}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.jurisdiction}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.permitThreshold}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.coverageAndHeightTrap}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.septicAndEasements}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong>Dalton Gardens’ 40% Total Coverage Surprise:</strong> Buyers love Dalton Gardens for its flat 1-to-2.5-acre non-HOA grid minutes from Coeur d’Alene. However,{' '}
                  <a
                    href="https://daltongardens.govoffice.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    City of Dalton Gardens code
                  </a>{' '}
                  caps total lot coverage at <strong>40% including paved concrete and asphalt driveways</strong>, caps accessory ridge height at 25 feet, and protects buried Dalton Gardens Irrigation District (DGID) lines. On a sprawling single-level ranch with a circular drive, a planned 40×60 shop + RV turning apron can breach 40% before you dig a single footing.
                </li>
                <li>
                  <strong>Panhandle Health’s 100% Replacement Septic Reserve:</strong> Outside city sewer boundaries,{' '}
                  <a
                    href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Panhandle Health District
                  </a>{' '}
                  requires every parcel over the Spokane Valley–Rathdrum Prairie Aquifer to preserve both an active drainfield and an untouched <strong>100% replacement reserve drainfield</strong>. That flat sunny rectangle behind a Rathdrum or Hayden resale home is very often the designated septic reserve — off-limits to concrete slabs and heavy coach tires.
                </li>
                <li>
                  <strong>Kootenai Structural Snow Permits vs. Bonner BLP + DOPL Permits:</strong>{' '}
                  <a
                    href="https://www.kcgov.us/196/Community-Development"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Kootenai County Community Development
                  </a>{' '}
                  requires full structural building permits above 200 sq ft and stamped snow-load engineering above 70 psf. Cross north into unincorporated{' '}
                  <a
                    href="https://www.bonnercountyid.gov/departments/Planning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Bonner County
                  </a>
                  , and you apply for a Building Location Permit (BLP) above 400 / 1,080 sq ft without county framing inspections — while{' '}
                  <a
                    href="https://dopl.idaho.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    State of Idaho DOPL
                  </a>{' '}
                  electrical, plumbing, and HVAC permits remain mandatory statewide.
                </li>
              </ul>

              {/* Section 3: Real Turnkey Benchmarks */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Real Turnkey Proof: Active North Idaho Homes With Verified RV &amp; Shop Bays
              </h2>

              <p className="mb-5">
                Compare post-closing construction headaches against four verified turnkey paths in my{' '}
                <Link
                  href="/rv-garage-directory"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho Verified RV Garage &amp; Shop Directory
                </Link>
                , where you finance the finished bay inside a single 30-year mortgage and park indoors on closing day:
              </p>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden">
                <Image
                  src="/images/atlas-trossicks-fit-test/11530-woolridge-44ft2in-pull-through-rv-super-bay-interior.webp"
                  alt="Tape-measured 44 ft 2 in pull-through RV Super-Bay with 16 ft 2 in ceiling and side-mount opener at 11530 N. Woolridge Way in Rathdrum, Idaho"
                  width={2400}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed">
                  <strong>44’ 2&quot; Pull-Through RV Super-Bay (11530 N. Woolridge Way · Rathdrum · $756,500 · MLS #26-5259):</strong> Tape-measured on site at 44’ 2&quot; door-to-door clear depth × 14’ 11&quot; width × 16’ 2&quot; ceiling behind a 13’ 11&quot; front door + rear roll-up door, open-spanned to a 20’ 0&quot; × 22’ 7&quot; 2-car bay on city sewer. <em>Built by Atlas Building Group · Listing courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty.</em>
                </figcaption>
              </figure>

              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong>$539,999+ Builder Shop-Lot Packages (Rathdrum):</strong> At Monogram Homes’ Thayer Farms North, dedicated shop-lot packages start at $539,999+ with approved matching 24’ × 32’ × 12’ detached shops and a 90-amp subpanel engineered into the CC&amp;Rs from day one (confirm exact overhead door header height before framing).
                </li>
                <li>
                  <strong>$756,500 Turnkey 44’ 2&quot; Pull-Through RV Super-Bay (Rathdrum):</strong> Active spec <strong>11530 N. Woolridge Way</strong> (MLS #26-5259, 2,100 sq ft single-level Olympia A on 0.23 ac, built by Atlas Building Group; listing courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty) delivers a tape-measured 44’ 2&quot; pull-through 13’ 11&quot;-door RV bay + open-span 2-car garage on municipal water and sewer — zero drainfield reserve risk and zero HOA outbuilding fight.
                </li>
                <li>
                  <strong>$998,000 Turnkey 5.08-Acre Barndominium + 2,300+ Sq Ft Heated Shop (Northern Kootenai County):</strong> Active listing <strong>25817 N. Dickens Rd</strong> (MLS #26-10504, 2,422 sq ft custom living + 2,300+ sq ft Modine-heated 14×14 pull-through RV shop; listing courtesy of Brad Jordan &amp; Kaitlyn Jordan, {BROKERAGE_NAME}) maintains a 50%+ living-to-shop ratio for conventional financing — read the full breakdown in my{' '}
                  <Link
                    href="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    North Idaho Barndominium &amp; Shouse Guide
                  </Link>
                  .
                </li>
                <li>
                  <strong>$1,460,000 In-Town Luxury + Tape-Measured 35’ 0&quot; Heated &amp; Cooled Shop (Hayden):</strong> Active spec <strong>11059 N. Armonia Way</strong> in Wyoming Estates (MLS #26-9005, 3,549 sq ft + 3-car garage + detached 35’ 0&quot; × 21’ 0&quot; × 14’ 3&quot; mini-split heated/cooled shop with 50A NEMA 14-50R power; built by West Cliff Homes, listing courtesy of Jennifer Mandel, {BROKERAGE_NAME}) shows what a fully matched stick-frame architectural shop looks like when built alongside the residence.
                </li>
              </ul>

              <p className="mb-8">
                Also inspect the driveway approach and shop interior systems before offering: check side-yard roof eaves and courtyard jackknife geometry in my{' '}
                <Link
                  href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Driveway Pinch-Point &amp; Turning-Radius Field Survey
                </Link>
                , and verify shore power, winter heaters, and septic rules in my{' '}
                <Link
                  href="/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  50-Amp Power, Shop Heating &amp; Septic RV-Dump Checklist
                </Link>
                .
              </p>

              {/* Inline Conversion Bridge */}
              <div className="my-10">
                <HandPickedListCard
                  variant="rv-shop"
                  sourcePath="/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey"
                  defaultArea="Rathdrum & Hayden"
                  eyebrowOverride="PERSONAL NORTH IDAHO SEARCH · TURNKEY SHOPS VS. SHOP LOTS"
                  headlineOverride="Weighing a Turnkey Shop Home Against Buying Acreage and Building Later?"
                  subheadOverride="Share your rig dimensions or paste a listing link below — I’ll personally pull active turnkey RV-bay homes alongside verified shop-buildable parcels (checking Panhandle Health septic maps and lot-coverage rules) with zero obligation."
                />
              </div>

              {/* FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About Building vs. Buying a Shop in North Idaho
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
                  Construction budget bands reflect regional 2026–2027 Kootenai and Bonner County site-prep, concrete, engineered snow-truss, overhead door, and utility-trenching scopes for planning comparison only; exact contractor bids vary with parcel slope, tree clearing, rock excavation, snow-load zone, and utility distance. Municipal lot-coverage, county building/BLP thresholds, and septic reserve rules were verified directly against city, county, Panhandle Health District, and State of Idaho DOPL publications in December 2026. General real estate education, not structural engineering or legal advice.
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
                    Your North Idaho Shop &amp; RV Advisor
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
                    Sprinter Owner · REALTOR® &amp; SRES® · {LICENSE_SHORT_LABEL}
                  </p>
                  <a
                    href="#hand-picked-list"
                    className="block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-4 transition-colors mb-3"
                  >
                    Check a Yard or Pull Shop Homes ↓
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
                    Connected RV &amp; Shop Guides
                  </p>
                  <div className="space-y-4">
                    <Link href="/rv-garage-directory" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        North Idaho Verified RV Garage &amp; Shop Directory →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Interactive rig-fit calculator, 4 measured bays &amp; 6 corridors
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          RV, Camper Van &amp; Boat HOA Parking Rules
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          24–72 hr driveway clocks &amp; 10-year off-site storage math
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          50-Amp Power, Shop Heating &amp; Septic RV Checklist
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          NEMA 14-50R vs. TT-30R, -10°F heaters &amp; aquifer septic protection
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <a
                        href={IDX_SHOP_LOT_CANDIDATES_RATHDRUM}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Live Rathdrum 0.25+ Acre MLS Search ↗
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Active Rathdrum Prairie shop-lot candidates
                        </p>
                      </a>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <a
                        href={IDX_SHOP_LOT_CANDIDATES_HAYDEN}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Live Hayden 0.25+ Acre MLS Search ↗
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Active Hayden custom &amp; detached-shop homes
                        </p>
                      </a>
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
