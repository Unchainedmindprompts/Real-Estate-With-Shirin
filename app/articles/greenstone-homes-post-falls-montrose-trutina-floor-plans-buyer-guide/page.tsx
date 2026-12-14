import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import { AGENT_AUTHOR_STUB, BRAND_PUBLISHER_STUB, placeStub, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import { EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { IDX_NEW_CONSTRUCTION_POST_FALLS } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/greenstone-north-place-rancher-post-falls.jpg'

const sources = [
  {
    label:
      'Greenstone Homes, Trutina at North Place (55+) community & published floor-plan schedule, Post Falls (checked November 23, 2026): eight single-level Cottage and Rancher ownership plans spanning $415,000 (Hamilton, 998 sq ft, 2 bd / 2 ba) to $527,000 (Springfield Rancher, 1,586 sq ft, 3 bd / 2 ba), plus planned Future Lodge and Cottage Home Promo ($5,000 presale / $10,000 quick-move-in)',
    url: 'https://greenstonehomes.com/community/trutina-at-north-place',
  },
  {
    label:
      'Greenstone Homes, North Place & Montrose Post Falls community schedules (checked November 23, 2026): all-ages North Place Cottage Collection base schedule $404,000–$504,000 (998–1,664 sq ft, zero-step entry options, HOA lawn care & partial snow removal) and Springfield Rancher $517,000; Montrose Clearwater Series $497,000–$558,000 across seven 1,586–2,338 sq ft plans set inside 60 acres of parks and 5+ miles of trails',
    url: 'https://greenstonehomes.com/community/north-place',
  },
  {
    label:
      'Greenstone Homes, Coeur d’Alene Place comparison schedule (checked August 19, 2026): sub-$500,000 cottage plans and ~$537,000 starting base on the 1,586 sq ft Springfield Rancher in Coeur d’Alene vs. $517,000 at North Place and $497,000 at Montrose in Post Falls',
    url: 'https://greenstonehomes.com/community/coeur-dalene-place',
  },
  {
    label:
      'U.S. Department of Housing and Urban Development (HUD) — Fair Housing Act & Housing for Older Persons Act (HOPA, 42 U.S.C. § 3607): federal 80% age-55+ occupancy qualification governing age-restricted communities such as Trutina at North Place',
    url: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons',
  },
  {
    label:
      'Idaho Department of Health and Welfare (DHW) — Idaho Radon Program (checked November 11, 2026): Kootenai County sits in EPA Radon Zone 1; new-construction radon-resistant features cost $300–$500 vs. $1,500–$3,500 post-closing mitigation',
    url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2085 (Real Estate Brokerage Representation & Agency Disclosure): statutory agency disclosure duties when representing buyers in new-construction builder transactions',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX (checked November 23, 2026): 37 Active and Coming Soon Post Falls listings with Year Built 2025+',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
  },
]

export const metadata: Metadata = {
  title: 'Greenstone Homes Post Falls (2026): Montrose vs. North Place vs. Trutina 55+ Floor Plans & Prices',
  description:
    'Independent buyer’s guide to Greenstone Homes in Post Falls, Idaho ($404K–$558K): comparing North Place, Trutina 55+, and Montrose floor plans, why the same 1,586 sq ft Springfield plan varies by $30K, HOA rules & Visit #1 representation.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title: 'Greenstone Homes Post Falls: Montrose vs. North Place vs. Trutina 55+ Floor Plans ($404K–$558K)',
    description:
      'Side-by-side guide to all 3 Greenstone Homes Post Falls communities: Cottage Collection vs. Clearwater ranchers, the $30,000 same-plan spread, HOA snow/lawn rules, and Visit #1 buyer registration.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-08T13:30:00-08:00',
    modifiedTime: '2026-12-14T14:00:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Single-level charcoal Greenstone rancher at North Place in Post Falls with three-car front-entry garage and cleared winter driveway',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Greenstone Homes Post Falls (2026): Montrose vs. North Place vs. Trutina 55+ Floor Plans',
    description:
      'Compare every Greenstone Homes Post Falls neighborhood ($404K–$558K), same-plan pricing spreads, HOA snow/lawn fine print, and Visit #1 buyer registration.',
    images: [ogImageUrl],
  },
}

const faqs = [
  {
    q: 'Which communities does Greenstone Homes build in Post Falls, Idaho in 2026?',
    a: 'Checked November 23, 2026 on Greenstone’s official schedules, Greenstone Homes actively builds in three Post Falls neighborhoods: (1) North Place ($404,000–$517,000, an all-ages master plan south of Prairie Avenue between Idaho Road and Greensferry Road offering rear-alley cottages and front-entry ranchers), (2) Trutina at North Place ($415,000–$527,000, an age-qualified 55+ resort enclave inside North Place near Prairie Falls Golf Club), and (3) Montrose ($497,000–$558,000, an established central Post Falls community off Satsop and Poleline with 60 acres of parks, 5+ miles of paved trails, and seven Clearwater Series rancher and family floor plans from 1,586 to 2,338 sq ft).',
  },
  {
    q: 'Why does the exact same Greenstone Springfield Rancher cost $497K in Montrose, $517K in North Place, and $527K in Trutina 55+?',
    a: 'Greenstone builds its 1,586 sq ft, 3-bedroom, 2-bath front-entry Springfield Rancher across multiple Kootenai County neighborhoods, and the base-price spread reflects neighborhood land, HOA services, and amenity infrastructure rather than a different house frame. Checked November 23, 2026, the Springfield starts at $497,000 in Montrose (standard all-ages park/trail HOA), $517,000 in all-ages North Place, and $527,000 inside Trutina 55+ (which funds age-restricted 55+ resort programming and the planned Future Prairie Lodge posted on site for pool, gym, events, and community garden amenities) — compared with roughly $537,000 for the same plan east in Coeur d’Alene Place (checked August 19, 2026).',
  },
  {
    q: 'What is the difference between Greenstone’s Cottage Collection and Clearwater Series in Post Falls?',
    a: 'Greenstone’s Cottage Collection (998 to 1,664 sq ft, $404,000–$504,000 all-ages base / $415,000–$470,000 Trutina 55+) uses rear alley-entry 1-car or 2-car garages so front porches face landscaped pedestrian greenbelts, with HOA lawn care, partial snow removal, and optional zero-step entries. Greenstone’s Clearwater Series in Montrose (1,586 to 2,338 sq ft, $497,000–$558,000 across seven 3- and 4-bedroom plans) features traditional street-facing 2-car garages, private fenced-yard potential, and larger single-level and family footprints without alley-HOA maintenance fees.',
  },
  {
    q: 'What incentives and lender promotions does Greenstone Homes offer in Post Falls?',
    a: 'Checked November 23, 2026, Greenstone publishes a Cottage Home Promo offering $5,000 on pre-sale cottages or $10,000 on completed quick-move-in Cottage Collection homes toward closing costs or interest-rate buydowns, alongside preferred-lender closing-cost or Design Studio incentives through CMG Home Loans on eligible North Place, Trutina 55+, and Montrose homes. Always compare the full CMG Loan Estimate (APR, origination fees, and permanent vs. temporary rate structure) side by side against an independent North Idaho lender before locking.',
  },
  {
    q: 'Can Greenstone Homes build a 3-car or tall RV garage in Post Falls?',
    a: 'Greenstone’s published Cottage Collection plans in North Place and Trutina 55+ are engineered around 1-car (Hamilton, Victoria) or 2-car rear-alley garages, and Montrose prioritizes cohesive front streetscapes with 2-car front-entry garages rather than 14-foot RV doors or detached shops. If indoor Sprinter, wakeboat, or fifth-wheel storage is on your must-have list, compare Monogram Homes’ park enclave at Crown Reserve ($559,999+ with optional 32-ft RV bay), Millsap Landing ($659,000 RV-bay spec), or our tape-measured North Idaho RV Garage & Shop Directory before committing to a Greenstone lot.',
  },
  {
    q: 'Do I need to register my buyer’s agent before visiting a Greenstone model home in Post Falls?',
    a: 'Yes. Like nearly every regional production builder in Kootenai County, Greenstone’s on-site community sales representatives represent Greenstone Homes — not the buyer — and enforce a Visit #1 buyer’s-agent registration policy. Also note that Montrose and North Place East include phases built by Viking Construction, which operates completely separate model-home registration from Greenstone. Contact Shirin before walking into either builder’s model home or registering online so your independent representation, finished-cost audit, and pre-drywall/radon inspection advocacy are protected.',
  },
]

const communityComparisonRows = [
  {
    feature: 'Location & Corridor',
    northPlace: 'South of Prairie Ave · Idaho Rd to Greensferry Rd',
    trutina: 'Enclave inside North Place · Near Prairie Falls Golf',
    montrose: 'Central Post Falls · Satsop Ave & Poleline Corridor',
  },
  {
    feature: 'Age Qualification',
    northPlace: 'All-Ages (100% buyer resale pool)',
    trutina: 'Age-Qualified 55+ (Federal HOPA 80% rule)',
    montrose: 'All-Ages (100% buyer resale pool)',
  },
  {
    feature: 'Nov 2026 Base Price Band',
    northPlace: '$404,000 – $517,000',
    trutina: '$415,000 – $527,000',
    montrose: '$497,000 – $558,000 (Viking spec at $450,641)',
  },
  {
    feature: 'Square Footage & Bedrooms',
    northPlace: '998 – 1,664 sq ft · 2–3 beds · 2 baths',
    trutina: '998 – 1,664 sq ft · 2–3 beds · 2 baths',
    montrose: '1,586 – 2,338 sq ft · 3–4 beds · 2–2.5 baths',
  },
  {
    feature: '1,586 sq ft Springfield Rancher Base',
    northPlace: '$517,000 (front-entry 2-car)',
    trutina: '$527,000 (front-entry 2-car)',
    montrose: '$497,000 (front-entry 2-car · lowest in county)',
  },
  {
    feature: 'Garage & Yard Style',
    northPlace: 'Rear-alley 1–2 car cottages + front-entry rancher',
    trutina: 'Rear-alley 1–2 car cottages + front-entry rancher',
    montrose: 'Traditional front-entry garages & private yards',
  },
  {
    feature: 'Parks, Lodge & HOA Maintenance',
    northPlace: 'Haystack/Penrose parks; Cottage lawn & partial snow',
    trutina: 'Future Prairie Lodge (pool, gym, events & garden) + Cottage lawn/snow',
    montrose: '60 acres of finished parks & 5+ miles of paved trails',
  },
]

const cottageAndRancherSchedule = [
  {
    plan: 'Hamilton',
    series: 'Cottage · 1-Car Alley',
    specs: '998 sq ft · 2 bd / 2 ba · 1-story',
    northPlace: '$404,000 – $449,000',
    trutina: '$415,000',
    montrose: '—',
  },
  {
    plan: 'Victoria',
    series: 'Cottage · 1-Car Alley',
    specs: '1,248 sq ft · 2 bd / 2 ba · 1-story',
    northPlace: '$419,000 – $464,000',
    trutina: '$430,000',
    montrose: '—',
  },
  {
    plan: 'Oak Harbor',
    series: 'Cottage · 2-Car Alley',
    specs: '1,194 sq ft · 3 bd / 2 ba · 1-story',
    northPlace: '$434,000 – $479,000',
    trutina: '$445,000',
    montrose: '—',
  },
  {
    plan: 'Sonoma',
    series: 'Cottage · 2-Car Alley',
    specs: '1,194 sq ft · 3 bd / 2 ba · 1-story',
    northPlace: '$434,000 – $479,000',
    trutina: '$445,000',
    montrose: '—',
  },
  {
    plan: 'Astoria',
    series: 'Cottage · 2-Car Alley',
    specs: '1,366 sq ft · 3 bd / 2 ba · 1-story',
    northPlace: '$444,000 – $489,000',
    trutina: '$455,000',
    montrose: '—',
  },
  {
    plan: 'Seaside',
    series: 'Cottage · 2-Car Alley',
    specs: '1,366 sq ft · 2 bd / 2 ba · 1-story',
    northPlace: '$444,000 – $489,000',
    trutina: '$455,000',
    montrose: '—',
  },
  {
    plan: 'Monterey',
    series: 'Cottage · 2-Car Alley',
    specs: '1,664 sq ft · 3 bd / 2 ba · 1-story',
    northPlace: '$459,000 – $504,000',
    trutina: '$470,000',
    montrose: '—',
  },
  {
    plan: 'Springfield',
    series: 'Clearwater Rancher · 2-Car Front',
    specs: '1,586 sq ft · 3 bd / 2 ba · 1-story',
    northPlace: '$517,000',
    trutina: '$527,000',
    montrose: '$497,000 (Entry of 7-plan series)',
  },
  {
    plan: 'Clearwater Upper Plans (6 add’l layouts)',
    series: 'Clearwater Rancher & Family · 2-Car Front',
    specs: '1,700+ – 2,338 sq ft · 3–4 bd / 2–2.5 ba',
    northPlace: '—',
    trutina: '—',
    montrose: 'Up to $558,000',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Greenstone Homes Post Falls (2026): Montrose vs. North Place vs. Trutina 55+ Floor Plans & Prices',
  description:
    'Independent November–December 2026 buyer’s guide to Greenstone Homes in Post Falls, Idaho ($404,000–$558,000): comparing North Place, Trutina 55+, and Montrose floor plans, the $30,000 Springfield Rancher price spread, HOA snow/lawn rules, and Visit #1 representation.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-08T13:30:00-08:00',
  dateModified: '2026-12-14T14:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'Greenstone Homes Post Falls',
    'Montrose Post Falls Greenstone Homes',
    'North Place Post Falls floor plans',
    'Trutina Post Falls Greenstone',
    'Greenstone Clearwater series Post Falls',
  ],
  articleSection: 'Post Falls New Construction',
  wordCount: 2450,
  about: [placeStub('postFalls')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes',
      url: 'https://greenstonehomes.com/community/north-place',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Viking Construction',
      url: 'https://vikinghomes.com/north-idaho-communities/',
    },
    {
      '@type': 'Place',
      name: 'Montrose, Post Falls, Idaho',
    },
    {
      '@type': 'Place',
      name: 'North Place, Post Falls, Idaho',
    },
    {
      '@type': 'Place',
      name: 'Trutina at North Place, Post Falls, Idaho',
    },
    {
      '@type': 'Legislation',
      name: 'Housing for Older Persons Act (HOPA), 42 U.S.C. § 3607',
      legislationIdentifier: '42 U.S.C. § 3607',
      url: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2085 — Brokerage Representation & Agency Disclosure',
      legislationIdentifier: 'Idaho Code § 54-2085',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Department of Health and Welfare — Radon Program',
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
      name: 'Greenstone Homes Post Falls Buyer Guide',
      item: articleUrl,
    },
  ],
}

export default function GreenstoneHomesPostFallsBuyerGuidePage() {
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
            <Link href="/" className="hover:text-[#8B5416] transition-colors">
              Home
            </Link>
            <span className="mx-2">·</span>
            <Link href="/articles" className="hover:text-[#8B5416] transition-colors">
              Articles
            </Link>
            <span className="mx-2">·</span>
            <Link
              href="/areas/post-falls-idaho/new-construction"
              className="hover:text-[#8B5416] transition-colors"
            >
              Post Falls New Construction
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Greenstone Homes Post Falls</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Post Falls Builder Deep Dive · SRES®
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">12 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Updated December 8, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Greenstone Homes in Post Falls, Idaho: Comparing Montrose, North Place &amp; Trutina 55+ Floor Plans Side by Side
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Longtime regional builder <strong>Greenstone Homes</strong> anchors three of Post Falls’ most-walked neighborhoods — <strong>North Place ($404,000–$517,000)</strong>, <strong>Trutina at North Place 55+ ($415,000–$527,000)</strong>, and <strong>Montrose ($497,000–$558,000)</strong>. Yet national portals scramble those listings together without explaining why the <em>exact same 1,586 sq ft Springfield Rancher</em> carries a <strong>$30,000 base-price spread</strong> inside Post Falls (and $40,000 compared to Coeur d’Alene Place), how rear-alley cottages handle January snow windrows, or what happens if you walk into a Greenstone model unrepresented on Visit #1.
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
              <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp, SRES®</p>
              <p className="font-dm-sans text-xs text-[#66605A]">
                Licensed REALTOR® &amp; SRES® · Lives in Post Falls · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#E8DDD0]" />

      {/* 4-Stat Snapshot Bar */}
      <section className="bg-[#1C1A17] py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$404K–$517K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">North Place (All-Ages)</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">998–1,664 sq ft cottages &amp; rancher</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$415K–$527K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Trutina 55+ Resort</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">8 single-level plans · Future Lodge</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$497K–$558K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Montrose Clearwater</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">1,586–2,338 sq ft · 60 ac parks</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$5K / $10K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Cottage Promo</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Presale / QMI + CMG lender options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              <p className="mb-6">
                If you are comparing{' '}
                <Link
                  href="/areas/post-falls-idaho/new-construction"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  new construction homes for sale in Post Falls, Idaho
                </Link>
                , Greenstone Homes occupies a distinct lane between entry-level national tract production and custom infill. Rather than dropping isolated cul-de-sacs onto raw prairie gravel, Greenstone designs cohesive master-planned streetscapes — pairing front-porch pedestrian greenbelts, neighborhood parks, and paved trail networks across Post Falls and Coeur d’Alene.
              </p>
              <p className="mb-6">
                Because I live right here in Post Falls and represent buyers across every local builder (see how independent representation works on our{' '}
                <Link href="/post-falls-realtor" className="text-[#8B5416] hover:underline font-medium">
                  Post Falls, Idaho REALTOR® hub
                </Link>{' '}
                and filter all 12 verified 55+ and single-level pockets in our{' '}
                <Link
                  href="/55-plus-single-level-directory"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  North Idaho 55+, Zero-Step &amp; Single-Level Directory
                </Link>
                ), this builder guide focuses specifically on <strong>Greenstone Homes’ blueprint pricing math across Montrose, North Place, and Trutina</strong>.
              </p>
              <div className="bg-[#F5EFE6] border-l-4 border-[#C4842A] p-5 mb-10 text-sm text-[#4A443E] leading-relaxed">
                <strong className="text-[#1C1A17]">Looking specifically for 55+ lifestyle, Trutina buy-vs-rent rules, or established 55+ resales?</strong>{' '}
                Read my dedicated{' '}
                <Link
                  href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Trutina at North Place (55+) Floor Plans, Lodge, Buy-vs-Rent &amp; Established 55+ Comparison Guide
                </Link>{' '}
                alongside my flagship{' '}
                <Link
                  href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Retiring to North Idaho SRES® Guide (2026–2027 Idaho vs. Washington Taxes, Hospitals &amp; Winter Snow)
                </Link>
                .
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                1. All Three Greenstone Post Falls Communities Side by Side
              </h2>
              <p className="mb-6">
                Before looking at individual floor plans, match the neighborhood structure to how you actually live. Two of Greenstone’s Post Falls communities —{' '}
                <a
                  href="https://greenstonehomes.com/community/north-place"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  North Place
                </a>{' '}
                and{' '}
                <a
                  href="https://greenstonehomes.com/community/trutina-at-north-place"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Trutina at North Place (55+)
                </a>{' '}
                — sit side by side south of Prairie Avenue between Idaho Road and Greensferry Road near Prairie Falls Golf Club. The third, <strong>Montrose</strong>, sits slightly farther south and central off Satsop Avenue and Poleline Avenue, where 60 acres of neighborhood parks and more than 5 miles of paved trails are already mature and green.
              </p>

              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Greenstone Homes Post Falls Neighborhood Matrix (Checked Nov 23, 2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[660px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Comparison Factor</th>
                        <th className="py-3 px-4 font-semibold">North Place (All-Ages)</th>
                        <th className="py-3 px-4 font-semibold">Trutina (55+ Resort)</th>
                        <th className="py-3 px-4 font-semibold">Montrose (Clearwater)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {communityComparisonRows.map((row) => (
                        <tr
                          key={row.feature}
                          className="border-b border-[#E8DDD0] last:border-0 bg-[#F5EFE6] text-sm"
                        >
                          <td className="py-3 px-4 font-semibold text-[#1C1A17]">{row.feature}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.northPlace}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.trutina}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.montrose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. Every Published Greenstone Post Falls Floor Plan &amp; The $30,000 Springfield Spread
              </h2>
              <p className="mb-6">
                Here is the pricing detail that immediately pays off for analytical buyers: Greenstone builds the <strong>exact same 1,586-square-foot, 3-bedroom, 2-bath front-entry Springfield Rancher</strong> in four different Kootenai County neighborhoods — at four completely different base starting prices:
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6">
                <li>
                  <strong className="text-[#1C1A17]">$497,000 in Montrose (Post Falls):</strong> Traditional all-ages front-entry rancher lot surrounded by 60 acres of finished parks and 5+ miles of Centennial-linked paved trails.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">$517,000 in All-Ages North Place (Post Falls):</strong> Positioned south of Prairie Avenue inside the newer North Place master plan.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">$527,000 in Trutina at North Place 55+ (Post Falls):</strong> Qualified under the federal{' '}
                  <a
                    href="https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Housing for Older Persons Act (HOPA, 42 U.S.C. § 3607)
                  </a>
                  , carrying a $10,000 premium over adjacent all-ages North Place (and $30,000 over Montrose) to fund dedicated 55+ resort programming and the posted <strong>Future Prairie Lodge (pool, gym, events &amp; community garden)</strong>.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">~$537,000 in Coeur d’Alene Place (Coeur d’Alene):</strong> Checked August 19, 2026 on Greenstone’s{' '}
                  <a
                    href="https://greenstonehomes.com/community/coeur-dalene-place"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Coeur d’Alene Place schedule
                  </a>
                  , illustrating the ~$20,000 to $40,000 land premium for crossing east from Post Falls into Coeur d’Alene city limits for the identical blueprint.
                </li>
              </ul>

              <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                <div className="bg-[#1C1A17] px-5 py-4">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                    Published Greenstone Floor Plans Across Post Falls (Checked Nov 23, 2026)
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[660px]">
                    <thead>
                      <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                        <th className="py-3 px-4 font-semibold">Plan</th>
                        <th className="py-3 px-4 font-semibold">Collection &amp; Garage</th>
                        <th className="py-3 px-4 font-semibold">Sq Ft &amp; Beds</th>
                        <th className="py-3 px-4 font-semibold">North Place</th>
                        <th className="py-3 px-4 font-semibold">Trutina 55+</th>
                        <th className="py-3 px-4 font-semibold">Montrose</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cottageAndRancherSchedule.map((row) => (
                        <tr
                          key={row.plan}
                          className="border-b border-[#E8DDD0] last:border-0 bg-[#F5EFE6] text-sm"
                        >
                          <td className="py-3 px-4 font-semibold text-[#1C1A17]">{row.plan}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.series}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.specs}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.northPlace}</td>
                          <td className="py-3 px-4 font-semibold text-[#1C1A17]">{row.trutina}</td>
                          <td className="py-3 px-4 text-[#5C5650]">{row.montrose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-dm-sans text-xs text-[#66605A] px-5 py-3.5 bg-[#F5EFE6] border-t border-[#E8DDD0]">
                  Source: Greenstone Homes official Trutina 55+, North Place, Montrose, and Cottage Collection pages, checked November 23, 2026. Published base prices exclude lot premiums and Design Studio selections. Confirm active lot releases and exact spec sheets in writing prior to offer.
                </p>
              </div>

              <HandPickedListCard
                variant="new-construction"
                sourcePath="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide"
                defaultArea="Post Falls & Rathdrum"
                eyebrowOverride="FRIENDLY LOCAL GUIDANCE · GREENSTONE POST FALLS"
                headlineOverride="Comparing Montrose, North Place, or Trutina 55+? I’m Happy to Share Current Move-In Homes."
                subheadOverride="Tap your floor-plan priorities below and I’ll email active move-in-ready homes, compare lot and finish inclusions across communities, and help keep your buyer-representation options open before your first model visit."
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Cottage Collection vs. Clearwater Series: 4 Physical Tradeoffs to Walk in Person
              </h2>
              <p className="mb-6">
                On a smartphone screen, a 1,366-square-foot 3-bedroom Cottage in North Place ($444,000+ Astoria) and a 1,586-square-foot 3-bedroom Clearwater Rancher in Montrose ($497,000 Springfield) look almost interchangeable. On the ground in December snow and July heat, four structural differences separate them — here is our December 14, 2026 on-site visual comparison contrasting Greenstone’s picket-fence rear-alley Cottage Collection against its street-facing single-level Ranchers:
              </p>

              {/* 4-Photo Editorial Comparison Grid: Alley Cottages (2807, 2808, 2804) vs. Front-Entry Rancher (2815) */}
              <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/trutina-board-and-batten-cottage-white-picket-fence.webp"
                    alt="Single-level taupe and black board-and-batten Greenstone Cottage Collection home in Post Falls with white picket fence and cleared winter walkway"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">Cottage Collection Front Elevation:</strong> Board-and-batten single-level porch &amp; white picket fence fronting a cleared pedestrian walk (zero front garage door).
                  </figcaption>
                </figure>
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/trutina-charcoal-shingle-cottage-white-shutters.webp"
                    alt="Charcoal lap and tan shingle-gable single-level Greenstone cottage with white shutters, covered porch, and white picket fence in Post Falls"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">Shingle-Gable Cottage Styling:</strong> Compact courtyard lawn maintained by the Cottage HOA across North Place and Trutina 55+.
                  </figcaption>
                </figure>
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/trutina-rear-alley-garages-winter-plowed-aprons.webp"
                    alt="Plowed rear asphalt alley and cleared concrete driveway aprons across two-car rear-entry Greenstone cottage garages in December snow"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">Rear-Alley Cottage Garages:</strong> Photographed Dec 14, 2026 — plowed asphalt rear lane &amp; cleared 2-car concrete aprons.
                  </figcaption>
                </figure>
                <figure className="border border-[#E2D8C8] rounded-sm overflow-hidden bg-[#F5EFE6] flex flex-col">
                  <Image
                    src="/images/trutina-north-place-post-falls/north-place-two-car-front-entry-single-level-rancher.webp"
                    alt="Street-facing two-car single-level Greenstone rancher at North Place in Post Falls with covered Craftsman porch and cleared winter driveway"
                    width={2400}
                    height={1350}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5C5650] border-t border-[#E2D8C8] leading-snug">
                    <strong className="text-[#1C1A17]">Street-Facing Single-Level Rancher:</strong> Traditional front-entry 2-car garage &amp; full concrete driveway for buyers preferring street access over an alley.
                  </figcaption>
                </figure>
              </div>
              <div className="my-8 p-6 bg-[#1C1A17] rounded-sm space-y-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                  What to Audit Before Picking a Greenstone Homesite
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">1. Rear-Alley Garage Width &amp; Winter Snow Windrows:</strong> The Hamilton ($404K–$415K) and Victoria ($419K–$430K) cottages pair attainable detached single-level living with a <strong>1-car rear-alley garage</strong>, while Oak Harbor, Sonoma, Astoria, Seaside, and Monterey step up to a <strong>2-car rear-alley garage</strong>. Always verify rear alley turning clearance for full-size pickup trucks, where HOA snowplows stack alley windrows, and whether your apron faces north (winter ice shade) or south (fast solar melt).
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">2. “Zero-Step Entry Options” Must Be Locked Early:</strong> Greenstone explicitly highlights zero-step entry options on its Cottage Collection — a major advantage for{' '}
                  <Link
                    href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                    className="text-[#C4842A] hover:underline"
                  >
                    55+ and aging-in-place buyers
                  </Link>
                  . However, whether a specific completed spec home has zero steps from the garage into the mudroom depends on that lot’s stem-wall grading. We check physical threshold height, 36-inch doorway clearance, and curbless vs. stepped shower pans on video before you write an offer.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">3. Private Fenced Dog Yard vs. Lock-and-Leave Greenbelt:</strong> Cottage Collection homes trade big private backyards for HOA-mowed front courtyard greenbelts and partial snow removal (always confirm the exact snow-depth trigger in inches in the HOA maintenance matrix). If you want a traditional 6-foot fenced backyard for large dogs or a garden — or a 4-bedroom layout up to 2,338 sq ft — Montrose’s Clearwater Series fits better.
                </p>
                <p className="font-dm-sans text-sm text-[#C4BDB4] leading-relaxed">
                  <strong className="text-[#F5EFE6]">4. Need a 3-Car or Tall RV Garage? Pivot Early:</strong> Neither Trutina cottages nor standard Montrose Clearwater lots are designed for 14-foot RV doors or detached workshops. Buyers who need indoor Sprinter, wakeboat, or camper storage alongside single-level living should compare Monogram’s park enclave in our{' '}
                  <Link
                    href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                    className="text-[#C4842A] hover:underline"
                  >
                    Crown Reserve builder guide
                  </Link>{' '}
                  or filter tape-measured homes in our{' '}
                  <Link href="/rv-garage-directory" className="text-[#C4842A] hover:underline">
                    Verified RV Garage &amp; Shop Directory
                  </Link>
                  .
                </p>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                4. Auditing Finished Cost, CMG Lender Promos &amp; Multi-Builder Subdivisions
              </h2>
              <p className="mb-6">
                Checked November 23, 2026, Greenstone advertises two primary buyer incentives in Post Falls: the <strong>Cottage Home Promo</strong> ($5,000 on pre-sale cottages or $10,000 on completed quick-move-in cottages toward closing costs or rate buydown) and financing or Design Studio packages tied to affiliated lender <strong>CMG Home Loans</strong>. To make sure those credits genuinely lower your net cost:
              </p>
              <ul className="list-disc pl-6 space-y-3 mb-8">
                <li>
                  <strong className="text-[#1C1A17]">Run our Finished-Home Worksheet:</strong> Add lot premiums, Design Studio cabinet/countertop/flooring selections, window blinds across 14–22 windows, refrigerator, washer/dryer, and any excluded rear fencing before comparing a base banner price against a Post Falls resale home — see{' '}
                  <Link
                    href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    What Post Falls Builders Don’t Include in Base Price
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    New Construction Under $425K in Post Falls
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Test Radon Before Closing (EPA Zone 1):</strong> Per the{' '}
                  <a
                    href="https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Department of Health and Welfare Radon Program
                  </a>
                  , Kootenai County sits in EPA Radon Zone 1 (where new-build passive radon-resistant rough-ins run $300–$500 vs. $1,500–$3,500 for post-closing active mitigation). Even on brand-new energy-efficient homes, schedule an independent third-party pre-drywall inspection, final inspection, and 48-hour closed-house radon test.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Register Across Both Builders in Montrose &amp; North Place:</strong> Both Montrose and North Place East also feature active homes built by <strong>Viking Construction</strong> (for example, Viking’s $450,641 Cambridge 1416 single-level spec in Montrose and $568,617 4-bedroom spec in North Place East). Under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Code § 54-2085
                  </a>
                  , on-site model reps owe fiduciary duties to their builder employer. Reaching out to me before Visit #1 lets me register you cleanly with Greenstone <em>and</em> Viking so we can pit standing spec incentives side by side.
                </li>
              </ul>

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
                        className="text-sm text-[#96601A] hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm mb-10">
                Published December 8, 2026 from primary builder schedules and Coeur d’Alene MLS data checked November 23, 2026 (plus Coeur d’Alene Place comparative context checked August 19, 2026). Builder base prices, lot premiums, HOA dues, maintenance matrices, and CMG / Cottage promotional terms change without notice and must be verified in writing on the lot-specific contract addendum before signing. General real estate education only; not legal, tax, or engineering advice.
              </p>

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

              {/* Author / Visit #1 CTA Card */}
              <div className="bg-[#1C1A17] rounded-sm p-8 mt-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                  Touring Montrose, North Place or Trutina 55+?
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
                      Shirin Abplanalp
                    </p>
                    <p className="font-dm-sans text-sm text-[#9A9590]">
                      Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
                    </p>
                  </div>
                </div>
                <p className="font-dm-sans text-[#9A9590] leading-relaxed mb-6">
                  Text, call, or message me before you step into a Greenstone model home so I can register your independent buyer representation on Visit #1, pull active quick-move-in spec sheets across Montrose, North Place, and Trutina 55+, and walk any lot on unedited video if you’re shopping from out of state.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Register With Shirin Before Visit #1
                  </Link>
                  <a
                    href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Browse 37 Live Post Falls New Builds ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    Greenstone Quick Reference
                  </p>
                  <p className="font-dm-sans text-xs text-[#9A9590] mb-4">
                    Post Falls schedules checked Nov 23, 2026
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">North Place (All-Ages)</p>
                      <p className="text-[#C4842A] font-semibold">$404,000 – $517,000</p>
                      <p className="text-xs text-[#9A9590]">7 alley cottages + Springfield rancher</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Trutina at North Place (55+)</p>
                      <p className="text-[#C4842A] font-semibold">$415,000 – $527,000</p>
                      <p className="text-xs text-[#9A9590]">Age-qualified 55+ + Future Lodge</p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Montrose (Clearwater)</p>
                      <p className="text-[#C4842A] font-semibold">$497,000 – $558,000</p>
                      <p className="text-xs text-[#9A9590]">7 front-entry plans · 1,586–2,338 sq ft</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    Related Post Falls Guides
                  </p>
                  <ul className="space-y-2.5 text-sm font-dm-sans">
                    <li>
                      <Link
                        href="/new-construction-directory"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        North Idaho New Construction &amp; 10-Builder Directory →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/55-plus-single-level-directory"
                        className="text-[#1C1A17] hover:text-[#8B5416] font-semibold underline underline-offset-4"
                      >
                        Verified 55+, Zero-Step &amp; Single-Level Directory →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/areas/post-falls-idaho/new-construction"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        All 10 Post Falls New-Build Communities →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/55-plus-single-level-new-construction-post-falls-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Trutina 55+ Buy vs. Rent, Lodge &amp; Established 55+ Resales →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Retiring to North Idaho: Taxes, Healthcare &amp; 55+ Living →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Crown Reserve: Hayden vs. Lennar vs. Monogram →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        What Base Prices Exclude (Sod, Fence &amp; Blinds) →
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
