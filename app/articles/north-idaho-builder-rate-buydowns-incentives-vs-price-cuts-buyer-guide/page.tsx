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
  'https://www.realestatewithshirin.com/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-og-1200x630.jpg'

const sources = [
  {
    label:
      'Consumer Financial Protection Bureau (CFPB) — Loan Estimate Explainer: How to Compare Interest Rates, APR, Origination Charges & Lender Credits Side by Side',
    url: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
  },
  {
    label:
      'Consumer Financial Protection Bureau (CFPB) — What Are Discount Points and Lender Credits and How Do They Work?',
    url: 'https://www.consumerfinance.gov/ask-cfpb/what-are-discount-points-and-lender-credits-and-how-do-they-work-en-136/',
  },
  {
    label:
      'Architerra Homes — Published North Idaho Year-End Financing Event (4.99% FHA 30-Year Fixed / 5.49% Conventional 30-Year Fixed via Loan Peak Financial on eligible move-in-ready homes; checked November–December 2026)',
    url: 'https://myarchiterra.com/',
  },
  {
    label:
      'Hayden Homes — Crown Reserve Post Falls Quick-Move-In Inventory & Preferred-Lender Financing Event (3.99% Year-1 / 5.99% Permanent FHA Buydown or up to $20,000 on select homes; checked November–December 2026)',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
  },
  {
    label:
      'Greenstone Homes — Post Falls Cottage Home Promo ($5,000 Presale / $10,000 Completed Quick-Move-In Credit) & CMG Home Loans Financing Options (checked November–December 2026)',
    url: 'https://greenstonehomes.com/community/trutina-at-north-place',
  },
  {
    label:
      'D.R. Horton Northern Idaho — Pinewood & Grand Mill Coeur d’Alene Quick-Move-In Releases & DHI Mortgage Promotional Financing Schedules (verified December 11, 2026)',
    url: 'https://www.drhorton.com/idaho/northern-idaho',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2085 (Brokerage Representation & Agency Disclosure Duties)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
]

export const metadata: Metadata = {
  title:
    'Builder Rate Buydowns vs. Price Cuts in North Idaho (2026–2027): Real Monthly Payment Math',
  description:
    'Why North Idaho homebuilders fund 4.99%–5.99% 30-year rate buydowns and $5K–$20K closing credits instead of cutting face price — with side-by-side P&I payment math, temporary 2-1 traps, and local builder promos.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Builder Rate Buydowns vs. Price Cuts in North Idaho: Which Actually Saves You More Every Month?',
    description:
      'Compare a permanent 30-year builder rate buydown vs. a temporary 2-1 buydown vs. a $15,000 price cut across Post Falls, Coeur d’Alene, Hayden & Rathdrum new builds.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-15T16:00:00-08:00',
    modifiedTime: '2026-12-15T16:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Mountain-modern single-level new construction home in North Idaho',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'North Idaho Builder Rate Buydowns vs. Price Cuts (2026–2027 Monthly Payment Math)',
    description:
      'See why a permanent builder rate buydown saves 3× more per month than a $15K price drop — plus how to audit affiliated lender APRs.',
    images: [ogImageUrl],
  },
}

const paymentComparisonRows = [
  {
    scenario: 'Baseline (No Incentive)',
    priceAndLoan: '$450,000 price · $405,000 loan ($45K cash down)',
    interestRate: '6.75% 30-yr fixed market rate',
    monthlyPi: '$2,627 / mo',
    monthlySavings: '$0 baseline',
    keyWatchOut:
      'Standard resale or un-incentivized dirt-start mortgage benchmark (principal & interest only, before taxes/insurance/HOA)',
  },
  {
    scenario: 'Option A · $15,000 Face-Price Cut',
    priceAndLoan: '$435,000 price · $390,000 loan ($45K cash down)',
    interestRate: '6.75% 30-yr fixed market rate',
    monthlyPi: '$2,530 / mo',
    monthlySavings: 'Saves $97 / mo ($1,164/yr)',
    keyWatchOut:
      'Lowers loan balance if you sell or pay off within 3–4 years, but builders rarely approve face-price cuts that hurt subdivision comps',
  },
  {
    scenario: 'Option B · Temporary 2-1 Rate Buydown',
    priceAndLoan: '$450,000 price · $405,000 loan (~$9,200 builder escrow subsidy)',
    interestRate: '4.75% Yr 1 → 5.75% Yr 2 → 6.75% Yrs 3–30',
    monthlyPi: '$2,113 Yr 1 → $2,363 Yr 2 → $2,627 Yr 3+',
    monthlySavings: 'Saves $514/mo Yr 1, then $0/mo after Yr 2',
    keyWatchOut:
      'Lender still qualifies your debt-to-income at the full 6.75% note rate ($2,627/mo); payment steps up in Year 3 unless rates drop enough to refinance',
  },
  {
    scenario: 'Option C · Permanent 30-Year Builder Rate Buydown',
    priceAndLoan: '$450,000 price · $405,000 loan (builder forward commitment)',
    interestRate: '5.49% fixed for all 30 years',
    monthlyPi: '$2,297 / mo (Years 1–30)',
    monthlySavings: 'Saves $330 / mo ($3,960/yr · 3.4× Option A)',
    keyWatchOut:
      'Lowers your qualifying debt-to-income payment for all 360 months with zero refinance gamble; verify affiliated lender fees & APR on the CFPB Loan Estimate',
  },
]

const builderPromoRows = [
  {
    builder: 'Architerra Homes (Loan Peak Financial)',
    corridors: 'Post Falls (Foxtail, The Parkllyn) & Coeur d’Alene (The Trails, The Enclave)',
    publishedPromo:
      '4.99% FHA 30-yr fixed / 5.49% Conventional 30-yr fixed on eligible move-in-ready specs (checked Nov–Dec 2026)',
    whatToVerify:
      'Confirm which specific completed addresses qualify, credit-score tier, and whether rear sod/fencing can be bundled',
  },
  {
    builder: 'Hayden Homes',
    corridors: 'Post Falls (Crown Reserve · $414,990+)',
    publishedPromo:
      'Unwrap Your Savings: 3.99% Year-1 temporary FHA buydown converting to 5.99% permanent fixed, or up to $20,000 flex credit on select homes',
    whatToVerify:
      'Compare applying the flex credit toward a permanent 30-year rate buydown + closing costs vs. backyard landscaping/fence packages',
  },
  {
    builder: 'Greenstone Homes (CMG Home Loans)',
    corridors: 'Post Falls (North Place, Trutina 55+ & Montrose)',
    publishedPromo:
      'Cottage Home Promo: $5,000 on presales or $10,000 on completed quick-move-in cottages + CMG closing/design options',
    whatToVerify:
      'Completed specs earn double the promo credit ($10K vs. $5K) — compare rate-buydown math vs. out-of-pocket closing cash reduction',
  },
  {
    builder: 'D.R. Horton (DHI Mortgage)',
    corridors: 'Coeur d’Alene (Pinewood $449,995+ & Grand Mill $639,995–$799,995)',
    publishedPromo:
      'Rotating DHI Mortgage forward-commitment rate buydowns & closing-cost packages on standing quick-move-in residences',
    whatToVerify:
      'Factor condominium HOA dues (which cover snow, grounds, water & sewer) into your total monthly PITI + HOA payment comparison',
  },
  {
    builder: 'Timbered Ridge Homes & Millworx',
    corridors: 'Hayden (Honeysuckle Glade $579K) · Central Post Falls (Millworx $420K+)',
    publishedPromo:
      'Published $10,000 Phase 1 builder incentive at Honeysuckle Glade; $5,000 Limited Builder Incentive on 1227 E. Millworx Loop',
    whatToVerify:
      'Verify whether the flat dollar credit can be applied directly toward permanent discount points with your chosen local lender',
  },
]

const faqs = [
  {
    q: 'Why do North Idaho builders offer $15,000+ in rate buydowns instead of just cutting the home price by $15,000?',
    a: 'Every closed sale inside a new subdivision becomes a public appraisal comparable for the next 20 to 50 homes the builder sells. Cutting the recorded purchase price by $15,000 lowers the appraisal ceiling across the entire phase, whereas spending $15,000 on a permanent mortgage-rate buydown or closing credit keeps neighborhood comps intact while slashing your monthly payment more than three times as much.',
  },
  {
    q: 'How much more does a permanent rate buydown save per month compared to a $15,000 price cut?',
    a: 'On an illustrative $450,000 home with $45,000 down, cutting the purchase price by $15,000 at a 6.75% market interest rate lowers monthly principal and interest by just $97 per month ($2,627 down to $2,530). By contrast, a builder-funded permanent 30-year rate buydown to 5.49% fixed on the full $450,000 price cuts monthly principal and interest by $330 every single month ($2,297/mo) — saving $3,960 per year.',
  },
  {
    q: 'What is the catch with a temporary 2-1 or 1-0 builder rate buydown?',
    a: 'A temporary 2-1 buydown lowers your interest rate by 2% in Year 1 and 1% in Year 2 using cash the builder deposits into an escrow subsidy account, then resets permanently to the higher note rate in Year 3. Crucially, lenders must qualify your debt-to-income ratio at the full Year-3 note rate — and if market rates do not drop, you face a $400 to $550+ monthly payment jump in month 25.',
  },
  {
    q: 'When is a price reduction or closing-cost credit smarter than a permanent rate buydown?',
    a: 'If you are paying all cash, planning to pay the mortgage off within two to four years after selling another property, or making a large down payment where keeping extra liquid cash in your bank account matters more than monthly payment relief, a price reduction, closing-cost credit, or included backyard sod-and-fence package usually beats buying down a 30-year interest rate.',
  },
  {
    q: 'Do Loan-to-Value seller-concession limits cap how much a builder can give me toward a rate buydown?',
    a: 'Yes. Standard lending rules cap total seller/builder financing concessions (closing costs plus buyer-paid discount points): Conventional primary-residence loans cap credits at 3% when putting less than 10% down, 6% with 10% to 24.99% down, and 9% with 25%+ down; FHA allows up to 6%; and VA caps certain seller concessions at 4%. Any unused builder credit above your loan’s cap cannot simply come back as cash at closing.',
  },
  {
    q: 'Am I required to use the builder’s affiliated mortgage company to buy the home?',
    a: 'No builder can legally force you to use their affiliated lender just to purchase the house, though builders routinely tie their promotional rate buydowns or $10,000–$20,000 credits to financing through their preferred mortgage partner. I always have my buyers request an official CFPB Loan Estimate from both the builder’s lender and a trusted independent local lender so we can compare true APR, origination fees, and service.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Builder Rate Buydowns vs. Price Cuts in North Idaho (2026–2027): Real Monthly Payment Math',
  description:
    'Why North Idaho homebuilders fund permanent 30-year mortgage-rate buydowns and $5,000–$20,000 closing credits instead of cutting face price — with side-by-side P&I payment tables, temporary 2-1 buydown rules, seller-concession caps, and CFPB lender comparisons.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-15T16:00:00-08:00',
  dateModified: '2026-12-15T16:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'builder rate buydown vs price cut North Idaho',
    'new construction incentives Post Falls Coeur d Alene',
    'permanent rate buydown vs 2-1 buydown builder',
    'North Idaho home builder promotions 2026 2027',
  ],
  articleSection: 'New Construction',
  wordCount: 2600,
  about: [placeStub('postFalls'), placeStub('coeurDalene'), placeStub('hayden'), placeStub('rathdrum'), placeStub('kootenai')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('hayden'),
    placeStub('rathdrum'),
    placeStub('kootenai'),
    {
      '@type': 'GovernmentOrganization',
      name: 'Consumer Financial Protection Bureau (CFPB)',
      url: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
      sameAs: 'https://en.wikipedia.org/wiki/Consumer_Financial_Protection_Bureau',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Architerra Homes',
      url: 'https://myarchiterra.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Hayden Homes',
      url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes',
      url: 'https://greenstonehomes.com/community/trutina-at-north-place',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'D.R. Horton',
      url: 'https://www.drhorton.com/idaho/northern-idaho',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2085 — Brokerage Representation & Agency Disclosure',
      legislationIdentifier: 'Idaho Code § 54-2085',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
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
      name: 'Builder Rate Buydowns vs. Price Cuts in North Idaho',
      item: articleUrl,
    },
  ],
}

export default function NorthIdahoBuilderRateBuydownsGuidePage() {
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
            <span className="text-[#5C5650]">Builder Rate Buydowns vs. Price Cuts</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              New-Build Financing &amp; Negotiation Math · 2026–2027
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 15, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Builder Rate Buydowns vs. Price Cuts in North Idaho: Real Monthly Payment Math (2026–2027)
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Almost every week, a buyer walking into a Post Falls, Coeur d’Alene, Hayden, or Rathdrum model home asks me the exact same question: <em>“If the builder is willing to spend $15,000 to $20,000 buying down my mortgage rate, why won’t they just knock $15,000 off the price of the house instead?”</em> Once you see how subdivision appraisals work — and run the side-by-side monthly payment math — you can structure your offer to keep hundreds of dollars a month in your own pocket.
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
                href="/new-construction-directory"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Compare All 10 Builder Promos →
              </Link>
              <a
                href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Live Quick-Move-In MLS List ↗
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">3.4× More</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Monthly P&amp;I Relief
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                5.49% perm buydown vs. $15K cut
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">−$330 / mo</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Illustrative $405K Loan
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                $2,297/mo at 5.49% vs. $2,627 at 6.75%
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$5K – $20K</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Published Flex Credits
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Strongest on standing QMI specs
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">3% – 9%</p>
              <p className="font-dm-sans text-xs text-[#FAF7F1] mt-1 uppercase tracking-wide">
                Lender Concession Caps
              </p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">
                Tied to down-payment tier &amp; loan type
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
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mb-4 font-semibold">
                1. Why Builders Protect Face Price — and Pay Handsomely on Completed Specs
              </h2>

              <p className="mb-5">
                Think about a subdivision like{' '}
                <Link
                  href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Crown Reserve in Post Falls
                </Link>
                , Greenstone’s{' '}
                <Link
                  href="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  North Place and Trutina 55+
                </Link>
                , or D.R. Horton’s{' '}
                <Link
                  href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Pinewood and Grand Mill in Coeur d’Alene
                </Link>{' '}
                from the builder’s side of the ledger. When a builder still has 30 or 60 homes left to build and sell in that neighborhood, every closed deed price becomes the appraiser’s benchmark for the next buyer’s loan.
              </p>

              <p className="mb-8">
                If a builder slashes a $450,000 standing spec home down to $430,000 on the recorded deed, they haven’t just given up $20,000 once — they’ve risked pulling down the appraised value on every identical floor plan under contract down the block. By contrast, when a completed <strong>quick-move-in (“QMI”) spec home</strong> is sitting finished through winter carrying construction-interest and utility costs, builders are often eager to put $10,000 to $20,000+ into a <strong>forward-commitment permanent rate buydown</strong> or closing-cost credit that clears the home off their books in 30 days without denting recorded comps.
              </p>

              {/* Section 2: Exact Monthly Payment Math Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-4 font-semibold">
                2. Side-by-Side Monthly Payment Math: Permanent Buydown vs. 2-1 Buydown vs. $15K Price Cut
              </h2>

              <p className="mb-5">
                Let’s put real numbers on an illustrative <strong>$450,000 North Idaho quick-move-in home</strong> where you bring <strong>$45,000 cash down</strong>, comparing principal-and-interest (P&amp;I) across four ways to structure the deal:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[700px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Offer Structure</th>
                      <th className="py-3.5 px-3.5 font-semibold">Price &amp; Loan ($45K Down)</th>
                      <th className="py-3.5 px-3.5 font-semibold">30-Yr Rate</th>
                      <th className="py-3.5 px-3.5 font-semibold">Monthly P&amp;I</th>
                      <th className="py-3.5 px-3.5 font-semibold">Monthly Relief</th>
                      <th className="py-3.5 px-4 font-semibold">Shirin’s Practical Read</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {paymentComparisonRows.map((row, idx) => (
                      <tr
                        key={row.scenario}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.scenario}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#5C5650] align-top">
                          {row.priceAndLoan}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.interestRate}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#1C1A17] font-semibold align-top">
                          {row.monthlyPi}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#1C1A17] align-top">
                          {row.monthlySavings}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.keyWatchOut}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mb-6">
                <em>Illustrative principal-and-interest calculation only (excludes property taxes, homeowners insurance, mortgage insurance, and HOA dues; not a commitment to lend).</em> Notice the core takeaway: if you are financing the home and staying five years or longer, a <strong>permanent 30-year rate buydown to 5.49% saves $330 every single month ($3,960 a year)</strong> — more than three times the monthly relief of a $15,000 price cut ($97/mo), and explainable why a brand-new $450,000 home can carry a lower monthly payment than an older $415,000 resale financed at full market rates.
              </p>

              {/* Section 3: Permanent Forward Commitments vs Temporary 2-1 Buydowns */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                3. Don’t Confuse a Permanent 30-Year Forward Commitment With a Temporary 2-1 Buydown
              </h2>

              <p className="mb-5">
                Model-home banners love printing big bold numbers like <strong>“3.99%!”</strong> or <strong>“4.99%!”</strong> on roadside signs. Before falling in love with the headline digit, ask one simple question: <strong>“Is that rate fixed for all 30 years, or does it step up after Year 1 or Year 2?”</strong>
              </p>

              <ul className="list-disc pl-6 space-y-3 mb-6">
                <li>
                  <strong>Permanent Forward Commitments (e.g., 4.99% FHA or 5.49% Conventional 30-Year Fixed):</strong> Larger regional and national builders pre-purchase blocks of mortgage money (“forward commitments”) so qualified buyers lock a below-market fixed rate for all 360 months. Your debt-to-income ratio qualifies at that lower permanent rate, and you never have to pay $4,000+ in future refinance closing costs hoping rates drop.
                </li>
                <li>
                  <strong>Temporary 2-1 or 1-0 Buydowns:</strong> The builder deposits cash into an escrow subsidy account that pays the difference between a lower Year-1 / Year-2 rate and your permanent note rate. Lenders still require you to qualify at the <strong>full Year-3 note rate</strong>, and if mortgage rates stay flat, your payment climbs $400 to $550+ a month once the subsidy runs out. (Note: some promotions — like Hayden Homes’ published 3.99% Year-1 converting to 5.99% Years 2–30 FHA promo — blend a 1-year step-in with a bought-down 5.99% permanent ceiling, which is much safer than resetting to 6.75%+.)
                </li>
              </ul>

              {/* Section 4: Published North Idaho Builder Promos Table */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                4. What Local North Idaho Builders Are Offering Right Now
              </h2>

              <p className="mb-5">
                Promotions rotate as standing inventory sells, so always verify lot-specific terms in writing — here is what we verified across North Idaho’s active builders in late 2026:
              </p>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm min-w-[680px]">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1] text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold text-[#C4842A]">Builder &amp; Affiliated Lender</th>
                      <th className="py-3.5 px-3.5 font-semibold">Active Corridors</th>
                      <th className="py-3.5 px-4 font-semibold">Published Promotion Snapshot</th>
                      <th className="py-3.5 px-4 font-semibold">What I Check Before You Sign</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0]">
                    {builderPromoRows.map((row, idx) => (
                      <tr
                        key={row.builder}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5EFE6]/70'}
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#1C1A17] align-top">
                          {row.builder}
                        </td>
                        <td className="py-3.5 px-3.5 text-[#8B5416] font-medium align-top">
                          {row.corridors}
                        </td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.publishedPromo}</td>
                        <td className="py-3.5 px-4 text-[#5C5650] align-top">{row.whatToVerify}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section 5: CFPB Loan Estimate Audit & When Cash/Upgrades Win Instead */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-4 font-semibold">
                5. How to Audit the Builder’s Preferred Lender (&amp; When to Ask for Sod or Fencing Instead)
              </h2>

              <p className="mb-5">
                Two smart guardrails keep builder incentives working in your favor rather than quietly leaking back out in fees:
              </p>

              <ol className="list-decimal pl-6 space-y-3.5 mb-8">
                <li>
                  <strong>Compare Official CFPB Loan Estimates Side by Side:</strong> Under federal rules, once you apply, the builder’s affiliated mortgage company must hand you a standardized 3-page{' '}
                  <a
                    href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    CFPB Loan Estimate
                  </a>
                  . Check <strong>Page 2, Box A (Origination Charges &amp; Discount Points)</strong> and <strong>Page 3 (APR &amp; Total Cash to Close)</strong> against an independent North Idaho lender. Occasionally an affiliated lender pads origination fees by $4,000 while giving a $6,000 credit — and having a competing local quote gives us real leverage to ask them to match fees.
                </li>
                <li>
                  <strong>Watch Loan Concession Caps — and Spend Overflow on Physical Upgrades:</strong> As the{' '}
                  <a
                    href="https://www.consumerfinance.gov/ask-cfpb/what-are-discount-points-and-lender-credits-and-how-do-they-work-en-136/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] underline hover:text-[#6E3D1F]"
                  >
                    CFPB notes on discount points and credits
                  </a>
                  , loan guidelines cap seller-paid financing concessions (3% on Conventional loans with under 10% down; 6% with 10%–24.99% down or FHA). If you are putting 5% down on a $440,000 home ($13,200 max 3% concession) and the builder is offering $20,000 in flex incentives, don’t leave $6,800 on the table — negotiate the overflow into physical contract items like{' '}
                  <Link
                    href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    rear sod, underground sprinklers, vinyl fencing, window blinds, or a refrigerator
                  </Link>
                  !
                </li>
              </ol>

              {/* Inline Conversion Bridge */}
              <div className="my-10">
                <HandPickedListCard
                  variant="new-construction"
                  sourcePath="/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide"
                  defaultArea="Post Falls & Coeur d'Alene"
                  eyebrowOverride="MONTHLY PAYMENT & RATE-BUYDOWN SHORTLIST"
                  headlineOverride="Want a Current List of Move-In-Ready North Idaho Homes Offering Rate Buydowns?"
                  subheadOverride="Share your target monthly budget or town below — I’ll email active quick-move-in specs across Post Falls, Coeur d’Alene, Hayden, and Rathdrum along with their current rate-buydown and yard-inclusion details."
                />
              </div>

              {/* FAQs */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions About Builder Rate Buydowns &amp; Incentives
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
                  Published builder promotional rates and closing-credit summaries were checked directly against North Idaho builder websites in November–December 2026. Monthly principal-and-interest examples are mathematical illustrations for educational comparison only and are not a loan quote or commitment to lend; actual interest rates, APRs, mortgage insurance, property taxes, homeowners insurance, HOA fees, and eligibility depend on credit qualification, loan program, and current lender lock sheets. Always review an official CFPB Loan Estimate with a licensed mortgage professional.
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
                    Your North Idaho Buyer’s Agent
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
                    Get Current Rate-Buydown Specs ↓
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
                    Connected New-Build Guides
                  </p>
                  <div className="space-y-4">
                    <Link href="/new-construction-directory" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        North Idaho Verified New Construction Directory →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        Compare 12 audited spec pockets, 10 builders &amp; yard inclusions
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          How to Buy New Construction: Visit #1, Contracts &amp; Year-2 Taxes
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Avoid builder contract traps &amp; Year-2 occupancy-tax escrow shock
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Architerra Homes Guide (4.99% / 5.49% Loan Peak Check)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Foxtail, The Parkllyn, The Trails &amp; gated The Enclave
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link
                        href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide"
                        className="block group"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Hayden Homes at Crown Reserve ($414,990+)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          All 9 floor plans &amp; detached single-family monthly payment math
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
