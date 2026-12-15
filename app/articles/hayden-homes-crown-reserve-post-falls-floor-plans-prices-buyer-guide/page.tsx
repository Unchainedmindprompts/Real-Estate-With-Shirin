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
import { BROKERAGE_NAME, EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { IDX_NEW_CONSTRUCTION_POST_FALLS } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/post-falls-prairie.jpg'

const sources = [
  {
    label:
      'Hayden Homes — Crown Reserve Community Floor-Plan Schedule & Quick-Move-In Inventory, Post Falls, ID (checked November–December 2026): 9 single-family 1- and 2-story plans spanning 1,323 to 3,195 sq ft (3–5 beds, 2–3 baths, 2–3 car garages) starting from $414,990 (The Durham), $434,990 (The Jackson), $444,990 (The Edgewood), up to $564,990+ (The Waterbrook), plus preferred-lender rate-buydown and closing-credit promotions',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate (checked November–December 2026): Active and Coming Soon Post Falls new-construction inventory (homes built 2025+) sorted lowest price first',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2085 (Brokerage Representation & Written Agency Disclosure Duties)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2088 (Assigned Agency — Assigning Separate Dedicated Licensees Within a Brokerage to Represent Buyer and Seller Respectively)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
  },
  {
    label:
      'Post Falls School District #273 — Official Attendance Zone & School Directory (Greensferry Elementary, River City Middle School & Post Falls High School serving the N. Spokane St & Poleline Ave corridor)',
    url: 'https://www.pfsd.com/',
  },
  {
    label:
      'City of Post Falls — Municipal Water, Wastewater, Street Snow-Plowing & Building Inspection Services',
    url: 'https://www.postfallsidaho.org/',
  },
  {
    label:
      'Idaho Department of Health and Welfare — Kootenai County EPA Radon Zone 1 Home Testing Guidance for New Construction',
    url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
  },
]

export const metadata: Metadata = {
  title:
    'Hayden Homes at Crown Reserve Post Falls (2026–2027): All 9 Floor Plans, Prices ($414,990+) & Buyer’s Guide',
  description:
    'Local Post Falls REALTOR® & SRES® guide to Hayden Homes at Crown Reserve ($414,990+): compare all 9 floor plans (6 single-level ranchers + 2-story plans up to 3,195 sq ft), alley vs. front-entry lots, backyard inclusions, and rate-buydown math.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Hayden Homes at Crown Reserve Post Falls: All 9 Floor Plans, Single-Level Ranchers & Finished-Price Math',
    description:
      'Why Hayden Homes at Crown Reserve ($414,990+) is Post Falls’ best-value detached 3-to-5 bedroom single-family new build — comparing all 9 blueprints, alley vs. front-entry garages, sod/fence checks & monthly payment math.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-14T19:30:00-08:00',
    modifiedTime: '2026-12-14T19:30:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Post Falls Prairie new-construction neighborhood corridor in Kootenai County, Idaho',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hayden Homes at Crown Reserve Post Falls: All 9 Floor Plans & Prices ($414,990+)',
    description:
      'Compare all 9 Hayden Homes Crown Reserve floor plans (6 single-level ranchers + 2-story layouts up to 3,195 sq ft), alley vs. front-entry garages, yard inclusions & monthly payment math.',
    images: [ogImageUrl],
  },
}

const floorPlanRows = [
  {
    plan: 'The Durham',
    sqft: '1,323 sq ft',
    bedsBaths: '3 bd / 2 ba',
    levels: 'Single-Level Rancher',
    garageStyle: 'Alley-accessed 2-car garage',
    priceNote: 'From $414,990 — lowest-priced detached 3-bed single-family new build in Post Falls',
  },
  {
    plan: 'The Jackson',
    sqft: '1,609 sq ft',
    bedsBaths: '3 bd / 2 ba',
    levels: 'Single-Level Rancher',
    garageStyle: 'Alley-accessed 2-car garage',
    priceNote: 'From $434,990 — adds ~286 sq ft of open living & dining space over the Durham',
  },
  {
    plan: 'The Edgewood',
    sqft: '1,408 sq ft',
    bedsBaths: '3 bd / 2 ba',
    levels: 'Single-Level Rancher',
    garageStyle: 'Front-entry rancher driveway',
    priceNote: 'From $444,990 — lowest-priced traditional front-driveway single-level plan',
  },
  {
    plan: 'The Hudson',
    sqft: '1,574 sq ft',
    bedsBaths: '3 bd / 2 ba',
    levels: 'Single-Level Rancher',
    garageStyle: 'Front-entry open-concept rancher',
    priceNote: 'Verify active lot sheet — mid-sized single-level separation between primary & guest rooms',
  },
  {
    plan: 'The Jordan',
    sqft: '1,621 sq ft',
    bedsBaths: '3 bd / 2.5 ba',
    levels: 'Two-Story',
    garageStyle: 'Alley-accessed 2-car garage',
    priceNote: 'Verify active lot sheet — main-level entertaining floor with all bedrooms upstairs',
  },
  {
    plan: 'The Orchard',
    sqft: '1,800–1,979 sq ft',
    bedsBaths: '3–4 bd / 2 ba',
    levels: 'Single-Level Rancher',
    garageStyle: 'Front-entry (check 2- vs. 3-car lot options)',
    priceNote: 'Verify active lot sheet — flexible den / optional 4th bedroom on one step-free level',
  },
  {
    plan: 'The Snowbrush',
    sqft: '2,046 sq ft',
    bedsBaths: '3–4 bd / 2 ba',
    levels: 'Single-Level Rancher',
    garageStyle: 'Front-entry + covered rear patio',
    priceNote: 'Verify active lot sheet — largest true single-story great-room rancher in the lineup',
  },
  {
    plan: 'The Orchard Encore',
    sqft: '2,258 sq ft',
    bedsBaths: '3–4 bd / 2–3 ba',
    levels: 'Single-Level + Upstairs Bonus Suite',
    garageStyle: 'Front-entry (check 2- vs. 3-car lot options)',
    priceNote: 'Verify active lot sheet — ground-floor daily living + tucked-away upper guest/media room',
  },
  {
    plan: 'The Waterbrook',
    sqft: '3,195 sq ft',
    bedsBaths: '4–5 bd / 2.5–3 ba',
    levels: 'Two-Story Family Plan',
    garageStyle: 'Front-entry oversized family footprint',
    priceNote: 'From $564,990 — flagship 5-bedroom / dual-living-area layout (~$177/sq ft base)',
  },
]

const valueComparisonRows = [
  {
    option: 'Hayden Homes at Crown Reserve ($414,990–$444,990+ Entry Tier)',
    structure: '100% detached single-family home on its own fee-simple Post Falls city lot (zero shared walls)',
    singleLevel: 'Yes — 6 dedicated single-level 3- & 4-bed rancher plans (1,323–2,046 sq ft)',
    paymentAndWarranty:
      'Builder preferred-lender rate buydowns or closing credits + full new-home warranty; verify rear sod/fence per spec sheet',
  },
  {
    option: 'Wildflower Meadows Twins ($375.6K) & Millworx Townhomes ($405K–$420K)',
    structure: 'Attached twin home (1 shared wall) or multi-story live-work townhome',
    singleLevel: 'Wildflower is 2-bed / 1,161 sq ft single-level; Millworx is multi-story',
    paymentAndWarranty:
      'Lowest ticket prices in Post Falls ($39K lower entry on Wildflower), trading detached yard privacy or a 3rd bedroom',
  },
  {
    option: 'North Place ($404K+) & Trutina 55+ ($415K+) Alley Cottages',
    structure: 'Detached cottage footprint starting at 998 sq ft (2 bd / 2 ba Hamilton)',
    singleLevel: 'Yes — compact 998–1,664 sq ft cottages w/ HOA front-lawn & partial snow care',
    paymentAndWarranty:
      'Great lock-and-leave HOA lifestyle; stepping up $11K to Hayden’s $414,990 Durham adds +325 sq ft & a 3rd bedroom',
  },
  {
    option: 'Lennar at Crown Reserve ($420,950–$492,950)',
    structure: 'Detached single-family cottage plans right next door (1,526–2,196 sq ft)',
    singleLevel: 'No — all 5 published Lennar Crown Reserve floor plans are 2-story homes',
    paymentAndWarranty:
      'Bundled interior package + Lennar Mortgage promos; buyers wanting 1-story living pivot to Hayden or Monogram',
  },
  {
    option: 'Older $390,000–$425,000 Post Falls Resale Home (1980s–early 2000s)',
    structure: 'Detached single-family home with established trees and existing fencing',
    singleLevel: 'Limited supply — clean sub-$435K resale ranchers draw rapid multiple offers',
    paymentAndWarranty:
      'Financed at standard market mortgage rates with zero builder rate buydown, plus out-of-pocket reserves for roof, furnace, A/C & windows',
  },
]

const faqs = [
  {
    q: 'Is Hayden Homes at Crown Reserve the lowest-priced detached single-family new build in Post Falls?',
    a: 'Yes. While Post Falls offers lower-priced attached twin homes at Wildflower Meadows ($375,556), compact 998-square-foot 2-bedroom cottages at North Place ($404,000), and townhomes at Millworx ($405,000–$420,000), Hayden Homes’ 3-bedroom, 2-bath, 1,323-square-foot Durham plan starting at $414,990 at Crown Reserve is the lowest-priced stand-alone 3-bedroom single-family new build in Post Falls — with zero shared walls and a full builder warranty.',
  },
  {
    q: 'Which Hayden Homes floor plans at Crown Reserve are single-level ranchers?',
    a: 'Six of Hayden Homes’ nine Crown Reserve floor plans are true single-level ranchers: The Durham (1,323 sq ft, from $414,990), The Edgewood (1,408 sq ft, from $444,990), The Hudson (1,574 sq ft), The Jackson (1,609 sq ft, from $434,990), The Orchard (1,800–1,979 sq ft with an optional 4th bedroom), and The Snowbrush (2,046 sq ft). A seventh plan, The Orchard Encore (2,258 sq ft), keeps 100% of daily living on the ground floor while adding an upstairs bonus suite for guests or hobbies.',
  },
  {
    q: 'What is the difference between alley-accessed and front-entry lots at Crown Reserve?',
    a: 'Alley-accessed plans — The Durham, The Jackson, and the two-story Jordan — place your 2-car garage on a paved rear lane so your front porch faces a quiet, car-free sidewalk streetscape. Front-entry plans — The Edgewood, The Hudson, The Orchard, The Snowbrush, The Orchard Encore, and The Waterbrook — give you a traditional street-facing driveway apron (and open up 3-car garage options on select lots). If you own a longer pickup truck or host frequent driveway guests, I always recommend walking both lot styles in person.',
  },
  {
    q: 'Can a brand-new $415K–$445K Crown Reserve home really have a lower monthly payment than a $395K older resale?',
    a: 'Often, yes — when a standing quick-move-in home qualifies for a builder-funded mortgage rate buydown. A permanent 1.0% to 1.5% interest-rate reduction funded through Hayden Homes’ preferred-lender incentive on a $425,000 new home frequently produces a lower monthly principal-and-interest payment than borrowing on a $395,000 resale at full market rates, while sparing you surprise $12,000 roof or furnace replacements in years one through five. Always compare the preferred lender’s full Loan Estimate and APR side by side against an independent local lender.',
  },
  {
    q: 'Are backyard sod, sprinklers, fencing, and A/C included in Hayden Homes’ base price at Crown Reserve?',
    a: 'Front-yard landscaping is typically standard, whereas backyard sod, rear irrigation zones, perimeter vinyl or cedar fencing, window blinds, and central A/C vary between a to-be-built base price and a completed quick-move-in spec sheet. Before you compare a $414,990 or $444,990 Crown Reserve home against Lennar next door or Monogram’s $559,999 turnkey fenced park enclave, I pull the exact lot-specific inclusion addendum in writing so there are zero post-closing budget surprises.',
  },
  {
    q: 'How does buyer representation work when touring Hayden Homes at Crown Reserve?',
    a: 'Hayden Homes at Crown Reserve is listed locally through Berkshire Hathaway HomeServices Jacklin Real Estate, where the on-site community listing team represents the builder (the seller) under Idaho Code § 54-2085. When you reach out to me before your first model-home visit or online sign-up, Idaho’s Assigned Agency statute (Idaho Code § 54-2088) allows a separate, dedicated BHHS Jacklin agent — me — to be assigned exclusively to your side as your buyer’s agent, guiding your floor-plan and lot choice, finished-cost math, lender comparison, and independent pre-closing and radon inspections.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Hayden Homes at Crown Reserve Post Falls (2026–2027): All 9 Floor Plans, Prices ($414,990+) & Buyer’s Guide',
  description:
    'Comprehensive Post Falls buyer’s guide to Hayden Homes at Crown Reserve ($414,990+): comparing all 9 floor plans (6 single-level ranchers + 2-story plans up to 3,195 sq ft), alley vs. front-entry garages, backyard inclusions, monthly payment math, and Idaho Assigned Agency representation.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-14T19:30:00-08:00',
  dateModified: '2026-12-14T19:30:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'Hayden Homes Crown Reserve Post Falls',
    'Crown Reserve Post Falls floor plans',
    'affordable single family new construction Post Falls Idaho',
    'single level new construction under 450K Post Falls',
    'Durham Jackson Edgewood Waterbrook Hayden Homes Post Falls',
  ],
  articleSection: 'New Construction',
  wordCount: 2850,
  about: [placeStub('postFalls'), placeStub('kootenai')],
  spatialCoverage: placeStub('postFalls'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('rathdrum'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Hayden Homes',
      url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
    },
    {
      '@type': 'Place',
      name: 'Crown Reserve, Post Falls, Idaho',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2085 — Brokerage Representation & Agency Disclosure',
      legislationIdentifier: 'Idaho Code § 54-2085',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2088 — Assigned Agency Representation',
      legislationIdentifier: 'Idaho Code § 54-2088',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Post Falls School District 273',
      url: 'https://www.pfsd.com/',
      sameAs: 'https://en.wikipedia.org/wiki/Post_Falls_School_District',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Post Falls',
      url: 'https://www.postfallsidaho.org/',
      sameAs: 'https://en.wikipedia.org/wiki/Post_Falls,_Idaho',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Department of Health and Welfare',
      url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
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
      name: 'Hayden Homes at Crown Reserve Post Falls Guide',
      item: articleUrl,
    },
  ],
}

export default function HaydenHomesCrownReservePostFallsGuidePage() {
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
            <Link href="/new-construction-directory" className="hover:text-[#8B5416] transition-colors">
              New Construction Directory
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Hayden Homes at Crown Reserve</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Post Falls Builder &amp; Floor-Plan Guide · SRES® Single-Level Notes
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">13 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Hayden Homes at Crown Reserve in Post Falls, Idaho: All 9 Floor Plans, Prices ($414,990+) &amp; Local Buyer’s Guide
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            When local families, Spokane commuters, or 55+ downsizers ask me where to find a <strong>brand-new, stand-alone 3-to-5 bedroom house with its own yard and garage in Post Falls without crossing $500,000</strong>,{' '}
            <a
              href="https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8B5416] font-semibold hover:underline"
            >
              Hayden Homes at Crown Reserve
            </a>{' '}
            is almost always our first benchmark stop. Represented locally through {BROKERAGE_NAME} on flat Rathdrum Prairie streets off N. Spokane Street and Poleline Avenue, it pairs six true single-level rancher blueprints and spacious two-story family plans (up to 3,195 sq ft) with builder rate-buydown options that frequently beat the monthly payment on an older resale home.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, Post Falls resident REALTOR and SRES at BHHS Jacklin Real Estate"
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
                  Post Falls Resident · REALTOR® &amp; SRES® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/new-construction-directory#hayden-homes-crown-reserve-post-falls"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Compare All 12 North Idaho New Builds →
              </Link>
              <a
                href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                37 Live Post Falls 2025+ Builds ↗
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$414,990+</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Detached 3-Bed Start
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Zero shared walls · Full warranty
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">9 Floor Plans</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                6 Single-Level Ranchers
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                1,323 to 3,195 sq ft (3–5 beds)
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">~40 in/yr</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Flat Prairie Snow Band
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                6–8 min to I-90 · ~25–30 min Spokane
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">§ 54-2088</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Dedicated Buyer Agent
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Connect before Visit #1
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article + Sticky Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.78]">
              <p className="mb-6">
                Living right here in{' '}
                <Link href="/areas/post-falls-idaho" className="text-[#8B5416] font-semibold hover:underline">
                  Post Falls
                </Link>
                , I spend a lot of time walking construction phases along the Prairie Avenue and Poleline corridor so buyers don’t have to guess from brochure renderings. One confusion comes up all the time: buyers see three builders inside{' '}
                <Link
                  href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  Crown Reserve (Hayden Homes, Lennar, and Monogram Homes)
                </Link>{' '}
                and assume all three build the same kind of house.
              </p>

              <p className="mb-8">
                In reality, <strong>Hayden Homes occupies the sweet spot that is hardest to find anywhere else in Kootenai County</strong>: true stand-alone, detached 3-to-5 bedroom single-family homes starting in the low-$400Ks — with <em>both</em> single-level ranchers (which Lennar’s 2-story-only Crown Reserve cottage lineup does not offer) and oversized 5-bedroom two-story plans up to 3,195 square feet. Below is my complete floor-by-floor breakdown, honest finished-price math, and how to tour smart.
              </p>

              {/* Section 1: 9-Plan Matrix */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                1. All 9 Hayden Homes Floor Plans at Crown Reserve Compared Side by Side
              </h2>

              <p className="mb-5">
                Rather than clicking through nine separate tabs on a phone screen, use this single table to compare square footage, bedroom/bath count, single-level vs. two-story layout, and alley-load vs. front-entry garage orientation across Hayden Homes’ published Crown Reserve collection:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Floor Plan</th>
                      <th className="py-3.5 px-3.5 font-semibold">Sq Ft</th>
                      <th className="py-3.5 px-3.5 font-semibold">Beds / Baths</th>
                      <th className="py-3.5 px-3.5 font-semibold">Layout</th>
                      <th className="py-3.5 px-3.5 font-semibold">Garage Access</th>
                      <th className="py-3.5 px-4 font-semibold">Verified Price &amp; Fit Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {floorPlanRows.map((row, idx) => (
                      <tr
                        key={row.plan}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.plan}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#1C1A17] whitespace-nowrap align-top">
                          {row.sqft}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] whitespace-nowrap align-top">
                          {row.bedsBaths}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.levels}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">
                          {row.garageStyle}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.priceNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-xs text-[#66605A] px-4 py-3 bg-[#F5EFE6] border-t border-[#E8DDD0]">
                  Checked against{' '}
                  <a
                    href="https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline"
                  >
                    Hayden Homes’ Crown Reserve Post Falls schedule
                  </a>{' '}
                  (Nov–Dec 2026). Builder base prices, active quick-move-in spec counts, lot premiums, and lender promotions shift regularly — always confirm the exact homesite sheet in writing before signing.
                </p>
              </div>

              <p className="mb-6">
                Three quick SRES® and family floor-plan takeaways stand out when you walk these plans in person:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">The Sub-$450K Single-Level Trio (Durham, Jackson &amp; Edgewood):</strong> If you want zero interior stairs under $450,000, compare the 1,323 sq ft <strong>Durham ($414,990+)</strong> and 1,609 sq ft <strong>Jackson ($434,990+)</strong> — both with rear-alley garages — against the 1,408 sq ft <strong>Edgewood ($444,990+)</strong>, which switches to a classic street-facing driveway.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Spacious Ranchers With Flex Offices (Hudson, Orchard, Snowbrush &amp; Orchard Encore):</strong> Working from home or hosting grandkids? The <strong>Orchard (1,800–1,979 sq ft)</strong> and <strong>Snowbrush (2,046 sq ft)</strong> stretch out single-story great rooms and optional 4th-bedroom/office wings, while the <strong>Orchard Encore (2,258 sq ft)</strong> keeps your primary suite, kitchen, and laundry on the ground floor and tucks a private bonus suite upstairs.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">High-Square-Footage Value (The Waterbrook at 3,195 Sq Ft):</strong> Starting around <strong>$564,990</strong> (~$177/sq ft base), the 4-to-5 bedroom Waterbrook delivers one of the lowest price-per-square-foot footprints for larger households anywhere in North Idaho.
                </li>
              </ul>

              {/* Section 2: Detached Single-Family Value & Monthly-Payment Math */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. Honest Value &amp; Monthly-Payment Math: Crown Reserve vs. Twins, Cottages &amp; Older Resales
              </h2>

              <p className="mb-5">
                Let’s be crystal clear with the numbers: Crown Reserve is <em>not</em> the lowest sticker price of any new roof in Post Falls — our{' '}
                <Link
                  href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Sub-$425K Post Falls New Construction Guide
                </Link>{' '}
                documents $375,556 attached twin homes at Wildflower Meadows, $404,000 998-sq-ft 2-bedroom cottages at North Place, and $405,000–$420,000 townhomes at Millworx. Where Hayden Homes at Crown Reserve wins is as <strong>Post Falls and North Idaho’s best-value detached 3-to-5 bedroom single-family home</strong>:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[660px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A] w-[24%]">Post Falls Option</th>
                      <th className="py-3.5 px-3.5 font-semibold w-[25%]">Structure &amp; Privacy</th>
                      <th className="py-3.5 px-3.5 font-semibold w-[24%]">Single-Level 3-Bed Fit</th>
                      <th className="py-3.5 px-4 font-semibold w-[27%]">Payment, Warranty &amp; Cash Math</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {valueComparisonRows.map((row, idx) => (
                      <tr
                        key={row.option}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.option}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.structure}</td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">{row.singleLevel}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.paymentAndWarranty}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-8">
                Here is the monthly-payment math many first-time and relocating buyers overlook when browsing $385,000 to $415,000 older resale homes in Post Falls: on an older 1994 ranch, you pay standard market mortgage interest rates <em>and</em> need cash set aside for an aging roof, furnace, water heater, or windows. On eligible standing quick-move-in homes at Crown Reserve, Hayden Homes’ promotional financing events (such as its published <em>Unwrap Your Savings</em> preferred-lender rate buydowns or closing-cost credits up to $20,000 on select homes) can drop your monthly principal-and-interest payment <strong>below</strong> what an older $390,000 resale costs per month — while putting every roof shingle, HVAC system, and appliance under a brand-new builder warranty. (Want to compare Coeur d’Alene city limits too? See our on-site tour of{' '}
                <Link
                  href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  $449,995 in-town Coeur d’Alene 2-car-garage builds at Pinewood
                </Link>
                .)
              </p>

              {/* Inline Concierge Card — Exactly 1 Per Article */}
              <HandPickedListCard
                variant="new-construction"
                sourcePath="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide"
                defaultArea="Post Falls & Rathdrum"
                eyebrowOverride="FRIENDLY LOCAL GUIDANCE · CROWN RESERVE POST FALLS"
                headlineOverride="Curious Which Crown Reserve Homes Are Move-In Ready (& What’s Included on Each Lot)?"
                subheadOverride="Share your move window and budget below — I’ll personally email the current Hayden Homes quick-move-in sheets, confirm which lots include rear sod, fencing, or A/C, and run the real monthly payment math with zero pressure or obligation."
              />

              {/* Section 3: Alley-Load vs. Front-Entry, Garage Fit & Backyard Inclusions */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Alley-Load vs. Front-Entry Garages, Pickup-Truck Fit &amp; Backyard Inclusions
              </h2>

              <p className="mb-5">
                Before picking a lot on a colored site map, walk through three practical checks that make daily life in Post Falls much smoother:
              </p>

              <ol className="list-decimal pl-6 space-y-4 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">Alley-Accessed Streetscape vs. Front-Entry Driveway Apron:</strong> Alley-accessed homes (Durham, Jackson, Jordan) create charming front porches facing pedestrian sidewalks and keep garage doors out of sight — ideal if you have two daily commuters that park cleanly inside the garage. If you have teenage drivers, frequent overnight guests, or a full-size pickup you occasionally park on your own driveway apron, a front-entry plan (Edgewood, Hudson, Orchard, Snowbrush, Orchard Encore, or Waterbrook) gives you full two-to-three-lane driveway depth right out front.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Measure Real Drywall-to-Door Garage Depth for Trucks &amp; Gear:</strong> A modern short-bed Crew-Cab pickup (F-150, Silverado, Ram, or Tundra) measures roughly 19 ft 4 in bumper to bumper. Standard 20-foot production bays fit crossovers and mid-size SUVs easily, whereas Crew-Cab owners should check specific 3-car tandem/extended bays or let me put a tape measure inside the exact spec home before you write an offer. (Need a true 12-to-14-foot tall RV or boat door? Jump over to Monogram’s 32-ft RV-bay option in Crown Reserve’s park enclave or browse my{' '}
                  <Link
                    href="/rv-garage-directory"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Verified North Idaho RV Garage &amp; Shop Directory
                  </Link>
                  .)
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Line-Item Rear Sod, Sprinklers, Fencing &amp; Blinds Per Spec Sheet:</strong> Production base prices typically include front-yard landscaping while leaving backyard sod, rear irrigation zones, perimeter vinyl/cedar fencing, window blinds, washer/dryer, or refrigerator as optional addenda — though select completed quick-move-in specs bundle extra features to attract 30-day buyers. Pair our{' '}
                  <Link
                    href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    Post Falls Builder Base-Price &amp; Backyard Cost Checklist
                  </Link>{' '}
                  with the exact lot sheet so you compare finished apples to finished apples.
                </li>
              </ol>

              {/* Section 4: Neighborhood Corridor, Snow, Commute & Schools */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. Daily Life at Crown Reserve: Flat Prairie Snow, I-90 Commutes &amp; Post Falls Schools
              </h2>

              <p className="mb-5">
                Crown Reserve sits in north-central Post Falls near <strong>North Spokane Street and Poleline Avenue</strong>, connected to full{' '}
                <a
                  href="https://www.postfallsidaho.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  City of Post Falls municipal water, sewer, and plowed grid streets
                </a>
                . For out-of-state buyers comparing North Idaho towns, that geography solves three everyday concerns at once:
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">Lightest Valley Snow Band in Kootenai County (~40 Inches/Year):</strong> Flat Rathdrum Prairie elevation avoids steep shaded hillside driveways and averages roughly 20 to 25 fewer inches of annual snow than Sandpoint — a major reason downsizers comparing our{' '}
                  <Link
                    href="/55-plus-single-level-directory"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    55+ &amp; Single-Level Homes Directory
                  </Link>{' '}
                  love north-central Post Falls (just pay attention to south-facing vs. north-facing driveway sun melt when picking your lot!).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Fast I-90, Medical &amp; Airport Access:</strong> You are roughly <strong>6 to 8 minutes</strong> straight south on N. Spokane Street to Interstate 90, <strong>5 to 8 minutes</strong> from physician-owned Northwest Specialty Hospital, <strong>12 to 15 minutes</strong> east to Coeur d’Alene and Kootenai Health’s Level II Trauma Center, and <strong>25 to 35 minutes</strong> west on flat I-90 to downtown Spokane and Spokane International Airport (GEG).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Post Falls School District #273 Attendance Corridor:</strong> Crown Reserve sits inside{' '}
                  <a
                    href="https://www.pfsd.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Post Falls School District #273
                  </a>{' '}
                  (served along the north Spokane St / Poleline corridor by <strong>Greensferry Elementary</strong>, <strong>River City Middle School</strong>, and <strong>Post Falls High School</strong> — always verify parcel-specific enrollment boundaries directly with PFSD #273 prior to closing). Compare neighboring Montrose, North Place, and Foxtail in my{' '}
                  <Link
                    href="/articles/best-neighborhoods-post-falls-idaho-buyer-guide"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    Best Neighborhoods in Post Falls Buyer’s Guide
                  </Link>
                  .
                </li>
              </ul>

              {/* Section 5: Classy BHHS Jacklin & Idaho Code § 54-2088 Role Clarity */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                5. How Dedicated Buyer Representation Works at Crown Reserve (Idaho Code § 54-2085 &amp; § 54-2088)
              </h2>

              <p className="mb-5">
                Because Hayden Homes at Crown Reserve is listed locally through <strong>{BROKERAGE_NAME}</strong>, buyers sometimes wonder how representation works when they tour the model home. Idaho law makes the roles wonderfully clear and buyer-friendly:
              </p>

              <p className="mb-5">
                Under{' '}
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Idaho Code § 54-2085
                </a>
                , the on-site community listing agents staffing a model home represent the builder (the seller). When you reach out to me <strong>before</strong> signing in at the model desk or submitting an online builder inquiry, Idaho’s Assigned Agency statute (
                <a
                  href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Idaho Code § 54-2088
                </a>
                ) allows our brokerage to assign a separate, dedicated REALTOR® — me — exclusively to represent <strong>you as the buyer</strong>.
              </p>

              <p className="mb-8">
                Having your own dedicated buyer’s agent assigned to your corner does not raise the builder’s base price by a single dollar, and asking me an initial question never locks you into an agency contract. What it gives you is someone walking lots with you in winter snow, comparing Hayden Homes side by side against Lennar, Monogram, Greenstone, and resale comps, reviewing your lender’s full APR sheet against builder buydown terms, and scheduling independent pre-closing structural inspections plus{' '}
                <a
                  href="https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Kootenai County EPA Zone 1 radon testing
                </a>{' '}
                before you pick up your keys.
              </p>

              {/* Visible FAQs (100% Word-for-Word FAQPage Parity) */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions: Hayden Homes at Crown Reserve Post Falls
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
                Primary Sources &amp; Verification Scope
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
              <p className="text-xs text-[#66605A] leading-relaxed">
                Published December 14, 2026 by Shirin Abplanalp, licensed REALTOR® ({LICENSE_SHORT_LABEL}) &amp; Certified SRES® with {BROKERAGE_NAME}. Floor-plan dimensions, bedroom counts, starting base prices, quick-move-in availability, and promotional financing examples reflect Hayden Homes’ published Crown Reserve Post Falls schedules and Coeur d’Alene MLS checks as dated above and are subject to change without notice. Confirm all lot-specific inclusions, CC&amp;Rs, school attendance boundaries, and lender APR/closing terms in writing prior to signing a purchase agreement.
              </p>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                    Crown Reserve Quick Snapshot
                  </p>
                  <div className="space-y-3 text-xs font-dm-sans">
                    <div className="border-b border-[#2C2A27] pb-2.5">
                      <p className="text-[#FAF7F1] font-semibold">Entry Single-Level Ranchers</p>
                      <p className="text-[#9A9590] mt-0.5">
                        Durham (1,323 sf · $414,990+) · Jackson (1,609 sf · $434,990+) · Edgewood (1,408 sf · $444,990+)
                      </p>
                    </div>
                    <div className="border-b border-[#2C2A27] pb-2.5">
                      <p className="text-[#FAF7F1] font-semibold">Larger Ranchers &amp; Bonus Plans</p>
                      <p className="text-[#9A9590] mt-0.5">
                        Hudson (1,574 sf) · Orchard (1,800–1,979 sf) · Snowbrush (2,046 sf) · Orchard Encore (2,258 sf)
                      </p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Two-Story Layouts</p>
                      <p className="text-[#9A9590] mt-0.5">
                        Jordan (1,621 sf · 3 bd / 2.5 ba) · Waterbrook (3,195 sf · 4–5 bd · from $564,990)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    Your Post Falls Buyer’s Agent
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
                    Post Falls Resident · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
                  </p>
                  <a
                    href="#hand-picked-list"
                    className="block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-4 transition-colors mb-3"
                  >
                    Ask About Active Crown Reserve Homes ↓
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
                    Connected Post Falls Guides
                  </p>
                  <div className="space-y-4">
                    <Link
                      href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                      className="block group"
                    >
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        Crown Reserve: Hayden vs. Lennar vs. Monogram →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Compare all 3 builders inside Crown Reserve side by side
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/new-construction-directory" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          North Idaho New Construction &amp; 10-Builder Directory →
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          All 12 audited specs ($375.6K–$1.46M) across 5 towns
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          What Post Falls Builders Exclude From Base Price
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Sod, sprinklers, fencing, blinds &amp; finished-cost worksheet
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          New Construction Under $425K in Post Falls
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Wildflower Meadows twins, North Place cottages &amp; Millworx
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/post-falls-idaho/new-construction" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Post Falls 10-Subdivision New Construction Hub
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Every active &amp; upcoming Post Falls builder community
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
