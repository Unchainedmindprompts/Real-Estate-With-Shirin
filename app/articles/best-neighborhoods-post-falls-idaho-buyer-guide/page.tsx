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
import { IDX_NEW_CONSTRUCTION_POST_FALLS, IDX_SEARCH_BY_AREA } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/best-neighborhoods-post-falls-idaho-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/post-falls-prairie.jpg'

const sources = [
  {
    label:
      'City of Post Falls — Parks, Q’emiln Park, Centennial Trail & Community Planning Resources (checked December 2026): official municipal guide to Post Falls riverfront parks, trail connections, and residential corridors',
    url: 'https://www.postfalls.gov/departments/parks-recreation/',
  },
  {
    label:
      'Post Falls School District 273 — Attendance Boundaries & Schools Overview (checked December 2026): public school district serving Montrose, Crown Reserve, North Place, Foxtail, and Post Falls residential corridors',
    url: 'https://www.pfsd.com/',
  },
  {
    label:
      'Greenstone Homes — Trutina at North Place (55+), North Place & Montrose Post Falls Communities (checked December 2026): single-level cottages, 55+ active-adult enclave ($415,000–$527,000), and Montrose 60-acre park & 5+ mile trail master plan ($404,000–$558,000)',
    url: 'https://greenstonehomes.com/community/trutina-at-north-place',
  },
  {
    label:
      'Hayden Homes & Lennar — Crown Reserve Post Falls New Construction Releases (checked December 2026): multi-builder Prairie Avenue corridor spanning Hayden Homes ($414,990+), Lennar 2-story cottages ($420,950–$492,950), and Monogram Homes’ turnkey sod/fence/32-ft RV park enclave ($559,999–$629,999)',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls',
  },
  {
    label:
      'Northwest Specialty Hospital — 1593 E Polston Ave, Post Falls Surgical & Open-MRI Campus (checked December 2026): in-town surgical hospital 5–10 minutes from Prairie Avenue neighborhoods and 15 minutes west of Kootenai Health Trauma II',
    url: 'https://northwestspecialtyhospital.com/imaging',
  },
  {
    label:
      'Idaho State Tax Commission — Homeowner’s Property Tax Exemption under Idaho Code § 63-602G (checked December 2026): exempts 50% of assessed value up to $125,000 on an owner-occupied primary residence and up to one acre',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/exemption/',
  },
]

export const metadata: Metadata = {
  title:
    'Best Neighborhoods in Post Falls, Idaho (2026 Buyer’s Guide): Montrose, North Place & Trutina 55+, Crown Reserve & Foxtail',
  description:
    'Local Post Falls REALTOR® & SRES® Shirin Abplanalp compares 6 Post Falls neighborhoods side by side: Montrose trails, North Place & Trutina 55+ ($404K–$527K), Crown Reserve (Hayden, Lennar & Monogram 32-ft RV), Foxtail & The Parkllyn, Spokane Riverfront, and Spokane commuter pockets.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Best Neighborhoods in Post Falls, Idaho (2026): Montrose, Trutina 55+, Crown Reserve, Foxtail & Riverfront Compared',
    description:
      'From $375,556 single-level twins and $415K Trutina 55+ cottages to Monogram’s 32-ft RV park enclave and Spokane Riverfront — how Post Falls neighborhoods actually live day to day.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-14T12:00:00-08:00',
    modifiedTime: '2026-12-14T14:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Post Falls, Idaho residential streets and Rathdrum Prairie mountain backdrop',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Neighborhoods in Post Falls, Idaho (2026 Buyer’s Guide)',
    description:
      'Compare Montrose, North Place & Trutina 55+, Crown Reserve, Foxtail & The Parkllyn, Riverside Harbor, and West Post Falls commuter corridors.',
    images: [ogImageUrl],
  },
}

const postFallsMatrix = [
  {
    corridor: 'Montrose (Central-West Trail Master Plan)',
    priceBand: '$450,641 – $695K',
    buildersAndHomes: 'Greenstone Clearwater ranchers ($497K–$558K), Viking Towne specs ($450.6K+) & resales',
    yardAndHoa: '60 acres of parks + 5+ miles of paved trails toward Centennial Trail; standard subdivision HOA',
    commuteAndFit: '~25–30 min to Spokane / GEG · ~12 min to CdA; flat daily walking & cycling',
  },
  {
    corridor: 'North Place & Trutina 55+ (+ Syringa Gardens 55+)',
    priceBand: '$404,000 – $568,617',
    buildersAndHomes: 'All-ages North Place ($404K+), age-qualified Trutina 55+ ($415K–$527K) & Syringa resales',
    yardAndHoa: 'Cottage/55+ HOAs cover lawn & snow triggers; adjacent to Prairie Falls Golf Club',
    commuteAndFit: '5–8 min to Northwest Specialty Hospital; top 55+ & low-upkeep single-level hub',
  },
  {
    corridor: 'Crown Reserve (North Spokane St / Prairie Ave)',
    priceBand: '$414,990 – $629,999+',
    buildersAndHomes: 'Hayden Homes ($414.9K+), Lennar 2-story ($420.9K–$493K) & Monogram Park Enclave ($560K+)',
    yardAndHoa: 'Monogram includes full sod, sprinklers, vinyl fence & optional 32-ft RV bay; verify base specs on others',
    commuteAndFit: 'Central Post Falls grid; 3 separate builder sales offices (register before Visit #1!)',
  },
  {
    corridor: 'Foxtail, The Parkllyn & East Hwy 41 Corridor',
    priceBand: '$468,900 – $1,002,880',
    buildersAndHomes: 'Architerra Homes Debut, Iconic & Signature ranches and 2-stories + Fieldstone/Tullamore resales',
    yardAndHoa: 'Pocket parks & greenbelts; Millsap Landing nearby offers attached tall RV-bay specs ($659K+)',
    commuteAndFit: 'Fastest 10–12 min East I-90 hop to Kootenai Health (CdA) & Hwy 41 shopping',
  },
  {
    corridor: 'Riverside Harbor & Spokane River South Side',
    priceBand: '$585K interior – $2.58M+ waterfront',
    buildersAndHomes: 'Established custom riverfront estates, boat-slip homes & mature-tree south-side pockets',
    yardAndHoa: 'Varies by riverfront plat; check dock/shoreline rules & Black Bay / Q’emiln Park proximity',
    commuteAndFit: 'Direct boating east into Lake Coeur d’Alene + Centennial Trail & Q’emiln bluffs',
  },
  {
    corridor: 'West Post Falls & State-Line Spokane Commuter Pockets',
    priceBand: '$375,556 twins – $640K resales',
    buildersAndHomes: 'Wildflower Meadows twins ($375.6K), Pleasant View / Beck Rd subdivisions & resales',
    yardAndHoa: 'Verify zero-lot-line party-wall covenants on twins vs. standard single-family HOA rules',
    commuteAndFit: '20–28 min flat I-90 run to Liberty Lake, Spokane Valley, Downtown Spokane & GEG',
  },
]

const faqs = [
  {
    q: 'Why do so many North Idaho buyers end up choosing Post Falls over Coeur d’Alene or Spokane?',
    a: 'I live here in Post Falls myself after moving my family up from Bend, Oregon, and the reason comes down to everyday geometry. Post Falls sits on the flattest, driest southern edge of the Rathdrum Prairie (~40 inches of annual valley snow vs. ~60–65+ inches in Sandpoint), puts you 10 minutes west of Lake Coeur d’Alene and Kootenai Health, and keeps Spokane Valley, Liberty Lake, and Spokane International Airport (GEG) 20 to 32 minutes west on flat Interstate 90 — all while offering brand-new homes starting at $375,556 to $440,000 where comparable Coeur d’Alene single-family lots start much higher.',
  },
  {
    q: 'How do Montrose, North Place, and Trutina 55+ differ if Greenstone Homes builds in all three?',
    a: 'All three are Greenstone communities in Post Falls, yet they serve three different lifestyles and budgets. Montrose is an all-ages master plan built around 60 acres of parks and 5+ miles of paved trails linking toward the Centennial Trail, featuring larger front-entry 2-car Clearwater ranchers ($497,000–$558,000) alongside Viking specs ($450,641+). North Place is an all-ages pocket near Prairie Falls Golf Club offering compact alley-load single-level cottages starting at $404,000. Trutina at North Place is the gated, age-qualified 55+ enclave next door ($415,000–$527,000 for ownership homes) adding peer social programming, a planned Future Lodge, and HOA front/alley lawn and snow-trigger maintenance.',
  },
  {
    q: 'What is the biggest mistake buyers make in Crown Reserve in Post Falls?',
    a: 'Assuming all three builders inside Crown Reserve include the same yard package or floor-plan styles. Lennar’s Cottage Collection ($420,950–$492,950) is 100% two-story homes; Hayden Homes ($414,990+) mixes 1- and 2-story plans where rear sod, sprinklers, and fencing must be verified per spec contract; and Monogram Homes’ 19-lot Park Enclave ($559,999–$629,999) bundles full front/back sod, underground sprinklers, white vinyl fencing, and an optional 32-foot RV bay into the purchase price. Also remember: Hayden, Lennar, and Monogram run three separate model registration desks, so contact me before walking into any of them on Visit #1.',
  },
  {
    q: 'Which Post Falls neighborhoods are best if one spouse commutes to Spokane or flies out of GEG often?',
    a: 'West and central-west Post Falls pockets near the Pleasant View Road, Beck Road, Spokane Street, and Greensferry I-90 interchanges shave 10 to 15 minutes off every round-trip commute compared with northern Hayden or east Coeur d’Alene. Montrose, Wildflower Meadows (N Wilhelm Way), river-corridor streets near Seltice Way, and west Prairie Avenue subdivisions typically reach Liberty Lake in 10–12 minutes, Spokane Valley hospitals/employers in 18–22 minutes, and Spokane International Airport (GEG) terminals in 28–34 minutes.',
  },
  {
    q: 'Where can I keep an RV, Sprinter van, or boat in Post Falls without breaking HOA rules?',
    a: 'Standard Post Falls subdivision HOAs restrict driveway RV or boat parking to 24–72 hours for loading. If you want city-sewer convenience with indoor rig storage, focus on two verified Post Falls pockets: Monogram Homes’ Park Enclave inside Crown Reserve (which offers an integrated 32-foot RV garage option on landscaped single-level ranchers) and Millsap Landing (where active specs like 2655 N Neptune St feature tall attached RV bays around $659,000). For detached 30×40 to 40×60 heated shops without HOA clocks, look on the unincorporated North Prairie edge between Post Falls and Rathdrum.',
  },
  {
    q: 'Which school district and hospitals serve Post Falls neighborhoods?',
    a: 'Almost all in-town Post Falls neighborhoods fall inside Post Falls School District 273 (while select northern prairie parcels cross into Lakeland Joint School District 272 — always verify by parcel address). For medical care, physician-owned Northwest Specialty Hospital sits right in Post Falls at 1593 E Polston Ave (orthopedics, spine, surgery, and North Idaho’s only open MRI), while Kootenai Health’s 330-bed ACS Level II Trauma Center sits 12 to 15 minutes east in Coeur d’Alene.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Best Neighborhoods in Post Falls, Idaho (2026 Buyer’s Guide): Montrose, North Place & Trutina 55+, Crown Reserve & Foxtail',
  description:
    'Neighborhood-by-neighborhood buyer’s guide to Post Falls, Idaho comparing Montrose, North Place & Trutina 55+, Crown Reserve, Foxtail & The Parkllyn, Riverside Harbor / Spokane River South Side, and West Post Falls Spokane commuter corridors.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-14T12:00:00-08:00',
  dateModified: '2026-12-14T14:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'best neighborhoods in Post Falls Idaho',
    'Post Falls Idaho neighborhoods guide',
    'Montrose vs Crown Reserve vs North Place Post Falls',
    'Trutina 55+ Post Falls',
    'Foxtail and The Parkllyn Post Falls',
    'commuting from Post Falls to Spokane',
  ],
  articleSection: 'Relocation & Towns',
  wordCount: 2800,
  about: [placeStub('postFalls'), placeStub('kootenai')],
  spatialCoverage: placeStub('postFalls'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('rathdrum'),
    placeStub('kootenai'),
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Post Falls Parks & Recreation',
      url: 'https://www.postfalls.gov/departments/parks-recreation/',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Post Falls School District 273',
      url: 'https://www.pfsd.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes — Montrose, North Place & Trutina 55+',
      url: 'https://greenstonehomes.com/community/trutina-at-north-place',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Hayden Homes — Crown Reserve Post Falls',
      url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls',
    },
    {
      '@type': 'Hospital',
      name: 'Northwest Specialty Hospital',
      url: 'https://northwestspecialtyhospital.com/imaging',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-602G — Homeowner’s Property Tax Exemption ($125,000 Cap)',
      legislationIdentifier: 'Idaho Code § 63-602G',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH6/SECT63-602G/',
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
      name: 'Best Neighborhoods in Post Falls, Idaho',
      item: articleUrl,
    },
  ],
}

export default function BestNeighborhoodsPostFallsGuidePage() {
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
            <Link href="/areas/post-falls-idaho" className="hover:text-[#8B5416] transition-colors">
              Post Falls Hub
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Post Falls Neighborhoods</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Post Falls Resident Field Guide · Neighborhood Comparison
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">14 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Best Neighborhoods in Post Falls, Idaho (2026): Comparing Montrose, Trutina 55+, Crown Reserve, Foxtail &amp; the River
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Post Falls is my home base — it is where my family put down roots after we moved up from Bend, Oregon, and where I tour subdivisions, measure garage bays, and walk riverfront streets almost every day. Because Zillow lumps every home in <code>83854</code> together, buyers routinely miss that crossing one street in Post Falls changes whether backyard sod and fencing are included, whether an HOA clears your snow, or how fast you reach Spokane International Airport. Here is my honest, corridor-by-corridor guide to Post Falls.
          </p>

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
                Post Falls Resident · Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate ·{' '}
                {LICENSE_SHORT_LABEL}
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$375.6K+</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Brand-New Entry Point
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                37 live 2025+ Post Falls builds
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">~40 in/yr</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Flat Prairie Snowfall
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Mildest winter grid in Kootenai
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">25–32 Min</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Spokane &amp; GEG Airport
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                10 min east to Coeur d’Alene
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">6 Corridors</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Trails · 55+ · RV · River
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Post Falls School District #273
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
                Whether you are comparing{' '}
                <Link href="/areas/post-falls-idaho" className="text-[#8B5416] font-semibold hover:underline">
                  Post Falls
                </Link>{' '}
                against{' '}
                <Link
                  href="/articles/best-neighborhoods-coeur-dalene-idaho-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene neighborhoods
                </Link>{' '}
                to the east or Liberty Lake across the Washington state line to the west, Post Falls sits in North Idaho’s practical sweet spot. You get flat, sun-exposed Rathdrum Prairie streets, Idaho’s{' '}
                <a
                  href="https://tax.idaho.gov/taxes/property/homeowners/exemption/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  $125,000 Homeowner’s Property Tax Exemption (Idaho Code § 63-602G)
                </a>
                , an in-town surgical hospital at{' '}
                <a
                  href="https://northwestspecialtyhospital.com/imaging"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Northwest Specialty Hospital
                </a>
                , and the widest selection of sub-$575,000 single-level, 2-story, and RV-capable homes in Kootenai County.
              </p>

              {/* HTML Comparison Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                6 Post Falls Corridors Compared Side by Side (2026)
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Post Falls Neighborhood</th>
                      <th className="py-3.5 px-4 font-semibold">2026 Price Band</th>
                      <th className="py-3.5 px-4 font-semibold">Builders &amp; Home Mix</th>
                      <th className="py-3.5 px-4 font-semibold">Parks, Yard &amp; HOA Rules</th>
                      <th className="py-3.5 px-4 font-semibold">Commute &amp; Daily Fit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {postFallsMatrix.map((row) => (
                      <tr key={row.corridor} className="hover:bg-[#FAF7F2]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.corridor}
                        </td>
                        <td className="py-3.5 px-4 text-[#8B5416] font-semibold align-top">
                          {row.priceBand}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.buildersAndHomes}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.yardAndHoa}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">
                          {row.commuteAndFit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section 1: Montrose */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                1. Montrose: 60 Acres of Parks &amp; 5+ Miles of Paved Trails
              </h2>
              <p className="mb-5">
                If being able to step out your front door onto miles of off-street paved trails without driving to a trailhead tops your wish list, start in <strong>Montrose</strong> on Post Falls’ central-west bench. Master-planned with roughly <strong>60 acres of neighborhood parks</strong> and <strong>more than 5 miles of paved walking and biking paths</strong> linking south toward the North Idaho Centennial Trail, Montrose feels noticeably greener and more open than dense grid subdivisions.
              </p>
              <p className="mb-6">
                Active inventory spans finished single-level specs like Viking Construction’s 1,416 sq ft Cambridge 1416 (<strong>$450,641</strong>), Greenstone Homes’ front-entry 2-car Clearwater Series ranchers (1,586–2,338 sq ft, <strong>$497,000–$558,000</strong>), and manicured 2010s–2020s resale homes up to ~$695,000. We break down exact plan differences in our{' '}
                <Link
                  href="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Greenstone Post Falls 3-Community Guide (Montrose vs. North Place vs. Trutina)
                </Link>
                .
              </p>

              {/* Section 2: North Place, Trutina 55+ & Syringa Gardens */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. North Place, Trutina 55+ &amp; Syringa Gardens: Single-Level &amp; Golf-Adjacent Living
              </h2>
              <p className="mb-5">
                Just south of Prairie Avenue near Prairie Falls Golf Club,{' '}
                <a
                  href="https://greenstonehomes.com/community/trutina-at-north-place"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  North Place and Trutina at North Place (55+)
                </a>{' '}
                have become the single most requested rightsizing and retirement stop I tour as an SRES®. Understanding how the pieces fit together saves huge confusion:
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong>North Place (All-Ages · $404,000+):</strong> Single-level alley-load cottages (998 sq ft Hamilton up to 1,586 sq ft ranchers) plus larger 2-story homes in North Place East (Viking specs around $568,617) with no 55+ age restriction.
                </li>
                <li>
                  <strong>Trutina at North Place (Age-Qualified 55+ · $415,000–$527,000):</strong> Gated fee-simple single-level cottages and ranchers with HOA lawn and snow-trigger maintenance, pickleball/trail access, and the planned <strong>Future Prairie Lodge (posted on site for pool, gym, events, and community garden amenities)</strong> — distinct from Trutina’s separate elevator-served rental apartment building.
                </li>
                <li>
                  <strong>The Village at Syringa Gardens (55+ Resales):</strong> Post Falls’ established gated 55+ single-family pocket for buyers who prefer mature trees and completed yards over active construction phases.
                </li>
              </ul>

              {/* 2-Photo North Place & Trutina 55+ Winter Figure */}
              <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/trutina-charcoal-shingle-cottage-white-shutters.webp"
                    alt="Charcoal lap and tan shingle-gable single-level Greenstone cottage with white shutters, covered porch, and white picket fence at Trutina / North Place in Post Falls"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">Rear-Alley Cottage Collection:</strong> Single-level picket-fence porch fronting cleared pedestrian greenbelts in North Place &amp; Trutina 55+.
                  </figcaption>
                </figure>
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/north-place-single-level-rancher-three-car-garage.webp"
                    alt="Charcoal single-level Greenstone rancher at North Place in Post Falls featuring a three-car front-entry garage and cleared winter driveway"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">North Place Single-Level Rancher:</strong> Street-facing 3-car garage &amp; flat cleared prairie driveway photographed Dec 14, 2026.
                  </figcaption>
                </figure>
              </div>
              <p className="mb-6">
                Read our complete floor-plan and HOA comparison in{' '}
                <Link
                  href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Trutina at North Place (55+) &amp; Post Falls Single-Level Homes
                </Link>{' '}
                or browse all 12 regional options in the{' '}
                <Link
                  href="/55-plus-single-level-directory"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  55+ &amp; Single-Level Directory
                </Link>
                .
              </p>

              {/* Section 3: Crown Reserve */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Crown Reserve: Three Builders, Three Completely Different Yard &amp; RV Packages
              </h2>
              <p className="mb-5">
                Off North Spokane Street and Poleline/Prairie Avenue, <strong>Crown Reserve</strong> is Post Falls’ flagship multi-builder new-construction corridor inside{' '}
                <a
                  href="https://www.pfsd.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Post Falls School District 273
                </a>
                . Here is the field cheat sheet I share before anyone visits a model home:
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong>
                    <a
                      href="https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                    >
                      Hayden Homes
                    </a>{' '}
                    (From $414,990):
                  </strong>{' '}
                  1,323–3,195 sq ft across 6 single-level ranchers and 3 two-story plans with frequent quick-move-in rate buydowns — review all 9 blueprints in my{' '}
                  <Link
                    href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Hayden Homes at Crown Reserve Floor-Plan &amp; Buyer’s Guide
                  </Link>{' '}
                  and confirm rear sod, sprinklers, and fencing per lot.
                </li>
                <li>
                  <strong>Lennar ($420,950–$492,950):</strong> Five Cottage Collection plans (1,526–2,196 sq ft) — note that all five Lennar plans here are <strong>two-story</strong> layouts.
                </li>
                <li>
                  <strong>Monogram Homes Park Enclave ($559,999–$629,999):</strong> 19 park-enclave single-level homesites (Stratford 1,512 sq ft &amp; Lexington 1,761 sq ft) where <strong>full front and rear sod, underground sprinklers, and white vinyl fencing are already included</strong>, with an optional <strong>32-foot RV garage</strong>.
                </li>
              </ul>
              <p className="mb-6">
                Compare every plan in our{' '}
                <Link
                  href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Crown Reserve Post Falls 3-Builder Guide
                </Link>{' '}
                and double-check post-closing yard math in{' '}
                <Link
                  href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  What Post Falls Builders Don’t Include in Base Price
                </Link>
                .
              </p>

              {/* Section 4: Foxtail, The Parkllyn & East Post Falls */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. Foxtail, The Parkllyn, Fieldstone &amp; Millsap Landing: East / Hwy 41 Convenience
              </h2>
              <p className="mb-5">
                On the eastern side of Post Falls along the Highway 41 corridor (and east toward Huetter Road), you sit halfway between Post Falls supermarkets and Coeur d’Alene’s Riverstone and hospital district (~10–12 minutes on I-90). <strong>Foxtail</strong> (near Treaty Rock Elementary, active specs $468,900–$611,600) and <strong>The Parkllyn</strong> (off Hwy 41 up to $1.0M+ estate layouts) showcase Architerra Homes’ contemporary Northwest ranches and 2-story plans with pocket parks.
              </p>
              <p className="mb-6">
                If you prefer mature trees and finished fences right next door, established resale pockets like <strong>Fieldstone</strong>, <strong>Tullamore</strong>, and <strong>Prairie View</strong> ($465K–$660K) offer turnkey yards without construction dust — while nearby <strong>Millsap Landing</strong> ($659,000+ active specs) solves the rare need for a city-sewer subdivision home with a factory-framed attached tall RV bay.
              </p>

              {/* Section 5: Riverside Harbor & Spokane River South Side */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                5. Riverside Harbor &amp; Spokane River South Side: Boating Into Lake Coeur d’Alene
              </h2>
              <p className="mb-5">
                Along the Spokane River and south across the Spokane Street bridge near{' '}
                <a
                  href="https://www.postfalls.gov/departments/parks-recreation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Q’emiln Park’s granite climbing cliffs, sandy swim beach, and boat launch
                </a>
                , Post Falls hides some of Kootenai County’s most scenic water-oriented pockets. Above the Post Falls Dam, deep-water riverfront docks in <strong>Riverside Harbor</strong> and along the north/south riverbanks navigate directly upriver into Lake Coeur d’Alene — often at lower price points than comparable Coeur d’Alene shoreline.
              </p>

              {/* Section 6: West Post Falls & Spokane Commuter Pockets */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                6. West Post Falls &amp; State-Line Pockets: Built for Spokane &amp; GEG Commuters
              </h2>
              <p className="mb-8">
                Finally, if you or your partner commute into Liberty Lake tech parks, Spokane Valley hospitals, Downtown Spokane, or fly frequently out of Spokane International Airport (GEG), West Post Falls near the Pleasant View and Beck Road interchanges keeps your weekday drive crisp and flat (see our{' '}
                <Link
                  href="/articles/north-idaho-to-spokane-commute-times"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Idaho to Spokane commute guide
                </Link>
                ). It is also home to Post Falls’ lowest-priced brand-new single-level ownership at <strong>Wildflower Meadows</strong> ($375,556–$376,220 Viking Riverview Twin Homes — detailed in{' '}
                <Link
                  href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  New Construction Under $425K in Post Falls
                </Link>
                ). And if you decide you want 1 to 5 acres for a detached heated shop without city HOA rules, jump straight north across Prairie Avenue toward Rathdrum in our{' '}
                <Link
                  href="/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Rathdrum New Construction &amp; RV-Bay Guide
                </Link>
                .
              </p>

              {/* Inline Buyer Concierge Card */}
              <div className="my-10">
                <HandPickedListCard
                  variant="relocation-custom"
                  sourcePath="/articles/best-neighborhoods-post-falls-idaho-buyer-guide"
                  defaultArea="Post Falls & Rathdrum"
                  eyebrowOverride="POST FALLS RESIDENT · PERSONAL HOME SEARCH"
                  headlineOverride="Narrowing Down Post Falls Neighborhoods? Let Me Pull the Best Matches for You."
                  subheadOverride="Tell me whether paved Montrose trails, Trutina 55+, a turnkey fenced yard, or an RV bay fits your life — or tap Tab 2 to paste any Post Falls Zillow link or builder lot and I’ll send you the full MLS notes and what’s actually included."
                />
              </div>

              {/* Sources & Verification Scope */}
              <h2 className="font-cormorant text-2xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Sources &amp; Verification Scope
              </h2>
              <p className="text-sm text-[#66605A] mb-4">
                Builder pricing, HOA rules, and corridor facts verified December 2026 against published builder schedules, Coeur d’Alene MLS data, and municipal/agency sources:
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
                Frequently Asked Questions About Post Falls Neighborhoods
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
                  From Shirin · Post Falls Resident &amp; REALTOR®
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, Post Falls REALTOR and SRES"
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
                      Post Falls Resident · Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate ·{' '}
                      {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#9A9590] leading-relaxed mb-6">
                  Remember: if you plan to stop into any model home in Montrose, North Place, Trutina 55+, Crown Reserve, Foxtail, or The Parkllyn, message me before Visit #1 so I can register your independent buyer representation at zero extra cost to you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/post-falls-realtor"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Visit the Post Falls REALTOR® Hub →
                  </Link>
                  <a
                    href={IDX_SEARCH_BY_AREA['post-falls-idaho']}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Search Live Post Falls MLS ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Post Falls Quick Matcher
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Parks &amp; Paved Trails</p>
                      <p className="text-[#C4842A] font-semibold">Montrose ($450.6K–$695K)</p>
                      <p className="text-xs text-[#9A9590]">60 acres open space · 5+ mi paths</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">55+ &amp; Low-Maintenance</p>
                      <p className="text-[#C4842A] font-semibold">Trutina 55+ &amp; Syringa Gardens</p>
                      <p className="text-xs text-[#9A9590]">$415K–$527K new cottages &amp; resales</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Turnkey Yard + 32-Ft RV Option</p>
                      <p className="text-[#C4842A] font-semibold">Monogram @ Crown Reserve</p>
                      <p className="text-xs text-[#9A9590]">$559,999+ w/ sod, sprinklers &amp; fence</p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Sub-$400K Single-Level</p>
                      <p className="text-[#C4842A] font-semibold">Wildflower Meadows ($375,556+)</p>
                      <p className="text-xs text-[#9A9590]">1,161 sq ft fee-simple Viking twins</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Companion Post Falls Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/areas/post-falls-idaho"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        Post Falls Living &amp; Market Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/areas/post-falls-idaho/new-construction"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Post Falls 10-Community New Build Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/post-falls-realtor"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Post Falls REALTOR® Buyer &amp; Seller Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/how-much-do-homes-cost-post-falls-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        How Much Do Homes Cost in Post Falls? →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/post-falls-vs-rathdrum-which-is-right-for-you"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Post Falls vs. Rathdrum Comparison →
                      </Link>
                    </li>
                    <li>
                      <a
                        href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        37 Live Post Falls 2025+ Builds (MLS) ↗
                      </a>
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
