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

const articleUrl =
  'https://www.realestatewithshirin.com/articles/selling-home-with-shop-rv-garage-acreage-north-idaho'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/honeysuckle-glade-hayden.jpg'

const sources = [
  {
    label:
      'Idaho Code § 39-4116 — Local Government Building Code Adoption & Habitable Permit Verification (checked December 2026): distinguishes permitted residential living space and permitted shop apartments from unpermitted agricultural or storage structures during appraisal and underwriting',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
  },
  {
    label:
      'Panhandle Health District — Septic Permits, Records & Rathdrum Prairie Aquifer Protection Rules (checked December 2026): official septic capacity, drainfield reserve area, and 5-to-10-acre aquifer density records covering Kootenai and Bonner County shop and guest-quarters parcels',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Kootenai County Community Development — Building Permits, Snow-Load Engineering & Accessory Structure Records (checked December 2026): county permit verification for detached heated workshops, RV garages, electrical service upgrades, and accessory living units',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Bonner County Planning Department — Building Location Permits (BLP) & Rural Setback Tiers (checked December 2026): unincorporated Bonner County BLP compliance records and Idaho DOPL electrical/plumbing trade permits on 1-to-10-acre shop properties',
    url: 'https://www.bonnercountyid.gov/departments/Planning',
  },
  {
    label:
      'Idaho Code § 54-2053 & § 54-2085 — Real Estate Advertising Accuracy & Brokerage Representation Duties (checked December 2026): statutory standards for accurate property representation, MLS marketing attribution, and seller advocacy in Idaho',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
  },
]

export const metadata: Metadata = {
  title:
    'Selling a Home With a Shop, RV Garage, or Acreage in North Idaho (2026 Seller’s Guide): Pricing & Appraisal Math',
  description:
    'Why Zestimates and generic $/sq ft comps miss North Idaho detached heated shops, 12–14 ft RV bays, 400A power, barndominiums, and 0.5–10 acre utilities by $40K–$100K+ — and how Shirin tape-measures and markets shop-homes to out-of-state cash buyers.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Selling a Home With a Shop, RV Bay, or Acreage in North Idaho (2026): Don’t Leave $40K–$100K+ on the Table',
    description:
      'How North Idaho detached heated shops, 14-ft RV doors, pull-through bays, permitted shop apartments, and wells/septic actually price and appraise — plus why untagged MLS listings miss half your buyer pool.',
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
        alt: 'North Idaho custom home with RV garage and workshop appeal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selling a Home With a Shop, RV Garage, or Acreage in North Idaho (2026)',
    description:
      'Why automated portal Zestimates misprice 12–14 ft RV doors, 400A heated shops, and Kootenai/Bonner acreage — and how to capture full market value.',
    images: [ogImageUrl],
  },
}

const shopValueMatrix = [
  {
    feature: 'Clear Overhead Door Height (12’0" vs. 13’11"–14’0")',
    portalBlindSpot: 'AVMs treat a 9-ft car door and a 14-ft high-lift RV door identically ($0 adjustment)',
    realBuyerAndAppraisalImpact:
      'A true 13’6"–14’0" clear opening unlocks Class A motorhomes, fifth-wheels & high-roof Sprinter 3500s — expanding your cash buyer pool dramatically',
    preListingPrep:
      'Tape-measure actual clear opening below the bottom weather seal + photograph high-lift track clearance',
  },
  {
    feature: 'Interior Clear Bay Depth & Pull-Through Rear Door',
    portalBlindSpot: 'Public portals only show total “Garage Spaces” (e.g., “3-Car”) without bay depth',
    realBuyerAndAppraisalImpact:
      '26’5" fits a 24’2" Sprinter; 35’0"–44’2"+ or a pull-through rear roll-up door commands premium bids from wakeboat and trailer owners',
    preListingPrep:
      'Publish exact drywall-to-door depth, clear width, ceiling height, and driveway turning apron measurements',
  },
  {
    feature: 'Slab Thickness, Insulation, Heat & 200A–400A Power',
    portalBlindSpot: 'Lumped with uninsulated dirt-floor pole barns in generic $/sq ft living-area math',
    realBuyerAndAppraisalImpact:
      '6" reinforced slab, closed-cell foam/drywall, gas Modine or mini-split HVAC, 50A RV plug & 200A/400A subpanel regularly swing contributory value by $40,000–$100,000+',
    preListingPrep:
      'Document county electrical/mechanical permits, subpanel amperage, 220V welder/EV circuits & floor drains',
  },
  {
    feature: 'Permitted Shop Apartment / Guest Quarters (ADU)',
    portalBlindSpot: 'Either excluded from main GLA or miscounted without Panhandle Health septic proof',
    realBuyerAndAppraisalImpact:
      'Permitted habitable quarters w/ final certificate of occupancy & approved septic capacity add major appraiser-recognized multi-gen value',
    preListingPrep:
      'Pull Kootenai/Bonner building permit final + Panhandle Health District septic bedroom-count approval packet',
  },
  {
    feature: 'Well GPM Log, Septic Reserve & Non-HOA CC&Rs',
    portalBlindSpot: 'Portals never price a 25-GPM well log vs. a marginal 3-GPM well or restrictive HOA',
    realBuyerAndAppraisalImpact:
      'Documented well flow, recent septic pump/inspection receipt & recorded non-HOA status eliminate out-of-state buyer hesitation and inspection retrades',
    preListingPrep:
      'Assemble IDWR well log, septic as-built map, private-road snow agreement & CC&R summary before Day 1',
  },
]

const faqs = [
  {
    q: 'Why is my Zillow Zestimate so far off on my North Idaho home with a detached heated shop or RV bay?',
    a: 'Portal automated valuation models (AVMs) calculate value primarily by multiplying your main house’s above-grade finished living square footage by nearby subdivision $/sq ft averages. An AVM cannot see whether your outbuilding is an unpermitted 24×24 sheet-metal shed or a fully permitted 40×60 insulated, drywall-finished, gas-heated RV shop with a 14-foot high-lift door, 6-inch reinforced concrete slab, 400-amp electrical service, and 50-amp motorhome hookup. Because rebuilding a finished shop like that in Kootenai or Bonner County today routinely costs $95,000 to $185,000+, generic portal estimates frequently miss true market value by $40,000 to $100,000 or more.',
  },
  {
    q: 'Why do half of North Idaho RV-garage and shop listings get missed by buyers searching online?',
    a: 'When we audited public IDX and portal filters across Coeur d’Alene, Hayden, Post Falls, Rathdrum, and Sandpoint, checking generic boxes like “RV Access” or “3+ Car Garage” hid dozens of active shop-homes because listing agents left optional structured fields blank or buried “36×48 shop w/ 14-ft door” in paragraph four of the narrative remarks. When I list a shop or RV-bay property, we populate every structured Coeur d’Alene MLS garage/outbuilding field, put exact tape-measured door height and bay depth in line one of public remarks, and feature the tour to buyers already searching our top-ranked North Idaho RV Garage & Shop Directory.',
  },
  {
    q: 'How does an appraiser value a detached shop or barndominium differently from main living square footage?',
    a: 'Under Fannie Mae and conventional appraisal guidelines, detached workshops and integrated RV bays are not added into Gross Living Area (GLA) at the exact same $/sq ft as your kitchen and bedrooms — instead, the appraiser assigns a separate line-item contributory adjustment based on paired closed sales of similar shop-equipped properties in your competing market area. When a listing agent hands the appraiser a documented pre-appraisal packet containing building permits, slab/insulation/amperage specs, replacement-cost notes, and three truly comparable closed shop sales (rather than letting an out-of-area appraiser pull subdivision non-shop comps), you protect tens of thousands of dollars in appraised value.',
  },
  {
    q: 'What if my shop has a finished bathroom, office, or guest apartment — how should we disclose and price it?',
    a: 'Honesty and permit documentation up front protect your net proceeds. Under Idaho Code § 39-4116 and county building rules, appraisers and underwriters verify whether habitable living space inside or above a shop received a residential building permit and whether Panhandle Health District’s septic permit covers the total bedroom/fixture count (especially over the Rathdrum Prairie Aquifer, where accessory living units on septic carry strict 5-to-10-acre density rules). Pulling your Kootenai County, Bonner County, and Panhandle Health records before we list lets us price permitted guest quarters confidently — or disclose unpermitted bonus space cleanly so a deal never collapses two weeks before closing.',
  },
  {
    q: 'Why do tape-measured dimensions and 1080p walkthrough videos matter so much to out-of-state cash buyers?',
    a: 'A huge share of buyers shopping for North Idaho RV-garage homes, Dalton Gardens 1-to-2-acre shop estates, Rathdrum Prairie parcels, and Bonner County timbered shop properties live in Washington, California, Oregon, or Arizona — and they own a very specific rig (a 24 ft 2 in high-roof Sprinter 170 EXT, a 26-foot cabin boat on a trailer, or a 42-foot fifth-wheel). If your listing only says “oversized RV garage,” an out-of-state cash buyer hesitates to book a flight because they have been burned by 10-foot doors and side-yard eave pinch points before. Showing exact tape-measured door height, drywall-to-door depth, and driveway turning geometry on 1080p 60fps video gives serious buyers the certainty to fly in and write strong offers.',
  },
  {
    q: 'Should I list my North Idaho shop or acreage property in winter/early spring, or wait until summer?',
    a: 'Both windows have real advantages depending on your parcel’s access. Late spring and summer showcase green pasture, irrigated lawns, and mountain views, but also bring peak competing inventory. Winter and early spring have far fewer competing shop listings — and if your property sits on a flat, county-plowed road in Rathdrum, Post Falls, Hayden, or Dalton Gardens with a south-facing driveway and a warm 65-degree heated shop, touring buyers immediately feel the functional value of indoor winter storage. On higher-elevation timbered parcels with steep private roads, waiting until snowmelt reveals road base and septic drainfields often nets stronger terms.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Selling a Home With a Shop, RV Garage, or Acreage in North Idaho (2026 Seller’s Guide): Pricing & Appraisal Math',
  description:
    'North Idaho seller’s guide to pricing, documenting, appraising, and marketing homes with detached heated shops, 12–14 ft RV bays, barndominiums, and 0.5–10 acre parcels across Kootenai and Bonner Counties.',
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
    'selling home with shop North Idaho',
    'value of detached shop in Idaho appraisal',
    'selling RV garage home Coeur dAlene Hayden Rathdrum Post Falls',
    'selling acreage home Kootenai County Bonner County',
    'barndominium resale value North Idaho',
    'North Idaho shop home realtor',
  ],
  articleSection: 'Sellers & Market',
  wordCount: 2850,
  about: [
    placeStub('rathdrum'),
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  spatialCoverage: placeStub('kootenai'),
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
      url: 'https://daltongardens.govoffice.com/',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 39-4116 — Building Code Adoption & Permit Verification',
      legislationIdentifier: 'Idaho Code § 39-4116',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2053 — Real Estate Advertising & Brokerage Attribution',
      legislationIdentifier: 'Idaho Code § 54-2053',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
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
      name: 'Bonner County Planning Department',
      url: 'https://www.bonnercountyid.gov/departments/Planning',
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
      name: 'Selling a Home With a Shop, RV Garage, or Acreage',
      item: articleUrl,
    },
  ],
}

export default function SellingHomeWithShopRvAcreagePage() {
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
            <Link href="/sellers" className="hover:text-[#8B5416] transition-colors">
              Sellers
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Selling a Shop, RV-Bay, or Acreage Home</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Specialty Seller Strategy · Shops, RV Bays &amp; Acreage
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">14 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Selling a Home With a Shop, RV Garage, or Acreage in North Idaho: Why Portal Zestimates Miss $40K–$100K+ (and How to Capture It)
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            If you own a North Idaho property with a heated 36×48 detached shop, a 14-foot pull-through RV bay, a permitted barndominium, or 1 to 10 usable acres, pricing your home off generic subdivision <code>$/sq ft</code> averages is the fastest way to leave real equity on the table. Because my husband Mark and I spend so much time inside North Idaho RV garages and shops — physically tape-measuring door clearances, fit-testing a 24 ft 2 in high-roof Sprinter van, and filming 1080p walkthroughs — I see firsthand what serious shop buyers pay extra for, and why standard MLS listings accidentally hide those exact specs.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, North Idaho seller representation REALTOR and SRES at BHHS Jacklin Real Estate"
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$40K–$100K+</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Typical AVM Shop Blind Spot
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Heated slab, 400A &amp; 14-ft doors
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">12’ vs. 14’</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Door Clearance Divide
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Decides Class A / 5th-wheel fit
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">Tape + 1080p</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Verified Fit Marketing
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Built for out-of-state cash buyers
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">Appraisal Packet</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Permits &amp; Paired Comps
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Defends shop value at underwriting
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
                Every week I talk with buyers searching our{' '}
                <Link
                  href="/rv-garage-directory"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho Verified RV Garage &amp; Shop Directory
                </Link>{' '}
                because Zillow and Redfin failed them. They own a $180,000 Sprinter conversion, a 25-foot wakeboat with a folding tower, a 42-foot fifth-wheel, or a full woodworking and fabrication setup — and they are ready to pay a decisive premium for a property where everything fits indoors on Day 1 without waiting 14 months for excavation, concrete, and county permits.
              </p>

              <p className="mb-8">
                Yet when I review expired or under-performing shop listings across Rathdrum, Hayden, Dalton Gardens, Post Falls, and Bonner County, I see the same two mistakes over and over: <strong>pricing the property like a tract house plus a shed</strong>, and <strong>burying the shop’s actual engineering inside vague one-line MLS descriptions</strong>. Here is how we fix both on my{' '}
                <Link href="/sellers" className="text-[#8B5416] font-semibold hover:underline">
                  North Idaho seller listings
                </Link>
                .
              </p>

              {/* HTML Comparison Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                What Automated Zestimates Miss vs. What Shop &amp; Acreage Buyers Actually Pay For
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Shop / Acreage Spec</th>
                      <th className="py-3.5 px-4 font-semibold">Why Portal AVMs Miss It</th>
                      <th className="py-3.5 px-4 font-semibold">Real Buyer &amp; Appraisal Impact</th>
                      <th className="py-3.5 px-4 font-semibold">How We Document It Pre-List</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {shopValueMatrix.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#FAF7F2]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.portalBlindSpot}
                        </td>
                        <td className="py-3.5 px-4 text-[#1C1A17] align-top">
                          {row.realBuyerAndAppraisalImpact}
                        </td>
                        <td className="py-3.5 px-4 text-[#8B5416] font-medium align-top">
                          {row.preListingPrep}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section 1: Why $/Sq Ft Fails on Shop Homes */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                1. Why Generic Price-Per-Square-Foot Math Fails on Shop &amp; RV-Bay Homes
              </h2>
              <p className="mb-5">
                Suppose you own a 2,100 sq ft single-level ranch on 2 flat acres on the Rathdrum Prairie or 1.25 acres in Dalton Gardens with a permitted, insulated, gas-heated 36×48 shop, 14-foot overhead doors, 400-amp service, and an RV dump/50-amp hookup. If an agent or algorithm pulls three 2,100 sq ft subdivision homes at $275/sq ft ($577,500) and tacks on a casual “$25,000 garage adjustment,” your list price is broken before the sign goes in the yard.
              </p>
              <p className="mb-6">
                In real life, buyers shopping in 2026–2027 calculate <strong>replacement cost plus time</strong>. Excavation, a 6-inch reinforced slab, engineered North Idaho roof-snow trusses, insulated high-lift doors, subpanel trenching, spray-foam/drywall, and a Modine or mini-split heater easily run <strong>$95,000 to $185,000+</strong> out of pocket — assuming CC&amp;Rs even allow the building. Pairing your home strictly against <strong>closed North Idaho shop-and-acreage sales</strong> (see our{' '}
                <Link
                  href="/articles/selling-a-home-north-idaho-what-your-home-is-worth"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  2026 North Idaho Home Valuation Guide
                </Link>
                ) is the only honest way to establish market value — and to defend that price when the buyer’s appraiser arrives.
              </p>

              {/* Section 2: Why MLS Listings Get Missed */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. How Shop Buyers Actually Search (and Why Untagged MLS Listings Disappear)
              </h2>
              <p className="mb-5">
                When we tested public IDX checkboxes across North Idaho while building our RV directory, selecting generic portal flags like <em>“RV Access”</em> or <em>“3+ Car Garage”</em> routinely returned zero or incomplete matches — because agents had left optional Coeur d’Alene MLS fields unchecked or typed <em>“great shop!”</em> with zero dimensions.
              </p>
              <p className="mb-6">
                Look at the difference real measurements make on active benchmark listings we have filmed on site across Kootenai County:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>44’ 2&quot; Pull-Through Super-Bay vs. Standard 3-Car:</strong> When we tape-measured <code>11530 N. Woolridge Way</code> in Rathdrum’s Atlas @ Trossicks ($756,500 · MLS #26-5259 · <em>Built by Atlas Building Group · Listing courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty</em>), showing the exact <strong>44 ft 2 in interior depth, 13 ft 11 in front clear door, rear pull-through roll-up door, and 22 ft 7 in Crew-Cab side bay</strong> immediately tells a motorhome or wakeboat buyer that both rigs fit side by side.
                </li>
                <li>
                  <strong>35’ 0&quot; vs. 26’ 5&quot; Detached Heated Shops:</strong> In Hayden’s Wyoming Estates, tape-measuring <code>11059 N. Armonia Way</code> (35 ft 0 in clear shop depth · MLS #26-9005) alongside <code>11033 N. Armonia Way</code> (26 ft 5 in clear shop depth · MLS #26-11002 · <em>both built by West Cliff Homes · listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate</em>) with a 24 ft 2 in Sprinter van parked inside proved which bay fits a Sprinter alone versus a Sprinter plus workbench or longer trailer.
                </li>
                <li>
                  <strong>5-Acre Permitted Barndominium / Shouse Scale:</strong> At <code>25817 N. Dickens Rd</code> in Northern Kootenai County ($998,000 · MLS #26-10504 · <em>Listing courtesy of Brad Jordan &amp; Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate</em>), filming the 2,300+ sq ft heated pull-through shop (14×14, 10×14, and rear 8×8 doors) demonstrated scale that 2D listing photos flatten completely.
                </li>
              </ul>

              {/* Section 3: Permits, Shop Apartments, Wells & Septic */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Pre-Listing Due Diligence: Shop Apartments, Permits, Wells &amp; Septic Records
              </h2>
              <p className="mb-5">
                Nothing kills momentum on a $850K–$1.5M acreage escrow faster than an out-of-state buyer discovering during inspection week that a “guest apartment” inside the shop never received a habitable building permit or septic approval. Before we launch your listing under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho Code § 54-2053 accuracy standards
                </a>
                , I help you pull four clean files:
              </p>
              <ol className="list-decimal pl-6 space-y-3 mb-6">
                <li>
                  <strong>Building &amp; Snow-Load Permit History:</strong> In Kootenai County, we pull finaled accessory structure and habitable-space permits from{' '}
                  <a
                    href="https://www.kcgov.us/196/Community-Development"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Kootenai County Community Development
                  </a>{' '}
                  (under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Idaho Code § 39-4116
                  </a>
                  ). In unincorporated Bonner County, we pull your{' '}
                  <a
                    href="https://www.bonnercountyid.gov/departments/Planning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Bonner County Building Location Permit (BLP)
                  </a>{' '}
                  alongside State of Idaho DOPL electrical, plumbing, and HVAC inspection finals.
                </li>
                <li>
                  <strong>Panhandle Health District Septic &amp; Aquifer Packet:</strong> We pull your approved septic permit, as-built drainfield map (so buyers see nobody drove heavy rigs over the drainfield!), and bedroom-capacity approval from{' '}
                  <a
                    href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Panhandle Health District
                  </a>
                  . (See our{' '}
                  <Link
                    href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    ADU &amp; Shop-Apartment 10-Acre Septic Guide
                  </Link>{' '}
                  for why this matters over the Rathdrum Prairie Aquifer.)
                </li>
                <li>
                  <strong>Well Log, Flow Rate &amp; Water Quality:</strong> Having your IDWR well driller’s log (depth, static level, and gallons-per-minute recovery) plus a recent coliform/nitrate test ready on Day 1 builds instant confidence with relocating buyers unfamiliar with private wells.
                </li>
                <li>
                  <strong>Driveway Pinch-Point &amp; Turning-Apron Audit:</strong> As we show in our{' '}
                  <Link
                    href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    RV Driveway Pinch-Point &amp; Eave-Overhang Guide
                  </Link>
                  , measuring gate width, house-eave clearance, and concrete turning pads lets buyers confirm a 40-foot rig actually makes the turn into your bay.
                </li>
              </ol>

              {/* Section 4: Shirin's Launch Playbook */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. How I Market Your Shop, RV-Bay, or Acreage Home to Capture Full Value
              </h2>
              <p className="mb-8">
                When you list your property with me at Berkshire Hathaway HomeServices Jacklin Real Estate, we do far more than upload 25 photos to the MLS. We bring out the tape measure and 4K/1080p 60fps camera rig, document every clearance (door height, clear depth, bay width, ceiling height, slab, amperage, heat source, RV hookups, well GPM, and septic map), spotlight your property inside our top-ranking North Idaho search ecosystem and{' '}
                <Link href="/videos" className="text-[#8B5416] font-semibold hover:underline">
                  @ThisIsNorthIdaho video library
                </Link>
                , and hand the buyer’s appraiser a documented permit-and-paired-comps binder so your negotiated price holds all the way to the closing table.
              </p>

              {/* Seller Valuation Concierge Card (CRITICAL: variant="seller-valuation") */}
              <div className="my-10">
                <HandPickedListCard
                  variant="seller-valuation"
                  sourcePath="/articles/selling-home-with-shop-rv-garage-acreage-north-idaho"
                  defaultArea="Post Falls & Rathdrum"
                  eyebrowOverride="HONEST SHOP, RV-BAY & ACREAGE VALUATION"
                  headlineOverride="Curious What Your North Idaho Home & Shop Would Actually Sell For Today?"
                  subheadOverride="Share your town, approximate acreage, and shop or RV-bay dimensions — I’ll personally pull closed North Idaho shop-and-acreage sales (not generic portal Zestimates) and email you an honest price range with zero pressure."
                />
              </div>

              {/* Sources & Verification Scope */}
              <h2 className="font-cormorant text-2xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Sources &amp; Verification Scope
              </h2>
              <p className="text-sm text-[#66605A] mb-4">
                Statutory, permitting, and septic verification standards checked December 2026 across Idaho Code and Kootenai/Bonner regulatory agencies:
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
                Frequently Asked Questions About Selling a Shop or Acreage Home in North Idaho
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
                  From Shirin · North Idaho Shop &amp; Acreage Listings
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, North Idaho listing agent and SRES"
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
                  Even if you are six to twelve months away from selling, I am happy to walk through your house and shop with you — flagging which small prep items actually pay back at closing and which expensive projects you can skip altogether.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/sellers"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Explore My Full Seller Strategy →
                  </Link>
                  <Link
                    href="/rv-garage-directory"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    See How We Showcase RV &amp; Shop Homes →
                  </Link>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Pre-Listing Shop Value Checklist
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">1. Exact Tape Measurements</p>
                      <p className="text-xs text-[#9A9590]">
                        Clear door height, drywall-to-door depth, width, ceiling &amp; turning pad
                      </p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">2. Power, Heat &amp; Slab Specs</p>
                      <p className="text-xs text-[#9A9590]">
                        200A/400A panel, 50A RV plug, 220V outlets, Modine/mini-split &amp; insulation
                      </p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">3. Permit &amp; Septic File</p>
                      <p className="text-xs text-[#9A9590]">
                        County permit finals, Panhandle Health septic map &amp; IDWR well GPM log
                      </p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">4. Paired Shop Comps</p>
                      <p className="text-xs text-[#9A9590]">
                        Appraiser binder built from real closed shop-home sales (never tract AVMs)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Related Seller &amp; Shop Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/sellers"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        North Idaho Seller Representation Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/rv-garage-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Verified RV Garage &amp; Shop Directory →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/selling-a-home-north-idaho-what-your-home-is-worth"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        What Your North Idaho Home Is Worth (2026) →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/sell-before-holidays-or-wait-until-spring-north-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Sell in Winter vs. Wait Until Spring? →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Barndominiums &amp; Shop-Homes Guide →
                      </Link>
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
