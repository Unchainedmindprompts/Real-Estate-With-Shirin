import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import { AGENT_AUTHOR_STUB, BRAND_PUBLISHER_STUB, placeStub, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import { EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { IDX_NEW_CONSTRUCTION_POST_FALLS } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/share/post-falls-prairie.jpg'

const sources = [
  {
    label:
      'Hayden Homes, Crown Reserve community page, Post Falls (checked November 23, 2026): single-family 1- and 2-story plans starting from $414,990 (3–5 beds, 2–3 baths, 1,323–3,195 sq ft, 2–3 car garages), 14 quick-move-in homes listed, and Unwrap Your Savings event advertising 3.99% 1-year temporary FHA buydown to 5.99% permanent or up to $20,000 on select homes',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
    ownIdx: false,
  },
  {
    label:
      'Lennar, Crown Reserve community page, Post Falls (checked November 23, 2026): five published single-family cottage plans ranging from $420,950 to $492,950 (3–4 beds, 2.5 baths, 1,526–2,196 sq ft, all two-story layouts; Willow 3 bed / 2.5 bath / 1,526 sq ft benchmark plan)',
    url: 'https://www.lennar.com/new-homes/idaho/inland-northwest/post-falls/crown-reserve',
    ownIdx: false,
  },
  {
    label:
      'Monogram Homes, Crown Reserve park-enclave release, Post Falls (checked November 24, 2026): 19 homesites ringing a central private park starting at $559,999+, including single-level Stratford (1,512 sq ft, optional 32-ft RV garage) and Lexington (1,761 sq ft, ~$629,999, oversized 3-car/RV configurations) with full front/back sod, underground sprinklers, and white vinyl fencing included standard',
    url: 'https://www.monogrambuilt.com/',
    ownIdx: false,
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate (checked November 23, 2026): 37 Active and Coming Soon Post Falls listings with Year Built 2025+',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
    ownIdx: true,
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2085 (Brokerage Representation) & § 54-2088 (Assigned Agency Representation)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
    ownIdx: false,
  },
]

export const metadata: Metadata = {
  title: 'Crown Reserve Post Falls: Hayden vs. Lennar vs. Monogram',
  description:
    'Compare all 3 builders at Crown Reserve in Post Falls, ID: Hayden Homes ($414,990+), Lennar ($420,950–$492,950), and Monogram Homes ($559,999+ RV-bay plans).',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title: 'Crown Reserve Post Falls: Hayden vs. Lennar vs. Monogram',
    description:
      'Compare all 3 builders at Crown Reserve in Post Falls, ID: Hayden Homes ($414,990+), Lennar ($420,950–$492,950), and Monogram Homes ($559,999+ RV-bay plans).',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-11-29T00:00:00-08:00',
    modifiedTime: '2026-12-14T19:30:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
}

const faqs = [
  {
    q: 'Where is Crown Reserve located in Post Falls, Idaho?',
    a: 'Crown Reserve sits in north-central Post Falls near the N Spokane Street and Poleline Avenue prairie corridor. That position gives residents flat Rathdrum Prairie streets (~40 inches of average annual snowfall), mountain views toward Mt. Spokane, roughly 6 to 8 minutes south to Interstate 90, 12 to 15 minutes east to Coeur d’Alene, and 25 to 30 minutes west into Spokane.',
  },
  {
    q: 'Which builders are building inside Crown Reserve in 2026, and how do their prices compare?',
    a: 'Three distinct builders actively sell inside Crown Reserve (checked November 23–24, 2026): Hayden Homes starts at $414,990 across 1,323 to 3,195 sq ft 1- and 2-story plans (with 14 quick-move-in homes listed); Lennar prices its five two-story cottage plans between $420,950 and $492,950 (1,526 to 2,196 sq ft); and regional builder Monogram Homes builds a 19-lot park enclave starting at $559,999+ (with 1,761 sq ft Lexington specs around $629,999) that includes full front/back landscaping, sprinklers, white vinyl fencing, and optional 32-foot RV bays.',
  },
  {
    q: 'Does Lennar offer single-level ranch floor plans in Crown Reserve?',
    a: 'No — and that catches many buyers off guard when browsing portal thumbnails. Checked November 23, 2026 on Lennar’s Crown Reserve schedule, all five of Lennar’s published plans ($420,950–$492,950, 1,526–2,196 sq ft) are 2.5-bath two-story homes. If you specifically want a single-level rancher inside Crown Reserve, focus on Hayden Homes’ single-story elevations ($414,990+ lineup) or Monogram Homes’ single-level Stratford (1,512 sq ft) and Lexington (1,761 sq ft) plans in the park enclave.',
  },
  {
    q: 'Can you get a 3-car or RV garage in Crown Reserve Post Falls?',
    a: 'Yes, depending on which builder section you choose. Lennar’s narrower cottage lots focus on compact two-story footprints, whereas Hayden Homes offers 2- and 3-car garage configurations across select plans, and Monogram Homes’ 19-lot park enclave ($559,999+) offers true oversized 3-car and optional 32-foot deep RV-garage bays on single-level plans like the Stratford and Lexington. Always confirm clear garage door height (12 ft vs. 8–10 ft) in writing before signing.',
  },
  {
    q: 'Which Crown Reserve builder includes backyard sod, sprinklers, and fencing in the price?',
    a: 'Monogram Homes stands out in Crown Reserve by including front and rear sod, full underground irrigation, and white vinyl perimeter fencing in its standard park-enclave specification ($559,999+). Production base prices from national/regional tract builders often include front-yard landscaping only unless a specific quick-move-in spec sheet or promotional addendum adds rear sod and fencing. Always request the lot-specific inclusion addendum before comparing a $420K base price against a $560K turnkey package.',
  },
  {
    q: 'How do I coordinate buyer representation across Hayden, Lennar, and Monogram at Crown Reserve?',
    a: 'Even though Hayden Homes, Lennar, and Monogram Homes build inside the same Post Falls master plan, each builder operates its own separate sales office and Visit #1 registration list, where on-site listing agents represent the builder/seller under Idaho Code § 54-2085. Reach out to Shirin before signing in at a model home or builder website so she can coordinate your Visit #1 introduction across all three sections — including dedicated buyer-side Assigned Agency under Idaho Code § 54-2088 where BHHS Jacklin Real Estate represents Hayden Homes — giving you side-by-side floor-plan, finished-cost, and rate-buydown comparisons in one trip.',
  },
]

const builderMatrix = [
  {
    feature: 'Published Price Band (Nov 2026)',
    hayden: 'From $414,990+',
    lennar: '$420,950 – $492,950',
    monogram: 'From $559,999+ (~$629,999 Lexington)',
  },
  {
    feature: 'Square Footage & Bed/Bath Range',
    hayden: '1,323 – 3,195 sq ft · 3–5 bd · 2–3 ba',
    lennar: '1,526 – 2,196 sq ft · 3–4 bd · 2.5 ba',
    monogram: '1,512 – 1,761+ sq ft · 3–4 bd · 2+ ba',
  },
  {
    feature: 'Single-Level (1-Story) Availability',
    hayden: 'Yes — both 1-story & 2-story plans',
    lennar: 'No — all 5 published plans are 2-story',
    monogram: 'Yes — single-level Stratford & Lexington focus',
  },
  {
    feature: 'Garage & RV-Bay Options',
    hayden: '2-car & select 3-car options',
    lennar: 'Standard 2-car cottage footprint',
    monogram: '3-car & optional 32-ft RV garage bay',
  },
  {
    feature: 'Backyard Sod, Sprinklers & Fence',
    hayden: 'Verify per spec / option sheet (often front standard)',
    lennar: 'Bundled interior finishes; verify rear yard per lot',
    monogram: 'Included standard (front/back sod, sprinklers & white vinyl fence)',
  },
  {
    feature: 'Selection & Incentive Style',
    hayden: '14 quick move-ins + structural/finish options; 3.99%/5.99% FHA promo or up to $20K',
    lennar: '“Everything’s Included” fixed packages; preferred-lender closing promos',
    monogram: '19 park-enclave lots around central private park; semi-custom regional finish quality',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline: 'Crown Reserve Post Falls: Hayden Homes vs. Lennar vs. Monogram Floor Plans Compared (2026)',
  description:
    'Side-by-side November 2026 buyer comparison of Hayden Homes ($414,990+), Lennar ($420,950–$492,950), and Monogram Homes ($559,999+ park enclave) inside Crown Reserve in Post Falls, Idaho.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-11-29T00:00:00-08:00',
  dateModified: '2026-12-14T19:30:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'Crown Reserve Post Falls Idaho',
    'Hayden Homes Crown Reserve Post Falls',
    'Lennar Crown Reserve Post Falls',
    'Monogram Homes Crown Reserve Post Falls',
    'new construction homes for sale Post Falls Idaho',
  ],
  articleSection: 'Post Falls New Construction',
  wordCount: 2150,
  about: [placeStub('postFalls')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('coeurDalene'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Hayden Homes',
      url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Lennar',
      url: 'https://www.lennar.com/new-homes/idaho/inland-northwest/post-falls/crown-reserve',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Monogram Homes',
      url: 'https://www.monogrambuilt.com/',
    },
    {
      '@type': 'Place',
      name: 'Crown Reserve, Post Falls, Idaho',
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
    { '@type': 'ListItem', position: 3, name: 'Crown Reserve Post Falls Builder Comparison', item: articleUrl },
  ],
}

export default function CrownReservePostFallsComparisonPage() {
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
            <span className="text-[#5C5650]">Crown Reserve Builder Comparison</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Post Falls Subdivision Deep Dive
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">11 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Verified November 2026</span>
          </div>

          <h1 className="font-cormorant text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            Crown Reserve Post Falls: Comparing Hayden Homes, Lennar &amp; Monogram Floor Plans Side by Side
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Crown Reserve in north-central Post Falls is the rare North Idaho neighborhood where <strong>three completely different builders</strong> — <strong>Hayden Homes ($414,990+)</strong>, <strong>Lennar ($420,950–$492,950)</strong>, and <strong>Monogram Homes ($559,999+ park enclave)</strong> — sell side by side off N Spokane Street and Poleline Avenue. On a map, it looks like one subdivision. On a contract, the floor plans, single-level options, RV-garage bays, and backyard inclusions could hardly be more different.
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$414,990+</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Hayden Homes Start</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">1,323–3,195 sq ft · 14 quick move-ins</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$420.9K–$493K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Lennar Cottage Series</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">5 plans · 1,526–2,196 sq ft · All 2-story</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$559,999+</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Monogram Park Enclave</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">19 lots · Sod/fence included · 32’ RV option</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">3 Sections</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">1 Coordinated Visit</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Compare plans &amp; inclusions side by side</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              <p className="mb-6">
                When buyers search for{' '}
                <Link href="/areas/post-falls-idaho/new-construction" className="text-[#8B5416] hover:underline font-medium">
                  new construction homes for sale in Post Falls, Idaho
                </Link>
                , Crown Reserve almost always lands near the top of the list — and for good reason. Set on flat Rathdrum Prairie ground off N Spokane Street and Poleline Avenue, it keeps you roughly 6 to 8 minutes from I-90 while giving you three competing builders inside one neighborhood boundary.
              </p>

              <p className="mb-10">
                Having three builders in one neighborhood gives you rare side-by-side choice across floor plans, preferred-lender rate buydowns, and quick-move-in timelines — and connecting with a dedicated{' '}
                <Link href="/post-falls-realtor" className="text-[#8B5416] hover:underline font-medium">
                  Post Falls, Idaho REALTOR®
                </Link>{' '}
                before your first model-home visit lets us coordinate your introduction across all three sections smoothly (including dedicated buyer-side representation under Idaho Code § 54-2088 where BHHS Jacklin Real Estate represents Hayden Homes). Because each builder packages its homes differently, walking into Lennar expecting a single-level 3-car rancher — or comparing Hayden’s $414,990 base elevation directly against Monogram’s $559,999 fully landscaped and fenced park-enclave home without adjusting for backyard costs — leads to apples-to-oranges math.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                Side-by-Side Matrix: Hayden Homes vs. Lennar vs. Monogram at Crown Reserve
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#F5EFE6]">
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider text-[#C4842A]">Comparison Point</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Hayden Homes</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Lennar</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Monogram Homes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {builderMatrix.map((row, idx) => (
                      <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white border-t border-[#E8DDD0]' : 'bg-[#F5EFE6] border-t border-[#E8DDD0]'}>
                        <td className="p-3.5 font-semibold text-[#1C1A17] align-top">{row.feature}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.hayden}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.lennar}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.monogram}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-xs text-[#66605A] px-4 py-3 bg-[#F5EFE6] border-t border-[#E8DDD0]">
                  Verified November 23–24, 2026 from each builder’s Crown Reserve release schedule. Prices, quick-move-in counts, and lender promotions shift regularly — confirm lot-specific addenda before signing.
                </p>
              </div>

              <HandPickedListCard
                variant="new-construction"
                sourcePath="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans"
                defaultArea="Post Falls & Rathdrum"
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                1. Hayden Homes at Crown Reserve ($414,990+ · Widest Footprint Range)
              </h2>
              <p className="mb-6">
                <a
                  href="https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Hayden Homes
                </a>{' '}
                anchors the broadest square-footage range in Crown Reserve, spanning <strong>1,323 to 3,195 square feet</strong> with 3 to 5 bedrooms, 2 to 3 bathrooms, and 2- to 3-car garages starting at <strong>$414,990</strong> (checked November 23, 2026, alongside{' '}
                <a
                  href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  37 active Post Falls new builds on the MLS
                </a>
                ). Unlike Lennar’s section next door, Hayden builds <strong>both single-level ranchers and two-story family plans</strong>.
              </p>
              <p className="mb-8">
                For buyers on a 30-to-60-day relocation clock, Hayden listed <strong>14 quick-move-in homes</strong> in Crown Reserve during our late-November audit, paired with its <em>Unwrap Your Savings</em> financing event (advertising a 3.99% first-year temporary FHA buydown converting to 5.99% permanent, or up to $20,000 toward select homes via its preferred lender). Explore all nine blueprints — including six single-level ranchers starting with the 1,323 sq ft Durham ($414,990) and 1,408 sq ft Edgewood ($444,990) — in my dedicated{' '}
                <Link href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide" className="text-[#8B5416] hover:underline font-semibold">
                  Hayden Homes at Crown Reserve Floor-Plan &amp; Price Guide
                </Link>
                , and pair it with our{' '}
                <Link href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades" className="text-[#8B5416] hover:underline">
                  Post Falls builder base-price &amp; backyard cost checklist
                </Link>{' '}
                to verify whether rear sod, sprinklers, and side fencing are already rolled into that specific lot’s spec price.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. Lennar at Crown Reserve ($420,950–$492,950 · Bundled 2-Story Cottages)
              </h2>
              <p className="mb-6">
                <a
                  href="https://www.lennar.com/new-homes/idaho/inland-northwest/post-falls/crown-reserve"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Lennar’s Crown Reserve lineup
                </a>{' '}
                targets buyers who want predictable, all-in interior finishes under $500,000 without spending weeks at a design studio. Checked November 23, 2026, Lennar publishes five plans in Crown Reserve priced from <strong>$420,950 to $492,950</strong> (spanning <strong>1,526 to 2,196 sq ft</strong>, 3 to 4 bedrooms, and 2.5 baths — anchored by plans such as the 1,526 sq ft Willow).
              </p>
              <p className="mb-8">
                Two practical details matter here before you tour: first, <strong>every one of Lennar’s five published Crown Reserve floor plans is a two-story home</strong>. If you are downsizing or prioritizing main-floor primary-suite living, jump to Hayden’s 1-story plans, Monogram’s park enclave, or read our{' '}
                <Link href="/articles/55-plus-single-level-new-construction-post-falls-idaho" className="text-[#8B5416] hover:underline">
                  55+ &amp; single-level Post Falls new construction guide
                </Link>
                . Second, Lennar’s “Everything’s Included” model standardizes quartz counters and kitchen appliances upfront, which keeps option creep low — though buyers wanting Sub-$425K alternatives should also compare{' '}
                <Link href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes" className="text-[#8B5416] hover:underline">
                  new construction under $425K in Post Falls
                </Link>{' '}
                at North Place, Millworx, and Wildflower Meadows.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Monogram Homes Park Enclave ($559,999+ · Turnkey Yard + 32-Ft RV Bays)
              </h2>
              <p className="mb-6">
                Regional Coeur d’Alene/Post Falls builder{' '}
                <a
                  href="https://www.monogrambuilt.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Monogram Homes
                </a>{' '}
                builds a distinct <strong>19-homesite enclave around a central private park</strong> inside Crown Reserve, starting at <strong>$559,999+</strong> (with finished 1,761 sq ft Lexington specs around <strong>$629,999</strong>, checked November 24, 2026).
              </p>
              <p className="mb-8">
                Why do buyers step up into the mid-$500Ks and low-$600Ks in the same subdivision where Hayden and Lennar start near $415K–$421K? Three concrete reasons: (1) <strong>full front and backyard sod, underground irrigation, and white vinyl perimeter fencing are included standard</strong> rather than left as a $12,000–$22,000 post-closing cash project; (2) architectural single-level layouts like the <strong>Stratford (1,512 sq ft)</strong> and <strong>Lexington (1,761 sq ft)</strong>; and (3) <strong>oversized 3-car and optional 32-foot RV-garage bays</strong> rarely permitted in standard production tracts. (See our{' '}
                <Link href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho" className="text-[#8B5416] hover:underline">
                  Post Falls &amp; Rathdrum RV-garage door-height guide
                </Link>{' '}
                to check 12-ft vs. 14-ft Sprinter and boat clearances, or compare turnkey front/back landscaped infill across town in our{' '}
                <Link href="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide" className="text-[#8B5416] hover:underline">
                  Honeysuckle Glade Hayden ($579K) independent buyer’s guide
                </Link>.)
              </p>

              <div className="my-10 p-7 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                  Pre-Visit Coordination · Dedicated Buyer Representation
                </p>
                <h3 className="font-cormorant text-2xl md:text-3xl text-[#F5EFE6] font-semibold mb-3">
                  Touring Crown Reserve Soon? Let Me Coordinate All Three Sections for You
                </h3>
                <p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-5">
                  Hayden Homes, Lennar, and Monogram Homes each run their own sales desk and Visit #1 introduction list inside Crown Reserve. Send me a quick note before stopping by so I can coordinate your first visit across all three builders, pull every active Crown Reserve spec sheet from the Coeur d’Alene MLS, and help you compare true finished costs side by side.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Browse 37 Live Post Falls New Builds ↗
                  </a>
                  <Link
                    href="/contact"
                    className="inline-block border border-[#C4842A] text-[#F5EFE6] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Request Crown Reserve Floor Plans &amp; Lot Map →
                  </Link>
                </div>
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions: Crown Reserve Post Falls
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
                Primary Sources &amp; Verification Scope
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
                    Schedule Crown Reserve Tour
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
                    <Link href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide" className="block group">
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                        Hayden Homes at Crown Reserve: All 9 Floor Plans →
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                        6 single-level ranchers ($414,990+) &amp; 2-story plans up to 3,195 sq ft
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/new-construction-directory" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          North Idaho New Construction &amp; 10-Builder Directory →
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Compare all 12 audited specs ($375.6K–$1.46M) across 5 towns
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/post-falls-idaho/new-construction" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          New Construction Homes for Sale in Post Falls (Hub)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          All 10 communities, 7 builders &amp; move-in spec table
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          What Post Falls Builders Exclude From Base Price
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Backyard sod, sprinklers, fencing, blinds &amp; finished-cost math
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          New Construction Under $425K in Post Falls
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Wildflower Meadows twins, North Place cottages &amp; Millworx
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Homes with Shops &amp; RV Garages
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          12–14 ft door heights, Monogram RV bays &amp; Rathdrum shop lots
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Greenstone Homes Post Falls: Montrose &amp; Trutina 55+
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Compare North Place, Trutina 55+ &amp; Montrose floor plans
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Architerra Homes: Foxtail, The Parkllyn &amp; The Trails
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          3–7 bed Post Falls &amp; CdA floor plans and rate buydowns
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/areas/post-falls-idaho" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Post Falls, Idaho Real Estate Guide
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          All 6 Post Falls corridors, median prices &amp; Spokane commutes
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
