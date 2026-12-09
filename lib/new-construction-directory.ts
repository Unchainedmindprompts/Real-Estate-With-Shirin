// Canonical dataset for the North Idaho Verified New Construction & Builder
// Directory (`/new-construction-directory`).
//
// Applies the exact on-site verification playbook that national real estate
// portals lack:
//   - True Out-the-Door Inclusions (rear sod/irrigation, fencing, A/C, appliances)
//   - Physical Garage & Lot Fit (e.g. 22'7" Crew-Cab pickup clearance vs. short 2-car bays)
//   - Published Builder Rate-Buydown & Quick-Move-In Closing Credits
//   - Built-in `listingStatus: 'active' | 'pending' | 'sold'` lifecycle toggle

import {
  IDX_NEW_CONSTRUCTION_COEUR_DALENE,
  IDX_NEW_CONSTRUCTION_HAYDEN,
  IDX_NEW_CONSTRUCTION_POST_FALLS,
  IDX_NEW_CONSTRUCTION_RATHDRUM,
  IDX_NEW_CONSTRUCTION_SANDPOINT,
} from './idx-search.ts'
import type { PlaceKey } from './schema-ids.ts'
import { getVideoBySlug } from './videos.ts'

export type NewBuildFilterKey =
  | 'all'
  | 'under-450k'
  | 'single-level'
  | 'family-4-5-bed'
  | 'crew-cab-3car-shop'

export type NewBuildCity =
  | 'Post Falls'
  | 'Rathdrum'
  | 'Hayden'
  | "Coeur d'Alene"
  | 'Sandpoint'

export type NewBuildListingStatus = 'active' | 'pending' | 'sold'

export type NewBuildBadgeStatus = 'pass' | 'warn' | 'info'

export interface NewBuildStatTile {
  value: string
  sub: string
}

export interface NewBuildAuditBadge {
  status: NewBuildBadgeStatus
  label: string
}

export interface NewBuildPhoto {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface NewBuildVideo {
  slug: string
  embedUrl: string
  watchUrl: string
  thumbnail: string
  title: string
  durationLabel: string
}

export interface NewConstructionDirectoryEntry {
  id: string
  folio: string
  listingStatus: NewBuildListingStatus
  title: string
  subtitle: string
  city: NewBuildCity
  placeKey: PlaceKey
  corridorAnchor: string
  postalCode: string
  streetAddress?: string
  mlsNumber?: string
  builderLabel: string
  priceLabel: string
  priceSub: string
  verificationStamp: string
  yardFenceStat: NewBuildStatTile
  garageTruckStat: NewBuildStatTile
  floorplanLotStat: NewBuildStatTile
  incentiveStat: NewBuildStatTile
  filters: readonly Exclude<NewBuildFilterKey, 'all'>[]
  auditBadges: readonly NewBuildAuditBadge[]
  oneLineTakeaway: string
  expandedDetails: readonly { label: string; text: string }[]
  courtesyAttribution?: string
  photos?: readonly NewBuildPhoto[]
  video?: NewBuildVideo
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
  secondaryGuideHref?: string
  secondaryGuideLabel?: string
}

export interface NorthIdahoBuilderRow {
  id: string
  builder: string
  activeCitiesAndCommunities: string
  verifiedPriceBand: string
  yardFenceAndGarageAudit: string
  publishedIncentiveCheck: string
  guideHref: string
  guideLabel: string
}

export interface NewBuildTownCheatSheet {
  id: string
  city: NewBuildCity
  placeKey: PlaceKey
  verificationStamp: string
  active2025PlusSnapshot: string
  primaryBuildersAndPockets: string
  outTheDoorWatchOut: string
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
}

export const NEW_BUILD_CITIES: readonly NewBuildCity[] = [
  'Post Falls',
  'Rathdrum',
  'Hayden',
  "Coeur d'Alene",
  'Sandpoint',
] as const

export const NEW_BUILD_FILTER_OPTIONS: readonly {
  key: NewBuildFilterKey
  label: string
  sub: string
}[] = [
  {
    key: 'all',
    label: 'All 8 Audited Specs & Enclaves',
    sub: '$375.6K to $1.46M',
  },
  {
    key: 'under-450k',
    label: 'Under $450K Entry & Cottages',
    sub: 'Twins, cottages & entry SFH',
  },
  {
    key: 'single-level',
    label: 'Single-Level Ranch & 55+',
    sub: 'All-ages ranchers & Trutina',
  },
  {
    key: 'family-4-5-bed',
    label: '4–5+ Bed Family & Move-Up',
    sub: '1,800 to 3,870 sq ft layouts',
  },
  {
    key: 'crew-cab-3car-shop',
    label: 'Crew-Cab Truck / 3-Car / Shop',
    sub: '22’7"+ bays & shop-ready lots',
  },
] as const

const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!
const video11059 = getVideoBySlug('11059-armonia-way-hayden-35ft-rv-shop-tour')!

export const NEW_CONSTRUCTION_ENTRIES: readonly NewConstructionDirectoryEntry[] = [
  {
    id: 'atlas-trossicks-11530-woolridge-olympia-a',
    folio: '01',
    listingStatus: 'active',
    title: '11530 N. Woolridge Way · Atlas @ Trossicks',
    subtitle:
      'Tape-Measured Single-Level “Olympia A” Spec w/ Waterfall Quartz Double-Oven Kitchen & Crew-Cab + RV Bays',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    corridorAnchor: 'Rathdrum Prairie · Trossicks Subdivision (City Services)',
    postalCode: '83858',
    streetAddress: '11530 N. Woolridge Way',
    mlsNumber: 'MLS #26-5259',
    builderLabel: 'Atlas Building Group · Move-In-Ready Spec',
    priceLabel: '$756,500',
    priceSub: 'MLS #26-5259 · Communities from $558K+',
    verificationStamp: 'Measured on Site: Dec 7, 2026',
    yardFenceStat: { value: '0.23-Ac Flat', sub: 'Straight concrete apron' },
    garageTruckStat: { value: '22’ 7" + 44’ 2"', sub: 'Fits 19’4" Crew Cab + RV' },
    floorplanLotStat: { value: '2,100 Sq Ft', sub: '3 bd / 2 ba single-level' },
    incentiveStat: { value: 'Turnkey Spec', sub: 'Bosch double ovens incl.' },
    filters: ['single-level', 'crew-cab-3car-shop'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ 22’7" × 20’0" 2-car side parks a 19’4" Silverado Crew Cab (+3’3" depth spare)',
      },
      {
        status: 'pass',
        label: '✓ Bosch double wall ovens, 5-burner gas cooktop, waterfall quartz & LED fireplace included',
      },
      {
        status: 'pass',
        label: '✓ Partition-free 34’11" width + 44’2" pull-through RV Super-Bay (13’11" front door)',
      },
    ],
    oneLineTakeaway:
      'Unlike standard 19.5-ft tract garages that trap full-size pickups outside in winter, this single-level Olympia A spec was tape-measured on site at 22’7" deep on the 2-car side plus 44’2" deep in the pull-through RV Super-Bay — paired with custom wood cabinetry and Bosch double ovens inside.',
    expandedDetails: [
      {
        label: 'Interior Finish Audit (On-Site Dec 7, 2026)',
        text: 'Vaulted great room with floor-to-ceiling charcoal slate linear fireplace and floating LED-backlit hearth, waterfall quartz kitchen island, Bosch stainless double wall ovens, Bosch 5-burner gas cooktop beneath fluted black hood, walk-in prep pantry with secondary sink, and slate walk-in primary shower.',
      },
      {
        label: 'Crew-Cab Pickup & Garage Tape Check',
        text: 'Combined 34’11" (419") interior width with zero dividing partition wall and side-mount LiftMaster/Chamberlain jackshaft openers on both front doors. Confirm ~7’0" (~84" 4-panel visual match) 2-car door height with tape if your truck runs an aftermarket lift.',
      },
      {
        label: 'Broader Atlas @ Trossicks Pricing',
        text: 'Published Atlas @ Trossicks 3- to 5-bedroom plans (1,284–3,085 sq ft) start at $558,000+ depending on floor plan, lot size, and shop/super-bay configuration.',
      },
    ],
    courtesyAttribution:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty (MLS #26-5259).',
    photos: [
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-waterfall-quartz-kitchen-double-ovens.webp',
        alt: 'Chef kitchen inside 11530 N. Woolridge Way in Rathdrum featuring waterfall quartz island, custom wood cabinetry, and Bosch double wall ovens',
        caption: 'Waterfall quartz island, custom wood cabinetry & built-in Bosch double wall ovens',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-charcoal-fireplace-floating-led-hearth.webp',
        alt: 'Vaulted great room inside 11530 N. Woolridge Way with floor-to-ceiling charcoal accent fireplace and LED-backlit floating hearth',
        caption: 'Vaulted great room w/ floor-to-ceiling charcoal fireplace & LED-backlit floating hearth',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
        alt: 'Mountain-modern Olympia A single-level exterior at 11530 N. Woolridge Way in Atlas at Trossicks, Rathdrum, Idaho',
        caption: 'Single-level “Olympia A” exterior (2,100 sq ft · 3 bd / 2 ba · 0.23 ac)',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-34ft11in-combined-2car-and-rv-garage-bays.webp',
        alt: 'Open-span 34 ft 11 in wide interior across the 22 ft 7 in deep 2-car garage and 44 ft 2 in RV Super-Bay with zero partition wall',
        caption: '34’11" open-span garage: 22’7" Crew-Cab 2-car bay + 44’2" pull-through RV Super-Bay',
        width: 2400,
        height: 1600,
      },
    ],
    video: {
      slug: video11530.slug,
      embedUrl: video11530.embedUrl,
      watchUrl: video11530.contentUrl,
      thumbnail: video11530.thumbnail,
      title: video11530.title,
      durationLabel: '54s · 1080p 60fps Interior + Bay Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
    idxLabel: 'View Live MLS Listing ($756.5K)',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho#atlas-trossicks-fit-test',
    guideLabel: 'Read Atlas @ Trossicks Audit',
    secondaryGuideHref: '/rv-garage-directory#11530-woolridge-way-atlas-trossicks',
    secondaryGuideLabel: 'Dual-Bay Vehicle Fit Matrix',
  },
  {
    id: 'crown-reserve-three-builder-enclave',
    folio: '02',
    listingStatus: 'active',
    title: 'Crown Reserve (3-Builder Comparison) · Post Falls',
    subtitle:
      'Hayden Homes ($414,990+), Lennar ($420,950–$492,950) & Monogram Park Enclave ($559,999+ Turnkey Yard)',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'North-Central Post Falls · Off N Spokane St & Poleline Ave',
    postalCode: '83854',
    builderLabel: 'Hayden Homes · Lennar · Monogram Homes',
    priceLabel: '$414,990 – $629,999+',
    priceSub: '3 Builders Building Side by Side',
    verificationStamp: 'Verified Schedules: Nov 23–24, 2026',
    yardFenceStat: { value: 'Varies by Builder', sub: 'Monogram incl. rear + fence' },
    garageTruckStat: { value: '2-Car to 32’ RV', sub: '3-car & Stratford RV opt.' },
    floorplanLotStat: { value: '1,323–3,195 sf', sub: '3–5 beds · 1 & 2 story' },
    incentiveStat: { value: '3.99% / $20K*', sub: 'Hayden Unwrap Savings event' },
    filters: ['under-450k', 'single-level', 'family-4-5-bed', 'crew-cab-3car-shop'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Monogram Park Enclave ($559,999+) includes front/back sod, sprinklers & white vinyl fence',
      },
      {
        status: 'pass',
        label: '✓ Hayden Homes offers 14 quick-move-ins ($414,990+) up to 5+ bedroom 3,195 sq ft family layouts',
      },
      {
        status: 'warn',
        label: '⚠ Separate Visit #1 registration required at each builder’s sales desk before touring',
      },
    ],
    oneLineTakeaway:
      'Post Falls’ highest-leverage comparison stop because three builders share one master plan with totally different standard inclusions — a $425K base price without rear sod or fencing narrows fast against a turnkey fenced enclave spec.',
    expandedDetails: [
      {
        label: 'Hayden Homes ($414,990+ · 1,323–3,195 sq ft)',
        text: 'Deepest bedroom range in Crown Reserve (3- to 5+ bedroom plans, 14 quick-move-in homes checked Nov 23, 2026). Advertised Unwrap Your Savings event offers a 3.99% 1-yr temporary FHA buydown (5.99% permanent) or up to $20,000 on select homes.',
      },
      {
        label: 'Lennar Cottage Series ($420,950–$492,950 · 1,526–2,196 sq ft)',
        text: 'Five two-story single-family cottage floor plans (3–4 beds, 2.5 baths, including the $439,950 Willow plan) aimed at entry single-family buyers comparing against townhomes.',
      },
      {
        label: 'Monogram Homes Park Enclave ($559,999–$629,999+ · 19 Homesites)',
        text: 'Centered around a private neighborhood park; single-level plans like the Stratford (1,512 sq ft, optional 32-ft RV bay) and Lexington (1,761 sq ft, ~$629,999) include full front/rear landscaping, irrigation, and white vinyl fencing standard.',
      },
    ],
    photos: [
      {
        src: '/images/community-atlas/post-falls-idaho.webp',
        alt: 'Post Falls Prairie new construction corridor with model-home flags, autumn maples, and mountain backdrop',
        caption: 'Post Falls Prairie Avenue & Poleline corridor serving Crown Reserve, Montrose & North Place',
        width: 1024,
        height: 576,
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse 37 Live Post Falls 2025+ Builds',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Compare All 3 Crown Reserve Builders',
    secondaryGuideHref: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
    secondaryGuideLabel: 'Base-Price vs. Sod/Fence Audit',
  },
  {
    id: 'greenstone-post-falls-trio-montrose-north-place-trutina',
    folio: '03',
    listingStatus: 'active',
    title: 'Greenstone Homes Trio: North Place, Trutina 55+ & Montrose · Post Falls',
    subtitle:
      'Compare Identical Floor Plans Across All-Ages Cottages ($404K+), 55+ Resort Living ($415K+) & Mature Park Lots ($497K+)',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'South of Prairie Ave & Central Satsop / Poleline Park Corridor',
    postalCode: '83854',
    builderLabel: 'Greenstone Homes (+ Viking in Montrose & North Place East)',
    priceLabel: '$404,000 – $558,000',
    priceSub: '22 Published Plans Across 3 Enclaves',
    verificationStamp: 'Verified Schedules: Nov 23, 2026',
    yardFenceStat: { value: 'Cottage HOA Lawn', sub: 'Verify rear yard on Clearwater' },
    garageTruckStat: { value: '1–2 Car Alley/Front', sub: 'Measure alley apron swing' },
    floorplanLotStat: { value: '998–2,338 sf', sub: '2–4 beds · 1 & 2 story' },
    incentiveStat: { value: '$5K–$10K + CMG', sub: 'Presale / QMI Cottage Promo' },
    filters: ['under-450k', 'single-level', 'family-4-5-bed'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ $10K–$11K lower base price on identical plans in all-ages North Place vs. Trutina 55+',
      },
      {
        status: 'pass',
        label: '✓ Montrose pairs brand-new Clearwater 3–4 bed plans ($497K–$558K) with 60 acres of mature parks',
      },
      {
        status: 'info',
        label: '• Same 1,586 sq ft Springfield Rancher spans $497K (Montrose), $517K (North Place) & $527K (Trutina)',
      },
    ],
    oneLineTakeaway:
      'Before signing on a Greenstone floor plan, compare all three Post Falls neighborhoods side by side: the exact same 1,586 sq ft Springfield single-level blueprint shifts by $30,000 depending on whether you want 60 acres of mature Montrose parks, all-ages North Place flexibility, or Trutina’s 55+ Future Lodge.',
    expandedDetails: [
      {
        label: 'North Place All-Ages ($404,000–$517,000)',
        text: 'Seven rear-alley single-level Cottage plans ($404K Hamilton 998 sq ft up to $459K Monterey 1,664 sq ft, plus two-story cottages to $504K) with HOA lawn & partial snow care, plus the front-entry Springfield Rancher ($517K).',
      },
      {
        label: 'Trutina at North Place 55+ ($415,000–$527,000)',
        text: 'Age-qualified HOPA 55+ enclave right next door offering 8 single-level Cottage and Springfield Rancher layouts, zero-step entry options, and planned Future Lodge amenities. Published $5,000 presale / $10,000 quick-move-in Cottage Promo.',
      },
      {
        label: 'Montrose Clearwater & Viking Towne Series ($450,641–$558,000)',
        text: 'Established central Post Falls park-and-trail master plan: Greenstone’s 7 front-entry Clearwater 3- and 4-bedroom plans ($497K–$558K, 1,586–2,338 sq ft) sit alongside Viking Construction’s $450,641 Cambridge 1,416 sq ft rancher spec.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Search Live Post Falls 2025+ MLS Builds',
    guideHref: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
    guideLabel: 'Greenstone 3-Community Floor-Plan Guide',
    secondaryGuideHref: '/55-plus-single-level-directory',
    secondaryGuideLabel: '55+ & Zero-Step Directory',
  },
  {
    id: 'honeysuckle-glade-timbered-ridge-hayden',
    folio: '04',
    listingStatus: 'active',
    title: 'Honeysuckle Glade (Timbered Ridge Homes) · Hayden',
    subtitle:
      'Turnkey Northwest Craftsman Infill Near Honeysuckle Beach: Active $579,000 Specs + Phase 2 Block C Lots',
    city: 'Hayden',
    placeKey: 'hayden',
    corridorAnchor: 'East Hayden · Near W Honeysuckle Ave & N Reed Rd (~4 Min to Hayden Lake Launch)',
    postalCode: '83835',
    streetAddress: '8517 Avalanche Ln & 8429 Snowflake Ln',
    mlsNumber: 'MLS #26-5886 & #26-9250',
    builderLabel: 'Timbered Ridge Homes · Active Specs & Phase 2',
    priceLabel: '$579,000',
    priceSub: 'Active Fernwood & Fernwood II Specs',
    verificationStamp: 'Verified MLS & GIS: Dec 2, 2026',
    yardFenceStat: { value: 'Turnkey Yard', sub: 'Verify lot-specific fence line' },
    garageTruckStat: { value: '2-Car Attached', sub: '0.10-ac lot (no RV pad)' },
    floorplanLotStat: { value: '3–4 Bed Craftsman', sub: '~0.10-ac low-upkeep parcel' },
    incentiveStat: { value: '$10,000 Promo*', sub: 'Published Phase 1 incentive' },
    filters: ['family-4-5-bed'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Two active $579,000 specs (8517 Avalanche Ln & 8429 Snowflake Ln) + $10,000 Phase 1 incentive check',
      },
      {
        status: 'pass',
        label: '✓ Deeded single-family fee-simple lots (distinct from adjacent 2008 $310/mo condo association)',
      },
      {
        status: 'warn',
        label: '⚠ Compact ~0.10-acre footprint leaves minimal rear yard and zero side-yard boat/RV parking',
      },
    ],
    oneLineTakeaway:
      'Delivers brand-new Hayden single-family construction under $580K minutes from Honeysuckle Beach and Avondale Golf — just be sure you understand the compact 0.10-acre patio-lot geometry and don’t confuse the new single-family HOA with the 2008 $310/mo condo units across the street.',
    expandedDetails: [
      {
        label: 'Active Spec Comparison (MLS #26-5886 vs. #26-9250)',
        text: 'Checked Dec 2, 2026: 8517 Avalanche Ln (Fernwood II, Lot 1 Block C, $579,000) and 8429 Snowflake Ln (Fernwood, Lot 4 Block D, $579,000) sit ready for side-by-side comparison against 8 open Block C Phase 2 homesites.',
      },
      {
        label: 'HOA & Parcel Boundary Clarification',
        text: 'Portal auto-estimates often conflate Honeysuckle Glade’s 2008 condominium buildings (e.g., 8758 Avalanche Ln at $310/mo condo dues) with Timbered Ridge’s brand-new fee-simple single-family phases. Always verify the exact Phase 1/2 single-family CC&R fee schedule under Idaho Code Title 55, Ch. 32.',
      },
    ],
    courtesyAttribution:
      'Built by Timbered Ridge Homes · 8517 Avalanche Ln (MLS #26-5886) courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc.; 8429 Snowflake Ln (MLS #26-9250) courtesy of Chad Salsbury, Windermere/Hayden, LLC.',
    photos: [
      {
        src: '/images/field-guide/honeysuckle-glade-hayden-guide.webp',
        alt: 'Architectural editorial illustration of Northwest Craftsman new-construction homes in Hayden’s Honeysuckle corridor beneath tall pines',
        caption: 'Honeysuckle Glade Northwest Craftsman infill pocket near Honeysuckle Ave & Hayden Lake',
        width: 1600,
        height: 900,
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_HAYDEN,
    idxLabel: 'Browse 23 Live Hayden 2025+ New Builds',
    guideHref: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide',
    guideLabel: 'Read Honeysuckle Glade Buyer Guide',
    secondaryGuideHref: '/areas/hayden-idaho',
    secondaryGuideLabel: 'Hayden Area & Market Hub',
  },
  {
    id: 'sub-425k-post-falls-wildflower-and-millworx',
    folio: '05',
    listingStatus: 'active',
    title: 'Sub-$425K Entry Builds: Wildflower Twins & Millworx · Post Falls',
    subtitle:
      'Lowest-Priced Active New Build on Post Falls MLS ($375,556 Twin Home) vs. Walkable Millworx Townhomes ($405K–$420K+)',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'Wildflower Meadows (1485 N Wilhelm Way) & Central Millworx Live-Work District',
    postalCode: '83854',
    builderLabel: 'Viking Construction & Millworx (+ Architerra The Post Coming Soon)',
    priceLabel: '$375,556 – $420,000',
    priceSub: 'Deeded Fee-Simple Entry New Construction',
    verificationStamp: 'Verified MLS & Builder: Nov 23, 2026',
    yardFenceStat: { value: 'Low-Upkeep Yard', sub: 'Confirm front/rear turf scope' },
    garageTruckStat: { value: '1–2 Car Garage', sub: 'Millworx Vista has ADU opt.' },
    floorplanLotStat: { value: '1,161–1,364+ sf', sub: '2–3 beds · twin & townhome' },
    incentiveStat: { value: '$5,000 Credit*', sub: '1227 E Millworx Loop promo' },
    filters: ['under-450k', 'single-level'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ $375,556–$376,220 Viking Riverview Twin Homes offer true 1,161 sq ft single-level ownership',
      },
      {
        status: 'pass',
        label: '✓ Millworx ($405K start · $420K Garden Middle active) anchors a walkable 50+ acre central district',
      },
      {
        status: 'info',
        label: '• Architerra’s upcoming “The Post” (83 townhomes) will add another high-$300Ks Post Falls option',
      },
    ],
    oneLineTakeaway:
      'You do not need $525,000+ to get a brand-new builder warranty in Kootenai County — comparing zero-lot-line single-level twin homes ($375.6K) against central live-work townhomes ($420K) lets first-time buyers and downsizers trade a shared party wall for $120K+ in savings.',
    expandedDetails: [
      {
        label: 'Wildflower Meadows by Viking ($375,556–$376,220)',
        text: '2-bedroom, 2-bath, 1,161 sq ft single-level Riverview Twin Homes (including 1485 N Wilhelm Way at $375,556 checked Nov 23, 2026) — deeded zero-lot-line ownership rather than a stacked condo.',
      },
      {
        label: 'Millworx Central Post Falls ($405,000 Start · $420,000–$799,000 Active)',
        text: 'Redevelopment of the former 50+ acre Idaho Veneer mill site: Garden Middle residences at $420,000 ($5,000 Limited Builder Incentive on 1227 E Millworx Loop) up to larger Vista End residences offering a detached 2-car garage plus studio/ADU flexibility.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'View Sub-$450K Post Falls New Builds',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Read Sub-$425K Comparison Guide',
    secondaryGuideHref: '/areas/post-falls-idaho/new-construction',
    secondaryGuideLabel: 'All 10 Post Falls Communities',
  },
  {
    id: 'architerra-foxtail-parkllyn-and-cda-trails',
    folio: '06',
    listingStatus: 'active',
    title: 'Architerra Homes: Foxtail, The Parkllyn & CdA Enclaves · Post Falls & CdA',
    subtitle:
      'High-Volume Move-In-Ready Specs ($468.9K–$1.0M+) Across East Post Falls, Hwy 41 & North Coeur d’Alene',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'Foxtail (Treaty Rock / I-90), The Parkllyn (Hwy 41) & CdA The Trails / The Enclave',
    postalCode: '83854',
    builderLabel: 'Architerra Homes · Debut, Iconic & Signature Collections',
    priceLabel: '$468,900 – $1,002,880',
    priceSub: 'Active Move-In-Ready & To-Be-Built Specs',
    verificationStamp: 'Verified Builder Inventory: Nov 23, 2026',
    yardFenceStat: { value: 'Verify Per Spec', sub: 'Check rear sod & fence addendum' },
    garageTruckStat: { value: '2- to 3-Car Bays', sub: 'Estate lots in The Parkllyn' },
    floorplanLotStat: { value: '1,300–3,870 sf', sub: '3 to 7 bedrooms · 1 & 2 story' },
    incentiveStat: { value: '4.99% / 5.49%*', sub: 'Loan Peak Financial event' },
    filters: ['single-level', 'family-4-5-bed', 'crew-cab-3car-shop'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Widest bedroom ceiling in Post Falls: 3-bed ranches up to 7-bedroom 3,870 sq ft Parkllyn specs',
      },
      {
        status: 'pass',
        label: '✓ Published 4.99% FHA / 5.49% Conv 30-yr fixed financing promo on eligible move-in-ready homes',
      },
      {
        status: 'info',
        label: '• Also builds The Trails & Signature-exclusive The Enclave directly inside Coeur d’Alene',
      },
    ],
    oneLineTakeaway:
      'When relocating households need a completed 4- to 6-bedroom home with immediate occupancy and aggressive builder-lender rate buydowns, Architerra’s standing spec inventory in Foxtail, The Parkllyn, and Coeur d’Alene’s The Trails is usually the deepest pool to benchmark against resale.',
    expandedDetails: [
      {
        label: 'Foxtail ($468,900–$611,600 Available Specs)',
        text: 'East Post Falls off N Darwin Fox St near Treaty Rock Elementary with quick I-90 access toward Coeur d’Alene and Spokane; connected pocket parks, playgrounds, and 1,336–3,000+ sq ft ranch and 2-story plans.',
      },
      {
        label: 'The Parkllyn ($470,500–$1,002,880 Available Specs)',
        text: 'North Highway 41 corridor off N Cassiopeia St featuring mountain views across open green space and floor plans stretching up to 3,870 sq ft (up to 7 bedrooms) with 3-car and estate-lot options.',
      },
      {
        label: 'Coeur d’Alene Sister Communities (The Trails & The Enclave)',
        text: 'Buyers who prefer a Coeur d’Alene mailing address and District #271 school zones can compare the same builder’s Debut, Iconic, and Signature collections in The Trails and The Enclave.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse Live Post Falls 2025+ Specs',
    guideHref: '/areas/post-falls-idaho/new-construction#foxtail',
    guideLabel: 'Post Falls Community Breakdown',
    secondaryGuideHref: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
    secondaryGuideLabel: 'Finished-Cost & Upgrade Checklist',
  },
  {
    id: 'thayer-farms-north-monogram-rathdrum',
    folio: '07',
    listingStatus: 'active',
    title: 'Thayer Farms North (Monogram Homes) · Rathdrum',
    subtitle:
      'Shop-Approved Rathdrum Prairie Single-Family Lots w/ Optional Turnkey 24’ × 32’ × 12’ Shop & 90A Subpanel',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    corridorAnchor: 'Rathdrum Prairie · City Services & Lakeland School District #272',
    postalCode: '83858',
    builderLabel: 'Monogram Homes · Actively Selling',
    priceLabel: '$539,999+',
    priceSub: 'Shop-Approved New-Build Community',
    verificationStamp: 'Verified Builder Specs: Late 2026',
    yardFenceStat: { value: 'Monogram Spec', sub: 'Verify lot landscaping pkg' },
    garageTruckStat: { value: '24’×32’×12’ Opt.', sub: 'Detached shop + 90A panel' },
    floorplanLotStat: { value: '1,280+ Sq Ft', sub: '3–4 beds · single & 2-story' },
    incentiveStat: { value: 'Financed Shop', sub: 'Roll shop into 1st mortgage' },
    filters: ['single-level', 'family-4-5-bed', 'crew-cab-3car-shop'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Roll an optional 24’ × 32’ × 12’ detached shop w/ 90-amp subpanel directly into your build',
      },
      {
        status: 'pass',
        label: '✓ City water/sewer convenience without typical master-planned HOA bans on detached outbuildings',
      },
      {
        status: 'warn',
        label: '⚠ 32-ft nominal slab typically yields ~29.5–30.5 ft clear interior depth — measure your boat/trailer tongue',
      },
    ],
    oneLineTakeaway:
      'Solves the #1 Rathdrum relocation headache: instead of paying $65K–$95K cash out of pocket after closing (and fighting CC&Rs) to permit a backyard shop, Thayer Farms North lets you build and finance a matching shop alongside a brand-new single-family home.',
    expandedDetails: [
      {
        label: 'Why Financing the Shop at Build Time Wins',
        text: 'Adding a permitted detached shop post-closing requires separate excavation, electrical trenching, concrete mobilization, and cash or HELOC funds. Financing Monogram’s 24×32×12 shop package inside the primary purchase mortgage preserves post-move liquidity.',
      },
      {
        label: 'Rathdrum vs. Post Falls Tax & School Context',
        text: 'Served by Lakeland Joint School District #272 with flat prairie driving access to Highway 41 and Highway 53 toward Post Falls and Spokane Valley.',
      },
    ],
    photos: [
      {
        src: '/images/community-atlas/rathdrum-idaho.webp',
        alt: 'Rathdrum Prairie residential corridor framed by Rathdrum Mountain and evergreens in Kootenai County, Idaho',
        caption: 'Rathdrum Prairie new-construction corridor at the base of Rathdrum Mountain',
        width: 1400,
        height: 1050,
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_RATHDRUM,
    idxLabel: 'Browse Live Rathdrum 2025+ New Builds',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Rathdrum & Post Falls Shop-Home Guide',
    secondaryGuideHref: '/articles/post-falls-vs-rathdrum-which-is-right-for-you',
    secondaryGuideLabel: 'Post Falls vs. Rathdrum Comparison',
  },
  {
    id: 'wyoming-estates-west-cliff-luxury-hayden',
    folio: '08',
    listingStatus: 'active',
    title: 'Wyoming Estates (11059 & 11033 N. Armonia Way) · Hayden',
    subtitle:
      'Turnkey Luxury Custom-Spec New Builds (3,397–3,549 Sq Ft) by West Cliff Homes w/ Gated Climate-Controlled Detached Shops',
    city: 'Hayden',
    placeKey: 'hayden',
    corridorAnchor: 'North Hayden · 0.27-Acre Flat City-Sewer Lots w/ Paved Double-Gated Side Drives',
    postalCode: '83835',
    streetAddress: '11059 & 11033 N. Armonia Way',
    mlsNumber: 'MLS #26-9005 & #26-11002',
    builderLabel: 'West Cliff Homes · 2 Completed Turnkey Specs',
    priceLabel: '$1,440,000 – $1,460,000',
    priceSub: 'MLS #26-11002 ($1.44M) & #26-9005 ($1.46M)',
    verificationStamp: 'Tape-Measured on Site: Dec 1, 2026',
    yardFenceStat: { value: 'Full Yard + Gates', sub: 'Landscaped + cedar RV gates' },
    garageTruckStat: { value: '3-Car + Heated Shop', sub: '35’0" & 26’5" measured shops' },
    floorplanLotStat: { value: '3,397–3,549 sf', sub: '3–4 bd + office · 0.27 ac' },
    incentiveStat: { value: 'Move-In Ready', sub: 'Zero 14-month custom wait' },
    filters: ['family-4-5-bed', 'crew-cab-3car-shop'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Complete turnkey landscaping, perimeter fencing, cedar double gates & paved side aprons included',
      },
      {
        status: 'pass',
        label: '✓ Attached 3-car house garage PLUS detached mini-split heated/cooled 50A shop on city water/sewer',
      },
      {
        status: 'info',
        label: '• On-site tape check proved 11059 has 35’0" clear shop depth vs. 26’5" inside 11033 ($20K price gap)',
      },
    ],
    oneLineTakeaway:
      'For executive buyers comparing a 12-to-16-month custom build in Hayden against immediate occupancy, these two completed West Cliff specs include full landscaping, cedar fencing, 3-car house garages, and climate-controlled detached shops — and our tape measure revealed why 11059’s extra 8’7" of clear shop depth is a bargain at $20K more.',
    expandedDetails: [
      {
        label: '11059 N. Armonia Way ($1,460,000 · MLS #26-9005)',
        text: '3,549 sq ft, 4 bedrooms, 3 baths on 0.27 acres plus a matching detached shop tape-measured at 35’0" clear depth × 21’0" width × 14’3" ceiling (12’0" high-lift door, Samsung WindFree mini-split heat/AC, 50A NEMA 14-50R outlet).',
      },
      {
        label: '11033 N. Armonia Way ($1,440,000 · MLS #26-11002)',
        text: '3,397 sq ft, 3 bedrooms + dedicated office, 3.5 baths on 0.27 acres with vaulted quartz kitchen and detached heated/cooled shop tape-measured at 26’5" clear depth behind double cedar RV gates.',
      },
    ],
    courtesyAttribution:
      'Built by West Cliff Homes · Listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-9005 & MLS #26-11002).',
    photos: [
      {
        src: '/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp',
        alt: '11059 N. Armonia Way white and cedar luxury new-construction home in Hayden with 3-car garage and gated side-yard drive to detached shop',
        caption: '11059 N. Armonia Way ($1.46M · 3,549 sq ft): 3-car garage, full landscaping & gated 35’0" heated shop',
        width: 2880,
        height: 1860,
      },
      {
        src: '/images/hayden-rv-fit-test/11033-armonia-way-hayden-gated-rv-access.webp',
        alt: 'Paved side-yard drive and double cedar gates leading to the matching detached shop at 11033 N. Armonia Way in Hayden',
        caption: '11033 N. Armonia Way ($1.44M · 3,397 sq ft): double cedar gates & paved side-yard pad included',
        width: 2880,
        height: 1820,
      },
    ],
    video: {
      slug: video11059.slug,
      embedUrl: video11059.embedUrl,
      watchUrl: video11059.contentUrl,
      thumbnail: video11059.thumbnail,
      title: video11059.title,
      durationLabel: '34s · 1080p 60fps Architectural & Shop Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
    idxLabel: 'View 11059 Live MLS Listing ($1.46M)',
    guideHref:
      '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Compare 11059 vs. 11033 Audit',
    secondaryGuideHref: '/rv-garage-directory#11059-armonia-way-wyoming-estates',
    secondaryGuideLabel: 'Open Tape-Measured Shop Specs',
  },
] as const

export const NORTH_IDAHO_BUILDER_MATRIX: readonly NorthIdahoBuilderRow[] = [
  {
    id: 'builder-greenstone',
    builder: 'Greenstone Homes',
    activeCitiesAndCommunities: 'Post Falls (North Place, Trutina 55+, Montrose)',
    verifiedPriceBand: '$404,000 – $558,000',
    yardFenceAndGarageAudit:
      'Cottages include HOA lawn & partial snow care (1–2 car rear-alley); Montrose Clearwater offers front-entry 2-car plans on park-corridor lots.',
    publishedIncentiveCheck: '$5K presale / $10K QMI Cottage Promo + CMG Home Loans options (Nov 23, 2026)',
    guideHref: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
    guideLabel: 'Greenstone 3-Community Guide',
  },
  {
    id: 'builder-hayden-homes',
    builder: 'Hayden Homes (+ Simplicity)',
    activeCitiesAndCommunities:
      'Post Falls (Crown Reserve active; North Place & Rosewater Place soon) + Simplicity On-Your-Land (Kootenai & Bonner)',
    verifiedPriceBand: 'From $414,990 (1,323–3,195 sq ft)',
    yardFenceAndGarageAudit:
      '14 quick-move-ins in Crown Reserve (3 to 5+ beds); verify rear sod/irrigation & perimeter fence per individual spec contract.',
    publishedIncentiveCheck: 'Unwrap Your Savings: 3.99%/5.99% FHA buydown or up to $20,000 on select homes',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Crown Reserve Comparison',
  },
  {
    id: 'builder-lennar',
    builder: 'Lennar',
    activeCitiesAndCommunities: 'Post Falls (Crown Reserve Cottage Collection)',
    verifiedPriceBand: '$420,950 – $492,950',
    yardFenceAndGarageAudit:
      'Five 2-story cottage single-family plans (1,526–2,196 sq ft, 3–4 bd / 2.5 ba); confirm standard appliance & rear yard package.',
    publishedIncentiveCheck: 'Ask for current Lennar Mortgage QMI rate-buydown & closing credits',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Compare Lennar vs. Hayden',
  },
  {
    id: 'builder-monogram',
    builder: 'Monogram Homes',
    activeCitiesAndCommunities: 'Post Falls (Crown Reserve Park Enclave) · Rathdrum (Thayer Farms North)',
    verifiedPriceBand: '$539,999+ (Rathdrum) · $559,999–$629,999+ (Post Falls)',
    yardFenceAndGarageAudit:
      'Crown Reserve enclave includes front/rear sod, sprinklers & white vinyl fencing + optional 32-ft RV bay; Thayer Farms North offers 24×32×12 shops.',
    publishedIncentiveCheck: 'Turnkey yard/fence value built into Crown Reserve spec; shop financed in Rathdrum',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Monogram RV & Shop Guide',
  },
  {
    id: 'builder-viking',
    builder: 'Viking Construction',
    activeCitiesAndCommunities:
      'Post Falls (Wildflower Meadows, Montrose, North Place East) · Hayden-based regional builder',
    verifiedPriceBand: '$375,556 twins · $450,641–$568,617 SFH · $818,409 duplex',
    yardFenceAndGarageAudit:
      'Lowest-priced single-level twin homes in Post Falls ($375.6K) plus finished 1,416–2,681 sq ft Towne Series single-family specs.',
    publishedIncentiveCheck: 'Confirm per-lot completed-spec credits prior to Visit #1 registration',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Sub-$425K Viking Twin Audit',
  },
  {
    id: 'builder-architerra',
    builder: 'Architerra Homes',
    activeCitiesAndCommunities:
      'Post Falls (Foxtail, The Parkllyn; The Post soon) · Coeur d’Alene (The Trails, The Enclave)',
    verifiedPriceBand: '$468,900 – $1,002,880 (The Post townhomes high-$300Ks soon)',
    yardFenceAndGarageAudit:
      'Debut, Iconic & Signature lines up to 7 beds / 3,870 sq ft; check per-home rear landscaping, fencing & 3-car bay depth.',
    publishedIncentiveCheck: '4.99% FHA / 5.49% Conv 30-yr fixed via Loan Peak Financial on eligible QMIs',
    guideHref: '/areas/post-falls-idaho/new-construction#foxtail',
    guideLabel: 'Foxtail & Parkllyn Breakdown',
  },
  {
    id: 'builder-atlas',
    builder: 'Atlas Building Group',
    activeCitiesAndCommunities: 'Rathdrum (Atlas @ Trossicks) + Coeur d’Alene Custom Design-Build',
    verifiedPriceBand: 'From $558,000+ · Tape-measured Olympia A spec at $756,500',
    yardFenceAndGarageAudit:
      '11530 N. Woolridge Way verified on site: 22’7" Crew-Cab 2-car bay + 44’2" pull-through RV Super-Bay + Bosch double ovens.',
    publishedIncentiveCheck: 'Completed spec availability vs. semi-custom lot build schedule',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho#atlas-trossicks-fit-test',
    guideLabel: '11530 Woolridge Tape Audit',
  },
  {
    id: 'builder-timbered-ridge',
    builder: 'Timbered Ridge Homes',
    activeCitiesAndCommunities: 'Hayden (Honeysuckle Glade Phase 1 Specs & Phase 2 Block C Lots)',
    verifiedPriceBand: '$579,000 active specs',
    yardFenceAndGarageAudit:
      'Low-upkeep ~0.10-ac fee-simple Craftsman infill near Hayden Lake (2-car attached garage; separate from 2008 condo HOA).',
    publishedIncentiveCheck: 'Published $10,000 Phase 1 builder incentive check (verified Dec 2, 2026)',
    guideHref: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide',
    guideLabel: 'Honeysuckle Glade Guide',
  },
  {
    id: 'builder-west-cliff-monarch',
    builder: 'West Cliff Homes & Regional Custom Builders',
    activeCitiesAndCommunities:
      'Hayden (Wyoming Estates turnkey luxury) · CdA & Post Falls (Millworx, Millsap Landing, Monarch Custom Homes)',
    verifiedPriceBand: '$420K (Millworx) · $659K (Millsap) · $1.44M–$2.5M+ custom',
    yardFenceAndGarageAudit:
      'Wyoming Estates ($1.44M–$1.46M) delivers full yard, cedar gates, 3-car garage + tape-measured 26’5" to 35’0" heated shops.',
    publishedIncentiveCheck: 'Millworx $5,000 incentive on 1227 E Millworx Loop; custom build allowances vary',
    guideHref: '/articles/new-construction-north-idaho-builders-costs-process',
    guideLabel: 'Custom & Regional Build Process',
  },
] as const

export const NEW_BUILD_TOWN_CHEAT_SHEETS: readonly NewBuildTownCheatSheet[] = [
  {
    id: 'post-falls-new-build-corridor',
    city: 'Post Falls',
    placeKey: 'postFalls',
    verificationStamp: '37 Active/Soon 2025+ Listings',
    active2025PlusSnapshot: '$375,556 twin homes to $1.0M+ Parkllyn specs & $2.589M riverfront',
    primaryBuildersAndPockets:
      '10 active pockets: Crown Reserve (Hayden, Lennar, Monogram), North Place & Trutina 55+ (Greenstone, Viking), Montrose, Foxtail & The Parkllyn (Architerra), Millworx, Wildflower Meadows & Millsap Landing',
    outTheDoorWatchOut:
      'Rear sod, irrigation, fencing & blinds can add $20K–$45K to base prices; register your buyer’s agent prior to Visit #1 at each builder desk',
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: '37 Live Post Falls 2025+ Builds',
    guideHref: '/areas/post-falls-idaho/new-construction',
    guideLabel: 'Post Falls 10-Community Hub',
  },
  {
    id: 'rathdrum-new-build-corridor',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    verificationStamp: 'Shop & Super-Bay Capital',
    active2025PlusSnapshot: 'Published communities from $539,999+ (Thayer Farms North) & $558,000+ (Atlas @ Trossicks)',
    primaryBuildersAndPockets:
      'Monogram Homes at Thayer Farms North (24×32×12 shop option), Atlas Building Group at Trossicks (tape-measured 44’2" RV Super-Bay at $756.5K), Radiant Lake & prairie acreage custom builds',
    outTheDoorWatchOut:
      'Confirm city sewer vs. 10-acre Rathdrum Prairie Aquifer septic rules and Lakeland #272 school parcel boundaries',
    idxHref: IDX_NEW_CONSTRUCTION_RATHDRUM,
    idxLabel: 'Browse Rathdrum 2025+ New Builds',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Rathdrum Shop & Super-Bay Guide',
  },
  {
    id: 'hayden-new-build-corridor',
    city: 'Hayden',
    placeKey: 'hayden',
    verificationStamp: '23 Active/Soon 2025+ Listings',
    active2025PlusSnapshot: 'Starting at $549,000 · Honeysuckle Glade $579K specs to $1.46M Wyoming Estates',
    primaryBuildersAndPockets:
      'Timbered Ridge Homes at Honeysuckle Glade ($579K + $10K Phase 1 promo), West Cliff Homes at Wyoming Estates ($1.44M–$1.46M w/ heated RV shops), and north/west US-95 custom infill',
    outTheDoorWatchOut:
      'Separate compact 0.10-ac patio-lot infill (zero RV parking) from 0.27-ac+ shop-capable lots; verify CdA #271 vs. Lakeland #272 school line',
    idxHref: IDX_NEW_CONSTRUCTION_HAYDEN,
    idxLabel: '23 Live Hayden 2025+ New Builds',
    guideHref: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide',
    guideLabel: 'Honeysuckle Glade Hayden Guide',
  },
  {
    id: 'coeur-dalene-new-build-corridor',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    verificationStamp: 'Master-Planned & Custom Infill',
    active2025PlusSnapshot: 'Architerra single-family enclaves to Midtown/Riverstone luxury infill & waterfront',
    primaryBuildersAndPockets:
      'Architerra Homes at The Trails (Debut & Iconic collections) and The Enclave (exclusive Signature collection), Monarch Custom Homes, plus Bellerive / Riverstone / Sanders Beach custom builds',
    outTheDoorWatchOut:
      'Limited raw land pushes CdA new-build lot premiums higher than Post Falls (10 minutes west on I-90) and tightens HOA outbuilding bans',
    idxHref: IDX_NEW_CONSTRUCTION_COEUR_DALENE,
    idxLabel: "Browse Coeur d'Alene 2025+ Builds",
    guideHref: '/areas/coeur-dalene-idaho',
    guideLabel: "Coeur d'Alene Area Guide",
  },
  {
    id: 'sandpoint-new-build-corridor',
    city: 'Sandpoint',
    placeKey: 'sandpoint',
    verificationStamp: 'Mountain, Lake & Bonner Acreage',
    active2025PlusSnapshot: 'In-town Sandpoint / Dover Bay specs, Schweitzer resort builds & Sagle custom acreage',
    primaryBuildersAndPockets:
      'In-town Sandpoint & Ponderay residential infill, Dover Bay waterfront/trail communities, Schweitzer Mountain ski builds, and Simplicity / regional custom builders on Bonner County acreage',
    outTheDoorWatchOut:
      '~60–65 in. valley snow (~300 in. at Schweitzer) requires engineered roof snow-load verification; unincorporated Bonner County uses Building Location Permits (BLPs) + State DOPL trades inspections',
    idxHref: IDX_NEW_CONSTRUCTION_SANDPOINT,
    idxLabel: 'Browse Sandpoint 2025+ New Builds',
    guideHref: '/areas/sandpoint-idaho',
    guideLabel: 'Sandpoint & Bonner Guide',
  },
] as const

export const NEW_CONSTRUCTION_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'Why does the Coeur d’Alene MLS “New Construction” checkbox miss active new homes on public portals?',
    a: 'Checked live on BHHS Jacklin’s kvCORE IDX portal, enabling the generic “New Construction” option flag returns zero listings because Coeur d’Alene MLS agents do not consistently populate that optional boolean checkbox. Filtering instead by numeric Year Built 2025+ across Active and Coming Soon statuses immediately surfaces 37 live new builds in Post Falls and 23 in Hayden — which is why every search button in this directory is pre-wired with the verified 2025+ numeric filter.',
  },
  {
    q: 'What do North Idaho builders leave out of their advertised base price?',
    a: 'Production base prices routinely exclude backyard sod and sprinkler zones, perimeter vinyl or cedar fencing, window blinds, refrigerator, washer/dryer, central A/C on select entry tiers, garage door openers, and corner or greenbelt lot premiums — items that can add $20,000 to $45,000+ out of pocket after closing. By contrast, enclaves like Monogram Homes at Crown Reserve ($559,999+) and West Cliff Homes at Wyoming Estates ($1.44M–$1.46M) bundle full front/rear landscaping and fencing into the purchase price. Always line-item finished out-the-door cost before comparing a new build against resale.',
  },
  {
    q: 'Will a full-size Crew-Cab pickup truck fit inside a standard North Idaho new-construction 2-car garage?',
    a: 'Never assume it will without a tape measure. A standard short-bed Crew-Cab pickup (such as a 19 ft 4 in Chevy Silverado RST or Ford F-150) leaves almost zero walk-around clearance inside a 19.5- to 20-foot production garage once drywall and garage-door tracks are installed. When we tape-measured 11530 N. Woolridge Way in Rathdrum’s Atlas @ Trossicks on December 7, 2026, its 2-car side measured 22 ft 7 in deep (+3 ft 3 in to spare ahead of a Crew Cab) alongside a 44 ft 2 in RV Super-Bay. Shirin tape-measures actual drywall-to-door depth on any spec home you shortlist.',
  },
  {
    q: 'Why must I register my buyer’s agent BEFORE walking into a North Idaho model home on Visit #1?',
    a: 'The sales representative sitting inside a builder’s model home works under contract for the builder to represent the builder’s price and contract terms — not yours (Idaho Code § 54-2085). Most North Idaho builders enforce a strict first-contact policy: if you walk into a model home unescorted or type your name into a builder’s iPad/website before your agent registers you, the builder can refuse to recognize your buyer’s agent later. Calling or texting Shirin before Visit #1 protects your independent representation, pricing comps, and inspection advocacy.',
  },
  {
    q: 'What is the lowest-priced new construction home in North Idaho right now?',
    a: 'Checked across builder releases and the Coeur d’Alene MLS in late November 2026, deeded new construction in Post Falls starts at $375,556 to $376,220 for Viking Construction’s 2-bedroom, 1,161 sq ft single-level Riverview Twin Homes in Wildflower Meadows, followed by Greenstone’s all-ages North Place single-level cottages at $404,000 ($415,000 in age-restricted Trutina 55+), Millworx central live-work townhomes from $405,000 ($420,000 active), Hayden Homes detached single-family homes at Crown Reserve from $414,990, and Lennar Crown Reserve cottage plans from $420,950.',
  },
  {
    q: 'Are builder rate buydowns better than negotiating a price cut on a completed spec home?',
    a: 'On standing move-in-ready (“quick move-in”) inventory, builders strongly prefer funding permanent 30-year rate buydowns (such as Architerra’s published 4.99% FHA / 5.49% Conventional promo or Hayden Homes’ 3.99%/5.99% event) and $5,000–$20,000 closing credits rather than cutting headline face price, because a public price cut lowers appraisal comps for the next 30 lots in the subdivision. A permanent rate buydown often lowers your monthly principal-and-interest payment two to three times more than an equivalent dollar reduction off the purchase price — though you should always compare the builder lender’s APR and fees against an independent local lender.',
  },
  {
    q: 'Do I still need an independent home inspection and radon test on a brand-new home in Kootenai or Bonner County?',
    a: 'Yes. City and county code inspectors perform brief milestone checks for minimum code compliance (and in unincorporated Bonner County, the county issues a Building Location Permit rather than full structural inspections, while State DOPL inspects electrical, plumbing, and HVAC trades). Independent pre-closing inspectors routinely catch roof-flashing gaps, attic insulation voids, grading slope issues, and reversed wiring while the builder must fix them free of charge — and because Kootenai and Bonner Counties sit in EPA Radon Zone 1, testing indoor radon before closing or your 11-month warranty deadline is essential.',
  },
] as const

export const NEW_CONSTRUCTION_SOURCES: readonly { label: string; url: string }[] = [
  {
    label:
      'On-site physical tape-measure & interior audit of 11530 N. Woolridge Way, Rathdrum, ID 83858 (Atlas @ Trossicks “Olympia A”, MLS #26-5259; built by Atlas Building Group; listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty; measured Dec 7, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
  },
  {
    label:
      'On-site physical tape-measure & Sprinter fit-test audit of 11059 & 11033 N. Armonia Way, Hayden, ID 83835 (Wyoming Estates, MLS #26-9005 & #26-11002; built by West Cliff Homes; listings courtesy of Jennifer Mandel, BHHS Jacklin Real Estate; measured Dec 1, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
  },
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX — Post Falls Year Built 2025+ Active & Coming Soon inventory (37 listings from $375,556 to $2,589,000; checked Nov 23, 2026)',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
  },
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX — Hayden Year Built 2025+ Active & Coming Soon inventory (23 listings starting at $549,000, including Honeysuckle Glade MLS #26-5886 courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc. & MLS #26-9250 courtesy of Chad Salsbury, Windermere/Hayden, LLC; checked Dec 2, 2026)',
    url: IDX_NEW_CONSTRUCTION_HAYDEN,
  },
  {
    label:
      'Greenstone Homes — Published Post Falls community schedules for North Place ($404K–$517K), Trutina at North Place 55+ ($415K–$527K), and Montrose ($497K–$558K) plus Cottage Home Promo (checked Nov 23, 2026)',
    url: 'https://greenstonehomes.com/community/trutina-at-north-place',
  },
  {
    label:
      'Hayden Homes — Post Falls Crown Reserve community pricing ($414,990+, 1,323–3,195 sq ft, 14 quick move-ins), upcoming North Place & Rosewater Place phases, and Unwrap Your Savings event (checked Nov 23, 2026)',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls',
  },
  {
    label:
      'Lennar — Crown Reserve, Post Falls published Cottage single-family floor plans ($420,950–$492,950, 1,526–2,196 sq ft; checked Nov 23, 2026)',
    url: 'https://www.lennar.com/new-homes/idaho/inland-northwest/post-falls/crown-reserve',
  },
  {
    label:
      'Monogram Homes — Crown Reserve Post Falls 19-lot park enclave ($559,999+, full front/back sod, sprinklers & vinyl fence + 32-ft RV option) and Thayer Farms North Rathdrum ($539,999+ w/ 24×32×12 shop option; checked Nov 24, 2026)',
    url: 'https://www.monogrambuilt.com/',
  },
  {
    label:
      'Architerra Homes — Post Falls (Foxtail $468.9K–$611.6K, The Parkllyn $470.5K–$1,002,880, The Post townhomes coming soon) & Coeur d’Alene (The Trails & The Enclave) plus Year-End 4.99% FHA / 5.49% Conv financing promo (checked Nov 23, 2026)',
    url: 'https://myarchiterra.com/',
  },
  {
    label:
      'Viking Construction — North Idaho communities: Wildflower Meadows Riverview Twin Homes ($375,556–$376,220), Montrose spec ($450,641), and North Place East spec ($568,617; checked Nov 23, 2026)',
    url: 'https://vikinghomes.com/north-idaho-communities/',
  },
  {
    label:
      'Millworx — Central Post Falls 50+ acre live-work residential district ($405,000 start; active residences $420,000–$799,000; checked Nov 23, 2026)',
    url: 'https://www.millworx.community/listings/residential',
  },
  {
    label:
      'Idaho Code § 54-2053 (Real Estate Advertising & Listing Brokerage Attribution) and Idaho Code § 54-2085 (Brokerage Representation & Agency Disclosure Statute)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
] as const
