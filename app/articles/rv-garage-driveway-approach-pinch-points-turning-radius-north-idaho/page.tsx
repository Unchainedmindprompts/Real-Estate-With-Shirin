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
import {
  BROKERAGE_NAME,
  EMAIL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import {
  IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
  IDX_SHOP_LOT_CANDIDATES_HAYDEN,
  IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE,
  IDX_SHOP_LOT_CANDIDATES_POST_FALLS,
  IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
} from '@/lib/idx-search'

const articleUrl =
  'https://www.realestatewithshirin.com/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho'
const ogImageUrl =
  'https://www.realestatewithshirin.com/images/rv-shop-approach-survey/offset-backyard-rv-shop-pinch-point-og-1200x630.jpg'

const sources = [
  {
    label:
      'Idaho Code § 49-1010 — Size of Vehicles and Loads: 8 ft 6 in (102-inch) legal width benchmark for travel trailers, enclosed toy trailers, and wakeboat trailers on Idaho highways (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/',
  },
  {
    label:
      'City of Post Falls Community Development — Residential Site Plan Submittal & Table 18.20.040 Dimensional Standards (requiring both foundation wall setbacks and roof eave-line setbacks on building site plans; checked December 2026)',
    url: 'https://www.postfalls.gov/',
  },
  {
    label:
      'City of Hayden Planning & Building — Hayden City Code § 11-2-3 Residential Principal Side-Yard Setbacks vs. 5-Foot Detached Accessory Structure Side/Rear Setback Standards (checked December 2026)',
    url: 'https://www.haydenid.gov/',
  },
  {
    label:
      'City of Dalton Gardens Municipal Code — 40% Maximum Parcel Coverage Rule (counting house, detached shop, patios, and paved concrete/asphalt driveways and turning aprons; checked December 2026)',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'Kootenai County Community Development — Unincorporated Residential Accessory Building Permits & Setback Rules (checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Kootenai County Code § 8.6.705 — Private Road & Common Driveway Easement Width Standards (checked December 2026)',
    url: 'https://codelibrary.amlegal.com/codes/kootenaicountyid/latest/kootenaicounty_id/0-0-0-5876',
  },
  {
    label:
      'Panhandle Health District — Subsurface Sewage Disposal Permits & 100% Replacement Drainfield Protection (prohibiting heavy vehicle/trailer compaction or paving over active and reserve drainfields; checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'On-Site North Idaho Approach & Sprinter 170 EXT Field Comparisons — 11059 N. Armonia Way (MLS #26-9005, listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate) & 25817 N. Dickens Rd (MLS #26-10504, listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate; verified December 2026)',
    url: 'https://www.realestatewithshirin.com/rv-garage-directory',
  },
]

export const metadata: Metadata = {
  title:
    'Why “Has an RV Shop” Isn’t Enough: Side-Yard Pinch Points, Eave Overhangs & Turning Traps in North Idaho',
  description:
    'Before buying a North Idaho shop home off a 2D floorplan PDF, check the 4 driveway clearances MLS remarks skip: 8’6” trailer width vs. roof eaves (Idaho Code § 49-1010), 5-ft setback door offsets, 20-ft courtyard traps for 47-ft truck+boat rigs, and powered dolly workarounds.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'Why “Has an RV Shop” on the MLS Isn’t Enough: Side-Yard Pinch Points, Eave Overhangs & Turning-Radius Traps in North Idaho',
    description:
      'Field-photographed North Idaho buyer’s guide to detached shop driveway geometry: fence-to-eave sky clearance, half-hidden backyard doors, 46–50 ft hooked-up boat/trailer turning math, and Shirin’s pre-offer lot walk.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-06T13:25:00-08:00',
    modifiedTime: '2026-12-06T13:25:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [ogImageUrl],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Why “Has an RV Shop” Isn’t Enough: Side-Yard Pinch Points, Eaves & Turning Traps in North Idaho',
    description:
      'Field-photographed guide to side-yard eave pinch points, offset backyard shop doors, and hooked-up boat/trailer turning math in Hayden, Post Falls, and Rathdrum.',
    images: [ogImageUrl],
  },
}

const realisticRigRows = [
  {
    rigType: '21’–23’ Wake / Surf Boat on Tandem Trailer + Crew-Cab Pickup',
    unhookedShopFit:
      '~25’–27’ tongue-to-swim-platform (or ~23’–24’ w/ swing tongue) × 8’6” wide — fits a 28’–32’ shop bay cleanly once unhooked.',
    hookedUpLength: '~46’ – 48’ total hooked-up length',
    pinchPointRisk:
      'A 47-ft articulated truck + tandem-axle boat trailer cannot bend around a 4’–6’ house-corner offset and square up inside an 18’–22’ rear courtyard without jackknifing or uncoupling onto a powered trailer dolly.',
  },
  {
    rigType: '20’–25’ Travel Trailer or Enclosed Snowmobile / SxS Trailer + Pickup',
    unhookedShopFit:
      '~24’–29’ coupler-to-bumper × 8’0”–8’6” body width × ~10’3”–11’4” roof A/C height — fits a 30’–32’ shop w/ 12-ft door.',
    hookedUpLength: '~45’ – 50’ total hooked-up length',
    pinchPointRisk:
      'Slab-sided 10’6”+ tall trailer boxes sweep wide on turns and pass right at single-story house eave height (~8’6”–9’0”), risking gutter/fascia contact in narrow 10-ft side alleys.',
  },
  {
    rigType: '19’–24’ High-Roof Class B Camper Van (Sprinter 144 / 170 / 170 EXT · Transit Ext.)',
    unhookedShopFit:
      '19’6”–24’2” bumper-to-bumper × ~6’8” body (~7’11” w/ mirrors) × ~9’6”–11’0” tall w/ rooftop A/C & solar.',
    hookedUpLength: '19’6” – 24’2” single rigid wheelbase (no trailer hinge)',
    pinchPointRisk:
      'Steers through gentle S-curves far easier than any trailer — UNTIL a 16”–24” single-story house roof overhang + rain gutter juts into the side lane right at 8’6”–9’0” off the slab.',
  },
]

const approachGeometryRows = [
  {
    geometry: 'A. Straight Front-Entry or Open Acreage Sweeping Apron',
    localExample: 'e.g., 25817 N. Dickens Rd (5.08 ac) or front-entry attached RV bay',
    curbAppeal: 'Shop doors visible from drive or street; bold acreage / craftsman look',
    classBVanFit: 'Effortless straight back-in, even in January snow or after dark',
    hookedUpTrailerFit:
      'Effortless — full 45’–50’ truck + boat/camper rig lines up straight ahead of the door before backing',
    bestUseCase:
      'Every-weekend Hayden Lake / Lake Coeur d’Alene boaters, winter enclosed sled trailers, and zero-stress solo backing',
  },
  {
    geometry: 'B. Aligned Wide Gated Side-Yard Straight Run',
    localExample: 'e.g., 11059 & 11033 N. Armonia Way in Hayden (0.27 ac)',
    curbAppeal: 'Balanced — wood/cedar privacy gate screens the detached shop behind the fence line',
    classBVanFit:
      'Clean straight shot once gate width and eave sky-clearance exceed ~11’–12’ clear',
    hookedUpTrailerFit:
      'Good for 21’–23’ boats & 20’–24’ trailers IF street width + straight side-yard alignment eliminate any S-curve',
    bestUseCase:
      'In-town city-water/sewer buyers who want a detached heated shop without sacrificing neighborhood curb appeal',
  },
  {
    geometry: 'C. Offset “Tucked-Back” Suburban Backyard Shop',
    localExample: '5-ft shop setback behind 10-ft house setback w/ ~18’–22’ rear courtyard',
    curbAppeal:
      'Maximum street curb appeal — half or more of the tall shop door hides behind the rear house wall',
    classBVanFit:
      'Verify on site! Works ONLY if high-roof van clears the house’s projecting roof eave/gutter and tight courtyard turn',
    hookedUpTrailerFit:
      'Poor while hooked to a truck — 46’–50’ rig runs out of courtyard apron before trailer axles align with the door',
    bestUseCase:
      'Woodshop, car lift, classic cars, SxS/UTVs, motorcycles, seasonal storage, or boat owners happy using a powered trailer valet dolly',
  },
]

const faqs = [
  {
    q: 'Why are so many new-construction North Idaho backyard RV shops half-hidden behind the back corner of the house?',
    a: 'Municipal zoning in cities like Hayden (Hayden City Code § 11-2-3) and Post Falls (Post Falls Municipal Code Table 18.20.040) typically requires a 7-to-10-foot interior side-yard setback for the main residence, while allowing detached single-story accessory shops to step outward to a 5-foot side-yard setback behind the home. On a 65-to-80-foot-wide suburban lot, builders push the main house toward the center to fit a 3-car front garage and push the detached 24×30 shop to the 5-foot side line — leaving roughly half of the shop’s overhead door tucked directly behind the rear wall of the house.',
  },
  {
    q: 'Why can a 10.5-foot concrete side yard still block an 8.5-foot boat trailer or high-roof Sprinter camper van?',
    a: 'Because tape-measuring foundation-to-fence at ankle height ignores the sky above 8 feet. Under Idaho Code § 49-1010, wakeboat trailers and travel trailers run right up to 8 ft 6 in (102 inches) wide, and tow mirrors span ~9 ft 6 in to 10 feet. Meanwhile, a typical North Idaho architectural roof overhang plus rain gutter projects 16 to 24 inches outward from the house wall right at 8 ft 6 in to 9 ft 0 in height — shrinking a 10 ft 6 in concrete strip down to ~8 ft 6 in of usable high-roof sky clearance. That is why the City of Post Falls explicitly requires residential site plans to dimension both foundation setbacks and roof eave-line setbacks.',
  },
  {
    q: 'Why won’t a 22-foot wakeboat or 24-foot travel trailer back into a 30-foot backyard shop when there is a 20-foot concrete courtyard in front of it?',
    a: 'Unhooked, a 22-foot wakeboat (~26 feet on the trailer) fits inside a 30-to-32-foot bay easily. The problem is backing it in while hitched to a 21-foot crew-cab pickup (~47 feet total hooked-up length). When half the shop door sits behind the rear corner of the house and the courtyard between the house’s back wall and the shop door is only 18 to 22 feet deep, your pickup’s front bumper reaches the back of the house long before the trailer’s tandem axles swing straight in front of the door opening.',
  },
  {
    q: 'Is an offset backyard shop a bad property to buy in Hayden, Post Falls, or Rathdrum?',
    a: 'Not at all — as long as it matches how you actually plan to use the building. Many homeowners love an offset backyard shop because it hides a tall 12-foot overhead door from the street while delivering a heated workshop, two-post car lift, gym, SxS/UTV bay, or winter storage. Even boat and camper-trailer owners successfully use offset shops when they unhook in the front driveway or side pad and walk the trailer through the turn using a motorized trailer mover (such as a Trailer Valet or Parkit360) on flat concrete. It is only a costly mistake when an out-of-state buyer assumes from a 2D floorplan PDF that they can back a 47-foot hooked-up truck-and-boat rig straight inside every weekend.',
  },
  {
    q: 'Can I just pour a wider concrete turning apron in Dalton Gardens or rural Kootenai County to fix a tight shop turn?',
    a: 'Check two local rules before assuming you can add concrete later: (1) In the City of Dalton Gardens, total impervious lot coverage is capped at 40% of the parcel — and paved driveways, side RV pads, and concrete turning aprons count toward that 40% ceiling right alongside the house and shop roofs; and (2) across unincorporated Kootenai County, Rathdrum Prairie acreage, and Dalton Gardens parcels on individual septic systems, Panhandle Health District prohibits driving, parking, or pouring concrete over both your active septic drainfield and your 100% replacement reserve area.',
  },
  {
    q: 'What does Shirin measure during a pre-offer RV-shop driveway & approach walk for out-of-state buyers?',
    a: 'Before you wire earnest money or lock a non-refundable builder lot deposit, I walk the parcel on video with a tape measure to verify six real-world numbers that never appear on MLS sheets: (1) clear gate opening width and swing direction, (2) foundation-to-fence width AND eave/gutter-to-fence sky width at 9–11 feet high, (3) lateral offset between the side-yard lane and the shop door centerline, (4) clear courtyard apron depth from the shop door to the back of the house, (5) street-curb and driveway breakover slope for low boat prop guards, and (6) true drywall-to-door interior shop depth and clear door height.',
  },
]

const articleSchema = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'Why “Has an RV Shop” on the MLS Isn’t Enough: Side-Yard Pinch Points, Eave Overhangs & Turning-Radius Traps in North Idaho',
  description:
    'Field-photographed North Idaho buyer’s guide explaining why 2D floorplans and MLS shop callouts hide side-yard roof-eave pinch points, 5-ft setback door offsets, and 20-ft courtyard turning traps for wakeboats, travel trailers, and high-roof Class B camper vans.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 1200,
    height: 630,
    caption:
      'On-site North Idaho field photograph showing a narrow side-yard RV lane between a white vinyl fence and a projecting house roof eave leading to an offset backyard shop door partially tucked behind the rear corner of the home.',
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-06T13:25:00-08:00',
  dateModified: '2026-12-06T13:25:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': 'https://www.realestatewithshirin.com/articles' },
  url: articleUrl,
  keywords: [
    'RV garage driveway turning radius North Idaho',
    'side yard RV access eave overhang clearance',
    'detached shop setback Post Falls Hayden Idaho',
    'backing boat trailer into backyard shop',
    'Sprinter camper van roof eave clearance',
    'homes with RV garage Hayden Post Falls Rathdrum',
  ],
  articleSection: 'Buyer Resources',
  wordCount: 3150,
  about: [
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('coeurDalene'),
    placeStub('kootenai'),
  ],
  spatialCoverage: [placeStub('kootenai'), placeStub('bonner')],
  mentions: [
    placeStub('hayden'),
    placeStub('postFalls'),
    placeStub('rathdrum'),
    placeStub('coeurDalene'),
    placeStub('sandpoint'),
    placeStub('kootenai'),
    placeStub('bonner'),
    {
      '@type': 'City',
      name: 'Dalton Gardens',
      sameAs: 'https://en.wikipedia.org/wiki/Dalton_Gardens,_Idaho',
      containedInPlace: placeStub('kootenai'),
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 49-1010 — Size of Vehicles and Loads (102-Inch Legal Width)',
      legislationIdentifier: 'Idaho Code § 49-1010',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/',
    },
    {
      '@type': 'Legislation',
      name: 'Kootenai County Code § 8.6.705 — Private Road & Common Driveway Easement Width Standards',
      legislationIdentifier: 'Kootenai County Code § 8.6.705',
      url: 'https://codelibrary.amlegal.com/codes/kootenaicountyid/latest/kootenaicounty_id/0-0-0-5876',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Post Falls Community Development',
      url: 'https://www.postfalls.gov/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Hayden Planning & Building',
      url: 'https://www.haydenid.gov/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'City of Dalton Gardens',
      url: 'https://daltongardens.govoffice.com/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Kootenai County Community Development',
      url: 'https://www.kcgov.us/196/Community-Development',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Panhandle Health District',
      url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
    },
  ],
  citation: sources.map((s) => ({ '@type': 'WebPage', name: s.label, url: s.url })),
}

const faqSchema = {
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
  '@type': 'BreadcrumbList',
  '@id': `${articleUrl}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.realestatewithshirin.com' },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Articles',
      item: 'https://www.realestatewithshirin.com/articles',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'RV Shop Driveway Pinch Points & Turning-Radius Traps',
      item: articleUrl,
    },
  ],
}

export default function RvShopApproachPinchPointsGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLdGraph([articleSchema, faqSchema, breadcrumbSchema])),
        }}
      />

      {/* Full-Width Camera-Original Field Survey Hero */}
      <section
        className="w-full bg-[#1C1A17] pt-[84px]"
        aria-labelledby="rv-approach-survey-hero-title"
      >
        <div className="relative w-full aspect-[16/9] max-h-[660px] overflow-hidden bg-[#1C1A17]">
          <Image
            src="/images/rv-shop-approach-survey/offset-backyard-rv-shop-side-yard-eave-pinch-point-hero.webp"
            alt="North Idaho field photograph looking down a narrow suburban side-yard RV lane between a white vinyl fence and a projecting single-story house roof eave toward a detached backyard shop whose tall overhead door is half-tucked behind the rear corner of the house"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="bg-[#1C1A17] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 py-7 md:py-9">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <nav
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2"
                style={{ color: 'rgba(250, 247, 241, 0.76)' }}
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-[#E2B872] transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/articles" className="hover:text-[#E2B872] transition-colors">
                  Articles
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/rv-garage-directory"
                  className="hover:text-[#E2B872] transition-colors"
                >
                  RV Garage Directory
                </Link>
                <span aria-hidden="true">·</span>
                <span style={{ color: '#FAF7F1' }}>Driveway Approach &amp; Turning Math</span>
              </nav>
              <span
                className="text-[11px] uppercase tracking-[0.16em] font-dm-sans"
                style={{ color: '#E2B872' }}
              >
                Field-Photographed Survey · December 6, 2026
              </span>
            </div>

            <h1
              id="rv-approach-survey-hero-title"
              className="font-cormorant text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] font-medium mb-3"
              style={{ color: '#FAF7F1' }}
            >
              Why “Has an RV Shop” on the MLS Isn’t Enough:{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.08em' }}>
                Side-Yard Pinch Points, Eave Overhangs &amp; Turning-Radius Traps
              </em>{' '}
              in North Idaho
            </h1>

            <p
              className="text-xs md:text-sm font-dm-sans leading-relaxed"
              style={{ color: 'rgba(250, 247, 241, 0.84)' }}
            >
              <strong style={{ color: '#FAF7F1' }}>On-the-ground field survey above:</strong> On a
              2D builder plot plan or MLS listing sheet, “24×30 detached shop w/ 12-ft RV door +
              side RV parking” sounds like an effortless Sunday boat or camper-van bay. Standing in
              the side yard tells the rest of the story: a projecting roof eave at ~8.5 feet, a
              shop door half-hidden behind the rear wall of the house, and a ~20-foot rear courtyard
              apron.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Lead & Constructive Framing Band */}
      <section className="bg-[#F5EFE6] py-10 border-b border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-dm-sans text-lg text-[#3E3934] max-w-4xl mb-5 leading-relaxed">
            When relocating buyers shop for a North Idaho home with a detached 24’×28’ to
            24’×32’ shop from Seattle, California, Arizona, or Texas, they almost always ask the
            right <em>interior</em> questions: <em>“Is the overhead door 12 feet tall? How deep is the bay? Is there 50-amp power?”</em>{' '}
            Almost nobody thinks to ask whether a <strong>hooked-up 47-foot truck-and-boat rig</strong>{' '}
            or a <strong>10-foot-tall Class B Sprinter van</strong> can physically thread the side
            yard and swing into that door without clipping a rain gutter or jackknifing against the
            back patio.
          </p>

          <div className="p-5 bg-[#FAF7F1] border-l-4 border-[#8B5416] rounded-sm mb-6 max-w-4xl">
            <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
              <strong className="text-[#1C1A17]">Important perspective before we dive in:</strong>{' '}
              An offset “tucked-back” backyard shop (like the anonymous framing-stage example
              photographed in this guide) is <strong>not</strong> a flawed or poorly built home. In
              fact, many homeowners prefer hiding a tall overhead shop door behind the house for
              cleaner street curb appeal, and the layout is fantastic for a heated woodshop, a
              two-post car lift, SxS/UTVs, snowmobiles, motorcycles, or a boat moved unhooked with a{' '}
              <strong>powered motorized trailer dolly</strong> (<code>Trailer Valet</code> /{' '}
              <code>Parkit360</code>). It <em>only</em> becomes an expensive heartbreak when a buyer
              commits sight-unseen off a 2D floorplan PDF expecting to back a hooked-up wakeboat or
              travel trailer straight in every weekend.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, Certified SRES and REALTOR at BHHS Jacklin Real Estate"
                className="w-11 h-11 rounded-full object-cover"
                width={44}
                height={44}
                sizes="44px"
              />
              <div>
                <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
                <p className="font-dm-sans text-xs text-[#66605A]">
                  Licensed REALTOR® &amp; Certified SRES® · BHHS Jacklin Real Estate ·{' '}
                  {LICENSE_SHORT_LABEL} · Published Dec 6, 2026
                </p>
              </div>
            </div>
            <a
              href="#three-approach-geometries"
              className="text-xs font-dm-sans font-semibold uppercase tracking-widest text-[#8B5416] hover:underline"
            >
              Jump to the 3 Approach Geometries &amp; Pre-Offer Checklist ↓
            </a>
          </div>
        </div>
      </section>

      {/* 4-Metric Engineering Reality Strip */}
      <section className="bg-[#1C1A17] py-8 border-b border-[#2C2A27]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">8’ 6” (102”)</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Legal Boat / Trailer Width
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Idaho Code § 49-1010 (~10’ w/ tow mirrors)
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">-16” to -24”</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Side-Lane Width Lost to Eaves
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Roof overhang + gutter at ~8.5’–9.0’ height
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">46’ – 50’</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                Real Hooked-Up Rig Length
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                21’ Pickup + 22’ Wakeboat or 24’ Camper
              </p>
            </div>
            <div className="text-center">
              <p className="font-cormorant text-3xl text-[#C4842A] font-semibold">10’ vs. 5’</p>
              <p className="font-dm-sans text-xs text-[#C4BDB4] mt-1 uppercase tracking-wide">
                House vs. Shop Side Setback
              </p>
              <p className="font-dm-sans text-xs text-[#9AA3AF] mt-0.5">
                Why suburban shop doors sit half-hidden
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
              {/* Realistic Rig Baseline Table */}
              <div id="realistic-backyard-shop-rigs" className="scroll-mt-28">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                  Realistic Rig Math for 28’–32’ Backyard Shops
                </p>
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mb-5 font-semibold leading-tight">
                  First, Let’s Talk About the Three Rigs Buyers Actually Put Inside a 30-Foot
                  Backyard Shop
                </h2>

                <p className="mb-6">
                  Nobody is trying to park a 40-foot diesel pusher or a 42-foot fifth-wheel inside a{' '}
                  <code>24’×30’</code> suburban backyard shop — those rigs belong in 45-to-60-foot
                  super-bays or 1–5 acre pole barns (which you can filter directly in our{' '}
                  <Link
                    href="/rv-garage-directory"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Verified North Idaho RV Garage &amp; Shop Directory
                  </Link>
                  ). Where smart buyers get blindsided is assuming that if their{' '}
                  <strong>22-foot wakeboat</strong>, <strong>24-foot travel trailer</strong>, or{' '}
                  <strong>24-foot Sprinter camper van</strong> fits the <em>interior</em> dimensions
                  of a 30-foot shop with feet to spare, backing it into the backyard will be easy too:
                </p>

                <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                  <div className="bg-[#1C1A17] px-5 py-4">
                    <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                      Unhooked Shop Fit vs. Hooked-Up Driveway Reality (28’–32’ Backyard Shops)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                          <th className="py-3 px-4 font-semibold w-[25%]">Realistic Buyer Rig</th>
                          <th className="py-3 px-4 font-semibold w-[25%]">Unhooked Bay Fit</th>
                          <th className="py-3 px-4 font-semibold w-[18%]">Hooked-Up Length</th>
                          <th className="py-3 px-4 font-semibold w-[32%]">
                            Where the Driveway Pinch Happens
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {realisticRigRows.map((row, idx) => (
                          <tr
                            key={row.rigType}
                            className={
                              idx % 2 === 0
                                ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                                : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                            }
                          >
                            <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">
                              {row.rigType}
                            </td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.unhookedShopFit}</td>
                            <td className="py-3.5 px-4 font-semibold text-[#8B5416]">
                              {row.hookedUpLength}
                            </td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.pinchPointRisk}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Section 1: Why Zoning Creates the Half-Hidden Backyard Shop */}
              <div id="zoning-setback-step-out" className="scroll-mt-28">
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                  1. Why Local Zoning Creates the “Half-Hidden Backyard Shop” (10-Ft House vs. 5-Ft
                  Shop Setbacks)
                </h2>

                <p className="mb-6">
                  If you drive new-construction and recent resale neighborhoods across{' '}
                  <Link
                    href="/areas/hayden-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Hayden
                  </Link>
                  ,{' '}
                  <Link
                    href="/areas/post-falls-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Post Falls
                  </Link>
                  , and{' '}
                  <Link
                    href="/areas/rathdrum-idaho"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Rathdrum
                  </Link>
                  , you will spot the exact same lot geometry over and over: a beautiful craftsman
                  rancher up front, a narrow concrete ribbon squeezing past the side fence, and a
                  tall detached RV-door shop in the back corner whose left half sits directly behind
                  the rear wall of the house.
                </p>

                <p className="mb-6">
                  Builders aren’t doing that by accident — municipal setback tables incentivize it.
                  In both the{' '}
                  <a
                    href="https://www.haydenid.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    City of Hayden (Hayden City Code § 11-2-3)
                  </a>{' '}
                  and the{' '}
                  <a
                    href="https://www.postfalls.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    City of Post Falls (Municipal Code Table 18.20.040)
                  </a>
                  , residential zoning commonly sets the <strong>principal home’s interior side-yard setback around 7 to 10 feet</strong>,
                  while allowing a detached rear accessory structure to step outward to a{' '}
                  <strong>5-foot interior side-yard setback</strong> once positioned behind the
                  front or rear plane of the house.
                </p>

                <p className="mb-6">
                  On a 65-to-80-foot-wide quarter-acre city lot, maximizing the width of the
                  main floor plan (to fit a 3-car front garage plus a wide kitchen/great room) leaves
                  a 10-to-11-foot side alley along the fence. Stepping a 24-foot-wide shop out
                  to the 5-foot rear side line means the shop’s 10-to-12-foot overhead door
                  cannot align with the 10.5-foot side alley — putting roughly{' '}
                  <strong>40% to 55% of the shop door directly behind the house corner</strong>:
                </p>

                {/* Field Photo #2: Telephoto Half-Blocked Door & Eave Overhang */}
                <figure className="my-8 bg-white border border-[#E5DCCB] rounded-sm overflow-hidden shadow-sm">
                  <div className="relative aspect-[3/2] bg-[#1C1A17]">
                    <Image
                      src="/images/rv-shop-approach-survey/half-blocked-rv-shop-door-roof-eave-overhang-closeup.webp"
                      alt="Telephoto field view straight down a narrow side-yard concrete strip between a vinyl fence and a single-story house corner, showing the projecting roof eave and roughly half of the tall backyard shop door blocked behind the rear wall of the house"
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 720px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-4 bg-[#FAF7F1] border-t border-[#E5DCCB] font-dm-sans text-xs sm:text-sm text-[#3E3934] leading-relaxed">
                    <strong className="text-[#1C1A17]">
                      Field Survey View #1 — The Sightline Test:
                    </strong>{' '}
                    Standing at the front gate looking straight down the fence line reveals two
                    details invisible on a 2D flyer: (1) the single-story house roof overhang juts
                    outward into the upper half of the side lane, and (2) nearly half of the tall
                    overhead shop door sits tucked behind the house’s rear corner wall.
                  </figcaption>
                </figure>
              </div>

              {/* Section 2: The 4 Clearances MLS Listings & Floorplan PDFs Never Show */}
              <div id="four-hidden-driveway-clearances" className="scroll-mt-28">
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                  2. The 4 On-the-Ground Clearances MLS Listings &amp; Floorplan PDFs Never Show
                </h2>

                <h3 className="font-cormorant text-2xl sm:text-[28px] text-[#1C1A17] mt-8 mb-3 font-semibold">
                  Clearance #1: Fence-to-Eave “Sky Width” vs. Concrete Slab Width (Idaho Code §
                  49-1010)
                </h3>
                <p className="mb-6">
                  When someone tells you, <em>“There’s 10.5 feet between the house and the vinyl fence,”</em>{' '}
                  ask where they held the tape. Under{' '}
                  <a
                    href="https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    Idaho Code § 49-1010
                  </a>
                  , tandem wakeboat trailers, enclosed snowmobile trailers, and travel trailers are
                  built right up to the <strong>8 ft 6 in (102-inch) legal highway width</strong>{' '}
                  (and heavy-duty tow mirrors span 9 ft 6 in to 10 ft 0 in).
                </p>
                <p className="mb-6">
                  At ground level, 10 ft 6 in of concrete sounds like 12 inches of breathing room
                  per side. Look up 8.5 feet: a standard North Idaho snow-country truss tail, sub-fascia,
                  and 5-inch K-style rain gutter project <strong>16 to 24 inches outward</strong>{' '}
                  from the house’s siding right at 8 ft 6 in to 9 ft 0 in height! That shrinks
                  your high-roof “sky corridor” from 10’6” down to 8’6”–8’10” — right where a{' '}
                  <code>10’6”</code> tall Sprinter 170 rooftop A/C shroud, wakeboat tower, or travel
                  trailer awning rail passes. (In fact,{' '}
                  <a
                    href="https://www.postfalls.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] hover:underline font-medium"
                  >
                    City of Post Falls site-plan submittal rules
                  </a>{' '}
                  explicitly require builders to dimension <em>both</em> foundation-wall setbacks
                  and roof eave-line setbacks for this exact reason.)
                </p>

                <h3 className="font-cormorant text-2xl sm:text-[28px] text-[#1C1A17] mt-8 mb-3 font-semibold">
                  Clearance #2: Door-Centerline Offset (“The Side-Yard S-Curve”)
                </h3>
                <p className="mb-6">
                  Backing a trailer in a straight line down a narrow chute is manageable; asking a
                  tandem-axle boat or camper trailer to execute an <strong>S-curve</strong> the
                  moment its rear bumper clears the corner of the house is where fenders meet
                  downspouts. Whenever the shop door centerline is offset 4 to 6 feet inward from
                  the side-yard lane, your tow vehicle has to swing wide toward the opposite side of
                  the patio to push the trailer nose over — which brings us directly to Clearance #3.
                </p>

                <h3 className="font-cormorant text-2xl sm:text-[28px] text-[#1C1A17] mt-8 mb-3 font-semibold">
                  Clearance #3: House-to-Shop Courtyard Apron Depth (Why 20 Feet Strands a 47-Foot
                  Hooked-Up Rig)
                </h3>
                <p className="mb-6">
                  Look at the side-elevation geometry below. Between the rear wall of the house and
                  the face of the backyard shop sits a concrete courtyard apron roughly{' '}
                  <strong>18 to 22 feet deep</strong>:
                </p>

                {/* Field Photo #3: Tight Courtyard Gap */}
                <figure className="my-8 bg-white border border-[#E5DCCB] rounded-sm overflow-hidden shadow-sm">
                  <div className="relative aspect-[3/2] bg-[#1C1A17]">
                    <Image
                      src="/images/rv-shop-approach-survey/tight-house-to-shop-courtyard-turning-apron-gap.webp"
                      alt="Side-elevation North Idaho field photograph showing an approximately 18 to 22 foot concrete courtyard gap between the rear wall of the main house on the right and the tall overhead door of the detached backyard shop on the left"
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 720px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-4 bg-[#FAF7F1] border-t border-[#E5DCCB] font-dm-sans text-xs sm:text-sm text-[#3E3934] leading-relaxed">
                    <strong className="text-[#1C1A17]">
                      Field Survey View #2 — The Courtyard Turning Gap:
                    </strong>{' '}
                    With ~18–22 feet separating the rear wall of the residence (right) from the
                    detached shop face (left), an unhooked 22-foot boat or car on dollies maneuvers
                    cleanly — but a 21-foot pickup hitched to a 26-foot boat trailer (~47 feet
                    combined) runs out of forward room to straighten the trailer onto the door
                    centerline.
                  </figcaption>
                </figure>

                <p className="mb-6">
                  Do the simple geometry: if your trailer is 26 feet tongue-to-swim-platform and
                  half of the shop door sits behind the house wall, the front half of your trailer
                  is still out in the 20-foot courtyard while your 21-foot crew-cab truck is
                  trying to pull forward to straighten the hitch angle — except the rear wall of the
                  house is standing right where your truck needs to go!
                </p>
                <p className="mb-6">
                  <strong>The practical workaround if you love the house:</strong> If you only tuck
                  your wakeboat or camper away a few times a season (or don’t mind a 5-minute
                  routine on flat concrete), uncoupling in the front driveway and walking the
                  trailer around the corner with a motorized electric dolly (<code>Trailer Valet RVR</code>{' '}
                  or <code>Parkit360</code>, which pivots a tandem trailer nearly on its own axis)
                  turns an impossible truck-backing angle into an easy one-person walk. Just know
                  that <em>before</em> you buy — not at 8:30 p.m. after your first day on Hayden Lake!
                </p>

                <h3 className="font-cormorant text-2xl sm:text-[28px] text-[#1C1A17] mt-8 mb-3 font-semibold">
                  Clearance #4: Curb Breakover Slope, Gate Swing &amp; Septic / Coverage Limits
                </h3>
                <ul className="space-y-3 mb-8 pl-5 list-disc">
                  <li>
                    <strong className="text-[#1C1A17]">Prop-Guard &amp; Hitch Drag:</strong> Steep
                    rolled-curb aprons or crowned foothill streets (common in northern Coeur d’Alene
                    benches) can scrape low inboard wakeboat prop cages and weight-distribution
                    hitch bars even when the shop floor itself is dead flat.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">Gate Swing Direction:</strong> Double privacy
                    gates that swing <em>inward</em> toward the shop eat another 5 to 6 feet of
                    courtyard turning room unless they fold 180 degrees flat against the fence.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">
                      Dalton Gardens 40% Coverage &amp; Rural Septic Drainfields:
                    </strong>{' '}
                    Don’t assume you can simply pour an extra 1,200 sq ft concrete turnaround pad
                    after closing. In{' '}
                    <a
                      href="https://daltongardens.govoffice.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] hover:underline font-medium"
                    >
                      Dalton Gardens
                    </a>
                    , paved driveways and turning aprons count toward the city’s strict{' '}
                    <strong>40% total parcel coverage cap</strong>. And on septic parcels across{' '}
                    <a
                      href="https://www.kcgov.us/196/Community-Development"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] hover:underline font-medium"
                    >
                      unincorporated Kootenai County
                    </a>{' '}
                    (where{' '}
                    <a
                      href="https://codelibrary.amlegal.com/codes/kootenaicountyid/latest/kootenaicounty_id/0-0-0-5876"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] hover:underline font-medium"
                    >
                      Kootenai County Code § 8.6.705
                    </a>{' '}
                    also governs private access easements),{' '}
                    <a
                      href="https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B5416] hover:underline font-medium"
                    >
                      Panhandle Health District
                    </a>{' '}
                    prohibits driving heavy rigs or pouring concrete over both your active septic
                    leach field and your <strong>100% replacement reserve area</strong>.
                  </li>
                </ul>
              </div>

              {/* Section 3: Side-by-Side Comparison Matrix + Positive Field Photos */}
              <div id="three-approach-geometries" className="scroll-mt-28">
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                  3. Comparing the 3 North Idaho Shop Approach Geometries Side by Side
                </h2>

                <p className="mb-6">
                  Contrast the offset courtyard layout above against two active North Idaho listings
                  we physically field-tested with our <strong>24 ft 2 in high-roof Sprinter 170 EXT</strong>{' '}
                  — an aligned in-town gated side-yard shot in Hayden vs. a wide-open 5-acre paved
                  apron in Northern Kootenai County:
                </p>

                {/* Positive Comparison Photo Pair */}
                <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <figure className="bg-white border border-[#E5DCCB] rounded-sm overflow-hidden">
                    <div className="relative aspect-[3/2] bg-[#1C1A17]">
                      <Image
                        src="/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp"
                        alt="11059 N. Armonia Way in Hayden showing a wide horizontal wood RV gate aligned directly with the paved side-yard run into the detached 35-foot heated RV shop"
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 350px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-3.5 bg-[#FAF7F1] border-t border-[#E5DCCB] font-dm-sans text-xs text-[#3E3934] leading-relaxed">
                      <strong className="text-[#1C1A17]">
                        Geometry B — Aligned Gated Side-Yard Run:
                      </strong>{' '}
                      11059 N. Armonia Way in Hayden (0.27 ac · MLS #26-9005 · built by West Cliff
                      Homes, listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate) aligns
                      its wide RV gate straight into the 35’0” clear heated shop.
                    </figcaption>
                  </figure>

                  <figure className="bg-white border border-[#E5DCCB] rounded-sm overflow-hidden">
                    <div className="relative aspect-[3/2] bg-[#1C1A17]">
                      <Image
                        src="/images/dickens-barndo-fit-test/25817-dickens-outside-14x14-10x14-shop-doors.webp"
                        alt="25817 N. Dickens Rd in Bunco Ranch showing a wide sweeping paved acreage apron directly in front of the 14x14 and 10x14 insulated steel roll-up RV shop doors"
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 350px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-3.5 bg-[#FAF7F1] border-t border-[#E5DCCB] font-dm-sans text-xs text-[#3E3934] leading-relaxed">
                      <strong className="text-[#1C1A17]">
                        Geometry A — Open Acreage Sweeping Apron:
                      </strong>{' '}
                      25817 N. Dickens Rd in Bunco Ranch (5.08 ac · MLS #26-10504 · listing courtesy
                      of Brad Jordan &amp; Kaitlyn Jordan, BHHS Jacklin Real Estate) pairs 14’×14’
                      &amp; 10’×14’ front doors + rear 8’×8’ pull-through with zero side-yard pinch.
                    </figcaption>
                  </figure>
                </div>

                {/* 3-Geometry Comparison Table */}
                <div className="my-8 border border-[#E8DDD0] rounded-sm overflow-hidden">
                  <div className="bg-[#1C1A17] px-5 py-4">
                    <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A]">
                      The 3 North Idaho RV-Shop Driveway Geometries Compared
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-[#EDE6DA] border-b border-[#E8DDD0] text-xs uppercase tracking-wider text-[#1C1A17]">
                          <th className="py-3 px-4 font-semibold w-[22%]">Approach Geometry</th>
                          <th className="py-3 px-4 font-semibold w-[18%]">Curb Appeal</th>
                          <th className="py-3 px-4 font-semibold w-[20%]">19’–24’ Class B Van</th>
                          <th className="py-3 px-4 font-semibold w-[22%]">
                            Hooked-Up 22’ Boat / 24’ Trailer
                          </th>
                          <th className="py-3 px-4 font-semibold w-[18%]">Best Fit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {approachGeometryRows.map((row, idx) => (
                          <tr
                            key={row.geometry}
                            className={
                              idx % 2 === 0
                                ? 'border-b border-[#E8DDD0] bg-white text-sm align-top'
                                : 'border-b border-[#E8DDD0] bg-[#F5EFE6] text-sm align-top'
                            }
                          >
                            <td className="py-3.5 px-4">
                              <p className="font-semibold text-[#1C1A17]">{row.geometry}</p>
                              <p className="text-xs text-[#66605A] mt-1">{row.localExample}</p>
                            </td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.curbAppeal}</td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.classBVanFit}</td>
                            <td className="py-3.5 px-4 text-[#5C5650]">{row.hookedUpTrailerFit}</td>
                            <td className="py-3.5 px-4 text-[#1C1A17] font-medium">
                              {row.bestUseCase}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Section 4: Shirin's Pre-Offer On-Site Approach & Rig-Fit Survey */}
              <div id="pre-offer-approach-survey" className="scroll-mt-28">
                <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] mt-12 mb-5 font-semibold leading-tight">
                  4. Shirin’s 6-Point Pre-Offer Approach &amp; Rig-Fit Lot Walk (Before Earnest
                  Money Goes Hard)
                </h2>

                <p className="mb-6">
                  Over half of our shop-home buyers relocate from out of state and shortlist homes
                  from architectural renderings, drone shots, or MLS photos taken with a wide-angle
                  lens that makes a 19-foot courtyard look like an airport tarmac. Before you write
                  an offer or sign a builder lot reservation (remember to register your independent
                  buyer’s agent <em>prior to Visit #1</em> at any model home!), I walk the driveway
                  and shop bay on unedited video to measure six checkpoints:
                </p>

                <ol className="space-y-3 mb-8 pl-5 list-decimal">
                  <li>
                    <strong className="text-[#1C1A17]">Clear Gate Width &amp; Swing Arc:</strong>{' '}
                    Actual post-to-post clear opening (aiming for 12’+ on straight runs and 14’+
                    if turning off the street) and whether hinges swing clear of the courtyard.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">
                      Ground Width vs. 9-to-11-Foot Eave/Gutter Sky Width:
                    </strong>{' '}
                    Checking fascia tails, rain gutters, A/C condensers, gas meters, and window
                    wells along the side wall.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">Door-Centerline Lateral Offset:</strong>{' '}
                    Measuring how many feet (if any) the shop door sits tucked behind the rear
                    corner of the main house.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">
                      House-to-Shop Courtyard Apron Depth:
                    </strong>{' '}
                    Verifying whether your truck + boat/trailer (~46’–50’) can stay hitched or
                    whether you’ll want a motorized trailer dolly.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">
                      Curb Gutter &amp; Threshold Breakover Angle:
                    </strong>{' '}
                    Spotting steep transitions that catch low wakeboat prop guards or trailer jacks.
                  </li>
                  <li>
                    <strong className="text-[#1C1A17]">
                      Drywall-to-Door Interior Depth &amp; High-Lift Track Clearance:
                    </strong>{' '}
                    Confirming real usable interior depth (since nominal “30-foot” slabs routinely
                    measure 26’5” inside, as proven in our{' '}
                    <Link
                      href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test"
                      className="text-[#8B5416] hover:underline font-medium"
                    >
                      Hayden Wyoming Estates Tape-Measure Audit
                    </Link>
                    ).
                  </li>
                </ol>

                {/* Inline HandPickedListCard */}
                <HandPickedListCard
                  variant="rv-shop"
                  sourcePath="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
                  eyebrowOverride="PRE-OFFER APPROACH & RIG-FIT CHECK · NORTH IDAHO"
                  headlineOverride="Buying from out of state? Tell Shirin your exact boat, trailer, or van dimensions."
                  subheadOverride="I check side-yard pinch points, roof eaves, turning room, and real door height in person before you write an offer."
                />

                {/* Working kvCORE Search Buttons */}
                <div className="my-8 p-6 bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-2">
                    Browse Active Quarter-Acre+ &amp; Half-Acre+ Shop-Lot Candidates (Live MLS Feeds)
                  </p>
                  <p className="font-dm-sans text-sm text-[#5C5650] mb-4 leading-relaxed">
                    Use these verified BHHS Jacklin kvCORE searches to spot active North Idaho homes
                    on 0.25-to-5+ acre lots, then send me any address you want measured on site:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_HAYDEN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Hayden 0.25+ Acre Homes (26 Active) ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_POST_FALLS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Post Falls 0.25+ Acre Shop-Lot Candidates ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_RATHDRUM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Rathdrum 0.25+ Acre Prairie Homes ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors"
                    >
                      Dalton Gardens 1–2.5 Acre No-HOA Tracts (6 Active) ↗
                    </a>
                    <a
                      href={IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block sm:col-span-2 bg-white hover:bg-[#EDE6DA] border border-[#D8CBB8] px-4 py-3 rounded-sm text-xs font-semibold text-[#1C1A17] transition-colors text-center"
                    >
                      All Kootenai County 0.50+ Acre Single-Family Homes (259 Active · Wide Turning
                      Aprons) ↗
                    </a>
                  </div>
                </div>

                {/* Connected Corridor Series Box */}
                <div className="my-10 p-6 bg-[#FAF7F1] border border-[#DCD2C2] rounded-sm">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-3">
                    Complete North Idaho RV-Garage, Shop &amp; Barndominium Research Series
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Link
                      href="/rv-garage-directory"
                      className="p-3.5 bg-white border border-[#E8DDD0] hover:border-[#8B5416] rounded-sm transition-colors"
                    >
                      <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                        Interactive Index · 3 Field-Tested Homes + 6 Towns
                      </p>
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                        North Idaho Verified RV Garage &amp; Shop Directory →
                      </p>
                    </Link>
                    <Link
                      href="/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens"
                      className="p-3.5 bg-white border border-[#E8DDD0] hover:border-[#8B5416] rounded-sm transition-colors"
                    >
                      <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                        Corridor 2 · Central Lakes &amp; US-95
                      </p>
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                        CdA, Dalton Gardens &amp; Hayden RV-Shop Fit-Test Guide →
                      </p>
                    </Link>
                    <Link
                      href="/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho"
                      className="p-3.5 bg-white border border-[#E8DDD0] hover:border-[#8B5416] rounded-sm transition-colors"
                    >
                      <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                        Corridor 1 · Post Falls &amp; Rathdrum Prairie
                      </p>
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                        Post Falls &amp; Rathdrum Door Heights &amp; Builders →
                      </p>
                    </Link>
                    <Link
                      href="/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint"
                      className="p-3.5 bg-white border border-[#E8DDD0] hover:border-[#8B5416] rounded-sm transition-colors"
                    >
                      <p className="font-dm-sans text-xs uppercase tracking-wider text-[#8B5416] font-semibold">
                        Acreage Pull-Through · 5.08-Ac Fit Test
                      </p>
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17] mt-1">
                        Barndominiums &amp; Shop-Homes (“Shouses”) Guide →
                      </p>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Visible FAQs (1:1 FAQPage DOM Parity) */}
              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Frequently Asked Questions: RV-Shop Driveway Pinch Points &amp; Turning Math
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
                Primary Sources, Municipal Codes &amp; Scope
              </h2>
              <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 mb-6">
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
              <p className="text-xs text-[#66605A] leading-relaxed mb-6">
                Published December 6, 2026 by Shirin Abplanalp, licensed REALTOR® (
                {LICENSE_SHORT_LABEL}) &amp; Certified SRES® at {BROKERAGE_NAME}. Framing-stage
                side-yard and courtyard photographs illustrate general suburban setback and roof-eave
                geometry across North Idaho and do not depict a defect or critique any specific
                builder or subdivision. Active comparison properties 11059 N. Armonia Way (MLS
                #26-9005, built by West Cliff Homes, listed courtesy of Jennifer Mandel, Berkshire
                Hathaway HomeServices Jacklin Real Estate) and 25817 N. Dickens Rd (MLS #26-10504,
                listed courtesy of Brad Jordan &amp; Kaitlyn Jordan, Berkshire Hathaway HomeServices
                Jacklin Real Estate) reflect verification in December 2026. Statutory and municipal
                summaries (Idaho Code § 49-1010, Post Falls Municipal Code Table 18.20.040, Hayden
                City Code § 11-2-3, Dalton Gardens 40% lot coverage cap, Kootenai County Code §
                8.6.705, and Panhandle Health District septic reserve rules) are provided for buyer
                education and must be verified per parcel prior to closing.
              </p>
            </article>

            {/* Sticky Pre-Offer Measurement Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                    6-Point Approach Tape Checklist
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        label: '1. Clear Gate Opening',
                        val: '12’+ straight shot · 14’+ if turning off street',
                      },
                      {
                        label: '2. Eave-to-Fence Sky Width',
                        val: 'Measure at 9’–11’ high (eaves eat 16”–24”!)',
                      },
                      {
                        label: '3. Door-Centerline Offset',
                        val: 'Is half the shop door behind the house corner?',
                      },
                      {
                        label: '4. Courtyard Apron Depth',
                        val: '18’–22’ requires uncoupling/dolly for 47’ rigs',
                      },
                      {
                        label: '5. Curb & Apron Breakover',
                        val: 'Check boat prop-guard & trailer hitch clearance',
                      },
                      {
                        label: '6. Septic & 40% Cap Check',
                        val: 'Never pave over PHD reserve or bust Dalton 40% cap',
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="border-b border-[#2C2A27] last:border-0 pb-3 last:pb-0"
                      >
                        <p className="font-dm-sans text-sm font-semibold text-[#F5EFE6]">
                          {item.label}
                        </p>
                        <p className="font-dm-sans text-xs text-[#C4BDB4] mt-0.5">{item.val}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Advisor Card */}
                <div className="bg-[#FAF7F1] border border-[#DCD2C2] rounded-sm p-6">
                  <div className="flex items-center gap-3.5 mb-3">
                    <Image
                      src="/images/shirin-headshot-studio.webp"
                      alt="Shirin Abplanalp, North Idaho REALTOR and SRES"
                      width={48}
                      height={48}
                      sizes="48px"
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                    />
                    <div>
                      <p className="font-dm-sans text-sm font-semibold text-[#1C1A17]">
                        Shirin Abplanalp
                      </p>
                      <p className="font-dm-sans text-xs text-[#66605A]">
                        REALTOR® &amp; SRES® · {LICENSE_SHORT_LABEL}
                      </p>
                    </div>
                  </div>
                  <p className="font-dm-sans text-xs text-[#5C5650] leading-relaxed mb-4">
                    Found an active shop listing or new-build lot in Hayden, Post Falls, Rathdrum,
                    or Dalton Gardens? Text me the address and your boat/trailer/van length — I’ll
                    walk the side yard and tape-measure the approach on video before you commit.
                  </p>
                  <div className="space-y-2.5">
                    <Link
                      href="/contact"
                      className="block text-center bg-[#1C1A17] hover:bg-[#2E2A25] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-widest py-2.5 px-4 rounded-sm transition-colors"
                    >
                      Request an On-Site Approach Check →
                    </Link>
                    <p className="font-dm-sans text-xs text-[#66605A] text-center pt-1">
                      <a href={PHONE_HREF} className="font-semibold text-[#8B5416] hover:underline">
                        {PHONE_DISPLAY}
                      </a>{' '}
                      ·{' '}
                      <a href={`mailto:${EMAIL}`} className="hover:underline">
                        {EMAIL}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Companion Links */}
                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416] mb-4">
                    Related Field-Test Guides
                  </p>
                  <div className="space-y-3.5 text-sm">
                    <Link href="/rv-garage-directory" className="block group">
                      <p className="font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors">
                        Verified RV Garage &amp; Shop Directory →
                      </p>
                      <p className="text-xs text-[#66605A] mt-0.5">
                        Compare 3 field-tested homes &amp; 6 town shop cheat sheets
                      </p>
                    </Link>
                    <div className="border-t border-[#E8DDD0] pt-3.5">
                      <Link
                        href="/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho"
                        className="block group"
                      >
                        <p className="font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors">
                          Hwy 95 North &amp; Sandpoint Shop Guide →
                        </p>
                        <p className="text-xs text-[#66605A] mt-0.5">
                          1–10 acre lots, gable-end snow doors &amp; Bonner BLPs
                        </p>
                      </Link>
                    </div>
                    <div className="border-t border-[#E8DDD0] pt-3.5">
                      <Link href="/videos" className="block group">
                        <p className="font-semibold text-[#1C1A17] group-hover:text-[#8B5416] transition-colors">
                          On-Site 1080p Shop Video Tours →
                        </p>
                        <p className="text-xs text-[#66605A] mt-0.5">
                          Watch Hayden &amp; Bunco Ranch Sprinter fit tests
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
