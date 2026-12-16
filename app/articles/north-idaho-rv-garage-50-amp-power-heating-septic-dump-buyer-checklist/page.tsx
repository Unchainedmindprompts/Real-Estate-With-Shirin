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
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden-og-1200x630.jpg'

const sources = [
  {
    label:
      'State of Idaho Division of Occupational and Professional Licenses (DOPL) — Statewide Electrical, Plumbing & HVAC Permitting and Inspection Requirements for Residential Garages and Outbuildings (checked December 2026)',
    url: 'https://dopl.idaho.gov/',
  },
  {
    label:
      'Panhandle Health District — Subsurface Sewage Disposal Permits & Residential Septic System Care Over the Spokane Valley–Rathdrum Prairie Aquifer (protecting biological septic tanks from holding-tank biocides and unapproved vehicle-bay drains; checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Idaho Department of Environmental Quality (DEQ) — Spokane Valley–Rathdrum Prairie Sole-Source Aquifer Groundwater Protection Program (checked December 2026)',
    url: 'https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/',
  },
  {
    label:
      'Kootenai County Community Development — Residential Accessory Structure Mechanical, Plumbing & Building Permit Standards (checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'On-Site North Idaho Nikon Z 8 Shop Systems Audit — 11059 N. Armonia Way, Wyoming Estates, Hayden, ID (MLS #26-9005, Active $1,460,000 · 50A 125/250V NEMA 14-50R RV outlet, Samsung WindFree inverter mini-split & high-lift door tracks; built by West Cliff Homes, listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate; verified December 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
  },
  {
    label:
      'On-Site North Idaho Gas-Heated Barndominium Shop Audit — 25817 N. Dickens Rd, Bunco Ranch, Northern Kootenai County, ID (MLS #26-10504, Active $998,000 · ceiling-hung Modine Hot Dawg gas unit heater, 50A RV power & 14×14 high-lift RV door; listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate; verified December 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-2610504-25817-n-dickens-rd-athol-ID-83801',
  },
  {
    label:
      'Idaho Code § 54-2053 — Idaho Real Estate Brokerage Attribution & Advertising Requirements (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
  },
]

export const metadata: Metadata = {
  title:
    'Inside a Winter-Ready North Idaho RV Garage: 50-Amp Power, Shop Heating, High-Lift Doors & the Septic RV-Dump Trap',
  description:
    'Pre-offer technical buyer checklist for North Idaho RV garages and detached shops: 50A NEMA 14-50R vs. 30A TT-30R wiring traps, -10°F mini-split vs. Modine gas vs. radiant slab heating, high-lift door tracks, and why RV blackwater kills rural septic tanks.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Inside a Winter-Ready North Idaho RV Garage: 50-Amp Power, Shop Heating, High-Lift Doors & the Septic RV-Dump Trap',
    description:
      'Photographed on-site guide to 50-amp RV shore power, -10°F shop heating systems, high-lift ceiling-hugger tracks, and protecting Rathdrum Prairie Aquifer septic tanks.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-16T09:20:00-08:00',
    modifiedTime: '2026-12-16T09:20:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Shirin Abplanalp inside a heated 35-foot North Idaho RV shop with 50-amp power, inverter mini-split, and high-lift door tracks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inside a Winter-Ready North Idaho RV Garage: 50A Power, Heating & Septic Rules',
    description:
      'Verify 50A NEMA 14-50R vs. 30A 120V TT-30R outlets, -10°F shop heaters, high-lift tracks, and Panhandle Health septic rules before you buy.',
    images: [ogImageUrl],
  },
}

const shorePowerRows = [
  {
    receptacle: 'Standard 15A / 20A Garage GFCI (NEMA 5-15R / 5-20R)',
    voltageAndPoles: '120V Single-Leg · 3-Prong Household Outlet',
    bestFor:
      'Battery maintainer / trickle charger, Sprinter house-battery top-off, LED shop lights, and dehumidifier',
    criticalInspectionCheck:
      'Trips immediately if you run an RV roof A/C unit, electric water-heater element, and space heater on one 15A circuit',
  },
  {
    receptacle: '30-Amp RV Shore Receptacle (NEMA TT-30R)',
    voltageAndPoles: '120V Single-Pole ONLY · Angled 3-Prong RV Plug',
    bestFor:
      'Most mid-size travel trailers, adventure vans, and single-A/C campers wired for 30-amp 120-volt shore service',
    criticalInspectionCheck:
      'NEVER wire a TT-30R to a 240V double-pole breaker! DIY sellers occasionally mistake 3-prong TT-30R for a 240V dryer/welder circuit, frying every 120V appliance in an RV instantly',
  },
  {
    receptacle: '50-Amp RV Shore Receptacle (NEMA 14-50R · 4-Prong)',
    voltageAndPoles: '125/250V Split-Phase · Two 120V Hot Legs + Neutral + Ground',
    bestFor:
      'Class A coaches, fifth-wheels, dual-A/C toy haulers, 50A-to-30A dogbone adapters, 240V welders, and Level-2 EV chargers',
    criticalInspectionCheck:
      'Verify 4-wire copper/rated conductor sizing, neutral bar bonding in detached subpanels, and a State of Idaho DOPL electrical inspection sticker',
  },
]

const heatingRows = [
  {
    system: 'Cold-Climate Inverter Ductless Mini-Split',
    photographedExample: '11059 N. Armonia Way · Hayden (35’ 0" × 21’ 0" shop)',
    winterStrengths:
      'Whisper-quiet steady 45°F–55°F freeze protection all winter PLUS true air-conditioned workshop comfort in August',
    watchOutFor:
      'Verify low-ambient cold-climate heat-pump rating (down to −5°F to −13°F) and full wall/ceiling R-value insulation; slower recovery after leaving a 14-ft door wide open',
  },
  {
    system: 'Ceiling-Hung Natural-Gas or Propane Unit Heater (Modine Hot Dawg)',
    photographedExample: '25817 N. Dickens Rd · Northern Kootenai (2,300+ sq ft shop)',
    winterStrengths:
      'Massive BTU recovery — warms a 1,500–2,400 sq ft high-bay shop back up within minutes after backing a snow-covered rig through a 14×14 door',
    watchOutFor:
      'Confirm sealed-combustion / proper B-vent roof flue clearance under heavy snow drift, gas shutoff valve, and DOPL mechanical inspection; provides zero summer cooling',
  },
  {
    system: 'Hydronic Radiant Concrete Floor Slab (PEX Tubing)',
    photographedExample: 'Custom Rathdrum Prairie & Bonner County luxury barns',
    winterStrengths:
      'Warmest underfoot comfort; melts snow off truck and trailer frames evenly without blowing dust across paint or woodworking projects',
    watchOutFor:
      'Melting snow raises indoor relative humidity — pair radiant slabs with an exhaust fan or dehumidifier so condensation never forms on cold tools or RV windows, and never drill anchor bolts for a 2-post car lift without thermal-imaging PEX loops first',
  },
  {
    system: 'Uninsulated Shell or Portable Plug-In Space Heaters',
    photographedExample: 'Basic cold-storage pole barns',
    winterStrengths: 'Lowest upfront purchase price when you only store winterized dry trailers',
    watchOutFor:
      'Sub-zero January nights freeze un-winterized RV PEX lines, damage lithium LiFePO4 batteries charged below 32°F, and sweat roof condensation without a vapor barrier',
  },
]

const faqs = [
  {
    q: 'What is the #1 electrical mistake DIY sellers make on 30-amp vs. 50-amp RV outlets inside detached shops?',
    a: 'Wiring a 3-prong 30-amp TT-30R RV outlet across a 240-volt two-pole breaker like a clothes dryer or welder. A 30-amp RV plug is strictly 120 volts; plugging a travel trailer or camper van into a miswired 240-volt TT-30R instantly destroys the converter, microwave, and A/C control boards. Always test voltage across every slot with a multimeter and check for a State of Idaho DOPL electrical permit sticker during inspection.',
  },
  {
    q: 'Is a ductless mini-split or a ceiling-hung gas Modine heater better for a North Idaho RV shop?',
    a: 'Choose a cold-climate inverter mini-split for well-insulated 800 to 1,400 sq ft bays when you want quiet, efficient 50°F winter freeze protection plus air conditioning for summer projects. Choose a ceiling-hung natural-gas or propane Modine unit heater (or radiant floor heat) for 1,500 to 2,500+ sq ft high-ceiling shops where you open 14-foot doors in January snow and want rapid BTU recovery.',
  },
  {
    q: 'Why do standard garage door tracks and overhead openers block high-roof Sprinters even behind a 12-foot door?',
    a: 'Standard residential door hardware bends horizontally right above the door header on a 12-to-15-inch radius and hangs a center motor rail down the middle of the bay — stealing 12 to 16 inches of overhead clearance right where an RV’s rooftop A/C or open rear cargo doors sit. Look for high-lift tracks that hug the ceiling pitch paired with a wall-mounted LiftMaster or Chamberlain jackshaft opener.',
  },
  {
    q: 'Can I install or use an RV sewer dump cleanout connected to a rural North Idaho septic tank?',
    a: 'Be extremely careful. Over the Spokane Valley–Rathdrum Prairie Sole-Source Aquifer, residential septic tanks rely on living bacteria to break down household waste. Dumping RV blackwater treated with formaldehyde, bronopol, or harsh holding-tank deodorizers can kill the tank’s biological colony, overload hydraulic capacity, and cause five-figure drainfield failure under Panhandle Health District rules. Only connect an at-home RV cleanout to municipal city sewer — or use enzyme-safe practices only at authorized dump stations.',
  },
  {
    q: 'Are floor drains allowed inside a residential RV garage or detached workshop in Kootenai County?',
    a: 'Open shop floor drains that discharge vehicle meltwater, road salt, oil, or fuel drips directly into drywells, bare soil, or household septic tanks are restricted to protect the Rathdrum Prairie Sole-Source Aquifer. Permitted vehicle-bay drains typically require approved oil-water separation or municipal sewer authorization — so during inspection I always trace where any existing shop floor drain actually terminates.',
  },
  {
    q: 'Can a 50-amp NEMA 14-50R RV outlet inside a shop also charge an electric truck or EV?',
    a: 'Yes, when wired and permitted for continuous EV duty. Because an EV charger draws 32 to 40 amps continuously for hours — much harder sustained thermal load than an RV cycling an appliance — have your inspector verify heavy-duty industrial-grade NEMA 14-50R hardware (rather than a $12 range outlet), proper copper wire gauge, and overall subpanel load capacity.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Inside a Winter-Ready North Idaho RV Garage: 50-Amp Power, Shop Heating, High-Lift Doors & the Septic RV-Dump Trap',
  description:
    'Photographed on-site technical checklist for buying a winter-ready RV garage or detached shop in North Idaho: 50A 125/250V NEMA 14-50R vs. 30A 120V TT-30R shore power, -10°F mini-split vs. Modine gas vs. radiant floor heating, high-lift jackshaft door hardware, and Panhandle Health septic protection.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-16T09:20:00-08:00',
  dateModified: '2026-12-16T09:20:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    '50 amp RV outlet garage North Idaho',
    'best heater for RV shop North Idaho winter',
    'high lift garage door tracks Sprinter van clearance',
    'can you dump RV tank into septic system Idaho',
    'RV garage inspection checklist Coeur d Alene Post Falls Hayden',
  ],
  articleSection: 'RV, Shops & Acreage',
  wordCount: 2560,
  about: [
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  spatialCoverage: placeStub('northIdaho'),
  mentions: [
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'GovernmentOrganization',
      name: 'State of Idaho Division of Occupational and Professional Licenses (DOPL)',
      url: 'https://dopl.idaho.gov/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Department of Environmental Quality (DEQ)',
      url: 'https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/',
    },
    {
      '@type': 'Place',
      name: 'Spokane Valley–Rathdrum Prairie Aquifer',
      sameAs: 'https://en.wikipedia.org/wiki/Spokane_Valley%E2%80%93Rathdrum_Prairie_Aquifer',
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
      name: 'Inside a Winter-Ready North Idaho RV Garage: 50A Power, Heating & Septic Checklist',
      item: articleUrl,
    },
  ],
}

export default function RvGarageSystemsBuyerChecklistPage() {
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
            <span className="text-[#5C5650]">50-Amp Power, Heating &amp; Septic Checklist</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              On-Site Nikon Z 8 Systems Audit · Shore Power, Heat &amp; Doors
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">11 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 16, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Inside a Winter-Ready North Idaho RV Garage: 50-Amp Power, Shop Heating, High-Lift Doors &amp; the Septic RV-Dump Trap
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Once a shop passes the tape-measure test on clear bay depth and 12-to-14-foot door height, what separates a cold steel box from an effortless four-season North Idaho adventure basecamp comes down to four interior details. Here is exactly what I photograph and inspect inside active Hayden, Rathdrum, Post Falls, Coeur d’Alene, and Sandpoint RV garages before my buyers commit.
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
                Browse Measured 50A Heated Bays →
              </Link>
              <a
                href={IDX_SHOP_LOT_CANDIDATES_HAYDEN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Live Hayden Shop-Lot Homes ↗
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">125/250V</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                50A NEMA 14-50R Standard
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Never wire 30A TT-30R to 240V!
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">−10°F Ready</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                January Freeze Protection
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Protects RV PEX &amp; LiFePO4 batteries
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">+12&quot;–16&quot;</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                High-Lift Track Gain
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Paired w/ side-mount jackshaft motor
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0 Biocides</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Rural Septic Rule
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Never dump treated blackwater in septic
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
                  The 4-Point Winter-Ready RV-Bay Checklist
                </p>
                <p className="text-[#1C1A17] text-base leading-relaxed">
                  Before a −10°F January freeze hits North Idaho, a truly winter-ready RV or wakeboat bay needs four verified details: a properly wired <strong>50-amp 125/250V NEMA 14-50R</strong> (or dedicated 30-amp 120V TT-30R) shore-power circuit, <strong>high-lift ceiling tracks</strong> paired with a side-mount jackshaft opener, right-sized shop heat, and strict separation between chemical-treated RV blackwater tanks and rural septic systems over the Rathdrum Prairie Aquifer.
                </p>
              </div>

              {/* Section 1: Shore Power Table + On-Site Photo */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                1. RV Shore Power Inside the Bay: 50A NEMA 14-50R vs. 30A TT-30R (and the 240V DIY Trap)
              </h2>

              <p className="mb-5">
                Listing descriptions love tossing out phrases like <em>“RV plug in shop”</em> without naming the receptacle, amperage, or subpanel capacity. Whether you are inspecting an existing detached shop or reviewing pre-drywall electrical options on a new build, distinguish the three receptacles immediately:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[700px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Receptacle Type</th>
                      <th className="py-3.5 px-3.5 font-semibold">Voltage &amp; Wiring</th>
                      <th className="py-3.5 px-4 font-semibold">Best Rig &amp; Shop Use</th>
                      <th className="py-3.5 px-4 font-semibold">Pre-Closing Inspection Check</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {shorePowerRows.map((row, idx) => (
                      <tr
                        key={row.receptacle}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.receptacle}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.voltageAndPoles}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.bestFor}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.criticalInspectionCheck}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden">
                <Image
                  src="/images/hayden-rv-fit-test/50-amp-nema-14-50-rv-outlet-hayden-shop.webp"
                  alt="Dedicated 50-amp 125/250V NEMA 14-50R RV shore-power receptacle mounted inside the heated detached shop at 11059 N. Armonia Way in Hayden, Idaho"
                  width={2432}
                  height={1706}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed">
                  <strong>Gold-Standard 4-Prong 50A 125/250V NEMA 14-50R Shore Power (11059 N. Armonia Way · Hayden · $1,460,000 · MLS #26-9005):</strong> A true 50-amp 14-50R circuit handles Class A coaches directly, powers 30-amp campers or Sprinter house systems via a simple 50A-to-30A adapter, and doubles as 240V shop/EV power. <em>Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate.</em>
                </figcaption>
              </figure>

              <p className="mb-8">
                Even in rural unincorporated Bonner County where no county structural framing inspection applies, every residential shop electrical subpanel and RV circuit in Idaho falls under{' '}
                <a
                  href="https://dopl.idaho.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  State of Idaho Division of Occupational and Professional Licenses (DOPL)
                </a>{' '}
                electrical permitting. Always have your home inspector pop the shop subpanel cover to verify isolated neutral/ground bars, proper wire gauge, and a signed state inspection sticker.
              </p>

              {/* Section 2: Winter Shop Heating Table + 2 On-Site Photos */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. Heating a North Idaho RV Bay Through −10°F January Freezes
              </h2>

              <p className="mb-5">
                Keeping an insulated RV bay steady at 45°F to 52°F all winter transforms how you use your rig: you skip messy pink-antifreeze winterization between autumn desert trips and spring ski weekends, protect expensive lithium house batteries (which cannot accept a charge below 32°F without internal BMS heaters), and keep boat upholstery dry. Here is how the four shop heating setups compare in the field:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[700px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Heating System</th>
                      <th className="py-3.5 px-3.5 font-semibold">Field Benchmark</th>
                      <th className="py-3.5 px-4 font-semibold">North Idaho Winter Strengths</th>
                      <th className="py-3.5 px-4 font-semibold">What to Verify Before Closing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {heatingRows.map((row, idx) => (
                      <tr
                        key={row.system}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.system}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.photographedExample}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.winterStrengths}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.watchOutFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-8">
                <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden flex flex-col">
                  <Image
                    src="/images/hayden-rv-fit-test/minisplit-heated-cooled-rv-shop-hayden.webp"
                    alt="Samsung WindFree inverter ductless mini-split heating and air conditioning unit mounted high on the finished shop wall at 11059 N. Armonia Way in Hayden"
                    width={2880}
                    height={1836}
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="w-full aspect-[16/10] object-cover"
                  />
                  <figcaption className="p-3.5 text-xs text-[#5C5650] leading-relaxed">
                    <strong>Inverter Mini-Split Heat + Summer A/C:</strong> Photographed inside 11059 N. Armonia Way in Hayden (MLS #26-9005 · courtesy of Jennifer Mandel, {BROKERAGE_NAME}).
                  </figcaption>
                </figure>

                <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden flex flex-col">
                  <Image
                    src="/images/dickens-barndo-fit-test/25817-dickens-modine-gas-unit-shop-heater.webp"
                    alt="Ceiling-hung Modine Hot Dawg gas unit heater mounted inside the 2,300+ sq ft RV shop at 25817 N. Dickens Rd in Northern Kootenai County"
                    width={1920}
                    height={1280}
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="w-full aspect-[16/10] object-cover"
                  />
                  <figcaption className="p-3.5 text-xs text-[#5C5650] leading-relaxed">
                    <strong>Ceiling-Hung Modine Hot Dawg Gas Heater:</strong> Fast high-bay BTU recovery inside 25817 N. Dickens Rd (MLS #26-10504 · courtesy of Brad Jordan &amp; Kaitlyn Jordan, {BROKERAGE_NAME}).
                  </figcaption>
                </figure>
              </div>

              {/* Section 3: High-Lift Door Hardware & Panhandle Health Septic Trap */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. High-Lift Door Hardware &amp; Why Rural Septic Tanks Hate RV Dump Stations
              </h2>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden">
                <Image
                  src="/images/hayden-rv-fit-test/high-lift-rv-door-tracks-sprinter-ac-clearance.webp"
                  alt="High-lift RV garage door tracks hugging the 14 ft 3 in ceiling above our Sprinter 170 EXT rooftop air conditioner with zero hanging center opener rail"
                  width={2880}
                  height={1920}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed">
                  <strong>Why High-Lift Tracks + Side-Mount Openers Matter (11059 N. Armonia Way · Hayden):</strong> Carrying the vertical door tracks up near the 14’ 3&quot; ceiling with a wall-mounted jackshaft motor leaves total open sky above our Sprinter’s rooftop A/C and wakeboat towers. <em>Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate.</em>
                </figcaption>
              </figure>

              <p className="mb-5">
                Look closely at the photo above: there is <strong>no hanging center motor rail</strong> anywhere above our Sprinter’s roof. Standard residential doors bend horizontally right above the door opening and hang an opener trolley rail 12 to 16 inches lower than the ceiling — turning a “12-foot door” into a hidden trap the moment you pop open a roof vent or swing up a rear hatch. Whenever we spec a new build at{' '}
                <Link
                  href="/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Rathdrum’s RV-bay subdivisions
                </Link>{' '}
                or retrofit an older shop, upgrading to high-lift tracks and a side-mount jackshaft opener is one of the highest-return $1,200–$2,200 upgrades you can make.
              </p>

              <p className="mb-8">
                Finally, a crucial warning for out-of-state RV buyers shopping 1-to-5-acre parcels outside city sewer boundaries: <strong>never dump chemical-treated RV holding tanks into a rural residential septic system</strong>. Most of Kootenai County sits directly above the{' '}
                <a
                  href="https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Spokane Valley–Rathdrum Prairie Sole-Source Aquifer
                </a>{' '}
                — the drinking water source for hundreds of thousands of residents — regulated tightly by{' '}
                <a
                  href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Panhandle Health District
                </a>{' '}
                and{' '}
                <a
                  href="https://www.kcgov.us/196/Community-Development"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Kootenai County Community Development
                </a>
                . Formaldehyde, bronopol, quaternary ammonium deodorizers, and non-septic tissue kill the anaerobic bacteria inside a home septic tank, sending undigested solids straight into your gravel drainfield and risking a $20,000+ replacement. Likewise, unpermitted vehicle-bay floor drains must never discharge oil or road-salt meltwater into bare soil or septic lines. Only use a permitted at-home RV sewer cleanout when the property connects to <strong>municipal city sewer</strong> — otherwise, dump blackwater tanks at an authorized local dump station before pulling into your heated bay!
              </p>

              {/* Inline Conversion Bridge */}
              <div className="my-10">
                <HandPickedListCard
                  variant="rv-shop"
                  sourcePath="/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist"
                  defaultArea="Hayden, Rathdrum & Post Falls"
                  eyebrowOverride="ON-SITE VIDEO & SYSTEMS CHECK · RV & SHOP HOMES"
                  headlineOverride="Spotted a Shop Home Online? I’ll Check the Power Panel, Door Tracks & Heat on Video."
                  subheadOverride="Paste a listing link or share your rig’s length, roof height, and shore-power needs below — I’ll pull matching North Idaho homes and verify real clear dimensions and shop utilities before you fly in."
                />
              </div>

              {/* FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About North Idaho RV Garage Power, Heating &amp; Septic Rules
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
                  Electrical permitting, mechanical heating, subsurface sewage disposal, and aquifer protection rules were verified against State of Idaho DOPL, Panhandle Health District, Idaho DEQ, and Kootenai County Community Development guidelines in December 2026. Field photographs were captured on site by Shirin and Mark Abplanalp in December 2026 with full listing-brokerage courtesy attribution under Idaho Code § 54-2053. Always hire a licensed Idaho home inspector and licensed DOPL electrical/HVAC contractor to test receptacles, subpanels, and gas flues during your inspection contingency.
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
                    Your Local RV &amp; Shop Specialist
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
                    Ask Me to Inspect a Shop Bay ↓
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
                    Complete RV &amp; Shop Playbook
                  </p>
                  <div className="space-y-4">
                    <Link href="/rv-garage-directory" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        North Idaho Verified RV Garage &amp; Shop Directory →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Interactive rig-fit checker, 4 measured homes &amp; 6 corridors
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Cost to Build a Detached Shop vs. Buy Turnkey
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          $95K–$185K+ finished shop budgets vs. turnkey resale value
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          RV, Camper Van &amp; Boat HOA Parking Rules
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          24–72 hr driveway clocks, 6-ft fence traps &amp; storage math
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/buying-property-prairie-wells-septic-roads"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Prairie Wells, 100% Septic Reserves &amp; Private Roads
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Full rural Rathdrum Prairie utility due diligence
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <a
                        href={IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Live Kootenai County 0.5+ Acre Homes ↗
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Active half-acre to 10-acre shop-capable homes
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
