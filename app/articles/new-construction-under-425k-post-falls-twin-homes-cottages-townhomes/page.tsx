import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import { AGENT_AUTHOR_STUB, BRAND_PUBLISHER_STUB, placeStub, jsonLdGraph, serializeJsonLd } from '@/lib/schema-ids'
import { EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { IDX_NEW_CONSTRUCTION_POST_FALLS } from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes'
const ogImageUrl = 'https://www.realestatewithshirin.com/images/field-guide/townhome-walk.webp'

const sources = [
  {
    label:
      'Viking Construction, Wildflower Meadows Post Falls page & Coeur d’Alene MLS (checked November 23, 2026): Riverview zero-lot-line single-level Twin Homes on N Wilhelm Way listed at $375,556–$376,220 (2 bed, 2 bath, 1,161 sq ft), plus full Rock Falls Duplex at $818,409 (3 bed, 1,626 sq ft per side)',
    url: 'https://vikinghomes.com/wildflower-meadows-post-falls-community-in-north-idaho/',
    ownIdx: false,
  },
  {
    label:
      'Greenstone Homes, North Place & Trutina 55+ Cottage Collection pages, Post Falls (checked November 23, 2026): all-ages North Place Cottage base schedule lists Hamilton $404,000–$449,000 (998 sq ft, 2 bd / 2 ba, 1-car alley garage) and Victoria $419,000–$464,000 (1,248 sq ft, 2 bd / 2 ba, 1-car alley garage); Trutina 55+ Hamilton starts at $415,000; Cottage Home Promo offers $5,000 on presale or $10,000 on completed quick-move-in cottages',
    url: 'https://greenstonehomes.com/community/north-place',
    ownIdx: false,
  },
  {
    label:
      'Millworx, Central Post Falls Residential Listings & Coeur d’Alene MLS (checked November 23, 2026): 50+ acre live-work district on the former Idaho Veneer site; starting at $405,000 with active Garden Middle residence 1227 E Millworx Loop listed at $420,000 ($5,000 Limited Builder Incentive, 1,364+ sq ft)',
    url: 'https://www.millworx.community/listings/residential',
    ownIdx: false,
  },
  {
    label:
      'Hayden Homes & Lennar, Crown Reserve Post Falls pages (checked November 23, 2026): entry detached single-family plans starting at $414,990 (Hayden, 1,323+ sq ft) and $420,950 (Lennar, 1,526+ sq ft 2-story cottage series); Architerra Homes, The Post Coming Soon page (83 2-car garage townhomes planned from the high $300Ks)',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
    ownIdx: false,
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate (checked November 23, 2026): 37 Active and Coming Soon 2025+ Post Falls new construction listings sorted lowest price first ($375,556+)',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
    ownIdx: true,
  },
]

export const metadata: Metadata = {
  title: 'New Construction Under $425K in Post Falls: Twin Homes, Cottages & Townhomes (2026)',
  description:
    'Every brand-new home option under $425,000 in Post Falls, Idaho compared side by side: Wildflower Meadows ($375,556), North Place cottages ($404K+), Millworx ($405K–$420K), and Crown Reserve ($414,990+).',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title: 'New Construction Under $425K in Post Falls: Twin Homes, Cottages & Townhomes Compared',
    description:
      'Yes, you can still buy brand-new construction under $425,000 in Post Falls. Compare zero-lot-line twin homes, detached alley cottages, live-work townhomes, and entry single-family builds.',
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
    q: 'Can you still buy a brand-new home under $400,000 or $425,000 in Post Falls, Idaho?',
    a: 'Yes. Checked November 23, 2026 on the Coeur d’Alene MLS and official builder schedules, four active Post Falls communities publish brand-new homes at or below $425,000: Viking Construction’s Wildflower Meadows Riverview Twin Homes at $375,556–$376,220 (the only active sub-$400K new build on the Post Falls MLS), Greenstone’s North Place cottages starting at $404,000 (Hamilton, 998 sq ft) and $419,000 (Victoria, 1,248 sq ft) plus Trutina 55+ Hamilton at $415,000, Millworx townhomes starting at $405,000 ($420,000 active at 1227 E Millworx Loop), and detached single-family entry plans at Crown Reserve starting at $414,990 (Hayden Homes) and $420,950 (Lennar). Architerra’s upcoming 83-unit townhome community, The Post, is also slated to open in the high $300,000s.',
  },
  {
    q: 'What is a zero-lot-line twin home at Wildflower Meadows, and how is it different from a condo?',
    a: 'A zero-lot-line twin home — like Viking’s Riverview layout at Wildflower Meadows ($375,556–$376,220, 2 bed / 2 bath, 1,161 sq ft) — shares one engineered fire-rated party wall with one neighbor, but unlike a condominium, you own the structure and the land parcel beneath your half on an individual fee-simple deed. That fee-simple ownership typically makes FHA, VA, Conventional, and Idaho Housing and Finance Association (IHFA) financing far simpler than condo-project warrantability reviews, while keeping exterior upkeep minimal. Always review the recorded party-wall maintenance agreement and HOA rules during your contingency window.',
  },
  {
    q: 'How do North Place cottages differ from Wildflower Meadows twin homes and Millworx townhomes?',
    a: 'Greenstone’s Hamilton ($404,000 all-ages base / $415,000 Trutina 55+) and Victoria ($419,000 all-ages base) cottages at North Place are fully detached single-level homes with zero shared walls — they achieve an attainable price through compact 998 to 1,248 sq ft footprints, rear alley-loaded 1-car garages, and courtyard-oriented front greenbelts with HOA lawn care. Wildflower Meadows ($375,556) saves roughly $28K–$43K via one shared twin wall and a front-entry garage, whereas Millworx ($405K start / $420K active) trades single-level living for multi-story modern architectural design (1,364+ sq ft, 2.5 baths) in a walkable central Post Falls live-work district.',
  },
  {
    q: 'Can I get a detached 3-bedroom single-family house with a 2-car garage under $425K in Post Falls?',
    a: 'Right at the $415,000 to $425,000 ceiling, yes — inside Crown Reserve in north-central Post Falls. Checked November 23, 2026, Hayden Homes starts its Crown Reserve detached single-family lineup at $414,990 (1,323+ sq ft, 3+ beds, 2-car garage), and Lennar’s lowest published two-story cottage plan at Crown Reserve starts at $420,950 (3 beds, 2.5 baths, 1,526+ sq ft). Because those are entry base elevations, confirm lot availability and rear-yard inclusions before comparing total monthly payment against a completed $375.6K twin home or $420K townhome.',
  },
  {
    q: 'What is “The Post” Coming Soon community in Post Falls?',
    a: 'The Post is an upcoming 83-residence townhome community by Architerra Homes in central Post Falls, advertising 1,458 to 1,600 sq ft layouts with attached 2-car garages starting in the high $300,000s (checked November 23, 2026). For buyers whose timeline is 3 to 9 months out and who want two full enclosed garage stalls below or near $400K, joining the pre-release list with your buyer’s agent prior to public opening is worth doing early.',
  },
  {
    q: 'Do builder incentives apply to sub-$425K Post Falls homes too?',
    a: 'Yes. Checked November 23, 2026, Greenstone’s Cottage Home Promo offers $5,000 on presales or $10,000 on completed quick-move-in cottages toward closing costs or an interest-rate buydown; Millworx advertises a $5,000 Limited Builder Incentive on 1227 E Millworx Loop ($420,000); and Hayden Homes offers preferred-lender rate buydowns on eligible Crown Reserve inventory. On a $375K–$420K purchase, a 0.75%–1.00% permanent rate buydown often lowers your monthly payment far more than an equivalent price reduction.',
  },
]

const sub425Rows = [
  {
    community: 'Wildflower Meadows (Viking)',
    price: '$375,556 – $376,220',
    typeAndWall: 'Single-level fee-simple Twin Home (1 shared wall)',
    sizeAndGarage: '1,161 sq ft · 2 bd / 2 ba · Front garage',
    bestFit: 'Lowest monthly entry payment in Post Falls; 1-level simplicity',
  },
  {
    community: 'North Place All-Ages (Greenstone)',
    price: '$404,000 (Hamilton) · $419,000 (Victoria)',
    typeAndWall: 'Detached 1-level Cottage (0 shared walls)',
    sizeAndGarage: '998–1,248 sq ft · 2 bd / 2 ba · 1-car alley garage',
    bestFit: 'Detached privacy + HOA lawn care ($10K quick-move-in promo)',
  },
  {
    community: 'Trutina at North Place 55+ (Greenstone)',
    price: '$415,000 (Hamilton 55+)',
    typeAndWall: 'Detached 55+ 1-level Cottage (0 shared walls)',
    sizeAndGarage: '998 sq ft · 2 bd / 2 ba · 1-car alley garage',
    bestFit: 'Age-qualified 55+ resort trails & planned Future Lodge access',
  },
  {
    community: 'Millworx (Central Post Falls)',
    price: 'From $405,000 ($420,000 active spec)',
    typeAndWall: 'Contemporary multi-story Townhome',
    sizeAndGarage: '1,364+ sq ft · 2–3 bd / 2.5 ba · Live-work district',
    bestFit: 'Modern architecture, walkable central district & $5K incentive',
  },
  {
    community: 'Crown Reserve (Hayden & Lennar)',
    price: '$414,990 (Hayden) · $420,950 (Lennar)',
    typeAndWall: 'Detached Single-Family Home (0 shared walls)',
    sizeAndGarage: '1,323–1,526+ sq ft · 3 bd / 2–2.5 ba · 2-car garage',
    bestFit: 'Traditional detached single-family home & yard near $415K–$421K',
  },
  {
    community: 'The Post by Architerra (Coming Soon)',
    price: 'High $300Ks start (Pre-release)',
    typeAndWall: 'Planned 83-unit Townhome neighborhood',
    sizeAndGarage: '1,458–1,600 sq ft · Attached 2-car garage',
    bestFit: 'Buyers 3–9 months out wanting 2-car townhome value',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline: 'New Construction Under $425K in Post Falls, Idaho: Twin Homes, Cottages & Townhomes Compared (2026)',
  description:
    'Verified November 2026 comparison of every brand-new construction option at or below $425,000 in Post Falls, Idaho: Wildflower Meadows ($375,556), North Place & Trutina cottages ($404K–$419K), Millworx ($405K–$420K), and Crown Reserve ($414,990+).',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 2048,
    height: 1365,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-11-29T00:00:00-08:00',
  dateModified: '2026-11-29T00:00:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'new construction under 400k Post Falls Idaho',
    'townhomes for sale Post Falls Idaho',
    'Wildflower Meadows Post Falls Viking',
    'Millworx Post Falls townhomes',
    'North Place cottages Post Falls',
  ],
  articleSection: 'Post Falls New Construction',
  wordCount: 2150,
  about: [placeStub('postFalls')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('postFalls'),
    placeStub('coeurDalene'),
    placeStub('rathdrum'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Viking Construction',
      url: 'https://vikinghomes.com/wildflower-meadows-post-falls-community-in-north-idaho/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes',
      url: 'https://greenstonehomes.com/community/north-place',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Millworx',
      url: 'https://www.millworx.community/listings/residential',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Hayden Homes',
      url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Architerra Homes',
      url: 'https://myarchiterra.com/',
    },
    {
      '@type': 'Place',
      name: 'Wildflower Meadows, Post Falls, Idaho',
    },
    {
      '@type': 'Place',
      name: 'North Place, Post Falls, Idaho',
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
    { '@type': 'ListItem', position: 3, name: 'New Construction Under $425K in Post Falls', item: articleUrl },
  ],
}

export default function NewConstructionUnder425kPostFallsPage() {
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
            <span className="text-[#5C5650]">Under $425K Guide</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Attainable New Builds · Post Falls
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">11 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Verified November 2026</span>
          </div>

          <h1 className="font-cormorant text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            New Construction Under $425K in Post Falls: Twin Homes, Cottages &amp; Townhomes Compared
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            With Kootenai County’s overall median hovering in the mid-$500,000s, many first-time buyers, solo downsizers, and Spokane commuters assume brand-new construction in North Idaho is out of reach. In Post Falls, it isn’t — if you know where to look. Checked in late November 2026, five active and one pre-release option deliver brand-new construction between <strong>$375,556 and $420,950</strong>.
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
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$375,556</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Lowest Active New Build</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Wildflower Meadows · 1,161 sq ft twin</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$404,000</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Lowest Detached Cottage</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">North Place Hamilton · Zero shared walls</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$405K–$420K</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Central Townhome</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Millworx · 1,364+ sq ft · $5K promo</p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">$414,990</p>
              <p className="font-dm-sans text-xs text-[#9A9590] mt-1 uppercase tracking-wide">Detached 3-Bed Start</p>
              <p className="font-dm-sans text-xs text-[#96A5B8] mt-0.5">Crown Reserve · Hayden Homes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[#5C5650] text-[17px] leading-[1.75]">
              <p className="mb-6">
                Inside our{' '}
                <Link href="/new-construction-directory" className="text-[#8B5416] hover:underline font-semibold">
                  North Idaho New Construction Homes &amp; 10-Builder Directory
                </Link>{' '}
                and our hub for{' '}
                <Link href="/areas/post-falls-idaho/new-construction" className="text-[#8B5416] hover:underline font-medium">
                  new construction homes for sale in Post Falls, Idaho
                </Link>
                , the sub-$425,000 bracket is where product architecture varies the most. Below $425K, builders solve land and labor costs in four distinct ways: a zero-lot-line shared party wall, a compact detached alley-garage cottage, a vertical live-work townhome, or an entry detached cottage-lot house.
              </p>

              <p className="mb-10">
                Choosing the right one isn’t just about picking the lowest sticker price — HOA dues, garage stalls, shared-wall acoustics, and yard maintenance change your true monthly ownership cost and future resale pool. Below is every verified Post Falls option side by side (and if you want independent model-home registration before touring, start at our{' '}
                <Link href="/post-falls-realtor" className="text-[#8B5416] hover:underline font-medium">
                  Post Falls, Idaho REALTOR® representation hub
                </Link>
                ).
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-10 mb-5 font-semibold">
                Every Post Falls New Build Under $425,000 Compared (November 2026)
              </h2>

              <div className="my-6 overflow-x-auto border border-[#E8DDD0] rounded-sm bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#F5EFE6]">
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider text-[#C4842A]">Community</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Verified Price</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Structure &amp; Walls</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Sq Ft &amp; Garage</th>
                      <th className="p-3.5 font-semibold text-xs uppercase tracking-wider">Best Buyer Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sub425Rows.map((row, idx) => (
                      <tr key={row.community} className={idx % 2 === 0 ? 'bg-white border-t border-[#E8DDD0]' : 'bg-[#F5EFE6] border-t border-[#E8DDD0]'}>
                        <td className="p-3.5 font-semibold text-[#1C1A17] align-top">{row.community}</td>
                        <td className="p-3.5 font-semibold text-[#8B5416] align-top whitespace-nowrap">{row.price}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.typeAndWall}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.sizeAndGarage}</td>
                        <td className="p-3.5 text-[#5C5650] align-top">{row.bestFit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <HandPickedListCard
                variant="new-construction"
                sourcePath="/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes"
                defaultArea="Post Falls & Rathdrum"
              />

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                1. Wildflower Meadows by Viking ($375,556–$376,220 · Sub-$400K Winner)
              </h2>
              <p className="mb-6">
                On N Wilhelm Way in west-central Post Falls,{' '}
                <a
                  href="https://vikinghomes.com/wildflower-meadows-post-falls-community-in-north-idaho/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Viking Construction’s Riverview Twin Homes
                </a>{' '}
                (`1485 N Wilhelm Way` and neighboring lots) stood as the lowest-priced brand-new residential homes on the{' '}
                <a
                  href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-medium"
                >
                  Post Falls MLS
                </a>{' '}
                on November 23, 2026 at <strong>$375,556 to $376,220</strong>.
              </p>
              <p className="mb-8">
                Each half delivers <strong>1,161 square feet, 2 bedrooms, and 2 bathrooms all on a single level</strong>. Because it is a fee-simple zero-lot-line twin home rather than a condo unit, you hold title to the land under your home — a major advantage if you are using FHA, VA, or{' '}
                <Link href="/articles/first-time-home-buyer-north-idaho-idaho-housing-down-payment" className="text-[#8B5416] hover:underline">
                  Idaho Housing (IHFA) first-time buyer financing
                </Link>
                . (House-hackers and small-multifamily investors should also note Viking’s full Rock Falls Duplex option in the same pocket at $818,409 for 3 bedrooms / 1,626 sq ft per side.)
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                2. North Place &amp; Trutina Cottages by Greenstone ($404,000–$419,000 · Zero Shared Walls)
              </h2>
              <p className="mb-6">
                If sharing even one party wall is a dealbreaker,{' '}
                <a
                  href="https://greenstonehomes.com/community/north-place"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Greenstone’s alley-loaded Cottage Collection at North Place
                </a>{' '}
                south of Prairie Avenue gives you a completely detached, single-level home under $425,000. On Greenstone’s all-ages North Place schedule (checked November 23, 2026), the <strong>Hamilton (998 sq ft, 2 bed / 2 bath, 1-car alley garage)</strong> starts at <strong>$404,000</strong>, and the larger <strong>Victoria (1,248 sq ft, 2 bed / 2 bath, 1-car alley garage)</strong> starts at <strong>$419,000</strong>.
              </p>
              <p className="mb-8">
                Buyers aged 55+ can also purchase the Hamilton inside age-qualified <strong>Trutina at North Place</strong> starting at <strong>$415,000</strong> (read our{' '}
                <Link href="/articles/55-plus-single-level-new-construction-post-falls-idaho" className="text-[#8B5416] hover:underline">
                  full Trutina 55+ vs. North Place plan-by-plan comparison
                </Link>{' '}
                to see what that $11,000 difference buys in resort amenities). Don’t overlook Greenstone’s published <strong>$5,000 presale / $10,000 quick-move-in Cottage Home Promo</strong> toward closing costs or a rate buydown.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                3. Millworx Live-Work Townhomes ($405,000 Start · $420,000 Active Spec) &amp; Crown Reserve ($414,990+)
              </h2>
              <p className="mb-6">
                Prefer contemporary urban architecture and extra square footage over a prairie subdivision?{' '}
                <a
                  href="https://www.millworx.community/listings/residential"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] hover:underline font-semibold"
                >
                  Millworx
                </a>{' '}
                — redeveloping the historic 50+ acre Idaho Veneer site near E Millworx Loop and E Railroad Avenue in central Post Falls — starts at <strong>$405,000</strong>, with active Garden Middle residence <strong>1227 E Millworx Loop listed at $420,000</strong> (1,364+ sq ft, 2.5 baths, plus a published $5,000 Limited Builder Incentive).
              </p>
              <p className="mb-8">
                Meanwhile, buyers who need <strong>3 bedrooms, a 2-car garage, and a detached yard</strong> right under the $425K mark should look closely at{' '}
                <Link
                  href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Hayden Homes’ $414,990 detached single-level Durham plan at Crown Reserve
                </Link>{' '}
                alongside our full{' '}
                <Link href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans" className="text-[#8B5416] hover:underline">
                  Crown Reserve 3-Builder Comparison ($414,990 Hayden &amp; $420,950 Lennar)
                </Link>
                , while keeping{' '}
                <Link href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades" className="text-[#8B5416] hover:underline">
                  backyard sod, fencing, and blind costs
                </Link>{' '}
                in mind — or join the pre-release interest list for Architerra’s upcoming 83-unit 2-car garage townhome neighborhood, <strong>The Post</strong> (slated from the high $300,000s).
              </p>

              <div className="my-10 p-7 bg-[#1C1A17] rounded-sm">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                  Sorted Lowest Price First
                </p>
                <h3 className="font-cormorant text-2xl md:text-3xl text-[#F5EFE6] font-semibold mb-3">
                  See Every Active Sub-$425K New Build on the Post Falls MLS
                </h3>
                <p className="font-dm-sans text-sm text-[#9A9590] leading-relaxed mb-5">
                  Our verified Post Falls new-construction MLS link opens sorted lowest-price-first — putting Wildflower Meadows ($375,556), Millworx ($420,000), North Place, and Crown Reserve right at the top of row one. Reach out before touring so Shirin can register your Visit #1 and compare HOA + lender buydown math across all five pockets.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={IDX_NEW_CONSTRUCTION_POST_FALLS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Open Live Post Falls New Builds ($375.6K+) ↗
                  </a>
                  <Link
                    href="/contact"
                    className="inline-block border border-[#C4842A] text-[#F5EFE6] hover:bg-[#2C2A27] font-dm-sans font-semibold text-sm py-3 px-5 transition-colors"
                  >
                    Ask Shirin for Sub-$425K Spec List →
                  </Link>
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
                    Compare Sub-$425K Monthly Payments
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
                        All 10 communities, 7 builders &amp; verified move-in specs
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Hayden Homes at Crown Reserve: All 9 Floor Plans ($414,990+)
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          6 single-level ranchers, 2-story plans &amp; rate-buydown payment math
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          Crown Reserve: Hayden vs. Lennar vs. Monogram
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Floor plans, RV bays &amp; yard packages compared
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          What Post Falls Builders Exclude From Base Price
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Sod, sprinklers, fencing, blinds &amp; finished-cost math
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-4">
                      <Link href="/articles/55-plus-single-level-new-construction-post-falls-idaho" className="block group">
                        <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors leading-snug">
                          55+ &amp; Single-Level New Construction in Post Falls
                        </p>
                        <p className="font-dm-sans text-xs text-[#66605A] mt-1">
                          Trutina 55+ vs. all-ages single-level cottages &amp; ranchers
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
