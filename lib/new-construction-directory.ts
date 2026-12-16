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
  IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE,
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
  specialtyFit: string
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
}

export interface NewConstructionFaqItem {
  q: string
  a: string
  linkHref?: string
  linkLabel?: string
}

export const NEW_CONSTRUCTION_ANSWER_CHUNK =
  'Right now across North Idaho, brand-new construction starts at $375,556 for single-level Post Falls twin homes, $414,990 for detached single-family homes at Crown Reserve, and $449,995 for in-town Coeur d’Alene 2-car-garage condos at Pinewood — stretching up to $756,500 Rathdrum RV Super-Bay ranchers and $1.46M turnkey Hayden shop estates. Because advertised base prices rarely include rear sod, sprinklers, or fencing, I audit true move-in totals across all five towns below.'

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
    label: 'All 12 Audited Specs & Enclaves',
    sub: '$375.6K to $1.46M',
  },
  {
    key: 'under-450k',
    label: 'Under $450K Entry & In-Town',
    sub: 'Crown Reserve, twins & CdA condos',
  },
  {
    key: 'single-level',
    label: 'Single-Level Ranch & 55+',
    sub: 'All-ages ranchers & Trutina',
  },
  {
    key: 'family-4-5-bed',
    label: '4–5+ Bed & Flex-Office Plans',
    sub: '1,587 to 3,870 sq ft layouts',
  },
  {
    key: 'crew-cab-3car-shop',
    label: 'Crew-Cab Truck / 3-Car / Shop',
    sub: '22’7"+ bays & shop-ready lots',
  },
] as const

const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!
const videoGrandMill = getVideoBySlug('dr-horton-grand-mill-spokane-river-cda-tour')!
const videoPinewoodSapphire = getVideoBySlug('dr-horton-pinewood-sapphire-4bed-2car-cda-tour')!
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
    id: 'dr-horton-grand-mill-spokane-river-cda',
    folio: '02',
    listingStatus: 'active',
    title: "D.R. Horton at Grand Mill · Spokane River & Centennial Trail",
    subtitle:
      'Emerald Series® Waterfront-Corridor Residences w/ Warm Natural-Oak Double-Oven Kitchen, 3-Sided Glass Fireplace, Direct Paved Bike Trail & River Beach',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    corridorAnchor: 'Mill River / River Mill Spokane River Corridor · Direct Paved Centennial Trail & Community Beach',
    postalCode: '83814',
    streetAddress: '3232 & 3276 N. Grandmill Ln',
    mlsNumber: 'MLS #26-3695 & #26-3690',
    builderLabel: 'D.R. Horton · Emerald Series® Luxury Condominium',
    priceLabel: '$639,995 – $799,995',
    priceSub: 'Ash Plan $639,995 (#26-3695) · Onyx Spec $799,995 (#26-3690)',
    verificationStamp: 'Photographed on Site: Dec 11, 2026',
    yardFenceStat: { value: 'River Beach HOA', sub: 'Beach, park, snow, water/sewer' },
    garageTruckStat: { value: '2-Car Rear-Entry', sub: 'Clean trail-facing streetscape' },
    floorplanLotStat: { value: '1,953–2,166 sf', sub: '4 bd / 3.5 ba + den & deck' },
    incentiveStat: { value: 'Double Ovens + A/C', sub: '10’ ceilings & 3-sided hearth' },
    filters: ['family-4-5-bed'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Directly on the paved River Mill / Centennial Trail — bike straight from DOMA Coffee into Downtown CdA',
      },
      {
        status: 'pass',
        label: '✓ Private Spokane River beach & park access w/ navigable water connection straight into glacier-carved Lake CdA',
      },
      {
        status: 'pass',
        label: '✓ Emerald Series® gourmet oak kitchen w/ double wall ovens, 3-sided fireplace, 1st-floor guest suite & covered deck',
      },
    ],
    oneLineTakeaway:
      'Sits directly on the paved Spokane River trail linking River Mill and Riverstone all the way into Downtown Coeur d’Alene — Shirin and Mark have biked this exact paved stretch many times from DOMA Coffee Roasting Company straight into Downtown CdA — while neighborhood riverfront beach access puts paddleboarding, canoeing, picnicking, and boating into glacier-carved Lake Coeur d’Alene right outside your front door.',
    expandedDetails: [
      {
        label: 'First-Hand Paved Trail & Spokane River Beach Lifestyle',
        text: 'A paved multi-use bike and walking trail borders the front lawns, giving effortless car-free rides east through Riverstone into Downtown Coeur d’Alene or west toward DOMA Coffee Roasting Company. Steps away, the Grand Mill neighborhood riverfront park, sandy beach, and sand volleyball courts open directly onto the Spokane River — calm water for sunbathing, paddleboarding, canoeing, and jet skiing that flows straight into thousands-of-years-old, glacier-carved Lake Coeur d’Alene.',
      },
      {
        label: 'Photographed Onyx Plan ($799,995 · 2,166 Sq Ft) vs. Ash Plan ($639,995 · 1,953 Sq Ft)',
        text: 'Photographed on site Dec 11, 2026: the 3-story Onyx layout (e.g., 3276 N. Grandmill Ln #101, MLS #26-3690 at $799,995) features a ground-level en-suite guest bedroom + rear-entry 2-car garage; a 10-ft-ceiling second floor with ceiling-height natural-oak cabinetry, stainless double wall ovens, 5-burner gas cooktop, walk-in corner pantry, oversized quartz island, 3-sided matte-black glass fireplace, private office, and covered shiplap balcony; plus three upstairs bedrooms. The companion 1,953 sq ft 4-bed / 3.5-bath Ash plan starts at $639,995 (3232 N. Grandmill Ln #103, MLS #26-3695).',
      },
      {
        label: 'Condominium Platting & Lock-and-Leave HOA Scope',
        text: 'Platted as residential condominiums under the Grand Mill Owners Association; monthly dues cover exterior grounds maintenance, winter snow removal, water, sewer, and private Spokane River beach/park upkeep — verify current monthly fee schedule and short- or long-term rental rules in recorded CC&Rs before touring.',
      },
    ],
    courtesyAttribution:
      'Built by D.R. Horton · Active Grand Mill MLS listings (including 3232 N. Grandmill Ln #103, MLS #26-3695 & 3276 N. Grandmill Ln #101, MLS #26-3690) courtesy of Lilia Sandberg, DRH Realty Company, Inc.',
    photos: [
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/01-grand-mill-emerald-series-three-story-exterior-architecture.webp',
        alt: 'Three-story charcoal and gray board-and-batten Emerald Series architecture with covered balconies at D.R. Horton Grand Mill in Coeur d’Alene, Idaho',
        caption: 'Grand Mill Emerald Series® 3-story architecture w/ covered second-level balconies & brick-accented entries',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/02-grand-mill-paved-centennial-river-mill-bike-trail-frontage.webp',
        alt: 'Paved River Mill and Centennial bike and walking trail running directly alongside the front lawns at Grand Mill in Coeur d’Alene',
        caption: 'Direct paved trail frontage — bike east through Riverstone to Downtown CdA or west to DOMA Coffee',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/03-grand-mill-spokane-river-beach-park-water-access.webp',
        alt: 'Neighborhood Spokane River park shoreline and beach steps from Grand Mill with forested North Idaho mountains and direct water access to Lake Coeur d’Alene',
        caption: 'Neighborhood Spokane River beach & park — paddleboard, canoe, sunbathe, or boat straight into Lake Coeur d’Alene',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/04-grand-mill-natural-oak-gourmet-kitchen-double-ovens-island.webp',
        alt: 'Warm natural-oak gourmet kitchen inside D.R. Horton Grand Mill featuring ceiling-height cabinetry, stainless double wall ovens, and oversized white quartz island',
        caption: 'Emerald Series® warm natural-oak gourmet kitchen w/ built-in double wall ovens & 4-stool quartz island',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/05-grand-mill-three-sided-matte-black-glass-fireplace-living.webp',
        alt: 'Ten-foot-ceiling main living and dining level at Grand Mill anchored by a floor-to-ceiling matte-black column and three-sided glass fireplace',
        caption: '10-ft main living & dining floor anchored by a 3-sided matte-black glass fireplace',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/06-grand-mill-kitchen-gas-cooktop-quartz-island-windows.webp',
        alt: 'Five-burner stainless gas cooktop, quartz countertops, natural-oak cabinets, and bright triple window bank in the Grand Mill kitchen',
        caption: '5-burner stainless gas cooktop, quartz prep counters & triple window bank flooding the kitchen with daylight',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/07-grand-mill-open-dining-room-and-great-room.webp',
        alt: 'Dedicated dining space between the quartz kitchen island and sunlit living lounge with ductless mini-split climate control at Grand Mill',
        caption: 'Open dining & great-room entertaining level w/ central A/C plus supplemental ductless mini-split comfort',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/08-grand-mill-covered-second-floor-balcony-deck.webp',
        alt: 'Covered second-floor outdoor balcony finished in deep navy shiplap siding off the main living level at Grand Mill',
        caption: 'Private covered second-story outdoor lounging deck right off the main living level',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/09-grand-mill-primary-bedroom-suite-vertical-shiplap.webp',
        alt: 'Third-floor primary bedroom suite at Grand Mill featuring dark vertical board-and-batten accent wall and walk-in closet',
        caption: 'Third-floor primary suite w/ vertical board-and-batten feature wall & walk-in closet',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/10-grand-mill-primary-spa-bath-dual-oak-quartz-vanity.webp',
        alt: 'Primary en-suite bathroom at Grand Mill with natural-oak nine-drawer dual quartz vanity, matte-black hardware, and glass walk-in shower',
        caption: 'Primary spa bath w/ natural-oak 9-drawer dual quartz vanity, matte-black fixtures & frameless glass shower',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/11-grand-mill-first-floor-guest-suite-wake-at-the-lake.webp',
        alt: 'First-floor private guest bedroom suite with corner windows on the entry level of D.R. Horton Grand Mill in Coeur d’Alene',
        caption: 'Ground-level private en-suite bedroom — ideal for guests or main-level separation',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/grand-mill-spokane-river/12-grand-mill-fourth-bedroom-bunk-room-no-wake-zone.webp',
        alt: 'Upstairs fourth bedroom staged with custom wood bunks and dual windows at Grand Mill on the Spokane River corridor',
        caption: 'Fourth upstairs bedroom offering flexible bunk, studio, or secondary office space',
        width: 2400,
        height: 1600,
      },
    ],
    video: {
      slug: videoGrandMill.slug,
      embedUrl: videoGrandMill.embedUrl,
      watchUrl: videoGrandMill.contentUrl,
      thumbnail: videoGrandMill.thumbnail,
      title: videoGrandMill.title,
      durationLabel: '2m 31s · 1080p 60fps Interior & Spokane River Beach Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-263690-3276-n-grandmill-ln-101-coeur-d-alene-ID-83814',
    idxLabel: 'View Onyx MLS Spec ($799,995)',
    guideHref: '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders#grand-mill-spokane-river',
    guideLabel: "CdA New Construction & Grand Mill Guide",
    secondaryGuideHref: '/areas/coeur-dalene-idaho',
    secondaryGuideLabel: "Coeur d'Alene Neighborhood Hub",
  },
  {
    id: 'dr-horton-pinewood-sapphire-plan-cda',
    folio: '03',
    listingStatus: 'active',
    title: "D.R. Horton at Pinewood · Sapphire Plan (Downtown & Midtown Border)",
    subtitle:
      'Photographed 4-Bed, 1,587 Sq Ft In-Town CdA Residence w/ White Shaker Quartz Kitchen, Slate-Blue Shiplap Primary, Entry Office & 2-Car Garage',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    corridorAnchor: "Downtown & Midtown Coeur d'Alene Border · Off Northwest Blvd & Emma Ave (<2 Mi to Lake CdA)",
    postalCode: '83814',
    streetAddress: '1129 W. Pinewood Loop (Model at 1740 N. Pinewood Ct)',
    mlsNumber: 'MLS #26-10113',
    builderLabel: 'D.R. Horton · Tradition Series™ Condominium',
    priceLabel: 'From $449,995 · $529,995 Spec',
    priceSub: 'Community Mid-$400Ks+ · Sapphire MLS #26-10113',
    verificationStamp: 'Photographed on Site: Dec 11, 2026',
    yardFenceStat: { value: 'Lock-&-Leave HOA', sub: 'Snow, grounds, water/sewer/trash' },
    garageTruckStat: { value: '2-Car Attached', sub: 'Private rear garage court' },
    floorplanLotStat: { value: '1,587 Sq Ft', sub: '4 bd / 2.5–3 ba · 3-story' },
    incentiveStat: { value: 'A/C + Quartz Incl.', sub: 'Whirlpool gas + Smart Home' },
    filters: ['under-450k', 'family-4-5-bed'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Borders BOTH Downtown CdA & Midtown CdA — walkable/bikeable to dining, coffee, wine bars & Lake CdA',
      },
      {
        status: 'pass',
        label: '✓ 4 true bedrooms (incl. ground-floor private office/flex room) + attached 2-car garage well below CdA’s $601K median',
      },
      {
        status: 'pass',
        label: '✓ HOA covers snow removal, grounds, water, sewer & trash + central A/C, quartz & stainless gas range included',
      },
    ],
    oneLineTakeaway:
      'Brand-new 4-bedroom construction with an attached 2-car garage on the exact border of Downtown and Midtown Coeur d’Alene is virtually nonexistent below the city’s $601,000 median — making Pinewood’s Sapphire layout ($529,995 active QMI inside a mid-$400Ks community) a standout in-town equity play for walkable living, remote work, commuting, or long-term investment.',
    expandedDetails: [
      {
        label: 'Walkable & Bikeable Downtown + Midtown CdA Position',
        text: 'Tucked off Northwest Boulevard and Emma Avenue less than two miles from Sherman Avenue and Lake Coeur d’Alene (and under a mile from Riverstone), Pinewood sits right where Downtown CdA and Midtown CdA meet — putting local coffee shops, restaurants, breweries, wine bars, boutiques, and lakefront trails within an easy walk or bike ride.',
      },
      {
        label: 'Sapphire 4-Bedroom Floor-Plan Audit (1,587 Sq Ft)',
        text: 'Ground floor pairs an attached 2-car garage with a secluded fourth bedroom or closed-door home office off the foyer. The sunlit second floor opens end-to-end across a white Shaker kitchen with quartz center island, walk-in pantry, Whirlpool 5-burner stainless gas range, dining room, and living lounge. The third floor houses the slate-blue shiplap primary suite (walk-in closet + walk-in shower) alongside two additional bedrooms and full hall bath.',
      },
      {
        label: 'Stop-Renting Math, Inclusions & HOA Coverage',
        text: 'Includes quartz countertops, soft-close Shaker cabinetry, Mohawk laminate flooring, high-efficiency gas heat, central A/C, James Hardie fiber-cement siding, and Home is Connected® smart-home hardware. Pinewood Owners Assn covers snow removal, grounds maintenance, water, sewer, and trash — confirm current monthly dues and investor leasing rules in writing before contract.',
      },
    ],
    courtesyAttribution:
      'Built by D.R. Horton · Active Pinewood MLS listings (including 1129 W. Pinewood Loop, MLS #26-10113) courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    photos: [
      {
        src: '/images/new-construction-directory/pinewood-unit-1/01-pinewood-sapphire-exterior-board-and-batten-2car-garages.webp',
        alt: 'Three-story white and charcoal board-and-batten exterior row with private two-car garages beneath Ponderosa pines at D.R. Horton Pinewood in Coeur d’Alene',
        caption: 'Pinewood 3-story board-and-batten exterior & private 2-car garage court on CdA’s Downtown/Midtown border',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/02-pinewood-sapphire-white-shaker-kitchen-quartz-island.webp',
        alt: 'White Shaker kitchen with white quartz center island, Whirlpool stainless appliances, and walk-in pantry inside the Sapphire Plan at Pinewood in Coeur d’Alene',
        caption: 'Included white quartz center island, soft-close Shaker cabinetry, Whirlpool stainless suite & pantry',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/03-pinewood-sapphire-sunlit-second-floor-living-room.webp',
        alt: 'Sunlit second-floor living room with oversized picture windows, slate accent wall, and wood-look laminate flooring in the Pinewood Sapphire Plan',
        caption: 'Bright second-level living room w/ oversized triple-pane windows & Mohawk wood-look laminate flooring',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/04-pinewood-sapphire-open-concept-living-dining-kitchen.webp',
        alt: 'Full open-concept second-floor sightline connecting the living room, dining table, and white quartz kitchen inside Pinewood Sapphire Plan',
        caption: 'End-to-end open second-floor flow connecting living lounge, 6-seat dining space & quartz kitchen',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/05-pinewood-sapphire-quartz-island-drawer-storage-dining.webp',
        alt: 'White quartz kitchen island with deep drawer banks and cabinet storage overlooking the dining and living rooms at Pinewood',
        caption: 'Deep island drawer banks & cabinet storage overlooking the main entertaining floor',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/06-pinewood-sapphire-whirlpool-stainless-gas-range-quartz.webp',
        alt: 'Whirlpool five-burner stainless steel gas range, white quartz counters, and subway tile backsplash included at D.R. Horton Pinewood',
        caption: 'Included Whirlpool 5-burner stainless gas range, quartz counters & subway tile backsplash',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/07-pinewood-sapphire-undermount-stainless-sink-window.webp',
        alt: 'Deep single-basin stainless undermount kitchen sink beneath a bright exterior window at D.R. Horton Pinewood in Coeur d’Alene',
        caption: 'Deep single-basin stainless undermount sink & natural daylight over the prep counter',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/08-pinewood-sapphire-slate-blue-shiplap-primary-suite.webp',
        alt: 'Third-floor primary bedroom suite with slate-blue vertical shiplap accent wall and dual windows in the Sapphire Plan at Pinewood',
        caption: 'Third-floor primary bedroom suite featuring a slate-blue vertical shiplap accent wall',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/09-pinewood-sapphire-primary-ensuite-quartz-vanity-shower.webp',
        alt: 'Primary en-suite bathroom with quartz vanity countertop, white Shaker cabinets, and walk-in glass shower at Pinewood',
        caption: 'Primary en-suite bath w/ quartz vanity, Shaker storage & glass walk-in shower',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/10-pinewood-sapphire-third-floor-secondary-bedroom.webp',
        alt: 'Bright upstairs secondary bedroom with wide picture window inside the four-bedroom Sapphire Plan at Pinewood',
        caption: 'Upstairs Bedroom #2 with wide picture window overlooking Coeur d’Alene',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/11-pinewood-sapphire-corner-third-bedroom-natural-light.webp',
        alt: 'Corner upstairs third bedroom with dual-wall windows and natural daylight in the Sapphire Plan at Pinewood',
        caption: 'Corner upstairs Bedroom #3 w/ dual-wall windows & natural light',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-1/12-pinewood-sapphire-ground-floor-office-fourth-bedroom.webp',
        alt: 'Entry-level fourth bedroom staged as a private work-from-home office on the ground floor of the Pinewood Sapphire Plan',
        caption: 'Ground-floor Bedroom #4 / private home office separated from the upper living levels',
        width: 1600,
        height: 2400,
      },
    ],
    video: {
      slug: videoPinewoodSapphire.slug,
      embedUrl: videoPinewoodSapphire.embedUrl,
      watchUrl: videoPinewoodSapphire.contentUrl,
      thumbnail: videoPinewoodSapphire.thumbnail,
      title: videoPinewoodSapphire.title,
      durationLabel: '2m 05s · 1080p 60fps Interior Walkthrough',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2610113-1129-w-pinewood-loop-coeur-d-alene-ID-83814',
    idxLabel: 'View Sapphire MLS Spec ($529,995)',
    guideHref: '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders#pinewood-midtown-downtown-border',
    guideLabel: 'CdA Pinewood vs. Grand Mill Guide',
    secondaryGuideHref: '/articles/how-much-do-homes-cost-coeur-dalene-idaho',
    secondaryGuideLabel: '2026 CdA Price Breakdown',
  },
  {
    id: 'dr-horton-pinewood-opal-plan-cda',
    folio: '04',
    listingStatus: 'active',
    title: "D.R. Horton at Pinewood · Opal Plan ($449,995 In-Town CdA Entry)",
    subtitle:
      'Photographed 3-Bed, 1,529 Sq Ft Mid-$400Ks Plan w/ Fluted Wood-Slat Living Wall, Espresso Shaker & Contrasting White Quartz Kitchen + 2-Car Garage',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    corridorAnchor: "Bordering Downtown CdA & Midtown CdA · Walk/Bike to Restaurants, Coffee, Breweries & Lake Amenities",
    postalCode: '83814',
    streetAddress: '1117 & 1123 W. Pinewood Loop (Model at 1736 N. Pinewood Ct)',
    mlsNumber: 'MLS #26-10112 & #26-10114',
    builderLabel: 'D.R. Horton · Tradition Series™ Condominium',
    priceLabel: '$449,995',
    priceSub: 'Active Mid-$400Ks Specs · MLS #26-10112 & #26-10114',
    verificationStamp: 'Photographed on Site: Dec 11, 2026',
    yardFenceStat: { value: 'Turnkey Exterior', sub: 'HOA snow, lawn, water/sewer/trash' },
    garageTruckStat: { value: '2-Car Attached', sub: 'Enclosed ground-level bay' },
    floorplanLotStat: { value: '1,529 Sq Ft', sub: '3 bd / 2.5–3 ba · 3-story' },
    incentiveStat: { value: '~$151K < Median', sub: 'Brand-new vs. $601K CdA median' },
    filters: ['under-450k'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Lowest-priced brand-new 2-car-garage construction inside Coeur d’Alene ($449,995 vs. $601K CdA median)',
      },
      {
        status: 'pass',
        label: '✓ Walk or bike straight into Downtown CdA & Midtown CdA for coffee shops, restaurants, wine bars & boutiques',
      },
      {
        status: 'pass',
        label: '✓ Contrasting espresso Shaker & white quartz kitchen, central A/C, gas range & snow-free lock-and-leave HOA',
      },
    ],
    oneLineTakeaway:
      'Priced ~$151,000 below Coeur d’Alene’s $601,000 median right on the Downtown and Midtown CdA border, the 1,529 sq ft Opal plan gives buyers ready to stop renting and build equity — as well as commuters and investors — a brand-new builder warranty, attached 2-car garage, central A/C, and zero winter snow-shoveling.',
    expandedDetails: [
      {
        label: 'Opal 3-Bedroom Layout & Designer Finish Palette (1,529 Sq Ft)',
        text: 'Photographed Dec 11, 2026: the Opal plan arranges an entry-level bedroom/den alongside the enclosed 2-car garage on floor one; a bright lengthwise second floor featuring a fluted natural vertical wood-slat living wall, dark espresso soft-close Shaker cabinetry, a contrasting white quartz center island with stainless undermount sink, Whirlpool 5-burner stainless gas range, and sunlit window dining nook; plus a private primary suite and secondary suite on floor three.',
      },
      {
        label: 'In-Town Equity, Commuter Access & Investment Fundamentals',
        text: 'Instead of paying high in-town Coeur d’Alene rent or buying a 1970s resale needing roof and HVAC replacement, buyers lock in new James Hardie siding, new gas heat + central A/C, builder structural warranty, and immediate access to Northwest Blvd, I-90 Exit 11 (~33–38 min to Spokane/GEG), Kootenai Health, Midtown, and Downtown CdA.',
      },
      {
        label: 'Active Quick-Move-In Units Verified on Coeur d’Alene MLS (Dec 11, 2026)',
        text: 'Active Opal specs start at $449,995 (1117 W. Pinewood Loop, MLS #26-10112 & 1123 W. Pinewood Loop, MLS #26-10114) up to $499,995 (1111 W. Pinewood Loop, MLS #26-10115). Reach out to Shirin before visiting the model desk to compare current DHI Mortgage rate buydowns and monthly HOA sheets.',
      },
    ],
    courtesyAttribution:
      'Built by D.R. Horton · Active Pinewood MLS listings (including 1117 & 1123 W. Pinewood Loop, MLS #26-10112 & #26-10114) courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    photos: [
      {
        src: '/images/new-construction-directory/pinewood-unit-2/01-pinewood-opal-exterior-architecture-welcome-monument.webp',
        alt: 'Three-story gray board-and-batten exterior, bike rack, and Welcome to Pinewood D.R. Horton monument sign in Coeur d’Alene, Idaho',
        caption: 'D.R. Horton Pinewood entry pocket park, bike rack & 3-story James Hardie exterior architecture in CdA',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/02-pinewood-opal-fluted-wood-living-espresso-quartz-kitchen.webp',
        alt: 'Open-concept main living floor inside the Pinewood Opal Plan with fluted natural wood-slat accent wall, espresso Shaker cabinetry, and white quartz island',
        caption: 'Sunlit Opal main floor pairing a fluted natural wood-slat accent wall w/ dark espresso & white quartz kitchen',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/03-pinewood-opal-contrasting-white-quartz-island-espresso.webp',
        alt: 'Contrasting white quartz kitchen island with dark espresso Shaker base cabinets, stainless dishwasher, and undermount sink at Pinewood',
        caption: 'Contrasting white quartz island w/ espresso Shaker drawers, stainless dishwasher & undermount sink',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/04-pinewood-opal-fluted-natural-wood-slat-accent-wall.webp',
        alt: 'Vertical fluted natural wood-slat feature wall in the living room beside floor-to-ceiling espresso pantry cabinetry in the Opal Plan',
        caption: 'Designer vertical fluted wood-slat living room wall beside tall espresso Shaker pantry storage',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/05-pinewood-opal-open-second-floor-kitchen-living-sightline.webp',
        alt: 'Front-to-back second-floor sightline from the dining window across the white quartz breakfast bar into the living room at Pinewood',
        caption: 'Full lengthwise sightline across the 1,529 sq ft Opal plan’s entertaining floor',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/06-pinewood-opal-living-room-triple-picture-windows.webp',
        alt: 'Living room lounge area framed by wide picture windows and recessed LED ceiling lighting in the Pinewood Opal Plan',
        caption: 'Living room seating zone framed by wide picture windows & recessed LED lighting',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/07-pinewood-opal-window-dining-nook-banquette.webp',
        alt: 'Bright dining nook with window exposure off the kitchen in the D.R. Horton Pinewood Opal Plan in Coeur d’Alene',
        caption: 'Sunlit dining nook tucked beside a wide exterior window off the kitchen',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/08-pinewood-opal-whirlpool-gas-range-espresso-shaker-cabinets.webp',
        alt: 'Whirlpool five-burner stainless steel gas range, microwave hood, espresso Shaker cabinetry, and tile backsplash at Pinewood',
        caption: 'Included Whirlpool 5-burner stainless gas range, microwave & crown-molded espresso Shaker cabinets',
        width: 1600,
        height: 2400,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/09-pinewood-opal-third-floor-primary-bedroom-suite.webp',
        alt: 'Third-floor primary bedroom suite with warm earth-tone mural accent wall and recessed lighting in the Opal Plan at Pinewood',
        caption: 'Upstairs primary bedroom suite w/ private en-suite bath & walk-in closet',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/10-pinewood-opal-covered-craftsman-entry-porch.webp',
        alt: 'Covered James Hardie lap-siding front entry porch with modern black Craftsman door at D.R. Horton Pinewood',
        caption: 'Covered James Hardie fiber-cement front entry porch w/ Craftsman glass-top door',
        width: 1600,
        height: 2400,
      },
      {
        src: '/images/new-construction-directory/pinewood-unit-2/11-pinewood-dr-horton-cda-community-welcome-sign.webp',
        alt: 'Welcome to Pinewood D.R. Horton community monument sign on the Downtown and Midtown Coeur d’Alene border',
        caption: 'Pinewood by D.R. Horton — walkable & bikeable to both Downtown CdA and Midtown CdA',
        width: 2400,
        height: 1600,
      },
    ],
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2610112-1117-w-pinewood-loop-coeur-d-alene-ID-83814',
    idxLabel: 'View $449,995 Opal MLS Listing',
    guideHref: '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders#pinewood-midtown-downtown-border',
    guideLabel: 'CdA $449.9K Pinewood Deep Dive',
    secondaryGuideHref: '/articles/first-time-home-buyer-north-idaho-idaho-housing-down-payment',
    secondaryGuideLabel: 'Stop-Renting & Financing Guide',
  },
  {
    id: 'hayden-homes-crown-reserve-post-falls',
    folio: '05',
    listingStatus: 'active',
    title: 'Hayden Homes at Crown Reserve · Post Falls',
    subtitle:
      'Post Falls’ Best-Value Detached Single-Family New Builds: 9 Floor Plans (6 Single-Level Ranchers + 2-Story Plans Up to 3,195 Sq Ft)',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'North-Central Post Falls · Off N Spokane St & Poleline Ave (~6–8 Min to I-90)',
    postalCode: '83854',
    builderLabel: 'Hayden Homes · Represented Locally by BHHS Jacklin Real Estate',
    priceLabel: 'From $414,990',
    priceSub: '1,323–3,195 sq ft · 9 Floor Plans & Quick Move-Ins',
    verificationStamp: 'Verified Floor-Plan Schedule: Dec 2026',
    yardFenceStat: { value: 'Front Landscaping', sub: 'Verify rear sod/fence per spec' },
    garageTruckStat: { value: '2- to 3-Car Bays', sub: 'Alley & front-entry layouts' },
    floorplanLotStat: { value: '1,323–3,195 sf', sub: '3–5 beds · 6 single-level plans' },
    incentiveStat: { value: '3.99% / $20K*', sub: 'Preferred-lender rate promos' },
    filters: ['under-450k', 'single-level', 'family-4-5-bed'],
    auditBadges: [
      {
        status: 'pass',
        label: '✓ Lowest-priced detached 3-bed single-family new builds in Post Falls ($414,990 Durham · $434,990 Jackson · $444,990 Edgewood)',
      },
      {
        status: 'pass',
        label: '✓ 6 single-level rancher layouts (1,323–2,046 sq ft) plus 2-story family plans up to 5 beds / 3,195 sq ft (Waterbrook)',
      },
      {
        status: 'info',
        label: '• Compare alley-accessed vs. front-entry garage lots and confirm per-spec rear sod, sprinklers & fencing in writing',
      },
    ],
    oneLineTakeaway:
      'While $375.6K twin homes and $404K–$420K cottages or townhomes share walls or compact 2-bedroom footprints, Hayden Homes at Crown Reserve ($414,990+) is Post Falls’ best-value detached 3-to-5 bedroom single-family community — pairing six single-level rancher options and flat ~40-inch prairie snow streets with builder rate buydowns that frequently beat the monthly payment on an older $395K resale.',
    expandedDetails: [
      {
        label: '9 Verified Floor Plans (6 Single-Level Ranchers + 2-Story Family Layouts)',
        text: 'Six single-level plans — The Durham (1,323 sq ft, from $414,990), The Edgewood (1,408 sq ft, from $444,990), The Hudson (1,574 sq ft), The Jackson (1,609 sq ft, from $434,990), The Orchard (1,800–1,979 sq ft, 3–4 beds), and The Snowbrush (2,046 sq ft) — sit alongside The Orchard Encore (2,258 sq ft bonus suite), 2-story Jordan (1,621 sq ft), and 5-bedroom Waterbrook (3,195 sq ft, from $564,990).',
      },
      {
        label: 'Alley-Load Streetscapes vs. Front-Entry Driveways',
        text: 'Entry plans like the Durham, Jackson, and Jordan tuck 2-car garages onto rear alleys so front porches face quiet sidewalks, whereas the Edgewood, Hudson, Orchard, Snowbrush, and Waterbrook offer traditional front-entry driveways (with 3-car garage configurations available on select plans and homesites).',
      },
      {
        label: 'Yard Inclusions & Dedicated Buyer Representation (Idaho Code § 54-2088)',
        text: 'Base elevations typically include front-yard landscaping while individual quick-move-in spec sheets vary on rear sod, sprinklers, perimeter fencing, and A/C. Connect with Shirin before Visit #1 for dedicated buyer-side representation — including Assigned Agency under Idaho Code § 54-2088 through BHHS Jacklin Real Estate — to review lot-specific inclusions and compare lender rate-buydown math.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse Live Post Falls 2025+ MLS Builds',
    guideHref: '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
    guideLabel: 'Hayden Homes Crown Reserve 9-Plan Guide',
    secondaryGuideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    secondaryGuideLabel: 'Compare Hayden vs. Lennar vs. Monogram',
  },
  {
    id: 'crown-reserve-three-builder-enclave',
    folio: '06',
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
    folio: '07',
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
    verificationStamp: 'Photographed on Site: Dec 14, 2026',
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
      'Before signing on a Greenstone floor plan, compare all three Post Falls neighborhoods side by side: the exact same 1,586 sq ft Springfield single-level blueprint shifts by $30,000 depending on whether you want 60 acres of mature Montrose parks, all-ages North Place flexibility, or Trutina’s 55+ Future Prairie Lodge (pool, gym, events & garden).',
    expandedDetails: [
      {
        label: 'North Place All-Ages ($404,000–$517,000)',
        text: 'Seven rear-alley single-level Cottage plans ($404K Hamilton 998 sq ft up to $459K Monterey 1,664 sq ft, plus two-story cottages to $504K) with HOA lawn & partial snow care, plus front-entry single-level ranchers ($517K Springfield).',
      },
      {
        label: 'Trutina at North Place 55+ ($415,000–$527,000)',
        text: 'Age-qualified HOPA 55+ enclave right next door offering 8 single-level Cottage and Springfield Rancher layouts, zero-step entry options, and the posted Future Prairie Lodge (pool, gym, events & community garden). Published $5,000 presale / $10,000 quick-move-in Cottage Promo.',
      },
      {
        label: 'Montrose Clearwater & Viking Towne Series ($450,641–$558,000)',
        text: 'Established central Post Falls park-and-trail master plan: Greenstone’s 7 front-entry Clearwater 3- and 4-bedroom plans ($497K–$558K, 1,586–2,338 sq ft) sit alongside Viking Construction’s $450,641 Cambridge 1,416 sq ft rancher spec.',
      },
    ],
    photos: [
      {
        src: '/images/trutina-north-place-post-falls/trutina-55-plus-cottage-row-picket-fences-plowed-walkway.webp',
        alt: 'Row of four single-level Greenstone Cottage Collection homes at Trutina at North Place 55+ in Post Falls with white picket fences and a freshly cleared winter sidewalk',
        caption: 'Photographed Dec 14, 2026: Greenstone Cottage Collection row w/ white picket fences & cleared concrete sidewalk at Trutina / North Place',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-future-prairie-lodge-pool-gym-garden-sign.webp',
        alt: 'On-site Trutina at North Place sign announcing the Future Site of Prairie Lodge with Pool, Gym, Events, Garden, and More in Post Falls',
        caption: 'On-site Trutina 55+ sign announcing the Future Site of Prairie Lodge: Pool, Gym, Events & Community Garden',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-rear-alley-garages-winter-plowed-aprons.webp',
        alt: 'Plowed rear asphalt alley and cleared concrete driveway aprons across rear-entry two-car Greenstone cottage garages in Post Falls',
        caption: 'Rear-alley 2-car Cottage Collection garages showing plowed winter asphalt lane & cleared concrete aprons',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/greenstone-zero-step-covered-front-porch-threshold.webp',
        alt: 'Flush zero-step concrete grading from the front walkway across a covered Craftsman front porch to the entry door on a Greenstone cottage in Post Falls',
        caption: 'Flush zero-step concrete porch grading from front sidewalk directly to the covered entry threshold',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/north-place-single-level-rancher-three-car-garage.webp',
        alt: 'Charcoal single-level rancher at North Place in Post Falls featuring a three-car front-entry garage and cleared winter driveway',
        caption: 'Street-facing single-level rancher at North Place featuring a 3-car front-entry garage & flat prairie driveway',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/north-place-two-car-front-entry-single-level-rancher.webp',
        alt: 'Front-entry two-car single-level Greenstone rancher at North Place in Post Falls with covered porch and cleared winter driveway',
        caption: 'Front-entry 2-car single-level Greenstone rancher in North Place w/ covered porch & cleared concrete approach',
        width: 2400,
        height: 1350,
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
    folio: '08',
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
    folio: '09',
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
    folio: '10',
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
    folio: '11',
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
    folio: '12',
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
    id: 'builder-dr-horton',
    builder: 'D.R. Horton (Tradition & Emerald Series®)',
    activeCitiesAndCommunities:
      "Coeur d'Alene (Pinewood on Downtown/Midtown border; Grand Mill on Spokane River & Centennial Trail)",
    verifiedPriceBand: '$449,995–$574,995 (Pinewood) · $639,995–$799,995 (Grand Mill)',
    yardFenceAndGarageAudit:
      '2-car garages, quartz, stainless gas appliances & central A/C included; condo HOAs cover snow, grounds, water/sewer (+ private Spokane River beach at Grand Mill).',
    publishedIncentiveCheck: 'Ask Shirin before visiting to compare DHI Mortgage QMI rate buydowns & active lot sheets (photographed Dec 11, 2026)',
    guideHref: '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders',
    guideLabel: 'D.R. Horton CdA Pinewood & Grand Mill Guide',
  },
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
    guideHref: '/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide',
    guideLabel: 'Hayden Homes Crown Reserve Guide',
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
    guideHref: '/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide',
    guideLabel: 'Architerra Foxtail, Parkllyn & Trails Guide',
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
    active2025PlusSnapshot: '$375,556 twin homes & $414,990 detached SFH to $1.0M+ Parkllyn specs',
    primaryBuildersAndPockets:
      '10 active pockets: Crown Reserve (Hayden, Lennar, Monogram), North Place & Trutina 55+ (Greenstone, Viking), Montrose, Foxtail & The Parkllyn (Architerra), Millworx, Wildflower Meadows & Millsap Landing',
    outTheDoorWatchOut:
      'Rear sod, irrigation, fencing & blinds can add $20K–$35K+ to base prices; connect before Visit #1 at each builder desk',
    specialtyFit:
      'Trutina 55+ zero-step cottages, Monogram 32-ft RV bays, Millsap tall RV bays & fast 25-min Spokane I-90 commute',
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
    active2025PlusSnapshot: '$539,999+ Thayer Farms North to $756,500 RV Super-Bay ranchers',
    primaryBuildersAndPockets:
      'Monogram Homes at Thayer Farms North (24×32×12 shop option), Atlas Building Group at Trossicks (tape-measured 44’2" RV Super-Bay at $756.5K), Radiant Lake & prairie acreage custom builds',
    outTheDoorWatchOut:
      'Confirm city sewer vs. 10-acre Rathdrum Prairie Aquifer septic rules and Lakeland #272 school parcel boundaries',
    specialtyFit:
      '22’7" Crew-Cab 2-car bays, 44’2" pull-through RV Super-Bays (13’11" door), and financed 24×32×12 detached shops',
    idxHref: IDX_NEW_CONSTRUCTION_RATHDRUM,
    idxLabel: 'Browse Rathdrum 2025+ New Builds',
    guideHref: '/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide',
    guideLabel: 'Rathdrum New Construction & RV-Bay Guide',
  },
  {
    id: 'hayden-new-build-corridor',
    city: 'Hayden',
    placeKey: 'hayden',
    verificationStamp: '23 Active/Soon 2025+ Listings',
    active2025PlusSnapshot: '$549,000+ infill · $579K Honeysuckle Glade to $1.46M Wyoming Estates',
    primaryBuildersAndPockets:
      'Timbered Ridge Homes at Honeysuckle Glade ($579K + $10K Phase 1 promo), West Cliff Homes at Wyoming Estates ($1.44M–$1.46M w/ heated RV shops), and north/west US-95 custom infill',
    outTheDoorWatchOut:
      'Separate compact 0.10-ac patio-lot infill (zero RV parking) from 0.27-ac+ shop-capable lots; verify CdA #271 vs. Lakeland #272 school line',
    specialtyFit:
      'Main-floor-primary Craftsman infill near Hayden Lake + turnkey 3-car + 35’0" heated/cooled 50A detached RV shops',
    idxHref: IDX_NEW_CONSTRUCTION_HAYDEN,
    idxLabel: '23 Live Hayden 2025+ New Builds',
    guideHref: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide',
    guideLabel: 'Honeysuckle Glade Hayden Guide',
  },
  {
    id: 'coeur-dalene-new-build-corridor',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    verificationStamp: '57 Live 2025+ Listings (24 Condos)',
    active2025PlusSnapshot:
      '$449,995 in-town Pinewood condos & $639,995–$799,995 Grand Mill to custom waterfront',
    primaryBuildersAndPockets:
      'D.R. Horton at Pinewood (Downtown/Midtown border, $449,995+) & Grand Mill (Spokane River beach + Centennial Trail, $639,995–$799,995), Architerra at The Trails & The Enclave, Monarch Custom Homes & Riverstone/Bellerive infill',
    outTheDoorWatchOut:
      'Verify condominium HOA coverage (Pinewood & Grand Mill include snow, grounds, water & sewer) vs. single-family lot premiums and strict outbuilding bans',
    specialtyFit:
      'Lock-and-leave HOA snow/grounds care, walkable Downtown/Midtown & Centennial Trail condos, and gated Enclave luxury ranches',
    idxHref: IDX_NEW_CONSTRUCTION_COEUR_DALENE,
    idxLabel: "57 Live Coeur d'Alene 2025+ Builds",
    guideHref: '/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders',
    guideLabel: "Coeur d'Alene New Construction Guide",
  },
  {
    id: 'sandpoint-new-build-corridor',
    city: 'Sandpoint',
    placeKey: 'sandpoint',
    verificationStamp: 'Mountain, Lake & Bonner Acreage',
    active2025PlusSnapshot: 'In-town Sandpoint & Dover Bay specs to Sagle acreage & Schweitzer ski builds',
    primaryBuildersAndPockets:
      'In-town Sandpoint & Ponderay residential infill, Dover Bay waterfront/trail communities, Schweitzer Mountain ski builds, and Simplicity / regional custom builders on Bonner County acreage',
    outTheDoorWatchOut:
      '~60–65 in. valley snow (~300 in. at Schweitzer) requires engineered roof snow-load verification; unincorporated Bonner County uses Building Location Permits (BLPs) + State DOPL trades inspections',
    specialtyFit:
      'Heavy-snow gable-entry boat/RV barns on 1–10+ ac Sagle acreage & Dover Bay / Lake Pend Oreille resort living',
    idxHref: IDX_NEW_CONSTRUCTION_SANDPOINT,
    idxLabel: 'Browse Sandpoint 2025+ New Builds',
    guideHref: '/areas/sandpoint-idaho',
    guideLabel: 'Sandpoint & Bonner Guide',
  },
] as const

export const NEW_CONSTRUCTION_FAQS: readonly NewConstructionFaqItem[] = [
  {
    q: 'Why does checking “New Construction” on home-search sites miss so many new homes in North Idaho?',
    a: 'On most public home-search sites, clicking the “New Construction” checkbox brings back almost nothing — because local listing agents often leave that optional box unchecked when entering a brand-new home into the Coeur d’Alene MLS. Searching instead for homes built in 2025 or newer immediately uncovers 37 active new builds in Post Falls and 23 in Hayden. That’s why every search button here is already set to 2025+ homes for you.',
  },
  {
    q: 'What do North Idaho builders leave out of their advertised base price?',
    a: 'Most production base prices exclude backyard sod, rear sprinklers, perimeter fencing, window blinds, and refrigerators — items that easily add $20,000 to $35,000+ after closing. By contrast, pockets like Monogram Homes’ Park Enclave at Crown Reserve ($559,999+) bundle full front-and-rear landscaping and white vinyl fencing upfront. Before you tour, I pull the exact lot inclusion sheet so you can compare true move-in totals.',
    linkHref: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
    linkLabel: 'See My Full Sod, Fence & Base-Price Breakdown',
  },
  {
    q: 'Will a full-size Crew-Cab pickup truck fit inside a standard North Idaho new-construction 2-car garage?',
    a: 'Never assume it fits without a real tape measure. A short-bed Crew-Cab pickup like a 19 ft 4 in Silverado leaves almost zero walk-around room inside a standard 19.5- to 20-foot production bay once drywall and door tracks go up. When I measured 11530 N. Woolridge Way in Rathdrum, its 2-car bay gave 22 ft 7 in of clear depth — and I happily measure any home you shortlist.',
  },
  {
    q: 'Why should I connect with a dedicated buyer’s agent before visiting a North Idaho model home on Visit #1?',
    a: 'Under Idaho Code § 54-2085, the sales agents staffing a model home represent the builder, and most builders require your buyer’s agent to introduce or accompany you on your very first visit. Reaching out to me beforehand — including under Assigned Agency (Idaho Code § 54-2088) on BHHS Jacklin-listed communities — puts a dedicated advocate on your side for lot selection, finished-cost math, rate-buydown comparisons, and independent inspections.',
    linkHref: '/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes',
    linkLabel: 'Read My Visit #1, Contracts & Buyer Protection Guide',
  },
  {
    q: 'What is the lowest-priced new construction home in North Idaho right now?',
    a: 'As of December 2026, brand-new homeownership in North Idaho starts at $375,556 in Post Falls for Viking Construction’s single-level Riverview Twin Homes at Wildflower Meadows. If you want zero shared walls, Greenstone’s North Place cottages start at $404,000, Hayden Homes’ detached 3-bedroom ranchers at Crown Reserve start at $414,990, and D.R. Horton’s 2-car-garage Pinewood condos inside Coeur d’Alene city limits start at $449,995.',
    linkHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    linkLabel: 'Compare Every Sub-$425K North Idaho New Build',
  },
  {
    q: 'Are builder rate buydowns better than negotiating a price cut on a completed spec home?',
    a: 'On completed move-in-ready homes, builders strongly prefer funding permanent 30-year mortgage-rate buydowns or $5,000 to $20,000 closing credits rather than cutting face price, which protects appraisal comps across the rest of the neighborhood. For example, a builder-paid rate buydown into the low-to-mid-5% range often cuts your monthly payment more than twice as much as a $15,000 price drop — though I always help you compare independent lender APRs too.',
    linkHref: '/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide',
    linkLabel: 'See Side-by-Side Monthly Payment & Buydown Math',
  },
  {
    q: 'Do I still need an independent home inspection and radon test on a brand-new home in Kootenai or Bonner County?',
    a: 'Yes — city and county inspectors only check minimum code in brief visits, and unincorporated Bonner County issues Building Location Permits without county structural framing inspections. My buyers’ independent pre-closing inspectors routinely catch roof-flashing gaps, attic insulation voids, or grading issues while the builder must fix them free. Because Kootenai and Bonner Counties sit in EPA Radon Zone 1, I also recommend testing indoor radon before closing.',
  },
  {
    q: 'Should I buy a move-in-ready spec home or build from dirt through a North Idaho winter?',
    a: 'If you want keys within 30 to 45 days and the strongest builder rate buydowns, a completed or near-complete quick-move-in spec home almost always wins. Starting from dirt typically takes 6 to 9 months — and winter freeze cycles between November and March can pause excavation or exterior concrete pours unless the foundation is already in. I help you weigh standing-spec incentives against picking your own lot from scratch.',
  },
  {
    q: 'Why do Year-2 property taxes and mortgage escrow often jump on a brand-new North Idaho home?',
    a: 'In Year 1, lenders often estimate monthly tax escrow off the unimproved dirt-lot value, then Idaho assesses pro-rated occupancy tax on the finished home from your move-in date under Idaho Code § 63-317 — causing a Year-2 escrow catch-up shock if nobody warned you. I make sure your lender estimates full improved taxes upfront and remind you to file Idaho’s $125,000 Homeowner’s Exemption (Idaho Code § 63-602G) right after closing.',
    linkHref: '/articles/idaho-homestead-exemption-two-exemptions-explained',
    linkLabel: 'Read My Idaho $125,000 Homeowner’s Exemption Guide',
  },
  {
    q: 'What does a typical North Idaho builder warranty cover, and why schedule an 11-month inspection?',
    a: 'While exact terms are set by each builder’s written contract, many North Idaho builders follow a 1-2-10 structure: 1 year on workmanship and finishes, 2 years on plumbing, electrical, and HVAC systems, and 10 years on major structural framing. I always tell my clients to hire an independent inspector — and run a winter EPA Zone 1 radon check — at Month 11 so settled drywall, flashing, or drainage items get fixed before Year 1 expires.',
    linkHref: '/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes',
    linkLabel: 'Read My Pre-Drywall, Final & 11-Month Inspection Checklist',
  },
  {
    q: 'How can I buy North Idaho new construction if I’m relocating or need to sell my current home first?',
    a: 'It comes down to matching the build stage to your home-sale timeline. Most builders decline unlisted home-sale contingencies on completed quick-move-in specs, whereas a home that is 90 to 150 days from completion — or a dirt-start lot — often gives you breathing room to list and close out of state. Before you fly into Spokane, I film unedited street, garage, and lot walkthrough videos so you can narrow your top choices from home.',
  },
] as const

export const NEW_CONSTRUCTION_SOURCES: readonly { label: string; url: string }[] = [
  {
    label:
      'On-site photography & floor-plan audit of D.R. Horton at Pinewood, W. Pinewood Loop / 1740 N. Pinewood Ct, Coeur d’Alene, ID 83814 (Opal 1,529 sq ft & Sapphire 1,587 sq ft plans from $449,995–$574,995; MLS #26-10112, #26-10113 & #26-10114 listing courtesy of Felix Oleynik & Dan Carpenter, BHHS Jacklin Real Estate; photographed Dec 11, 2026)',
    url: 'https://www.drhorton.com/idaho/northern-idaho/coeur-dalene/pinewood',
  },
  {
    label:
      'On-site photography, riverfront beach & Centennial Trail audit of D.R. Horton at Grand Mill, 3232–3276 N. Grandmill Ln, Coeur d’Alene, ID 83814 (Emerald Series® Ash 1,953 sq ft & Onyx 2,166 sq ft plans from $639,995–$799,995; MLS #26-3695 & #26-3690 listing courtesy of Lilia Sandberg, DRH Realty Company, Inc.; photographed Dec 11, 2026)',
    url: 'https://www.drhorton.com/idaho/northern-idaho/coeur-dalene/grand-mill',
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate — Coeur d’Alene Year Built 2025+ Condominiums Active & Coming Soon inventory (24 live listings from $449,995 at Pinewood to $799,995+ at Grand Mill; checked Dec 11, 2026)',
    url: IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE,
  },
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
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate — Post Falls Year Built 2025+ Active & Coming Soon inventory (37 listings from $375,556 to $2,589,000; checked Nov 23, 2026)',
    url: IDX_NEW_CONSTRUCTION_POST_FALLS,
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate — Hayden Year Built 2025+ Active & Coming Soon inventory (23 listings starting at $549,000, including Honeysuckle Glade MLS #26-5886 courtesy of Nicole Tripp, Windermere/Coeur d’Alene Realty Inc. & MLS #26-9250 courtesy of Chad Salsbury, Windermere/Hayden, LLC; checked Dec 2, 2026)',
    url: IDX_NEW_CONSTRUCTION_HAYDEN,
  },
  {
    label:
      'Greenstone Homes — Published Post Falls community schedules for North Place ($404K–$517K), Trutina at North Place 55+ ($415K–$527K), and Montrose ($497K–$558K) plus Cottage Home Promo (checked Nov 23, 2026)',
    url: 'https://greenstonehomes.com/community/trutina-at-north-place',
  },
  {
    label:
      'Hayden Homes — Crown Reserve Post Falls 9 published floor plans ($414,990 Durham 1,323 sq ft to $564,990 Waterbrook 3,195 sq ft; 6 single-level ranchers + 2-story plans), quick-move-in inventory, and preferred-lender promotional terms (checked Nov–Dec 2026)',
    url: 'https://www.hayden-homes.com/new-homes/idaho/north-idaho/post-falls/crown-reserve',
  },
  {
    label:
      'Hayden Homes — Post Falls overview, upcoming North Place & Rosewater Place phases, and regional Simplicity On-Your-Land program (checked Nov 23, 2026)',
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
  {
    label:
      'Idaho Code § 54-2088 (Assigned Agency — Designating Separate Individual Licensees Within a Brokerage to Represent Buyer and Seller Respectively)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
  },
  {
    label:
      'Idaho Code § 63-317 (Occupancy Tax — Pro-Rated Property Tax Assessment on Newly Constructed Improvements From First Occupancy Date)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH03/SECT63-317/',
  },
  {
    label:
      'Idaho Code § 63-602G (Property Exempt From Taxation — Homestead / Homeowner’s Property Tax Exemption up to 50% of Value or $125,000)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title63/T63CH06/SECT63-602G/',
  },
] as const
