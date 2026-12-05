// Canonical typed dataset for the North Idaho Verified RV Garage & Shop Directory
// (`/rv-garage-directory`). Feeds SSR JSX cards, interactive client filtering,
// consolidated JSON-LD `@graph` nodes, and `Accept: text/markdown` / `.md` mirrors.

import {
  IDX_NEW_CONSTRUCTION_HAYDEN,
  IDX_NEW_CONSTRUCTION_POST_FALLS,
  IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
  IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
  IDX_SHOP_LOT_CANDIDATES_POST_FALLS,
  IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
  IDX_SHOP_LOT_CANDIDATES_SANDPOINT,
} from './idx-search.ts'
import type { PlaceKey } from './schema-ids.ts'
import { getVideoBySlug } from './videos.ts'

export type DirectoryTier =
  | 'active-verified'
  | 'builder-coming-soon'
  | 'subdivision-reference'

export type DirectoryCity =
  | 'Hayden'
  | 'Post Falls'
  | 'Rathdrum'
  | "Coeur d'Alene"
  | 'Dalton Gardens'
  | 'Sandpoint'

export type MinDoorFilter = 'any' | '12' | '14'
export type MinDepthFilter = 'any' | '26' | '35' | '45'

export type DirectoryFeatureFlag =
  | '50a-power'
  | 'heated-cooled'
  | 'video-tour'
  | 'no-hoa-or-shop-approved'

export type MeasurementBasis =
  | 'On-Site Tape-Measured & Rig-Tested'
  | 'Builder Published Footprint'
  | 'Subdivision & Municipal Code Benchmark'

export interface RvDirectoryPhoto {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface RvDirectoryVideo {
  slug: string
  embedUrl: string
  watchUrl: string
  thumbnail: string
  title: string
  durationLabel: string
}

export interface RvDirectoryEntry {
  id: string
  folio: string
  title: string
  subtitle: string
  tier: DirectoryTier
  tierBadgeLabel: string
  city: DirectoryCity
  corridorLabel: string
  placeKey: PlaceKey
  streetAddress?: string
  postalCode?: string
  priceContext: string
  measurementBasis: MeasurementBasis
  bayDimensions: string
  doorOpening: string
  maxDoorHeightFt: number
  maxBayDepthFt: number
  sprinterFitVerdict: string
  utilities: string
  lotAndHoaNotes: string
  verificationStamp: string
  courtesyAttribution?: string
  featureFlags: DirectoryFeatureFlag[]
  photos?: RvDirectoryPhoto[]
  video?: RvDirectoryVideo
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
}

export const DIRECTORY_CITIES: readonly DirectoryCity[] = [
  'Hayden',
  'Post Falls',
  'Rathdrum',
  "Coeur d'Alene",
  'Dalton Gardens',
  'Sandpoint',
] as const

export const DIRECTORY_FEATURE_LABELS: Record<DirectoryFeatureFlag, string> = {
  '50a-power': '50A Shore Power',
  'heated-cooled': 'Heated / Cooled',
  'video-tour': 'On-Site Video Tour',
  'no-hoa-or-shop-approved': 'No-HOA / Shop-Approved',
}

const video11059 = getVideoBySlug('11059-armonia-way-hayden-35ft-rv-shop-tour')!
const video11033 = getVideoBySlug('11033-armonia-way-hayden-rv-garage-tour')!

export const RV_GARAGE_DIRECTORY_ENTRIES: readonly RvDirectoryEntry[] = [
  {
    id: '11059-armonia-way-wyoming-estates',
    folio: '01',
    title: '11059 N. Armonia Way · Wyoming Estates',
    subtitle: 'White & Cedar Luxury Residence + Detached 35-Foot Heated & Cooled RV Shop',
    tier: 'active-verified',
    tierBadgeLabel: 'Active Verified · Tape-Measured on Site',
    city: 'Hayden',
    corridorLabel: 'Hayden Golf & Lake Corridor (83835)',
    placeKey: 'hayden',
    streetAddress: '11059 N. Armonia Way',
    postalCode: '83835',
    priceContext: 'Active · $1,460,000 (MLS #26-9005 · 3,549 sq ft · 4 bd / 3 ba · 0.27 ac)',
    measurementBasis: 'On-Site Tape-Measured & Rig-Tested',
    bayDimensions:
      '35 ft 0 in D × 21 ft 0 in W × 14 ft 3 in H clear interior (drywall-to-door tape-measured; MLS nominal slab callout “22×36”) + 3-car house garage',
    doorOpening:
      '12 ft 0 in H (144") × wide single-bay RV door · High-lift ceiling-hugger tracks & side-mount opener (zero center trolley rail)',
    maxDoorHeightFt: 12,
    maxBayDepthFt: 35,
    sprinterFitVerdict:
      'ON-SITE TESTED — PASSES WITH HITCH RACK ON: 24 ft 2 in Mercedes-Benz Sprinter 170 EXT 3500 (w/ rooftop A/C & side ladder) backed completely inside with 10 ft 10 in of length margin — clears a rear swing-away e-bike carrier (+30–36") plus an 8+ ft rear workbench zone, and clears 22–25 ft tower-up wakeboats. Does not clear 13.5-ft Class A / fifth-wheel roofs (12-ft door cap).',
    utilities:
      '50A NEMA 14-50R (125/250V) RV shore power · Samsung WindFree Digital Inverter mini-split heat & A/C · Recessed LED strip lighting · Municipal house water/sewer (no interior RV black-water dump noted)',
    lotAndHoaNotes:
      '0.27-acre flat manicured in-town Hayden homesite near Hayden Lake Country Club & Avondale; wide horizontal wood privacy gate, paved side-yard RV drive, and detached shop finished in matching white board-and-batten siding.',
    verificationStamp: 'Field-Verified on Site: Dec 1, 2026 · MLS Status Checked: Dec 5, 2026',
    courtesyAttribution:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (Coeur d’Alene MLS #26-9005).',
    featureFlags: ['50a-power', 'heated-cooled', 'video-tour', 'no-hoa-or-shop-approved'],
    photos: [
      {
        src: '/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden.webp',
        alt: 'Shirin Abplanalp inside the 35-foot-deep heated RV shop at 11059 N. Armonia Way in Hayden with a 24 ft 2 in Sprinter 170 EXT parked inside',
        caption: '35’0” clear drywall-to-door interior depth × 21’0” width × 14’3” ceiling',
        width: 2816,
        height: 2005,
      },
      {
        src: '/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp',
        alt: '11059 N. Armonia Way white and cedar new-construction home with Sprinter 170 EXT and gated side-yard drive to matching detached RV shop',
        caption: 'Curb appeal, 3-car house garage & wide horizontal wood RV gate',
        width: 2880,
        height: 1860,
      },
      {
        src: '/images/hayden-rv-fit-test/high-lift-rv-door-tracks-sprinter-ac-clearance.webp',
        alt: 'High-lift RV garage door tracks hugging the 14 ft 3 in ceiling above the Sprinter rooftop A/C unit',
        caption: '12’0” clear door opening w/ high-lift ceiling-hugger tracks (zero center rail)',
        width: 2880,
        height: 1920,
      },
      {
        src: '/images/hayden-rv-fit-test/50-amp-nema-14-50-rv-outlet-hayden-shop.webp',
        alt: 'Dedicated 50-amp 125/250V NEMA 14-50R RV shore-power receptacle inside the Hayden shop',
        caption: 'Verified 50A NEMA 14-50R (125/250V) RV shore-power receptacle',
        width: 2432,
        height: 1706,
      },
      {
        src: '/images/hayden-rv-fit-test/minisplit-heated-cooled-rv-shop-hayden.webp',
        alt: 'Samsung WindFree mini-split heating and air conditioning unit mounted high on the finished shop wall',
        caption: 'Samsung WindFree Digital Inverter mini-split heat & A/C + LED strips',
        width: 2880,
        height: 1836,
      },
    ],
    video: {
      slug: video11059.slug,
      embedUrl: video11059.embedUrl,
      watchUrl: video11059.contentUrl,
      thumbnail: video11059.thumbnail,
      title: video11059.title,
      durationLabel: '34s · 1080p 60fps',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
    idxLabel: 'View Live Price & Status on MLS ($1.46M)',
    guideHref:
      '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Read Full Hayden Tape-Measure Audit',
  },
  {
    id: '11033-armonia-way-wyoming-estates',
    folio: '02',
    title: '11033 N. Armonia Way · Wyoming Estates',
    subtitle: 'Charcoal & Stone Contemporary Home + Gated Detached Heated RV Garage',
    tier: 'active-verified',
    tierBadgeLabel: 'Active Verified · Tape-Measured on Site',
    city: 'Hayden',
    corridorLabel: 'Hayden Golf & Lake Corridor (83835)',
    placeKey: 'hayden',
    streetAddress: '11033 N. Armonia Way',
    postalCode: '83835',
    priceContext: 'Active · $1,440,000 (MLS #26-11002 · 3,397 sq ft · 3 bd + office / 3.5 ba · 0.27 ac)',
    measurementBasis: 'On-Site Tape-Measured & Rig-Tested',
    bayDimensions:
      '26 ft 5 in D (317" tape-measured clear depth — 3 ft 7 in shorter than MLS “20×30” exterior callout) × ~14+ ft W × 14 ft 3 in H ceiling',
    doorOpening:
      '12 ft 0 in H (144") × ~10 ft 0 in W · High-lift tracks tight to 14 ft 3 in ceiling (zero center rail)',
    maxDoorHeightFt: 12,
    maxBayDepthFt: 26.4,
    sprinterFitVerdict:
      'ON-SITE TESTED — FITS BARE VAN ONLY (~27" TOTAL BUFFER): 24 ft 2 in Sprinter 170 EXT 3500 parks inside cleanly with safe mirror/door side margin, BUT you must unpin a rear hitch bike rack (+30–36") before shutting the overhead door. Too shallow for 28–32 ft tandem-axle wakeboat trailers.',
    utilities:
      '50A NEMA 14-50R (125/250V) RV shore power · Ductless mini-split heat & A/C · Dedicated shop electrical subpanel · Municipal house water/sewer (no interior RV dump noted)',
    lotAndHoaNotes:
      '0.27-acre flat in-town Hayden lot with double cedar side-yard RV gates and a long paved side approach pad that conceals a Sprinter or boat behind the fence line even outside the matching charcoal detached shop.',
    verificationStamp: 'Field-Verified on Site: Dec 1, 2026 · MLS Status Checked: Dec 5, 2026',
    courtesyAttribution:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (Coeur d’Alene MLS #26-11002).',
    featureFlags: ['50a-power', 'heated-cooled', 'video-tour', 'no-hoa-or-shop-approved'],
    photos: [
      {
        src: '/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp',
        alt: 'Shirin Abplanalp inside the 26 ft 5 in deep detached charcoal RV shop at 11033 N. Armonia Way in Hayden with Sprinter 170 EXT parked inside',
        caption: '26’5” tape-measured clear interior depth (~27” buffer around 24’2” Sprinter)',
        width: 2880,
        height: 1994,
      },
      {
        src: '/images/hayden-rv-fit-test/11033-armonia-way-hayden-gated-rv-access.webp',
        alt: 'Sprinter 170 EXT backed through double cedar side-yard RV gates onto paved approach pad at 11033 N. Armonia Way in Hayden',
        caption: 'Double cedar side-yard RV gates & paved approach pad ahead of shop door',
        width: 2880,
        height: 1820,
      },
    ],
    video: {
      slug: video11033.slug,
      embedUrl: video11033.embedUrl,
      watchUrl: video11033.contentUrl,
      thumbnail: video11033.thumbnail,
      title: video11033.title,
      durationLabel: '20s · 1080p 60fps',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2611002-11033-n-armonia-way-hayden-ID-83835',
    idxLabel: 'View Live Price & Status on MLS ($1.44M)',
    guideHref:
      '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Compare 11059 vs. 11033 Depth Math',
  },
  {
    id: 'atlas-at-trossicks-rathdrum-super-bay',
    folio: '03',
    title: 'Atlas @ Trossicks & Semi-Custom Super-Bay Plans · Atlas Building Group',
    subtitle: '14-Foot-Door × ~46-Foot-Deep Attached Class A & Fifth-Wheel RV Super-Bays',
    tier: 'builder-coming-soon',
    tierBadgeLabel: 'Builder / Coming Soon · 14-Ft Super-Bay Series',
    city: 'Rathdrum',
    corridorLabel: 'Rathdrum Prairie Corridor · Lakeland SD #272',
    placeKey: 'rathdrum',
    priceContext: 'Community plans from $558,000+ (to-be-built & semi-custom spec releases)',
    measurementBasis: 'Builder Published Footprint',
    bayDimensions:
      '~46 ft 0 in D × ~16 ft 0 in W attached RV super-bay (builder nominal plan footprint; verify clear drywall-to-door interior & ceiling height per elevation)',
    doorOpening:
      '14 ft 0 in H (168") commercial-height RV door (exact door width & optional rear pull-through RV door vary by plan)',
    maxDoorHeightFt: 14,
    maxBayDepthFt: 46,
    sprinterFitVerdict:
      'CLASS A & FIFTH-WHEEL TIER: Built specifically for 12.6–13.6 ft Class A coaches, fifth-wheels, and toy haulers where a 12-ft door falls two feet short — or parking a 24 ft 2 in Sprinter + hitch rack with ~18+ ft of rear workshop depth.',
    utilities:
      '30A/50A RV outlet, unit heater, and shop water/sewer hookups available via custom build options (not published in base banner price — specify in contract addendum).',
    lotAndHoaNotes:
      'Rathdrum residential community lots (Lakeland Joint SD #272) with RV-bay-approved architectural elevations. Register buyer’s agent prior to Visit #1.',
    verificationStamp: 'Builder Specs Verified: Nov 23, 2026',
    featureFlags: ['no-hoa-or-shop-approved'],
    idxHref: IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
    idxLabel: 'Browse Live Rathdrum 0.25+ Ac Homes on MLS',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Read Post Falls & Rathdrum RV-Bay Guide',
  },
  {
    id: 'thayer-farms-north-monogram-shop-lots',
    folio: '04',
    title: 'Thayer Farms North · Monogram Homes Shop-Lot Series',
    subtitle: 'Pre-Approved In-Town Detached 24×32×12 Matching Shop Lots on City Sewer',
    tier: 'builder-coming-soon',
    tierBadgeLabel: 'Builder / Coming Soon · Pre-Approved Shop Lots',
    city: 'Rathdrum',
    corridorLabel: 'In-Town Rathdrum · N International St Corridor',
    placeKey: 'rathdrum',
    priceContext: 'Dedicated shop lots starting at $539,999+ (base Sheridan plan from $459,900)',
    measurementBasis: 'Builder Published Footprint',
    bayDimensions:
      '32 ft 0 in D × 24 ft 0 in W × 12 ft 0 in wall height detached matching shop option (expect ~30 ft 6 in – 31 ft clear interior depth after framing)',
    doorOpening:
      'Verify 10 ft 0 in vs. 12 ft 0 in door header upgrade per lot (standard 12-ft eave wall typically frames a 10-ft door unless truss/header upgrade is specified in writing)',
    maxDoorHeightFt: 12,
    maxBayDepthFt: 32,
    sprinterFitVerdict:
      'Strong fit for tower-folded wakeboats, twin utility trailers, and two-bay workshops; high-roof Sprinter (10.5–11.5 ft w/ A/C) buyers MUST confirm a true 12 ft 0 in clear door opening upgrade on the builder addendum before reserving a lot.',
    utilities:
      'Published 90-amp dedicated shop subpanel included in shop option (ready for 30A/50A NEMA 14-50R receptacle & electric/mini-split heat upgrade; shop plumbing/dump not published).',
    lotAndHoaNotes:
      'In-town Rathdrum municipal water/sewer subdivision (sales corridor near 13294 N International St) where CC&Rs pre-approve matching detached shops from day one. Register buyer’s agent before Visit #1.',
    verificationStamp: 'Builder Specs Verified: Nov 24, 2026',
    featureFlags: ['no-hoa-or-shop-approved'],
    idxHref: IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
    idxLabel: 'Browse Live Rathdrum Shop-Lot Candidates',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Read Thayer Farms & Prairie Shop Guide',
  },
  {
    id: 'crown-reserve-monogram-rv-enclave',
    folio: '05',
    title: 'Crown Reserve (19-Lot Park Enclave) · Monogram Stratford & Lexington RV Plans',
    subtitle: 'Turnkey Suburban Post Falls Single-Level Rancher Plans w/ 32-Ft Attached RV Bay',
    tier: 'builder-coming-soon',
    tierBadgeLabel: 'Builder / Coming Soon · 32-Ft Attached RV Option',
    city: 'Post Falls',
    corridorLabel: 'North-Central Post Falls · N Spokane St & Poleline Ave',
    placeKey: 'postFalls',
    priceContext: 'Park-enclave plans from $559,999 – $629,999',
    measurementBasis: 'Builder Published Footprint',
    bayDimensions:
      '32 ft 0 in D optional attached RV garage on single-level Stratford (1,512 sq ft) & oversized 3-car/RV Lexington (1,761 sq ft) plans (exact clear width & ceiling height not published online — verify lot blueprint)',
    doorOpening:
      '12-ft class RV door option (confirm exact clear opening height, width & opener track package per lot addendum)',
    maxDoorHeightFt: 12,
    maxBayDepthFt: 32,
    sprinterFitVerdict:
      'Turnkey suburban solution for 24 ft 2 in Class B / Sprinter camper vans, folded-tower surf boats, and sub-28 ft travel trailers with fast I-90 Spokane commute access. Too short for 40+ ft fifth-wheels.',
    utilities:
      'City water & municipal sewer; 30A/50A RV outlet and garage unit heat available as pre-drywall electrical/mechanical upgrades (not base standard).',
    lotAndHoaNotes:
      'North-central Post Falls (N Spokane St & Poleline Ave) including full front/back sod, sprinklers & white vinyl fencing in Monogram’s standard Crown Reserve spec. HOA bans unapproved detached metal buildings, making the factory attached RV bay essential. Register Shirin prior to Visit #1.',
    verificationStamp: 'Builder Specs Verified: Nov 24, 2026',
    featureFlags: ['no-hoa-or-shop-approved'],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse 37 Live Post Falls 2025+ Builds',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Compare All 3 Crown Reserve Builders',
  },
  {
    id: 'trail-creek-estates-hayden-shop-series',
    folio: '06',
    title: 'Trail Creek Estates · Timbered Ridge Half-Acre Shop & ADU Series',
    subtitle: 'Semi-Custom & Custom Half-Acre Hayden Homesites Engineered for Detached RV Shops',
    tier: 'builder-coming-soon',
    tierBadgeLabel: 'Builder / Coming Soon · ~0.50-Acre Shop Homesites',
    city: 'Hayden',
    corridorLabel: 'West Hayden · Ramsey Rd & W Dakota Ave Corridor',
    placeKey: 'hayden',
    priceContext: 'Semi-custom Ridge Series & Custom Series on ~0.50-acre Hayden homesites',
    measurementBasis: 'Builder Published Footprint',
    bayDimensions:
      'Custom-built attached or detached shops — from Ridge Series R-19 insulated 3-car garages up to 2,500+ sq ft Custom Series multi-bay RV & workshop structures (exact L × W × H built to buyer spec)',
    doorOpening:
      '12 ft 0 in or 14 ft 0 in+ insulated overhead doors specified per custom lot build sheet',
    maxDoorHeightFt: 14,
    maxBayDepthFt: 48,
    sprinterFitVerdict:
      'Half-acre Hayden parcel geometry supports full 45–50+ ft Class A / fifth-wheel bays or dual Sprinter + Hayden Lake wakeboat garages that will not fit on 0.18-acre tract lots.',
    utilities:
      'R-19 insulated garage walls & insulated doors published standard on Ridge Series; 50A NEMA 14-50R shore power, gas/mini-split heat, and shop bath/ADU plumbing configurable per lot utilities.',
    lotAndHoaNotes:
      '~0.50-acre Hayden homesites off Ramsey Rd & W Dakota Ave (1455 W Dakota Ave corridor) engineered for shop and ADU flexibility. Do not submit builder web forms unrepresented — have Shirin register you prior to first contact under Idaho Code § 54-2085.',
    verificationStamp: 'Builder Specs Verified: Nov 30, 2026',
    featureFlags: ['50a-power', 'heated-cooled', 'no-hoa-or-shop-approved'],
    idxHref: IDX_NEW_CONSTRUCTION_HAYDEN,
    idxLabel: 'Browse 23 Live Hayden 2025+ Builds on MLS',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'Read Hayden & Dalton Shop Guide',
  },
  {
    id: 'millsap-landing-post-falls-rv-bay-reference',
    folio: '07',
    title: 'Millsap Landing · Central Post Falls Attached RV-Bay Reference',
    subtitle: 'Low-Maintenance Infill Attached 2-Car + Tall Enclosed RV Bay Under Primary Roofline',
    tier: 'subdivision-reference',
    tierBadgeLabel: 'Subdivision & Floorplan Reference · Infill RV Bay',
    city: 'Post Falls',
    corridorLabel: 'Central Post Falls · N Neptune St Pocket',
    placeKey: 'postFalls',
    priceContext: '2026 MLS spec benchmark ~$659,000 (3 bd · 1,815+ sq ft · ~0.20 ac)',
    measurementBasis: 'Subdivision & Municipal Code Benchmark',
    bayDimensions:
      'Attached 2-car garage + dedicated tall enclosed RV bay integrated under primary roofline (exact interior L × W × H varies by semi-custom infill lot — tape-measure active listing)',
    doorOpening:
      '12 ft 0 in class residential RV door (verify clear header height, width & high-lift track clearance per spec)',
    maxDoorHeightFt: 12,
    maxBayDepthFt: 35,
    sprinterFitVerdict:
      'Low-maintenance central Post Falls infill option (22–28 min I-90 commute to Spokane) that stores a high-roof Sprinter, wakeboat, or bumper-pull trailer indoors without maintaining 1–2 acres of turf.',
    utilities:
      'City water & municipal sewer (eliminates Rathdrum Prairie Aquifer septic reserve conflicts); verify 30A/50A RV outlet & garage heater per individual spec.',
    lotAndHoaNotes:
      '~0.20-acre central Post Falls infill parcels (N Neptune St pocket) where public portal “3+ Garage” and “RV Access” checkboxes fail to surface active remarks-only RV-bay listings.',
    verificationStamp: 'Subdivision Reference Verified: Nov 23, 2026',
    featureFlags: ['no-hoa-or-shop-approved'],
    idxHref: IDX_SHOP_LOT_CANDIDATES_POST_FALLS,
    idxLabel: 'Search Live Post Falls Shop-Lot Candidates',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Why Portals Miss Post Falls RV Bays',
  },
  {
    id: 'dalton-gardens-acreage-shop-corridor',
    folio: '08',
    title: 'Dalton Gardens 1–2.5 Acre No-HOA Detached Shop Corridor',
    subtitle: 'Close-In 30×40 to 40×60 Detached Class A, Lift & Multi-Rig Shop Tracts',
    tier: 'subdivision-reference',
    tierBadgeLabel: 'Subdivision & Municipal Code Benchmark · 1–2.5 Ac Grid',
    city: 'Dalton Gardens',
    corridorLabel: 'Hanley Ave to Prairie Ave · 5 Min North of Downtown CdA',
    placeKey: 'kootenai',
    priceContext: '6 Active Single-Family Listings ($799,000 – $1,500,000 verified live Dec 5, 2026)',
    measurementBasis: 'Subdivision & Municipal Code Benchmark',
    bayDimensions:
      'Classic 30×40, 36×48 & 40×60 detached stick-frame or steel RV & car-collector shops (14–16+ ft ceilings; City of Dalton Gardens caps residential accessory ridges at 25 ft / 2 stories)',
    doorOpening:
      '12 ft × 12 ft and 14 ft 0 in H × 12–14 ft W commercial insulated overhead doors (fit cleanly beneath the 25-ft city ridge limit)',
    maxDoorHeightFt: 14,
    maxBayDepthFt: 50,
    sprinterFitVerdict:
      'MULTI-RIG GOLD STANDARD (40–60 FT DEPTH): Flat 1–2.5 acre grid tracts 5 minutes north of Coeur d’Alene routinely house a 45-ft Class A diesel pusher or fifth-wheel, two-post car lift, AND a 24 ft 2 in Sprinter + Hayden Lake wakeboat simultaneously.',
    utilities:
      'Commonly equipped with 200A shop subpanels, 30A/50A RV outlets, and natural gas unit heaters or hydronic slabs; parcels run on individual septic over the Rathdrum Prairie Aquifer (any shop bath or RV dump connection requires Panhandle Health District approval).',
    lotAndHoaNotes:
      'No private subdivision HOA on classic grid tracts, BUT strict City of Dalton Gardens municipal rules govern every shop: (1) 40% max total parcel coverage (counts house + shop + paved asphalt/concrete driveways!), (2) 25-ft accessory ridge cap & structural permit > 200 sq ft, (3) zero building over Dalton Gardens Irrigation District (DGID) buried easements, and (4) 100% septic reserve drainfield protection.',
    verificationStamp: 'Municipal Code & Live MLS Verified: Dec 5, 2026',
    featureFlags: ['50a-power', 'heated-cooled', 'no-hoa-or-shop-approved'],
    idxHref: IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
    idxLabel: 'Browse All 6 Live Dalton Gardens Homes ($799K–$1.5M)',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'Read the 4 Dalton Gardens Shop Rules',
  },
  {
    id: 'outer-coeur-dalene-foothills-county-islands',
    folio: '09',
    title: "Outer Coeur d'Alene Foothills & County Islands Reference",
    subtitle: 'Non-HOA Quarter-Acre-Plus County Islands & Sloped Foothill Tuck-Under RV Bays',
    tier: 'subdivision-reference',
    tierBadgeLabel: 'Subdivision & Municipal Code Benchmark · Non-HOA Pockets',
    city: "Coeur d'Alene",
    corridorLabel: 'Canfield, Nettleton Gulch, Fernan & Mid-Century County Islands',
    placeKey: 'coeurDalene',
    priceContext: '28 Active 0.25+ Ac CdA Single-Family Listings ($499,000+ checked Dec 1, 2026)',
    measurementBasis: 'Subdivision & Municipal Code Benchmark',
    bayDimensions:
      'Custom tuck-under daylight RV bays, extended 30–40+ ft tandem boat garages & terraced 24×36 to 36×48 detached workshops (varies by parcel)',
    doorOpening:
      '10 ft 0 in to 14 ft 0 in H — CRITICAL FIELD CHECK: sloped foothill driveway apron breakover angles can scrape fifth-wheel tails or prop guards even when the door measures 14 ft tall',
    maxDoorHeightFt: 14,
    maxBayDepthFt: 40,
    sprinterFitVerdict:
      'Primary Coeur d’Alene refuge from in-town master-planned HOAs (Coeur d’Alene Place, The Landings, Hawk’s Nest) that cap driveway RV/boat staging at 24–72 hours. Always test trailer departure/breakover grade in person on sloped Canfield, Nettleton Gulch, and East CdA benches.',
    utilities:
      'Municipal water/sewer on older mid-century 0.25–0.40 ac county islands vs. private wells, septic, and Avista/KEC power on 0.5–5+ ac foothill parcels.',
    lotAndHoaNotes:
      '0.25–5+ acre non-HOA county islands or custom foothill road-maintenance tracts; unincorporated Kootenai County requires engineered snow-load building permits on accessory shops > 200 sq ft.',
    verificationStamp: 'Corridor & MLS Verified: Dec 1, 2026',
    featureFlags: ['no-hoa-or-shop-approved'],
    idxHref: IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
    idxLabel: 'Browse 28 Live Coeur d’Alene 0.25+ Ac Homes',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'Compare CdA vs. Dalton vs. Hayden',
  },
  {
    id: 'sandpoint-sagle-gable-entry-rv-barn-benchmark',
    folio: '10',
    title: 'Sandpoint, Sagle & Selle Valley Gable-Entry RV Barn Benchmark',
    subtitle: 'Heavy-Snow 36×48 to 40×60 RV & Lake Pend Oreille Boat Barns in Bonner County',
    tier: 'subdivision-reference',
    tierBadgeLabel: 'Subdivision & Municipal Code Benchmark · Heavy-Snow Bonner Spec',
    city: 'Sandpoint',
    corridorLabel: 'Sandpoint, Sagle & Selle Valley · Bonner County',
    placeKey: 'sandpoint',
    priceContext: '7 Active Sandpoint 0.25+ Ac SFH ($429K–$4.75M) · 221 Bonner County 0.5+ Ac SFH',
    measurementBasis: 'Subdivision & Municipal Code Benchmark',
    bayDimensions:
      '36×48 to 40×60 heavy-snow timber, post-frame & stick-built RV / Lake Pend Oreille boat barns (plus in-town Sandpoint alley carriage/gear bays)',
    doorOpening:
      '12 ft 0 in to 14 ft 0 in+ H — MUST ORIENT ON GABLE END (eave-side RV doors get buried or crushed by multi-ton metal-roof snow slides in 60–65+ in valley / 100–150+ psf bench snow zones)',
    maxDoorHeightFt: 14,
    maxBayDepthFt: 48,
    sprinterFitVerdict:
      'Engineered for four-season indoor protection of 24 ft 2 in AWD Sprinters, 26–30 ft Lake Pend Oreille cruisers, fifth-wheels, and snow-removal tractors across Bonner County winters.',
    utilities:
      'Verify 200A–400A split electrical service, 50A RV shore outlet, mandatory State of Idaho DOPL electrical/plumbing/HVAC permit stickers inside the subpanel, and buried/leased propane (500–1,000 gal) radiant tube or hydronic slab heat.',
    lotAndHoaNotes:
      'CRITICAL PERMIT SPLIT: City of Sandpoint enforces full structural snow-load building codes, whereas unincorporated Bonner County has enforced NO county structural framing code since 1997 — requiring a Bonner County Building Location Permit (BLP > 1,080 sq ft or any plumbing/ADU; Small Structure Permit 401–1,080 sq ft per BCRC Title 11) plus an independent structural inspection of roof trusses and Perma-Column bases!',
    verificationStamp: 'County Code & MLS Verified: Nov 30, 2026',
    featureFlags: ['50a-power', 'heated-cooled', 'no-hoa-or-shop-approved'],
    idxHref: IDX_SHOP_LOT_CANDIDATES_SANDPOINT,
    idxLabel: 'Browse Live Sandpoint & Bonner Shop Candidates',
    guideHref: '/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho',
    guideLabel: 'Read Bonner BLP & Snow-Load Shop Guide',
  },
] as const

export const RV_DIRECTORY_FAQS = [
  {
    q: 'Why does Shirin separate Active Verified RV-shop listings from Builder Plans and Subdivision Benchmarks?',
    a: 'Public real estate portals blur nominal slab footprints (“20×30 shop”) with usable drywall-to-door interior depth and hide active RV-bay homes inside free-text agent remarks. Tier 1 (Active Verified) features active Coeur d’Alene MLS listings where Shirin has personally pulled a tape measure and parked a real 24 ft 2 in Sprinter 170 EXT inside the bay, complete with listing-brokerage attribution and live MLS status links. Tier 2 tracks verified Post Falls, Rathdrum, and Hayden builder floor plans where buyers must register representation before Visit #1, and Tier 3 documents close-in municipal and rural shop corridors so buyers know exact lot-coverage, septic, and snow-load rules before an unlisted home hits the market.',
  },
  {
    q: 'How much interior garage depth do you lose compared to an MLS “20×30” or “22×36” shop description?',
    a: 'Expect to lose between 12 inches and more than 3.5 feet depending on stem walls, 2×6 or 2×8 insulated framing, interior drywall, and overhead-door track hardware. During our December 1, 2026 on-site tape-measure audit in Hayden’s Wyoming Estates, the “22×36” shop at 11059 N. Armonia Way measured 21 ft 0 in wide by 35 ft 0 in deep clear inside (easily fitting a 24 ft 2 in Sprinter with a rear e-bike hitch carrier attached), whereas the neighboring “20×30” shop at 11033 N. Armonia Way measured 26 ft 5 in deep inside — plenty for the bare van (~27 inches total front/rear margin), but requiring you to remove a hitch bike rack before closing the door.',
  },
  {
    q: 'Do I need a 12-foot or 14-foot overhead garage door for a Sprinter camper van, wakeboat, or fifth-wheel in North Idaho?',
    a: 'A high-roof Mercedes-Benz Sprinter 170 EXT / 3500 camper van with rooftop A/C and roof rack typically stands 10 ft 6 in to 11 ft 6 in tall, and a 22–25 ft Hayden Lake wakeboat with its tower up stands ~11 ft to 11 ft 10 in — both clear a true 12 ft 0 in (144") door opening paired with high-lift ceiling-hugger tracks and a side-mount jackshaft opener. Full-profile fifth-wheels, Class A diesel pushers, and triple-axle toy haulers measure 12 ft 6 in to 13 ft 6 in tall and require a full 14 ft 0 in (168") commercial overhead door plus 45 to 52+ feet of clear bay depth.',
  },
  {
    q: 'Why can’t I just check “RV Parking” or “3+ Car Garage” on Zillow or public IDX to find these homes?',
    a: 'Coeur d’Alene MLS public syndication feeds do not reliably map overhead door height, shop ceiling height, or 50-amp shore power to consumer portal checkboxes. In live tests on our public IDX portal, checking “RV Access” or typing “RV Garage” into a basic keyword bar either returns zero matches or dumps hundreds of standard 8-foot-door suburban homes onto the screen. Catching newly listed RV-shop properties requires an agent-side MLS remarks search scanning for strings like “12x14 door,” “14’ RV door,” “RV bay,” “mini-split shop,” and “50 amp.”',
  },
  {
    q: 'What should I verify before reserving a to-be-built RV-garage lot in Post Falls, Rathdrum, or Hayden?',
    a: 'Verify four items in writing before signing a builder reservation: (1) register your independent buyer’s agent prior to Visit #1 or submitting any builder web form so your representation is protected under builder cooperative policies; (2) confirm the actual clear overhead door opening height and width (a “12-ft shop wall” routinely frames only a 10-ft door unless upgraded); (3) price high-lift door tracks, side-mount openers, R-19 insulation, mini-split or gas heat, and a 50A NEMA 14-50R outlet on the pre-drywall electrical sheet; and (4) check side-yard gate width and driveway turning radius.',
  },
  {
    q: 'How do Dalton Gardens, unincorporated Kootenai County, and Bonner County shop permit rules differ?',
    a: 'Inside the City of Dalton Gardens (1–2.5 acre non-HOA tracts), total parcel coverage cannot exceed 40% — counting your house, shop, covered patios, AND paved driveways — accessory height is capped at 25 feet, and you cannot build over Dalton Gardens Irrigation District easements or septic reserve areas. Unincorporated Kootenai County requires full IRC structural building permits engineered to parcel snow loads (stamped engineering mandatory above 70 psf) plus 5-acre septic minimums over the Rathdrum Prairie Aquifer. Unincorporated Bonner County issues a Building Location Permit (BLP) checking setbacks and floodplains without county framing inspections, making State of Idaho DOPL electrical/plumbing/HVAC permits, gable-end door orientation, and an independent structural truss inspection essential.',
  },
] as const

export const RV_DIRECTORY_SOURCES = [
  {
    label:
      'On-Site Tape-Measure & 24 ft 2 in Sprinter 170 EXT Fit Test — 11059 N. Armonia Way (MLS #26-9005, Active $1,460,000) & 11033 N. Armonia Way (MLS #26-11002, Active $1,440,000), Wyoming Estates, Hayden, ID (built by West Cliff Homes; listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate; field-tested Dec 1, 2026, MLS status checked Dec 5, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
  },
  {
    label:
      'Idaho Code § 54-2053 — Idaho Real Estate Advertising & Brokerage Attribution Requirements (clear brokerage identification and listing-courtesy standards; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
  },
  {
    label:
      'Idaho Code § 54-2085 — Idaho Real Estate Brokerage Representation & Agency Disclosure Statute (written buyer representation vs. builder/seller representation; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
  {
    label:
      'Idaho Code § 39-4116 — Local Government Building Code Adoption & Agricultural Structure Habitation Exclusion (residential Group R-3 permit requirement whenever shop structures include living space; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
  },
  {
    label:
      'City of Dalton Gardens Municipal Code & Planning Standards — 40% maximum total impervious lot coverage (including paved driveways), 25-ft accessory structure height cap, and DGID easement rules (checked December 2026)',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'Kootenai County Community Development — Accessory Structure Building Permits (>200 sq ft), 24-Inch Frost Depth & Parcel-Specific Snow-Load Engineering Standards (checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Bonner County Planning Department — Building Location Permit (BLP) & BCRC Title 11 / Title 12 Setback, Floodplain & Snow-Country Structure Rules (checked December 2026)',
    url: 'https://www.bonnercountyid.gov/departments/Planning',
  },
  {
    label:
      'Panhandle Health District — Subsurface Sewage Septic Permits, 100% Replacement Drainfield Protection & Spokane Valley–Rathdrum Prairie Aquifer Density Rules (checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Coeur d’Alene MLS via Shirin Abplanalp BHHS Jacklin kvCORE IDX — Live Dalton Gardens Single-Family Feed (6 active listings, $799,000–$1,500,000, verified December 5, 2026)',
    url: IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
  },
] as const
