import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import HandPickedListCard from '@/components/editorial/HandPickedListCard'
import {
  AGENT_AUTHOR_STUB,
  BASE_URL,
  BRAND_PUBLISHER_STUB,
  jsonLdGraph,
  placeStub,
  serializeJsonLd,
} from '@/lib/schema-ids'
import { EMAIL, LICENSE_SHORT_LABEL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import {
  IDX_NEW_CONSTRUCTION_COEUR_DALENE,
  IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE,
} from '@/lib/idx-search'
import { getVideoBySlug } from '@/lib/videos'

const SLUG = 'new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders'
const articleUrl = `${BASE_URL}/articles/${SLUG}`
const ogImageUrl = `${BASE_URL}/images/new-construction-directory/grand-mill-spokane-river/04-grand-mill-natural-oak-gourmet-kitchen-double-ovens-island.webp`

const pinewoodSapphireVideo = getVideoBySlug('dr-horton-pinewood-sapphire-4bed-2car-cda-tour')!
const grandMillVideo = getVideoBySlug('dr-horton-grand-mill-spokane-river-cda-tour')!

const sources = [
  {
    label:
      'On-site photography & floor-plan audit of D.R. Horton at Pinewood, W. Pinewood Loop / 1740 N. Pinewood Ct, Coeur d’Alene, ID 83814 (Tradition Series™ Opal 1,529 sq ft 3-bed at $449,995 & Sapphire 1,587 sq ft 4-bed + office at $529,995; MLS #26-10112, #26-10113 & #26-10114 listing courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate; photographed Dec 11, 2026)',
    url: 'https://www.drhorton.com/idaho/northern-idaho/coeur-dalene/pinewood',
  },
  {
    label:
      'On-site photography, Spokane River beach & Centennial Trail audit of D.R. Horton at Grand Mill, 3232–3276 N. Grandmill Ln, Coeur d’Alene, ID 83814 (Emerald Series® Ash 1,953 sq ft at $639,995 & Onyx 2,166 sq ft 4-bed / 3.5-bath + office at $799,995; MLS #26-3695 & #26-3690 listing courtesy of Lilia Sandberg, DRH Realty Company, Inc.; photographed Dec 11, 2026)',
    url: 'https://www.drhorton.com/idaho/northern-idaho/coeur-dalene/grand-mill',
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate — Coeur d’Alene Year Built 2025+ Active & Coming Soon inventory (57 total live Coeur d’Alene new builds, including 24 live 2025+ condominiums from $449,995 to $799,995+; checked Dec 11, 2026)',
    url: IDX_NEW_CONSTRUCTION_COEUR_DALENE,
  },
  {
    label:
      'Architerra Homes — Published Coeur d’Alene communities (The Trails & The Enclave Signature Collection) plus Year-End Loan Peak Financial 4.99% FHA / 5.49% Conventional 30-year fixed promotional schedule (checked Nov 23, 2026)',
    url: 'https://myarchiterra.com/',
  },
  {
    label:
      'Greenstone Homes — Coeur d’Alene Place published community schedule (~$537,000 starting base on the 1,586 sq ft Springfield Rancher and sub-$500,000 cottage plans; checked Aug 19, 2026)',
    url: 'https://greenstonehomes.com/community/coeur-dalene-place',
  },
  {
    label:
      'Idaho Department of Health and Welfare (DHW) — Idaho Radon Program: Kootenai County sits in EPA Radon Zone 1; pre-closing 48-hour radon testing is recommended on all new construction',
    url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2053 (Real Estate Advertising & Listing Brokerage Attribution) and Idaho Code § 54-2085 (Real Estate Brokerage Representation & Agency Disclosure)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
]

export const metadata: Metadata = {
  title:
    'New Construction Homes in Coeur d’Alene, ID (2026): $449,995 Pinewood, Spokane River Grand Mill & Builders',
  description:
    'On-site buyer’s guide to new construction homes in Coeur d’Alene, Idaho (57 live 2025+ builds): tour D.R. Horton Pinewood ($449,995+ Downtown/Midtown border) & Grand Mill ($639,995+ Spokane River beach & trail), Architerra, Greenstone & custom builders.',
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    title:
      'New Construction Homes in Coeur d’Alene, Idaho (2026): $449,995 Pinewood vs. Spokane River Grand Mill & All CdA Builders',
    description:
      'Tour 35 on-site Nikon Z 8 photos + 1080p 60fps video across Coeur d’Alene’s new construction pockets — from $449,995 Downtown/Midtown 2-car-garage builds to Spokane River beach residences and luxury custom infill.',
    url: articleUrl,
    type: 'article',
    publishedTime: '2026-12-13T07:30:00-08:00',
    modifiedTime: '2026-12-13T07:30:00-08:00',
    authors: ['Shirin Abplanalp'],
    images: [
      {
        url: ogImageUrl,
        width: 2400,
        height: 1600,
        alt: 'Warm natural-oak gourmet kitchen with double wall ovens and oversized white quartz island at D.R. Horton Grand Mill on the Spokane River in Coeur d’Alene, Idaho',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'New Construction Homes in Coeur d’Alene, ID (2026): $449,995 Pinewood, Grand Mill & Builders',
    description:
      'Why portals miss active CdA new builds + on-site tours of Pinewood ($449,995+), Grand Mill ($639,995+ on the Spokane River & Centennial Trail), Architerra, Greenstone & custom builders.',
    images: [ogImageUrl],
  },
}

const faqs = [
  {
    q: 'What is the lowest-priced new construction home in Coeur d’Alene, Idaho right now?',
    a: 'Checked live on the Coeur d’Alene MLS and photographed on site December 11, 2026, brand-new construction with an attached 2-car garage inside Coeur d’Alene city limits starts at $449,995 for D.R. Horton’s 3-bedroom, 1,529 sq ft Opal Plan at Pinewood (e.g., 1117 & 1123 W. Pinewood Loop, MLS #26-10112 & #26-10114, listing courtesy of Felix Oleynik & Dan Carpenter, BHHS Jacklin Real Estate). That entry point sits roughly $151,000 below Coeur d’Alene’s ~$601,000 citywide closed median while placing you on the walkable and bikeable border of Downtown CdA and Midtown CdA.',
  },
  {
    q: 'What is the difference between D.R. Horton’s Pinewood and Grand Mill communities in Coeur d’Alene?',
    a: 'Both are platted as low-maintenance residential condominiums in Coeur d’Alene (ZIP 83814) with attached 2-car garages and snow-removal HOAs, but they serve two distinct price bands and lifestyles. Pinewood ($449,995–$574,995 · Tradition Series™ · 1,529–1,587 sq ft · 3–4 beds) sits off Northwest Boulevard and Emma Avenue bordering Downtown and Midtown CdA (<2 miles to Sherman Avenue and Lake Coeur d’Alene). Grand Mill ($639,995–$799,995 · Emerald Series® · 1,953–2,166 sq ft · 4 beds / 3.5 baths + office & covered deck) sits directly along the Spokane River and paved River Mill / Centennial Trail with private neighborhood sandy river beach and park access flowing straight into Lake Coeur d’Alene.',
  },
  {
    q: 'Why does checking “New Construction” on home-search sites miss active Coeur d’Alene new homes?',
    a: 'On most public home-search sites, clicking the optional “New Construction” checkbox returns zero or incomplete listings because local listing agents often leave that optional box unchecked when entering a new home into the Coeur d’Alene MLS. Searching instead for homes built in 2025 or newer across Active and Coming Soon listings immediately uncovers 57 live Coeur d’Alene new builds (including 24 brand-new condominiums and townhome-style residences) as of December 11, 2026.',
  },
  {
    q: 'Which builders are constructing detached single-family and custom homes in Coeur d’Alene?',
    a: 'For detached single-family production and semi-custom homes inside Coeur d’Alene, active builders include Architerra Homes (building at The Trails and offering its luxury Signature Series exclusively in The Enclave), Greenstone Homes (finishing phases in Coeur d’Alene Place where the 1,586 sq ft Springfield Rancher checked at ~$537,000 base), Atlas Building Group (Coeur d’Alene custom design-build plus nearby Rathdrum specs), and boutique luxury custom builders such as Monarch Custom Homes across Blackwell Hill, Fort Grounds, Sanders Beach, and Lake Coeur d’Alene.',
  },
  {
    q: 'What do the Pinewood and Grand Mill HOA dues cover in Coeur d’Alene?',
    a: 'Because both Pinewood and Grand Mill are platted as condominiums, their homeowner associations handle exterior grounds maintenance, winter snow removal, water, and sewer (plus trash at Pinewood and private Spokane River sandy beach, park, and sand-volleyball maintenance at Grand Mill). Before writing an offer, always review the current monthly budget sheet, reserve schedule, and recorded CC&Rs — especially if you plan to lease the property long-term or check Coeur d’Alene rental rules.',
  },
  {
    q: 'Should I contact my own buyer’s agent before visiting Pinewood, Grand Mill, or Architerra model homes in Coeur d’Alene?',
    a: 'Yes. Under Idaho Code § 54-2085, the sales representative staffing a builder’s model office works under contract for the seller/builder — not the buyer. Most national and regional builders in Coeur d’Alene enforce a first-visit registration rule: reaching out to Shirin before signing in at a model desk or builder website never locks you into an agency contract, keeps your builder-paid representation options open, and lets you compare DHI Mortgage / Loan Peak rate buydowns, HOA budgets, and third-party inspection terms side by side.',
  },
]

const cdaTiers = [
  {
    tier: 'Tier 01 · $449,995 – $574,995',
    corridor: 'Downtown & Midtown CdA Border (Off Northwest Blvd & Emma Ave)',
    builders: 'D.R. Horton at Pinewood (Tradition Series™ Opal & Sapphire)',
    specs: '1,529–1,587 sq ft · 3–4 bd / 2.5–3 ba · Attached 2-car garage',
    standout:
      '~$71K–$151K below CdA’s $601K median; walkable/bikeable to Downtown & Midtown dining, coffee & Lake CdA; HOA covers snow, grounds, water, sewer & trash.',
  },
  {
    tier: 'Tier 02 · $537,000 – $799,995',
    corridor: 'Spokane River / Centennial Trail & North CdA Master Plans',
    builders:
      'D.R. Horton at Grand Mill (Emerald Series® Ash & Onyx), Architerra (The Trails) & Greenstone (CdA Place)',
    specs: '1,586–2,400+ sq ft · 3–4+ bd · 2-car rear- or front-entry garages',
    standout:
      'Grand Mill delivers direct paved Centennial/River Mill bike-trail frontage + private Spokane River beach flowing into Lake CdA, double wall ovens & 3-sided glass fireplace.',
  },
  {
    tier: 'Tier 03 · $800,000 – $1,450,000',
    corridor: 'Foothill Enclaves, Bellerive / Riverstone & Hayden Border',
    builders: 'Architerra Signature Series (The Enclave), Atlas Building Group & West Cliff Homes (nearby Hayden)',
    specs: '2,200–3,550+ sq ft · 3–5+ bd · 3-car or heated RV-shop options nearby',
    standout:
      'Larger single-family footprints and upscale architectural finishes; note that strict in-town CdA HOAs block tall RV shops (look 10 min north in Hayden/Dalton Gardens for shops).',
  },
  {
    tier: 'Tier 04 · $1,500,000 – $4,000,000+',
    corridor: 'Lake Coeur d’Alene, Blackwell Hill, Fort Grounds & Sanders Beach',
    builders: 'Monarch Custom Homes, Atlas Design-Build & Regional Luxury Waterfront Builders',
    specs: '2,800–5,500+ sq ft · Custom architectural plans on view, infill, or waterfront parcels',
    standout:
      'Bespoke design-build construction requiring shoreline/IDL dock due diligence, hillside geotech review, and itemized custom allowance contracts.',
  },
]

const pinewoodVsGrandMill = [
  {
    feature: 'Coeur d’Alene Micro-Location',
    pinewood: 'Downtown & Midtown CdA Border (W. Pinewood Loop · <2 mi to Sherman Ave & Lake CdA)',
    grandMill: 'Mill River / River Mill Corridor on the Spokane River (N. Grandmill Ln)',
  },
  {
    feature: 'Dec 2026 Active MLS Price Band',
    pinewood: '$449,995 (Opal) – $529,995 (Sapphire) · Community up to $574,995',
    grandMill: '$639,995 (Ash · MLS #26-3695) – $799,995 (Onyx · MLS #26-3690)',
  },
  {
    feature: 'Builder Product Line',
    pinewood: 'D.R. Horton Tradition Series™',
    grandMill: 'D.R. Horton Emerald Series® (Luxury Upgrade Tier)',
  },
  {
    feature: 'Floor Plans, Beds & Sq Ft',
    pinewood: 'Opal: 1,529 sq ft (3 bd) · Sapphire: 1,587 sq ft (4 bd incl. ground-floor office)',
    grandMill: 'Ash: 1,953 sq ft (4 bd / 3.5 ba) · Onyx: 2,166 sq ft (4 bd / 3.5 ba + 2nd-floor office & balcony)',
  },
  {
    feature: 'Kitchen & Living Finish Level',
    pinewood:
      'Quartz center island, white or dark espresso soft-close Shaker cabinets (fluted wood wall in Opal), Whirlpool 5-burner gas range, central A/C',
    grandMill:
      '10-ft main-floor ceilings, ceiling-height warm natural-oak cabinetry, built-in stainless double wall ovens, 5-burner gas cooktop, 3-sided matte-black glass fireplace, central A/C + mini-split',
  },
  {
    feature: 'Trail, Water & Walkability Hook',
    pinewood: 'Walk or bike straight into Downtown CdA & Midtown CdA restaurants, coffee, breweries & boutiques',
    grandMill:
      'Direct paved bike trail (ride from DOMA Coffee straight into Downtown CdA) + private Spokane River sandy beach & park w/ navigable water access into Lake CdA',
  },
  {
    feature: 'HOA Coverage & Garage',
    pinewood: 'Attached 2-car garage · HOA covers snow, grounds, water, sewer & trash',
    grandMill: 'Rear-entry attached 2-car garage · HOA covers snow, grounds, water, sewer & riverfront beach/park',
  },
  {
    feature: 'Active MLS Listing Courtesy (Idaho Code § 54-2053)',
    pinewood: 'Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate',
    grandMill: 'Lilia Sandberg, DRH Realty Company, Inc.',
  },
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline:
    'New Construction Homes in Coeur d’Alene, ID (2026): $449,995 Pinewood, Spokane River Grand Mill & Builders',
  description:
    'On-site December 2026 buyer’s guide to new construction homes in Coeur d’Alene, Idaho (57 live 2025+ builds): comparing D.R. Horton Pinewood ($449,995+ Downtown/Midtown border) and Grand Mill ($639,995–$799,995 Spokane River beach & Centennial Trail), Architerra Homes, Greenstone, and custom builders.',
  image: {
    '@type': 'ImageObject',
    url: ogImageUrl,
    width: 2400,
    height: 1600,
  },
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  datePublished: '2026-12-13T07:30:00-08:00',
  dateModified: '2026-12-15T16:30:00-08:00',
  mainEntityOfPage: articleUrl,
  isPartOf: { '@id': `${BASE_URL}/articles` },
  hasPart: [
    { '@id': `${articleUrl}#video-pinewood-sapphire` },
    { '@id': `${articleUrl}#video-grand-mill` },
  ],
  url: articleUrl,
  keywords: [
    "new construction homes Coeur d'Alene Idaho",
    "D.R. Horton Pinewood Coeur d'Alene",
    "D.R. Horton Grand Mill Coeur d'Alene",
    "new condos townhomes Coeur d'Alene ID",
    "home builders Coeur d'Alene Idaho",
  ],
  articleSection: "Coeur d'Alene New Construction",
  wordCount: 2550,
  about: [placeStub('coeurDalene')],
  spatialCoverage: placeStub('kootenai'),
  mentions: [
    placeStub('coeurDalene'),
    placeStub('postFalls'),
    placeStub('hayden'),
    placeStub('kootenai'),
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'D.R. Horton',
      url: 'https://www.drhorton.com/idaho/northern-idaho',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Architerra Homes',
      url: 'https://myarchiterra.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Greenstone Homes',
      url: 'https://greenstonehomes.com/community/coeur-dalene-place',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Atlas Building Group',
      url: 'https://www.atlasbuildinggroup.com/',
    },
    {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Monarch Custom Homes',
      url: 'https://www.monarchcustomhomes.com/',
    },
    {
      '@type': 'BodyOfWater',
      name: "Lake Coeur d'Alene",
      sameAs: "https://en.wikipedia.org/wiki/Lake_Coeur_d%27Alene",
    },
    {
      '@type': 'BodyOfWater',
      name: 'Spokane River',
      sameAs: 'https://en.wikipedia.org/wiki/Spokane_River',
    },
    {
      '@type': 'CafeOrCoffeeShop',
      name: 'DOMA Coffee Roasting Company',
      url: 'https://www.domacoffee.com/',
    },
    {
      '@type': 'GovernmentOrganization',
      name: 'Idaho Department of Health and Welfare — Radon Program',
      url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
    },
    {
      '@type': 'Legislation',
      name: 'Idaho Code § 54-2053 — Real Estate Advertising & Brokerage Attribution',
      legislationIdentifier: 'Idaho Code § 54-2053',
      url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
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

const videoSchema = {
  '@type': 'VideoObject',
  '@id': `${articleUrl}#video-pinewood-sapphire`,
  name: pinewoodSapphireVideo.title,
  description: pinewoodSapphireVideo.description,
  thumbnailUrl: `${BASE_URL}${pinewoodSapphireVideo.thumbnail}`,
  uploadDate: pinewoodSapphireVideo.publishedAt,
  duration: pinewoodSapphireVideo.duration,
  contentUrl: pinewoodSapphireVideo.contentUrl,
  embedUrl: pinewoodSapphireVideo.embedUrl,
  url: `${articleUrl}#pinewood-midtown-downtown-border`,
  transcript: pinewoodSapphireVideo.transcript,
  isPartOf: { '@id': `${articleUrl}#article` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
}

const grandMillVideoSchema = {
  '@type': 'VideoObject',
  '@id': `${articleUrl}#video-grand-mill`,
  name: grandMillVideo.title,
  description: grandMillVideo.description,
  thumbnailUrl: `${BASE_URL}${grandMillVideo.thumbnail}`,
  uploadDate: grandMillVideo.publishedAt,
  duration: grandMillVideo.duration,
  contentUrl: grandMillVideo.contentUrl,
  embedUrl: grandMillVideo.embedUrl,
  url: `${articleUrl}#grand-mill-spokane-river`,
  transcript: grandMillVideo.transcript,
  isPartOf: { '@id': `${articleUrl}#article` },
  creator: AGENT_AUTHOR_STUB,
  author: AGENT_AUTHOR_STUB,
  publisher: BRAND_PUBLISHER_STUB,
  inLanguage: 'en-US',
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
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Articles', item: `${BASE_URL}/articles` },
    {
      '@type': 'ListItem',
      position: 3,
      name: "New Construction Homes in Coeur d'Alene, Idaho",
      item: articleUrl,
    },
  ],
}

export default function CoeurDaleneNewConstructionGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            jsonLdGraph([
              articleSchema,
              videoSchema,
              grandMillVideoSchema,
              faqSchema,
              breadcrumbSchema,
            ]),
          ),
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
              href="/new-construction-directory"
              className="hover:text-[#8B5416] transition-colors"
            >
              North Idaho New Construction Homes
            </Link>
            <span className="mx-2">·</span>
            <span className="text-[#5C5650]">Coeur d’Alene New Construction</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416] font-dm-sans">
              Coeur d’Alene On-Site Shoot · 35 Nikon Z 8 Photos + 2 Video Tours
            </span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">13 min read</span>
            <span className="text-[#66605A] text-xs font-dm-sans">·</span>
            <span className="text-xs text-[#66605A] font-dm-sans">Published December 13, 2026</span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#1C1A17] leading-tight mb-6 font-semibold">
            New Construction Homes in Coeur d’Alene, Idaho (2026): From $449,995 In-Town Pinewood to Spokane River Grand Mill &amp; Custom Builders
          </h1>

          <p className="font-dm-sans text-lg text-[#5C5650] max-w-3xl mb-8 leading-relaxed">
            Most buyers searching for <strong>new construction homes in Coeur d’Alene, Idaho</strong> assume every brand-new 2-car-garage build inside city limits starts well north of Coeur d’Alene’s <strong>~$601,000 median sale price</strong> — forcing them west to the Post Falls prairie. In reality, our December 2026 Coeur d’Alene MLS audit uncovered <strong>57 live 2025+ new builds</strong> right inside Coeur d’Alene, spanning <strong>$449,995</strong> lock-and-leave residences on the Downtown/Midtown border up to <strong>$639,995–$799,995</strong> Spokane River beach-and-trail homes and custom waterfront estates.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shirin-headshot-studio.webp"
                alt="Shirin Abplanalp, North Idaho REALTOR and SRES"
                width={48}
                height={48}
                sizes="48px"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-dm-sans font-semibold text-sm text-[#1C1A17]">Shirin Abplanalp</p>
                <p className="font-dm-sans text-xs text-[#66605A]">
                  Licensed REALTOR® &amp; SRES® · BHHS Jacklin Real Estate · {LICENSE_SHORT_LABEL}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/new-construction-directory"
                className="inline-flex items-center gap-2 bg-[#1C1A17] hover:bg-[#2C2A27] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                Filter All 12 North Idaho New Builds →
              </Link>
              <a
                href={IDX_NEW_CONSTRUCTION_COEUR_DALENE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416] hover:text-white font-dm-sans text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                57 Live CdA 2025+ Builds ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Photo Banner */}
      <section className="bg-[#FAF7F2] border-y border-[#E8DDD0]">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure className="space-y-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E8DDD0] bg-[#151A1C]">
                <Image
                  src="/images/new-construction-directory/pinewood-unit-2/02-pinewood-opal-fluted-wood-living-espresso-quartz-kitchen.webp"
                  alt="Fluted natural wood-slat accent wall, dark espresso Shaker cabinetry, and contrasting white quartz island inside the $449,995 Opal Plan at D.R. Horton Pinewood in Coeur d’Alene"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-dm-sans text-xs text-[#66605A]">
                <strong>Downtown &amp; Midtown Border ($449,995+):</strong> Photographed Dec 11, 2026 inside D.R. Horton’s 3-bed Opal Plan at Pinewood (MLS #26-10112 &amp; #26-10114, courtesy of Felix Oleynik &amp; Dan Carpenter, BHHS Jacklin Real Estate).
              </figcaption>
            </figure>

            <figure className="space-y-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E8DDD0] bg-[#151A1C]">
                <Image
                  src="/images/new-construction-directory/grand-mill-spokane-river/03-grand-mill-spokane-river-beach-park-water-access.webp"
                  alt="Neighborhood Spokane River sandy beach and park steps from D.R. Horton Grand Mill in Coeur d’Alene with navigable water access straight into Lake Coeur d’Alene"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-dm-sans text-xs text-[#66605A]">
                <strong>Spokane River &amp; Centennial Trail ($639,995–$799,995):</strong> Neighborhood Spokane River beach &amp; park steps from Grand Mill (MLS #26-3695 &amp; #26-3690, courtesy of Lilia Sandberg, DRH Realty Company, Inc.).
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <article className="lg:col-span-2 font-dm-sans text-[17px] text-[#3D3832] leading-relaxed space-y-6">
              <p>
                On December 11, 2026, we walked three completed move-in-ready spec residences across two very different Coeur d’Alene corridors with a Nikon Z 8 — capturing 35 architectural frames and two 1080p 60fps walkthrough videos so you can inspect the actual finish levels, window sightlines, 2-car garage courts, paved bike-trail frontage, and Spokane River shoreline instead of relying on recycled portal computer renderings.
              </p>

              <p>
                Whether you are comparing in-town Coeur d’Alene against our{' '}
                <Link
                  href="/new-construction-directory"
                  className="text-[#8B5416] font-semibold underline underline-offset-4"
                >
                  North Idaho New Construction Homes &amp; 10-Builder Directory
                </Link>{' '}
                or weighing Coeur d’Alene against{' '}
                <Link
                  href="/areas/post-falls-idaho/new-construction"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  Post Falls’ 10 new-build subdivisions
                </Link>{' '}
                and{' '}
                <Link
                  href="/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  Hayden’s $579K Honeysuckle Glade infill
                </Link>
                , here is the complete, street-level breakdown of Coeur d’Alene new construction in 2026.
              </p>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] pt-6 font-semibold">
                1. Why Portals Miss Half of Coeur d’Alene’s New Builds — &amp; All 4 CdA Price Tiers
              </h2>

              <p>
                Here is the first search trap every buyer runs into on public home-search sites: if you click the optional <em>“New Construction”</em> checkbox, it routinely hides active new-build listings because local agents do not consistently check that optional box in the Coeur d’Alene MLS. When you search instead for <strong>homes built in 2025 or newer</strong> across Active and Coming Soon listings, the Coeur d’Alene inventory jumps immediately to{' '}
                <a
                  href={IDX_NEW_CONSTRUCTION_COEUR_DALENE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  57 live Coeur d’Alene new-construction homes
                </a>{' '}
                — including{' '}
                <a
                  href={IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  24 brand-new condominiums and townhome-style residences
                </a>{' '}
                with attached 2-car garages.
              </p>

              <p>
                Unlike Post Falls or Rathdrum — where open prairie farmland allows sprawling 300-lot single-family subdivisions — Coeur d’Alene is geographically hemmed in by{' '}
                <Link
                  href="/areas/coeur-dalene-idaho"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  Lake Coeur d’Alene, Tubbs Hill, forested foothills, and the Spokane River
                </Link>
                . As a result, brand-new construction inside Coeur d’Alene splits cleanly into four price and lifestyle tiers:
              </p>

              <div className="overflow-x-auto my-6 border border-[#E8DDD0] rounded-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1]">
                      <th className="p-3.5 font-semibold">CdA Price Tier</th>
                      <th className="p-3.5 font-semibold">Corridor &amp; Active Builders</th>
                      <th className="p-3.5 font-semibold">Footprint &amp; Standout Reality</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0] bg-[#FAF7F2]">
                    {cdaTiers.map((row) => (
                      <tr key={row.tier}>
                        <td className="p-3.5 font-semibold text-[#1C1A17] align-top whitespace-nowrap">
                          {row.tier}
                        </td>
                        <td className="p-3.5 align-top">
                          <p className="font-semibold text-[#1C1A17]">{row.builders}</p>
                          <p className="text-xs text-[#66605A] mt-1">{row.corridor}</p>
                        </td>
                        <td className="p-3.5 align-top">
                          <p className="font-medium text-[#1C1A17]">{row.specs}</p>
                          <p className="text-xs text-[#5C5650] mt-1">{row.standout}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2
                id="pinewood-midtown-downtown-border"
                className="font-cormorant text-3xl text-[#1C1A17] pt-8 font-semibold scroll-mt-28"
              >
                2. D.R. Horton at Pinewood ($449,995–$529,995): Rare Mid-$400Ks In-Town Coeur d’Alene on the Downtown &amp; Midtown Border
              </h2>

              <p>
                Tucked off Northwest Boulevard and Emma Avenue less than two miles from Sherman Avenue and Lake Coeur d’Alene (and under a mile from Riverstone), <strong>Pinewood by D.R. Horton</strong> sits right where <strong>Downtown Coeur d’Alene</strong> and <strong>Midtown CdA</strong> meet. You can walk or bike effortlessly to both corridors for local coffee roasters, restaurants, wine bars, breweries, neighborhood boutiques, Kootenai Health, and lakefront trails.
              </p>

              <p>
                From a pure numbers standpoint — see our{' '}
                <Link
                  href="/articles/how-much-do-homes-cost-coeur-dalene-idaho"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  2026 Coeur d’Alene Home Price Breakdown
                </Link>{' '}
                — finding brand-new 3- or 4-bedroom construction with an enclosed 2-car garage inside Coeur d’Alene city limits for <strong>$71,000 to $151,000 below the city’s ~$601,000 median</strong> is extraordinarily rare. Instead of paying high in-town rent or buying a 1970s resale facing immediate roof, window, and furnace replacement, buyers ready to stop renting and build equity — along with Spokane/I-90 commuters and long-term investors — lock in new James Hardie fiber-cement siding, high-efficiency gas heat, central A/C, a builder structural warranty, and an HOA that handles winter snow removal, grounds, water, sewer, and trash.
              </p>

              {/* Embedded 2:05 1080p 60fps Sapphire Video Walkthrough */}
              <div className="my-8 bg-[#FAF7F2] border border-[#E8DDD0] rounded-sm p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    On-Site 1080p 60fps Video Tour · Pinewood 4-Bed Sapphire Plan ($529,995 Spec)
                  </span>
                  <Link
                    href={`/videos#${pinewoodSapphireVideo.slug}`}
                    className="text-xs font-semibold text-[#8B5416] hover:underline"
                  >
                    Read Scene-by-Scene Transcript →
                  </Link>
                </div>
                <VideoPlayer
                  embedUrl={pinewoodSapphireVideo.embedUrl}
                  thumbnail={pinewoodSapphireVideo.thumbnail}
                  title={pinewoodSapphireVideo.title}
                />
                <p className="text-xs text-[#66605A] leading-relaxed">
                  Walk the open second-floor white Shaker &amp; quartz island kitchen, sunlit living/dining level, and upstairs slate-blue shiplap primary suite inside 1129 W. Pinewood Loop (MLS #26-10113 · $529,995). <em>Built by D.R. Horton · Active Pinewood MLS listings courtesy of Felix Oleynik &amp; Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.</em>
                </p>
              </div>

              <h3 className="font-cormorant text-2xl text-[#1C1A17] pt-2 font-semibold">
                Comparing Both Photographed Pinewood Floor Plans: Opal ($449,995) vs. Sapphire ($529,995)
              </h3>

              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong className="text-[#1C1A17]">
                    Opal Plan — 1,529 Sq Ft · 3 Bed / 2.5–3 Bath · Attached 2-Car Garage ($449,995 Active Specs):
                  </strong>{' '}
                  Arranges an entry-level bedroom/den beside the enclosed 2-car garage on floor one; a bright lengthwise second floor showcasing a designer vertical fluted natural wood-slat accent wall in the living room, dark espresso soft-close Shaker cabinetry, a contrasting white quartz center island, Whirlpool 5-burner stainless gas range, and sunlit window dining nook; plus two private upstairs suites on floor three.{' '}
                  <Link
                    href="/new-construction-directory#dr-horton-pinewood-opal-plan-cda"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Browse all 11 Opal photos →
                  </Link>
                </li>
                <li>
                  <strong className="text-[#1C1A17]">
                    Sapphire Plan — 1,587 Sq Ft · 4 Bed / 2.5–3 Bath · Attached 2-Car Garage ($529,995 Active Spec):
                  </strong>{' '}
                  Adds a true fourth bedroom — pairing a secluded ground-floor closed-door home office / guest bedroom off the entry foyer with three upstairs bedrooms (anchored by the slate-blue vertical shiplap primary suite with walk-in closet and glass walk-in shower) and an end-to-end white Shaker &amp; white quartz entertaining second floor.{' '}
                  <Link
                    href="/new-construction-directory#dr-horton-pinewood-sapphire-plan-cda"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Browse all 12 Sapphire photos →
                  </Link>
                </li>
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <figure className="space-y-1.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E8DDD0]">
                    <Image
                      src="/images/new-construction-directory/pinewood-unit-1/01-pinewood-sapphire-exterior-board-and-batten-2car-garages.webp"
                      alt="White and charcoal three-story board-and-batten exterior architecture and private two-car garages at D.R. Horton Pinewood in Coeur d’Alene"
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-xs text-[#66605A]">
                    Pinewood James Hardie board-and-batten exterior &amp; private 2-car garage court.
                  </figcaption>
                </figure>
                <figure className="space-y-1.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E8DDD0]">
                    <Image
                      src="/images/new-construction-directory/pinewood-unit-1/08-pinewood-sapphire-slate-blue-shiplap-primary-suite.webp"
                      alt="Third-floor primary bedroom suite with slate-blue vertical shiplap feature wall inside the Pinewood Sapphire Plan"
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-xs text-[#66605A]">
                    Third-floor Sapphire primary suite w/ slate-blue vertical shiplap accent wall.
                  </figcaption>
                </figure>
              </div>

              <h2
                id="grand-mill-spokane-river"
                className="font-cormorant text-3xl text-[#1C1A17] pt-8 font-semibold scroll-mt-28"
              >
                3. D.R. Horton at Grand Mill ($639,995–$799,995): Paved Trail From DOMA Coffee to Downtown CdA + Spokane River Beach Access
              </h2>

              <p>
                If Pinewood is Coeur d’Alene’s walkable in-town value play, <strong>Grand Mill by D.R. Horton</strong> (in the Mill River / River Mill corridor along the Spokane River) is an all-seasons North Idaho waterfront-corridor lifestyle play — without paying $2.5M+ for private shoreline taxes and dock upkeep (compare our{' '}
                <Link
                  href="/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille"
                  className="text-[#8B5416] font-medium hover:underline"
                >
                  3-tier North Idaho lakefront &amp; river access pricing guide
                </Link>
                ).
              </p>

              <p>
                Two first-hand details jump out the moment you stand on the front lawn at Grand Mill:
              </p>

              <ol className="list-decimal pl-6 space-y-3">
                <li>
                  <strong className="text-[#1C1A17]">Direct Paved Bike &amp; Walking Trail Frontage:</strong> The paved multi-use trail runs literally right past the front porches — connecting east through Riverstone’s shops, pond, and restaurants all the way into Downtown Coeur d’Alene, and west toward River Mill. Mark and I have biked this exact paved trail many times starting from <strong>DOMA Coffee Roasting Company</strong> straight into Downtown Coeur d’Alene without ever loading bikes onto a rack.
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Private Neighborhood Spokane River Beach &amp; Direct Water Access Into Lake Coeur d’Alene:</strong> Steps from your front door, the Grand Mill riverfront park opens onto a sandy beach, grassy picnic lawn, and sand volleyball courts on the calm Spokane River — ideal for sunbathing, picnicking, paddleboarding, canoeing, and jet skiing, with direct navigable water access straight upstream into <strong>Lake Coeur d’Alene</strong>, a thousands-of-years-old glacier-carved lake framed by forested mountains in every season.
                </li>
              </ol>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <figure className="space-y-1.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E8DDD0]">
                    <Image
                      src="/images/new-construction-directory/grand-mill-spokane-river/02-grand-mill-paved-centennial-river-mill-bike-trail-frontage.webp"
                      alt="Paved River Mill and Centennial bike and walking trail bordering the front lawns at D.R. Horton Grand Mill in Coeur d’Alene"
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-xs text-[#66605A]">
                    Paved trail right outside Grand Mill — ride from DOMA Coffee straight into Downtown CdA.
                  </figcaption>
                </figure>
                <figure className="space-y-1.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E8DDD0]">
                    <Image
                      src="/images/new-construction-directory/grand-mill-spokane-river/05-grand-mill-three-sided-matte-black-glass-fireplace-living.webp"
                      alt="Ten-foot-ceiling main living and dining floor at Grand Mill anchored by a three-sided matte-black glass fireplace"
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-xs text-[#66605A]">
                    10-ft main living floor w/ 3-sided glass fireplace inside the Onyx Plan ($799,995 · MLS #26-3690).
                  </figcaption>
                </figure>
              </div>

              <p>
                Inside, Grand Mill steps up to D.R. Horton’s luxury <strong>Emerald Series®</strong> specification. In the photographed 2,166 sq ft, 4-bedroom, 3.5-bath <strong>Onyx Plan</strong> (3276 N. Grandmill Ln #101, MLS #26-3690 at $799,995; companion 1,953 sq ft <strong>Ash Plan</strong> at 3232 N. Grandmill Ln #103, MLS #26-3695 at $639,995 — <em>active Grand Mill MLS listings courtesy of Lilia Sandberg, DRH Realty Company, Inc.</em>), the ground floor pairs a rear-entry 2-car garage with a private first-floor en-suite guest bedroom; the 10-ft-ceiling second floor pairs ceiling-height natural-oak cabinetry, stainless double wall ovens, a 5-burner gas cooktop, walk-in pantry, oversized quartz island, 3-sided glass fireplace, dedicated office, and covered navy-shiplap balcony; and the third floor houses the primary spa suite (9-drawer dual oak vanity + frameless glass shower) plus two additional bedrooms.{' '}
                <Link
                  href="/new-construction-directory#dr-horton-grand-mill-spokane-river-cda"
                  className="text-[#8B5416] font-semibold hover:underline"
                >
                  Tour all 12 Grand Mill photos in the directory →
                </Link>
              </p>

              {/* Embedded 2:31 1080p 60fps Grand Mill Interior & Spokane River Beach Video Walkthrough */}
              <div className="my-8 bg-[#FAF7F2] border border-[#E8DDD0] rounded-sm p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    On-Site 1080p 60fps Video Tour · Grand Mill Emerald Series® &amp; Spokane River Beach
                  </span>
                  <Link
                    href={`/videos#${grandMillVideo.slug}`}
                    className="text-xs font-semibold text-[#8B5416] hover:underline"
                  >
                    Read Scene-by-Scene Transcript →
                  </Link>
                </div>
                <VideoPlayer
                  embedUrl={grandMillVideo.embedUrl}
                  thumbnail={grandMillVideo.thumbnail}
                  title={grandMillVideo.title}
                />
                <p className="text-xs text-[#66605A] leading-relaxed">
                  Walk the 10-ft-ceiling warm natural-oak gourmet kitchen, 3-sided glass fireplace, private second-floor office &amp; covered balcony deck inside 3276 N. Grandmill Ln #101 ($799,995 Onyx spec · Ash plan from $639,995), then step directly across the paved trail to the neighborhood Spokane River sandy beach. <em>Built by D.R. Horton · Active Grand Mill MLS listings (#26-3695 &amp; #26-3690) courtesy of Lilia Sandberg, DRH Realty Company, Inc.</em>
                </p>
              </div>

              {/* Side-by-Side Pinewood vs Grand Mill Matrix */}
              <h3 className="font-cormorant text-2xl text-[#1C1A17] pt-4 font-semibold">
                Side-by-Side Comparison: Pinewood vs. Grand Mill (Coeur d’Alene)
              </h3>

              <div className="overflow-x-auto my-6 border border-[#E8DDD0] rounded-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1C1A17] text-[#FAF7F1]">
                      <th className="p-3.5 font-semibold">Audit Category</th>
                      <th className="p-3.5 font-semibold">Pinewood ($449,995–$529,995)</th>
                      <th className="p-3.5 font-semibold">Grand Mill ($639,995–$799,995)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD0] bg-[#FAF7F2]">
                    {pinewoodVsGrandMill.map((row) => (
                      <tr key={row.feature}>
                        <td className="p-3.5 font-semibold text-[#1C1A17] align-top">{row.feature}</td>
                        <td className="p-3.5 text-[#3D3832] align-top">{row.pinewood}</td>
                        <td className="p-3.5 text-[#3D3832] align-top">{row.grandMill}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Inline Zero-Lock-In HandPickedListCard */}
              <div className="my-10">
                <HandPickedListCard
                  variant="new-construction"
                  sourcePath={`/articles/${SLUG}`}
                  defaultArea="Coeur d'Alene"
                  eyebrowOverride="FRIENDLY LOCAL GUIDANCE · COEUR D'ALENE NEW BUILDS"
                  headlineOverride="Curious About Pinewood, Grand Mill, or Other Coeur d’Alene New Builds?"
                  subheadOverride="Asking a question is always free with zero obligation — I’m happy to email current move-in-ready homes, HOA coverage details, and published builder rate incentives before you visit a model home."
                />
              </div>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] pt-4 font-semibold">
                4. Detached Single-Family, RV-Shop Alternatives &amp; Pre-Closing Due Diligence in Coeur d’Alene
              </h2>

              <p>
                What if you want a traditional detached single-family yard, zero-step single-level rancher, or a 14-foot RV/boat shop instead of a 3-story lock-and-leave layout? Here is how savvy Coeur d’Alene buyers match the right builder and corridor:
              </p>

              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong className="text-[#1C1A17]">Detached Single-Family Inside Coeur d’Alene (Architerra &amp; Greenstone):</strong>{' '}
                  <strong>Architerra Homes</strong> builds single-family plans in north Coeur d’Alene at <em>The Trails</em> and offers its top-end <em>Signature Collection</em> exclusively in <em>The Enclave</em> (backed by Architerra’s published 4.99% FHA / 5.49% Conventional 30-year fixed Loan Peak Financial promo on eligible quick-move-ins). Meanwhile, <strong>Greenstone Homes</strong> finishes phases in <em>Coeur d’Alene Place</em> — though note our{' '}
                  <Link
                    href="/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    Greenstone price-spread audit
                  </Link>
                  , where the exact same 1,586 sq ft Springfield Rancher checked ~$40,000 lower 10 minutes west in Post Falls’ Montrose ($497,000 vs. ~$537,000 in CdA Place).
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Need a Zero-Step 55+ or Single-Level Layout?</strong>{' '}
                  Three-story in-town condos maximize walkability and river proximity on compact Coeur d’Alene land, whereas buyers prioritizing stair-free living compare single-level ranch specs in our{' '}
                  <Link
                    href="/55-plus-single-level-directory"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    North Idaho 55+, Zero-Step &amp; Single-Level Directory
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Need a Sprinter, Wakeboat, or 40-Ft RV Shop?</strong>{' '}
                  In-town Coeur d’Alene subdivision CC&amp;Rs strictly prohibit tall detached metal or RV-door outbuildings. Rather than fighting an HOA, step 10 to 15 minutes north to Hayden’s turnkey{' '}
                  <Link
                    href="/rv-garage-directory#11059-armonia-way-wyoming-estates"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    Wyoming Estates heated RV-shop builds
                  </Link>
                  , Dalton Gardens’ 1–2.5 acre shop tracts, or Rathdrum’s{' '}
                  <Link
                    href="/rv-garage-directory#11530-woolridge-way-atlas-trossicks"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    tape-measured 44’2&quot; Atlas @ Trossicks RV Super-Bay ($756,500)
                  </Link>{' '}
                  in our{' '}
                  <Link
                    href="/rv-garage-directory"
                    className="text-[#8B5416] font-semibold hover:underline"
                  >
                    Verified RV Garage &amp; Shop Directory
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[#1C1A17]">Independent Inspection &amp; EPA Zone 1 Radon Test:</strong>{' '}
                  Per the{' '}
                  <a
                    href="https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B5416] font-medium hover:underline"
                  >
                    Idaho Department of Health and Welfare Radon Program
                  </a>
                  , all of Kootenai County sits in EPA Radon Zone 1. Even on brand-new energy-tight Coeur d’Alene construction, always run an independent third-party home inspection and 48-hour closed-house radon test prior to closing while builder warranty punch-lists are 100% enforceable.
                </li>
              </ul>

              <h2 className="font-cormorant text-3xl text-[#1C1A17] mt-12 mb-5 font-semibold">
                Sources, MLS Attributions &amp; Scope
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
              <p className="text-sm mb-10 text-[#5C5650]">
                Published December 13, 2026 from on-site Coeur d’Alene photography and Coeur d’Alene MLS data checked December 11, 2026. Statutory listing courtesy under Idaho Code § 54-2053: D.R. Horton at Pinewood active MLS listings (#26-10112, #26-10113 &amp; #26-10114) built by D.R. Horton, listing courtesy of Felix Oleynik &amp; Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate; D.R. Horton at Grand Mill active MLS listings (#26-3695 &amp; #26-3690) built by D.R. Horton, listing courtesy of Lilia Sandberg, DRH Realty Company, Inc. Prices, HOA dues, CC&amp;Rs, and builder financing promotions change without notice and must be verified in writing on builder contract addenda prior to signing.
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

              <div className="bg-[#1C1A17] rounded-sm p-8 mt-4">
                <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-4">
                  Touring Coeur d’Alene New Construction Soon?
                </p>
                <div className="flex items-start gap-5 mb-6">
                  <Image
                    src="/images/shirin-headshot-studio.webp"
                    alt="Shirin Abplanalp, North Idaho REALTOR and SRES"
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
                  Reach out before your first visit to Pinewood, Grand Mill, or any Coeur d’Alene builder desk so I can pull written HOA budgets, active spec availability, and lender buydown sheets — while keeping your independent buyer representation open at zero extra cost to you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="inline-block text-center bg-[#8B4F2A] hover:bg-[#6E3D1F] text-white font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Ask Shirin Before Visiting
                  </Link>
                  <Link
                    href="/new-construction-directory"
                    className="inline-block text-center border border-[#5C5650] hover:border-[#C4842A] text-[#F5EFE6] font-dm-sans font-semibold text-sm py-3 px-6 transition-colors"
                  >
                    Compare All 10 North Idaho Builders →
                  </Link>
                </div>
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-1 mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="bg-[#1C1A17] rounded-sm p-6">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#C4842A] mb-3">
                    Coeur d’Alene 2026 Snapshot
                  </p>
                  <p className="font-dm-sans text-xs text-[#9A9590] mb-4">
                    On-site shoot &amp; MLS audit: Dec 11, 2026
                  </p>
                  <div className="space-y-3 text-sm font-dm-sans">
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Pinewood (Downtown/Midtown)</p>
                      <p className="text-[#C4842A] font-semibold">$449,995 – $529,995 Specs</p>
                      <p className="text-xs text-[#9A9590]">3–4 bd · 1,529–1,587 sf · 2-car garage</p>
                    </div>
                    <div className="pb-3 border-b border-[#2C2A27]">
                      <p className="text-[#FAF7F1] font-semibold">Grand Mill (Spokane River)</p>
                      <p className="text-[#C4842A] font-semibold">$639,995 – $799,995</p>
                      <p className="text-xs text-[#9A9590]">Paved trail + private river sandy beach</p>
                    </div>
                    <div>
                      <p className="text-[#FAF7F1] font-semibold">Live CdA 2025+ MLS Total</p>
                      <p className="text-[#C4842A] font-semibold">57 Active / Coming Soon</p>
                      <p className="text-xs text-[#9A9590]">Includes 24 new 2-car condos/townhomes</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] rounded-sm p-6 space-y-3">
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-widest text-[#8B5416]">
                    North Idaho New-Build Network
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
                        href="/areas/coeur-dalene-idaho"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Coeur d’Alene Neighborhood &amp; Waterfront Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/areas/post-falls-idaho/new-construction"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Post Falls 10-Subdivision New-Build Hub →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        What Builders Exclude From Base Price (Sod &amp; Fence) →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/rv-garage-directory"
                        className="text-[#5C5650] hover:text-[#8B5416]"
                      >
                        Verified RV Garage &amp; Shop Directory →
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
