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
  IDX_GUEST_HOUSE_TAGGED_KOOTENAI,
  IDX_MULTIGEN_CANDIDATES_KOOTENAI,
  IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/north-idaho-adu-guest-house.jpg'

const KVCORE_3270_WATERWOOD_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-2610133-3270-n-waterwood-ln-coeur-d-alene-ID-83814'
const KVCORE_3683_MULLAN_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-267581-3683-e-mullan-ave-post-falls-ID-83854'
const KVCORE_9660_HWY54_URL =
  'https://shirinabplanalp.jacklinrealestate.com/property/263-2610434-9660-e-highway-54-athol-ID-83801'

const sources = [
  {
    label:
      'Idaho Legislature — Senate Bill 1354 (2026 Session) status & bill text: statewide municipal Accessory Dwelling Unit baseline effective July 1, 2026 with February 1, 2027 local ordinance alignment deadline (checked December 2026)',
    url: 'https://legislature.idaho.gov/sessioninfo/2026/legislation/S1354/',
  },
  {
    label:
      'Idaho Code § 67-6541 — Accessory Dwelling Units: covered cities may not cap ADUs below 1,000 sq ft or 75% of the primary dwelling (whichever is greater), may not mandate owner-occupancy, and must grant ministerial/administrative approval without public hearings (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title67/T67CH65/SECT67-6541/',
  },
  {
    label:
      'Idaho Code § 55-3212 — Homeowner’s Association Act (Accessory Dwelling Units): pre-existing recorded HOA covenants remain enforceable, while post-acquisition ADU bans cannot be added without the owner’s written consent (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3212/',
  },
  {
    label:
      'Kootenai County Community Development — Kootenai County Code § 8.4.301 (Accessory Living Units / ALUs in unincorporated Kootenai County): allows up to 1,000 sq ft or 50% of the primary dwelling’s habitable area (whichever is greater), excluding garage/shop area behind an 8-ft+ overhead door, subject to Panhandle Health District septic approval (checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Panhandle Health District — Septic Permits & Records (Spokane Valley–Rathdrum Prairie Sole-Source Aquifer subsurface sewage density rules: 1 dwelling unit per 5 acres on septic over the aquifer; 10-acre minimum required for primary residence + detached/attached ALU on septic over the aquifer; checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Idaho Department of Environmental Quality (DEQ) — Spokane Valley–Rathdrum Prairie Sole-Source Aquifer Groundwater Protection Boundary & Rules (checked December 2026)',
    url: 'https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/',
  },
  {
    label:
      'City of Coeur d’Alene Planning Department (CMC § 17.07.905), City of Post Falls (PFMC Title 18.20), and City of Hayden (HCC § 11-2-5(A)) Municipal Accessory Dwelling Unit Standards (checked December 2026 alongside Idaho Code § 67-6541 preemption)',
    url: 'https://www.cdaid.org/planning',
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate (checked December 2, 2026): 27 active Kootenai County Single-Family homes tagged Guest House and 217 active 4+ bed / 3+ bath / 2,600+ sq ft multi-generational candidates',
    url: IDX_GUEST_HOUSE_TAGGED_KOOTENAI,
  },
]

export const metadata: Metadata = {
  title:
    'Homes with ADUs, Guest Houses & In-Law Suites in Coeur d’Alene, Post Falls & Hayden (2026–2027 Guide)',
  description:
    'Why Zillow misses 80% of North Idaho ADU & shop-apartment homes, Idaho’s 2026 SB 1354 city ADU law, Kootenai County’s 10-acre aquifer septic trap, 3 active MLS archetypes, and SRES® zero-step checks.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Homes with ADUs, Guest Houses & In-Law Suites in Coeur d’Alene, Post Falls & Hayden (2026–2027)',
    description:
      'Complete North Idaho multi-generational buyer’s guide: SB 1354 1,000+ sq ft city ADUs, Kootenai County’s 10-acre aquifer septic rule, shop apartments, and SRES® step-free casita checks.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-02T15:15:00-08:00',
    modifiedTime: '2026-12-02T15:15:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const jurisdictionRows = [
  {
    jurisdiction: 'Idaho Statewide Municipal Floor (SB 1354 · Idaho Code § 67-6541)',
    sewerOrSeptic: 'Applies to covered incorporated cities (eff. July 1, 2026 · local sync Feb 1, 2027)',
    sizeAndOwnerRule:
      'Cities CANNOT cap ADUs below 1,000 sq ft or 75% of primary home (whichever is larger); CANNOT mandate owner-occupancy; ministerial “by-right” approval',
    buyerWatchout:
      'Private recorded HOA CC&Rs (Idaho Code § 55-3212) STILL legally override state and city ADU rights!',
  },
  {
    jurisdiction: 'City of Coeur d’Alene (CMC § 17.07.905 + SB 1354)',
    sewerOrSeptic: 'Municipal Sewer & Water',
    sizeAndOwnerRule:
      'Historic 800 sq ft cap & long-term owner-occupancy rule preempted by SB 1354’s 1,000+ sq ft / 75% floor; administrative permit',
    buyerWatchout:
      'Best existing & buildable pockets: alley-loaded Midtown, Sanders Beach, Fort Grounds, Garden District & Mill River carriage-house lots.',
  },
  {
    jurisdiction: 'City of Post Falls (PFMC Title 18.20 + SB 1354)',
    sewerOrSeptic: 'Municipal Sewer & Water',
    sizeAndOwnerRule:
      '1 ADU per single-family lot w/ independent kitchen & bath; historic 50% / owner-occupancy caps superseded by SB 1354',
    buyerWatchout:
      'Detached ADUs sit behind front facade (except corner street-side), match primary siding/roof, and share main driveway unless alley-served.',
  },
  {
    jurisdiction: 'City of Hayden (HCC § 11-2-5(A) + SB 1354)',
    sewerOrSeptic: 'Municipal Sewer & Water (A, MR, R-1 & R-S zones)',
    sizeAndOwnerRule:
      '1,000 sq ft standard baseline (+ SB 1354 75% floor); utilities tied through principal home; single shared driveway approach',
    buyerWatchout:
      'Watch HCC § 11-2-5(A) duplex-classification rules on oversized internal splits vs. SB 1354 alignment before Feb 2027.',
  },
  {
    jurisdiction: 'City of Dalton Gardens (1 – 2.5 Acre Grid)',
    sewerOrSeptic: 'Individual Septic over Rathdrum Prairie Aquifer + DGID irrigation',
    sizeAndOwnerRule:
      'Strict single-family rural-residential zoning + 40% total impervious lot-coverage cap & 25-ft accessory ridge cap',
    buyerWatchout:
      'Despite zero HOA on classic 1–2 ac shop tracts, aquifer septic density makes permitting a detached 2nd-kitchen guest house extremely difficult.',
  },
  {
    jurisdiction: 'Unincorporated Kootenai County (KCC § 8.4.301 — ALUs)',
    sewerOrSeptic: 'Individual Septic + Well (PHD approval mandatory)',
    sizeAndOwnerRule:
      'Up to 1,000 sq ft OR 50% of primary habitable area (whichever is GREATER) — shop space behind an 8-ft+ garage door does NOT count!',
    buyerWatchout:
      'THE 10-ACRE AQUIFER TRAP: Over the Rathdrum Prairie Aquifer, PHD requires 5 ac per dwelling = 10 ACRES min for Home + ALU! Off-aquifer foothills (2–5+ ac) can qualify.',
  },
]

const activeArchetypeRows = [
  {
    field: 'Archetype & Active Address',
    cdaCarriage:
      'Archetype A · In-City Sewer Carriage House — 3270 N Waterwood Ln, Coeur d’Alene (MLS #2610133)',
    pfTwoHomes:
      'Archetype B · Two Detached Homes on 1 Sewer Lot — 3683 E Mullan Ave, Post Falls (MLS #267581)',
    atholShopApt:
      'Archetype C · Heated Acreage Shop + Guest Apartment — 9660 E Highway 54, Athol (MLS #2610434)',
  },
  {
    field: 'Active Price (Checked Dec 2, 2026)',
    cdaCarriage: '$1,649,000 (Active · Waterfront Mill River enclave)',
    pfTwoHomes: '$985,000 (Active · Post Falls R-1 zoning)',
    atholShopApt: '$1,500,000 (Active · Timbered northern Kootenai acreage)',
  },
  {
    field: 'Parcel Size & Sewer / Septic',
    cdaCarriage: '0.18 acre · Connected to Public Sewer & Water',
    pfTwoHomes: '0.35 acre (15,246 sq ft) · Connected to Public Sewer & Water',
    atholShopApt: '6.80 acres · Private Septic & Well',
  },
  {
    field: 'Primary Residence Specs',
    cdaCarriage: '3,644 sq ft · 4-bedroom luxury main residence + 3-car heated garage',
    pfTwoHomes:
      '3,036 sq ft radiant-heated primary residence (with its own upper suite + separate exterior stair entry)',
    atholShopApt: '2,838 sq ft 2021 single-family main home',
  },
  {
    field: 'ADU / Secondary Living Setup',
    cdaCarriage:
      'Detached 1,072 sq ft 1-bed / 1-bath carriage house with kitchenette and dedicated living/dining rooms',
    pfTwoHomes:
      'Full second detached residence on the same 0.35-acre city sewer parcel (rare multi-unit setup)',
    atholShopApt:
      '3,176 sq ft finished & heated shop + 784 sq ft furnished guest apartment with dedicated second laundry',
  },
  {
    field: 'SRES® Mobility & Family Fit',
    cdaCarriage:
      'Lock-and-leave Spokane River lifestyle; check carriage-house stair count if housing aging parents',
    pfTwoHomes:
      'Ground-floor separation across two detached structures on flat Post Falls city utilities under $1M',
    atholShopApt:
      'Solves both RV/boat indoor shop storage AND private guest quarters on one multi-generational estate',
  },
]

const faqs = [
  {
    q: 'Why can’t I filter for ADUs, casitas, or in-law suites on Zillow or public home-search sites?',
    a: 'Public home-search sites — even local brokerage search pages with 42 advanced checkboxes — do not have a dedicated ADU, Casita, or Mother-in-Law checkbox, and typing “ADU” into a basic search bar doesn’t actually filter the descriptions (returning all 726 active Kootenai County single-family listings unfiltered on our December 2, 2026 check). Even inside the Coeur d’Alene MLS, the optional tags are split and rarely checked: “Guest House” surfaces 27 active homes across Kootenai County, while “In-Law Floorplan” catches just 1 listing. Roughly four out of five true multi-generational homes hide inside written agent notes (“carriage house,” “shop with living quarters,” “second kitchen,” “separate entrance”), which is why I search those descriptions directly inside the Coeur d’Alene MLS for my clients.',
  },
  {
    q: 'How did Idaho Senate Bill 1354 (Idaho Code § 67-6541) change ADU rules in Coeur d’Alene, Post Falls, and Hayden?',
    a: 'Effective July 1, 2026 (with a February 1, 2027 deadline for covered cities to update local ordinances), Idaho Senate Bill 1354 enacted Idaho Code § 67-6541, setting a statewide pro-property-rights floor for municipal Accessory Dwelling Units. Covered cities such as Coeur d’Alene, Post Falls, and Hayden can no longer cap an ADU below 1,000 square feet or 75% of the primary residence’s floor area (whichever is larger), can no longer force the property owner to live on-site permanently (ending historic owner-occupancy mandates), and must approve qualifying ADUs administratively (“by right”) without discretionary public hearings. However, SB 1354 does NOT override private subdivision HOA CC&Rs!',
  },
  {
    q: 'Can I build a detached guest house or shop apartment on 2 or 5 acres in Rathdrum, Hayden, or Dalton Gardens?',
    a: 'Over the Spokane Valley–Rathdrum Prairie Sole-Source Aquifer, usually NO — and this is the #1 costly surprise for out-of-state acreage buyers. While Kootenai County Code § 8.4.301 allows an Accessory Living Unit (ALU) up to 1,000 sq ft or 50% of the primary home’s habitable area (excluding shop bays behind an 8-ft+ door), Panhandle Health District enforces a strict septic density rule of 1 dwelling unit per 5 acres over the aquifer. Because a full ALU with a kitchen and sewage hookup counts as a second dwelling unit, you generally need at least 10 ACRES (5 acres for the main home + 5 acres for the ALU) on septic over the aquifer. On 2-to-5-acre parcels, look outside the aquifer boundary in foothills pockets like Cougar Gulch, Hayden Lake hills, Wolf Lodge, or Bonner County where soil/perc conditions govern.',
  },
  {
    q: 'Do HOA CC&Rs still block ADUs and guest houses in North Idaho after SB 1354?',
    a: 'Yes. Idaho Code § 67-6541 restricts municipal governments, not private homeowner associations. Under Idaho’s Homeowner’s Association Act (Idaho Code § 55-3212), an HOA cannot retroactively add a brand-new ADU ban against an existing owner without that owner’s written consent, but pre-existing recorded CC&Rs that already prohibit detached guest houses, second kitchens, or non-family occupancy when you buy the lot remain 100% enforceable. Most post-1995 subdivisions in Coeur d’Alene, Post Falls, and Hayden ban detached living quarters unless specifically platted for carriage houses (such as select alleys in Mill River or Midtown).',
  },
  {
    q: 'What is the biggest layout mistake families make when buying a home for aging parents in North Idaho?',
    a: 'Buying an above-garage carriage loft with 14 to 16 stairs. As a certified Seniors Real Estate Specialist® (SRES®), I love above-garage apartments for adult children, visiting grandkids, or long-term rental income — but carrying groceries up 15 steps in January snow or recovering from a knee or hip replacement at Northwest Specialty Hospital quickly turns an upstairs loft into an obstacle. For parents in their 70s and 80s, prioritize a zero-step ground-floor detached casita, a ground-level wing beside a heated shop, or a main-floor internal suite with 36-inch doors, a curbless walk-in shower, and its own heating/cooling zone.',
  },
  {
    q: 'How do appraisers and lenders value a North Idaho home with a guest house or shop apartment?',
    a: 'Under Fannie Mae and conventional lending guidelines, finished square footage in a detached guest house or shop apartment cannot simply be added to the main house’s Gross Living Area (GLA). Instead, the appraiser values the primary home on main-house GLA and values a permitted ADU as a separate line-item adjustment supported by comparable sales with similar legal accessory units. Unpermitted “bonus-room kitchens” or unpermitted septic tie-ins often receive minimal or zero appraisal contributory value and can trigger lender underwriting conditions — another reason verifying building permits, sewer ERU taps, and Panhandle Health septic bedroom capacity during inspection is essential.',
  },
]

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Homes with ADUs, Guest Houses & In-Law Suites in Coeur d’Alene, Post Falls & Hayden: 2026–2027 Buyer’s Guide',
  description:
    'Authoritative North Idaho multi-generational buyer’s guide covering Zillow/MLS ADU filter blind spots, Idaho SB 1354 (Idaho Code § 67-6541), Kootenai County’s 10-acre aquifer septic rule, shop apartments, active MLS archetypes, and SRES® accessibility checks.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
    caption:
      'Editorial architectural watercolor illustration of a Northwest Craftsman single-level main residence connected via a flat flagstone garden walkway to a ground-floor detached guest casita in North Idaho.',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-02T15:15:00-08:00',
  dateModified: '2026-12-02T15:15:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'homes with ADU Coeur dAlene Idaho',
    'homes with guest house Post Falls Hayden ID',
    'in-law suite homes for sale North Idaho',
    'shop with apartment Kootenai County Idaho',
    'Idaho SB 1354 ADU law 2026',
    'Kootenai County ALU 10 acre septic rule',
    'multi-generational homes Coeur dAlene',
  ],
  articleSection: 'Multi-Generational & SRES® Buyer Guides',
  wordCount: 2950,
  about: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('kootenai'),
  ],
  spatialCoverage: placeStub('kootenai'),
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
      name: 'Idaho Senate Bill 1354 (2026) — Municipal Accessory Dwelling Unit Standards',
      legislationIdentifier: 'SB 1354',
      url: 'https://legislature.idaho.gov/sessioninfo/2026/legislation/S1354/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 67-6541 — Accessory Dwelling Units',
      legislationIdentifier: 'Idaho Code § 67-6541',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title67/T67CH65/SECT67-6541/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 55-3212 — Homeowner’s Association Act Accessory Dwelling Unit Covenants',
      legislationIdentifier: 'Idaho Code § 55-3212',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3212/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Coeur d’Alene Planning Department',
      url: 'https://www.cdaid.org/planning',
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
      name: 'Homes with ADUs, Guest Houses & In-Law Suites in North Idaho',
      item: articleUrl,
    },
  ],
}

export default function NorthIdahoAduGuestHouseInLawGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      {/* Editorial Header */}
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
            <Link href="/areas/kootenai-county" className="hover:text-[#8B5416] transition-colors">
              Kootenai County
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">ADUs, Guest Houses &amp; In-Law Suites</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Multi-Generational &amp; SRES® Authority Guide
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">14 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Verified December 2, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-[56px] text-[#1C1A17] leading-[1.08] mb-6 font-semibold">
            Homes with ADUs, Guest Houses &amp; In-Law Suites in Coeur d’Alene, Post Falls &amp;
            Hayden: 2026–2027 Zoning, Shop Apartments &amp; the 10-Acre Septic Trap
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-4xl mb-7 leading-relaxed">
            More relocating households than ever are pooling two generations of home equity into one
            North Idaho purchase — bringing aging parents into a ground-floor casita, setting up an
            independent apartment beside a heated RV shop, or adding a legal carriage house in town.
            Yet between <strong>broken MLS portal filters</strong>,{' '}
            <strong>Idaho’s new 2026 statewide ADU statute (Senate Bill 1354)</strong>, and{' '}
            <strong>Panhandle Health District’s 10-acre aquifer septic rule</strong>, what looks
            simple in a listing photo can make or break your $850,000-to-$1.8M+ contract.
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
                  Certified Seniors Real Estate Specialist® (SRES®) · REALTOR® · BHHS Jacklin Real
                  Estate · {LICENSE_SHORT_LABEL}
                </p>
              </div>
            </div>
            <a
              href="#jurisdiction-matrix"
              className="text-xs font-dm-sans font-semibold uppercase tracking-widest text-[#8B5416] hover:underline"
            >
              Jump to SB 1354 &amp; 10-Acre Septic Rules Matrix ↓
            </a>
          </div>
        </div>
      </section>

      {/* 4-Metric Authority Bar */}
      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">1,000+ Sq Ft</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                SB 1354 City ADU Floor
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Or 75% of main home · No owner-occ
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">10 Acres</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Aquifer Septic ALU Min
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                5 ac main + 5 ac ALU · Panhandle Health
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">27 vs. 217</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Tagged vs. Multi-Gen Feed
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Live Kootenai MLS check · Dec 2, 2026
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0 Steps</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                SRES® Casita Gold Standard
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Vs. 14–16 stairs on garage carriage lofts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Multi-Gen Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              {/* First-Party Architectural Watercolor Illustration */}
              <figure className="mb-10 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm">
                <Image
                  src="/images/field-guide/north-idaho-adu-guest-house-guide.webp"
                  alt="Editorial architectural watercolor illustration of a Northwest Craftsman single-level residence connected across a flat flagstone courtyard to a matching ground-floor detached guest casita under North Idaho ponderosa pines"
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#66605A] border-t border-[#E8DDD0] leading-relaxed">
                  <strong className="text-[#1C1A17]">First-Party Field-Guide Illustration:</strong>{' '}
                  The North Idaho multi-generational benchmark — a single-level primary home paired
                  across a flat garden walkway with an independent, ground-floor detached casita so
                  both households keep front-door privacy without winter stair hazards. (Editorial
                  architectural rendering.)
                </figcaption>
              </figure>

              <p className="mb-6">
                Every week, families relocating from California, Western Washington, Arizona, and
                Oregon call me with a clear two-generation brief: <em>“We want to sell two homes,
                combine $900,000 to $1.6M+ in equity, and buy one property in{' '}
                <Link
                  href="/areas/coeur-dalene-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Coeur d’Alene
                </Link>
                ,{' '}
                <Link
                  href="/areas/post-falls-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Post Falls
                </Link>
                , or{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Hayden
                </Link>{' '}
                with a real guest house, detached casita, shop apartment, or full in-law suite.”</em>
              </p>

              <p className="mb-10">
                Then they open Zillow, Redfin, or a public home-search site — and hit a brick
                wall. Either the search returns three homes across the entire county, or it dumps 700+
                ordinary split-levels with a wet bar in the basement into their inbox. Below is why
                public portals miss roughly 80% of North Idaho’s real ADU inventory, how{' '}
                <strong>Idaho’s July 2026 SB 1354 law</strong> rewrote city ADU rights, why{' '}
                <strong>buying 2 to 5 acres on the Prairie to “build a guest house later” fails
                septic review</strong>, and three live MLS archetypes you can tour right now.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                1. Why Zillow &amp; Public MLS Portals Miss 80% of North Idaho ADU &amp; In-Law Homes
              </h2>

              <p className="mb-6">
                On December 2, 2026, we tested every filter across public home-search sites connected to the Coeur d’Alene
                MLS across all{' '}
                <strong>726 active and coming-soon Single-Family listings in Kootenai County</strong>.
                Here is what happens behind the scenes when you try to search on your own:
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">
                    Zero public ADU or Guest-House checkboxes:
                  </strong>{' '}
                  Across all 42 advanced search checkboxes on public home-search sites, there is <strong>no</strong> box
                  for <em>ADU</em>, <em>Guest House</em>, <em>Casita</em>, <em>Carriage House</em>,
                  or <em>Mother-in-Law Suite</em>.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Typing “ADU” into a basic search bar fails silently:
                  </strong>{' '}
                  Typing <code>ADU</code> into a basic search bar doesn’t actually filter the descriptions —
                  returning all <strong>726 Kootenai County homes completely unfiltered</strong>.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Split, rarely checked MLS tags:
                  </strong>{' '}
                  Even when filtering by optional MLS property tags,{' '}
                  <em>Guest House</em> surfaces{' '}
                  <strong>27 active Kootenai County homes</strong>, while{' '}
                  <em>In-Law Floorplan</em> catches just{' '}
                  <strong>1 listing</strong>. Dozens of legitimate properties — walkout daylight
                  basements with full second kitchens, above-garage carriage suites, dual-primary
                  wings, and heated shops with living quarters — sit hidden inside written public
                  and private agent notes because the listing agent never checked that optional
                  box!
                </li>
              </ul>

              <div className="my-8 p-6 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-2">
                  Two Live Kootenai County Multi-Gen MLS Searches (Verified Dec 2, 2026)
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed mb-4">
                  While I search directly inside the Coeur d’Alene MLS for my clients to catch
                  every mention of <em>“casita,” “carriage house,” “second kitchen,” “living
                  quarters,” “ADU,”</em> and <em>“mother-in-law”</em> in written agent notes, you can browse both of our
                  verified live Kootenai County MLS searches right now:
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={IDX_GUEST_HOUSE_TAGGED_KOOTENAI}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#C4842A] hover:bg-[#A96F1F] text-[#1C1A17] font-dm-sans font-semibold text-xs uppercase tracking-wider py-2.5 px-4 transition-colors"
                  >
                    27 Tagged Guest-House Homes (Kootenai) ↗
                  </a>
                  <a
                    href={IDX_MULTIGEN_CANDIDATES_KOOTENAI}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs uppercase tracking-wider py-2.5 px-4 transition-colors"
                  >
                    217 Multi-Gen Candidates (4+ Bd / 3+ Ba / 2,600+ Sq Ft) ↗
                  </a>
                </div>
              </div>

              <HandPickedListCard
                variant="adu-multigen"
                sourcePath="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                defaultArea="Open Across North Idaho"
              />

              {/* Section 2: Jurisdiction Rules + SB 1354 + 10-Acre Aquifer Trap */}
              <div id="jurisdiction-matrix" className="scroll-mt-28">
                <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                  2. 2026–2027 North Idaho ADU &amp; Secondary Dwelling Rules by Jurisdiction
                  (Post-SB 1354 vs. the 10-Acre Aquifer Trap)
                </h2>

                <p className="mb-6">
                  In North Idaho, whether you can legally build, convert, or rent out a second living
                  unit depends on <strong>one boundary question first</strong>: are you on{' '}
                  <strong>incorporated municipal sewer</strong> (Coeur d’Alene, Post Falls, Hayden) or{' '}
                  <strong>individual septic over the Spokane Valley–Rathdrum Prairie Aquifer</strong>{' '}
                  (Dalton Gardens and unincorporated Kootenai County)?
                </p>

                <p className="mb-6">
                  <strong className="text-[#1C1A17]">
                    Inside Incorporated Cities — Idaho Senate Bill 1354 (Idaho Code § 67-6541):
                  </strong>{' '}
                  Effective <strong>July 1, 2026</strong> (with a{' '}
                  <strong>February 1, 2027</strong> statutory deadline for covered Idaho cities to
                  bring older municipal code language into compliance), the Idaho Legislature enacted{' '}
                  <a
                    href="https://legislature.idaho.gov/sessioninfo/2026/legislation/S1354/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Senate Bill 1354
                  </a>{' '}
                  (codified at{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title67/T67CH65/SECT67-6541/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Idaho Code § 67-6541
                  </a>
                  ). For single-family lots on
                  municipal water and sewer in covered cities, SB 1354 swept away three legacy city
                  roadblocks:
                </p>

                <ol className="list-decimal pl-6 space-y-2.5 mb-6">
                  <li>
                    <strong className="text-[#1C1A17]">Generous 1,000+ Sq Ft / 75% Size Floor:</strong>{' '}
                    Cities can no longer cap ADUs at cramped 600-to-800-square-foot limits — cities
                    must allow at least <strong>1,000 square feet or 75% of the primary dwelling’s
                    floor area, whichever is greater</strong>.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">End of Municipal Owner-Occupancy Mandates:</strong>{' '}
                    Cities can no longer force the homeowner to reside permanently in either the main
                    home or the ADU as a condition of keeping the ADU legal.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">Administrative “By-Right” Permitting:</strong>{' '}
                    Qualifying internal, attached, or detached ADUs must be processed ministerially
                    over the counter without neighbor veto hearings or arbitrary extra off-street
                    parking mandates where statutory standards are met.
                  </li>
                </ol>

                <p className="mb-6">
                  <strong className="text-[#8B5416]">
                    Crucial Private-Covenant Caveat:
                  </strong>{' '}
                  SB 1354 binds <em>city governments</em> — it does <strong>not</strong> wipe out
                  recorded subdivision{' '}
                  <Link
                    href="/articles/hoa-north-idaho-subdivisions-fees-rules-what-to-check"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    HOA CC&amp;Rs (Idaho Code § 55-3212)
                  </Link>
                  ! While{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3212/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Code § 55-3212
                  </a>{' '}
                  prevents an HOA board from inventing a <em>new</em> ADU ban
                  against you without your written consent after you own the home, pre-existing CC&amp;Rs
                  in 1990s–2026 subdivisions (Coeur d’Alene Place, Montrose, Crown Reserve, Hawk’s
                  Nest, etc.) that restrict lots to a single household unit still legally prohibit
                  detached guest houses. That is why non-HOA older neighborhoods (Midtown CdA, Sanders
                  Beach, Fort Grounds, older Post Falls R-1 blocks) and purpose-platted alley enclaves
                  (like Mill River) command such strong ADU premiums.
                </p>

                {/* Custom First-Party Inline SVG: In-City Sewer ADU vs. 10-Acre Aquifer Septic ALU */}
                <figure
                  className="my-8 p-5 sm:p-6 bg-[#1C1A17] border border-[#2C2A27] rounded-sm"
                  aria-label="Comparison of In-City Municipal Sewer ADU rules versus 10-Acre Rathdrum Prairie Aquifer Septic ALU rules"
                >
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    The #1 North Idaho ADU Divide: Municipal Sewer vs. Sole-Source Aquifer Septic
                  </p>
                  <svg
                    viewBox="0 0 680 235"
                    role="img"
                    aria-labelledby="adu-sewer-vs-septic-title"
                    className="w-full h-auto"
                  >
                    <title id="adu-sewer-vs-septic-title">
                      Architectural diagram contrasting an In-City Municipal Sewer ADU lot (0.15 to
                      0.35 acres, by-right 1,000+ sq ft or 75% under Idaho SB 1354) against an
                      Unincorporated Kootenai County Rathdrum Prairie Aquifer Septic parcel requiring
                      10.0 acres minimum (5 acres for the primary dwelling plus 5 acres for the
                      Accessory Living Unit under Panhandle Health District rules)
                    </title>

                    {/* Left Card: In-City Municipal Sewer */}
                    <rect
                      x="12"
                      y="12"
                      width="314"
                      height="210"
                      rx="3"
                      fill="#233128"
                      stroke="#E2B872"
                      strokeWidth="2"
                    />
                    <text
                      x="28"
                      y="38"
                      fill="#E2B872"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      IN-CITY MUNICIPAL SEWER (NO HOA)
                    </text>
                    <text
                      x="28"
                      y="56"
                      fill="#FAF7F1"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      0.15 – 0.35 Ac Lot · CdA / Post Falls / Hayden
                    </text>
                    {/* Main House + Detached Casita + Sewer Pipe */}
                    <rect x="34" y="76" width="112" height="68" fill="#FAF7F1" opacity="0.88" />
                    <text x="90" y="114" textAnchor="middle" fill="#1C1A17" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                      Main Home
                    </text>
                    <rect x="176" y="88" width="88" height="56" fill="#E2B872" opacity="0.92" />
                    <text x="220" y="114" textAnchor="middle" fill="#1C1A17" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                      ADU Casita
                    </text>
                    <text x="220" y="129" textAnchor="middle" fill="#1C1A17" fontSize="9" fontFamily="sans-serif">
                      1,000+ sf / 75%
                    </text>
                    <line x1="90" y1="144" x2="90" y2="164" stroke="#8FB399" strokeWidth="3" />
                    <line x1="220" y1="144" x2="220" y2="164" stroke="#8FB399" strokeWidth="3" />
                    <line x1="28" y1="164" x2="298" y2="164" stroke="#8FB399" strokeWidth="4" />
                    <text x="165" y="182" textAnchor="middle" fill="#8FB399" fontSize="10" fontWeight="600" fontFamily="sans-serif">
                      City Sewer Main · Ministerial SB 1354 Permit
                    </text>
                    <text x="165" y="204" textAnchor="middle" fill="#C4BDB4" fontSize="10" fontFamily="sans-serif">
                      Verify ERU connection fee + zero HOA ban
                    </text>

                    {/* Right Card: Aquifer Septic 10-Acre Trap */}
                    <rect
                      x="350"
                      y="12"
                      width="318"
                      height="210"
                      rx="3"
                      fill="#2A1F1D"
                      stroke="#C4842A"
                      strokeWidth="2"
                      strokeDasharray="6,3"
                    />
                    <text
                      x="366"
                      y="38"
                      fill="#C4842A"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      RATHDRUM PRAIRIE AQUIFER SEPTIC
                    </text>
                    <text
                      x="366"
                      y="56"
                      fill="#FAF7F1"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      10.0 ACRES MINIMUM Required for ALU!
                    </text>
                    {/* Split 5 Ac + 5 Ac */}
                    <rect x="366" y="74" width="136" height="74" fill="#3B2E2B" stroke="#C4BDB4" strokeWidth="1.5" />
                    <text x="434" y="98" textAnchor="middle" fill="#FAF7F1" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                      5.0 Acres Min
                    </text>
                    <text x="434" y="115" textAnchor="middle" fill="#C4BDB4" fontSize="10" fontFamily="sans-serif">
                      Primary Residence
                    </text>
                    <text x="434" y="132" textAnchor="middle" fill="#E2B872" fontSize="9" fontFamily="sans-serif">
                      Drainfield + 100% Reserve
                    </text>

                    <rect x="514" y="74" width="138" height="74" fill="#3B2E2B" stroke="#C4842A" strokeWidth="1.5" />
                    <text x="583" y="98" textAnchor="middle" fill="#FAF7F1" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                      + 5.0 Acres Min
                    </text>
                    <text x="583" y="115" textAnchor="middle" fill="#C4BDB4" fontSize="10" fontFamily="sans-serif">
                      Shop Apt / Guest ALU
                    </text>
                    <text x="583" y="132" textAnchor="middle" fill="#E2B872" fontSize="9" fontFamily="sans-serif">
                      PHD 1 Dwelling / 5 Ac Rule
                    </text>

                    <text x="509" y="174" textAnchor="middle" fill="#F5EFE6" fontSize="10" fontWeight="600" fontFamily="sans-serif">
                      2-to-5 Ac Prairie Septic Lots = 1 Dwelling Only!
                    </text>
                    <text x="509" y="194" textAnchor="middle" fill="#C4BDB4" fontSize="10" fontFamily="sans-serif">
                      Exception: Off-aquifer foothills (2–5+ ac w/ soil perc)
                    </text>
                  </svg>
                  <figcaption className="mt-3 text-xs text-[#9AA3AF] font-dm-sans leading-relaxed">
                    Under Kootenai County Code § 8.4.301 + Panhandle Health District aquifer rules, a
                    detached shop apartment or guest house on septic over the Rathdrum Prairie Aquifer
                    requires 10+ acres — whereas a 0.20-acre non-HOA city sewer lot can permit a
                    1,000+ sq ft ADU by right.
                  </figcaption>
                </figure>

                <h3 className="font-cormorant text-2xl text-[#1C1A17] mt-8 mb-3 font-semibold">
                  Understanding Kootenai County’s 10-Acre Aquifer Septic Trap (and the Foothill
                  Workaround)
                </h3>
                <p className="mb-6">
                  Every month I save at least one out-of-state buyer from making this six-figure
                  mistake: they spot a gorgeous 2.5-acre or 4.8-acre property on the Rathdrum Prairie
                  (or a 1.5-acre no-HOA tract in Dalton Gardens) and assume they can build a 950 sq ft
                  apartment for Mom and Dad inside a new 40×60 shop.
                </p>
                <p className="mb-6">
                  On zoning paper alone,{' '}
                  <a
                    href="https://www.kcgov.us/196/Community-Development"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Kootenai County Code § 8.4.301
                  </a>{' '}
                  is super
                  generous to shop-apartments: it allows one <strong>Accessory Living Unit (ALU)</strong>{' '}
                  up to <strong>1,000 square feet OR 50% of the habitable area of the primary
                  dwelling, whichever is GREATER</strong> — and explicitly excludes garage or shop area
                  behind an overhead door at least 8 feet wide! So a 3,200 sq ft main home could
                  zoning-qualify for a 1,600 sq ft apartment attached to a 2,400 sq ft RV shop.
                </p>
                <p className="mb-8">
                  <strong>Here is the catch:</strong> § 8.4.301 requires written septic approval from{' '}
                  <a
                    href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Panhandle Health District (PHD)
                  </a>
                  . Over the EPA-designated{' '}
                  <a
                    href="https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Spokane Valley–Rathdrum Prairie Sole-Source Aquifer
                  </a>{' '}
                  (covering the
                  flat prairie across rural Post Falls, Rathdrum, Hayden, Dalton Gardens, and southern
                  Athol — see our{' '}
                  <Link
                    href="/articles/buying-property-prairie-wells-septic-roads"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Prairie wells &amp; septic guide
                  </Link>
                  ), PHD enforces a hard density cap of{' '}
                  <strong>1 dwelling unit per 5.0 acres on septic</strong>. Because an ALU with cooking
                  and sewage facilities counts as a second dwelling unit,{' '}
                  <strong>
                    you need a minimum of 10.0 ACRES over the aquifer to permit a primary home plus a
                    guest house or shop apartment
                  </strong>
                  ! Want a legal shop apartment on 2 to 5 acres instead of 10? Pivot slightly{' '}
                  <strong>off the aquifer boundary</strong> into surrounding timbered foothills — such
                  as Cougar Gulch, Hayden Lake hills, Wolf Lodge, Twin Lakes benches, or rural{' '}
                  <Link
                    href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    northern Kootenai &amp; Bonner County shop tracts
                  </Link>{' '}
                  — where septic eligibility is governed by site-specific soil test holes and perc
                  setbacks rather than the 5-acre aquifer cap.
                </p>

                {/* Table 1: Jurisdiction Matrix */}
                <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden bg-white">
                  <div className="bg-[#1C1A17] px-5 py-4">
                    <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                      Table 1 · North Idaho ADU &amp; ALU Rules by City &amp; County (2026–2027)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                      <thead>
                        <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                          <th className="p-3.5 font-semibold w-[22%]">Jurisdiction &amp; Code</th>
                          <th className="p-3.5 font-semibold w-[20%]">Sewer / Septic Regime</th>
                          <th className="p-3.5 font-semibold w-[30%]">Size Cap &amp; Permit Rule</th>
                          <th className="p-3.5 font-semibold w-[28%]">Critical Buyer Check</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jurisdictionRows.map((row, idx) => (
                          <tr
                            key={row.jurisdiction}
                            className={
                              idx % 2 === 0
                                ? 'bg-white border-b border-[#E8DDD0] align-top'
                                : 'bg-[#F5EFE6] border-b border-[#E8DDD0] align-top'
                            }
                          >
                            <td className="p-3.5 font-semibold text-[#1C1A17]">
                              {row.jurisdiction}
                            </td>
                            <td className="p-3.5 text-[#5C5650]">{row.sewerOrSeptic}</td>
                            <td className="p-3.5 text-[#5C5650]">{row.sizeAndOwnerRule}</td>
                            <td className="p-3.5 font-medium text-[#8B5416]">
                              {row.buyerWatchout}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Section 3: 3 Active MLS Archetypes */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Three Real Active Kootenai County ADU &amp; Guest-House Archetypes ($985K–$1.65M)
              </h2>

              <p className="mb-6">
                Rather than speaking in hypotheticals, look at three live Coeur d’Alene MLS properties
                verified on December 2, 2026 — each illustrating one of the three real-world ways to
                buy legal multi-generational living in Kootenai County right now:
              </p>

              <div className="my-6 border border-[#E8DDD0] rounded-sm overflow-hidden bg-white">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Table 2 · Three Active Kootenai County ADU &amp; Guest-House Configurations (Dec
                    2, 2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm min-w-[700px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="p-3.5 font-semibold w-[20%]">Verification Point</th>
                        <th className="p-3.5 font-semibold w-[26%]">
                          Coeur d’Alene Sewer Carriage House
                        </th>
                        <th className="p-3.5 font-semibold w-[27%]">
                          Post Falls 2-Homes-on-1-Lot
                        </th>
                        <th className="p-3.5 font-semibold w-[27%]">
                          Athol 6.8-Ac Shop + Guest Apt
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeArchetypeRows.map((row, idx) => (
                        <tr
                          key={row.field}
                          className={
                            idx % 2 === 0
                              ? 'bg-white border-b border-[#E8DDD0] align-top'
                              : 'bg-[#F5EFE6] border-b border-[#E8DDD0] align-top'
                          }
                        >
                          <td className="p-3.5 font-semibold text-[#1C1A17]">{row.field}</td>
                          <td className="p-3.5 text-[#5C5650]">{row.cdaCarriage}</td>
                          <td className="p-3.5 text-[#5C5650]">{row.pfTwoHomes}</td>
                          <td className="p-3.5 text-[#5C5650]">{row.atholShopApt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Direct BHHS Jacklin MLS Property Links + Explicit MLS Brokerage Attribution */}
                <div className="p-4 bg-[#F5EFE6] border-t border-[#E8DDD0] space-y-3">
                  <div className="flex flex-wrap gap-4 text-xs font-dm-sans font-semibold text-[#8B5416]">
                    <a
                      href={KVCORE_3270_WATERWOOD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      View 3270 N Waterwood Ln ($1.649M) ↗
                    </a>
                    <a
                      href={KVCORE_3683_MULLAN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      View 3683 E Mullan Ave ($985K) ↗
                    </a>
                    <a
                      href={KVCORE_9660_HWY54_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      View 9660 E Highway 54 ($1.50M) ↗
                    </a>
                  </div>
                  <div className="text-xs font-dm-sans text-[#66605A] leading-relaxed border-t border-[#E8DDD0] pt-2.5">
                    <strong className="text-[#1C1A17]">
                      Coeur d’Alene Association of REALTORS® MLS Attribution:
                    </strong>{' '}
                    Active listing details verified December 2, 2026 via Coeur d’Alene MLS / BHHS Jacklin Real Estate.{' '}
                    <strong>3270 N Waterwood Ln, Coeur d’Alene (MLS #2610133):</strong>{' '}
                    <em>Listing courtesy of Kelly Right Real Estate.</em> ·{' '}
                    <strong>3683 E Mullan Ave, Post Falls (MLS #267581):</strong>{' '}
                    <em>Listing courtesy of Keller Williams Realty Coeur d’Alene.</em> ·{' '}
                    <strong>9660 E Highway 54, Athol (MLS #2610434):</strong>{' '}
                    <em>Listing courtesy of Congress Realty, Inc.</em> Information deemed reliable
                    but not guaranteed; subject to prior sale or status change.
                  </div>
                </div>
              </div>

              <p className="mb-8">
                Notice how cleanly those three properties map onto our regulatory matrix: in{' '}
                <strong>Mill River (Coeur d’Alene)</strong> and{' '}
                <strong>R-1 Post Falls</strong>, public municipal sewer allows full secondary residences
                on 0.18-to-0.35-acre city parcels — whereas out on <strong>Highway 54 in Athol</strong>,
                coupling a <strong>3,176 sq ft heated shop</strong> (see our{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Post Falls &amp; Rathdrum
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Coeur d’Alene &amp; Hayden RV-shop guides
                </Link>{' '}
                for overhead door clearance math) with a <strong>784 sq ft furnished guest apartment</strong>{' '}
                sits on 6.8 timbered acres.
              </p>

              {/* Section 4: SRES Multi-Generational Design & Due-Diligence Checklist */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. The SRES® Multi-Generational Walk-Through &amp; Permit Audit (5 Checks Before
                Removing Contingencies)
              </h2>

              <p className="mb-6">
                Working with multi-generational households and 55+ downsizers as a certified{' '}
                <strong>Seniors Real Estate Specialist® (SRES®)</strong> (also compare pure single-level
                new builds in our{' '}
                <Link
                  href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  55+ &amp; single-level Post Falls guide
                </Link>
                ), I evaluate every guest house or in-law suite through two lenses at once:{' '}
                <strong>10-year physical livability</strong> and{' '}
                <strong>permit/appraisal legality</strong>:
              </p>

              <div className="my-8 p-6 bg-[#1C1A17] rounded-sm space-y-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                  Shirin’s 5-Point SRES® ADU, Casita &amp; Shop-Apartment Audit
                </p>

                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    1. Why 14–16 Carriage-Loft Stairs Fail Aging Parents:
                  </strong>{' '}
                  Above-garage carriage houses look charming in summer photos, yet almost all require
                  climbing 14 to 16 steep interior or exterior stairs. Add January black ice, carrying
                  two bags of groceries, or recovering from a joint procedure at Northwest Specialty
                  Hospital or Kootenai Health, and upstairs guest lofts quickly stop working for
                  parents in their 70s and 80s. Save above-garage suites for adult kids or rental
                  income; for parents, target a <strong>zero-step ground-floor detached casita</strong>,
                  a <strong>ground-level wing beside a shop</strong>, or a{' '}
                  <strong>main-floor in-law suite</strong>.
                </p>

                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    2. Door Widths, Curbless Showers &amp; Independent HVAC Zones:
                  </strong>{' '}
                  Check for 36-inch clear bathroom and bedroom doorways, a low-threshold or curbless
                  walk-in shower with blocking for grab bars, dedicated washer/dryer hookups so nobody
                  hauls laundry baskets across a snowy courtyard, and an{' '}
                  <strong>independent ductless mini-split or thermostat zone</strong> (parents almost
                  always prefer 72–74°F while the main house sleeps at 66°F).
                </p>

                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    3. Unpermitted “Bonus-Room Kitchens” vs. Finaled ADU Permits:
                  </strong>{' '}
                  Many resale listings advertise an “ADU” or “shop apartment” when the previous owner
                  simply wired a 220V range plug and sink into a shop bay without a building permit,
                  fire-rated drywall separation (5/8&quot; Type X between garage and living quarters),
                  or egress windows. Pull Kootenai County, Post Falls, Coeur d’Alene, or Hayden
                  building and Idaho DOPL electrical/plumbing permit finals during week one of
                  inspection.
                </p>

                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    4. Septic Bedroom-Count Caps &amp; Municipal Sewer ERU Fees:
                  </strong>{' '}
                  On rural acreage, pull the original Panhandle Health District septic permit: if the
                  drainfield is permitted for a <strong>4-bedroom total load</strong> and the main
                  house already has 4 bedrooms, an unpermitted 1-bedroom shop apartment illegally
                  overloads the septic permit! Inside city limits, verify whether municipal sewer/water{' '}
                  <strong>cap/ERU connection fees</strong> were properly paid when the carriage house
                  was built, and check whether electric/gas meters are shared or split.
                </p>

                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    5. Fannie Mae Appraisal Math &amp; Two-Household Equity Timing:
                  </strong>{' '}
                  Appraisers cannot lump detached ADU square footage into main-house Gross Living Area
                  (GLA); they value it on a separate line item using closed North Idaho ADU comps.
                  When coordinating two out-of-state home sales into one North Idaho multi-gen purchase,
                  we structure bridge, contingent, or cash-backed timelines so your offer stays sharp
                  without stranding either generation between closings.
                </p>
              </div>

              {/* Custom Multi-Gen MLS Remarks Alert CTA */}
              <div className="my-10 p-8 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                  Direct Coeur d’Alene MLS Search · Certified SRES®
                </p>
                <h3 className="font-cormorant text-2xl md:text-3xl text-[#F5EFE6] font-semibold mb-3">
                  Stop Missing Untagged Casitas, Shop Apartments &amp; In-Law Suites
                </h3>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed mb-6">
                  Tell me who will be living in the second space (aging parents needing zero stairs,
                  an adult child, guests, or long-term rental offset), whether you also need an RV or
                  boat shop, and your target budget. I will search written agent notes directly inside
                  the Coeur d’Alene MLS to catch untagged carriage houses, dual-primary ranchers, and
                  permitted shop apartments across Coeur d’Alene, Post Falls, Hayden, and northern
                  acreage — and verify every permit and septic record before you fly up.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Set Up Your Custom ADU / Multi-Gen MLS Search →
                  </Link>
                  <a
                    href={IDX_GUEST_HOUSE_TAGGED_KOOTENAI}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#C4842A] text-[#F5EFE6] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Browse 27 Tagged Guest-House Homes ↗
                  </a>
                  <a
                    href={PHONE_HREF}
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Call / Text {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions: North Idaho ADUs, Guest Houses &amp; Shop Apartments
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
                Published December 2, 2026 by Shirin Abplanalp, licensed REALTOR® ({LICENSE_SHORT_LABEL})
                &amp; Certified SRES® at {BROKERAGE_NAME}. Statutory and municipal summaries (Idaho
                Code § 67-6541 / SB 1354, Idaho Code § 55-3212, CMC § 17.07.905, PFMC Title 18.20,
                HCC § 11-2-5(A), KCC § 8.4.301, and Panhandle Health District aquifer septic density
                rules) are provided for general buyer education only and do not constitute legal,
                zoning, engineering, or lending advice. Local municipal ordinances are actively
                updating ahead of the February 1, 2027 SB 1354 alignment deadline — always verify
                parcel-specific zoning, recorded CC&amp;Rs, sewer connection fees, and septic permits
                directly with the governing agency prior to closing.
              </p>
            </article>

            {/* Sticky Multi-Generational & SRES Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    2026–2027 ADU &amp; ALU Cheat Sheet
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'In-City Sewer ADUs (SB 1354)',
                        val: '1,000+ sq ft or 75% floor · Ministerial permit · No owner-occ',
                      },
                      {
                        label: 'Private HOA CC&R Layer',
                        val: 'Pre-existing CC&R bans STILL override city/state ADU law',
                      },
                      {
                        label: 'Kootenai County ALU Size',
                        val: '1,000 sq ft or 50% of main home (shop bay behind 8’+ door excluded)',
                      },
                      {
                        label: 'Aquifer Septic Trap',
                        val: '10.0 ACRES min over Rathdrum Prairie Aquifer (5 ac + 5 ac)',
                      },
                      {
                        label: 'Off-Aquifer Foothills',
                        val: '2–5+ ac can qualify w/ PHD soil testhole & perc approval',
                      },
                      {
                        label: 'SRES® Parent Rule',
                        val: 'Prioritize 0-step casita / main-floor suite over 15-stair garage loft',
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
                      Request Custom ADU Remarks Search →
                    </Link>
                    <a
                      href={IDX_GUEST_HOUSE_TAGGED_KOOTENAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Tagged Guest-House Homes (27) ↗
                    </a>
                    <a
                      href={IDX_MULTIGEN_CANDIDATES_KOOTENAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      4+ Bd / 3+ Ba / 2,600+ Sq Ft (217) ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans text-xs py-2 px-4 transition-colors"
                    >
                      Kootenai 0.5+ Ac Shop Parcels (259) ↗
                    </a>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-3">
                    Multi-Gen &amp; SRES® Advisor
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
                    Helping two-generation households verify permits, septic rules, zero-step layouts,
                    and equity coordination across Coeur d’Alene, Post Falls, and Hayden.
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
                    Connected Shop, Septic &amp; SRES® Guides
                  </p>
                  <div className="space-y-4">
                    <Link
                      href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                      className="block group"
                    >
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        CdA, Dalton Gardens &amp; Hayden RV-Shop Guide
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        On-site Sprinter fit test, Trail Creek shop/ADU lots &amp; 40% lot cap
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Post Falls &amp; Rathdrum Shops &amp; RV Garages
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          12–14 ft door math, Monogram RV bays &amp; Rathdrum shop acreage
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Athol, Spirit Lake &amp; Sandpoint Shop-Homes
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
                          Idaho Code § 39-4116 permits, snow loads &amp; radiant slabs
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          55+ &amp; Single-Level New Construction (SRES®)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Zero-step walk-through checks &amp; single-level communities
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/buying-property-prairie-wells-septic-roads"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Prairie Wells, Septic &amp; Road Easements
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Panhandle Health permitting, 5-acre aquifer rules &amp; perc tests
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/post-falls-realtor" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Post Falls &amp; Kootenai REALTOR® Hub
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Compare buyer representation, credentials &amp; SRES® advocacy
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
