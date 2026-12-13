import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import { AGENT_AUTHOR_STUB, BRAND_PUBLISHER_STUB, placeStub, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import { EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { IDX_NEW_CONSTRUCTION_POST_FALLS } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/field-guide/lake-house-editorial-4k.webp'

const sources = [
  {
    label:
      'National Association of Home Builders (NAHB), 2024 Cost of Constructing a Home Survey: interior finishes represent 24.1% of construction cost (the single largest construction stage, ahead of major systems rough-ins at 19.2% and framing at 16.6%); national survey context only, never a local North Idaho contractor bid',
    url: 'https://www.nahb.org/',
    ownIdx: false,
  },
  {
    label:
      'Monogram Homes, Crown Reserve Post Falls release (checked November 24, 2026): 19 park-enclave homesites from $559,999+ explicitly include front and backyard sod, underground irrigation, and white vinyl perimeter fencing standard',
    url: 'https://www.monogrambuilt.com/',
    ownIdx: false,
  },
  {
    label:
      'Greenstone Homes, North Place, Trutina 55+ & Montrose Post Falls pages (checked November 23, 2026): Cottage Collection ($404,000–$504,000 all-ages; $415,000–$527,000 Trutina 55+) notes main-floor living, zero-step entry options, lawn care, partial snow removal, and $5,000 presale / $10,000 completed quick-move-in Cottage Home Promo',
    url: 'https://greenstonehomes.com/community/north-place',
    ownIdx: false,
  },
  {
    label:
      'Idaho Department of Health and Welfare (DHW), Idaho Radon Program (checked November 11, 2026): Kootenai County sits in EPA Radon Zone 1; radon-resistant features installed during new construction cost $300–$500 vs. $1,500–$3,500 for post-closing professional mitigation',
    url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
    ownIdx: false,
  },
  {
    label:
      'Homes.com, Post Falls Local Market Guide (checked November 9, 2026): 12-month all-home median sale price of $539,900 in Post Falls, used strictly as resale context',
    url: 'https://www.homes.com/local-guide/post-falls-id/',
    ownIdx: false,
  },
  {
    label:
      'Idaho Department of Environmental Quality (DEQ) — Spokane Valley–Rathdrum Prairie Glacial Outwash & Aquifer Geology (checked December 2026)',
    url: 'https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/',
  },
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX (checked November 23, 2026): 37 Active and Coming Soon 2025+ Post Falls new construction listings',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
  },
]

export const metadata: Metadata = {
  title: 'What Post Falls Builders Don’t Include in Base Price (Sod, Fencing, Blinds & Finished Cost)',
  description:
    'Before comparing a $415K builder banner price to a Post Falls resale home, check these 6 often-excluded items: backyard sod & sprinklers, fencing, window blinds, appliances, lot premiums, and radon/A/C.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title: 'What Post Falls Builders Don’t Include in Base Price (Backyard Sod, Fencing, Blinds & True Cost)',
    description:
      'A plain-English pre-contract worksheet for Post Falls new construction buyers: what base prices leave out, which builders include full yards, and how to use $5K–$20K builder promos.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-11-29T00:00:00-08:00',
    modifiedTime: '2026-11-29T00:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const faqs = [
  {
    q: 'Do Post Falls production builders include backyard grass, sprinklers, and fencing in the base price?',
    a: 'Often no — in standard Post Falls production subdivisions, the advertised base price frequently includes front-yard sod and front irrigation only, leaving bare Rathdrum Prairie soil and cobble behind the rear foundation line and no side or rear fencing. Notable exceptions exist: Monogram Homes’ Crown Reserve park enclave ($559,999+) includes full front/back sod, sprinklers, and white vinyl fencing standard, and completed quick-move-in spec homes from builders like Viking, Architerra, Hayden, or Greenstone sometimes bundle rear landscaping or fencing on a lot-by-lot basis. Always read the lot-specific inclusion sheet before signing.',
  },
  {
    q: 'Are window blinds, refrigerators, and washers/dryers included in Post Falls new builds?',
    a: 'Standard builder appliance packages in Post Falls almost always include the range/oven, microwave, and dishwasher, while the kitchen refrigerator, clothes washer, dryer, and whole-house window blinds or shades are routinely excluded from base pricing (unlike existing resale homes, where blinds and kitchen refrigerators typically stay with the house). Moving into a brand-new 18-to-24-window two-story home on a residential street with bare glass requires immediate out-of-pocket cash after closing unless blinds and appliances are negotiated into the builder incentive addendum.',
  },
  {
    q: 'Why is Rathdrum Prairie soil an extra surprise when finishing a Post Falls backyard yourself?',
    a: 'Much of Post Falls sits atop glacial outwash gravel and cobble over the Spokane Valley–Rathdrum Prairie Aquifer. Turning raw back-lot dirt into lawn is rarely as simple as rolling sod onto black topsoil: landscapers typically have to rock-hound or screen boulders, trench irrigation laterals through rocky ground, and haul in screened topsoil before laying sod or hydroseed. Getting a written builder option quote vs. an independent Post Falls landscaper bid before closing prevents surprise springtime bills.',
  },
  {
    q: 'Are central air conditioning and rain gutters always standard on new homes in Post Falls?',
    a: 'Do not assume either one. Some entry-level Pacific Northwest builder schedules include "A/C prep" (rough-in line set and breaker space) rather than the exterior A/C condenser unit itself, or install gutters over the front porch entry only rather than full-perimeter eaves. In a town that sees 90°F+ July afternoons and ~40 inches of winter snowmelt, confirm full central A/C and full-perimeter rain gutters in writing on your specification addendum.',
  },
  {
    q: 'How should I use a Post Falls builder’s $5,000 to $20,000 promotional credit?',
    a: 'Checked November 23, 2026, multiple Post Falls builders publish closing or financing incentives — such as Hayden’s up to $20,000 select-home credit or 3.99%/5.99% FHA buydown, Greenstone’s $5,000 presale / $10,000 quick-move-in Cottage Home Promo, Architerra’s 4.99% FHA / 5.49% Conventional Year-End event, and Millworx’s $5,000 Limited Builder Incentive. Directing builder credits toward closing costs, permanent interest-rate buydowns, or functional turnkey items (rear sod, fencing, A/C, refrigerator) usually protects resale equity far better than spending the entire allowance on high-markup decorative tile.',
  },
  {
    q: 'Should I ask about radon-resistant construction before my Post Falls home is finished?',
    a: 'Yes. Kootenai County is designated EPA Radon Zone 1 (highest potential). According to the Idaho Department of Health and Welfare, radon-resistant features installed during new construction cost $300 to $500, whereas retrofitting a professional sub-slab mitigation system after closing runs $1,500 to $3,500 in DHW published figures. Even when a builder roughs in a passive vent pipe, run a 48-hour closed-house radon test prior to closing or well before your 11-month builder warranty walkthrough.',
  },
]

const worksheetRows = [
  {
    item: '1. Backyard Topsoil, Sod & Rear Sprinklers',
    typicalBaseRule: 'Front yard only on many base tract plans',
    exceptionOrTip: 'Included standard by Monogram at Crown Reserve ($559,999+); HOA lawn care on Greenstone cottages',
  },
  {
    item: '2. Perimeter Fencing & Side Gates',
    typicalBaseRule: 'Excluded or side-wing stub only on base lots',
    exceptionOrTip: 'Check HOA CC&Rs for required 6-ft white/tan vinyl vs. cedar & corner-lot sight lines',
  },
  {
    item: '3. Window Coverings (15–25+ Windows)',
    typicalBaseRule: 'Excluded on almost all production builds',
    exceptionOrTip: 'Budget cash outside your mortgage — you cannot roll post-closing blinds into the loan',
  },
  {
    item: '4. Refrigerator, Washer/Dryer & Extra Garage Openers',
    typicalBaseRule: 'Range, dishwasher & microwave standard; fridge/laundry often extra',
    exceptionOrTip: 'Ask for fridge + 3rd-bay opener as a contract throw-in on standing spec inventory',
  },
  {
    item: '5. Lot Premium & Structural/Design Selections',
    typicalBaseRule: 'Banner price assumes a $0-premium interior lot & base laminate/carpet',
    exceptionOrTip: 'NAHB 2024 survey: interior finishes are 24.1% of build cost — price structural items first',
  },
  {
    item: '6. Full Central A/C, Perimeter Gutters & Radon Test',
    typicalBaseRule: 'Verify full condenser (not just “A/C prep”) + rear gutters',
    exceptionOrTip: 'Idaho DHW: new-build radon features run $300–$500 vs. $1,500–$3,500 post-closing mitigation',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline: 'What Post Falls Builders Don’t Include in Base Price (Backyard Sod, Sprinklers, Fencing, Blinds & True Finished Cost)',
  description:
    'A six-point finished-price checklist for buyers comparing Post Falls new construction base prices against established resale homes in Kootenai County.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 3840,
    height: 2160,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-11-29T00:00:00-08:00',
  dateModified: '2026-11-29T00:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'Post Falls builder base price inclusions',
    'new construction hidden costs Post Falls Idaho',
    'backyard landscaping fencing cost Post Falls new build',
    'new construction homes for sale Post Falls Idaho',
  ],
  articleSection: 'Post Falls New Construction',
  wordCount: 2100,
  about: [placeStub('postFalls')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('coeurDalene'),
    placeStub('kootenai'),
    {
      '@type': 'Organization',
      name: 'National Association of Home Builders (NAHB)',
      url: 'https://www.nahb.org/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Department of Health and Welfare — Radon Program',
      url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Monogram Homes',
      url: 'https://www.monogrambuilt.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes',
      url: 'https://greenstonehomes.com/community/north-place',
    },
    {
      '@type': 'Place',
      name: 'Spokane Valley–Rathdrum Prairie Aquifer',
      sameAs: 'https://en.wikipedia.org/wiki/Spokane_Valley%E2%80%93Rathdrum_Prairie_Aquifer',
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
    { '@type': 'ListItem', position: 3, name: 'What Post Falls Builders Exclude From Base Price', item: articleUrl },
  ],
}

export default function WhatPostFallsBuildersDontIncludePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      <section className="bg-[#F5EFE6] pt-36 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <nav className="text-sm text-[#66605A] mb-6 font-dm-sans" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#8B5416] transition-colors">Home</Link>
            <span className="mx-2">·</span>
            <Link href="/articles" className="hover:text-[#8B5416] transition-colors">Articles</Link>
            <span className="mx-2">·</span>
            <Link href="/areas/post-falls-idaho/new-construction" className="hover:text-[#8B5416] transition-colors">
              Post Falls New Construction
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">True Finished-Cost Checklist</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Buyer Protection · Contract Worksheet
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">11 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Verified November 2026</span>
          </div>

          <h1 className="font-cormorant text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            What Post Falls Builders Don’t Include in Base Price (Backyard Sod, Sprinklers, Fencing, Blinds &amp; True Finished Cost)
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Roadside signs across the Post Falls Prairie advertise brand-new homes from $404,000 to $468,900 — well below Post Falls’ $539,900 12-month all-home resale median. Sometimes that new build really is the smarter buy. Other times, six missing contract items turn a “lower” base price into $25,000+ of post-closing out-of-pocket cash. Here is how to audit the true finished number before you sign.
          </p>

          <div className="flex items-center gap-4">
            <Image
              src="/images/shirin-headshot-studio.webp"
              alt="Shirin Abplanalp, Post Falls REALTOR and SRES at BHHS Jacklin Real Estate"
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

      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">6 Line Items</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Verify Before Signing</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Yard, fence, blinds, fridge, lot, A/C</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">24.1%</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Interior Finishes Share</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">NAHB 2024 build-cost survey</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$300–$500</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">New-Build Radon Prep</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">vs. $1,500–$3,500 retrofit · ID DHW</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$5K–$20K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Published Nov 2026 Promos</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Target closing costs, rate or turnkey items</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              <p className="mb-6">
                Every week, buyers touring{' '}
                <Link href="/new-construction-directory" className="text-[#8B5416] hover:underline font-semibold">
                  new construction homes in North Idaho
                </Link>{' '}
                and{' '}
                <Link href="/areas/post-falls-idaho/new-construction" className="text-[#8B5416] hover:underline font-medium">
                  Post Falls subdivisions
                </Link>{' '}
                walk into a decorated model home, fall in love with the ceiling beams, full-height quartz backsplash, covered patio, and manicured backyard, and then ask what the floor plan starts at. The sales rep quotes the honest base elevation price — but almost every upgrade you just admired in the model is an optional addendum.
              </p>

              <p className="mb-10">
                Even more important than mortgage-financed design upgrades are the <strong>post-closing cash items</strong>. If you roll an upgrade into your builder contract before construction, you finance it over 30 years. If you close on a house with bare dirt behind the patio, no fence for your dog, no blinds on 20 windows, and no refrigerator, every dollar comes straight out of your checking account in month one — which is why having your own{' '}
                <Link href="/post-falls-realtor" className="text-[#8B5416] hover:underline font-medium">
                  Post Falls buyer’s agent and REALTOR®
                </Link>{' '}
                audit the addendum before signing matters so much.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                The 6-Item Post Falls Finished-Price Worksheet
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#F5EFE6]">
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider text-[#C4842A]">Line Item</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Typical Base-Price Rule</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Post Falls Local Check</th>
                    </tr>
                  </thead>
                  <tbody>
                    {worksheetRows.map((row, idx) => (
                      <tr key={row.item} className={idx % 2 === 0 ? 'bg-white border-t border-[#E8DDD0]' : 'bg-[#F5EFE6] border-t border-[#E8DDD0]'}>
                        <td className="p-3.5 font-semibold text-[#1C1A17] align-top">{row.item}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.typicalBaseRule}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.exceptionOrTip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <HandPickedListCard
                variant="new-construction"
                sourcePath="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                defaultArea="Post Falls & Rathdrum"
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                1. Backyard Sod, Sprinklers &amp; Rathdrum Prairie Cobble
              </h2>
              <p className="mb-6">
                In most Post Falls tract subdivisions (including standard phases in Foxtail, The Parkllyn, Montrose, North Place East, and Hayden’s base lots), the base price covers front-yard sod and front irrigation only so the streetscape looks uniform for future buyers. Step out the back slider on closing day, and you are often looking at rough-graded{' '}
                <a
                  href="https://www.deq.idaho.gov/water-quality/groundwater/rathdrum-prairie-aquifer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Rathdrum Prairie glacial gravel and river cobble
                </a>
                .
              </p>
              <p className="mb-8">
                Because Prairie soil is rocky, finishing a backyard means screening rock, trenching sprinkler zones, bringing in screened topsoil, and laying sod — plus meeting any HOA 6-to-12-month backyard completion deadline in the CC&amp;Rs. Two smart shortcuts exist: either price the builder’s rear-yard option into your loan upfront, or compare turnkey communities like{' '}
                <Link href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans" className="text-[#8B5416] hover:underline">
                  Monogram Homes’ Crown Reserve park enclave ($559,999+)
                </Link>{' '}
                (where front/back sod, sprinklers, and white vinyl fencing are included standard),{' '}
                <Link href="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide" className="text-[#8B5416] hover:underline">
                  Honeysuckle Glade in Hayden ($579,000)
                </Link>{' '}
                (where Timbered Ridge includes front/rear landscaping, sprinklers, fenced yards, and dual-zone A/C), and{' '}
                <Link href="/articles/55-plus-single-level-new-construction-post-falls-idaho" className="text-[#8B5416] hover:underline">
                  Greenstone’s Cottage Collection at North Place &amp; Trutina 55+
                </Link>{' '}
                (where HOA lawn maintenance is built in).
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. Fencing, Window Coverings &amp; Missing Appliances
              </h2>
              <p className="mb-6">
                When you buy a five-year-old resale home in Post Falls near the $539,900 city median, the previous owner already paid for the 6-foot vinyl fence, cellular shades on every bedroom window, the French-door refrigerator, and garage door openers on every bay.
              </p>
              <p className="mb-8">
                On a brand-new build, ask the sales rep for the exact <strong>Standard Features Sheet</strong> for that community phase before writing an offer. If a completed standing spec home has been sitting for 45+ days in Foxtail, Montrose, Crown Reserve, or{' '}
                <Link href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes" className="text-[#8B5416] hover:underline">
                  Post Falls’ sub-$425K twin-home and cottage pockets
                </Link>
                , builders are frequently far more willing to throw in a refrigerator, rear fencing, or blinds package than to cut the recorded MLS sales price (which would lower appraisals for their next ten closings on the same street).
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Lot Premiums, Structural Upgrades &amp; EPA Zone 1 Radon
              </h2>
              <p className="mb-6">
                Nationally, the{' '}
                <a
                  href="https://www.nahb.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  NAHB 2024 Construction Cost Survey
                </a>{' '}
                shows interior finishes account for <strong>24.1%</strong> of total construction cost — the single largest stage of building a house. When choosing upgrades on a presale build, prioritize <strong>structural bones you can never cheaply add later</strong>: 3-car or{' '}
                <Link href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho" className="text-[#8B5416] hover:underline">
                  12-to-14-ft RV-garage bays
                </Link>
                , covered back patios, zero-step garage entries, 9-foot ceilings, and extra electrical circuits. Cosmetic light fixtures and cabinet pulls are easy weekend swaps later.
              </p>
              <p className="mb-8">
                Finally, verify three mechanical details on every Post Falls build: (1) confirm a full exterior <strong>central A/C condenser</strong> is included (not just “A/C prep”), (2) check for <strong>full-perimeter rain gutters</strong>, and (3) check radon prep. Per the{' '}
                <a
                  href="https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Idaho Department of Health and Welfare
                </a>
                , Kootenai County sits in EPA Radon Zone 1, where new-build radon-resistant features cost $300–$500 during construction versus $1,500–$3,500 for post-closing active mitigation (see our{' '}
                <Link href="/articles/radon-north-idaho-testing-costs-mitigation" className="text-[#8B5416] hover:underline">
                  North Idaho radon testing &amp; mitigation guide
                </Link>
                ).
              </p>

              <div className="my-10 p-7 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                  Apples-to-Apples Worksheet
                </p>
                <h3 className="font-cormorant text-2xl md:text-3xl text-[#F5EFE6] font-semibold mb-3">
                  Want the True Finished Price Before You Sign a Builder Contract?
                </h3>
                <p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-5">
                  Send me the Post Falls spec address or floor plan you are eyeing — before your first model-home visit — and I will build a side-by-side finished-cost sheet against active Move-In-Ready specs and turnkey Post Falls resales.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-block bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Request a Finished-Cost Comparison →
                  </Link>
                  <a
                    href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border border-[#C4842A] text-[#F5EFE6] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Browse 37 Live Post Falls New Builds ↗
                  </a>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4 mb-12">
                {faqs.map((faq) => (
                  <div key={faq.q} className="border border-[#E8DDD0] rounded-sm p-6 bg-[#F5EFE6]">
                    <h3 className="font-dm-sans font-semibold text-[#1C1A17] text-base mb-3">{faq.q}</h3>
                    <p className="font-dm-sans text-[17px] text-[#5C5650] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Primary Sources &amp; Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-8">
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

            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    Your Post Falls Advisor
                  </p>
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp"
                    className="w-16 h-16 rounded-full object-cover mb-3"
                    width={64}
                    height={64}
                    sizes="64px"
                  />
                  <p className="font-cormorant text-xl text-[#1C1A17] font-semibold mb-1">Shirin Abplanalp</p>
                  <p className="font-dm-sans text-xs text-[#66605A] mb-4">
                    Post Falls Resident · REALTOR® &amp; SRES® · {LICENSE_SHORT_LABEL}
                  </p>
                  <Link
                    href="/contact"
                    className="block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-4 transition-colors mb-3"
                  >
                    Ask About Builder Spec Sheets
                  </Link>
                  <p className="font-dm-sans text-xs text-[#66605A] text-center">
                    <a href={PHONE_HREF} className="hover:underline">{PHONE_DISPLAY}</a> ·{' '}
                    <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a>
                  </p>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    Connected Post Falls Guides
                  </p>
                  <div className="space-y-4">
                    <Link href="/areas/post-falls-idaho/new-construction" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        New Construction Homes for Sale in Post Falls (Hub)
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        All 10 subdivisions, 7 builders &amp; verified move-in specs
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Crown Reserve: Hayden vs. Lennar vs. Monogram
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Side-by-side comparison inside one Post Falls community
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          New Construction Under $425K in Post Falls
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Twin homes, cottages &amp; townhomes compared
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/new-construction-vs-resale-north-idaho-better-value" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          New Construction vs. Resale in North Idaho
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          System lifespans, warranties &amp; finished-price value math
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
