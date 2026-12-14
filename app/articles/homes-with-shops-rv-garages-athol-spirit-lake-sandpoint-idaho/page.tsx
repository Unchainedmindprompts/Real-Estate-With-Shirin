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
import { LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import {
  IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE,
  IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE,
  IDX_SHOP_LOT_CANDIDATES_SANDPOINT,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/community-atlas/sandpoint-idaho.webp'

const sources = [
  {
    label:
      'Bonner County Planning Department — Building Location Permits (BLP) & Bonner County Revised Code Title 11 (BCRC 11-101 to 11-104 & 11-219, checked December 2026): unincorporated Bonner County has had no adopted structural building codes since 1997; non-habitable detached accessory structures <= 400 sq ft (no sewage) are BLP-exempt (setbacks still apply), structures > 400 sq ft to <= 1,080 sq ft (no sewage) require a Small Structure Permit, and shops > 1,080 sq ft or with plumbing/ADU space require a full BLP',
    url: 'https://www.bonnercountyid.gov/departments/Planning',
  },
  {
    label:
      'State of Idaho Division of Occupational and Professional Licenses (DOPL, checked December 2026): state-level electrical, plumbing, and HVAC permits and inspections apply to residential shops and outbuildings even in unincorporated counties without structural building codes',
    url: 'https://dopl.idaho.gov/',
  },
  {
    label:
      'Kootenai County Community Development & Remington Water District (checked December 2026): unincorporated Kootenai County (Athol, Spirit Lake) requires full structural building permits over 200 sq ft and parcel-specific snow-load engineering; Remington Water District serves northern Kootenai tracts between Athol and Spirit Lake',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Panhandle Health District — Septic Permits & Reserve Drainfield Standards for Kootenai and Bonner Counties (checked December 2026): shop slabs, pole buildings, and RV pads cannot encroach on primary septic drainfields or required 100% replacement areas, and adding a shop bathroom or ADU requires septic capacity approval',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Idaho Department of Water Resources (IDWR) — Well Construction & Driller Well Log Database (checked December 2026): public parcel and section well logs showing static water depth and GPM yield across northern Kootenai and Bonner Counties',
    url: 'https://idwr.idaho.gov/wells/',
  },
  {
    label:
      'Coeur d’Alene & Selkirk MLS via BHHS Jacklin Real Estate live search check (checked November 30, 2026): Active + Coming Soon single-family homes returned 221 results on 0.50+ acres in Bonner County ($225,000+), 7 results on 0.25+ acres in Sandpoint ($429,000–$4.75M), and 259 results on 0.50+ acres across Kootenai County',
    url: IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE,
  },
]

export const metadata: Metadata = {
  title:
    'Homes with Shops & RV Garages in Athol, Spirit Lake, Sagle & Sandpoint, ID (2026 Guide)',
  description:
    'Buying a 1–10 acre timbered shop-home along Highway 95 North? Compare Athol, Spirit Lake, Sagle, and Sandpoint — including Bonner County’s Building Location Permit rules vs. Kootenai structural snow-load codes, gable RV doors, and 400A/well utilities.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Homes with Shops & RV Garages in Athol, Spirit Lake, Sagle & Sandpoint, ID (2026 Guide)',
    description:
      '1–10 acre pole barns, heated stick-frame shops, Bonner County BLP permit rules (400 / 1,080 sq ft thresholds), and heavy snow-load checks from Athol to Sandpoint.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-11-30T00:00:00-08:00',
    modifiedTime: '2026-11-30T00:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const corridorSubmarkets = [
  {
    pocket: 'Athol & Farragut / Bayview Corridor (Northern Kootenai)',
    typicalAcreage: '1 – 5+ ac flat timbered prairie & state-park corridor',
    typicalSetup: '30×40 to 40×60 insulated pole barns & stick-frame RV/boat shops near Farragut ramps',
    waterAndPower: 'Remington Water District on select tracts vs. deep private wells; Avista / KEC power',
    permitRegime: 'Full Kootenai County structural building permit (>200 sq ft) + engineered snow load',
  },
  {
    pocket: 'Spirit Lake, Twin Lakes & Blanchard (Hwy 41 / Hwy 54 West)',
    typicalAcreage: '1 – 10 ac pine-forested benches & Hoodoo Valley meadows',
    typicalSetup: 'Multi-bay workshops, shouses / shop-with-ADU builds & equipment barns',
    waterAndPower: 'City water in Spirit Lake core; 300–600+ ft rural wells & propane outside town',
    permitRegime: 'Splits right down the Kootenai (Spirit Lake) / Bonner (Blanchard) county line',
  },
  {
    pocket: 'Sagle, Careywood & Cocolalla (South Bonner · US-95)',
    typicalAcreage: '2 – 10+ ac wooded acreage 5–15 min south of Long Bridge',
    typicalSetup: '36×48 & 40×60 Lake Pend Oreille boat/RV barns, guest-quarters shops & hobby farms',
    waterAndPower: 'Private wells, septic, Northern Lights co-op or Avista electric, bulk propane',
    permitRegime: 'Unincorporated Bonner County BLP (no county structural code since 1997) + ID DOPL trades',
  },
  {
    pocket: 'Sandpoint, Ponderay & Selle Valley (Central/North Bonner)',
    typicalAcreage: '0.25 ac in-town infill to 5–20 ac Selle Valley meadows',
    typicalSetup: 'In-town alley carriage/gear bays vs. heavy-snow-engineered Selle Valley timber shops',
    waterAndPower: 'Municipal water/sewer inside city limits; private wells & septic in Selle Valley',
    permitRegime: 'Full structural code inside Sandpoint/Ponderay city limits; BLP in rural Bonner',
  },
]

const permitComparisonRows = [
  {
    check: 'Structural Framing & Snow-Load Code Enforcement',
    kootenai:
      'Enforced countywide (>200 sq ft): Kootenai County reviews plans & inspects footings, framing, and UI snow-load zone compliance.',
    bonnerUninc:
      'NOT enforced by county since 1997: Bonner County does not inspect structural framing or truss snow ratings (buyer must verify independently!).',
    sandpointCity:
      'Enforced inside municipal limits: City of Sandpoint & Ponderay require full structural building permits and snow-load plan review.',
  },
  {
    check: 'County Location / Zoning Permit Thresholds (Verified Nov 30, 2026)',
    kootenai:
      '<= 200 sq ft detached 1-story non-habitable shed exempt from building permit (zoning setbacks still apply); > 200 sq ft requires full building permit.',
    bonnerUninc:
      'BCRC Title 11: <= 400 sq ft (no sewage) BLP-exempt; > 400 to <= 1,080 sq ft (no sewage) requires Small Structure Permit; > 1,080 sq ft or any plumbing/ADU requires full Building Location Permit (BLP).',
    sandpointCity:
      'Municipal building + zoning review required for residential garages, carriage houses, and shops over 200 sq ft.',
  },
  {
    check: 'Electrical, Plumbing & HVAC Permits',
    kootenai: 'Permitted & inspected (Kootenai County / State of Idaho DOPL depending on jurisdiction).',
    bonnerUninc:
      'MANDATORY via State of Idaho (DOPL): electrical subpanels, 50A RV outlets, gas/propane heaters, and shop baths still require state trade permits.',
    sandpointCity: 'Full municipal / state trade permits and inspections required.',
  },
  {
    check: 'Shoreline & Impervious-Surface Traps',
    kootenai: 'Shoreline management buffers around Spirit Lake, Twin Lakes & Fernan.',
    bonnerUninc:
      '40-ft minimum shoreline setback; within 200 ft of high water, total impervious surface (roofs + driveways) capped at 35% (or 52.5% if all structures sit >= 75 ft back).',
    sandpointCity: 'Strict municipal lot-coverage, alley-setback, and stormwater retention rules.',
  },
]

const faqs = [
  {
    q: 'Does Bonner County require a building permit to build a shop or RV garage in Sagle or rural Sandpoint?',
    a: 'Unincorporated Bonner County has not enforced adopted structural building codes since 1997, so the county does not inspect framing or truss engineering — BUT it DOES require location permitting under Bonner County Revised Code Title 11 (verified on bonnercountyid.gov November 30, 2026). Specifically: detached non-habitable accessory structures up to 400 sq ft (with no sewage utilities) are exempt from a Building Location Permit (setbacks still apply); detached non-habitable shops over 400 sq ft up to 1,080 sq ft (with no sewage) require a Small Structure Permit; and any shop over 1,080 sq ft — or any shop of any size with plumbing or ADU living space — requires a full Building Location Permit (BLP). In addition, electrical, plumbing, and HVAC work still requires State of Idaho (DOPL) permits, Panhandle Health permits any septic connection, and incorporated cities like Sandpoint and Ponderay enforce full structural building codes.',
  },
  {
    q: 'Why is buying an existing pole barn or shop in unincorporated Bonner County risky without a structural inspection?',
    a: 'Because unincorporated Bonner County hasn’t inspected structural framing since 1997, two identical-looking 36×48 pole barns in Sagle or Blanchard can have wildly different bones. One owner may have ordered engineered 80-psf roof trusses, Perma-Column concrete post bases, and a 6-inch reinforced slab; another may have built an unengineered shed roof with untreated posts set directly in damp soil that will rot or sag under heavy wet February snow. Always hire an inspector (or structural engineer on large spans) to check stamped truss plates inside the rafters, post-to-concrete uplift brackets, header sizing over 12-to-14-foot RV doors, and State of Idaho electrical/plumbing permit stickers inside the subpanel.',
  },
  {
    q: 'Why should tall RV garage doors face the gable end instead of the eave side in Sandpoint, Sagle, and Spirit Lake?',
    a: 'Snow-shed physics. From Athol and Spirit Lake north through Sagle and Sandpoint (~60–65+ inches of valley snow and far heavier higher-elevation snow packs), metal shop roofs shed entire multi-ton sheets of snow off the eaves whenever afternoon sun warms the panels. If your 14-foot RV door or walk-in man-door sits under the eave side, a single roof slide buries the threshold in a 3-to-5-foot wall of compacted ice that can crush door panels or trap your tractor inside. Orienting overhead doors on the gable end keeps roof avalanches safely off the side walls.',
  },
  {
    q: 'How do Athol and Spirit Lake differ from Sagle and Sandpoint for shop-home buyers?',
    a: 'Athol and Spirit Lake sit in northern Kootenai County (where Kootenai County enforces full structural building permits and engineered snow-load reviews on shops over 200 sq ft), keeping you 20 to 30 minutes from Coeur d’Alene and Hayden and minutes from Farragut State Park’s deep-water Lake Pend Oreille boat launch at Buttonhook Bay. Crossing north into Bonner County (Cocolalla, Sagle, Sandpoint) shifts your town anchor to Sandpoint, Lake Pend Oreille marinas, and Schweitzer Mountain Resort, lowers effective county property tax rates slightly, increases winter snowfall, and moves rural parcels under Bonner County’s BLP system.',
  },
  {
    q: 'What water, well, and power specs should I check on 1–10 acre shop properties north of Highway 54?',
    a: 'Check three rural infrastructure items before contingencies expire: (1) Water source — parts of the Athol prairie connect to the Remington Water District (which must sign off if you plumb a shop sink or bath), whereas Hoodoo Valley, Spirit Lake acreage, and Sagle rely on private wells that can range from 250 to 600+ feet deep with low-yield recovery requiring a 1,500–2,500 gallon cistern; (2) Electrical service — verify whether the transformer and meter base deliver 200A or 320A/400A split service (100A–200A dedicated to the shop for welders, lifts, air compressors, and a 50A RV shore pedestal); and (3) Shop heat — natural gas rarely reaches rural 5-acre parcels, so confirm buried/leased propane tank capacity (500–1,000 gal) for overhead radiant tube heat or hydronic slab tubing.',
  },
  {
    q: 'Can I live in an RV or build a "shouse" / shop-with-ADU while building on North Idaho land?',
    a: 'Rules vary sharply by county, city, and private road CC&Rs. Even on unrestricted rural acreage in Kootenai or Bonner County, any shop apartment, barndominium ("shouse"), or long-term RV hookup triggers Panhandle Health District septic permitting (sized by total bedroom count across main house + ADU), potable water verification, county BLP or building/addressing permits for emergency fire access, and explicit lender/insurer underwriting rules. Always verify recorded CC&Rs — many rural 5-acre subdivisions allow detached shops but still prohibit permanent RV occupancy or living solely in a shop past a 12-to-24-month active construction window.',
  },
]

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Homes with Shops & RV Garages in Athol, Spirit Lake, Sagle & Sandpoint, ID (2026 Buyer’s Guide)',
  description:
    'Buying a 1–10 acre timbered shop-home along Highway 95 North? Compare Athol, Spirit Lake, Sagle, and Sandpoint — including Bonner County’s Building Location Permit rules vs. Kootenai structural snow-load codes, gable RV doors, and 400A/well utilities.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1400,
    height: 1050,
    caption:
      'Lake Pend Oreille shoreline and forested mountains at Sandpoint, Idaho — northern anchor of the US-95 shop-home and acreage corridor.',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-11-30T00:00:00-08:00',
  dateModified: '2026-11-30T00:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'homes with shop Athol Idaho',
    'RV garage homes Spirit Lake ID',
    'homes with shop Sandpoint Idaho',
    'Sagle Bonner County shop homes',
    'building a shop in Bonner County Idaho BLP',
    'pole barn snow load North Idaho',
  ],
  articleSection: 'Buyer Resources',
  wordCount: 2500,
  about: [
    placeStub('sandpoint'),
    placeStub('bonner'),
    {
      '@type': 'City',
      name: 'Athol',
      sameAs: 'https://en.wikipedia.org/wiki/Athol,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
    {
      '@type': 'City',
      name: 'Spirit Lake',
      sameAs: 'https://en.wikipedia.org/wiki/Spirit_Lake,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
    {
      '@type': 'Place',
      name: 'Sagle, Idaho',
      sameAs: 'https://en.wikipedia.org/wiki/Sagle,_Idaho',
      containedInPlace: placeStub('bonner'),
    },
  ],
  spatialCoverage: [placeStub('kootenai'), placeStub('bonner')],
  mentions: [
    placeStub('sandpoint'),
    placeStub('bonner'),
    placeStub('kootenai'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    {
      '@type': 'GovernmentOrganization',
      name: 'Bonner County Planning Department',
      url: 'https://www.bonnercountyid.gov/departments/Planning',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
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
      name: 'Idaho Department of Water Resources (IDWR)',
      url: 'https://idwr.idaho.gov/wells/',
    },
    {
      '@type': 'Place',
      name: 'Lake Pend Oreille',
      sameAs: 'https://en.wikipedia.org/wiki/Lake_Pend_Oreille',
    },
    {
      '@type': 'Place',
      name: 'Farragut State Park',
      sameAs: 'https://en.wikipedia.org/wiki/Farragut_State_Park',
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
      name: 'Homes with Shops & RV Garages in Athol, Spirit Lake, Sagle & Sandpoint',
      item: articleUrl,
    },
  ],
}

export default function ShopsAndRvGaragesHwy95NorthPage() {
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
            <Link href="/areas/bonner-county" className="hover:text-[#8B5416] transition-colors">
              Bonner County
            </Link>
            <span className="mx-2">·</span>
            <Link href="/areas/sandpoint-idaho" className="hover:text-[#8B5416] transition-colors">
              Sandpoint
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Hwy 95 North Shops &amp; RV Garages</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              North Idaho RV Garage &amp; Shop Series · Corridor 3 of 3
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">13 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-[#66605A] text-xs font-dm-sans">Verified November 30, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Homes with Shops &amp; RV Garages in Athol, Spirit Lake, Sagle &amp; Sandpoint: 1–10
            Acre Timbered Lots, Snow Loads &amp; Bonner County Permit Rules
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Drive north past Highway 54 on US-95 and the North Idaho shop conversation changes
            completely. Quarter-acre subdivision RV bays give way to{' '}
            <strong>1-to-10-acre timbered parcels</strong>, <code>40×60</code> insulated pole barns,
            shop-with-ADU setups, and deep-water Lake Pend Oreille boat storage — and crossing the{' '}
            <strong>Kootenai–Bonner County line</strong> flips the structural building-permit rulebook
            upside down.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, licensed REALTOR serving Kootenai and Bonner Counties at BHHS Jacklin Real Estate"
              className="w-10 h-10 rounded-full object-cover"
              width={40}
              height={40}
              sizes="40px"
            />
            <div>
              <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
              <p className="font-dm-sans text-xs text-[#66605A]">
                Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">221 Homes</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Bonner 0.50+ Ac Active SFH
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Live MLS check · Nov 30, 2026
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">400 / 1,080</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Bonner Sq Ft Permit Tiers
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                BCRC 11-103 &amp; 11-104 BLP rules
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">60–100+ psf</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Northern Snow-Load Reality
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Verify stamped trusses on resales
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">320–400A</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Target Acreage Power
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                200A house + 100–200A shop + 50A RV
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
              {/* Sandpoint / Lake Pend Oreille Feature Photo */}
              <figure className="mb-8 border border-[#E8DDD0] bg-[#F5EFE6] overflow-hidden rounded-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/community-atlas/sandpoint-idaho.webp"
                    alt="Lake Pend Oreille shoreline and forested mountains at Sandpoint, Idaho along the Highway 95 North acreage and shop corridor"
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                    priority
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-[#66605A] border-t border-[#E8DDD0]">
                  From Farragut State Park at the southern tip of Lake Pend Oreille north through
                  Cocolalla, Sagle, and{' '}
                  <Link href="/areas/sandpoint-idaho" className="text-[#8B5416] hover:underline">
                    Sandpoint
                  </Link>
                  , four-season boating, tractor snow removal, and winter RV protection make a serious
                  insulated shop part of everyday infrastructure.
                </figcaption>
              </figure>

              <p className="mb-6">
                If your dream North Idaho setup isn’t a 0.20-acre suburban RV garage — if you want{' '}
                <strong>2 to 10 acres in the pines</strong>, a heated <code>36×48</code> or{' '}
                <code>40×60</code> shop with a two-post lift, dry winter storage for a 26-foot cabin
                cruiser or fifth-wheel, and room to stack firewood and park a cab tractor — your
                search almost inevitably leads up <strong>US-95 and Highway 41 North</strong> through{' '}
                <strong>Athol</strong>, <strong>Spirit Lake</strong>, <strong>Blanchard</strong>,{' '}
                <strong>Sagle</strong>, and{' '}
                <Link
                  href="/areas/sandpoint-idaho"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Sandpoint
                </Link>
                .
              </p>

              <p className="mb-10">
                Checked live on our MLS feed on <strong>November 30, 2026</strong>,{' '}
                <Link
                  href="/areas/bonner-county"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Bonner County
                </Link>{' '}
                alone carried <strong>221 active single-family listings on 0.50+ acres</strong> (with
                only <strong>7 listings on 0.25+ acres inside Sandpoint city limits</strong>, $429,000
                to $4.75M), alongside <strong>259 half-acre-plus listings across Kootenai County</strong>.
                Here is what separates the northern timber belt from our{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                  className="text-[#8B5416] hover:underline"
                >
                  Post Falls &amp; Rathdrum Prairie guide
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                  className="text-[#8B5416] hover:underline"
                >
                  Coeur d’Alene, Dalton Gardens &amp; Hayden guide
                </Link>{' '}
                — starting with the county-line permit rule that catches out-of-state buyers off guard
                every week.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                1. Highway 95 North Submarkets: Athol vs. Spirit Lake vs. Sagle vs. Sandpoint
              </h2>

              <p className="mb-6">
                Portals treat “northern acreage” as one big blur, yet each town along the 40-mile run
                between Hayden and Sandpoint trades off commute distance, terrain flatness, water
                depth, and winter snowpack differently:
              </p>

              {/* Table 1: Hwy 95 North Submarket Matrix */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Highway 95 &amp; Hwy 41 North Shop-Home Corridors Compared (2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Corridor Pocket</th>
                        <th className="py-3 px-4 font-semibold">Typical Parcel</th>
                        <th className="py-3 px-4 font-semibold">Dominant Shop Archetype</th>
                        <th className="py-3 px-4 font-semibold">Water &amp; Power Profile</th>
                        <th className="py-3 px-4 font-semibold">Permit Jurisdiction</th>
                      </tr>
                    </thead>
                    <tbody>
                      {corridorSubmarkets.map((row, idx) => (
                        <tr
                          key={row.pocket}
                          className={
                            idx % 2 === 0
                              ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                              : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                          }
                        >
                          <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">{row.pocket}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.typicalAcreage}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.typicalSetup}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.waterAndPower}</td>
                          <td className="py-3.5 px-4 font-semibold text-[#8B5416]">
                            {row.permitRegime}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <HandPickedListCard
                variant="rv-shop"
                sourcePath="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                defaultArea="Athol, Spirit Lake & Sandpoint"
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. The #1 Buyer Blind Spot Crossing the Kootenai–Bonner County Line (Permits &amp;
                1997 Building Code Reality)
              </h2>

              <p className="mb-6">
                Just north of Athol and Spirit Lake, US-95 and Highway 41 cross out of{' '}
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
                (Cocolalla, Careywood, Blanchard,{' '}
                <Link
                  href="/articles/priest-river-idaho-real-estate-guide"
                  className="text-[#8B5416] hover:underline"
                >
                  Priest River
                </Link>
                , Sagle, and rural Sandpoint). That invisible line changes how every detached shop on
                the market was permitted and built:
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">
                    Unincorporated Kootenai County (Athol &amp; rural Spirit Lake):
                  </strong>{' '}
                  Enforces full residential structural building codes on any shop over{' '}
                  <strong>200 square feet</strong>, including plan review and parcel-specific snow-load
                  engineering (Zones A, B, and C derived from the University of Idaho’s ground/roof
                  snow-load study, where high-snow Zone C requires an Idaho-licensed professional
                  engineer’s stamp).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Unincorporated Bonner County (Sagle, Blanchard, Cocolalla, Selle Valley):
                  </strong>{' '}
                  Has <strong>not</strong> had adopted county-wide structural building codes since{' '}
                  <strong>1997</strong>. Instead, Bonner County Planning regulates structure placement,
                  setbacks, floodplain, and stormwater under{' '}
                  <strong>Bonner County Revised Code (BCRC) Title 11</strong> via{' '}
                  <strong>Building Location Permits (BLPs)</strong>: detached non-habitable accessory
                  structures <strong>up to 400 sq ft</strong> (with no sewage utilities) are BLP-exempt
                  (though Title 12 setbacks still apply); non-habitable shops{' '}
                  <strong>over 400 sq ft up to 1,080 sq ft</strong> (no sewage) require a{' '}
                  <strong>Small Structure Permit</strong>; and any shop{' '}
                  <strong>over 1,080 sq ft</strong> — or any structure with plumbing/sewage utilities or
                  habitable ADU quarters — requires a{' '}
                  <a
                    href="https://www.bonnercountyid.gov/departments/Planning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    full Bonner County Building Location Permit
                  </a>{' '}
                  (if
                  you are planning a heated shop with living quarters or a detached guest casita for
                  family, see our{' '}
                  <Link
                    href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    North Idaho ADU, Guest House &amp; Shop-Apartment Guide
                  </Link>{' '}
                  comparing Kootenai County’s 10-acre aquifer septic rule against off-aquifer timbered
                  parcels).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    What IS still inspected in rural Bonner County (and inside Sandpoint city limits):
                  </strong>{' '}
                  First, incorporated cities such as the <strong>City of Sandpoint</strong> and{' '}
                  <strong>City of Ponderay</strong> DO enforce full municipal structural building codes.
                  Second, even on unrestricted unincorporated Sagle or Blanchard acreage, the{' '}
                  <a
                    href="https://dopl.idaho.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    State of Idaho (DOPL)
                  </a>{' '}
                  still permits and inspects{' '}
                  <strong>electrical, plumbing, and HVAC</strong> installations, and{' '}
                  <a
                    href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Panhandle Health District
                  </a>{' '}
                  regulates every septic hookup!
                </li>
              </ul>

              {/* Table 2: County-Line Permit & Snow-Load Matrix */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Kootenai vs. Unincorporated Bonner vs. City of Sandpoint: Shop Permit Matrix
                    (Verified Nov 30, 2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Regulatory Check</th>
                        <th className="py-3 px-4 font-semibold">Kootenai (Athol / Spirit Lk)</th>
                        <th className="py-3 px-4 font-semibold">Unincorporated Bonner (Sagle)</th>
                        <th className="py-3 px-4 font-semibold">City of Sandpoint / Ponderay</th>
                      </tr>
                    </thead>
                    <tbody>
                      {permitComparisonRows.map((row, idx) => (
                        <tr
                          key={row.check}
                          className={
                            idx % 2 === 0
                              ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                              : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                          }
                        >
                          <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">{row.check}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.kootenai}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.bonnerUninc}</td>
                          <td className="py-3.5 px-4 text-[#5C5650]">{row.sandpointCity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Snow-Load Engineering, Post Rot &amp; Gable-End RV Doors
              </h2>

              <p className="mb-6">
                As detailed in our{' '}
                <Link
                  href="/articles/north-idaho-microclimates-rathdrum-prairie-sandpoint-snow"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  North Idaho snow &amp; microclimates guide
                </Link>
                , winter snowfall climbs steadily as you head north: from ~40 inches on the Post Falls
                Prairie to ~55–65+ inches in Spirit Lake, Sagle, and Sandpoint — and far heavier wet
                snow loads on surrounding benches toward Schweitzer and the Selkirk foothills (`60 to
                100+ psf` roof-snow zones). When touring an existing shop in unincorporated Bonner
                County, never judge the building by fresh exterior steel siding alone. Check four
                structural details inside:
              </p>

              <div className="my-8 p-6 bg-[#1C1A17] rounded-sm space-y-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                  4 Heavy-Snow Shop Checks for Resale Buyers (Athol to Sandpoint)
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    1. Gable-End vs. Eave-Side Overhead Doors:
                  </strong>{' '}
                  A steep metal shop roof sheds multi-ton avalanches off its long eaves whenever winter
                  sun warms the panels. If a 12- or 14-foot RV door sits on the{' '}
                  <strong>eave side</strong> instead of the <strong>gable end</strong>, one roof slide
                  packs a 4-foot-high glacier of solid ice across your door threshold — trapping your
                  snowplow tractor inside or bowing lower door panels inward.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    2. Stamped Roof Trusses vs. Site-Built Rafters:
                  </strong>{' '}
                  Shine a flashlight onto the bottom chords of the shop trusses before ceiling tin goes
                  up (or inspect via the attic hatch). Look for engineered truss-manufacturer spec
                  sheets or stamped gusset plates rated for local North Idaho snow loads rather than
                  undersized mail-order Sun Belt carport kits.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    3. Post-Frame Ground Contact vs. Concrete Pier / Perma-Column Bases:
                  </strong>{' '}
                  Traditional pole barns sink wood columns directly into post holes; if drainage is poor
                  during spring snowmelt, untreated or nicked posts rot at grade 15–20 years in.
                  Concrete stem walls, wet-set steel brackets, or Perma-Column precast bases keep structural
                  wood completely above wet soil and concrete moisture.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">
                    4. State of Idaho (DOPL) Green/Orange Sticker Inside the Subpanel:
                  </strong>{' '}
                  Open the shop electrical panel door. Even in unincorporated Bonner County, an approved
                  State of Idaho electrical inspection sticker confirms a licensed inspector signed off
                  on wire gauge, grounding rods, and 50A RV / 240V welder circuits — critical for
                  homeowners insurance underwriting.
                </p>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. Rural Shop Utilities: 400A Split Service, Deep Wells, Propane &amp; Shoreline Caps
              </h2>

              <p className="mb-6">
                If you are buying raw land or an older acreage homestead planning to build a dream
                40×60 shop (see our full{' '}
                <Link
                  href="/articles/buying-land-north-idaho-cost-per-acre-perc-power-access"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  North Idaho land, perc, power &amp; access guide
                </Link>
                ), budget and verify four rural utility realities early:
              </p>

              <ol className="list-decimal pl-6 space-y-3 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">320A / 400A Class Meter Pedestals:</strong>{' '}
                  All-electric rural homes (heat pump, electric range, deep well pump, hot tub) quickly
                  saturate a standard 200-amp panel before you ever turn on a two-post lift, 80-gallon
                  air compressor, MIG welder, or 50-amp motorhome shore cord. Check whether the
                  utility transformer (Avista, Kootenai Electric Cooperative, or Northern Lights Inc.)
                  supports a 320A/400A split-lug pedestal feeding 200A to the house and 100A–200A to
                  the shop.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Remington Water District vs. Deep Hoodoo / Sagle Wells:
                  </strong>{' '}
                  Select tracts around Athol connect to the <strong>Remington Water District</strong>{' '}
                  (which requires district sign-off before plumbing a shop bath or frost-free hydrant).
                  Outside water districts in Spirit Lake, Blanchard, and Sagle, static water tables vary
                  dramatically — neighbor well logs on the{' '}
                  <a
                    href="https://idwr.idaho.gov/wells/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Department of Water Resources (IDWR) well database
                  </a>{' '}
                  can shift from 180 feet at 20 GPM to 550+ feet at 3 GPM requiring an indoor
                  cistern and booster pump.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Propane Radiant Tube &amp; Slab Heat:</strong>{' '}
                  Natural gas lines stop near town edges. Most serious northern shops heat via a
                  dedicated 500-to-1,000-gallon buried or leased propane tank feeding either an
                  overhead infrared radiant tube heater (which warms concrete and tools rather than just
                  ceiling air when a 14-foot door opens) or PEX hydronic tubing poured inside an
                  insulated slab.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Waterfront &amp; Near-Lake 200-Foot Shoreland Caps:
                  </strong>{' '}
                  Planning a boat barn on a Lake Pend Oreille, Pend Oreille River, or Spirit Lake
                  parcel? In Bonner County, no structure may sit within <strong>40 feet</strong> of the
                  shoreline without a variance, and within <strong>200 feet</strong> of the high-water
                  mark total impervious surfaces (house roof + shop roof + driveway) are generally
                  capped at <strong>35%</strong> (rising to <strong>52.5%</strong> only if all
                  structures stay at least 75 feet back from the water).
                </li>
              </ol>

              {/* 3-Corridor Series Navigator Block */}
              <div className="my-10 p-6 bg-[#F5EFE6] border-2 border-[#C4842A]/45 rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                  North Idaho RV Garage &amp; Shop Series — Compare All 3 Corridors
                </p>
                <h3 className="font-cormorant text-2xl text-[#1C1A17] font-semibold mb-4">
                  Want closer-in commuter access or lighter winter snow? Compare the southern corridors:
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
                      ~40 in snow, 25–35 min to Spokane/GEG &amp; verified builder shop lots ($539,999+).
                    </p>
                  </Link>
                  <Link
                    href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                    className="block p-4 bg-white border border-[#E8DDD0] hover:border-[#8B5416] transition-colors"
                  >
                    <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                      Corridor 2 · Central Lakes &amp; US-95
                    </p>
                    <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                      Coeur d’Alene, Dalton Gardens &amp; Hayden Shop Guide →
                    </p>
                    <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                      1–2.5 acre close-in Dalton Gardens shop tracts &amp; Hayden Lake wakeboat bays.
                    </p>
                  </Link>
                </div>
                <div className="mt-4 pt-4 border-t border-[#E8DDD0] flex flex-wrap items-center justify-between gap-3">
                  <p className="font-dm-sans text-xs text-[#5C5650]">
                    Comparing acreage aprons vs. suburban side yards? Read{' '}
                    <Link
                      href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                      className="font-semibold text-[#8B5416] underline underline-offset-2"
                    >
                      Side-Yard Pinch Points, Eave Overhangs &amp; Turning Math →
                    </Link>{' '}
                    or open the full directory:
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
                Published and verified November 30, 2026. County ordinances (including Bonner County
                Revised Code Title 11 &amp; Title 12 and Kootenai County Land Use Code), snow-load
                design maps, water-district hookup moratoria, and MLS listing counts change over time;
                always verify parcel-specific permits, setbacks, well logs, septic records, and
                structural engineering with county/state agencies and qualified inspectors prior to
                closing. General real estate education only — not structural engineering or legal
                advice.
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
                  Custom Athol, Spirit Lake, Sagle &amp; Sandpoint Shop-Home Search
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, Kootenai and Bonner County REALTOR"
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
                      Licensed REALTOR® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#C4BDB4] leading-relaxed mb-6">
                  Tell me your target acreage, shop dimensions, boat/RV height, and how close you want
                  to stay to Sandpoint or Coeur d’Alene. I’ll pull a custom MLS remarks search across
                  northern Kootenai and Bonner Counties — and help you check BLP records, DOPL trade
                  stickers, well logs, and snow-shed orientation before you fly in.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Send Shirin Your Acreage &amp; Shop Specs
                  </Link>
                  <a
                    href={IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Bonner 0.5+ Ac Homes (221) ↗
                  </a>
                  <a
                    href={IDX_SHOP_LOT_CANDIDATES_SANDPOINT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Sandpoint 0.25+ Ac Homes (7) ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Hwy 95 North Permit &amp; Snow Cheat Sheet
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Kootenai (Athol / Spirit Lk)',
                        val: 'Full structural + snow-load permit > 200 sq ft',
                      },
                      {
                        label: 'Bonner <= 400 sq ft (No Sewage)',
                        val: 'BLP-exempt under BCRC 11-103 (setbacks apply)',
                      },
                      {
                        label: 'Bonner 401 – 1,080 sq ft',
                        val: 'Small Structure Permit required (BCRC 11-104)',
                      },
                      {
                        label: 'Bonner > 1,080 sq ft or Plumbed',
                        val: 'Full Building Location Permit (BLP) required',
                      },
                      {
                        label: 'Electrical / Plumbing / HVAC',
                        val: 'State of Idaho (DOPL) trade permits required',
                      },
                      {
                        label: 'RV Door Orientation',
                        val: 'Gable end — never under metal roof eaves',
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
                      href={IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center bg-[#C4842A] hover:bg-[#A96F1F] text-[#1C1A17] font-dm-sans font-semibold text-xs uppercase tracking-wider py-2.5 px-4 transition-colors"
                    >
                      Browse Bonner 0.5+ Ac (221) ↗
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
                    3-Corridor Series &amp; Bonner Guides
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
                        Prairie RV-bay new builds, 12–14 ft doors &amp; Spokane commute
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Corridor 2: CdA, Dalton Gardens &amp; Hayden
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          1–2.5 acre close-in shop tracts &amp; Hayden Lake wakeboat bays
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/sandpoint-idaho" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Sandpoint &amp; Lake Pend Oreille Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Neighborhoods, Schweitzer ski access &amp; four-season living
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/bonner-county" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Bonner County Real Estate Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Sagle, Dover, Hope, shoreline rules &amp; property taxes
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/buying-land-north-idaho-cost-per-acre-perc-power-access"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Buying Land in North Idaho (2026)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Perc tests, well depths, easements &amp; power extension costs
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
