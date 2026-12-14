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
  'https://www.realestatewithshirin.com/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/lake-house-1604c7e6df.jpg'

const sources = [
  {
    label:
      'Idaho State Tax Commission — Individual Income Tax Online Guide (checked December 2026): Idaho taxes resident individual taxable income at a 5.3% flat rate; Social Security and Tier 1 Railroad Retirement benefits are 100% deductible/exempt from Idaho state income tax; private 401(k), IRA, and pension distributions are taxed as ordinary income (narrow Retirement Benefits Deduction applies only to qualifying military, CSRS, and legacy Idaho police/fire pensions); Idaho imposes no state estate or inheritance tax',
    url: 'https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/',
  },
  {
    label:
      'Idaho State Tax Commission — Homeowner’s Property Tax Exemption under Idaho Code § 63-602G (checked December 2026): exempts 50% of assessed value up to $125,000 on an owner-occupied primary residence and up to one acre of land',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/exemption/',
  },
  {
    label:
      'Idaho State Tax Commission — 2027 Property Tax Reduction (“Circuit Breaker”) & Idaho Code § 63-705 (checked December 2026): reduces primary-residence property taxes by $250 to $1,500 for qualifying seniors 65+, widows/widowers, and disabled homeowners with 2026 income of $40,030 or less after unreimbursed medical deductions; annual filing window runs January 1 to April 15, 2027',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/reduction/',
  },
  {
    label:
      'Idaho State Tax Commission — Property Tax Benefit for Disabled Veterans (checked December 2026): up to $1,500 annual primary-residence property tax reduction with no income cap and no home-value cap for veterans rated 100% service-connected disabled (or 100% individual unemployability) by the VA',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/veteran-benefit/',
  },
  {
    label:
      'Washington Department of Revenue — Washington Estate Tax & Long-Term Capital Gains Excise Tax (checked December 2026): Washington levies a state-level estate tax above its decoupled statutory exclusion and a long-term capital gains excise tax on non-real-estate capital assets above the annual deduction; combined retail sales tax in Liberty Lake and Spokane Valley is 9.0% vs. Idaho’s 6.0% statewide sales tax',
    url: 'https://dor.wa.gov/taxes-rates/other-taxes/estate-tax',
  },
  {
    label:
      'Washington Legislature — Engrossed Substitute Senate Bill 6346 (enacted March 30, 2026): establishes a 9.9% Washington tax starting January 1, 2028 on Washington taxable income above a $1,000,000 standard deduction',
    url: 'https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bills/Session%20Laws/Senate/6346-S.SL.htm',
  },
  {
    label:
      'Kootenai Health — American College of Surgeons (ACS) & Idaho TSE Level II Trauma Designation, Heart & Cancer Centers, Coeur d’Alene (checked December 2026): 330-bed regional medical center serving the five northern Idaho counties',
    url: 'https://www.kh.org/level-ii-trauma',
  },
  {
    label:
      'Northwest Specialty Hospital — Post Falls Surgical & Outpatient Imaging Campus (checked December 2026): physician-owned hospital at 1593 E Polston Ave specializing in orthopedics, joint replacement, spine, ophthalmology, and North Idaho’s only open MRI',
    url: 'https://northwestspecialtyhospital.com/imaging',
  },
  {
    label:
      'U.S. Department of Housing and Urban Development (HUD) — Housing for Older Persons Act (HOPA), 42 U.S.C. § 3607, & National Association of REALTORS® SRES® Council: federal 80% age-55+ occupancy standard and aging-in-place housing guidelines',
    url: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons',
  },
]

export const metadata: Metadata = {
  title:
    'Retiring to North Idaho (2026–2027 SRES® Guide): Coeur d’Alene & Post Falls Taxes, Healthcare, Snow & 55+ Homes',
  description:
    'Honest SRES® guide to retiring in Coeur d’Alene, Post Falls, Hayden, Rathdrum & Sandpoint: 2026–2027 Idaho vs. Washington retirement tax math (0% Social Security, 5.3% 401k, $0 estate tax), Kootenai Health & Medicare networks, winter snow by town, and all 12 55+ & single-level options.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Retiring to North Idaho (2026–2027): Idaho vs. Washington Taxes, Healthcare, Winter Snow & 55+ Communities',
    description:
      'Side-by-side 2026–2027 retirement guide by Post Falls SRES® Shirin Abplanalp: ID vs. WA taxes, Kootenai Health & Spokane Medicare reality, flat-grid snowfall by town, and 55+ vs. all-ages single-level homes.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-14T10:30:00-08:00',
    modifiedTime: '2026-12-14T14:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Single-level North Idaho home surrounded by pines and calm lake water at sunset',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Retiring to North Idaho (2026–2027): Taxes, Hospitals, Snow & 55+ Communities',
    description:
      'Compare Idaho vs. Washington retirement taxes, Kootenai Health & Medicare networks, valley snowfall by town, and 12 verified 55+ & single-level pockets.',
    images: [ogImageUrl],
  },
}

const taxComparisonRows = [
  {
    category: 'Social Security & Tier 1 Railroad Retirement',
    idaho: '0% — 100% exempt from Idaho state income tax',
    washington: '0% — No general state personal wage/pension tax',
  },
  {
    category: '401(k), Traditional IRA & Private Pensions',
    idaho:
      '5.3% flat individual income tax on taxable distributions (narrow deduction for qualifying military, CSRS & legacy ID police/fire)',
    washington:
      '0% general income tax (9.9% WA high-earner tax starts Jan 1, 2028 above $1M statutory deduction under ESSB 6346)',
  },
  {
    category: 'State Estate & Inheritance Tax',
    idaho: 'None ($0 state estate tax · $0 inheritance tax)',
    washington:
      'Washington state estate tax applies to estates exceeding WA’s decoupled state exclusion threshold',
  },
  {
    category: 'Long-Term Stock / Business Capital Gains',
    idaho: 'Taxed inside ordinary 5.3% flat rate (no separate capital-gains surcharge)',
    washington:
      '7%+ WA capital-gains excise tax on non-real-estate long-term capital assets above annual statutory deduction',
  },
  {
    category: 'Retail Sales Tax on Everyday Purchases & Vehicles',
    idaho: '6.0% statewide in Post Falls, Coeur d’Alene, Hayden & Rathdrum',
    washington: '9.0% combined state + local in Liberty Lake & Spokane Valley',
  },
  {
    category: 'Primary-Residence Property Tax Relief',
    idaho:
      '50% up to $125,000 Homeowner’s Exemption (no income cap) + 2027 Circuit Breaker ($250–$1,500 at <=$40,030 income) + up to $1,500 100% Disabled Veterans benefit',
    washington:
      'No universal homeowner exemption; senior/disabled freezes & reductions depend on Spokane County disposable-income thresholds',
  },
]

const townRetirementMatrix = [
  {
    town: 'Post Falls (Prairie Floor)',
    snow: '~40 in/yr (flattest winter grid)',
    medical:
      'In-town Northwest Specialty Hospital (5–10 min) · ~15 min to Kootenai Health Trauma II · ~25–30 min to Spokane & GEG',
    housing:
      'Trutina 55+ ($415K–$527K), Syringa Gardens 55+ resales, North Place, Montrose, Monogram Crown Reserve & Wildflower Twins ($375.6K)',
  },
  {
    town: 'Coeur d’Alene',
    snow: '~45–50 in/yr (moderate lake bands)',
    medical:
      'Home campus of 330-bed Kootenai Health (Level II Trauma, Heart & Cancer Centers) · ~35–45 min to Spokane & GEG',
    housing:
      'Delcardo Village 55+ slab-on-grade twins, Meadow Ranch 55+ cottages, CdA Place single-level ranches & Riverstone lock-and-leave condos',
  },
  {
    town: 'Rathdrum (Prairie Floor)',
    snow: '~42–48 in/yr (flat wide prairie roads)',
    medical:
      '~15–18 min south via Hwy 41 or US-95 to Northwest Specialty Hospital & Kootenai Health · ~35–40 min to GEG',
    housing:
      'Single-level + RV Super-Bay ranchers (like 11530 N. Woolridge Way at $756,500), Golden Spike Estates 55+ clubhouse & Radiant Lake',
  },
  {
    town: 'Hayden & Dalton Gardens',
    snow: '~48–55 in/yr (heavier on lake hills)',
    medical:
      '~10–12 min south on US-95 to Kootenai Health main campus · ~42–50 min to Spokane & GEG',
    housing:
      'Avondale Golf single-level resales, Honeysuckle Glade ($579K main-floor primary), and 1–2.5 acre shop-home estates',
  },
  {
    town: 'Sandpoint (Bonner County)',
    snow: '~60–65+ in/yr in town (~300" summit)',
    medical:
      'In-town Bonner General Health (25-bed Critical Access Hospital & ER); complex trauma/cardiac transfers ~45–55 min south to CdA',
    housing:
      'Walkable Downtown / City Beach flat streets, Dover Bay low-maintenance pockets & Sagle 1–5 acre custom single-level ranches',
  },
]

const faqs = [
  {
    q: 'Does Idaho tax Social Security, 401(k) withdrawals, or estates for retirees in 2026–2027?',
    a: 'Idaho does not tax Social Security benefits or Tier 1 Railroad Retirement benefits, and Idaho has zero state estate tax and zero inheritance tax. However, distributions from 401(k) plans, Traditional IRAs, and private corporate pensions are taxed as ordinary income at Idaho’s 5.3% flat individual income tax rate (Idaho offers a narrower Retirement Benefits Deduction only for qualifying military, pre-1984 federal CSRS, and legacy Idaho police and firefighter retirees). Because Washington across the border has 0% tax on 401(k) withdrawals alongside a state estate tax, a 7%+ capital-gains excise tax on larger stock sales, and a 9.0% Spokane Valley sales tax, retirees comparing Post Falls/Coeur d’Alene against Liberty Lake should ask their CPA to model their exact withdrawal and estate mix.',
  },
  {
    q: 'Which North Idaho town is easiest for winter driving and medical access in retirement?',
    a: 'Post Falls and Coeur d’Alene are the two easiest everyday bases for retirees prioritizing flat winter roads and immediate hospital depth. Post Falls sits on flat Rathdrum Prairie streets averaging roughly 40 inches of annual valley snow, has physician-owned Northwest Specialty Hospital right in town, sits 15 minutes west of Kootenai Health’s 330-bed Level II Trauma Center in Coeur d’Alene, and keeps Spokane’s tertiary hospitals and Spokane International Airport (GEG) 25 to 35 minutes away on flat Interstate 90. By contrast, Sandpoint averages 60 to 65+ inches of snow in town and routes complex cardiac or trauma care 45 to 55 minutes south to Coeur d’Alene.',
  },
  {
    q: 'Does Original Medicare work across the Idaho–Washington border if I keep doctors in Spokane?',
    a: 'Yes — Original Medicare (Parts A and B, paired with a Medigap supplement) is a federal program accepted by participating hospitals and physicians on both sides of the Idaho–Washington state line, allowing Post Falls and Coeur d’Alene retirees to use Kootenai Health, Northwest Specialty Hospital, and Spokane specialists seamlessly. If you use a Medicare Advantage (Part C) HMO or PPO plan instead, network boundaries are county-specific: some Inland Northwest plans unify Kootenai and Spokane Counties while others treat cross-border visits as out-of-network. Always verify your exact plan’s Kootenai + Spokane provider directory before changing your legal zip code.',
  },
  {
    q: 'What dedicated 55+ active-adult communities exist in Coeur d’Alene, Post Falls, and Rathdrum?',
    a: 'Kootenai County offers five primary age-qualified 55+ communities spanning brand-new builds and established resales: (1) Trutina at North Place in Post Falls by Greenstone Homes ($415,000–$527,000 for 8 single-level cottage and rancher ownership plans, plus separate elevator-served rental apartments and the planned Future Prairie Lodge posted on site for pool, gym, events, and community garden amenities), (2) The Village at Syringa Gardens in Post Falls (established gated 55+ single-family resales with mature trees), (3) Delcardo Village in Coeur d’Alene (gated slab-on-grade single-level twin homes on individually owned lots), (4) Meadow Ranch in Coeur d’Alene (established ~80-home 55+ cottage and patio-home enclave near Kootenai Health), and (5) Golden Spike Estates in Rathdrum (a built-out 12,000+ sq ft clubhouse and indoor-pool community featuring manufactured, modular, and leased-lot phases).',
  },
  {
    q: 'What property tax exemptions can seniors and veterans claim on a North Idaho home?',
    a: 'Every owner-occupant in Idaho should file the Homeowner’s Property Tax Exemption (Idaho Code § 63-602G) with the county assessor after closing, which exempts 50% of assessed value up to $125,000 on your primary residence and up to one acre of land with no income limit. On top of that exemption, seniors aged 65+ (as well as widows/widowers and disabled homeowners) whose 2026 household income after unreimbursed medical expenses was $40,030 or less can apply annually between January 1 and April 15, 2027 for Idaho’s Property Tax Reduction (“Circuit Breaker,” $250 to $1,500 off), while veterans rated 100% service-connected disabled by the VA qualify for up to $1,500 off with no income cap and no home-value cap.',
  },
  {
    q: 'How does Shirin help out-of-state retirees compare 55+ communities vs. all-ages ranchers before flying in?',
    a: 'As a certified Seniors Real Estate Specialist® (SRES®) living in Post Falls, I record unedited walk-through videos of specific homes and lots before you book flights — physically showing garage-to-kitchen step counts, shower curbs, doorway widths, driveway sun orientation (south-facing melt vs. north-facing winter ice), and HOA snow-trigger matrices — and register your independent buyer representation prior to Visit #1 at any builder model home with zero pressure or lock-in.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Retiring to North Idaho (2026–2027 SRES® Guide): Coeur d’Alene & Post Falls Taxes, Healthcare, Snow & 55+ Communities',
  description:
    'Comprehensive 2026–2027 SRES® retirement guide comparing Kootenai County, Idaho vs. Spokane County, Washington retirement taxes, Kootenai Health & cross-border Medicare networks, town-by-town snowfall, and all 12 verified 55+ and single-level communities.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-14T10:30:00-08:00',
  dateModified: '2026-12-14T14:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'retiring to North Idaho',
    'retiring to Coeur dAlene Idaho',
    'retiring to Post Falls Idaho',
    '55+ communities North Idaho Coeur dAlene Post Falls',
    'Idaho vs Washington retirement taxes',
    'SRES realtor North Idaho',
  ],
  articleSection: 'Retiring & Downsizing · SRES®',
  wordCount: 2950,
  about: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('sandpoint'),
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
      name: 'Idaho State Tax Commission',
      url: 'https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/',
      sameAs: 'https://en.wikipedia.org/wiki/Idaho_State_Tax_Commission',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Washington State Department of Revenue',
      url: 'https://dor.wa.gov/taxes-rates/other-taxes/estate-tax',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-602G — Homeowner’s Property Tax Exemption ($125,000 Cap)',
      legislationIdentifier: 'Idaho Code § 63-602G',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH6/SECT63-602G/',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 63-705 — Property Tax Reduction (Circuit Breaker)',
      legislationIdentifier: 'Idaho Code § 63-705',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH7/SECT63-705/',
    },
    {
      '@type': 'Legislation',
      name: 'Housing for Older Persons Act (HOPA), 42 U.S.C. § 3607',
      legislationIdentifier: '42 U.S.C. § 3607',
      url: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons',
    },
    {
      '@type': 'Hospital',
      name: 'Kootenai Health',
      url: 'https://www.kh.org/level-ii-trauma',
    },
    {
      '@type': 'Hospital',
      name: 'Northwest Specialty Hospital',
      url: 'https://northwestspecialtyhospital.com/imaging',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes — Trutina at North Place (55+)',
      url: 'https://greenstonehomes.com/community/trutina-at-north-place',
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
      name: 'Retiring to North Idaho: Taxes, Healthcare & 55+ Guide',
      item: articleUrl,
    },
  ],
}

export default function RetiringToNorthIdahoPillarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      {/* Editorial Article Header */}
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
            <Link
              href="/55-plus-single-level-directory"
              className="hover:text-[#8B5416] transition-colors"
            >
              55+ &amp; Single-Level Directory
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Retiring to North Idaho</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Retiring &amp; Downsizing · SRES® Pillar Guide
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">15 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 14, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Retiring to North Idaho (2026–2027): An Honest SRES® Guide to Taxes, Healthcare, Winter Snow &amp; 55+ Communities
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Lake Coeur d’Alene summers sell themselves in five minutes — it is the practical Tuesday-morning math in February and April that decides whether retiring here feels effortless ten years from now. As a certified{' '}
            <strong>Seniors Real Estate Specialist® (SRES®)</strong> living here in Post Falls, I put together the exact numbers my relocating retirees ask me to walk through: <strong>Idaho vs. Washington retirement taxes</strong>, <strong>Kootenai Health and cross-border Medicare rules</strong>, <strong>flat-grid valley snowfall by town</strong>, and <strong>every verified 55+ and single-level option</strong> across Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, licensed REALTOR and Seniors Real Estate Specialist (SRES) in North Idaho"
              className="w-10 h-10 rounded-full object-cover"
              width={40}
              height={40}
              sizes="40px"
            />
            <div>
              <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">
                Shirin Abplanalp, SRES®
              </p>
              <p className="font-dm-sans text-xs text-[#66605A]">
                Licensed REALTOR® &amp; Seniors Real Estate Specialist® · BHHS Jacklin Real Estate ·{' '}
                {LICENSE_SHORT_LABEL}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#E8DDD0]" />

      {/* 4-Metric Dark Summary Bar */}
      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">0% Tax</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">
                Social Security &amp; Estate Tax
              </p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">
                5.3% flat on 401(k)/IRA withdrawals
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$125,000</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">
                Homeowner’s Tax Exemption
              </p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">
                + 2027 Circuit Breaker &amp; Veterans relief
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">Level II</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">
                ACS Trauma &amp; Heart Center
              </p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">
                330-bed Kootenai Health + NW Specialty
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">12 Verified</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">
                55+ &amp; Single-Level Pockets
              </p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">
                Trutina, CdA 55+ enclaves &amp; RV ranchers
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
              <p className="mb-6">
                When couples or solo retirees reach out to me from Washington, California, Arizona, or Oregon, they almost always tell me the same thing: <em>“Shirin, every YouTube video and relocation blog either makes North Idaho sound like a tax-free paradise with zero winter, or tries to scare us away from the snow altogether — can you just give us the real day-to-day truth?”</em>
              </p>
              <p className="mb-10">
                I love that question, because retiring well in North Idaho comes down to matching <strong>four very concrete decisions</strong> to your actual life: how Idaho taxes your specific retirement income mix compared with Spokane County five miles west across the border, which medical networks accept your Medicare plan, how much snow you want on your driveway in January, and whether you belong in an age-qualified 55+ enclave or an all-ages single-level rancher (with or without a 44-foot RV bay). You can filter every verified community alongside this guide in my{' '}
                <Link
                  href="/55-plus-single-level-directory"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  North Idaho Verified 55+, Zero-Step &amp; Single-Level Directory (12 Options)
                </Link>
                .
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                1. Idaho Retirement Taxes vs. Crossing the Washington Border (2026–2027 Math)
              </h2>
              <p className="mb-6">
                Because Post Falls, Idaho and Liberty Lake, Washington sit less than ten minutes apart along Interstate 90, many relocating retirees compare both sides of the state line before picking a house. Neither state is universally “cheaper” for every retiree — the winner depends entirely on <strong>where your retirement dollars come from</strong>. Here are the verified rules from the{' '}
                <a
                  href="https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Idaho State Tax Commission
                </a>{' '}
                and Idaho statute:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">Social Security &amp; Railroad Retirement (100% Exempt in Idaho):</strong> Idaho does not tax Social Security benefits or Tier 1 Railroad Retirement benefits. Even if a portion of your Social Security is taxable on your federal Form 1040, Idaho deducts it from state taxable income.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">401(k), Traditional IRA &amp; Private Pensions (5.3% Flat Rate):</strong> Unlike Washington (which has 0% general income tax on 401(k)/IRA withdrawals below its{' '}
                  <a
                    href="https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bills/Session%20Laws/Senate/6346-S.SL.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    2028 $1M+ high-earner threshold under ESSB 6346
                  </a>
                  ), Idaho taxes distributions from Traditional 401(k)s, Traditional IRAs, and private corporate pensions as ordinary income at Idaho’s <strong>5.3% flat individual income tax rate</strong>. (Qualified Roth IRA distributions are tax-free, and Idaho’s separate Retirement Benefits Deduction applies strictly to qualifying military retirees, pre-1984 federal CSRS annuitants, and legacy Idaho police/firefighter pensions.)
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Estate, Inheritance &amp; Capital-Gains Differences ($0 Estate Tax in Idaho):</strong> Idaho levies <strong>$0 state estate tax and $0 inheritance tax</strong>, whereas the{' '}
                  <a
                    href="https://dor.wa.gov/taxes-rates/other-taxes/estate-tax"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Washington Department of Revenue enforces a state-level estate tax
                  </a>{' '}
                  above Washington’s decoupled state exclusion threshold plus a{' '}
                  <a
                    href="https://dor.wa.gov/taxes-rates/other-taxes/capital-gains-tax"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    7%+ Washington long-term capital-gains excise tax
                  </a>{' '}
                  on larger stock or business sales above the annual statutory deduction.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Three Primary-Residence Property Tax Levers in Idaho:</strong> Under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH6/SECT63-602G/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Code § 63-602G
                  </a>
                  , every owner-occupant can file the{' '}
                  <a
                    href="https://tax.idaho.gov/taxes/property/homeowners/exemption/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    $125,000 Idaho Homeowner’s Exemption
                  </a>{' '}
                  (50% of assessed value up to $125,000 on your home and up to one acre). Second, under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH7/SECT63-705/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Code § 63-705
                  </a>
                  , qualifying seniors 65+, widows/widowers, and disabled homeowners with 2026 household income of <strong>$40,030 or less</strong> (after unreimbursed medical expenses) can apply annually between <strong>January 1 and April 15, 2027</strong> for the{' '}
                  <a
                    href="https://tax.idaho.gov/taxes/property/homeowners/reduction/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Circuit Breaker ($250–$1,500 tax reduction)
                  </a>
                  . Third, VA-recognized{' '}
                  <a
                    href="https://tax.idaho.gov/taxes/property/homeowners/veteran-benefit/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    100% service-connected disabled veterans receive up to $1,500 off
                  </a>{' '}
                  with zero income cap and zero home-value cap — see our full{' '}
                  <Link
                    href="/articles/idaho-property-tax-relief-circuit-breaker-exemptions"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Circuit Breaker &amp; Veterans Property Tax Relief Guide
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/articles/north-idaho-property-taxes-county-comparison"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    5-County North Idaho Property Tax Comparison
                  </Link>
                  .
                </li>
              </ul>

              {/* Side-by-Side ID vs WA Tax Table */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    2026–2027 State-Line Retirement Tax Comparison: Kootenai County, ID vs. Spokane County, WA
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[660px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Retirement Tax Category</th>
                        <th className="py-3 px-4 font-semibold">
                          Kootenai County, ID (Post Falls / Coeur d’Alene)
                        </th>
                        <th className="py-3 px-4 font-semibold">
                          Spokane County, WA (Liberty Lake / Spokane Valley)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {taxComparisonRows.map((row) => (
                        <tr
                          key={row.category}
                          className="border-b border-[#E8DDD0] last:border-0 bg-[#F5EFE6] text-sm"
                        >
                          <td className="py-3 px-4 font-semibold text-[#1C1A17]">{row.category}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.idaho}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.washington}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-dm-sans text-xs text-[#66605A] px-5 py-3.5 bg-[#F5EFE6] border-t border-[#E8DDD0]">
                  General real estate planning context verified December 2026 against Idaho State Tax Commission and Washington Department of Revenue publications. Because every household’s mix of Traditional IRA/401(k) withdrawals, Roth savings, Social Security, real estate equity, and estate size is unique, always ask your CPA or tax adviser to model both sides of the state line before treating a move as a tax decision.
                </p>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. Healthcare &amp; Cross-Border Medicare Reality
              </h2>
              <p className="mb-6">
                Out-of-state buyers are often surprised by how strong medical infrastructure is along the Coeur d’Alene–Post Falls–Spokane I-90 corridor — and how sharply that equation changes once you move 50+ miles north into rural mountain valleys. We break down every hospital campus in detail in our{' '}
                <Link
                  href="/articles/north-idaho-healthcare-kootenai-spokane"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Kootenai County &amp; Spokane Healthcare Guide
                </Link>
                , and here is what matters most when choosing a retirement town:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">Kootenai Health (Coeur d’Alene — 330-Bed Level II Trauma Center):</strong> Located right off US-95 and Ironwood Drive in Coeur d’Alene,{' '}
                  <a
                    href="https://www.kh.org/level-ii-trauma"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Kootenai Health
                  </a>{' '}
                  is an American College of Surgeons (ACS)-verified Level II Trauma Center with comprehensive interventional cardiology and cardiothoracic surgery (Kootenai Heart Clinics), medical/radiation oncology, stroke care, neurosurgery, joint replacement, and 40+ clinic locations across the county.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Northwest Specialty Hospital (Post Falls — 5–10 Min From Prairie Homes):</strong> Physician-owned{' '}
                  <a
                    href="https://northwestspecialtyhospital.com/imaging"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Northwest Specialty Hospital
                  </a>{' '}
                  on Polston Avenue in Post Falls handles elective orthopedic joint replacements, spine surgery, ophthalmology, pain management, urgent care, and outpatient imaging — including North Idaho’s only open MRI.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Spokane Tertiary Centers &amp; Life Flight Air Medical Backup:</strong> When rare academic subspecialties, transplant services, or specialized tertiary care are needed, Providence Sacred Heart Medical Center and MultiCare Deaconess sit 25 to 45 minutes west of Post Falls and Coeur d’Alene on flat Interstate 90, backed by a local Coeur d’Alene critical-care helicopter base operated by Life Flight Network (~$80/year optional household membership, especially smart if you buy rural acreage or north of Sandpoint).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Original Medicare vs. Medicare Advantage State-Line Networks:</strong> If you carry <strong>Original Medicare (Parts A &amp; B + a Medigap supplement)</strong>, your coverage crosses the Idaho–Washington border seamlessly at any Medicare-participating hospital or clinic in Coeur d’Alene, Post Falls, or Spokane. If you carry a <strong>Medicare Advantage (Part C) HMO or PPO</strong>, check the plan’s Kootenai County vs. Spokane County in-network directory <em>before</em> closing so an established Spokane specialist doesn’t unexpectedly become out-of-network.
                </li>
              </ul>

              <HandPickedListCard
                variant="senior-single-level"
                sourcePath="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                defaultArea="Post Falls & Rathdrum"
                eyebrowOverride="SRES® PERSONAL RETIREMENT HOME SEARCH"
                headlineOverride="Planning Your Move to North Idaho? I’d Love to Help You Compare Towns & Step-Free Homes."
                subheadOverride="Tap what matters most for your retirement home below (55+ active-adult community, HOA snow and lawn care, all-ages single-level rancher, or single-level with an RV bay) and I’ll personally email active matches — or switch tabs if you spotted a listing online you’d like me to check out."
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Winter Snow, Microclimates &amp; Flat-Grid Driving by Town
              </h2>
              <p className="mb-6">
                North Idaho is not one weather zone. Just 45 miles separates the flat Rathdrum Prairie around Post Falls (~40 inches of snow a year) from Lake Pend Oreille and the Selkirk/Cabinet foothills in Sandpoint (~60–65+ inches in town and ~300 inches on Schweitzer Mountain) — see our full{' '}
                <Link
                  href="/articles/snowiest-cities-north-idaho-ranking"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  North Idaho snowfall ranking
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/north-idaho-microclimates-rathdrum-prairie-sandpoint-snow"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Rathdrum Prairie vs. Sandpoint microclimates guide
                </Link>
                .
              </p>
              <p className="mb-6">
                Beyond picking the right town, <strong>driveway compass orientation</strong> is one of the biggest quality-of-life secrets I share on winter tours: a <strong>south- or southwest-facing driveway</strong> on a flat Post Falls or Coeur d’Alene street often melts bare to dry concrete by noon on a sunny 30-degree January day, while a steep north-facing driveway shaded by tall pines can hold hard pack ice until March. Whenever your schedule allows, I encourage visiting in January or February before locking in rural hillside acreage.
              </p>

              {/* 5-Town Retirement Matrix Table */}
              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    5-Town North Idaho SRES® Retirement Matrix: Snowfall, Hospitals &amp; Single-Level Housing
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">North Idaho Town</th>
                        <th className="py-3 px-4 font-semibold">Annual Valley Snow</th>
                        <th className="py-3 px-4 font-semibold">Hospital &amp; Airport Access</th>
                        <th className="py-3 px-4 font-semibold">Top 55+ &amp; Single-Level Pockets</th>
                      </tr>
                    </thead>
                    <tbody>
                      {townRetirementMatrix.map((row) => (
                        <tr
                          key={row.town}
                          className="border-b border-[#E8DDD0] last:border-0 bg-[#F5EFE6] text-sm"
                        >
                          <td className="py-3 px-4 font-semibold text-[#1C1A17]">{row.town}</td>
                          <td className="py-3 px-4 font-semibold text-[#96601A]">{row.snow}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.medical}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.housing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. 55+ Active-Adult Communities vs. All-Ages Single-Level Ranchers (&amp; Multi-Gen ADUs)
              </h2>
              <p className="mb-6">
                Once you narrow your target corridor, your housing choice breaks cleanly into three buckets — all 12 of which are audited card-by-card in my{' '}
                <Link
                  href="/55-plus-single-level-directory"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Verified 55+, Zero-Step &amp; Single-Level Homes Directory
                </Link>
                :
              </p>

              {/* On-Site December Winter Reality Pair */}
              <div className="my-7 grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/trutina-55-plus-cottage-row-picket-fences-plowed-walkway.webp"
                    alt="Row of four single-level Greenstone Cottage Collection homes at Trutina at North Place 55+ in Post Falls with white picket fences, covered porches, and a freshly plowed December sidewalk"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">December Prairie Reality (Trutina 55+, Post Falls):</strong> Flat, freshly cleared pedestrian sidewalks fronting single-level Greenstone cottages — photographed Dec 14, 2026.
                  </figcaption>
                </figure>
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/trutina-future-prairie-lodge-pool-gym-garden-sign.webp"
                    alt="On-site Trutina at North Place sign in Post Falls announcing the Future Site of Prairie Lodge featuring pool, gym, events, and community garden"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">On-Site Future Prairie Lodge Sign:</strong> Posted clubhouse site at Trutina 55+ slated for pool, gym, events, and community garden amenities.
                  </figcaption>
                </figure>
              </div>

              <ul className="list-disc pl-6 space-y-3.5 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">Age-Qualified 55+ Active-Adult Communities (Federal HOPA):</strong> Under the{' '}
                  <a
                    href="https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Housing for Older Persons Act (42 U.S.C. § 3607)
                  </a>
                  , you can choose brand-new single-level cottages or the Springfield Rancher at <strong>Trutina at North Place in Post Falls ($415,000–$527,000, anchored by the planned Future Prairie Lodge posted on site for pool, gym, events &amp; garden)</strong> — read my full{' '}
                  <Link
                    href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    Trutina 55+ Floor Plans, Buy-vs-Rent &amp; Established 55+ Comparison Guide
                  </Link>{' '}
                  — or compare established 55+ enclaves including <strong>Delcardo Village (Coeur d’Alene)</strong> gated slab-on-grade twins, <strong>Meadow Ranch (Coeur d’Alene)</strong> detached cottages near Kootenai Health, <strong>The Village at Syringa Gardens (Post Falls)</strong> gated resales, and <strong>Golden Spike Estates (Rathdrum)</strong> for a 12,000+ sq ft clubhouse and indoor-pool lifestyle (always checking leased-lot vs. deeded lending rules upfront).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">All-Ages Single-Level Ranchers (With or Without Tall RV Bays):</strong> Most North Idaho retirees actually choose non-age-restricted single-level neighborhoods for wider 100% resale liquidity, bigger fenced yards, or oversized garages — from <strong>North Place all-ages ($404,000–$517,000, $10K–$11K below identical Trutina 55+ plans)</strong>, <strong>Montrose ($450,641–$558,000)</strong>, and <strong>Wildflower Meadows twins ($375,556+)</strong> to <strong>Monogram Homes’ park enclave at Crown Reserve ($559,999+ with turnkey sod/fence and optional 32-ft RV bay)</strong> and our on-site tape-measured single-level 2,100 sq ft “Olympia A” rancher at{' '}
                  <Link
                    href="/rv-garage-directory#11530-woolridge-way-atlas-trossicks"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    11530 N. Woolridge Way in Rathdrum’s Atlas @ Trossicks ($756,500 · 44’ 2&quot; pull-through RV Super-Bay)
                  </Link>{' '}
                  <em>(built by Atlas Building Group; listing courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty, MLS #26-5259)</em>.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Multi-Generational Homes, Casitas &amp; ADUs:</strong> If you are pooling equity with adult children so everyone gets private step-free space without sharing a kitchen, Idaho’s 2026 SB 1354 opened city-sewer ADUs up to 1,000+ sq ft (or 75% of primary living area) by right — whereas unincorporated Rathdrum Prairie septic rules require 10 acres for a second residence. Read my{' '}
                  <Link
                    href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                    className="text-[#8B5416] hover:underline font-semibold"
                  >
                    North Idaho ADUs, Guest Houses &amp; In-Law Suites Guide
                  </Link>{' '}
                  before shopping unincorporated parcels.
                </li>
              </ul>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Sources and Verification Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-6">
                <ul className="space-y-3">
                  {sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#96601A] hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm mb-10">
                Published December 14, 2026 from primary Idaho State Tax Commission, Idaho Legislature, Washington Department of Revenue, HUD HOPA, Kootenai Health, Northwest Specialty Hospital, and Coeur d’Alene MLS records. Active Rathdrum listing 11530 N. Woolridge Way (MLS #26-5259) is built by Atlas Building Group and listed courtesy of Hayden Anderl &amp; Leslie Clark, Coldwell Banker Schneidmiller Realty. All tax rules, Medicare provider networks, builder prices, and HOA snow/lawn terms are general educational context and change without notice; always verify your personal tax and Medicare plan details with a CPA and licensed plan representative, and confirm HOA CC&amp;Rs in writing prior to closing.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About Retiring to North Idaho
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

              {/* Warm Shirin SRES Author CTA Card */}
              <div className="bg-[#1C1A17] rounded-sm p-8 mt-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                  From Shirin · Certified SRES® in Post Falls
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, SRES REALTOR in Post Falls and Coeur d'Alene, Idaho"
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
                      Licensed REALTOR® &amp; Seniors Real Estate Specialist® · BHHS Jacklin Real Estate ·{' '}
                      {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#9A9590] leading-relaxed mb-6">
                  Whether you are six weeks from a scouting trip or still comparing North Idaho against Spokane, Arizona, or staying put for another year, I am always happy to answer questions, pull HOA snow rules, or walk a single-level home on unedited video for you with zero pressure.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/55-plus-single-level-directory"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Explore All 12 Verified 55+ &amp; Single-Level Options →
                  </Link>
                  <a
                    href={IDX_SEARCH_BY_AREA['kootenai-county']}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Search Live Kootenai County MLS ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    2026–2027 Retirement Snapshot
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Social Security &amp; Estate Tax</p>
                      <p className="text-[#C4842A] font-semibold">$0 State Tax in Idaho</p>
                      <p className="text-xs text-[#9A9590]">5.3% flat rate on 401(k)/IRA withdrawals</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Property Tax Relief</p>
                      <p className="text-[#C4842A] font-semibold">Up to $125K Value Exempt</p>
                      <p className="text-xs text-[#9A9590]">
                        + $250–$1,500 Circuit Breaker (&le;$40,030) &amp; 100% VA benefit
                      </p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Flattest Winter Grid</p>
                      <p className="text-[#C4842A] font-semibold">Post Falls (~40&quot;/yr) &amp; CdA</p>
                      <p className="text-xs text-[#9A9590]">5–15 min to NW Specialty &amp; Kootenai Health</p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">55+ Active-Adult Communities</p>
                      <p className="text-[#C4842A] font-semibold">5 Verified Enclaves</p>
                      <p className="text-xs text-[#9A9590]">
                        Trutina, Syringa Gardens, Delcardo Village, Meadow Ranch &amp; Golden Spike
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Companion SRES® Directories &amp; Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/55-plus-single-level-directory"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        Verified 55+, Zero-Step &amp; Single-Level Directory (12 Options) →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Trutina at North Place (55+): Plans, Buy vs. Rent &amp; HOA →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/north-idaho-healthcare-kootenai-spokane"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Kootenai Health, NW Specialty &amp; Spokane Hospitals →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/idaho-property-tax-relief-circuit-breaker-exemptions"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        2027 Idaho Circuit Breaker &amp; Veterans Tax Relief →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Multi-Gen ADUs, Casitas &amp; In-Law Suites →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Moving From Oregon ($1M Estate Tax vs. Idaho $0) →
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
