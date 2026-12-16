import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import { AGENT_AUTHOR_STUB, BRAND_PUBLISHER_STUB, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import { EMAIL, LICENSE_NUMBER, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
const articleUrl = 'https://www.realestatewithshirin.com/articles/new-construction-north-idaho-builders-costs-process'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-og-1200x630.jpg'
const sources = [
  { label: 'National Association of Home Builders: Cost of Constructing a Home, 2024 Construction Cost Survey (average construction cost $428,215, about $162 per finished square foot on a 2,647 square foot home; construction is 64.4% of the average final sales price of $665,298; stage shares: interior finishes 24.1%, major systems rough-ins 19.2%, framing 16.6%, exterior finishes 13.4%, foundations 10.5%, site work 7.6%, final steps 6.5%; checked October 27, 2026)', url: 'https://www.nahb.org/-/media/AB4EFC742624475A97A0A62189986FF8.ashx?utm_medium=blog&utm_source=houseplans&utm_campaign=how-much-does-it-cost-to-build-a-small-house' },
  { label: 'Hayden Homes, Lennar & Monogram Homes — Crown Reserve Post Falls Direct Builder Schedules (Hayden Homes 1- & 2-story single-family plans from $414,990 across 1,323–3,195 sq ft; Lennar 2-story Cottage plans $420,950–$492,950 across 1,526–2,196 sq ft; Monogram Homes 19-lot park enclave from $559,999+ with full front/back sod, sprinklers, vinyl fencing & optional 32-ft RV bay; checked November–December 2026)', url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve' },
  { label: 'Monogram Homes — Thayer Farms North (Rathdrum, ID from $539,999+ with optional 24×32×12 detached shop lots) and Crown Reserve Park Enclave (Post Falls, ID from $559,999+; checked November–December 2026)', url: 'https://www.monogrambuilt.com/' },
  { label: 'D.R. Horton Northern Idaho — Pinewood ($449,995–$574,995 on the Downtown/Midtown Coeur d’Alene border) and Grand Mill ($639,995–$799,995 on the Spokane River & Centennial Trail; photographed & verified December 11, 2026)', url: 'https://www.drhorton.com/idaho/northern-idaho' },
  { label: 'Greenstone Homes — Post Falls Community Schedules for North Place ($404,000–$517,000), Trutina at North Place 55+ ($415,000–$527,000), and Montrose ($497,000–$558,000; checked November–December 2026)', url: 'https://greenstonehomes.com/community/trutina-at-north-place' },
  { label: 'Architerra Homes (builder site): builds single-family homes in Post Falls (Foxtail $468,900–$611,600, The Parkllyn $470,500–$1,002,880, and upcoming The Post townhomes) and Coeur d’Alene (The Trails and The Enclave) across Debut, Iconic, and Signature collections; verified November–December 2026', url: 'https://myarchiterra.com/' },
  { label: 'Homes.com: Post Falls, ID Homes for Sale (median sale price $525,000 over the last 12 months, up 4%; median single-family sale price $540,000; average $302 per square foot; median list price $539,500; 734 sales in the last 12 months; checked October 27, 2026)', url: 'https://www.homes.com/post-falls-id/houses-for-sale/' },
  { label: 'Homes.com: Rathdrum, ID Homes for Sale (median sale price $520,000 over the last 12 months; site cost guide, published October 17, 2026, records the median single-family sale price at $547,435 and 370 sales; checked October 27, 2026)', url: 'https://www.homes.com/rathdrum-id/' },
  { label: 'Simplicity by Hayden Homes (builder site): on-your-land builder serving North Idaho, Kootenai, Bonner, and Benewah Counties, including Coeur d’Alene, Post Falls, Hayden, Sandpoint, and Rathdrum; checked December 2026', url: 'https://www.simplicity-homes.com/mlp/inland-northwest' },
  { label: 'Viking Construction (builder site): Hayden-based regional builder (~4,000+ Inland Northwest homes) active in Post Falls at Wildflower Meadows ($375,556–$376,220 twins), Montrose ($450,641 spec), and North Place East ($568,617 spec); checked November–December 2026', url: 'https://vikinghomes.com/north-idaho-communities/' },
  { label: 'Monarch Custom Homes (builder site): boutique custom home builder in Coeur d’Alene and surrounding North Idaho areas; its published process covers land and home design, permitting and plans, bidding and costs, allowances and specs, construction dates, and completion', url: 'https://www.monarchcustomhomes.com/' },
  { label: 'Atlas Building Group (builder site): Coeur d’Alene custom design-build firm building custom and semi-custom homes in North Idaho, including Atlas @ Trossicks in Rathdrum (from $558,000+ up to $756,500 tape-measured 44 ft 2 in RV Super-Bay Olympia A spec; verified December 2026)', url: 'https://www.atlasbuildinggroup.com/' },
  { label: 'Kootenai County Community Development: Residential Building Plan Review Submittal Checklist (site plan drawn to scale showing lot lines, easements, utility locations including well, water, power, gas, and septic, setbacks, driveways, and water features; slope and site disturbance questions)', url: 'https://www.kcgov.us/DocumentCenter/View/26392/Residential-Building-Plan-Review-Submittal-Checklist-PDF' },
  { label: 'Kootenai County: Application and Permit Forms (building permit application may be submitted online; Fast Track Permit program offers an expedited review pathway for eligible permits)', url: 'https://www.kcgov.us/221/Application-Permit-Forms' },
]
export const metadata: Metadata = {
  title: 'Cost to Build a House in North Idaho (2026): Custom On-Your-Land $/Sq Ft, Permits & Process',
  description:
    'What does it cost to build a house in North Idaho in 2026? Compare the $162/sq ft NAHB construction-only benchmark, Kootenai & Bonner County rural permits, well/septic site work, and custom vs. subdivision build routes.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title: 'Cost to Build a House in North Idaho (2026): $/Sq Ft, On-Your-Land Permits & Build Timeline',
    description:
      'Break down North Idaho custom vs. subdivision building costs, where the construction money goes by stage, Kootenai County Fast Track permits, and how to compare building on your land against active 2026 spec homes.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-10-27T00:00:00-07:00',
    modifiedTime: '2026-12-15T16:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Mountain-modern new construction home in North Idaho with attached RV Super-Bay and 2-car garage',
      },
    ],
  },
}
const faqs = [
  {
    q: 'How much does it cost to build a new home in North Idaho in 2026?',
    a: 'Across our verified December 2026 builder schedules, brand-new subdivision homes start at $375,556 for Post Falls twin homes (Wildflower Meadows), $404,000–$415,000 for Greenstone North Place and Trutina 55+ cottages, $414,990–$492,950 for Hayden Homes and Lennar detached single-family builds at Crown Reserve ($559,999+ in Monogram’s landscaped park enclave), $449,995 for D.R. Horton’s in-town Coeur d’Alene Pinewood condos, and $539,999+ at Monogram’s Thayer Farms North in Rathdrum. For a custom or on-your-land build, the NAHB 2024 Construction Cost Survey averages ~$162 per finished square foot ($428,215 on 2,647 sq ft) for construction alone — excluding land, well/septic, and site work.',
  },
  {
    q: 'Who builds new homes in North Idaho?',
    a: 'Active builders verified directly on builder schedules and the Coeur d’Alene MLS in December 2026 include D.R. Horton in Coeur d’Alene (Pinewood $449,995+ and Grand Mill $639,995–$799,995); Greenstone Homes in Post Falls (North Place, Trutina 55+, and Montrose $404K–$558K); Hayden Homes (+ Simplicity On-Your-Land) and Lennar at Crown Reserve ($414,990+ and $420,950–$492,950); Monogram Homes at Crown Reserve ($559,999+) and Rathdrum’s Thayer Farms North ($539,999+); Architerra Homes across Post Falls (Foxtail, The Parkllyn) and Coeur d’Alene (The Trails, The Enclave) from $468,900 to $1,002,880; Viking Construction ($375,556 twins to $568,617 specs); Atlas Building Group at Rathdrum’s Trossicks ($558,000–$756,500); plus Timbered Ridge, West Cliff, and Monarch Custom Homes.',
  },
  {
    q: 'Is new construction cheaper than buying an existing home in Post Falls or Rathdrum?',
    a: 'Entry base prices can start below city-wide resale medians (~$521,000–$525,000 in Post Falls and ~$520,000 in Rathdrum), such as $414,990 at Hayden Homes or $420,950 at Lennar in Crown Reserve, whereas Rathdrum’s shop-capable new builds at Thayer Farms North ($539,999+) and Atlas @ Trossicks ($558,000+) start right above the existing-home median. Because base prices often exclude rear sod, sprinklers, fencing, and window blinds, I always help you compare the finished move-in total — and any builder rate-buydown monthly savings — directly against turnkey resales.',
  },
  {
    q: 'How long does it take to build a new home in North Idaho?',
    a: 'A completed quick-move-in spec home can close in 30 to 45 days, a dirt-start subdivision build typically runs 6 to 9 months depending on permit timing and winter freeze cycles, and a custom build on raw land adds design, Kootenai County plan review (or Fast Track review where eligible), and well/septic site work on top. Always confirm start windows and winter weather delay terms in writing inside the builder contract.',
  },
  {
    q: 'Do I need my own real estate agent to buy new construction?',
    a: 'Under Idaho Code § 54-2085, the on-site sales team inside a model home represents the builder, and most North Idaho builders require your buyer’s agent to introduce or accompany you on Visit #1. Connecting with me before your first model-home stop — including through Assigned Agency (Idaho Code § 54-2088) on BHHS Jacklin-listed communities — puts a dedicated advocate in your corner to audit finished lot costs, compare builder contracts against resale options, and coordinate independent pre-drywall, final, and radon inspections.',
  },
  {
    q: 'What extra costs come with building on your own land in North Idaho?',
    a: 'The land price is only line one. On rural Kootenai or Bonner County acreage, budget for excavation, driveway rock or paving, power trenching, a private well, and a Panhandle Health District septic system on top of the construction contract. While the NAHB 2024 survey averages site work at 7.6% on a finished subdivision lot, raw North Idaho acreage varies widely by slope, tree clearing, aquifer rules, and distance to utilities — so get written parcel bids before signing a build contract.',
  },
]
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline: 'Cost to Build a House in North Idaho (2026): Custom On-Your-Land $/Sq Ft, Permits & Build Process',
  description:
    'What does it cost to build a house in North Idaho in 2026? Compare the $162/sq ft NAHB construction-only benchmark, Kootenai & Bonner County rural permits, well/septic site costs, and custom vs. subdivision build routes.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-10-27T00:00:00-07:00',
  dateModified: '2026-12-15T16:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'cost to build a house in North Idaho',
    'cost to build a house Idaho 2026',
    'building on your own land North Idaho',
    'Kootenai County building permit process',
    'custom home builders Coeur d Alene Idaho',
    'Simplicity on your land North Idaho',
  ],
  articleSection: 'Buyer Resources',
  wordCount: 1850,
  about: [
    {
      '@type': 'City',
      name: 'Post Falls',
      sameAs: 'https://en.wikipedia.org/wiki/Post_Falls,_Idaho',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kootenai County', containedInPlace: { '@type': 'State', name: 'Idaho' } },
    },
    {
      '@type': 'City',
      name: 'Rathdrum',
      sameAs: 'https://en.wikipedia.org/wiki/Rathdrum,_Idaho',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kootenai County', containedInPlace: { '@type': 'State', name: 'Idaho' } },
    },
  ],
  spatialCoverage: {
    '@type': 'AdministrativeArea',
    name: 'North Idaho',
    sameAs: 'https://en.wikipedia.org/wiki/Idaho_Panhandle',
    containedInPlace: { '@type': 'State', name: 'Idaho' },
  },
  mentions: [
    {
      '@type': 'City',
      name: 'Post Falls',
      sameAs: 'https://en.wikipedia.org/wiki/Post_Falls,_Idaho',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kootenai County', containedInPlace: { '@type': 'State', name: 'Idaho' } },
    },
    {
      '@type': 'City',
      name: 'Rathdrum',
      sameAs: 'https://en.wikipedia.org/wiki/Rathdrum,_Idaho',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kootenai County', containedInPlace: { '@type': 'State', name: 'Idaho' } },
    },
    {
      '@type': 'City',
      name: "Coeur d'Alene",
      sameAs: 'https://en.wikipedia.org/wiki/Coeur_d%27Alene,_Idaho',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kootenai County', containedInPlace: { '@type': 'State', name: 'Idaho' } },
    },
    {
      '@type': 'City',
      name: 'Hayden',
      sameAs: 'https://en.wikipedia.org/wiki/Hayden,_Idaho',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kootenai County', containedInPlace: { '@type': 'State', name: 'Idaho' } },
    },
    { '@type': 'Organization', name: 'National Association of Home Builders (NAHB)', url: 'https://www.nahb.org/' },
    { '@type': 'HomeAndConstructionBusiness', name: 'Architerra Homes', url: 'https://myarchiterra.com/' },
    { '@type': 'HomeAndConstructionBusiness', name: 'Viking Construction', url: 'https://vikinghomes.com/' },
    { '@type': 'HomeAndConstructionBusiness', name: 'Atlas Building Group', url: 'https://www.atlasbuildinggroup.com/' },
    { '@type': 'GovernmentOrganization', name: 'Kootenai County Community Development', url: 'https://www.kcgov.us/196/Community-Development' },
  ],
  citation: sources.map((source) => ({ '@type': 'WebPage', name: source.label, url: source.url })),
}
const faqSchema = {
'@context': 'https://schema.org',
'@type': 'FAQPage',
'@id': `${articleUrl}#faq`,
isPartOf: { '@id': `${articleUrl}#article` },
mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
}
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${articleUrl}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.realestatewithshirin.com' },
    { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.realestatewithshirin.com/articles' },
    { '@type': 'ListItem', position: 3, name: 'New Construction in North Idaho: Builders, Costs, and Process', item: articleUrl },
  ],
}
const costStages = [
  { stage: 'Interior finishes', share: '24.1%', width: '100' },
  { stage: 'Major systems rough-ins', share: '19.2%', width: '80' },
  { stage: 'Framing', share: '16.6%', width: '69' },
  { stage: 'Exterior finishes', share: '13.4%', width: '56' },
  { stage: 'Foundations', share: '10.5%', width: '44' },
  { stage: 'Site work', share: '7.6%', width: '32' },
  { stage: 'Final steps', share: '6.5%', width: '27' },
]
export default function NewConstructionNorthIdahoPage() {
return (
<>
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])) }} />
<section className="bg-[#F5EFE6] pt-36 pb-16">
<div className="max-w-5xl mx-auto px-6">
<nav className="text-sm text-[#66605A] mb-6 font-dm-sans" aria-label="Breadcrumb">
<Link href="/" className="hover:text-[#8B5416] transition-colors">Home</Link>
<span className="mx-2">·</span>
<a href="/articles" className="hover:text-[#8B5416] transition-colors">Articles</a>
<span className="mx-2">·</span>
<span className="text-[#5C5650]">New Construction in North Idaho</span>
</nav>
<div className="flex items-center gap-3 mb-6">
<span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">Buyer Resources</span>
<span className="text-[#66605A] text-xs font-dm-sans">·</span>
<span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
<span className="text-[#66605A] text-xs font-dm-sans">·</span>
<span className="text-xs text-[#66605A] font-dm-sans">Updated December 2026</span>
</div>
<h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Cost to Build a House in North Idaho (2026): On-Your-Land $/Sq Ft, Permits &amp; Build Process
</h1>
<p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            How custom on-your-land construction contracts differ from turnkey subdivision specs across Kootenai and Bonner Counties — where every dollar of the build budget goes by stage, Kootenai County’s permitting checklist, and how to compare raw-land building math against move-in-ready 2026 homes.</p>
<div className="flex items-center gap-4">
<Image
src="/images/shirin-headshot-studio.webp"
alt="Shirin Abplanalp, licensed realtor at Berkshire Hathaway HomeServices Jacklin Real Estate"
className="w-10 h-10 rounded-full object-cover"
width={40} height={40} sizes="40px" />
<div>
<p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
<p className="font-dm-sans text-xs text-[#66605A]">Licensed REALTOR® · Berkshire Hathaway HomeServices Jacklin Real Estate · October 27, 2026</p>
</div>
</div>
</div>
</section>
<div className="border-t border-[#E8DDD0]" />
<section className="bg-[#1C1A17] py-8">
<div className="max-w-5xl mx-auto px-6">
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
<div className="text-center">
<p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$375,556</p>
<p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Lowest Deeded New-Build Start</p>
<p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Post Falls Twin Homes · Verified Dec 2026</p>
</div>
<div className="text-center">
<p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$449,995</p>
<p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Lowest In-Town CdA 2-Car Build</p>
<p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">D.R. Horton Pinewood · Verified Dec 11, 2026</p>
</div>
<div className="text-center">
<p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$162</p>
<p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Construction Cost Per Square Foot</p>
<p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">NAHB 2024 survey · Construction only, lot excluded</p>
</div>
<div className="text-center">
<p className="font-cormorant text-3xl text-[#C4842A] font-semibold">10 Builders</p>
<p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Audited Across 5 North Idaho Cities</p>
<p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">CdA, Post Falls, Hayden, Rathdrum &amp; Sandpoint</p>
</div>
</div>
</div>
</section>
<section className="bg-[#FAFAF8] py-16">
<div className="max-w-5xl mx-auto px-6">
<div className="lg:grid lg:grid-cols-3 lg:gap-12">
<article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
<div className="mb-8 p-6 bg-[#1C1A17] text-[#FAF7F1] rounded-sm border border-[#C4842A]/40 space-y-3">
  <p className="text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
    Looking for Active 2026 New Construction Homes for Sale?
  </p>
  <p className="text-sm text-[#E8DDD0] leading-relaxed">
    This guide breaks down the <strong>cost-per-square-foot math, permitting checklist, and step-by-step process of building</strong>. To browse live move-in-ready spec homes, 10 compared North Idaho builders, sod/fence/HOA inclusion audits, and rate-buydown promos ($375,556 to $1.46M), go straight to our{' '}
    <Link href="/new-construction-directory" className="text-[#C4842A] font-semibold underline underline-offset-4">
      North Idaho New Construction Homes &amp; 10-Builder Directory →
    </Link>
  </p>
  <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
    <Link href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders" className="text-[#FAF7F1] hover:text-[#C4842A] underline underline-offset-4">
      Coeur d’Alene New Construction ($449,995+ Pinewood &amp; Grand Mill) →
    </Link>
    <Link href="/areas/post-falls-idaho/new-construction" className="text-[#FAF7F1] hover:text-[#C4842A] underline underline-offset-4">
      Post Falls 10-Subdivision Hub →
    </Link>
  </div>
</div>
<p className="mb-6">
                New construction in North Idaho starts, on paper, below the median existing home in several corridors — depending on which town and product tier you shop. Checked directly against builder schedules and the Coeur d’Alene MLS in December 2026, entry new construction spans $375,556 single-level twin homes in Post Falls (Wildflower Meadows), $404,000–$415,000 single-level Greenstone cottages at North Place and Trutina 55+, $414,990–$492,950 detached single-family homes at Crown Reserve in Post Falls ($559,999+ in Monogram’s fully landscaped park enclave), $449,995 2-car-garage in-town condos at D.R. Horton’s Pinewood in Coeur d’Alene ($639,995–$799,995 at Spokane River Grand Mill), and $539,999+ shop-capable single-family homes at Monogram’s Thayer Farms North in Rathdrum. Against that, the 12-month median sale price for all homes sits around $521,000–$525,000 in Post Falls, $520,000 in Rathdrum, and ~$601,000 in Coeur d’Alene. The gap between a base starting price and a finished move-in total is the whole subject of this article: a starting price is a base plan on a standard lot, and the finished price is what you actually pay.
</p>
<p className="mb-10">Compare all 12 audited North Idaho spec pockets and 10 builders side by side in our{' '}<Link href="/new-construction-directory" className="text-[#8B5416] font-semibold hover:underline">North Idaho New Construction Homes &amp; Builder Directory</Link>, explore{' '}<Link href="/areas/post-falls-idaho/new-construction" className="text-[#8B5416] hover:underline">new construction homes for sale in Post Falls, Idaho</Link>, or compare all five cities in{' '}<Link href="/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint" className="text-[#8B5416] hover:underline">our flagship North Idaho city comparison</Link>.</p>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                The Three Ways to Buy New in North Idaho
</h2>
<p className="mb-6">
                <strong className="text-[#1C1A17]">A spec or move-in ready home.</strong> The builder built it on the builder schedule and priced it finished. Architerra Homes, for example, lists move-in ready homes alongside its floor plans on its own site, checked October 27, 2026. This is the fastest route and the one with the fewest decisions, and the price you see is closest to the price you pay.
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">A production home in a subdivision.</strong> You choose a community, a floor plan, and a lot, pick finishes from the builder options list, and the builder builds it. Most new homes on the Rathdrum Prairie and in Post Falls are sold this way. Your real price decisions are the lot premium, the structural options, and the design center upgrades, in that order.
</p>
<p className="mb-10">
                <strong className="text-[#1C1A17]">A custom or on-your-land build.</strong> You own, or buy, the land, and a builder builds a plan on it. Simplicity by Hayden Homes builds this way across Kootenai, Bonner, and Benewah Counties, and custom builders like Monarch Custom Homes and Atlas Building Group in the Coeur d&apos;Alene area work the same ground at a higher finish level. This route gives the most control and carries the most variables, because the site costs sit on top of the construction contract.
</p>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                The Builders Working Here
</h2>
<p className="mb-6">
                <strong className="text-[#1C1A17]">Architerra Homes</strong> (<a href="https://myarchiterra.com/" target="_blank" rel="noopener noreferrer" className="text-[#8B5416] underline hover:text-[#6E3D1F]">myarchiterra.com</a>) is the local production builder with one of the widest North Idaho footprints across Post Falls and Coeur d’Alene: Foxtail ($468,900–$611,600 available specs) and The Parkllyn ($470,500–$1,002,880 specs, plus upcoming The Post townhomes) in Post Falls, alongside The Trails and The Enclave in Coeur d’Alene. Its collections run from Debut through Iconic to Signature (offered exclusively in gated The Enclave) — see my full{' '}<Link href="/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide" className="text-[#8B5416] font-semibold hover:underline">Architerra Homes Buyer’s Guide</Link>.
</p>
<p className="mb-6">
                Inside Post Falls’ multi-builder <strong className="text-[#1C1A17]">Crown Reserve</strong> corridor, <strong className="text-[#1C1A17]">Hayden Homes</strong> starts detached single-family 1- and 2-story plans at <strong>$414,990</strong> (1,323–3,195 sq ft across 9 plans — see my{' '}<Link href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide" className="text-[#8B5416] font-semibold hover:underline">Hayden Homes Crown Reserve Guide</Link>), <strong className="text-[#1C1A17]">Lennar</strong> offers five 2-story Cottage plans from <strong>$420,950 to $492,950</strong> (1,526–2,196 sq ft), and <strong className="text-[#1C1A17]">Monogram Homes</strong> builds 19 park-enclave homesites from <strong>$559,999+</strong> with full front/back sod, sprinklers, white vinyl fencing, and optional 32-ft RV bays — plus <strong className="text-[#1C1A17]">Thayer Farms North</strong> in Rathdrum starting from <strong>$539,999+</strong> with optional 24×32×12 detached shop packages.
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">Greenstone Homes</strong> anchors three Post Falls neighborhoods — all-ages <strong className="text-[#1C1A17]">North Place</strong> ($404,000–$517,000), age-qualified <strong className="text-[#1C1A17]">Trutina at North Place 55+</strong> ($415,000–$527,000), and park-lined <strong className="text-[#1C1A17]">Montrose</strong> ($497,000–$558,000) — while <strong className="text-[#1C1A17]">D.R. Horton</strong> anchors Coeur d’Alene’s attainable in-town 2-car-garage condos at <strong className="text-[#1C1A17]">Pinewood</strong> ($449,995–$574,995 on the Downtown/Midtown border) and Spokane River &amp; Centennial Trail residences at <strong className="text-[#1C1A17]">Grand Mill</strong> ($639,995–$799,995).
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">Viking Construction</strong>, based in Hayden (~4,000+ Inland Northwest homes built), delivers Post Falls’ lowest-priced brand-new single-level Riverview Twin Homes at Wildflower Meadows ($375,556–$376,220) alongside Towne Series specs in Montrose ($450,641) and North Place East ($568,617). <strong className="text-[#1C1A17]">Simplicity by Hayden Homes</strong> is the dedicated on-your-land route across Kootenai, Bonner, and Benewah Counties; <strong className="text-[#1C1A17]">Monarch Custom Homes</strong> is a boutique custom builder in Coeur d’Alene; and <strong className="text-[#1C1A17]">Atlas Building Group</strong> builds custom homes plus Rathdrum’s <strong className="text-[#1C1A17]">Atlas @ Trossicks</strong> ($558,000+ up to our tape-measured $756,500 44 ft 2 in pull-through RV Super-Bay Olympia A spec).
</p>
<p className="mb-10">
                Treat that list as a starting point, not a ranking. Builders open and close communities as phases sell, small local builders work one subdivision at a time and may not appear in a portal listing at all, and the right question for any builder is the same: what does the finished home, on the lot you want, with the options you will actually choose, cost in writing?
</p>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                What It Costs: Starting Price, Finished Price, and Cost Per Square Foot
</h2>
<p className="mb-6">
                The cleanest national benchmark is the National Association of Home Builders 2024 Construction Cost Survey, checked October 27, 2026. Builders reported an average construction cost of $428,215 for a 2,647 square foot home, about $162 per finished square foot. Construction was 64.4% of the average final sales price of $665,298, which means roughly a third of a finished subdivision price is the lot, financing, overhead, and margin, not lumber and labor. That survey is national, not a North Idaho bid, so use it to understand the structure of a price, not to price your home.
</p>
<p className="mb-6">
                Locally, the structure shows up in the spread. The Post Falls median single-family sale price is $540,000 and the average price is $302 per square foot across all homes sold in the last 12 months (Homes.com, checked October 27, 2026). Rathdrum&apos;s median single-family sale price is $547,435 in our cost guide, published October 17, 2026. A new home at the Crown Reserve or Thayer Farms starting price sits below those medians only until the lot premium and the options list are added, which is normal and not a trick. It is simply how the price is assembled, and it is why the comparison that matters is finished price against finished price.
</p>
<div className="my-8 p-6 bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm">
<h3 className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-5">
                  Where the Construction Money Goes (NAHB 2024)
</h3>
<div className="space-y-4">
{costStages.map((row) => (
<div key={row.stage}>
<div className="flex justify-between mb-1">
<span className="font-dm-sans text-sm font-semibold text-[#1C1A17]">{row.stage}</span>
<span className="font-dm-sans text-xs text-[#5C5650]">{row.share} of construction cost</span>
</div>
<div className="w-full bg-[#E8DDD0] h-7 rounded-none overflow-hidden">
<div className="h-7 rounded-none" style={{ width: `${row.width}%`, backgroundColor: '#C4842A' }} />
</div>
</div>
                  ))}
</div>
<p className="font-dm-sans text-xs text-[#66605A] mt-4">Source: NAHB Construction Cost Survey, 2024, checked October 27, 2026. Shares are of construction cost only and exclude the finished lot. The remaining share is other costs at 2.1%. Interior finishes are the largest single stage, which is why design center choices move the final price more than any other decision after the lot.</p>
</div>
<p className="mb-10">
                Read the chart as a buyer, not as trivia. Interior finishes, at 24.1% of construction cost, are the largest stage and the one you control most directly through options and upgrades. Site work, at 7.6%, is the stage that varies most between a subdivision lot, where it is already done and priced into the lot, and raw prairie land, where it is yours to pay for separately.
</p>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Where the Building Is Happening: Post Falls and the Rathdrum Prairie
</h2>
<p className="mb-6">
                Post Falls is the volume market. Homes.com counted 734 sales there in the last 12 months, checked October 27, 2026, and the new communities sit on the prairie side of the city along the Highway 41 corridor, where Architerra&apos;s Foxtail community sits adjacent to Treaty Rock Elementary School on the Rathdrum Prairie, per the builder community page. Growth in Post Falls is infill of a city that already has services, schools, and I-90 access in place.
</p>
<p className="mb-6">
                Rathdrum is the growth rate story. Our Rathdrum cost guide records it as the fastest growing of the five cities in the flagship comparison, at 6.2% annual population growth, and the Rathdrum Prairie north and west of Post Falls is where much of that growth lands. Thayer Farms North, with its mix of traditional homesites and shop lots, is the current example in the listings checked October 27, 2026.
</p>
<p className="mb-10">
                The prairie has conditions a city buyer never has to price. Some properties are on a well and septic rather than city water and sewer, winter wind and temperature swings are stronger than in town, and road and access questions matter on the rural edge. Our{' '}<a href="/articles/buying-property-prairie-wells-septic-roads" className="text-[#8B5416] hover:underline">guide to buying property on the prairie</a>{' '}covers wells, septic, and roads, and our{' '}<a href="/articles/buying-land-north-idaho-cost-per-acre-perc-power-access" className="text-[#8B5416] hover:underline">guide to buying land in North Idaho</a>{' '}covers cost per acre, perc tests, and power access for the on-your-land route.
</p>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                The Process, Step by Step
</h2>
<p className="mb-6">
                <strong className="text-[#1C1A17]">1. Choose the route before the community.</strong> Spec home, production build, or custom on your land are three different purchases with three different contracts, timelines, and risk profiles. Decide which one you are buying first, then compare builders inside that route.
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">2. Get the finished price in writing.</strong> Base price, lot premium, structural options, design selections, and any builder incentives, on one sheet, before you sign. If a number is an allowance, ask what happens when the actual selection costs more than the allowance, because that difference is a change to your price.
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">3. Financing follows the route.</strong> A spec or production home usually closes with a standard mortgage when the home is complete, and the builder may offer incentives tied to a preferred lender, which are worth comparing against your own lender on total cost, not just rate. A custom build on your land typically uses a construction loan that converts or is replaced at completion. Either way, qualify for the finished price, not the starting price.
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">4. Permits and plan review.</strong> In a subdivision, the builder handles permits as part of the build. On your own land in unincorporated Kootenai County, the county residential submittal checklist, checked October 27, 2026, requires a site plan drawn to scale showing lot lines and dimensions, easements, utility locations including well, water, power, gas, and septic, setbacks from property lines, driveways, and any lakes, ponds, wetlands, or drainages, plus slope and site disturbance information. The county accepts building permit applications online and runs a Fast Track pathway for eligible permits. Inside a city, that city building department is the permitting authority instead.
</p>
<p className="mb-6">
                <strong className="text-[#1C1A17]">5. Selections, change orders, and the build stages.</strong> The build follows the same stages as the NAHB cost chart above: site work, foundation, framing, exterior finishes, major systems, interior finishes, and final steps. Every change after signing is a change order, so ask how changes are priced and approved before the first one, and keep your selections inside the allowances you budgeted at step 2.
</p>
<p className="mb-10">
                <strong className="text-[#1C1A17]">6. Walkthrough, closing, and warranty.</strong> Before closing there is a walkthrough where you list items to complete or correct. Get that list, the completion terms, and the builder warranty in writing, and ask exactly what the warranty covers, who services it, and for how long, because warranty terms are set by each builder contract and are not standard across builders. Then the home closes like any other purchase, and you hold the keys to a home no one has lived in.
</p>
<div className="my-8 p-6 bg-[#1C1A17] rounded-sm">
<h3 className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-5">
                  Five Questions to Ask Every Builder
</h3>
<p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-4">
                    <span className="text-[#F5EFE6] font-semibold">The finished price:</span> what is the total, in writing, for this plan on this lot with the options I want, and which items are allowances?
</p>
<p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-4">
                    <span className="text-[#F5EFE6] font-semibold">The timeline:</span> when would construction start, what completion terms are in the contract, and how are weather and delay handled?
</p>
<p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-4">
                    <span className="text-[#F5EFE6] font-semibold">The changes:</span> how are change orders priced and approved, and what is the deadline for selections?
</p>
<p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-4">
                    <span className="text-[#F5EFE6] font-semibold">The warranty:</span> what does it cover, for how long, and who do I call when something needs service?
</p>
<p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed">
                    <span className="text-[#F5EFE6] font-semibold">The representation:</span> what is your policy on buyers bringing their own agent, and does my agent need to be registered at my first visit?
</p>
</div>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                New Construction Against the Existing Home Alternative
</h2>
<p className="mb-6">
                The honest comparison is not new against old. It is this finished new home, on this lot, at this finished price, against the existing homes the same money buys in the same school district. In Post Falls, the $525,000 median sale price buys an existing single-family home today, with a yard that is already landscaped and a location that is already established. In Rathdrum, the $520,000 median does the same. A new home at a similar finished price buys current code, current systems, a builder warranty, and the floor plan you chose, in a neighborhood that is still being built around you.
</p>
<p className="mb-8">
                Neither answer is right for everyone, and the starting prices in this article should never be the reason you choose. Run both searches side by side, at the finished price, and let the specific homes decide.
</p>
<div className="my-10">
  <HandPickedListCard
    variant="new-construction"
    sourcePath="/articles/new-construction-north-idaho-builders-costs-process"
    defaultArea="Post Falls & Rathdrum"
    eyebrowOverride="CUSTOM BUILD VS. MOVE-IN-READY HOMES"
    headlineOverride="Weighing Building on Your Own Land Against Move-In-Ready New Homes?"
    subheadOverride="Share your target area and budget below — I’ll email active move-in-ready new builds alongside buildable land examples so you can compare real numbers side by side."
  />
</div>
<h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Sources and Scope
</h2>
<div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-6"><ul className="space-y-3">{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#96601A] hover:underline">{source.label}</a></li>)}</ul></div>
<p className="text-sm mb-10">
                Originally published October 27, 2026 and updated December 15, 2026 against direct North Idaho builder release schedules and the Coeur d’Alene MLS: Crown Reserve in Post Falls starts from $414,990 (Hayden Homes), $420,950–$492,950 (Lennar), and $559,999+ (Monogram Homes Park Enclave); Greenstone Post Falls spans $404,000–$558,000 across North Place, Trutina 55+, and Montrose; D.R. Horton Coeur d’Alene spans $449,995–$574,995 at Pinewood and $639,995–$799,995 at Grand Mill; Architerra Homes spans $468,900–$1,002,880 across Foxtail, The Parkllyn, The Trails, and The Enclave (<a href="https://myarchiterra.com/" target="_blank" rel="noopener noreferrer" className="text-[#8B5416] underline">myarchiterra.com</a>); and Rathdrum new-build subdivisions start from $539,999+ at Monogram’s Thayer Farms North and $558,000+ at Atlas @ Trossicks. Starting prices reflect base elevations before lot premiums, design selections, and post-closing yard items, and change without notice — always verify lot-specific contract addenda in writing. Twelve-month market medians are Homes.com benchmarks checked October 27, 2026 (Post Falls $525,000 all-home / $540,000 single-family median across 734 sales; Rathdrum $520,000 all-home / $547,435 single-family median). Construction cost stage shares are from the NAHB 2024 Construction Cost Survey ($428,215 average construction cost, ~$162/sq ft on 2,647 sq ft, representing 64.4% of $665,298 average final sales price), used strictly to illustrate national cost structure rather than a local bid. Permit details reflect Kootenai County Community Development checklists for unincorporated county parcels. This guide is general real estate education, not legal, tax, or engineering advice.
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
<div className="bg-[#1C1A17] rounded-sm p-8 mt-4">
<p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">From Shirin</p>
<div className="flex items-start gap-5 mb-6">
<Image
src="/images/shirin-headshot-studio.webp"
alt="Shirin Abplanalp"
className="w-14 h-14 rounded-full object-cover flex-shrink-0"
width={56} height={56} sizes="56px" />
<div>
<p className="font-cormorant text-2xl text-[#F5EFE6] font-semibold mb-1">Shirin Abplanalp</p>
<p className="font-dm-sans text-sm text-[#9A9590]">Licensed REALTOR® · Berkshire Hathaway HomeServices Jacklin Real Estate · {LICENSE_SHORT_LABEL}</p>
</div>
</div>
<p className="font-dm-sans text-[#9A9590] leading-relaxed mb-6">
                  A model home is designed to make the decision feel finished before the numbers are. My job in a new construction purchase is the unglamorous part: the finished price against the existing home alternative, the allowances and change order terms, and whether the lot you are picturing is the lot in the contract. If you are weighing a build in Post Falls, Rathdrum, or anywhere in North Idaho, I can help you run that comparison honestly, with no pressure and no pitch.
</p>
<div className="flex flex-col sm:flex-row gap-4">
<a
href="/contact"
className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
>
                    Start a Conversation
</a>
<div className="flex flex-col gap-1 justify-center">
<a href={PHONE_HREF} className="font-dm-sans text-sm text-[#9A9590] hover:text-[#C4842A] transition-colors">{PHONE_DISPLAY}</a>
<a href={`mailto:${EMAIL}`} className="font-dm-sans text-sm text-[#9A9590] hover:text-[#C4842A] transition-colors">{EMAIL}</a>
</div>
</div>
</div>
<p className="font-dm-sans text-xs text-[#66605A] mt-6 leading-relaxed">
                Data sources: Direct North Idaho builder schedules (verified November–December 2026), Coeur d’Alene MLS via BHHS Jacklin Real Estate, Homes.com city market benchmarks, the NAHB Construction Cost Survey 2024, and Kootenai County Community Development, as detailed in Sources and Scope above. Prices and incentives change as lots sell, so confirm the current finished price in writing for any specific homesite.
</p>
</article>
<aside className="lg:col-span-1 mt-12 lg:mt-0">
<div className="sticky top-28 space-y-6">
<div className="bg-[#1C1A17] rounded-sm p-6">
<p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">New Construction at a Glance</p>
<p className="font-dm-sans text-xs text-[#9A9590] mb-4">North Idaho · Verified December 2026</p>
<div className="space-y-3">
{[
                      { range: 'Crown Reserve, Post Falls', desc: 'Hayden from $414,990 · Lennar $420,950–$492,950 · Monogram $559,999+' },
                      { range: 'North Place, Trutina 55+ & Montrose', desc: 'Greenstone Homes · $404,000–$558,000 · Cottages & Clearwater ranchers' },
                      { range: 'Pinewood & Grand Mill, Coeur d’Alene', desc: 'D.R. Horton · $449,995 in-town condos to $799,995 Spokane River trail' },
                      { range: 'Thayer Farms North & Trossicks, Rathdrum', desc: 'Monogram $539,999+ shop lots · Atlas $558,000–$756,500 RV Super-Bay' },
                      { range: 'Foxtail, Parkllyn, Trails & Enclave', desc: 'Architerra Homes · $468,900–$1,002,880 across Post Falls & CdA' },
                      { range: 'On Your Own Land', desc: 'Simplicity by Hayden Homes & custom builders · Kootenai & Bonner' }
                    ].map((item) => (
<div key={item.range} className="border-b border-[#2C2A27] pb-3 last:border-0 last:pb-0">
<p className="font-dm-sans text-sm font-semibold text-[#C4842A]">{item.range}</p>
<p className="font-dm-sans text-xs text-[#9A9590] mt-0.5">{item.desc}</p>
</div>
                    ))}
</div>
</div>
<div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
<p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">Your Local Advisor</p>
<Image src="/images/shirin-headshot-studio.webp" alt="Shirin Abplanalp" className="w-16 h-16 rounded-full object-cover mb-3" width={64} height={64} sizes="64px" />
<p className="font-cormorant text-xl text-[#1C1A17] font-semibold mb-1">Shirin Abplanalp</p>
<p className="font-dm-sans text-xs text-[#66605A] mb-4">Licensed REALTOR® · Berkshire Hathaway HomeServices Jacklin Real Estate · #{LICENSE_NUMBER}</p>
<a href="/contact" className="block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-4 transition-colors">
                    Thinking of Building New?
</a>
</div>
<div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
<p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">Related Resources</p>
<div className="space-y-4">
<Link href="/new-construction-directory" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">North Idaho New Construction &amp; 10-Builder Directory →</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">All 12 audited spec pockets ($375.6K–$1.46M), sod/fence audits &amp; rate buydowns</p>
</Link>
<div className="border-t border-[#E8DDD0] pt-4">
<Link href="/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">Coeur d’Alene New Construction Guide →</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">$449,995 Pinewood vs. Spokane River Grand Mill &amp; CdA custom builders</p>
</Link>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<a href="/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">North Idaho City Comparison</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">All five cities, head to head, the flagship comparison</p>
</a>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<a href="/areas/rathdrum-idaho" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">Rathdrum Real Estate</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">The area guide for the prairie growth market</p>
</a>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<Link href="/areas/post-falls-idaho/new-construction" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">New Construction Homes for Sale in Post Falls</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">All active Post Falls subdivisions, builders, 55+ Trutina &amp; live specs</p>
</Link>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<a href="/areas/post-falls-idaho" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">Post Falls Real Estate</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">The area guide for the volume new construction market</p>
</a>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<a href="/articles/how-much-do-homes-cost-rathdrum-idaho" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">Rathdrum Home Prices 2026</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">What the same budget buys in existing Rathdrum homes</p>
</a>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<a href="/articles/how-much-do-homes-cost-post-falls-idaho" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">Post Falls Home Prices 2026</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">The existing home prices new construction competes with</p>
</a>
</div>
<div className="border-t border-[#E8DDD0] pt-4">
<a href="/articles/buying-land-north-idaho-cost-per-acre-perc-power-access" className="block group">
<p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">Buying Land in North Idaho</p>
<p className="font-dm-sans text-xs text-[#66605A] mt-1">Cost per acre, perc, power, and access for the build route</p>
</a>
</div>
</div>
</div>
</div>
</aside>
</div>
</div>
</section>
<div className="border-t border-[#E8DDD0]" />
<section className="bg-[#1C1A17] py-20">
<div className="max-w-3xl mx-auto px-6 text-center">
<p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">Ready to Explore</p>
<h2 className="font-cormorant text-4xl md:text-5xl text-[#F5EFE6] mb-6 leading-tight font-semibold">
            Weighing a Build Against a Resale?
</h2>
<p className="font-dm-sans text-[#9A9590] text-lg mb-10 leading-relaxed">
            Let&apos;s compare the finished price of the new home you are picturing against what the same money buys in an existing home nearby, before you sign a builder contract.
</p>
<div className="flex flex-col sm:flex-row gap-4 justify-center">
<a href="/contact" className="bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold py-4 px-8 transition-colors">
              Start the Conversation
</a>
<a href="/articles" className="border border-[#5C5650] hover:border-[#9A9590] text-[#9A9590] hover:text-[#F5EFE6] font-dm-sans font-semibold py-4 px-8 transition-colors">
              More Articles
</a>
</div>
</div>
</section>
</>
  )
}
