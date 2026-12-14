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
import { IDX_SEARCH_BY_AREA } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/riverfront-63908f347f.jpg'

const sources = [
  {
    label:
      'Oregon Department of Revenue — Personal Income Tax (checked December 2026): Oregon levies progressive personal income tax brackets from 4.75% up to 9.9% (8.75% starting above $11,400 single / $22,800 joint and 9.9% above $125,000 single / $250,000 joint, plus Metro/Multnomah local surtaxes where applicable); Social Security is exempt in Oregon while 401(k)/IRA/pension income is taxed',
    url: 'https://www.oregon.gov/dor/programs/individuals/pages/pit.aspx',
  },
  {
    label:
      'Oregon Department of Revenue — Oregon Estate Transfer Tax (Form OR-706, checked December 2026): Oregon requires an estate tax filing and taxes estates exceeding a $1,000,000 threshold (non-inflation-indexed, no automatic spousal portability) at graduated rates from 10% to 16%',
    url: 'https://www.oregon.gov/dor/programs/businesses/pages/estate.aspx',
  },
  {
    label:
      'Idaho State Tax Commission — Individual Income Tax Online Guide (checked December 2026): Idaho levies a 5.3% flat individual income tax rate, exempts 100% of Social Security and Tier 1 Railroad Retirement benefits, imposes $0 state estate or inheritance tax, and charges a 6.0% statewide retail sales tax',
    url: 'https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/',
  },
  {
    label:
      'Idaho State Tax Commission — Homeowner’s Property Tax Exemption under Idaho Code § 63-602G (checked December 2026): exempts 50% of assessed value up to $125,000 on an owner-occupied primary residence and up to one acre of land',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/exemption/',
  },
  {
    label:
      'Idaho State Tax Commission — 2025 Average Property Tax Rates Report (EPB00129, checked December 2026): Kootenai County overall average property tax rate 0.452% and Bonner County 0.398%, compared against Oregon’s Measure 5/50 ~0.85%–1.25%+ effective metro rates',
    url: 'https://tax.idaho.gov/document-mngr/reports_epb00129/',
  },
  {
    label:
      'National Weather Service Spokane Forecast Office — Inland Northwest Climate & Snowfall Normals (checked December 2026): Rathdrum Prairie / Post Falls ~40 in/yr snowfall vs. Coeur d’Alene ~45–50 in/yr and Sandpoint ~60–65 in/yr in town (~300 in/yr Schweitzer summit)',
    url: 'https://www.weather.gov/otx/',
  },
]

export const metadata: Metadata = {
  title:
    'Moving from Oregon to North Idaho (2026–2027 Guide): 9.9% vs. 5.3% Taxes, $1M Estate Tax, Climate & Town Match',
  description:
    'Written by a former Bend, Oregon resident now living and working as a Post Falls REALTOR® & SRES®: side-by-side Oregon vs. Idaho tax math (9.9% OR income & $1M estate tax vs. 5.3% ID flat tax, $0 estate tax & 6% sales tax), property taxes, climate trade-offs, and matching Portland, Willamette Valley & Bend buyers to North Idaho’s 5 towns.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Moving from Oregon to North Idaho (2026–2027): Taxes, $1M Estate Threshold, Climate & Best Towns Compared',
    description:
      'Having moved my own family from Bend, Oregon to Post Falls, here is the honest side-by-side guide for Oregonians comparing Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint.',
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
        alt: 'Spokane River and pine shoreline in North Idaho welcoming relocating Pacific Northwest buyers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Moving from Oregon to North Idaho (2026–2027 Buyer’s Guide)',
    description:
      'Compare Oregon’s 9.9% income tax & $1M estate tax against Idaho’s 5.3% flat tax, $0 estate tax, $125K homeowner exemption, and 5 North Idaho towns.',
    images: [ogImageUrl],
  },
}

const oregonVsIdahoMatrix = [
  {
    category: 'State Individual Income Tax (Wages, Business, 401k/IRA)',
    oregon:
      '4.75% to 9.9% progressive brackets (8.75% starts at just $11.4K single / $22.8K joint; 9.9% above $125K / $250K, plus Portland Metro/Multnomah surtaxes)',
    idaho: '5.3% flat individual income tax rate on Idaho taxable income (effective Jan 1, 2025+)',
  },
  {
    category: 'Social Security Retirement Benefits',
    oregon: '0% — Exempt from Oregon state income tax',
    idaho: '0% — 100% exempt from Idaho state income tax (+ Tier 1 Railroad Retirement exempt)',
  },
  {
    category: 'State Estate / Death Transfer Tax',
    oregon:
      '10% to 16% Oregon Estate Tax starting at a $1,000,000 gross estate threshold (non-indexed; home equity + 401k easily cross $1M)',
    idaho: 'None ($0 state estate tax · $0 state inheritance tax)',
  },
  {
    category: 'Retail Sales Tax',
    oregon: '0% general statewide retail sales tax (vehicle privilege/use taxes apply separately)',
    idaho: '6.0% statewide retail sales tax (including groceries, partially offset by Idaho Grocery Tax Credit for residents)',
  },
  {
    category: 'Effective Primary-Residence Property Tax',
    oregon:
      'Typically ~0.85%–1.30%+ effective across Multnomah, Washington, Clackamas, Lane & Deschutes Counties under Measure 5/50',
    idaho:
      '0.452% Kootenai County / 0.398% Bonner County averages + $125,000 Homeowner’s Exemption (Idaho Code § 63-602G)',
  },
  {
    category: 'Airport & Pacific Northwest Drive Access',
    oregon: 'PDX (Portland), RDM (Redmond/Bend), EUG (Eugene) & MFR (Medford)',
    idaho:
      'Spokane International Airport (GEG) sits 28–45 min west of Post Falls & CdA on I-90 (~6–7 hr drive back to Bend or Portland)',
  },
]

const oregonOriginTownMatch = [
  {
    origin: 'Bend, Redmond & Sisters (Central Oregon)',
    familiarFeel: 'Ponderosa pines, four seasons, trail/river culture & dry summer air',
    northIdahoMatch: 'Coeur d’Alene (Riverstone / Midtown / Fort Grounds) & Post Falls (Montrose)',
    whyItClicks:
      'Similar active trail-and-coffee energy to Bend 15 years ago, trading Mt. Bachelor for Lake Coeur d’Alene & Centennial Trail biking at lower property tax rates',
  },
  {
    origin: 'Portland Metro Suburbs (Lake Oswego, Sherwood, Happy Valley, Camas border)',
    familiarFeel: 'Manicured parks, top medical access, quick airport flights & clean neighborhoods',
    northIdahoMatch: 'Post Falls (North Place, Trutina 55+, Foxtail) & Coeur d’Alene Place / Hayden',
    whyItClicks:
      'Trades gray November–April Willamette drizzle for brighter four-season winters while keeping 330-bed Kootenai Health & GEG Airport 15–35 min away',
  },
  {
    origin: 'Willamette Valley, Rogue Valley & Hood River Acreage Owners',
    familiarFeel: '1–10 acres, workshop/RV freedom, garden space & mountain views without city congestion',
    northIdahoMatch: 'Rathdrum Prairie, Dalton Gardens (1–2.5 ac), Hayden Shop Estates & Sandpoint / Sagle',
    whyItClicks:
      'Flat irrigated shop parcels in Dalton Gardens & Rathdrum (~42–48" snow) or dramatic alpine lake/ski living in Sandpoint & Schweitzer',
  },
]

const faqs = [
  {
    q: 'Do Oregonians actually save on taxes moving to North Idaho once you factor in Idaho’s 6% sales tax?',
    a: 'For most working households, business owners, retirees drawing 401(k)/IRA distributions, and homeowners with $1M+ in combined net worth, yes — often substantially, though you should always have your CPA run your exact return. In Oregon, the 8.75% marginal income-tax bracket kicks in at just $22,800 of joint taxable income (reaching 9.9% above $250,000, plus Portland Metro/Multnomah surtaxes), property taxes regularly run double Kootenai County’s 0.452% average, and Oregon’s 10%–16% estate tax hits estates over $1,000,000. Moving to North Idaho adds a 6.0% sales tax (partially offset for full-year residents by Idaho’s annual grocery tax credit), drops state income tax to a flat 5.3% (with Social Security 100% exempt), removes up to $125,000 of primary-home assessed value under Idaho Code § 63-602G, and eliminates state estate tax ($0).',
  },
  {
    q: 'Why is Oregon’s $1,000,000 estate tax threshold such a big trigger for retiring Oregon homeowners?',
    a: 'Oregon has the lowest state estate-tax threshold in the western United States at $1,000,000 — and unlike the federal estate exemption, Oregon’s $1M threshold is not indexed for inflation and has no automatic spousal portability. Once an Oregon couple adds a paid-off $650,000 Portland, Bend, or Eugene house to a $500,000 retirement account and life insurance, their gross estate already exceeds $1,000,000, exposing amounts over $1M to 10%–16% Oregon Estate Transfer Tax (Form OR-706). Establishing bona fide domicile in Idaho (and selling or restructuring Oregon-situs real property with an estate attorney) moves your primary home into a $0 state-estate-tax jurisdiction.',
  },
  {
    q: 'How does North Idaho winter weather compare to Portland/Willamette Valley rain or Bend high-desert winters?',
    a: 'Having lived and worked in Bend, Oregon before moving my family to Post Falls, this is my favorite question to answer honestly! If you are coming from Bend or Sisters, Kootenai County winters feel very familiar in temperature and snowfall (~40 inches a year on the flat Post Falls/Rathdrum Prairie vs. ~45–50 inches in Coeur d’Alene), though Bend gets more mid-winter high-altitude sun while North Idaho has lusher green summers and huge navigable lakes instead of high desert. If you are coming from Portland, Salem, or Eugene, you trade six months of 42-degree gray drizzle for true snowy winters (December–February) where municipal plows keep flat valley grids moving cleanly — followed by glorious, dry, 78–85°F lake summers.',
  },
  {
    q: 'What does $500,000 to $850,000 buy in North Idaho compared with Bend or the Portland metro?',
    a: 'Checked in December 2026, $404,000 to $560,000 in Post Falls buys a brand-new single-level cottage, 55+ Trutina home, or 3–4 bedroom detached home in Montrose, Crown Reserve, or Foxtail (and $449,995+ buys a brand-new 2-car-garage condo at Pinewood on Coeur d’Alene’s Downtown/Midtown border). In the $650,000 to $850,000 band — where Bend and Lake Oswego buyers often fight over older 2-car resales — North Idaho opens up Spokane River Centennial Trail new builds at Grand Mill ($639,995–$799,995) or Rathdrum single-level ranchers with a 44-foot pull-through RV Super-Bay ($756,500).',
  },
  {
    q: 'How easy is it to travel back to Oregon to visit family or adult kids from Coeur d’Alene and Post Falls?',
    a: 'Remarkably easy. From Post Falls or Coeur d’Alene, you merge directly onto Interstate 90 West: Spokane International Airport (GEG) is a flat 28-to-42-minute drive offering multiple daily nonstop flights to Portland (PDX) as well as quick connections to Redmond/Bend (RDM), Eugene (EUG), and Medford (MFR). By car, driving I-90 to US-395/I-84 puts Portland or Hood River roughly 5.5 to 6 hours away and Bend roughly 6.5 to 7 hours away without crossing steep coastal passes.',
  },
  {
    q: 'How do we coordinate selling our Oregon home and buying in North Idaho without moving twice?',
    a: 'Because I built my early real estate career in Bend, Oregon before relocating to Post Falls (and belong to the Berkshire Hathaway HomeServices referral network across Oregon), I walk Oregon sellers through timing every month. We clarify your net Oregon equity first, tour North Idaho neighborhoods via unedited video so you narrow your target town before listing in Oregon, structure clean Idaho RE-21 closing or rent-back timelines, and — if you still need a vetted top-producing listing agent on the Oregon side — connect you with someone I personally trust.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Moving from Oregon to North Idaho (2026–2027 Guide): 9.9% vs. 5.3% Taxes, $1M Estate Tax, Climate & Town Match',
  description:
    'Complete 2026–2027 relocation guide for Oregonians moving from Portland, the Willamette Valley, Southern Oregon, and Bend to Post Falls, Coeur d’Alene, Hayden, Rathdrum, and Sandpoint, Idaho.',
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
    'moving from Oregon to North Idaho',
    'moving from Oregon to Coeur dAlene Idaho',
    'moving from Bend Oregon to North Idaho',
    'moving from Portland to Coeur dAlene Post Falls',
    'Oregon vs Idaho taxes estate tax retirement',
    'cost of living Oregon vs North Idaho',
  ],
  articleSection: 'Relocation & Towns',
  wordCount: 2900,
  about: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
  ],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'GovernmentOrganization',
      name: 'Oregon Department of Revenue',
      url: 'https://www.oregon.gov/dor/programs/individuals/pages/pit.aspx',
      sameAs: 'https://en.wikipedia.org/wiki/Oregon_Department_of_Revenue',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho State Tax Commission',
      url: 'https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/',
      sameAs: 'https://en.wikipedia.org/wiki/Idaho_State_Tax_Commission',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-602G — Homeowner’s Property Tax Exemption ($125,000 Cap)',
      legislationIdentifier: 'Idaho Code § 63-602G',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH6/SECT63-602G/',
    },
    {
      '@type': 'Place',
      name: 'Bend, Oregon',
      sameAs: 'https://en.wikipedia.org/wiki/Bend,_Oregon',
    },
    {
      '@type': 'Place',
      name: 'Portland, Oregon',
      sameAs: 'https://en.wikipedia.org/wiki/Portland,_Oregon',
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
      name: 'Moving from Oregon to North Idaho',
      item: articleUrl,
    },
  ],
}

export default function MovingFromOregonToNorthIdahoGuidePage() {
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
            <Link href="/relocating-to-north-idaho" className="hover:text-[#8B5416] transition-colors">
              Relocation Hub
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Moving from Oregon to North Idaho</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              First-Hand Relocation Guide · Oregon → North Idaho
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">15 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Moving from Oregon to North Idaho (2026–2027): Taxes, the $1M Estate Threshold, Climate &amp; Choosing the Right Town
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            This guide is personal for me — because my family made this exact move ourselves, relocating from <strong>Bend, Oregon to Post Falls, Idaho</strong>. Whether you are weighing a move from the Portland metro, the Willamette Valley, Southern Oregon, or Central Oregon, you already love Pacific Northwest evergreens, clean rivers, and trail access — you are simply ready for saner tax math, breathing room, and a community that still feels grounded. Here is every side-by-side number and neighborhood nuance I wish someone had handed us on one page.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, former Bend Oregon REALTOR now serving North Idaho at BHHS Jacklin Real Estate"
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
                Moved from Bend, OR to Post Falls, ID · Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate ·{' '}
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">9.9% → 5.3%</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Top Income Tax Rate
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                0% Social Security in both states
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$1M → $0</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                State Estate Tax
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                OR 10%–16% vs. zero in Idaho
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0.452%</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Kootenai Avg Prop. Tax
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                + $125,000 Homeowner Exemption
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">28–45 Min</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Spokane Airport (GEG)
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Daily nonstop flights to PDX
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
                When clients call me from Lake Oswego, Sherwood, Eugene, Medford, Hood River, or my old stomping grounds in Bend, they rarely hate Oregon’s scenery. What wears them down is a three-way squeeze: Oregon’s steep income-tax brackets kicking in at low thresholds, climbing Measure 5/50 property tax bills, and — for retirees and family-business owners — realizing that Oregon’s <strong>$1,000,000 estate-tax cliff</strong> treats an ordinary paid-off house plus a 401(k) like a taxable dynasty.
              </p>

              <p className="mb-8">
                At the same time, no smart buyer moves solely off a bumper-sticker tax headline. Giving up Oregon’s 0% sales tax for Idaho’s 6.0% sales tax, understanding four-season snow between Post Falls and Sandpoint, and knowing how domicile rules work are all part of making a move you still love five winters from now. Let’s look at the real numbers side by side (as general real estate education — always run your personal numbers past a licensed CPA or estate attorney).
              </p>

              {/* HTML Table 1: Oregon vs Idaho Tax & Cost Matrix */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                1. Oregon vs. North Idaho Tax &amp; Ownership Math (2026–2027)
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Tax / Cost Category</th>
                      <th className="py-3.5 px-4 font-semibold">Oregon (Portland / Bend / Valley)</th>
                      <th className="py-3.5 px-4 font-semibold">North Idaho (Kootenai &amp; Bonner)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {oregonVsIdahoMatrix.map((row) => (
                      <tr key={row.category} className="hover:bg-[#FAF7F2]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.category}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.oregon}</td>
                        <td className="py-3.5 px-4 text-[#1C1A17] align-top">{row.idaho}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-5">
                Three details jump out when you read the official guidance from the{' '}
                <a
                  href="https://www.oregon.gov/dor/programs/individuals/pages/pit.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Oregon Department of Revenue Personal Income Tax guide
                </a>{' '}
                against the{' '}
                <a
                  href="https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                >
                  Idaho State Tax Commission Individual Income Tax guide
                </a>
                :
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>Oregon’s 8.75% Bracket Starts Early — Not Just at $250K:</strong> Many people assume Oregon’s high tax rate only hits top executives. In reality, Oregon’s 8.75% marginal rate begins right above $11,400 (single) / $22,800 (married filing jointly) before stepping up to <strong>9.9%</strong> above $125,000 / $250,000 (plus Portland Metro Supportive Housing and Multnomah Preschool for All surtaxes where applicable). Idaho taxes taxable income at a flat <strong>5.3%</strong>, while exempting 100% of Social Security benefits.
                </li>
                <li>
                  <strong>The $1,000,000 Oregon Estate Tax Cliff:</strong> Per the{' '}
                  <a
                    href="https://www.oregon.gov/dor/programs/businesses/pages/estate.aspx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    Oregon Estate Transfer Tax rules (Form OR-706)
                  </a>
                  , gross estates of $1,000,000 or more face <strong>10% to 16%</strong> state estate tax above $1M, with no automatic inflation indexing. Idaho levies <strong>$0 state estate tax and $0 inheritance tax</strong> — a major reason retiring Oregonians pair this guide with our{' '}
                  <Link
                    href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Retiring to North Idaho SRES® Guide
                  </Link>
                  .
                </li>
                <li>
                  <strong>0% vs. 6% Sales Tax &amp; Half-Price Property Taxes:</strong> Yes, pumping gas isn’t the only habit adjustment — paying <strong>6.0% sales tax</strong> at the register in Coeur d’Alene or Post Falls feels weird the first month after Oregon! In practice, full-year Idaho residents receive an annual grocery tax credit on their state return, and Kootenai County’s{' '}
                  <a
                    href="https://tax.idaho.gov/document-mngr/reports_epb00129/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    0.452% average property tax rate
                  </a>{' '}
                  (0.398% in Bonner County) paired with the{' '}
                  <a
                    href="https://tax.idaho.gov/taxes/property/homeowners/exemption/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    $125,000 Homeowner’s Exemption (Idaho Code § 63-602G)
                  </a>{' '}
                  often saves $3,000 to $6,500+ per year on property taxes alone compared with Portland or Deschutes County bills.
                </li>
              </ul>

              {/* Section 2: Climate Comparison */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                2. Climate Reality: Rainy Willamette Valley vs. Sunny High-Desert Bend vs. North Idaho
              </h2>
              <p className="mb-5">
                How North Idaho weather feels to you depends completely on <em>which half of the Cascades</em> you are moving from:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>Coming from Portland, Salem, Corvallis, or Eugene:</strong> You are trading 150+ gray, soggy winter days for crisp, true four-season winters. Between December and February you will shovel or snowblow real snow — roughly <strong>40 inches a year on the flat Post Falls / Rathdrum Prairie</strong> and <strong>45–50 inches in Coeur d’Alene</strong> per{' '}
                  <a
                    href="https://www.weather.gov/otx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    NWS Spokane climatology
                  </a>{' '}
                  — followed by gorgeous, low-humidity 78–85°F summers on glacier-carved lakes and golden larches every October.
                </li>
                <li>
                  <strong>Coming from Bend, Redmond, Sisters, or Klamath Falls:</strong> Winter temperatures and snow gear feel second-nature right away. The adjustment is elevation and water: Post Falls and Coeur d’Alene sit around <strong>2,150–2,200 feet</strong> (versus Bend’s 3,623 feet), so gardens grow longer without July frost scares, and instead of floating a narrow stretch of the Deschutes, you have 25-mile-long Lake Coeur d’Alene, Lake Pend Oreille, Hayden Lake, and the Spokane River right out your door. (Expect cloudier January skies here than Bend’s high-altitude winter sun — that’s why picking a south-facing driveway and bright great-room exposure matters!)
                </li>
              </ul>

              {/* Section 3: Matching Oregonians to the 5 North Idaho Towns */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Which North Idaho Town Fits Your Oregon Routine Best?
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">Where You Live in Oregon</th>
                      <th className="py-3.5 px-4 font-semibold">What You Love Day-to-Day</th>
                      <th className="py-3.5 px-4 font-semibold">Closest North Idaho Match</th>
                      <th className="py-3.5 px-4 font-semibold">Why It Clicks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {oregonOriginTownMatch.map((row) => (
                      <tr key={row.origin} className="hover:bg-[#FAF7F2]">
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.origin}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.familiarFeel}</td>
                        <td className="py-3.5 px-4 text-[#8B5416] font-semibold align-top">
                          {row.northIdahoMatch}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.whyItClicks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-6">
                To explore specific streets once you spot your town match, dive into our new street-level guides to{' '}
                <Link
                  href="/articles/best-neighborhoods-coeur-dalene-idaho-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Coeur d’Alene neighborhoods
                </Link>
                ,{' '}
                <Link
                  href="/articles/best-neighborhoods-post-falls-idaho-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Post Falls neighborhoods
                </Link>
                ,{' '}
                <Link
                  href="/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Rathdrum new construction &amp; RV Super-Bays
                </Link>
                ,{' '}
                <Link
                  href="/areas/hayden-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Hayden &amp; Hayden Lake
                </Link>
                , and{' '}
                <Link
                  href="/areas/sandpoint-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Sandpoint &amp; Schweitzer Mountain
                </Link>{' '}
                (if you want North Idaho’s truest ski-town and arts-downtown cousin to Bend or Hood River!).
              </p>

              {/* Section 4: Remote Buying & Coordinating Your Oregon Sale */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. Buying Remotely From Oregon Without Moving Twice
              </h2>
              <p className="mb-8">
                Because a round-trip scouting drive or direct PDX→GEG flight is so quick, Oregon buyers have an easier relocation rhythm than almost anyone else (see our{' '}
                <Link
                  href="/relocating-to-north-idaho"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Complete Relocating to North Idaho Hub
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/buying-north-idaho-home-from-out-of-state"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Step-by-Step Out-of-State Buying Guide
                </Link>
                ). Typically we start with a relaxed phone or Zoom chat to match your Oregon equity and daily routine to two North Idaho corridors, I film unedited walkthrough videos of promising homes (including garage tape-measurements and driveway sun checks), and we time your scouting weekend and Idaho RE-21 offer around your Oregon listing timeline so you never feel rushed.
              </p>

              {/* Relocation Concierge Card (variant="relocation-custom") */}
              <div className="my-10">
                <HandPickedListCard
                  variant="relocation-custom"
                  sourcePath="/articles/moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide"
                  defaultArea="Post Falls & Rathdrum"
                  eyebrowOverride="FROM BEND TO NORTH IDAHO · PERSONAL HOME SEARCH"
                  headlineOverride="Planning a Move From Oregon? Let Me Hand-Pick North Idaho Homes That Fit Your Routine."
                  subheadOverride="Tell me which part of Oregon you’re coming from and what matters most in your next home — or tap Tab 2 to paste any North Idaho listing link and I’ll personally pull the full MLS notes, HOA rules, and winter details for you."
                />
              </div>

              {/* Sources & Verification Scope */}
              <h2 className="font-cormorant text-2xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                Sources &amp; Verification Scope
              </h2>
              <p className="text-sm text-[#66605A] mb-4">
                Oregon and Idaho tax statutes, exemption thresholds, and climatology normals verified December 2026 against official state revenue and NWS publications (educational overview — consult a CPA or estate attorney for personalized tax advice):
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
                Frequently Asked Questions About Moving From Oregon to North Idaho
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
                  From Shirin · Former Bend Resident, Now Home in Post Falls
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, North Idaho relocation REALTOR and SRES"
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
                  Having packed up our own lives in Bend and built our life here in Kootenai County, I know both the excitement and the practical questions keeping you up at night. Reach out anytime — whether your scouting trip is next month or next year.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/relocating-to-north-idaho"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Explore the Complete Relocation Hub →
                  </Link>
                  <a
                    href={IDX_SEARCH_BY_AREA['kootenai-county']}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Search Live North Idaho MLS ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Oregon → Idaho Cheat Sheet
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Income Tax Shift</p>
                      <p className="text-[#C4842A] font-semibold">OR 8.75%–9.9% → ID 5.3% Flat</p>
                      <p className="text-xs text-[#9A9590]">Social Security 0% in both states</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Estate Tax Cliff</p>
                      <p className="text-[#C4842A] font-semibold">OR $1M (10%–16%) → ID $0</p>
                      <p className="text-xs text-[#9A9590]">Zero state estate or inheritance tax</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Sales vs. Property Tax</p>
                      <p className="text-[#C4842A] font-semibold">6% Sales · ~0.45% Prop. Tax</p>
                      <p className="text-xs text-[#9A9590]">+ $125,000 Homeowner’s Exemption</p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Flights Back to PDX / RDM</p>
                      <p className="text-[#C4842A] font-semibold">GEG Airport (28–45 Min)</p>
                      <p className="text-xs text-[#9A9590]">Flat Interstate 90 corridor west</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Companion Relocation &amp; SRES® Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/relocating-to-north-idaho"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        Complete Relocating to North Idaho Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Retiring to North Idaho (SRES® Guide) →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        5-City Comparison: CdA, Post Falls, Hayden, Rathdrum &amp; Sandpoint →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/55-plus-single-level-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        55+ &amp; Single-Level Directory (12 Options) →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/new-construction-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        New Construction &amp; Builder Directory →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/rv-garage-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Tape-Measured RV Garage &amp; Shop Directory →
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
