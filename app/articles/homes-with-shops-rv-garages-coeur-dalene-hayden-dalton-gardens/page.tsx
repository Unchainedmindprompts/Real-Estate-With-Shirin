import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import {
  AGENT_AUTHOR_STUB,
  BRAND_PUBLISHER_STUB,
  jsonLdGraph,
  placeStub,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF, YOUTUBE_HANDLE, YOUTUBE_URL } from '@/lib/business'
import { videos } from '@/lib/videos'
import {
  IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
  IDX_SHOP_LOT_CANDIDATES_HAYDEN,
  IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden-og-1200x630.jpg'

const KVCORE_11059_ARMONIA_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835'
const KVCORE_11033_ARMONIA_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-2611002-11033-n-armonia-way-hayden-ID-83835'

const sources = [
  {
    label:
      'On-Site Tape-Measure & Sprinter 170 EXT Fit Test + Coeur d’Alene MLS Check — 11059 N. Armonia Way (MLS #26-9005, Active $1,460,000, 3,549 sq ft, 0.27 ac) & 11033 N. Armonia Way (MLS #26-11002, Active $1,440,000, 3,397 sq ft, 0.27 ac), Wyoming Estates, Hayden, ID (built by West Cliff Homes; listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate; field-tested & verified December 1, 2026)',
    url: KVCORE_11059_ARMONIA_URL,
    ownIdx: true,
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin kvCORE IDX live filter check (checked November 30 – December 1, 2026): Active + Coming Soon single-family homes on 0.25+ acres returned 28 results in Coeur d’Alene ($499,000+), 26 results in Hayden ($430,000+), and 259 results across Kootenai County on 0.50+ acres',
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
      'City of Dalton Gardens Municipal Code & Planning Standards (checked December 2026): residential zoning caps total parcel lot coverage at 40% (counting principal residence, accessory shops/outbuildings, and paved driveways/patios), restricts residential accessory building height to 25 feet or 2 stories, requires structural building permits above 200 sq ft, and prohibits building over Dalton Gardens Irrigation District (DGID) pipeline easements',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'Kootenai County Community Development — Building & Snow-Load Engineering Standards (checked December 2026): accessory structures over 200 sq ft in unincorporated Kootenai County require structural building permits and compliance with parcel-specific ground/roof snow-load zones derived from University of Idaho snow-load guidelines',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Panhandle Health District — Septic Permits & Aquifer Protection Rules (checked December 2026): parcels outside municipal sewer over the Spokane Valley–Rathdrum Prairie Aquifer must preserve both an active drainfield and an unencumbered 100% replacement reserve drainfield area',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Idaho Department of Environmental Quality (DEQ) — Spokane Valley–Rathdrum Prairie Sole-Source Aquifer Groundwater Protection Boundary (checked December 2026)',
    url: 'https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/',
  },
]

export const metadata: Metadata = {
  title:
    'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden, ID (2026 Guide)',
  description:
    'On-site Sprinter 170 EXT tape-measure fit test inside two Hayden new-construction RV shops (Wyoming Estates), plus Dalton Gardens 1–2.5 acre no-HOA shop rules, Trail Creek Estates, and Coeur d’Alene HOA parking limits.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden, ID (2026 Guide)',
    description:
      'Real-world 24-ft Sprinter 170 EXT fit test & tape-measured interior dimensions inside two active Hayden detached RV shops, plus Dalton Gardens & Coeur d’Alene shop rules.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-11-30T00:00:00-08:00',
    modifiedTime: '2026-12-03T20:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const wyomingFitTestRows = [
  {
    spec: 'Active MLS Status & Price (Checked Dec 1, 2026)',
    armonia11059: 'Active · $1,460,000 (MLS #26-9005 · 3,549 sq ft · 4 bd / 3 ba · 0.27 ac)',
    armonia11033: 'Active · $1,440,000 (MLS #26-11002 · 3,397 sq ft · 3 bd + office / 3.5 ba · 0.27 ac)',
  },
  {
    spec: 'MLS Advertised Shop Footprint',
    armonia11059: '“22×36 heated and cooled shop”',
    armonia11033: '“20’ × 30’ heated and air-conditioned shop”',
  },
  {
    spec: 'Overhead Door Opening',
    armonia11059: '12 ft 0 in (144") clear height · wide RV door w/ high-lift side-mount tracks',
    armonia11033: '12 ft 0 in (144") clear height × ~10 ft wide · high-lift tracks',
  },
  {
    spec: 'Interior Clear Width (Drywall-to-Drywall)',
    armonia11059: '21 ft 0 in (252") tape-measured',
    armonia11033:
      'Safely ~14+ ft wide (est. from ~10-ft door opening + ~2 ft return wall each side — narrower than MLS “20-ft” callout)',
  },
  {
    spec: 'Tape-Measured Interior Ceiling Height',
    armonia11059: '14 ft 3 in (171")',
    armonia11033: '14 ft 3 in (171")',
  },
  {
    spec: 'Tape-Measured Interior Clear Depth (Back Wall to Door)',
    armonia11059: '35 ft 0 in (420")',
    armonia11033: '26 ft 5 in (317") — 3 ft 7 in shorter than nominal “30-ft” exterior callout!',
  },
  {
    spec: '24 ft 2 in Sprinter 170 EXT + Hitch Rack Verdict',
    armonia11059:
      'PASSES WITH HITCH RACK ON: ~10 ft 10 in total length margin — fits rear e-bike rack + 8+ ft rear workbench zone.',
    armonia11033:
      'FITS VAN ONLY (~27 in total front/back buffer): MUST remove rear hitch bike rack (+30–36") before closing door.',
  },
  {
    spec: 'Verified Shop Climate & Shore Power',
    armonia11059:
      'Samsung WindFree Digital Inverter mini-split heat/AC, recessed LED strip lighting & 50A NEMA 14-50R (125/250V) RV outlet',
    armonia11033:
      'Dedicated electrical subpanel, 50A NEMA 14-50R (125/250V) RV shore-power outlet & mini-split heat/AC',
  },
]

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
    submarket: 'Hayden & Hayden Lake West (Wyoming Estates, Trail Creek Estates, Lancaster, Rimrock)',
    lotProfile: '0.27 – 2+ ac flat-to-wooded lots near Hayden Lake & golf clubs',
    hoaReality: 'Shop-built luxury infill (0.27 ac) + semi-custom 0.5–2 ac shop/ADU pockets',
    shopArchetype: 'Detached 12-ft-door heated/cooled RV shops & custom wakeboat + coach bays',
    verifiedSupply: '26 active 0.25+ ac Hayden SFH ($430K–$1.59M+, checked Dec 1, 2026)',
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
    combo: 'High-Roof Sprinter 170 EXT / 3500 Sportsmobile (24’2" Body + Rooftop A/C)',
    heightCheck: '10.5–11.5 ft loaded height (clears 12’0" door w/ high-lift tracks)',
    doorSpec: '12 ft 0 in (144") door + 14+ ft ceiling w/ high-lift tracks (no center rail)',
    bayFootprint: '26’5" fits bare van tight · 32–35+ ft depth keeps hitch bike rack + workbench',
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
    q: 'Why does a shop advertised as “20×30” on the MLS measure shorter inside when parking a Sprinter or boat?',
    a: 'Builders and listing remarks often quote nominal or exterior footprints, while stem walls, 2×6 insulated wall framing, drywall, and interior overhead-door track hardware eat significant usable interior width and depth. When we field-tested two brand-new detached RV shops in Hayden’s Wyoming Estates on December 1, 2026, the “22×36” shop at 11059 N. Armonia Way tape-measured 21 ft 0 in wide by 35 ft 0 in deep inside (easily fitting our 24 ft 2 in Sprinter 170 EXT with a rear hitch bike rack still mounted), whereas the “20×30” shop at 11033 N. Armonia Way paired an ~10-ft-wide door (+ ~2 ft on each side, safely ~14+ ft wide inside) with 26 ft 5 in of tape-measured interior depth — plenty for the bare 24 ft 2 in van (~27 inches of length buffer), but requiring you to pull off a rear hitch bike rack before shutting the door. Always bring a tape measure before offering.',
  },
  {
    q: 'Why is it so hard to find a home with an RV garage inside Coeur d’Alene city limits?',
    a: 'Most post-1995 subdivisions inside Coeur d’Alene city limits — including Coeur d’Alene Place, The Landings at Waterford, and infill pockets — sit on 0.14-to-0.22-acre municipal lots with HOA CC&Rs that prohibit detached metal/pole buildings, cap accessory roof ridges below RV-door height, and restrict driveway RV or boat parking to 24-to-72-hour loading windows. Checked on November 30, 2026, only 28 active single-family listings in Coeur d’Alene sat on 0.25+ acres ($499,000+), mostly on older county islands or sloped foothill lots where driveway departure angles can still scrape a long trailer. Driving five minutes north across Hanley Avenue into Dalton Gardens or Hayden opens up flat 0.27-to-2.5-acre shop country.',
  },
  {
    q: 'Does Dalton Gardens have HOAs, and what are the rules for building a shop there?',
    a: 'Classic 1-to-2.5-acre residential tracts in Dalton Gardens generally have no subdivision HOA, making it the most sought-after close-in shop neighborhood near Coeur d’Alene. However, Dalton Gardens is an incorporated city with three strict municipal checks: (1) total residential lot coverage generally cannot exceed 40% of the parcel — and Dalton Gardens counts your house, detached shop, covered patios, AND paved asphalt/concrete driveways toward that 40%; (2) residential accessory structures are typically capped at 25 feet in height (or two stories) and require a structural building permit above 200 sq ft; and (3) you cannot pour a slab or build over a Dalton Gardens Irrigation District (DGID) buried pipeline easement.',
  },
  {
    q: 'Can you buy or build a new construction home with a detached heated RV shop in Hayden, Idaho?',
    a: 'Yes — Hayden offers both move-in-ready luxury shop specs and custom half-acre builds. In Wyoming Estates near Avondale and Hayden Lake Country Club, West Cliff Homes builds 0.27-acre residences with matching gated, mini-split heated and cooled detached RV shops (12-ft overhead doors, 14 ft 3 in ceilings, and 50-amp NEMA 14-50R RV shore power, such as 11059 and 11033 N. Armonia Way, active at $1,460,000 and $1,440,000 on December 1, 2026). Nearby at Trail Creek Estates (off Ramsey Rd and W Dakota Ave), Timbered Ridge Homes builds on ~0.50-acre lots with custom attached/detached shop and ADU options. Always register your buyer’s agent prior to your first builder visit.',
  },
  {
    q: 'What garage door size do I need to store a Hayden Lake wakeboat or surf boat at home?',
    a: 'A modern 22-to-25-foot wake/surf boat on a tandem trailer typically measures 27 to 31 feet long even with a folding swing-tongue (and 32+ feet fixed) and stands roughly 8.5 to 9.5 feet tall with the tower folded — or 11 to nearly 12 feet with the tower, speakers, and bimini left up. A standard 7- or 8-foot residential door will not clear it even folded. Target a minimum 10-foot-tall by 12-foot-wide door for tower-folded storage, or a 12-foot-tall by 12-foot-wide door with 34 to 38 feet of clear bay depth if you want to back straight in from Honeysuckle Beach without dropping the tower every evening.',
  },
  {
    q: 'What utility checks matter most on Dalton Gardens and Hayden RV-shop properties?',
    a: 'Verify four items during your inspection window: (1) true shore power & climate control — look for a dedicated shop subpanel, a 50-amp 125/250V NEMA 14-50R receptacle (so lithium house batteries and coach systems stay conditioned), and an inverter mini-split or gas unit heater so plumbing doesn’t freeze in January; (2) sewer vs. septic — in-town Hayden pockets often have sewer, whereas Dalton Gardens and northern Hayden acreage use septic systems requiring a protected 100% replacement drainfield; (3) DGID or Hayden Lake Irrigation District pipeline easements; and (4) final Kootenai County or city building/electrical permits.',
  },
]

const armonia11059Video = videos.find((v) => v.slug === '11059-armonia-way-hayden-35ft-rv-shop-tour')!
const armonia11033Video = videos.find((v) => v.slug === '11033-armonia-way-hayden-rv-garage-tour')!

const articleVideoSchemas = [
  {
    '@type': 'VideoObject',
    '@id': `${articleUrl}#video-11059-armonia`,
    name: armonia11059Video.title,
    description: armonia11059Video.description,
    thumbnailUrl: `https://www.realestatewithshirin.com${armonia11059Video.thumbnail}`,
    uploadDate: armonia11059Video.publishedAt,
    duration: armonia11059Video.duration,
    contentUrl: armonia11059Video.contentUrl,
    embedUrl: armonia11059Video.embedUrl,
    ...(armonia11059Video.sameAs ? { sameAs: armonia11059Video.sameAs } : {}),
    url: `${articleUrl}#wyoming-estates-fit-test`,
    transcript: armonia11059Video.transcript,
    isPartOf: { '@id': `${articleUrl}#article` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
  {
    '@type': 'VideoObject',
    '@id': `${articleUrl}#video-11033-armonia`,
    name: armonia11033Video.title,
    description: armonia11033Video.description,
    thumbnailUrl: `https://www.realestatewithshirin.com${armonia11033Video.thumbnail}`,
    uploadDate: armonia11033Video.publishedAt,
    duration: armonia11033Video.duration,
    contentUrl: armonia11033Video.contentUrl,
    embedUrl: armonia11033Video.embedUrl,
    ...(armonia11033Video.sameAs ? { sameAs: armonia11033Video.sameAs } : {}),
    url: `${articleUrl}#wyoming-estates-fit-test`,
    transcript: armonia11033Video.transcript,
    isPartOf: { '@id': `${articleUrl}#article` },
    creator: AGENT_AUTHOR_STUB,
    author: AGENT_AUTHOR_STUB,
    publisher: BRAND_PUBLISHER_STUB,
    inLanguage: 'en-US',
  },
]

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden, ID (2026 Buyer’s Guide)',
  description:
    'On-site Sprinter 170 EXT tape-measure fit test inside two Hayden new-construction RV shops (Wyoming Estates), plus Dalton Gardens 1–2.5 acre no-HOA shop rules, Trail Creek Estates, and Coeur d’Alene HOA parking limits.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
    caption:
      'Shirin Abplanalp standing in front of her 24 ft 2 in Mercedes-Benz Sprinter 170 EXT Sportsmobile 3500 parked inside the 35-foot-deep heated and cooled detached RV shop at 11059 N. Armonia Way in Hayden, Idaho.',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-11-30T00:00:00-08:00',
  dateModified: '2026-12-03T20:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  video: [
    { '@id': `${articleUrl}#video-11059-armonia` },
    { '@id': `${articleUrl}#video-11033-armonia` },
  ],
  keywords: [
    'homes with RV garage Coeur dAlene Idaho',
    'homes for sale with shop Hayden Idaho',
    'Wyoming Estates Hayden ID West Cliff Homes',
    'Dalton Gardens homes with shops',
    'new construction RV garage Hayden ID',
    'Sprinter 170 EXT garage depth clearance',
    'Trail Creek Estates Hayden Timbered Ridge Homes',
  ],
  articleSection: 'Buyer Resources',
  wordCount: 3100,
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
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'West Cliff Homes',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Timbered Ridge Homes',
      url: 'https://timberedridge.com/communities/trail-creek-estates/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Dalton Gardens',
      url: 'https://daltongardens.govoffice.com/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
    {
      '@type': 'Place',
      name: 'Wyoming Estates, Hayden, Idaho',
    },
    {
      '@type': 'Place',
      name: 'Trail Creek Estates, Hayden, Idaho',
    },
    {
      '@type': 'Place',
      name: 'Spokane Valley–Rathdrum Prairie Aquifer',
      sameAs: 'https://en.wikipedia.org/wiki/Spokane_Valley%E2%80%93Rathdrum_Prairie_Aquifer',
    },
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
          __html: serializeJsonLd(
            jsonLdGraph([articleSchema, ...articleVideoSchemas, faqSchema, breadcrumbSchema]),
          ),
        }}
      />

      {/* Full-Width 4K Studio-Graded Field-Test Hero + Above-the-Fold Title Band */}
      <section
        className="w-full bg-[#14231B] pt-[84px]"
        aria-labelledby="cda-hayden-shops-hero-title"
      >
        <div className="relative w-full aspect-[2816/2005] max-h-[720px] overflow-hidden bg-[#14231B]">
          <Image
            src="/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden.webp"
            alt="Shirin Abplanalp standing in front of her 24-foot-2-inch Mercedes-Benz Sprinter 170 EXT Sportsmobile 3500 parked completely inside the 35-foot-deep heated and cooled detached RV shop at 11059 N. Armonia Way in Wyoming Estates, Hayden, Idaho"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-[center_54%]"
            priority
          />
        </div>

        <div className="bg-[#14231B] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 py-7 md:py-9">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <nav
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2"
                style={{ color: 'rgba(250, 247, 241, 0.76)' }}
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-[#E2B872] transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/articles" className="hover:text-[#E2B872] transition-colors">
                  Articles
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/areas/coeur-dalene-idaho"
                  className="hover:text-[#E2B872] transition-colors"
                >
                  Coeur d’Alene
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/areas/hayden-idaho"
                  className="hover:text-[#E2B872] transition-colors"
                >
                  Hayden
                </Link>
                <span aria-hidden="true">·</span>
                <span style={{ color: '#FAF7F1' }}>Shops &amp; RV Garages</span>
              </nav>
              <span
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans"
                style={{ color: '#E2B872' }}
              >
                Field-Tested Dec 1, 2026 · Corridor 2 of 3
              </span>
            </div>

            <h1
              id="cda-hayden-shops-hero-title"
              className="font-cormorant text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] font-medium mb-3"
              style={{ color: '#FAF7F1' }}
            >
              Homes with Shops &amp;{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.08em' }}>
                RV Garages
              </em>{' '}
              in Coeur d’Alene, Dalton Gardens &amp; Hayden: On-Site Sprinter Fit Test, 1–2 Acre
              Tracts &amp; Wakeboat Math
            </h1>

            <p
              className="text-xs md:text-sm font-dm-sans leading-relaxed"
              style={{ color: 'rgba(250, 247, 241, 0.82)' }}
            >
              <strong style={{ color: '#FAF7F1' }}>Pictured above (Dec 1, 2026):</strong> Shirin
              inside the detached heated &amp; cooled shop at{' '}
              <strong style={{ color: '#FAF7F1' }}>11059 N. Armonia Way in Hayden’s Wyoming Estates</strong>{' '}
              after backing our 24’2” Mercedes Sprinter 170 EXT 3500 all the way in — tape-measured
              at <strong style={{ color: '#E2B872' }}>35’0” clear interior depth × 21’0” width × 14’3” ceiling</strong>{' '}
              behind a 12’0” high-lift door. (Listing courtesy of Jennifer Mandel, BHHS Jacklin Real
              Estate.)
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Lead & Author Band */}
      <section className="bg-[#F5EFE6] py-10 border-b border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-dm-sans text-lg text-[#3E3934] max-w-4xl mb-6 leading-relaxed">
            Type <em>“homes with RV garage Coeur d’Alene”</em> into a national listing portal and you
            run straight into an HOA wall: inside Coeur d’Alene city limits, standard subdivisions
            restrict driveway boat and RV parking to 24–72 hours and ban tall outbuildings. Yet five
            minutes north across Hanley Avenue sits <strong>Dalton Gardens</strong> (flat 1-to-2.5-acre
            no-HOA shop tracts) and <strong>Hayden</strong> — where we drove our own{' '}
            <strong>24 ft 2 in Sprinter 170 EXT Sportsmobile 3500</strong> inside two brand-new
            detached RV shops to show you what MLS dimensions don’t tell you.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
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
                  {LICENSE_SHORT_LABEL} · Updated Dec 3, 2026
                </p>
              </div>
            </div>
            <a
              href="#wyoming-estates-fit-test"
              className="text-xs font-dm-sans font-semibold uppercase tracking-widest text-[#8B5416] hover:underline"
            >
              Jump to Hayden Sprinter Fit Test &amp; Tape-Measure Table ↓
            </a>
          </div>
        </div>
      </section>

      {/* 4-Metric Snapshot Bar */}
      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">35’0” vs 26’5”</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Measured Clear Shop Depth
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                “22×36” vs “20×30” · Wyoming Estates
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">12’0” / 14’3”</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Door Opening / Ceiling
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                High-lift tracks + 50A NEMA 14-50R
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">28 vs. 26</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                CdA vs. Hayden 0.25+ Ac SFH
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Live MLS check · Dec 1, 2026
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
              <p className="mb-6">
                Relocating buyers who anchor their search on{' '}
                <Link
                  href="/areas/coeur-dalene-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Coeur d’Alene
                </Link>{' '}
                almost always want the same combination: ten-minute access to Sherman Avenue, Tubbs
                Hill, and Lake Coeur d’Alene — plus a climate-controlled shop or tall indoor bay for a
                high-roof Sprinter camper van, 24-foot surf boat, or fifth-wheel. Then they tour three
                subdivisions in town and discover every garage door stops at 8 feet tall and every
                CC&amp;R packet bans side-yard trailers.
              </p>

              <p className="mb-10">
                Unlike the flat commuter prairie covered in Part 1 of our series (
                <Link
                  href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Homes with Shops &amp; RV Garages in Post Falls &amp; Rathdrum
                </Link>
                ), the central US-95 corridor splits sharply at Hanley Avenue. Below, we start with our
                on-site tape-measure test inside two active{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Hayden
                </Link>{' '}
                detached RV shops, then break down Coeur d’Alene’s HOA walls, Dalton Gardens’ 1-to-2.5-acre
                zoning rules, and Hayden Lake wakeboat clearance math.
              </p>

              {/* FLAGSHIP SECTION: DEC 1, 2026 WYOMING ESTATES ON-SITE FIT TEST */}
              <div id="wyoming-estates-fit-test" className="scroll-mt-28">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                  Real-World Van &amp; Tape-Measure Audit · December 1, 2026
                </p>
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mb-5 font-semibold leading-tight">
                  1. Field-Tested in Hayden (Dec 1, 2026): Tape-Measuring &amp; Parking a 24-Foot
                  Sprinter 170 EXT Inside Two <em>Wyoming Estates</em> Detached RV Shops
                </h2>

                <p className="mb-6">
                  Listing sheets quote exterior slab footprints — <em>“22×36 shop”</em> or{' '}
                  <em>“20×30 shop”</em> — without telling out-of-state buyers how much interior depth is
                  lost to stem walls, 2×6 framing, drywall, and overhead door tracks. So on{' '}
                  <strong>December 1, 2026</strong>, my husband Mark and I drove our{' '}
                  <strong>2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile 3500</strong> (~
                  <strong>24 ft 2 in</strong> bumper-to-bumper, with rooftop A/C and side ladder)
                  through the double RV gates and parked it inside the detached heated and cooled shops
                  at two neighboring 2026 new-construction homes in Hayden’s{' '}
                  <strong>Wyoming Estates</strong> (built by <strong>West Cliff Homes</strong> near
                  Hayden Lake Country Club and Avondale Golf Course;{' '}
                  <em>
                    listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real
                    Estate
                  </em>
                  ).
                </p>

                <p className="mb-6">
                  Both homes sit on manicured <strong>0.27-acre in-town Hayden lots</strong> with
                  matching architectural siding on the detached shop, paved gated side-yard RV access,{' '}
                  <strong>12 ft 0 in</strong> tall overhead doors, <strong>14 ft 3 in</strong> interior
                  ceilings, mini-split heating and air conditioning, and dedicated{' '}
                  <strong>50-amp NEMA 14-50R (125/250V)</strong> RV shore-power outlets. Yet pulling the
                  tape measure from the back drywall to the inside face of the closed door track
                  revealed a critical <strong>8-foot-7-inch real-world difference</strong>:
                </p>

                {/* Side-by-Side Wyoming Estates Tape-Measure Table */}
                <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                  <div className="bg-[#1C1A17] px-5 py-4">
                    <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                      MLS Slab Callout vs. Actual Tape-Measured Interior: Wyoming Estates, Hayden (Dec
                      1, 2026)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                          <th className="py-3 px-4 font-semibold w-[28%]">Verification Point</th>
                          <th className="py-3 px-4 font-semibold w-[36%]">
                            11059 N. Armonia Way (White &amp; Cedar)
                          </th>
                          <th className="py-3 px-4 font-semibold w-[36%]">
                            11033 N. Armonia Way (Charcoal &amp; Stone)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {wyomingFitTestRows.map((row, idx) => (
                          <tr
                            key={row.spec}
                            className={
                              idx % 2 === 0
                                ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                                : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                            }
                          >
                            <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">{row.spec}</td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.armonia11059}</td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.armonia11033}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-5 py-3.5 bg-[#F5EFE6] border-t border-[#E8DDD0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#66605A]">
                    <span>
                      Listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin
                      Real Estate · Built by West Cliff Homes.
                    </span>
                    <div className="flex flex-wrap gap-4 font-semibold text-[#8B5416]">
                      <a
                        href={KVCORE_11059_ARMONIA_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        View 11059 N. Armonia ($1.46M) ↗
                      </a>
                      <a
                        href={KVCORE_11033_ARMONIA_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        View 11033 N. Armonia ($1.44M) ↗
                      </a>
                    </div>
                  </div>
                </div>

                {/* Critical Buyer Lesson Callout */}
                <div className="my-8 p-6 bg-[#1C1A17] rounded-sm">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-2">
                    The “30-Foot Shop” Lesson Every Sprinter &amp; Boat Buyer Should Memorize
                  </p>
                  <p className="font-dm-sans text-sm text-[#F5EFE6] leading-relaxed">
                    On paper, a <strong>“20×30 shop”</strong> sounds nearly six feet longer than a{' '}
                    <strong>24 ft 2 in Sprinter 170 EXT</strong>. With an actual finished drywall-to-door
                    depth of <strong>26 ft 5 in</strong> (317 inches) at{' '}
                    <strong>11033 N. Armonia Way</strong>, the bare van tucks inside cleanly with roughly{' '}
                    <strong>27 inches of combined front-and-rear clearance</strong> —{' '}
                    <strong className="text-[#C4842A]">
                      but if you run a rear hitch swing-away e-bike carrier or cargo tray (+30 to 36
                      inches), the overhead door will not clear the bikes unless you unpin the rack
                      first.
                    </strong>{' '}
                    Next door at <strong>11059 N. Armonia Way</strong> (35 ft 0 in clear interior
                    depth), you back straight in with bikes mounted and still have over eight feet left
                    for toolboxes, skis, and a workbench.
                  </p>
                </div>

                {/* Click-to-Play 1080p 60fps Video Walkthroughs */}
                <div className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] rounded-sm p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <div>
                      <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-1">
                        Click-to-Play Video Tours · {YOUTUBE_HANDLE}
                      </p>
                      <h3 className="font-cormorant text-2xl sm:text-[26px] text-[#1C1A17] font-semibold leading-snug">
                        On-Site 1080p 60fps Video Walkthroughs: Compare Both Wyoming Estates RV-Shop Homes
                      </h3>
                    </div>
                    <a
                      href={YOUTUBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-dm-sans font-semibold text-[#8B5416] hover:underline"
                    >
                      YouTube · {YOUTUBE_HANDLE} ↗
                    </a>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-[#FAFAF8] border border-[#E8DDD0] rounded-sm overflow-hidden flex flex-col">
                      <VideoPlayer
                        embedUrl="https://www.youtube-nocookie.com/embed/2ye-tc9Ty-M?rel=0"
                        thumbnail="/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden.webp"
                        title="11059 N. Armonia Way Hayden ID — Home + 35-Foot Heated RV Shop Tour"
                      />
                      <div className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#1C1A17] mb-1">
                            11059 N. Armonia Way · 35’0” Clear Shop Depth (MLS #26-9005)
                          </p>
                          <p>
                            34s · 1080p 60fps day-to-twilight tour of the 3,549 sq ft home and
                            21’0” × 35’0” heated/cooled RV shop with Sprinter 170 EXT parked inside.
                            Built by West Cliff Homes; listing courtesy of Jennifer Mandel, BHHS
                            Jacklin Real Estate.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 font-semibold text-[#8B5416] pt-1">
                          <a
                            href="https://www.youtube.com/watch?v=2ye-tc9Ty-M"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            Watch on YouTube ↗
                          </a>
                          <Link
                            href="/videos#11059-armonia-way-hayden-35ft-rv-shop-tour"
                            className="hover:underline"
                          >
                            Full Transcript &amp; Video Page →
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#FAFAF8] border border-[#E8DDD0] rounded-sm overflow-hidden flex flex-col">
                      <VideoPlayer
                        embedUrl="https://www.youtube-nocookie.com/embed/FQptYFsoqtY?rel=0"
                        thumbnail="/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp"
                        title="11033 N. Armonia Way Hayden ID — Contemporary Home + Detached Heated RV Garage Tour"
                      />
                      <div className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#1C1A17] mb-1">
                            11033 N. Armonia Way · 26’5” Clear Shop Depth (MLS #26-11002)
                          </p>
                          <p>
                            20s · 1080p 60fps tour of the 3,397 sq ft contemporary home, gated side-yard
                            RV pad, and 26’5”-deep heated/cooled shop fit-tested with our 24’2” Sprinter.
                            Built by West Cliff Homes; listing courtesy of Jennifer Mandel, BHHS
                            Jacklin Real Estate.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 font-semibold text-[#8B5416] pt-1">
                          <a
                            href="https://www.youtube.com/watch?v=FQptYFsoqtY"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            Watch on YouTube ↗
                          </a>
                          <Link
                            href="/videos#11033-armonia-way-hayden-rv-garage-tour"
                            className="hover:underline"
                          >
                            Full Transcript &amp; Video Page →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sculpted 4K Photo Gallery Pair 1: Curb Appeal & Gated Side-Yard RV Access */}
                <div className="grid md:grid-cols-2 gap-5 my-8">
                  <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm flex flex-col">
                    <Image
                      src="/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp"
                      alt="11059 N. Armonia Way in Hayden's Wyoming Estates showing the white and cedar new-construction home, 24-foot Sprinter 170 EXT in the driveway, and matching detached white RV shop behind a privacy gate"
                      width={2880}
                      height={1860}
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1">
                      <strong className="text-[#1C1A17]">11059 N. Armonia Way ($1,460,000):</strong>{' '}
                      3,549 sq ft 4-bed / 3-bath West Cliff Homes build on 0.27 acres with a 3-car
                      house garage plus a matching gable-end detached white RV shop (35’0” clear
                      interior depth) behind a wide horizontal wood gate.
                    </figcaption>
                  </figure>

                  <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm flex flex-col">
                    <Image
                      src="/images/hayden-rv-fit-test/11033-armonia-way-hayden-gated-rv-access.webp"
                      alt="11033 N. Armonia Way in Hayden, Idaho with the Sprinter 170 EXT backed through the double cedar side-yard RV gate onto the paved approach pad in front of the matching charcoal detached shop"
                      width={2880}
                      height={1820}
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1">
                      <strong className="text-[#1C1A17]">11033 N. Armonia Way ($1,440,000):</strong>{' '}
                      3,397 sq ft 3-bed + office modern build showing how the paved side-yard RV drive
                      and double cedar gates conceal a Sprinter or boat behind the fence line even
                      before pulling into the matching charcoal shop.
                    </figcaption>
                  </figure>
                </div>

                {/* Sculpted 4K Photo Gallery Pair 2: 26'5" Interior Fit + High-Lift Track Clearance */}
                <div className="grid md:grid-cols-2 gap-5 my-8">
                  <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm flex flex-col">
                    <Image
                      src="/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp"
                      alt="Shirin Abplanalp in front of the 24-foot-2-inch Sprinter 170 EXT parked inside the 26-foot-5-inch-deep detached charcoal RV shop at 11033 N. Armonia Way in Hayden"
                      width={2880}
                      height={1994}
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1">
                      <strong className="text-[#1C1A17]">
                        Inside 11033’s 26’5”-Deep Single-Rig Shop:
                      </strong>{' '}
                      Compare the side-wall margin here against 11059’s 21’0”-wide shop: despite the
                      MLS “20×30” label, 11033 pairs an ~10-ft-wide × 12’0”-tall door with ~2 ft on
                      either side (safely ~14+ ft wide inside) — still clearing Sprinter mirrors and
                      cab doors cleanly.
                    </figcaption>
                  </figure>

                  <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm flex flex-col">
                    <Image
                      src="/images/hayden-rv-fit-test/high-lift-rv-door-tracks-sprinter-ac-clearance.webp"
                      alt="Interior view of 11059 N. Armonia Way's 14-foot-3-inch shop ceiling showing high-lift overhead door tracks hugging the ceiling above the Sprinter 3500's rooftop air conditioner and side ladder"
                      width={2880}
                      height={1920}
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1">
                      <strong className="text-[#1C1A17]">
                        High-Lift Tracks + 14’3” Ceiling:
                      </strong>{' '}
                      Notice there is zero low-hanging center trolley rail — the 12’0” insulated door
                      rides up high-lift tracks tight to the 14’3” ceiling, leaving generous headroom
                      above our rooftop A/C shroud and side ladder.
                    </figcaption>
                  </figure>
                </div>

                {/* Sculpted 4K Photo Gallery Pair 3: 50-Amp Shore Power & Mini-Split HVAC */}
                <div className="grid md:grid-cols-2 gap-5 my-8">
                  <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm flex flex-col">
                    <Image
                      src="/images/hayden-rv-fit-test/50-amp-nema-14-50-rv-outlet-hayden-shop.webp"
                      alt="Close-up of the 50-amp 125/250V NEMA 14-50R RV shore-power outlet installed on the finished drywall inside the Hayden detached RV shop"
                      width={2432}
                      height={1706}
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1">
                      <strong className="text-[#1C1A17]">
                        50-Amp NEMA 14-50R Shore Power:
                      </strong>{' '}
                      Pre-wired 125/250V RV receptacle keeps lithium house batteries topped off, runs
                      coach A/C while packing in July, or doubles as a Level 2 EV charger.
                    </figcaption>
                  </figure>

                  <figure className="border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm flex flex-col">
                    <Image
                      src="/images/hayden-rv-fit-test/minisplit-heated-cooled-rv-shop-hayden.webp"
                      alt="Samsung WindFree Digital Inverter ductless mini-split heating and air conditioning unit mounted high on the finished shop wall in Wyoming Estates, Hayden"
                      width={2880}
                      height={1836}
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed border-t border-[#E8DDD0] flex-1">
                      <strong className="text-[#1C1A17]">
                        Four-Season Climate Control:
                      </strong>{' '}
                      Samsung WindFree Digital Inverter heat pump keeps camper water lines and lithium
                      batteries above freezing through North Idaho winters without open-flame fumes.
                    </figcaption>
                  </figure>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. Why Searching “RV Garage Coeur d’Alene” Hits an HOA Wall — and Where to Look 5
                Minutes North
              </h2>

              <p className="mb-6">
                Inside Coeur d’Alene city limits, land scarcity between Lake Coeur d’Alene, I-90, and
                Canfield Mountain pushed almost all 1995–2026 subdivision development onto
                6,000-to-9,500-square-foot city-sewer parcels. In master-planned neighborhoods such as{' '}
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
                When we audited{' '}
                <a
                  href={IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  live Coeur d’Alene MLS inventory
                </a>{' '}
                filtering for active single-family
                homes on <strong>0.25+ acres</strong>, all of Coeur d’Alene returned just{' '}
                <strong>28 listings</strong> (starting at $499,000) — clustered almost entirely on older
                mid-century county islands, Nettleton Gulch / Canfield foothill slopes, and East Coeur
                d’Alene / Fernan benches. On sloped foothill lots, watch driveway apron breakover angles
                closely: a steep uphill transition from street to slab will drag a fifth-wheel tail or
                wake-trailer prop guard even if the garage door itself is 14 feet tall.
              </p>

              {/* Table 2: CdA vs Dalton Gardens vs Hayden Matrix */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Coeur d’Alene vs. Dalton Gardens vs. Hayden: Shop &amp; RV-Bay Reality (Checked
                    Dec 1, 2026)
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

              <HandPickedListCard
                variant="rv-shop"
                sourcePath="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                defaultArea="Hayden, Dalton Gardens & CdA"
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Dalton Gardens: 1-to-2.5-Acre No-HOA Shop Country Right Across Hanley Avenue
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
                out-of-state buyers sometimes assume “anything goes.” In reality,{' '}
                <a
                  href="https://daltongardens.govoffice.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Dalton Gardens is its own incorporated municipality
                </a>
                , and planning a new shop — or verifying an existing one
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
                  Dalton Gardens homes run on individual septic systems over the{' '}
                  <a
                    href="https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C4842A] hover:underline"
                  >
                    Spokane Valley–Rathdrum Prairie Aquifer
                  </a>{' '}
                  rather than
                  Coeur d’Alene municipal sewer. Request the{' '}
                  <a
                    href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C4842A] hover:underline"
                  >
                    Panhandle Health District septic permit record
                  </a>{' '}
                  (and see our{' '}
                  <Link
                    href="/articles/buying-property-prairie-wells-septic-roads"
                    className="text-[#C4842A] hover:underline"
                  >
                    Prairie wells &amp; septic guide
                  </Link>
                  ) on day one so you know exactly where both the active drainfield and protected 100%
                  replacement area sit — and if you also want a detached guest house or living
                  quarters inside your shop, read our{' '}
                  <Link
                    href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                    className="text-[#C4842A] hover:underline font-semibold"
                  >
                    North Idaho ADU, Guest House &amp; Shop-Apartment Guide
                  </Link>{' '}
                  on why aquifer septic requires 10 acres for a second dwelling vs. municipal sewer
                  ADUs in town.
                </p>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. More Hayden Shop Paths: Trail Creek Estates, Northern Acreage &amp; Hayden Lake
                Wakeboat Math
              </h2>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/community-atlas/hayden-idaho.webp"
                    alt="Private boat dock and forested shoreline on Hayden Lake, minutes from Wyoming Estates, Trail Creek Estates, and Dalton Gardens shop-friendly neighborhoods"
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-[#66605A] border-t border-[#E8DDD0]">
                  Five minutes east of Wyoming Estates and Avondale sits Hayden Lake — where Honeysuckle
                  Beach, Sportsman’s Park, and Tobler Marina fuel strong year-round demand for 32-to-38-foot
                  wakeboat bays.
                </figcaption>
              </figure>

              <p className="mb-6">
                Beyond finished 0.27-acre luxury shop builds like <strong>Wyoming Estates</strong>,{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Hayden
                </Link>{' '}
                showed <strong>26 active single-family listings on 0.25+ acres</strong> starting at{' '}
                <strong>$430,000</strong> and stretching into custom shop estates along{' '}
                <strong>W Wyoming Avenue</strong>, <strong>W Prairie / Hayden Avenue</strong>,{' '}
                <strong>Lancaster Road</strong>, and <strong>N Rimrock Road</strong>.
              </p>

              <p className="mb-6">
                For buyers looking to custom-build on a wider half-acre lot in Hayden, semi-custom
                builder <strong>Timbered Ridge Homes</strong> develops{' '}
                <a
                  href="https://timberedridge.com/communities/trail-creek-estates/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Trail Creek Estates
                </a>{' '}
                off Ramsey Road and W Dakota Avenue (1455 W Dakota
                Ave, Hayden) on roughly <strong>half-acre lots</strong> with custom options for{' '}
                <strong>attached or detached shops and Accessory Dwelling Units (ADUs)</strong>,
                alongside its <strong>Ridge Series</strong> (2,221–3,401 sq ft, standard{' '}
                <strong>R-19 wall and ceiling insulated 3-car garages</strong>),{' '}
                <strong>Custom Series (2,500+ sq ft)</strong>, and{' '}
                <strong>5-acre Lone Mountain Estates</strong> / Bring-Your-Own-Land packages. Always
                have your independent{' '}
                <Link href="/buyers" className="text-[#8B5416] hover:underline font-medium">
                  North Idaho buyer’s agent
                </Link>{' '}
                register you prior to your first builder inquiry so your contract and inspection
                representation is protected. (Conversely, if you want a turnkey sub-$600,000 new
                build near Honeysuckle Beach and <em>don’t</em> need RV or boat storage, see our{' '}
                <Link
                  href="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  independent Honeysuckle Glade Hayden buyer’s guide
                </Link>{' '}
                covering Timbered Ridge’s $579,000 0.10-acre cottage infill.)
              </p>

              {/* Table 3: Wakeboat + Fifth-Wheel Dual Clearance Matrix */}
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
                <div className="mt-4 pt-4 border-t border-[#E8DDD0] flex flex-wrap items-center justify-between gap-3">
                  <p className="font-dm-sans text-xs text-[#5C5650]">
                    Also see our field survey on{' '}
                    <Link
                      href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                      className="font-semibold text-[#8B5416] underline underline-offset-2"
                    >
                      Side-Yard Pinch Points, Roof Eaves &amp; 20-Ft Courtyard Turning Traps →
                    </Link>{' '}
                    or filter all verified benchmarks:
                  </p>
                  <Link
                    href="/rv-garage-directory"
                    className="inline-flex items-center font-dm-sans text-xs font-semibold uppercase tracking-wider text-[#1C1A17] bg-[#C4842A] hover:bg-[#D39337] px-4 py-2 rounded-sm transition-colors"
                  >
                    Open Verified RV Garage Directory →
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
                        rel="noopener noreferrer"
                        className="text-sm text-[#8B5416] hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm mb-10">
                Published November 30, 2026; updated December 1, 2026 with on-site laser/tape-measure
                interior measurements and Sprinter 170 EXT fit-test photography at 11059 &amp; 11033 N.
                Armonia Way in Hayden, Idaho (listings courtesy of Jennifer Mandel, Berkshire Hathaway
                HomeServices Jacklin Real Estate). Listing status, prices, zoning lot-coverage caps,
                irrigation district easements, and HOA CC&amp;Rs change without notice and must be
                independently verified per parcel prior to closing. General real estate education only —
                not municipal zoning, engineering, or legal advice.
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
                  Want Me to Tape-Measure a Hayden or Dalton Gardens Shop for Your Rig?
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
                  Whether you want a private showing of Wyoming Estates (11059 or 11033 N. Armonia
                  Way) or want me to pull a custom MLS remarks feed and walk a Dalton Gardens or
                  Hayden shop on video with a tape measure before you book a flight, send me your exact
                  rig dimensions and budget.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Send Shirin Your Rig &amp; Shop Specs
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
                    Hayden Field-Test &amp; Corridor Specs
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: '11059 N. Armonia (“22×36”)',
                        val: '21’0” W × 35’0” D × 14’3” H · Fits hitch rack ($1.46M)',
                      },
                      {
                        label: '11033 N. Armonia (“20×30”)',
                        val: '~14+ ft W (est.) × 26’5” D × 14’3” H · ~10’ door ($1.44M)',
                      },
                      {
                        label: 'Overhead Doors & Power',
                        val: '12’0” high-lift doors + 50A NEMA 14-50R + mini-split',
                      },
                      {
                        label: 'Dalton Gardens Lot Cap',
                        val: '40% max total coverage (includes paved drives)',
                      },
                      {
                        label: 'Trail Creek Estates (Hayden)',
                        val: '0.50-acre Timbered Ridge shop & ADU lots',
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
                      href={KVCORE_11059_ARMONIA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center bg-[#C4842A] hover:bg-[#A96F1F] text-[#1C1A17] font-dm-sans font-semibold text-xs uppercase tracking-wider py-2.5 px-4 transition-colors"
                    >
                      11059 N. Armonia (35’ Shop) ↗
                    </a>
                    <a
                      href={KVCORE_11033_ARMONIA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      11033 N. Armonia (26’5” Shop) ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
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
                      <Link
                        href="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Barndominiums &amp; Shop-Homes (“Shouses”)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Zero-result portal fix, snow loads, septic &amp; 50%+ loans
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
