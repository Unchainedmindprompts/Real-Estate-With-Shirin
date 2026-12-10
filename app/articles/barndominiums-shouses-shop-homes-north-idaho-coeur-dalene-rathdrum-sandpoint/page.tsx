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
import {
  BROKERAGE_NAME,
  EMAIL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import {
  IDX_BARNDO_LAND_BONNER_1_TO_20_AC,
  IDX_BARNDO_LAND_KOOTENAI_1_TO_20_AC,
  IDX_ONE_ACRE_SFH_BONNER,
  IDX_ONE_ACRE_SFH_KOOTENAI,
  IDX_WORKSHOP_HOMES_BONNER,
  IDX_WORKSHOP_HOMES_KOOTENAI,
} from '@/lib/idx-search'
import { getVideoBySlug } from '@/lib/videos'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/dickens-barndo-fit-test/25817-dickens-barndominium-og-1200x630.jpg'
const dickensListingUrl =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-2610504-25817-n-dickens-rd-athol-ID-83801'
const dickensBarndoVideo = getVideoBySlug(
  '25817-dickens-rd-north-idaho-barndominium-rv-shop-tour',
)!

const sources = [
  {
    label:
      'On-Site Physical 24 ft 2 in Sprinter 170 EXT Fit Test & Video Walkthrough — 25817 N. Dickens Rd, Bunco Ranch, Northern Kootenai County, ID (MLS #26-10504, Active $998,000 · 2,422 sq ft living + 2,300+ sq ft pull-through heated RV shop on 5.08 acres; listing courtesy of Brad Jordan & Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate; verified December 5, 2026)',
    url: dickensListingUrl,
  },
  {
    label:
      'Idaho Code § 39-4116 — Local Government Adoption & Enforcement of Building Codes: agricultural building exemption explicitly excludes any structure used for human habitation, requiring Group R-3 residential dwelling permits for barndominiums and shop-homes (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
  },
  {
    label:
      'University of Idaho — Ground Snow Loads for Idaho (2015 / current engineering reference): regional ground and roof snow-load tables spanning ~43 psf in Coeur d’Alene to 87 psf in Rathdrum and 70–150+ psf across Bonner County elevations (checked December 2026)',
    url: 'https://www.lib.uidaho.edu/digital/idahosnow/GroundSnowLoadsforIdaho2015.pdf',
  },
  {
    label:
      'Kootenai County Community Development — Building Division Permits, 24-Inch Frost Depth & Parcel-Specific Snow-Load Engineering Standards (stamped structural engineering required above 70 psf; checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Kootenai County Code (Title 8 Land Use & Building Regulations) — Residential Dwelling, Setback & Accessory Structure Standards in Unincorporated Kootenai County (checked December 2026)',
    url: 'https://codelibrary.amlegal.com/codes/kootenaicountyid/latest/overview',
  },
  {
    label:
      'Bonner County Planning Department — Building Location Permit (BLP) FAQ & Submittal Requirements (setback, floodplain, approach & fire-district review on structures over 400 sq ft in unincorporated Bonner County; checked December 2026)',
    url: 'https://www.bonnercountyid.gov/frequently-asked-questions-1',
  },
  {
    label:
      'Bonner County Revised Code (Title 12 Land Use Regulations) — Rural & Agricultural/Forestry Residential Setback, Lot-Size & Floodplain Standards (checked December 2026)',
    url: 'https://codelibrary.amlegal.com/codes/bonnercountyid/latest/overview',
  },
  {
    label:
      'State of Idaho Division of Occupational and Professional Licenses (DOPL) — Statewide Electrical, Plumbing & HVAC Permitting and Inspection Authority for Residential Shop-Homes (checked December 2026)',
    url: 'https://dopl.idaho.gov/',
  },
  {
    label:
      'Panhandle Health District — Septic Permits & Records (bedroom-rated subsurface sewage disposal permits, 100% replacement reserve drainfields, and 5-acre / 10-acre Spokane Valley–Rathdrum Prairie Aquifer density rules; checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Idaho Department of Environmental Quality (DEQ) — Spokane Valley–Rathdrum Prairie Sole-Source Aquifer Groundwater Protection Boundary (checked December 2026)',
    url: 'https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/',
  },
  {
    label:
      'Steel Structures America (Post Falls, Idaho — Corporate HQ at 3635 E. Covington Ave & Design Center at 7728 Corn Maze Way): engineered Northwest post-frame residential shop-homes and custom RV/workshop structures (checked December 2026)',
    url: 'https://www.steelstructuresamerica.com/',
  },
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX live filter audit (checked December 3, 2026): Architectural Style=Barndominium and Shouse return 0 results in Kootenai & Bonner Counties, while Other Structures=Workshop returns 113 Kootenai SFH ($399K+) & 57 Bonner SFH ($468K+) alongside 444 active 1–20 acre land parcels',
    url: 'https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=0&maxacres=0&yearbuilt=0&maxyearbuilt=0&walkscore=0&sortby=listings.price+ASC&rtype=grid&keywords=Other%20Structures%3DWorkshop&display=Kootenai&pak=county%3Ag40_c2mp0qu7',
  },
]

export const metadata: Metadata = {
  title:
    'Barndominiums & Shop-Homes (“Shouses”) in North Idaho: Snow Loads, Septic & Lending (2026 Guide)',
  description:
    'Why Zillow and public MLS filters return 0 results for North Idaho barndominiums and shouses, Idaho Code § 39-4116 ag-barn permit traps, Kootenai vs. Bonner snow loads (43–150+ psf), 50%+ living ratio loans, and 444 active 1–20 acre parcels.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Barndominiums & Shop-Homes (“Shouses”) in North Idaho: Why Portals Return Zero Results, Snow Loads, Septic & Lending Rules',
    description:
      'Complete North Idaho barndominium & shouse buyer’s guide: broken MLS style filters, Idaho Code § 39-4116 residential permits, Kootenai vs. Bonner snow-load engineering, 50%+ living lending rules, and SRES® radiant-slab living.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-03T20:45:00-08:00',
    modifiedTime: '2026-12-05T11:55:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const portalAuditRows = [
  {
    queryTested: 'Plain Keyword: “Barndominium” or “Shouse”',
    kootenaiResult: '728 SFH (100% unfiltered — keyword silently ignored!)',
    bonnerResult: 'All active Bonner SFH dumped unfiltered',
    whyItHappens:
      'Public kvCORE free-text keyword search ignores non-tokenized words and returns every active listing in the county.',
  },
  {
    queryTested: 'Dropdown: Architectural Style = Barndominium or Shouse',
    kootenaiResult: '0 results',
    bonnerResult: '0 results',
    whyItHappens:
      'Only Spokane WA MLS (84- prefix: 8 WA barndos, 21 WA shouses) populates those style tags; Coeur d’Alene MLS (263- Idaho) agents classify shouses under Ranch, Contemporary, or Custom.',
  },
  {
    queryTested: 'Working Token: Other Structures = Workshop (SFH)',
    kootenaiResult: '113 active SFH ($399,000+)',
    bonnerResult: '57 active SFH ($468,000+)',
    whyItHappens:
      'Catches single-family homes on acreage with tagged workshops, post-frame bays, and shop-home footprints.',
  },
  {
    queryTested: 'Working Filter: Single-Family Homes on 1.0+ Acre',
    kootenaiResult: '187 active SFH ($310,000+)',
    bonnerResult: '177 active SFH ($215,000+)',
    whyItHappens:
      'Surfaces rural resales where “barndominium,” “shouse,” or “40×60 shop w/ living quarters” appears only in agent remarks.',
  },
  {
    queryTested: 'Working Filter: 1–20 Acre Residential Land (types[]=5)',
    kootenaiResult: '199 active parcels ($69K – $4.25M)',
    bonnerResult: '245 active parcels ($111K – $8.50M)',
    whyItHappens:
      '444 combined Kootenai & Bonner homesites to vet for CC&Rs, perc/aquifer rules, power distance, and post-frame buildability.',
  },
]

const countyEngineeringRows = [
  {
    checkpoint: 'Building Permit & Framing Inspections',
    unincorpKootenai:
      'Full IRC Group R-3 residential building permit, plan review, footing/framing/insulation/drywall inspections via Kootenai County Community Development.',
    incorpCities:
      'Full municipal IRC building permit + design/setback review; standard post-1995 HOA subdivisions typically ban metal lap siding & tall 14-ft shop doors.',
    unincorpBonner:
      'Bonner County issues a Building Location Permit (BLP) checking setbacks, floodplain, approach & fire district (over 400 sq ft) — NO county structural framing inspector!',
  },
  {
    checkpoint: 'Ground & Roof Snow-Load Engineering',
    unincorpKootenai:
      'Parcel-specific GIS snow zones (~40 to 70+ psf; ~87 psf around Rathdrum per U of I tables). Stamped Idaho PE/SE engineering mandatory above 70 psf; 24-in frost depth.',
    incorpCities:
      'Coeur d’Alene (~43 psf ground), Post Falls (~45–55 psf), Hayden (~50–65 psf), Sandpoint (~60–75+ psf in town); Dalton Gardens caps accessory ridges at 25 ft & 40% total lot coverage.',
    unincorpBonner:
      'Steep elevation swings from ~65 psf in valley bottoms to 100–150+ psf toward Schweitzer/Selkirk benches. Hire an independent structural engineer — southern internet kits buckle here!',
  },
  {
    checkpoint: 'Electrical, Plumbing & Mechanical (HVAC)',
    unincorpKootenai:
      'Permitted & inspected (county or State of Idaho DOPL depending on trade scope); verify 200A–400A service & hydronic slab manifold permits.',
    incorpCities:
      'City building + trade inspections; natural gas & municipal water/sewer simplify radiant boiler and shop-bath hookups.',
    unincorpBonner:
      'Mandatory State of Idaho DOPL electrical, plumbing & HVAC permits and state rough-in/final inspections even where Bonner County does not inspect framing.',
  },
  {
    checkpoint: 'Sewer / Septic & Aquifer Minimums',
    unincorpKootenai:
      'Panhandle Health District (PHD) bedroom-rated septic + 100% replacement area; 5.0-acre minimum per dwelling over the Rathdrum Prairie Aquifer (10.0 ac if adding a separate ALU).',
    incorpCities:
      'Public municipal sewer (except Dalton Gardens, which uses individual septic over the aquifer). Watch municipal ERU connection fees.',
    unincorpBonner:
      'PHD site evaluation, soil testhole & perc approval required prior to building; off-aquifer parcels (1–10+ ac) governed by soil depth, slope, and lake/stream setbacks.',
  },
]

const lendingComparisonRows = [
  {
    scenario: 'Balanced Luxury Barndominium / Shouse (e.g., 2,400 sq ft Living + 1,800 sq ft RV/Boat Shop)',
    livingShare: '57% Living / 43% Shop',
    loanFit:
      'STRONG CONVENTIONAL & CONSTRUCTION-TO-PERM FIT: Meets typical 50%+ residential living-area threshold; eligible for 30-year fixed takeout once permitted as Group R-3 on permanent foundation.',
  },
  {
    scenario: 'Shop-Dominant “Shouse” (e.g., 900 sq ft Apartment Inside a 3,600 sq ft Post-Frame Shop)',
    livingShare: '20% Living / 80% Shop',
    loanFit:
      'HIGH SECONDARY-MARKET REJECTION RISK: National Fannie/Freddie overlays often classify as an “over-improvement / storage building with quarters,” forcing local portfolio bank, 25–35% down, or cash.',
  },
  {
    scenario: 'Two-Structure Strategy (2,200 sq ft Stick-Built Rancher + Detached 40×60 Post-Frame Shop)',
    livingShare: '100% Dedicated Primary Residence + Separate Outbuilding',
    loanFit:
      'CLEANEST APPRAISAL & RESALE PATH: Appraiser comps the main home cleanly against standard acreage sales and gives a strong line-item contributory adjustment for the permitted detached shop.',
  },
  {
    scenario: 'Unpermitted “Ag Exemption” Pole Barn Converted to Living Space After Final',
    livingShare: 'Unpermitted Habitation (Idaho Code § 39-4116 Violation)',
    loanFit:
      'UNFINANCEABLE CONVENTIONALLY: Lacks Certificate of Occupancy / residential permit & bedroom-matched PHD septic approval; triggers lender walk-away and homeowner’s insurance denial.',
  },
]

const faqs = [
  {
    q: 'Why do Zillow, Redfin, and North Idaho MLS portals show zero barndominiums for sale in Coeur d’Alene, Rathdrum, or Sandpoint?',
    a: 'On our December 3, 2026 live audit of the BHHS Jacklin kvCORE IDX feed, selecting “Architectural Style = Barndominium” or “Architectural Style = Shouse” returned 0 active listings in Kootenai County and 0 in Bonner County — and typing “Barndominium” into the plain keyword box was ignored, dumping all 728 Kootenai single-family listings unfiltered. That happens because only neighboring Spokane WA MLS (84- prefix) routinely uses those two style checkboxes, while Coeur d’Alene MLS (263- Idaho) agents list post-frame homes and shouses under standard Ranch, Contemporary, or Custom single-family styles and write “barndominium,” “shouse,” or “post-frame shop home” inside agent remarks. Using structured “Other Structures = Workshop” filters (113 Kootenai and 57 Bonner homes) plus a custom backend MLS remarks search uncovers the real inventory.',
  },
  {
    q: 'Are barndominiums and shop-homes (“shouses”) legal to build in Kootenai County and Bonner County, Idaho?',
    a: 'Yes — on unrestricted rural and acreage parcels outside subdivisions with restrictive HOA covenants, residential post-frame and steel-sided shop-homes are legal in both Kootenai County and Bonner County when permitted as residential dwellings. Under Idaho Code § 39-4116, Idaho’s agricultural building-code exemption explicitly excludes any structure used for human habitation. In unincorporated Kootenai County, a barndominium requires a full International Residential Code (IRC Group R-3) building permit, 24-inch frost-depth foundation design, fire separation between shop and living bays, and parcel-specific snow-load engineering. In unincorporated Bonner County, you must secure a Bonner County Building Location Permit (BLP), Panhandle Health District septic approval, and State of Idaho DOPL electrical, plumbing, and HVAC permits.',
  },
  {
    q: 'Can you convert an agricultural pole barn into a barndominium in North Idaho without a residential building permit?',
    a: 'No — and unpermitted “ag-barn conversions” are the single biggest escrow killer in the North Idaho shop-home market. Under Idaho Code § 39-4116, an agricultural exempt permit applies strictly to non-habitable farm and implement storage. Converting part of an ag-exempt pole building into living quarters without a Group R-3 residential building permit, 5/8-inch Type X fire-rated drywall separation from fuel-vapor vehicle bays, egress windows, energy-code insulation, State DOPL trade finals, and a Panhandle Health District bedroom-rated septic permit creates an unpermitted dwelling that conventional lenders will not finance and insurers can refuse to cover.',
  },
  {
    q: 'What snow load do North Idaho barndominiums require, and why do online southern barndo kits fail?',
    a: 'Most $29,000-to-$59,000 “barndominium shell kits” advertised online from Texas, Oklahoma, or Tennessee are engineered for 10-to-20 psf snow loads and high wind — not Inland Northwest wet snowpack. Per University of Idaho ground snow-load tables and county GIS maps, ground snow loads start near ~43 psf in Coeur d’Alene, jump to ~87 psf across Rathdrum, and climb from 70 psf to 150+ psf across Bonner County benches and Sandpoint foothills. Kootenai County mandates stamped structural engineering by an Idaho-licensed engineer above 70 psf. Even in unincorporated Bonner County (where the county issues a Building Location Permit rather than performing framing inspections), engineering trusses, columns, and foundations to your parcel’s exact snow load — and hiring an independent structural inspector — protects both roof integrity and future resale.',
  },
  {
    q: 'How do you finance a barndominium or shouse in North Idaho, and what is the 50% living-area rule?',
    a: 'Conventional mortgage underwriters and rural construction-to-permanent lenders want the property to appraise as a primary single-family residence with an oversized garage/workshop — not a commercial warehouse with a studio apartment tucked in the corner. As a practical rule of thumb, keeping finished, heated residential living space at 50% or more of total under-roof square footage (for example, 2,200 sq ft of living quarters paired with a 2,000 sq ft RV/boat bay) on a permanent perimeter/slab foundation gives you the widest conventional 30-year fixed and 80% LTV construction-loan options. When buyers want a massive 3,600–4,800 sq ft shop paired with a modest 1,400 sq ft home, building a separate stick-frame primary residence plus a detached post-frame shop often appraises cleaner and unlocks better mortgage rates.',
  },
  {
    q: 'Why are single-level radiant-slab barndominiums becoming so popular with 55+ downsizers in North Idaho?',
    a: 'As a certified Seniors Real Estate Specialist® (SRES®), I see more active 55+ couples choosing luxury single-level shouses every year for three practical winter reasons: (1) slab-on-grade construction eliminates exterior porch steps and interior basement stairs completely; (2) hydronic radiant tubing poured inside the insulated concrete slab keeps tile and luxury-vinyl floors evenly warm underfoot all winter with zero blowing dust; and (3) an integrated, heated 12-to-14-foot RV and wakeboat bay lets you walk straight from your kitchen mudroom into your Sprinter camper van or boat plugged into 50-amp shore power — never scraping ice or climbing a ladder in January.',
  },
]

const dickensVideoSchema = {
  '@type': 'VideoObject',
  '@id': `${articleUrl}#video-25817-dickens-barndominium`,
  name: dickensBarndoVideo.title,
  description: dickensBarndoVideo.description,
  thumbnailUrl: `https://www.realestatewithshirin.com${dickensBarndoVideo.thumbnail}`,
  uploadDate: dickensBarndoVideo.publishedAt,
  duration: dickensBarndoVideo.duration,
  contentUrl: dickensBarndoVideo.contentUrl,
  embedUrl: dickensBarndoVideo.embedUrl,
  ...(dickensBarndoVideo.sameAs ? { sameAs: dickensBarndoVideo.sameAs } : {}),
  url: `${articleUrl}#dickens-barndominium-fit-test`,
  transcript: dickensBarndoVideo.transcript,
  isPartOf: { '@id': `${articleUrl}#article` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Barndominiums & Shop-Homes (“Shouses”) in North Idaho: Why Portals Return Zero Results, Snow Loads, Septic & Lending Rules (2026 Guide)',
  description:
    'Authoritative North Idaho buyer’s guide to residential barndominiums and post-frame shop-homes (“shouses”) across Coeur d’Alene, Rathdrum, Post Falls, Hayden, and Sandpoint — featuring an on-site 24-ft Sprinter fit test inside a 2,300+ sq ft heated RV shop on 5.08 acres, broken MLS filters, Idaho Code § 39-4116 permits, snow loads, and 50%+ living ratio lending.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
    caption:
      'On-site camera-original exterior photograph of 25817 N. Dickens Rd in Bunco Ranch (Northern Kootenai County, ID · MLS #26-10504 · $998,000) with Shirin Abplanalp’s 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked beside the 2,422 sq ft custom barndominium and 2,300+ sq ft heated 14×14 RV shop on 5.08 wooded acres (listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate).',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-03T20:45:00-08:00',
  dateModified: '2026-12-05T11:55:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  video: [{ '@id': `${articleUrl}#video-25817-dickens-barndominium` }],
  keywords: [
    'barndominiums for sale North Idaho',
    'shouse for sale Coeur dAlene Rathdrum Sandpoint',
    'shop with living quarters Kootenai County Idaho',
    'building a barndominium in Bonner County Idaho',
    'North Idaho barndominium snow load requirements',
    'Steel Structures America Post Falls barndominium',
    'barndominium financing Idaho 50 percent rule',
  ],
  articleSection: 'Buyer Resources',
  wordCount: 3550,
  about: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  spatialCoverage: [placeStub('kootenai'), placeStub('bonner')],
  mentions: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 39-4116 — Building Code Adoption & Agricultural Structure Habitation Exclusion',
      legislationIdentifier: 'Idaho Code § 39-4116',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Bonner County Planning Department',
      url: 'https://www.bonnercountyid.gov/frequently-asked-questions-1',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Division of Occupational and Professional Licenses (DOPL)',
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
      '@type': 'EducationalOrganization',
      name: 'University of Idaho',
      url: 'https://www.lib.uidaho.edu/digital/idahosnow/GroundSnowLoadsforIdaho2015.pdf',
      sameAs: 'https://en.wikipedia.org/wiki/University_of_Idaho',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Steel Structures America',
      url: 'https://www.steelstructuresamerica.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'West Cliff Homes',
    },
    {
      '@type': 'Place',
      name: 'Spokane Valley–Rathdrum Prairie Aquifer',
      sameAs: 'https://en.wikipedia.org/wiki/Spokane_Valley%E2%80%93Rathdrum_Prairie_Aquifer',
    },
    {
      '@type': 'Organization',
      name: 'Seniors Real Estate Specialist® (SRES®)',
      url: 'https://sres.realtor/',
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
      name: 'Barndominiums & Shop-Homes (“Shouses”) in North Idaho',
      item: articleUrl,
    },
  ],
}

export default function NorthIdahoBarndominiumsShousesGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([articleSchema, dickensVideoSchema, faqSchema, breadcrumbSchema]),
          ),
        }}
      />

      {/* Full-Width Camera-Original Barndominium Hero + Title Band */}
      <section
        className="w-full bg-[#1C1A17] pt-[84px]"
        aria-labelledby="north-idaho-barndominium-hero-title"
      >
        <div className="relative w-full aspect-[16/9] max-h-[680px] overflow-hidden bg-[#1C1A17]">
          <Image
            src="/images/dickens-barndo-fit-test/25817-dickens-barndominium-exterior-sprinter-hero.webp"
            alt="25817 N. Dickens Rd custom North Idaho barndominium on 5.08 wooded acres in Bunco Ranch (Northern Kootenai County, ID) with wrap-around timber porch, 14x14 and 10x14 RV shop doors, and a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT on site"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="bg-[#1C1A17] border-t border-white/10">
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
                  href="/areas/kootenai-county"
                  className="hover:text-[#E2B872] transition-colors"
                >
                  Kootenai County
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/areas/bonner-county"
                  className="hover:text-[#E2B872] transition-colors"
                >
                  Bonner County
                </Link>
                <span aria-hidden="true">·</span>
                <span style={{ color: '#FAF7F1' }}>Barndominiums &amp; Shouses</span>
              </nav>
              <span
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans"
                style={{ color: '#E2B872' }}
              >
                Verified Dec 5, 2026 · Kootenai &amp; Bonner Authority Guide
              </span>
            </div>

            <h1
              id="north-idaho-barndominium-hero-title"
              className="font-cormorant text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] font-medium mb-3"
              style={{ color: '#FAF7F1' }}
            >
              Barndominiums &amp;{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.08em' }}>
                Shop-Homes (“Shouses”)
              </em>{' '}
              in North Idaho: Why Portals Return Zero Results, Snow Loads, Septic &amp; Lending
              Rules
            </h1>

            <p
              className="text-xs md:text-sm font-dm-sans leading-relaxed"
              style={{ color: 'rgba(250, 247, 241, 0.82)' }}
            >
              <strong style={{ color: '#FAF7F1' }}>On-site fit test above:</strong>{' '}
              25817 N. Dickens Rd in Bunco Ranch (Northern Kootenai County, ID · MLS #26-10504 ·
              Active at $998,000) pairing 2,422 sq ft of custom residential living with an
              integrated 2,300+ sq ft heated pull-through RV shop (14’×14’ &amp; 10’×14’ doors) on
              5.08 wooded acres, filmed on site with our 24’2” Sprinter 170 EXT. Listing courtesy of
              Brad Jordan &amp; Kaitlyn Jordan, BHHS Jacklin Real Estate.{' '}
              <a
                href="#dickens-barndominium-fit-test"
                className="underline text-[#E2B872] hover:text-white"
              >
                Jump to video &amp; shop photos ↓
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Lead & Author Band */}
      <section className="bg-[#F5EFE6] py-10 border-b border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-dm-sans text-lg text-[#3E3934] max-w-4xl mb-6 leading-relaxed">
            Every week, relocating buyers from Washington, California, Arizona, and Texas ask the
            same question: <em>“Why can’t we find any barndominiums or shouses for sale in North Idaho on Zillow?”</em>{' '}
            The properties exist — Post Falls is literally the corporate home of one of the Pacific
            Northwest’s largest engineered post-frame builders — yet public MLS architectural filters
            return <strong>zero Idaho matches</strong>. Even more important, buying an unpermitted
            “pole-barn conversion” or ordering a low-snow southern barndo kit can derail financing,
            insurance, and structural safety before your first winter.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, Certified SRES and REALTOR at BHHS Jacklin Real Estate"
                className="w-11 h-11 rounded-full object-cover"
                width={44}
                height={44}
                sizes="44px"
              />
              <div>
                <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
                <p className="font-dm-sans text-xs text-[#66605A]">
                  Licensed REALTOR® &amp; Certified SRES® · BHHS Jacklin Real Estate ·{' '}
                  {LICENSE_SHORT_LABEL} · Published Dec 3, 2026
                </p>
              </div>
            </div>
            <a
              href="#portal-zero-result-audit"
              className="text-xs font-dm-sans font-semibold uppercase tracking-widest text-[#8B5416] hover:underline"
            >
              Jump to Working MLS Links &amp; County Snow-Load Matrix ↓
            </a>
          </div>
        </div>
      </section>

      {/* 4-Metric Authority Snapshot Bar */}
      <section className="bg-[#1C1A17] py-8 border-b border-[#2C2A27]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0 vs. 170+</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Portal “Barndominium” Tag vs. Tagged Workshop SFH
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                113 Kootenai + 57 Bonner SFH · Dec 3, 2026
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">43 – 150+ psf</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                North Idaho Snow-Load Spread
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                U of I / County Engineering Tables
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">50%+ Living</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Typical Residential Loan Rule
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Living-to-Shop Floor-Plan Ratio
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">444 Parcels</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Active 1–20 Ac Land Supply
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                199 Kootenai + 245 Bonner Parcels
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              {/* Section 1: Live Portal Audit */}
              <div id="portal-zero-result-audit" className="scroll-mt-28">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                  Live MLS Filter Audit · Checked December 3, 2026
                </p>
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mb-5 font-semibold leading-tight">
                  1. Why Zillow &amp; Public IDX Return Zero Results for North Idaho Barndominiums
                  &amp; Shouses
                </h2>

                <p className="mb-6">
                  On <strong>December 3, 2026</strong>, we audited every public search filter on our
                  BHHS Jacklin kvCORE IDX feed across{' '}
                  <Link
                    href="/areas/kootenai-county"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Kootenai County
                  </Link>{' '}
                  (
                  <Link
                    href="/areas/post-falls-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Post Falls
                  </Link>
                  ,{' '}
                  <Link
                    href="/areas/rathdrum-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Rathdrum
                  </Link>
                  ,{' '}
                  <Link
                    href="/areas/hayden-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Hayden
                  </Link>
                  , and{' '}
                  <Link
                    href="/areas/coeur-dalene-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Coeur d’Alene
                  </Link>
                  ) and{' '}
                  <Link
                    href="/areas/bonner-county"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Bonner County
                  </Link>{' '}
                  (
                  <Link
                    href="/areas/sandpoint-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Sandpoint
                  </Link>{' '}
                  and surrounding wooded acreage). What we uncovered explains why out-of-state buyers
                  think North Idaho has zero shop-homes on the market:
                </p>

                <ul className="space-y-3 mb-6 pl-5 list-disc">
                  <li>
                    <strong className="text-[#1C1A17]">
                      Plain keyword boxes silently fail:
                    </strong>{' '}
                    Typing <code>Barndominium</code> or <code>Shouse</code> into a public IDX
                    keyword bar is ignored by the tokenizer — dumping all{' '}
                    <strong>728 active Kootenai County single-family homes</strong> onto your screen
                    completely unfiltered.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">
                      The “Barndominium” &amp; “Shouse” dropdowns are Washington-only tags:
                    </strong>{' '}
                    Because regional brokerages syndicate both the Spokane MLS (<code>84-</code>{' '}
                    prefix, where WA agents tagged 8 barndominiums and 21 shouses) and the{' '}
                    <strong>Coeur d’Alene MLS</strong> (<code>263-</code> Idaho prefix), the
                    dropdown shows <code>Architectural Style = Barndominium</code> and{' '}
                    <code>Architectural Style = Shouse</code>. Yet selecting either one in Kootenai
                    County or Bonner County returns <strong>0 results</strong> — because Idaho
                    listing agents classify post-frame homes and shouses under standard{' '}
                    <em>Single Family</em> styles (<em>Ranch, Contemporary, Custom, 2 Story</em>)
                    and describe the steel/post-frame shell and integrated RV bay strictly inside
                    written agent remarks!
                  </li>
                </ul>

                {/* Portal Audit Table */}
                <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                  <div className="bg-[#1C1A17] px-5 py-4">
                    <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                      Live North Idaho IDX Filter Audit: Broken Style Tags vs. Working Feeds (Dec 3,
                      2026)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                          <th className="py-3 px-4 font-semibold w-[26%]">Filter Tested</th>
                          <th className="py-3 px-4 font-semibold w-[20%]">Kootenai County</th>
                          <th className="py-3 px-4 font-semibold w-[20%]">Bonner County</th>
                          <th className="py-3 px-4 font-semibold w-[34%]">Why It Happens</th>
                        </tr>
                      </thead>
                      <tbody>
                        {portalAuditRows.map((row, idx) => (
                          <tr
                            key={row.queryTested}
                            className={
                              idx % 2 === 0
                                ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                                : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                            }
                          >
                            <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">
                              {row.queryTested}
                            </td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.kootenaiResult}</td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.bonnerResult}</td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.whyItHappens}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 6 Verified Working IDX Search Buttons */}
                <div className="my-8 p-6 bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                    6 Verified Working Live MLS Feeds (Bypass Broken Style Checkboxes)
                  </p>
                  <p className="font-dm-sans text-sm text-[#5C5650] mb-4 leading-relaxed">
                    Use these six verified kvCORE URLs to browse active North Idaho workshop homes,
                    1+ acre single-family resales, and 1–20 acre buildable barndominium homesites
                    right now:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <a
                      href={IDX_WORKSHOP_HOMES_KOOTENAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Kootenai Tagged Workshop Homes (113 Active · $399K+) ↗
                    </a>
                    <a
                      href={IDX_WORKSHOP_HOMES_BONNER}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Bonner Tagged Workshop Homes (57 Active · $468K+) ↗
                    </a>
                    <a
                      href={IDX_ONE_ACRE_SFH_KOOTENAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Kootenai 1+ Acre Single-Family Homes (187 Active · $310K+) ↗
                    </a>
                    <a
                      href={IDX_ONE_ACRE_SFH_BONNER}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Bonner 1+ Acre Single-Family Homes (177 Active · $215K+) ↗
                    </a>
                    <a
                      href={IDX_BARNDO_LAND_KOOTENAI_1_TO_20_AC}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Kootenai 1–20 Acre Buildable Land (199 Parcels · $69K+) ↗
                    </a>
                    <a
                      href={IDX_BARNDO_LAND_BONNER_1_TO_20_AC}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Bonner 1–20 Acre Buildable Land (245 Parcels · $111K+) ↗
                    </a>
                  </div>
                </div>

                {/* Inline Hand-Picked Barndominium Match List Card */}
                <HandPickedListCard
                  variant="barndominium"
                  sourcePath="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint"
                />
              </div>

              {/* On-Site Barndominium Fit-Test Case Study (#dickens-barndominium-fit-test) */}
              <div
                id="dickens-barndominium-fit-test"
                className="scroll-mt-28 my-12 rounded-sm border border-[#D8CBB8] bg-[#F5EFE6] overflow-hidden"
              >
                <div className="bg-[#1C1A17] px-6 py-5 border-b border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C4842A]">
                      On-Site Barndominium Fit-Test Case Study · Checked December 5, 2026
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#14231B] text-[#E2B872] font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]">
                      Active · $998,000 · MLS #26-10504
                    </span>
                  </div>
                  <h2 className="font-cormorant text-2xl sm:text-3xl text-[#FAF7F1] font-semibold leading-snug">
                    25817 N. Dickens Rd · Bunco Ranch (Northern Kootenai County · 5.08 Wooded Acres)
                  </h2>
                  <p className="font-dm-sans text-xs sm:text-sm text-[#D6CEC2] mt-1">
                    2,422 sq ft custom residential living (3 bed / 3 bath + upper flex loft · 50%+
                    living ratio) + 2,300+ sq ft drywall-finished pull-through heated RV shop
                  </p>
                </div>

                <div className="p-6 space-y-6">
                  {/* Click-to-Play VideoPlayer */}
                  <div>
                    <VideoPlayer
                      embedUrl={dickensBarndoVideo.embedUrl}
                      thumbnail={dickensBarndoVideo.thumbnail}
                      title={dickensBarndoVideo.title}
                    />
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-dm-sans text-[#4A443E]">
                      <span className="font-semibold text-[#1C1A17]">
                        31s · 1080p On-Site Sprinter Fit-Test Tour
                      </span>
                      <div className="flex flex-wrap items-center gap-4 font-semibold text-[#8B5416]">
                        <a
                          href={dickensBarndoVideo.contentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Watch on YouTube ↗
                        </a>
                        <Link
                          href={`/videos#${dickensBarndoVideo.slug}`}
                          className="hover:underline"
                        >
                          Full Transcript →
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* 4-Photo Nikon Z8 Camera-Original Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <figure className="bg-white border border-[#E5DCCB] rounded-sm overflow-hidden">
                      <div className="relative aspect-[3/2] bg-[#1C1A17]">
                        <Image
                          src="/images/dickens-barndo-fit-test/25817-dickens-sprinter-inside-2300sqft-heated-shop.webp"
                          alt="24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT parked diagonally inside the 2,300+ sq ft drywall-finished heated pull-through shop at 25817 N. Dickens Rd"
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-3 font-dm-sans text-xs text-[#4A443E] leading-snug">
                        <strong className="text-[#1C1A17]">Diagonal Indoor Park:</strong> 24’2”
                        Sprinter 170 EXT (w/ rooftop A/C, solar &amp; rear hitch rack) inside the
                        2,300+ sq ft drywall-finished pull-through bay.
                      </figcaption>
                    </figure>

                    <figure className="bg-white border border-[#E5DCCB] rounded-sm overflow-hidden">
                      <div className="relative aspect-[3/2] bg-[#1C1A17]">
                        <Image
                          src="/images/dickens-barndo-fit-test/25817-dickens-shirin-14ft-rv-door-sprinter-fit-test.webp"
                          alt="Shirin Abplanalp standing at the 14 ft by 14 ft insulated overhead RV door at 25817 N. Dickens Rd with the Sprinter 170 EXT parked inside"
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-3 font-dm-sans text-xs text-[#4A443E] leading-snug">
                        <strong className="text-[#1C1A17]">14’×14’ + 10’×14’ + Rear 8’×8’:</strong>{' '}
                        Three insulated steel roll-up doors w/ high-lift ceiling tracks for Class A,
                        fifth-wheel, or boat pull-through.
                      </figcaption>
                    </figure>

                    <figure className="bg-white border border-[#E5DCCB] rounded-sm overflow-hidden">
                      <div className="relative aspect-[3/2] bg-[#1C1A17]">
                        <Image
                          src="/images/dickens-barndo-fit-test/25817-dickens-modine-gas-unit-shop-heater.webp"
                          alt="Ceiling-hung Modine Hot Dawg gas unit heater inside the finished RV shop bay at 25817 N. Dickens Rd"
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-3 font-dm-sans text-xs text-[#4A443E] leading-snug">
                        <strong className="text-[#1C1A17]">50A Power &amp; Gas Heat:</strong>{' '}
                        Verified ceiling-hung Modine Hot Dawg gas unit heater, 50-amp RV power
                        service &amp; LED bay lighting.
                      </figcaption>
                    </figure>

                    <figure className="bg-white border border-[#E5DCCB] rounded-sm overflow-hidden">
                      <div className="relative aspect-[3/2] bg-[#1C1A17]">
                        <Image
                          src="/images/dickens-barndo-fit-test/25817-dickens-vaulted-living-loft-iron-railing.webp"
                          alt="Two-story vaulted residential living room, wood stove, and upper flex loft with custom iron railing inside 25817 N. Dickens Rd"
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-3 font-dm-sans text-xs text-[#4A443E] leading-snug">
                        <strong className="text-[#1C1A17]">50%+ Residential Living Ratio:</strong>{' '}
                        2,422 sq ft custom home (vaulted great room w/ wood stove, quartz kitchen,
                        central A/C &amp; iron-railing loft).
                      </figcaption>
                    </figure>
                  </div>

                  {/* Transparent Fit-Test & Spec Summary */}
                  <div className="bg-white border border-[#E5DCCB] rounded-sm p-4 sm:p-5 space-y-2.5 text-sm text-[#3E3934] leading-relaxed">
                    <p>
                      <strong className="text-[#1C1A17]">Why this listing is the textbook example:</strong>{' '}
                      Even though it is a true custom residential barndominium on{' '}
                      <strong>5.08 wooded acres</strong> with a paved driveway and wrap-around
                      covered timber porch, checking <code>Architectural Style = Barndominium</code>{' '}
                      on public portals misses it completely. Better yet, its{' '}
                      <strong>2,422 sq ft of custom finished living space</strong> paired with a{' '}
                      <strong>2,300+ sq ft shop (MLS spec · physical Sprinter fit-test)</strong>{' '}
                      clears the 50%+ residential living-to-shop threshold conventional lenders look
                      for.
                    </p>
                    <p className="text-xs text-[#5C5650]">
                      <strong className="text-[#1C1A17]">Field-verification scope:</strong> Exact
                      wall-to-wall interior inches were not tape-measured on site; we physically
                      parked our 24’2” high-roof Sprinter 170 EXT diagonally indoors with massive
                      floor and overhead clearance to spare and verified the 14’×14’, 10’×14’, and
                      rear 8’×8’ insulated roll-up doors with high-lift tracks, 50-amp RV power,
                      ceiling-hung Modine Hot Dawg gas unit heater, and LED bay lighting (no interior
                      shop water spigot observed).
                    </p>
                  </div>

                  {/* Attribution + Action Buttons */}
                  <div className="pt-3 border-t border-[#E5DCCB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="font-dm-sans text-xs text-[#66605A] leading-relaxed">
                      Listing courtesy of Brad Jordan &amp; Kaitlyn Jordan, Berkshire Hathaway
                      HomeServices Jacklin Real Estate (MLS #26-10504).
                    </p>
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={dickensListingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center bg-[#1C1A17] hover:bg-[#2E2A25] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-sm transition-colors"
                      >
                        View Live MLS Listing ($998K) ↗
                      </a>
                      <Link
                        href="/rv-garage-directory#25817-dickens-rd-bunco-ranch"
                        className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                      >
                        Compare in RV Directory →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Trap #1 — Unpermitted Ag Pole Barn Conversion */}
              <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                2. Trap #1: The Unpermitted “Ag Pole-Barn Conversion” (Idaho Code § 39-4116 vs.
                Group R-3 Dwelling Permits)
              </h2>

              <p className="mb-6">
                Before you fall in love with a glossy steel-sided “shop with living quarters” on 5
                rural acres, check the building permit file on day one. Under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Idaho Code § 39-4116
                </a>
                , Idaho exempts genuine agricultural storage structures from standard International
                Building Code requirements — <strong>but the statute explicitly excludes any building used for human habitation</strong>.
              </p>

              <p className="mb-6">
                Every year in North Idaho, we spot resale listings where a previous owner pulled a
                low-cost agricultural or cold-storage pole-building permit, waited until final
                sign-off, and then framed an unpermitted 1,200-square-foot apartment inside one end
                of the shop. When a buyer tries to close on that property with a conventional
                mortgage, four red flags surface simultaneously:
              </p>

              <div className="my-8 p-6 bg-[#1C1A17] rounded-sm space-y-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                  What Separates a Legal Group R-3 Barndominium From an Unpermitted Shop Apartment
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    1. Fire-Rated Vapor &amp; Drywall Separation:
                  </strong>{' '}
                  Because a true shouse shares a roof with motor vehicles, fuel tanks, welders, and
                  solvents, IRC Group R-3 residential code requires continuous{' '}
                  <strong>5/8-inch Type X fire-rated drywall</strong> on walls/ceilings separating
                  the shop bay from living/sleeping rooms, tight carbon-monoxide/fume sealing, and a
                  self-closing, tight-fitting solid-core or fire-rated passage door (never a hollow
                  interior door or open loft balcony overlooking an active vehicle bay).
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    2. Egress Windows, Vapor Barriers &amp; Energy Code Insulation:
                  </strong>{' '}
                  Sleeping rooms must carry code-compliant exterior egress windows (opening directly
                  outdoors — never into an enclosed shop bay!), continuous perimeter slab edge
                  insulation, and condensation-controlled roof/wall insulation assemblies so moist
                  interior winter air doesn’t sweat and rust steel purlins from the inside out.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    3. Bedroom-Rated Septic &amp; Aquifer Density Rules:
                  </strong>{' '}
                  Every habitable bedroom and kitchen drain must match an approved{' '}
                  <a
                    href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E2B872] hover:underline"
                  >
                    Panhandle Health District septic permit
                  </a>{' '}
                  with an unencumbered 100% replacement drainfield area. Over the{' '}
                  <a
                    href="https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E2B872] hover:underline"
                  >
                    Spokane Valley–Rathdrum Prairie Sole-Source Aquifer
                  </a>
                  , septic density requires <strong>5.0 acres for a single primary residence</strong>{' '}
                  — and <strong>10.0 acres minimum</strong> if you plan to keep a main house and
                  permit a separate second-dwelling shop apartment (see our{' '}
                  <Link
                    href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                    className="text-[#E2B872] hover:underline"
                  >
                    North Idaho ADU &amp; 10-Acre Aquifer Septic Guide
                  </Link>
                  ).
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    4. State DOPL Electrical, Plumbing &amp; HVAC Finals:
                  </strong>{' '}
                  Even on rural parcels, green-tagged finals from the{' '}
                  <a
                    href="https://dopl.idaho.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E2B872] hover:underline"
                  >
                    Idaho Division of Occupational and Professional Licenses (DOPL)
                  </a>{' '}
                  are essential for homeowner’s insurance binding and lender underwriting.
                </p>
              </div>

              {/* Section 3: Kootenai vs Bonner Engineering & Permit Matrix */}
              <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                3. Kootenai County vs. Bonner County Barndominium Permits &amp; Snow-Load Matrix
                (43 psf to 150+ psf)
              </h2>

              <p className="mb-6">
                Crossing the county line north of Rathdrum and Spirit Lake from{' '}
                <Link
                  href="/areas/kootenai-county"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Kootenai County
                </Link>{' '}
                into{' '}
                <Link
                  href="/areas/bonner-county"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Bonner County
                </Link>{' '}
                completely changes how residential shop-homes are permitted — and dramatically
                raises roof snow loads. Compare{' '}
                <a
                  href="https://www.kcgov.us/196/Community-Development"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Kootenai County Community Development
                </a>{' '}
                against{' '}
                <a
                  href="https://www.bonnercountyid.gov/frequently-asked-questions-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Bonner County’s Building Location Permit (BLP)
                </a>{' '}
                framework and the{' '}
                <a
                  href="https://www.lib.uidaho.edu/digital/idahosnow/GroundSnowLoadsforIdaho2015.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  University of Idaho Ground Snow Load study
                </a>{' '}
                side by side:
              </p>

              {/* County Engineering Matrix Table */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    North Idaho Shouse &amp; Post-Frame Regulatory Matrix: Kootenai vs. Cities vs.
                    Bonner
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[720px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold w-[22%]">Engineering / Code Check</th>
                        <th className="py-3 px-4 font-semibold w-[26%]">
                          Unincorporated Kootenai County
                        </th>
                        <th className="py-3 px-4 font-semibold w-[26%]">
                          Incorporated Cities (PF, Hayden, CdA, Rathdrum, Dalton)
                        </th>
                        <th className="py-3 px-4 font-semibold w-[26%]">
                          Unincorporated Bonner County (Rural Sandpoint / Sagle)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {countyEngineeringRows.map((row, idx) => (
                        <tr
                          key={row.checkpoint}
                          className={
                            idx % 2 === 0
                              ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                              : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                          }
                        >
                          <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">
                            {row.checkpoint}
                          </td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.unincorpKootenai}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.incorpCities}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.unincorpBonner}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mb-6">
                <strong>Why southern internet “barndo kits” fail in North Idaho:</strong> Many
                heavily marketed national steel-building kits are engineered for 15-to-20 psf sunbelt
                roofs. Once wet January snowpack settles at <strong>87 psf on the Rathdrum Prairie</strong>{' '}
                or <strong>100–150+ psf in Bonner County</strong>, under-engineered wide-span trusses
                deflect, bind 14-foot overhead RV doors, or fail outright. That is why North Idaho
                has deep homegrown post-frame engineering — led right in Post Falls by{' '}
                <a
                  href="https://www.steelstructuresamerica.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Steel Structures America
                </a>{' '}
                (headquartered at 3635 E. Covington Ave with its Post Falls design center at 7728
                Corn Maze Way), which engineers custom residential post-frame shells and Perma-Column
                / poured-wall foundation systems specifically for Inland Northwest snow zones.
              </p>

              <p className="mb-8">
                Meanwhile, if you want the <strong>in-town convenience of Hayden or Post Falls</strong>{' '}
                where subdivision CC&amp;Rs prohibit corrugated steel siding, consider a luxury
                stick-built residence paired with an architecturally matched detached heated RV shop
                — like West Cliff Homes’ 0.27-acre builds in Hayden’s <em>Wyoming Estates</em>,
                which you can watch in our{' '}
                <Link
                  href="/videos"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  1080p 60fps Hayden RV-Shop Video Walkthroughs
                </Link>{' '}
                and compare tape-measure-by-tape-measure in our{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Coeur d’Alene, Dalton Gardens &amp; Hayden RV-Shop Guide
                </Link>
                .
              </p>

              {/* Section 4: Financing & Appraising */}
              <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                4. Financing &amp; Appraising a Barndominium in North Idaho (The 50%+ Living-Space
                Rule &amp; 80% LTV Construction Loans)
              </h2>

              <p className="mb-6">
                Contrary to internet rumor, Fannie Mae and Freddie Mac do <em>not</em> have a
                blanket ban on barndominiums — provided the home sits on a permanent engineered
                foundation, carries residential Group R-3 permits, and is supported by comparable
                sales. Where buyers get tripped up is <strong>floor-plan proportion</strong> and{' '}
                <strong>lender overlays</strong>:
              </p>

              {/* Lending Matrix Table */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    How North Idaho Underwriters &amp; Appraisers Score Four Shop-Home Floor Plans
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[660px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold w-[34%]">Property Configuration</th>
                        <th className="py-3 px-4 font-semibold w-[20%]">Living / Shop Split</th>
                        <th className="py-3 px-4 font-semibold w-[46%]">
                          Underwriting &amp; Appraisal Reality
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {lendingComparisonRows.map((row, idx) => (
                        <tr
                          key={row.scenario}
                          className={
                            idx % 2 === 0
                              ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                              : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                          }
                        >
                          <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">
                            {row.scenario}
                          </td>
                          <td className="py-3.5 px-4 text-[#8B5416] font-semibold">
                            {row.livingShare}
                          </td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.loanFit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mb-8">
                If you are buying raw 1–20 acre land (review our{' '}
                <Link
                  href="/articles/buying-land-north-idaho-cost-per-acre-perc-power-access"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Buying Land in North Idaho: Perc, Power &amp; Access Guide
                </Link>{' '}
                before writing a land offer) to build a custom shouse, regional portfolio banks and
                agricultural/rural residential lenders typically structure{' '}
                <strong>one-time-close construction-to-permanent loans around 80% Loan-to-Value (20% down or land equity)</strong>,
                requiring a licensed general contractor (not an owner-builder), stamped snow-load
                plans, a written utility power proposal, and a Panhandle Health septic permit before
                breaking ground. Also compare whether building a detached shop next to a traditional
                rancher (covered in our{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Post Falls &amp; Rathdrum RV-Garage &amp; Shop Guide
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Highway 95 North / Sandpoint Shop-Home Guide
                </Link>
                ) delivers lower interest rates and stronger resale liquidity for your budget.
              </p>

              {/* Section 5: SRES Single-Level Radiant Slab Angle */}
              <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                5. Why Slab-on-Grade Radiant Barndominiums Are Quietly Huge With 55+ &amp; SRES®
                Buyers
              </h2>

              <p className="mb-6">
                Most articles frame barndominiums purely as rugged workshops, missing one of the
                smartest demographic shifts in North Idaho. Working with 55+ downsizers and retiring
                couples as a certified{' '}
                <strong>Seniors Real Estate Specialist® (SRES®)</strong> (see our{' '}
                <Link
                  href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  55+ &amp; Single-Level New Construction Guide
                </Link>
                ), I routinely tour buyers who realize a thoughtfully designed single-level shouse
                solves aging-in-place better than almost any traditional two-story mountain home:
              </p>

              <ul className="space-y-3 mb-10 pl-5 list-disc">
                <li>
                  <strong className="text-[#1C1A17]">
                    True Zero-Step Slab-on-Grade Living:
                  </strong>{' '}
                  No crawlspace porch stairs, no icy exterior deck steps, and no basement laundry
                  runs — clear-span post-frame or steel trusses let you place wide 36-inch doorways,
                  curbless walk-in showers, and open great rooms anywhere on one flat plane.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Hydronic Radiant-Heated Concrete Floors:
                  </strong>{' '}
                  PEX radiant hot-water loops embedded inside an insulated concrete slab keep floors
                  quiet, draft-free, and warm underfoot all January while eliminating forced-air
                  dust.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Indoor Winter Access to Your Sprinter or Wakeboat:
                  </strong>{' '}
                  Instead of trudging through two feet of snow to check coach batteries or scrape a
                  windshield, you step straight through the fire-rated mudroom door into a
                  climate-controlled 14-foot RV bay where your rig stays dry, warm, and plugged into{' '}
                  <code>50A NEMA 14-50R</code> shore power year-round.
                </li>
              </ul>

              {/* Bottom Dark CTA */}
              <div className="my-10 p-8 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                  Custom Backend MLS Remarks Sweep · Kootenai &amp; Bonner Counties
                </p>
                <h3 className="font-cormorant text-2xl md:text-3xl text-[#F5EFE6] font-semibold mb-3">
                  Get Every Permitted Shouse, Workshop Estate &amp; Barndo-Ready Parcel in One
                  Vetted Feed
                </h3>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed mb-6">
                  Tell me your ideal living-to-shop square footage, overhead door height (12-ft
                  Sprinter vs. 14-ft Class A / fifth-wheel), preferred snow-load / commute corridor,
                  and whether you want an existing permitted shouse or 1–20 unrestricted acres to
                  build. I will pull the hidden Coeur d’Alene MLS remarks matches and verify permits
                  and septic records before you travel.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Request Your Custom Barndo &amp; Land Search →
                  </Link>
                  <Link
                    href="/rv-garage-directory"
                    className="inline-block text-center border border-[#C4842A] text-[#E2B872] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Open Verified RV Garage Directory →
                  </Link>
                  <a
                    href={IDX_WORKSHOP_HOMES_KOOTENAI}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#C4842A] text-[#F5EFE6] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Browse Kootenai Workshop Homes (113) ↗
                  </a>
                  <a
                    href={PHONE_HREF}
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Call / Text {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              {/* Section 6: Visible FAQs (1:1 FAQPage DOM Parity) */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions: North Idaho Barndominiums &amp; Shop-Homes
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

              {/* Primary Sources & Citations */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Primary Sources, Statutory Citations &amp; Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-6">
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
              <p className="text-xs text-[#66605A] leading-relaxed mb-6">
                Published December 3, 2026 (updated December 5, 2026) by Shirin Abplanalp, licensed
                REALTOR® ({LICENSE_SHORT_LABEL}) &amp; Certified SRES® at {BROKERAGE_NAME}. Featured
                active listing 25817 N. Dickens Rd (MLS #26-10504) is listed courtesy of Brad Jordan
                &amp; Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate. Statutory,
                engineering, septic, and lending summaries (Idaho Code § 39-4116, University of
                Idaho ground snow-load tables, Kootenai County Community Development, Bonner County
                Building Location Permits, State of Idaho DOPL trade permits, and Panhandle Health
                District subsurface sewage rules) are provided for general buyer education only and
                do not constitute legal, structural engineering, code-compliance, or mortgage
                underwriting advice. Active MLS counts reflect BHHS Jacklin kvCORE IDX checks in
                December 2026 and change daily. Always verify parcel-specific zoning, recorded
                CC&amp;Rs, snow-load requirements, and permit finals directly with the governing
                agencies prior to removing contingencies.
              </p>
            </article>

            {/* Sticky Barndominium & Acreage Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    North Idaho Shouse Cheat Sheet
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Portal “Barndominium” Tag',
                        val: '0 ID results — must search Workshop + remarks',
                      },
                      {
                        label: 'Idaho Code § 39-4116 Rule',
                        val: 'Ag exemption excludes habitation — Group R-3 required',
                      },
                      {
                        label: 'Snow-Load Engineering',
                        val: '~43 psf CdA · 87 psf Rathdrum · 70–150+ psf Bonner',
                      },
                      {
                        label: 'Bonner County BLP Reality',
                        val: 'Location permit + State DOPL trades (hire PE/inspector)',
                      },
                      {
                        label: 'Aquifer Septic Floor',
                        val: '5.0 ac min over Rathdrum Aquifer (10.0 ac w/ 2nd ALU)',
                      },
                      {
                        label: 'Conventional Loan Target',
                        val: 'Keep heated living >= 50% of under-roof sq ft',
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
                      Request Vetted Shouse &amp; Land List →
                    </Link>
                    <a
                      href={IDX_WORKSHOP_HOMES_KOOTENAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Kootenai Workshop Homes (113) ↗
                    </a>
                    <a
                      href={IDX_WORKSHOP_HOMES_BONNER}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Bonner Workshop Homes (57) ↗
                    </a>
                    <a
                      href={IDX_BARNDO_LAND_KOOTENAI_1_TO_20_AC}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Kootenai 1–20 Ac Land (199) ↗
                    </a>
                    <a
                      href={IDX_BARNDO_LAND_BONNER_1_TO_20_AC}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Bonner 1–20 Ac Land (245) ↗
                    </a>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-3">
                    Acreage, Shop &amp; SRES® Advisor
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
                        Certified SRES® · REALTOR® · {LICENSE_SHORT_LABEL}
                      </p>
                    </div>
                  </div>
                  <p className="font-dm-sans text-xs text-[#5C5650] leading-relaxed mb-3">
                    Helping local and relocating buyers verify permits, snow-load specs, septic
                    records, and unrestricted 1–20 acre parcels across Kootenai and Bonner Counties.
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
                    Connected Shop, Land &amp; SRES® Guides
                  </p>
                  <div className="space-y-4">
                    <Link
                      href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                      className="block group"
                    >
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        Driveway Pinch Points, Eaves &amp; Turning Math
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Why acreage aprons beat half-hidden suburban side yards
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          CdA, Dalton Gardens &amp; Hayden RV-Shop Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          On-site Sprinter fit test, video tours &amp; 40% lot cap
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Post Falls &amp; Rathdrum Shops &amp; RV Garages
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          12–14 ft door math, Monogram RV bays &amp; prairie lots
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Highway 95 North &amp; Sandpoint Shop-Homes
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          1–10 acre timbered shops, snow loads &amp; Bonner BLPs
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          ADUs, Guest Houses &amp; Shop Apartments
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          SB 1354 city ADUs &amp; the 10-acre aquifer septic rule
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/buying-land-north-idaho-cost-per-acre-perc-power-access"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Buying Land in North Idaho (1–20+ Acres)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Cost per acre, perc tests, power proposals &amp; easements
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/videos" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          On-Site RV-Shop Video Tours (@ThisIsNorthIdaho)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Watch 35-ft vs. 26’5” heated Hayden shop walkthroughs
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
