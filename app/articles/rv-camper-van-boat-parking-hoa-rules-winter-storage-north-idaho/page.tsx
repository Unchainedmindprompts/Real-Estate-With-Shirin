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
  IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
  IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
  IDX_SHOP_LOT_CANDIDATES_POST_FALLS,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/rv-shop-approach-survey/offset-backyard-rv-shop-pinch-point-og-1200x630.jpg'

const sources = [
  {
    label:
      'Idaho Code § 55-3204 — Idaho Homeowner’s Association Act: Open Governance & Covenant Boundaries (an HOA board may not use common-property rules to expand restrictive covenants as applied to a member’s own lot beyond what is recorded in the CC&Rs; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3204',
  },
  {
    label:
      'Idaho Code § 55-3206 — Idaho Homeowner’s Association Act: Covenant Violation Notice & Fine Protections (express CC&R authority, 30-day written certified/personal notice, majority board vote, and no fine while curing in good faith; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3206',
  },
  {
    label:
      'Idaho Code § 49-1010 — Size of Vehicles and Loads (8 ft 6 in / 102-inch legal highway width benchmark for travel trailers, wakeboat trailers, and fifth-wheels; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/',
  },
  {
    label:
      'City of Post Falls — Municipal Code & Community Development Residential Parking, Right-of-Way Snowplowing & Side-Yard Setback Rules (checked December 2026)',
    url: 'https://www.postfalls.gov/',
  },
  {
    label:
      'City of Coeur d’Alene — Municipal Code Public Street RV/Trailer Parking Time Limits, Winter Snow-Removal Clearances & Residential Zoning (checked December 2026)',
    url: 'https://www.cdaid.org/',
  },
  {
    label:
      'City of Hayden — Residential Setback, Side-Yard Accessory Parking & Right-of-Way Standards (checked December 2026)',
    url: 'https://www.haydenid.gov/',
  },
  {
    label:
      'City of Dalton Gardens — Non-HOA 1-to-2.5-Acre Residential Grid & 40% Total Parcel-Coverage Municipal Code (checked December 2026)',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'On-Site North Idaho Gated Side-Yard & Enclosed RV-Bay Field Tours — 11059 N. Armonia Way (MLS #26-9005, $1,460,000) & 11033 N. Armonia Way (MLS #26-11002, $1,440,000), Wyoming Estates, Hayden, ID (built by West Cliff Homes; listings courtesy of Jennifer Mandel, BHHS Jacklin Real Estate; verified December 2026)',
    url: 'https://www.realestatewithshirin.com/rv-garage-directory',
  },
]

export const metadata: Metadata = {
  title:
    'RV, Camper Van & Boat Parking Rules in North Idaho Subdivisions (2026–2027): HOA Clocks, Non-HOA Pockets & Storage Math',
  description:
    'Understand 24–72 hour HOA driveway clocks, 6-ft fence sightline traps for 10’2" Sprinters and wakeboats, winter street snowplow rules, non-HOA pockets in CdA/Post Falls/Hayden/Rathdrum, and 10-year off-site storage math ($28.8K–$60K).',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'RV, Camper Van & Boat Parking Rules in North Idaho Subdivisions (2026–2027): HOA Clocks, Non-HOA Pockets & Storage Math',
    description:
      'Why 6-foot subdivision fences still trigger HOA violation letters on high-roof Sprinters and wakeboats — plus where you CAN park at home and 10-year storage vs. RV-bay equity math.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-16T09:15:00-08:00',
    modifiedTime: '2026-12-16T09:15:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Side-yard RV driveway approach and residential detached shop gate geometry in North Idaho',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RV, Camper Van & Boat Parking Rules in North Idaho Subdivisions (2026–2027)',
    description:
      '24–72 hr HOA loading clocks, 6-ft fence sightline traps, non-HOA pockets, and 10-year indoor storage rent vs. at-home RV bay buying power.',
    images: [ogImageUrl],
  },
}

const parkingRuleRows = [
  {
    neighborhoodType:
      'Master-Planned Production Subdivisions (Post-2005 CdA, Post Falls, Hayden & Rathdrum)',
    drivewayRule:
      'Strict 24-to-72-hour temporary loading, cleaning, and trip-prep clock; year-round driveway parking prohibited by recorded CC&Rs',
    sideGateRule:
      'Often bans RVs/boats visible above a 6-ft vinyl/cedar fence — trapping 10’2" Sprinters, travel trailers & wakeboat towers',
    streetAndWinterRule:
      'Municipal right-of-way time limits + immediate winter snowplow tow/ticket rules during snowfall events',
    bestStrategy:
      'Buy a floor plan with an enclosed 12’–14’ attached RV bay or budget off-site indoor storage before offering',
  },
  {
    neighborhoodType:
      'Older Pre-1995 In-Town Non-HOA Pockets & Kootenai County Islands',
    drivewayRule:
      'Allowed on private concrete/gravel pads outside front sight-triangle setbacks (zero private HOA clock)',
    sideGateRule:
      'Paved or gravel side-yard RV pads behind double gates widely used; check roof-eave sky clearance (8’6"+ trailer width)',
    streetAndWinterRule:
      'City streets in Coeur d’Alene, Post Falls & Hayden still bar multi-day trailer storage and winter plow obstructions',
    bestStrategy:
      'Verify title commitment has zero active CC&Rs and measure side-yard eave-to-fence sky width on site',
  },
  {
    neighborhoodType: 'Dalton Gardens 1–2.5 Acre Residential Grid',
    drivewayRule:
      'No subdivision HOA across most grid tracts; private on-parcel RV, boat & detached-shop parking is a core local lifestyle',
    sideGateRule:
      'Ample 1+ acre width for straight side-yard shop drives without tight S-curves',
    streetAndWinterRule:
      'City code enforces 40% max total parcel coverage (counting paved driveways) and 25-ft accessory ridge cap',
    bestStrategy:
      'Ideal in-town non-HOA haven 5 minutes north of Coeur d’Alene when you verify the 40% parcel-coverage sheet',
  },
  {
    neighborhoodType:
      'Shop-Approved New-Build Enclaves (Atlas @ Trossicks, Thayer Farms North, Crown Reserve Park Enclave, Wyoming Estates)',
    drivewayRule:
      'CC&Rs written specifically around architectural 12’–14’ attached RV Super-Bays or matching detached heated shops',
    sideGateRule:
      'Gated paved approach pads leading into enclosed heated bays keep rigs out of snow and fully covenant-compliant',
    streetAndWinterRule:
      'Clean neighborhood curb appeal preserved while your Sprinter, boat, or coach sits plugged into 50A power indoors',
    bestStrategy:
      'Top choice when you want brand-new construction without fighting an architectural committee after closing',
  },
  {
    neighborhoodType: '1–10 Acre Rural Rathdrum Prairie, Northern Kootenai & Sagle Tracts',
    drivewayRule:
      'Broadest freedom for Class A motorhomes, fifth-wheels, multiple boat/sled trailers, and 36×48 to 40×60 barns',
    sideGateRule:
      'Verify whether a rural road maintenance association carries light architectural CC&Rs (e.g., banning commercial semi fleets)',
    streetAndWinterRule:
      'Never park or pave over Panhandle Health primary or 100% reserve septic drainfields; plan private snowplow turnarounds',
    bestStrategy:
      'Best for multi-rig households wanting pull-through shop doors and sweeping turnaround aprons',
  },
]

const storageMathRows = [
  {
    option: 'Uncovered Outdoor Gravel / Asphalt Lot',
    monthlyCost: '~$95 – $140 / mo',
    tenYearSunkCost: '$11,400 – $16,800 (0% equity)',
    winterAndLakeReality:
      'Full antifreeze winterization every fall, roof snow loads, UV seal wear, mice control, and 30-min pickup drives',
  },
  {
    option: 'Unheated Enclosed Storage Unit (12’–14’ Door)',
    monthlyCost: '~$240 – $350 / mo',
    tenYearSunkCost: '$28,800 – $42,000 (0% equity)',
    winterAndLakeReality:
      'Keeps snow off the roof, but interior still drops below freezing in January (no lithium charging or wet gear storage)',
  },
  {
    option: 'Heated Indoor Coach / Wakeboat Storage Facility',
    monthlyCost: '~$375 – $500+ / mo',
    tenYearSunkCost: '$45,000 – $60,000+ (0% equity)',
    winterAndLakeReality:
      'Freeze-protected, yet Kootenai County facilities routinely carry autumn waitlists and restrict late-night shop tinkering',
  },
  {
    option: 'Redirecting ~$350/Mo Into At-Home 12’–14’ RV Bay Buying Power',
    monthlyCost: '~$350 / mo inside 30-yr mortgage',
    tenYearSunkCost: '~$55,000 – $58,000 of Home Buying Power (Builds Equity)',
    winterAndLakeReality:
      'Rig stays plugged into 50A shore power at 50°F ten steps from your kitchen — pack Thursday night, hit the lake or trail Friday at dawn',
  },
]

const faqs = [
  {
    q: 'Does a Mercedes Sprinter camper van count as an “RV” or a “daily passenger van” under North Idaho HOA rules?',
    a: 'Read the exact definitions paragraph in the recorded CC&Rs before you write an offer. Many North Idaho subdivision covenants prohibit “recreational vehicles, campers, motorhomes, and vehicles exceeding 7 or 8 feet in height” from overnight driveway parking — which catches a 10’ 2" high-roof Sprinter Revel or Sportsmobile even if you drive it to the grocery store every day.',
  },
  {
    q: 'Why isn’t a 6-foot cedar or vinyl side-yard RV gate enough to satisfy most subdivision HOAs?',
    a: 'Most post-2005 Coeur d’Alene, Post Falls, and Hayden CC&Rs allow side-yard boat or trailer parking only if the item is “completely screened from street and neighbor view” below the 6-foot perimeter fence height cap. Because a high-roof camper van, travel trailer, or wakeboat tower stands 9.5 to 11.5+ feet tall, the top four feet remain visible and still trigger covenant notices.',
  },
  {
    q: 'Can an Idaho HOA fine me immediately if my boat or camper trailer is in my driveway for a long weekend?',
    a: 'No. Under Idaho Code § 55-3206 of the Idaho Homeowner’s Association Act, an HOA cannot levy a fine unless fining authority is expressly written in the recorded CC&Rs, the board sends written notice by personal service or certified mail at least 30 days before a board vote, and you are not addressing the issue in good faith. Still, never buy expecting to battle your neighbors — match the neighborhood to your rig upfront.',
  },
  {
    q: 'Can I park my travel trailer or boat on a public city street in Coeur d’Alene, Post Falls, or Hayden?',
    a: 'Even in older non-HOA neighborhoods, municipal ordinances across Coeur d’Alene, Post Falls, and Hayden restrict multi-day detached trailer and RV storage on public streets and enforce strict winter snowplow tow zones whenever snow accumulates. Always plan for off-street concrete or gravel parking completely inside your own parcel boundary.',
  },
  {
    q: 'How much does enclosed winter RV or wakeboat storage cost in Kootenai County compared to owning an RV garage?',
    a: 'In the Coeur d’Alene, Post Falls, Hayden, and Rathdrum corridor, unheated 12-to-14-foot enclosed storage units typically rent for $240 to $350 per month ($28,800 to $42,000 over ten years), while heated indoor bays run $375 to $500+ per month ($45,000 to $60,000 over ten years). Putting that same ~$350/month toward your mortgage funds roughly $55,000 to $58,000 of equity-building home buying power.',
  },
  {
    q: 'Where are the best non-HOA or shop-approved places near Coeur d’Alene and Post Falls to keep a boat and RV at home?',
    a: 'For brand-new construction, look at Atlas @ Trossicks and Monogram’s Thayer Farms North in Rathdrum, Monogram’s Crown Reserve Park Enclave and Millsap Landing in Post Falls, and Wyoming Estates in Hayden. For established non-HOA parcels, target the Dalton Gardens 1-to-2.5-acre grid, older pre-1995 pockets and Kootenai County islands around Coeur d’Alene and Hayden, or 1-to-5-acre Rathdrum Prairie tracts.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'RV, Camper Van & Boat Parking Rules in North Idaho Subdivisions (2026–2027): HOA Clocks, Non-HOA Pockets & Storage Math',
  description:
    'Local North Idaho REALTOR® guide to subdivision HOA 24–72 hour driveway clocks, 6-foot fence sightline traps for high-roof Sprinters and wakeboats, municipal winter street parking rules, non-HOA pockets, and 10-year off-site storage rent vs. at-home RV-bay buying power.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-16T09:15:00-08:00',
  dateModified: '2026-12-16T09:15:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'RV boat parking HOA rules Coeur d Alene Post Falls Hayden',
    'Sprinter camper van HOA driveway rules North Idaho',
    'indoor RV boat storage cost Coeur d Alene Idaho',
    'non HOA neighborhoods Coeur d Alene Hayden Post Falls',
    'Idaho Code 55-3206 HOA fine rules',
  ],
  articleSection: 'RV, Shops & Acreage',
  wordCount: 2580,
  about: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
  ],
  spatialCoverage: placeStub('northIdaho'),
  mentions: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    {
      '@type': 'City',
      name: 'Dalton Gardens',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 55-3204 — Idaho Homeowner’s Association Act Governance & Covenant Limits',
      legislationIdentifier: 'Idaho Code § 55-3204',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3204',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 55-3206 — HOA Violation Notice & 30-Day Fine Protections',
      legislationIdentifier: 'Idaho Code § 55-3206',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3206',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 49-1010 — Size of Vehicles and Loads (8 ft 6 in Trailer Width)',
      legislationIdentifier: 'Idaho Code § 49-1010',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Post Falls',
      url: 'https://www.postfalls.gov/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Coeur d’Alene',
      url: 'https://www.cdaid.org/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Hayden',
      url: 'https://www.haydenid.gov/',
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
      name: 'RV, Camper Van & Boat HOA Parking Rules & Winter Storage Math',
      item: articleUrl,
    },
  ],
}

export default function RvBoatHoaParkingStorageGuidePage() {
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
            <span className="text-[#5C5650]">HOA Parking Clocks &amp; Storage Math</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Subdivision CC&amp;Rs · Sprinter Vans, Wakeboats &amp; Trailers
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">11 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 16, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            RV, Camper Van &amp; Boat Parking Rules in North Idaho Subdivisions: HOA Clocks, Non-HOA Pockets &amp; Storage Math
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            People move to North Idaho for Lake Coeur d’Alene, Hayden Lake, Lake Pend Oreille, and forest-service camp roads — which makes it an unpleasant shock when a brand-new subdivision sends a covenant letter 48 hours after you park a Sprinter camper van or wakeboat in your own driveway. Because my husband Mark and I own a 24’ 2&quot; high-roof Sprinter ourselves, checking recorded RV and boat covenants is one of the very first things I do for outdoor-minded buyers.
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
                href="/rv-garage-directory#rig-clearance-calculator"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Test Your Rig in My Bay Calculator →
              </Link>
              <a
                href={IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Browse Dalton Gardens 1+ Ac ↗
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">24–72 Hrs</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Typical HOA Driveway Clock
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Loading &amp; trip-prep window only
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">6-Ft Fence</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                The Sightline Trap
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Exposes 10’2&quot; vans &amp; boat towers
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$28.8K–$60K</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                10-Yr Indoor Storage Rent
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                $240–$500/mo sunk off-site fees
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">~$56,000</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                At-Home Bay Buying Power
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Redirecting $350/mo into equity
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
                  Quick Read on North Idaho RV &amp; Boat Parking
                </p>
                <p className="text-[#1C1A17] text-base leading-relaxed">
                  Most post-2005 subdivisions in Coeur d’Alene, Post Falls, Hayden, and Rathdrum enforce <strong>24-to-72-hour driveway loading clocks</strong> on RVs, Sprinter camper vans, wakeboats, and utility trailers — and require side-yard storage to sit completely below a 6-foot fence, which still exposes a 10’ 2&quot; van roof or wake tower. Compare 10-year off-site indoor storage rent ($28,800–$60,000) against buying an enclosed 12-to-14-foot bay or non-HOA parcel below.
                </p>
              </div>

              <p className="mb-6">
                One of the most expensive assumptions a buyer can make from listing photos is spotting a paved concrete pad beside a 3-car garage and thinking, <em>“Great — RV parking!”</em> In dozens of newer Kootenai County neighborhoods, builders pour a third-car side apron that fits a pickup truck or golf trailer, while the recorded CC&amp;Rs strictly forbid parking any camper, boat, or high-roof van above the 6-foot fence line for more than two or three days.
              </p>

              {/* Section 1: 5-Tier Parking Rules Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                1. Subdivision HOA vs. City Street vs. Non-HOA Parking Rules Across North Idaho
              </h2>

              <p className="mb-5">
                Instead of guessing by zip code, match your rig to the five residential neighborhood structures you will encounter across Coeur d’Alene, Post Falls, Hayden, Dalton Gardens, Rathdrum, and Sandpoint:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[740px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Neighborhood Type</th>
                      <th className="py-3.5 px-3.5 font-semibold">Front Driveway Rule</th>
                      <th className="py-3.5 px-3.5 font-semibold">Side-Gate &amp; Fence Rule</th>
                      <th className="py-3.5 px-3.5 font-semibold">Street &amp; Winter Plow Rule</th>
                      <th className="py-3.5 px-4 font-semibold">Smart Buyer Move</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {parkingRuleRows.map((row, idx) => (
                      <tr
                        key={row.neighborhoodType}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.neighborhoodType}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.drivewayRule}</td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.sideGateRule}</td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">
                          {row.streetAndWinterRule}
                        </td>
                        <td className="py-3.5 px-4 text-[#1C1A17] font-medium align-top">
                          {row.bestStrategy}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden">
                <Image
                  src="/images/hayden-rv-fit-test/11033-armonia-way-hayden-gated-rv-access.webp"
                  alt="24 ft 2 in Mercedes Sprinter 170 EXT backed through double cedar side-yard RV gates toward a matching detached heated 12-ft-door shop at 11033 N. Armonia Way in Hayden"
                  width={2880}
                  height={1820}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed">
                  <strong>How a Shop-Approved Subdivision Does It Right (11033 N. Armonia Way · Wyoming Estates, Hayden · $1,440,000 · MLS #26-11002):</strong> Notice how our 24’ 2&quot; Sprinter towers four feet above the 6-foot cedar side gates — which would trigger a sightline violation in a standard subdivision — yet rolls straight indoors behind a closed 12-foot insulated shop door. <em>Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate.</em>
                </figcaption>
              </figure>

              {/* Section 2: Sprinter Gray Area & Idaho HOA Statutory Rights */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. The Class B Sprinter Gray Area (&amp; Your Rights Under Idaho’s HOA Act)
              </h2>

              <p className="mb-5">
                High-roof Class B adventure vans (Mercedes Sprinter 144 / 170, Ford Transit Trail, Ram ProMaster) sit right on the fault line of modern subdivision rules. Because many owners use their van as a second daily vehicle, they assume “no RVs” only applies to 36-foot white motorhomes. In reality, subdivision declarations frequently combine three separate triggers:
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>Vehicle Classification Language:</strong> Phrases covering <em>“motorhomes, campers, camper vans, or vehicles equipped for sleeping or camping”</em> — regardless of length.
                </li>
                <li>
                  <strong>Overall Height Caps:</strong> Rules barring vehicles taller than 7 or 8 feet from remaining parked outside an enclosed garage overnight (catching every high-roof Sprinter with rooftop A/C or Maxxfan vents).
                </li>
                <li>
                  <strong>Width &amp; Municipal Street Snowplow Limits:</strong> Travel and wakeboat trailers up to{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    8 ft 6 in wide under Idaho Code § 49-1010
                  </a>{' '}
                  cannot be stored long-term on public streets in{' '}
                  <a
                    href="https://www.cdaid.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Coeur d’Alene
                  </a>
                  ,{' '}
                  <a
                    href="https://www.postfalls.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Post Falls
                  </a>
                  , or{' '}
                  <a
                    href="https://www.haydenid.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Hayden
                  </a>
                  , especially once December snowplow berm season arrives.
                </li>
              </ul>

              <p className="mb-8">
                Idaho law does give homeowners meaningful statutory protections against arbitrary board overreach. Under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho Code § 55-3204
                </a>
                , an HOA board cannot invent unrecorded “common-area rules” to expand parking restrictions on your own private lot beyond what is written in the recorded CC&amp;Rs. And under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title55/T55CH32/SECT55-3206"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho Code § 55-3206
                </a>
                , no fine can be imposed without express CC&amp;R authority, 30 days’ written certified/personal notice, and a majority board vote (with zero fines allowed while curing in good faith). Even so, my rule for buyers is simple: <strong>read the exact recorded declaration before waiving contingencies</strong> — see my full{' '}
                <Link
                  href="/articles/hoa-north-idaho-subdivisions-fees-rules-what-to-check"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho Subdivision HOA Guide
                </Link>
                .
              </p>

              {/* Section 3: 10-Year Storage vs. Buying Power Math */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. 10-Year Financial Math: Paid Off-Site Indoor Storage vs. Buying an At-Home RV/Boat Bay
              </h2>

              <p className="mb-5">
                When buyers hesitate over paying $50,000 to $75,000 more for a home with an attached 12-to-14-foot RV bay instead of a standard 2- or 3-car tract house, I ask them to run the 10-year storage ledger:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Storage or Home Strategy</th>
                      <th className="py-3.5 px-3.5 font-semibold">Monthly Outlay</th>
                      <th className="py-3.5 px-4 font-semibold">10-Year Cash vs. Equity Impact</th>
                      <th className="py-3.5 px-4 font-semibold">North Idaho Winter &amp; Lake-Day Reality</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {storageMathRows.map((row, idx) => (
                      <tr
                        key={row.option}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.option}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-semibold align-top">
                          {row.monthlyCost}
                        </td>
                        <td className="py-3.5 px-4 text-[#1C1A17] font-medium align-top">
                          {row.tenYearSunkCost}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.winterAndLakeReality}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-6">
                That math explains why purpose-built RV-bay homes hold their resale value so fiercely across Kootenai and Bonner Counties. Instead of burning $35,000 to $55,000 on storage facility rent receipts — and spending every July Saturday shuttling back and forth to an industrial park off Highway 95 — your monthly payment builds equity in one of North Idaho’s scarcest property tiers (as I also detail for sellers in{' '}
                <Link
                  href="/articles/selling-home-with-shop-rv-garage-acreage-north-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Why Portal Zestimates Miss $40K–$100K+ on Shop &amp; RV-Garage Homes
                </Link>
                ).
              </p>

              <figure className="my-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden">
                <Image
                  src="/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp"
                  alt="11059 N. Armonia Way white and cedar luxury new-construction home in Hayden with 3-car house garage and wide horizontal wood gate leading to a 35-foot heated RV shop"
                  width={2880}
                  height={1860}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-4 text-xs text-[#5C5650] leading-relaxed">
                  <strong>At-Home Convenience + Clean Neighborhood Aesthetics (11059 N. Armonia Way · Hayden · $1,460,000 · MLS #26-9005):</strong> A straight side-yard run through a wide gate into a 35’ 0&quot; heated and cooled detached RV shop keeps bikes, paddleboards, and Sprinter batteries ready year-round without paying off-site storage rent. <em>Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate.</em>
                </figcaption>
              </figure>

              {/* Inline Conversion Bridge */}
              <div className="my-10">
                <HandPickedListCard
                  variant="rv-shop"
                  sourcePath="/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho"
                  defaultArea="Coeur d'Alene, Post Falls & Hayden"
                  eyebrowOverride="PERSONAL CC&R & RV-BAY SEARCH · ZERO OBLIGATION"
                  headlineOverride="Want Me to Check a Neighborhood’s RV & Boat Rules — or Pull Non-HOA & Enclosed-Bay Homes?"
                  subheadOverride="Paste a Zillow/Redfin link or tell me what you drive or tow — I’ll check the recorded CC&Rs, fence-height rules, and real garage door clearances before you tour."
                />
              </div>

              {/* FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About RV, Van &amp; Boat Parking in North Idaho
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
                  Statutory HOA governance and fine protections were verified against Idaho Code Title 55, Chapter 32 (Idaho Homeowner’s Association Act) and vehicle width standards against Idaho Code § 49-1010 in December 2026. Private subdivision parking clocks, fence caps, and architectural rules are governed by each specific parcel’s recorded declaration of CC&amp;Rs; storage rental bands reflect late-2026 Kootenai County outdoor, unheated enclosed, and heated indoor market ranges for planning comparison. General real estate education, not legal advice.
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
                    Your Local Sprinter &amp; Boat-Home Guide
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
                    Check a Home’s RV &amp; Boat Rules ↓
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
                    Next Steps &amp; Live Searches
                  </p>
                  <div className="space-y-4">
                    <Link href="/rv-garage-directory" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        North Idaho Verified RV Garage &amp; Shop Directory →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        4 tape-measured bays, rig-fit checker &amp; 6 corridors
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
                          2026–2027 30×40 &amp; 40×60 snow-load costs vs. resale
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Inside a Winter-Ready RV Garage: 50A, Heat &amp; Septic
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Shore power, -10°F heating &amp; why RV chemicals kill septic tanks
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <a
                        href={IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Live Coeur d’Alene 0.25+ Acre Homes ↗
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Wider CdA &amp; county-island shop-lot candidates
                        </p>
                      </a>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <a
                        href={IDX_SHOP_LOT_CANDIDATES_POST_FALLS}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Live Post Falls 0.25+ Acre Homes ↗
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Larger Post Falls lots &amp; RV-bay candidates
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
