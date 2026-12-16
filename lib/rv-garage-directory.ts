// Canonical V2 dataset for the North Idaho Verified RV Garage & Shop Directory
// (`/rv-garage-directory`). Separates the 4 active on-site tape-measured homes
// (`RV_MEASURED_HOMES`) from the 6 compact town cheat-sheets (`RV_TOWN_CHEAT_SHEETS`).

import {
  IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE,
  IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
  IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
  IDX_SHOP_LOT_CANDIDATES_HAYDEN,
  IDX_SHOP_LOT_CANDIDATES_POST_FALLS,
  IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
  IDX_SHOP_LOT_CANDIDATES_SANDPOINT,
} from './idx-search.ts'
import type { PlaceKey } from './schema-ids.ts'
import { getVideoBySlug } from './videos.ts'

export type RigFilterKey = 'all' | 'sprinter' | 'wakeboat' | 'fifth-wheel'

export type DirectoryCity =
  | 'Hayden'
  | 'Dalton Gardens'
  | 'Post Falls'
  | 'Rathdrum'
  | "Coeur d'Alene"
  | 'Kootenai County'
  | 'Sandpoint'

export type RigBadgeStatus = 'pass' | 'warn' | 'no'

export interface StatTile {
  value: string
  sub: string
}

export interface RigFitBadge {
  status: RigBadgeStatus
  label: string
}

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

export interface RvFitMatrixRow {
  label: string
  value: string
  status: RigBadgeStatus
}

export interface RvFitMatrix {
  heading: string
  stamp: string
  rows: readonly RvFitMatrixRow[]
  verdict: string
}

export interface RvMeasuredHome {
  id: string
  title: string
  subtitle: string
  city: DirectoryCity
  placeKey: PlaceKey
  streetAddress: string
  postalCode: string
  priceLabel: string
  mlsNumber: string
  homeSummary: string
  verificationStamp: string
  clearDepthStat: StatTile
  clearWidthStat: StatTile
  doorHeightStat: StatTile
  powerClimateStat: StatTile
  fitsRigs: readonly Exclude<RigFilterKey, 'all'>[]
  rigBadges: readonly RigFitBadge[]
  oneLineTakeaway: string
  fitMatrix?: RvFitMatrix
  expandedDetails: readonly { label: string; text: string }[]
  courtesyAttribution: string
  photos: readonly RvDirectoryPhoto[]
  video?: RvDirectoryVideo
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
}

export interface RvTownCheatSheet {
  id: string
  city: DirectoryCity
  placeKey: PlaceKey
  verificationStamp: string
  fitsRigs: readonly Exclude<RigFilterKey, 'all'>[]
  typicalSetup: string
  whereToLook: string
  watchOutFor: string
  idxHref: string
  idxLabel: string
  secondaryIdxHref?: string
  secondaryIdxLabel?: string
  guideHref: string
  guideLabel: string
}

export interface RvDirectoryFaqItem {
  q: string
  a: string
  linkHref?: string
  linkLabel?: string
}

export const RV_DIRECTORY_ANSWER_CHUNK =
  'When I tape-measure RV bays and detached shops across North Idaho, advertised 30-foot slabs routinely lose 2.5 to 3.5 feet inside to stem walls, framing, and door tracks. High-roof 24’ 2" Sprinter vans and wakeboats clear a 12’ 0" high-lift door easily, while fifth-wheels and Class A coaches need a 13’ 11" to 14’ 0" header and 44’ 2"+ clear bay depth — with HOA, lot-coverage, snow-load, and septic rules shifting sharply across all six corridors below.'

export const DIRECTORY_CITIES: readonly DirectoryCity[] = [
  'Hayden',
  'Dalton Gardens',
  'Post Falls',
  'Rathdrum',
  "Coeur d'Alene",
  'Kootenai County',
  'Sandpoint',
] as const

export const TOWN_CHEAT_SHEET_CITIES: readonly DirectoryCity[] = [
  'Hayden',
  'Dalton Gardens',
  'Post Falls',
  'Rathdrum',
  "Coeur d'Alene",
  'Sandpoint',
] as const

export const RIG_FILTER_OPTIONS: readonly { key: RigFilterKey; label: string }[] = [
  { key: 'all', label: 'All Rigs' },
  { key: 'sprinter', label: "Sprinter / Class B (12' Door)" },
  { key: 'wakeboat', label: "Wakeboat + Trailer (12' Door · 32'+ Deep)" },
  { key: 'fifth-wheel', label: "5th-Wheel / Class A (14' Door · 45'+ Deep)" },
] as const

const video11059 = getVideoBySlug('11059-armonia-way-hayden-35ft-rv-shop-tour')!
const video11033 = getVideoBySlug('11033-armonia-way-hayden-rv-garage-tour')!
const video25817 = getVideoBySlug('25817-dickens-rd-north-idaho-barndominium-rv-shop-tour')!
const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!

export const RV_MEASURED_HOMES: readonly RvMeasuredHome[] = [
  {
    id: '11059-armonia-way-wyoming-estates',
    title: '11059 N. Armonia Way · Wyoming Estates',
    subtitle: 'White & Cedar New Construction + Detached 35-Foot Heated RV Shop',
    city: 'Hayden',
    placeKey: 'hayden',
    streetAddress: '11059 N. Armonia Way',
    postalCode: '83835',
    priceLabel: '$1,460,000',
    mlsNumber: 'MLS #26-9005',
    homeSummary: '3,549 sq ft · 4 bd / 3 ba · 0.27 ac + 3-car house garage',
    verificationStamp: 'Measured on Site: Dec 1, 2026',
    clearDepthStat: { value: '35’ 0"', sub: 'vs. MLS “36’”' },
    clearWidthStat: { value: '21’ 0"', sub: 'Drywall-to-drywall' },
    doorHeightStat: { value: '12’ 0"', sub: '14’3" ceiling · high-lift' },
    powerClimateStat: { value: '50A + Mini-Split', sub: 'Heated & A/C' },
    fitsRigs: ['sprinter', 'wakeboat'],
    rigBadges: [
      { status: 'pass', label: '✓ Sprinter + Hitch Bike Rack (10’10" spare)' },
      { status: 'pass', label: '✓ Wakeboat (Tower Up)' },
      { status: 'no', label: '✕ 40’+ 5th-Wheel / Class A (12’ Door)' },
    ],
    oneLineTakeaway:
      'Backs a 24’2" Sprinter 170 EXT straight in with rear hitch bikes still mounted and leaves 8+ ft of rear workbench room.',
    expandedDetails: [
      {
        label: 'Lot & Approach Geometry',
        text: '0.27-acre flat in-town Hayden lot near Hayden Lake Country Club; aligned wide horizontal wood RV gate & straight paved side-yard run directly into the 12-ft shop door (zero corner S-curve).',
      },
      {
        label: 'Power & HVAC',
        text: '50A NEMA 14-50R (125/250V) RV outlet, Samsung WindFree inverter mini-split heat & A/C, LED strip lights, city water/sewer.',
      },
      {
        label: 'Measurement Note',
        text: 'MLS quotes “22×36 shop”; actual tape-measured interior clear space is 21’0" W × 35’0" D × 14’3" H w/ side-mount opener.',
      },
    ],
    courtesyAttribution:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-9005).',
    photos: [
      {
        src: '/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden.webp',
        alt: 'Shirin Abplanalp inside the 35-foot-deep heated RV shop at 11059 N. Armonia Way in Hayden with a 24 ft 2 in Sprinter 170 EXT parked inside',
        caption: '35’0" clear drywall-to-door depth × 21’0" width × 14’3" ceiling',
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
        caption: '12’0" clear door w/ high-lift ceiling-hugger tracks (zero center rail)',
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
        caption: 'Samsung WindFree Digital Inverter mini-split heat & A/C',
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
      durationLabel: '34s · 1080p 60fps Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
    idxLabel: 'View Live MLS Listing ($1.46M)',
    guideHref:
      '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Full Tape-Measure Audit',
  },
  {
    id: '11033-armonia-way-wyoming-estates',
    title: '11033 N. Armonia Way · Wyoming Estates',
    subtitle: 'Charcoal & Stone Contemporary Home + Gated Detached Heated RV Garage',
    city: 'Hayden',
    placeKey: 'hayden',
    streetAddress: '11033 N. Armonia Way',
    postalCode: '83835',
    priceLabel: '$1,440,000',
    mlsNumber: 'MLS #26-11002',
    homeSummary: '3,397 sq ft · 3 bd + office / 3.5 ba · 0.27 ac',
    verificationStamp: 'Measured on Site: Dec 1, 2026',
    clearDepthStat: { value: '26’ 5"', sub: 'vs. MLS “30’”' },
    clearWidthStat: { value: '~14’+', sub: '~10’ wide door' },
    doorHeightStat: { value: '12’ 0"', sub: '14’3" ceiling · high-lift' },
    powerClimateStat: { value: '50A + Mini-Split', sub: 'Heated & A/C' },
    fitsRigs: ['sprinter'],
    rigBadges: [
      { status: 'warn', label: '⚠ Bare Sprinter Only — Remove Hitch Rack' },
      { status: 'no', label: '✕ Too Short for Boat Trailer' },
      { status: 'no', label: '✕ 40’+ 5th-Wheel / Class A (12’ Door)' },
    ],
    oneLineTakeaway:
      'Fits a bare 24’2" Sprinter cleanly (~27" total front/rear margin), but you must unpin a rear hitch bike rack before shutting the door.',
    expandedDetails: [
      {
        label: 'Lot & Approach Geometry',
        text: '0.27-acre flat Hayden lot w/ double cedar RV gates and long straight paved side-yard pad aligned ahead of the 12-ft shop door (zero rear-house offset).',
      },
      {
        label: 'Power & HVAC',
        text: 'Dedicated shop subpanel, 50A NEMA 14-50R RV outlet, ductless mini-split heat & A/C, city water/sewer.',
      },
      {
        label: 'Measurement Note',
        text: 'MLS quotes “20×30 shop”, losing 3 ft 7 in to stem walls, framing & door tracks (317" usable clear depth).',
      },
    ],
    courtesyAttribution:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-11002).',
    photos: [
      {
        src: '/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp',
        alt: 'Shirin Abplanalp inside the 26 ft 5 in deep detached charcoal RV shop at 11033 N. Armonia Way in Hayden with Sprinter 170 EXT parked inside',
        caption: '26’5" tape-measured clear depth (~27" buffer around 24’2" Sprinter)',
        width: 2880,
        height: 1994,
      },
      {
        src: '/images/hayden-rv-fit-test/11033-armonia-way-hayden-gated-rv-access.webp',
        alt: 'Sprinter 170 EXT backed through double cedar side-yard RV gates onto paved approach pad at 11033 N. Armonia Way in Hayden',
        caption: 'Double cedar side-yard RV gates & paved approach pad ahead of shop',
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
      durationLabel: '20s · 1080p 60fps Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2611002-11033-n-armonia-way-hayden-ID-83835',
    idxLabel: 'View Live MLS Listing ($1.44M)',
    guideHref:
      '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Compare 11059 vs. 11033',
  },
  {
    id: '25817-dickens-rd-bunco-ranch',
    title: '25817 N. Dickens Rd · Bunco Ranch',
    subtitle: 'Custom 5.08-Acre Barndominium + 2,300+ Sq Ft Pull-Through Heated RV Shop',
    city: 'Kootenai County',
    placeKey: 'kootenai',
    streetAddress: '25817 N. Dickens Rd',
    postalCode: '83801',
    priceLabel: '$998,000',
    mlsNumber: 'MLS #26-10504',
    homeSummary: '2,422 sq ft living · 3 bd / 3 ba + loft · 5.08 wooded ac',
    verificationStamp: 'Sprinter Fit-Tested: Dec 5, 2026',
    clearDepthStat: { value: '2,300+ sf', sub: 'Pull-through shop (MLS)' },
    clearWidthStat: { value: 'Sprinter Tested', sub: 'Diagonal indoor park' },
    doorHeightStat: { value: '14’ 0"', sub: '14’×14’ + 10’×14’ + 8’×8’' },
    powerClimateStat: { value: '50A + Gas Heat', sub: 'Modine Hot Dawg' },
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    rigBadges: [
      { status: 'pass', label: '✓ 24’2" Sprinter + Rack (Diagonal Indoor Park)' },
      { status: 'pass', label: '✓ Wakeboat + Trailer (Pull-Through)' },
      { status: 'pass', label: '✓ 14’×14’ Door (5th-Wheel / Class A Height)' },
    ],
    oneLineTakeaway:
      '2,300+ sq ft (MLS spec · physical Sprinter fit-test) drywall-finished pull-through shop w/ 14’×14’, 10’×14’ & rear 8’×8’ doors — plus 2,422 sq ft custom living (50%+ lending ratio).',
    expandedDetails: [
      {
        label: 'Lot & Approach Geometry',
        text: '5.08 wooded acres in Bunco Ranch (Northern Kootenai County) w/ wide sweeping paved acreage apron ahead of the 14’×14’ & 10’×14’ doors + rear 8’×8’ pull-through (zero side-yard eave pinch) & 2,422 sq ft custom home.',
      },
      {
        label: 'Power & HVAC',
        text: 'Verified 50-amp RV power service, ceiling-hung Modine Hot Dawg gas unit heater, high-lift door tracks & LED bay lighting (no interior water spigot observed).',
      },
      {
        label: 'Measurement Note',
        text: '2,300+ sq ft shop is MLS-published spec (exact wall-to-wall interior inches not tape-measured on site); physically fit-tested Dec 5, 2026 parking our 24’2" Sprinter 170 EXT diagonally indoors with massive clearance to spare.',
      },
    ],
    courtesyAttribution:
      'Listing courtesy of Brad Jordan & Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-10504).',
    photos: [
      {
        src: '/images/dickens-barndo-fit-test/25817-dickens-barndominium-exterior-sprinter-hero.webp',
        alt: '25817 N. Dickens Rd custom North Idaho barndominium on 5.08 wooded acres in Bunco Ranch with wrap-around timber porch and 24 ft 2 in Sprinter 170 EXT on site',
        caption: '5.08 wooded acres · 2,422 sq ft custom living + 2,300+ sq ft pull-through RV shop',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/dickens-barndo-fit-test/25817-dickens-sprinter-inside-2300sqft-heated-shop.webp',
        alt: '24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT parked diagonally inside the 2,300+ sq ft drywall-finished heated pull-through shop at 25817 N. Dickens Rd',
        caption: '24’2" Sprinter 170 EXT parked diagonally inside 2,300+ sq ft heated shop',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/dickens-barndo-fit-test/25817-dickens-shirin-14ft-rv-door-sprinter-fit-test.webp',
        alt: 'Shirin Abplanalp at the 14 ft by 14 ft insulated overhead RV door at 25817 N. Dickens Rd with the Sprinter 170 EXT inside',
        caption: '14’×14’ primary RV bay door + high-lift tracks (Class A / 5th-wheel height)',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/dickens-barndo-fit-test/25817-dickens-outside-14x14-10x14-shop-doors.webp',
        alt: 'Exterior view of the 14x14 and 10x14 insulated steel roll-up shop doors and paved apron at 25817 N. Dickens Rd',
        caption: '14’×14’ + 10’×14’ front insulated steel roll-up doors (+ rear 8’×8’ pull-through)',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/dickens-barndo-fit-test/25817-dickens-modine-gas-unit-shop-heater.webp',
        alt: 'Ceiling-hung Modine Hot Dawg gas unit heater mounted inside the finished RV shop bay at 25817 N. Dickens Rd',
        caption: 'Verified ceiling-hung Modine Hot Dawg gas unit heater & 50A RV power service',
        width: 1920,
        height: 1280,
      },
    ],
    video: {
      slug: video25817.slug,
      embedUrl: video25817.embedUrl,
      watchUrl: video25817.contentUrl,
      thumbnail: video25817.thumbnail,
      title: video25817.title,
      durationLabel: '31s · 1080p Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2610504-25817-n-dickens-rd-athol-ID-83801',
    idxLabel: 'View Live MLS Listing ($998K)',
    guideHref:
      '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint#dickens-barndominium-fit-test',
    guideLabel: 'Barndominium Fit-Test Case Study',
  },
  {
    id: '11530-woolridge-way-atlas-trossicks',
    title: '11530 N. Woolridge Way · Atlas @ Trossicks',
    subtitle: 'Mountain-Modern “Olympia A” + Tape-Measured 44’ 2" Pull-Through RV Super-Bay',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    streetAddress: '11530 N. Woolridge Way',
    postalCode: '83858',
    priceLabel: '$756,500',
    mlsNumber: 'MLS #26-5259',
    homeSummary: '2,100 sq ft · 3 bd / 2 ba · 0.23 ac + open-span 2-car & RV bays',
    verificationStamp: 'Measured on Site: Dec 7, 2026',
    clearDepthStat: { value: '44’ 2"', sub: '530" door-to-door pull-thru' },
    clearWidthStat: { value: '14’ 11"', sub: '+ 20’0" open-span 2-car' },
    doorHeightStat: { value: '13’ 11"', sub: '16’2" ceiling · side-mount' },
    powerClimateStat: { value: 'Pull-Through', sub: 'Front 13’11" + rear roll-up' },
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    rigBadges: [
      { status: 'pass', label: '✓ 24’2" Sprinter 170 EXT (+20’0" length · +5’1" door spare)' },
      { status: 'pass', label: '✓ 19’4" Silverado RST in 22’7" 2-Car Bay (+3’3" depth spare)' },
      { status: 'warn', label: '⚠ Sprinter + Truck Tandem = 43’6" (~8" spare — paper fit only)' },
    ],
    oneLineTakeaway:
      '44’2" clear door-to-door RV Super-Bay swallows a 24’2" high-roof Sprinter with 20’0" of length to spare while the open-span 20’0" × 22’7" 2-car side parks a 19’4" Silverado RST (+3’3" spare).',
    fitMatrix: {
      heading: 'Dual-Bay Tape-Measure & Vehicle Fit Matrix',
      stamp: '34’ 11" Combined Open-Span Width · Zero Dividing Wall',
      rows: [
        {
          label: 'RV Super-Bay Clear Space',
          value:
            '44’ 2" L (530") × 14’ 11" W (179") × 16’ 2" H (194") · 13’ 11" (167") door + rear roll-up',
          status: 'pass',
        },
        {
          label: 'Attached 2-Car Garage Side',
          value:
            '22’ 7" D (271") × 20’ 0" W (240") × 9’ 4" H (112") · ~7’ 0" (~84" 4-panel visual match; confirm w/ tape)',
          status: 'pass',
        },
        {
          label: '24’ 2" Sprinter 170 EXT (8’ 10" bare roof · ~10’ 2" w/ A/C)',
          value:
            'RV Bay: +20’ 0" L, +8’ 3" W, +5’ 1" door spare · 2-Car Bay: FAILS (1’ 7" too long & too tall for door)',
          status: 'pass',
        },
        {
          label: '19’ 4" Chevy Silverado RST (6’ 3.5" H)',
          value:
            '2-Car Bay: PASS (+3’ 3" depth spare, ~8.5" under ~7’ door) · RV Bay: PASS (+24’ 10" spare)',
          status: 'pass',
        },
        {
          label: 'Sprinter + Silverado End-to-End',
          value:
            '43’ 6" (521.9") combined vs. 44’ 2" (530") = ~8" total spare (no walk-around room; split across bays instead)',
          status: 'warn',
        },
      ],
      verdict:
        'Winning daily layout: Park the 24’ 2" Sprinter in the 44’ 2" RV Super-Bay (+20 ft workshop/gear zone behind it) and the 19’ 4" Crew Cab truck in the 22’ 7" 2-car side.',
    },
    expandedDetails: [
      {
        label: 'Lot & Approach Geometry',
        text: '0.23-acre flat Rathdrum Prairie lot in Trossicks with a wide, straight-shot concrete driveway apron aligned directly into both the 13’11" RV door and 2-car door (zero rear-yard S-curve or eave pinch) plus a rear high-lift roll-up pull-through door.',
      },
      {
        label: 'Open-Span Dual-Bay Architecture',
        text: 'Combined 34’11" (419") interior width with no partition wall between the 20’0" × 22’7" 2-car bay and 14’11" × 44’2" RV Super-Bay; LiftMaster/Chamberlain side-mount jackshaft openers on BOTH front doors eliminate hanging center trolley rails.',
      },
      {
        label: 'Measurement Note',
        text: 'Tape-measured on site Dec 7, 2026 in inches and converted to feet/inches; 2-car door opening (~7’0" / 84" 4-section panel alignment vs. standard 8’0" / 96") is flagged for quick tape confirmation on visit #2.',
      },
    ],
    courtesyAttribution:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty (MLS #26-5259).',
    photos: [
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
        alt: 'Mountain-modern Olympia A single-level home at 11530 N. Woolridge Way in Atlas at Trossicks, Rathdrum, Idaho featuring a tall attached RV Super-Bay and 2-car garage',
        caption: 'Mountain-modern “Olympia A” exterior (2,100 sq ft · 0.23 ac) w/ attached 13’11" RV Super-Bay',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-13ft11in-rv-door-straight-driveway-approach.webp',
        alt: 'Wide straight-shot concrete driveway apron leading directly into the 13 ft 11 in tall RV Super-Bay door and adjacent 2-car garage door at 11530 N. Woolridge Way in Rathdrum',
        caption: 'Straight-shot concrete apron aligned directly into 13’11" RV door & 2-car bay (zero corner S-curve)',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-44ft2in-pull-through-rv-super-bay-interior.webp',
        alt: 'Interior of the tape-measured 44 ft 2 in deep by 14 ft 11 in wide RV Super-Bay at 11530 N. Woolridge Way showing 16 ft 2 in ceiling, high-lift side-mount opener, and rear roll-up pull-through door',
        caption: '44’2" (530") clear door-to-door depth × 14’11" width × 16’2" ceiling + rear roll-up pull-through',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-34ft11in-combined-2car-and-rv-garage-bays.webp',
        alt: '34 ft 11 in combined open-span interior width across the 20 ft wide 2-car garage bay and 14 ft 11 in wide RV Super-Bay with zero dividing partition wall and side-mount jackshaft openers on both front doors',
        caption: '34’11" (419") combined open-span width across 2-car & RV bays w/ dual side-mount jackshaft openers',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-waterfall-quartz-kitchen-double-ovens.webp',
        alt: 'Chef kitchen inside 11530 N. Woolridge Way featuring a waterfall quartz island, custom wood cabinetry, built-in stainless double wall ovens, and pantry',
        caption: 'Waterfall quartz island kitchen, custom wood cabinetry & built-in double wall ovens',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-charcoal-fireplace-floating-led-hearth.webp',
        alt: 'Great room inside 11530 N. Woolridge Way with floor-to-ceiling charcoal accent fireplace, floating LED-backlit hearth, and vaulted windows',
        caption: 'Vaulted great room w/ floor-to-ceiling charcoal fireplace & LED-backlit floating hearth',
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
      durationLabel: '54s · 1080p 60fps Full Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
    idxLabel: 'View Live MLS Listing ($756.5K)',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho#atlas-trossicks-fit-test',
    guideLabel: 'Rathdrum & Post Falls RV-Bay Guide',
  },
] as const

export const RV_TOWN_CHEAT_SHEETS: readonly RvTownCheatSheet[] = [
  {
    id: 'hayden-rv-shop-corridor',
    city: 'Hayden',
    placeKey: 'hayden',
    verificationStamp: 'Verified Dec 2026',
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    typicalSetup: "12'–14' detached heated RV shops (0.27–2+ ac)",
    whereToLook: 'Wyoming Estates turnkey specs + Trail Creek 0.5-ac custom shop lots',
    watchOutFor:
      'Nominal “20×30” slabs losing ~3.5 ft inside + 5-ft setback side-yard eave/courtyard pinch points',
    idxHref: IDX_SHOP_LOT_CANDIDATES_HAYDEN,
    idxLabel: '26 Hayden 0.25+ Ac Homes',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'Hayden Guide',
  },
  {
    id: 'dalton-gardens-rv-shop-corridor',
    city: 'Dalton Gardens',
    placeKey: 'kootenai',
    verificationStamp: 'Verified Dec 5, 2026',
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    typicalSetup: "12'–14' doors · 30×40 to 40×60 detached shops (1–2.5 ac)",
    whereToLook: "Flat no-HOA grid tracts 5 min north of Coeur d'Alene",
    watchOutFor: '40% city lot-coverage cap (counts driveways!) + 25-ft ridge limit',
    idxHref: IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
    idxLabel: '6 Live Dalton Gardens Homes',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'Dalton Rules',
  },
  {
    id: 'post-falls-rv-shop-corridor',
    city: 'Post Falls',
    placeKey: 'postFalls',
    verificationStamp: 'Verified Nov 2026',
    fitsRigs: ['sprinter', 'wakeboat'],
    typicalSetup: 'Attached 12-ft class RV bays on low-upkeep city-sewer lots',
    whereToLook: 'Millsap Landing infill + Monogram Crown Reserve 32-ft RV option',
    watchOutFor:
      'Master-planned HOAs ban metal shops; on infill detached shops verify eave sky-width & rear-corner door offset',
    idxHref: IDX_SHOP_LOT_CANDIDATES_POST_FALLS,
    idxLabel: 'Post Falls 0.25+ Ac Homes',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Post Falls Guide',
  },
  {
    id: 'rathdrum-rv-shop-corridor',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    verificationStamp: 'Verified Dec 7, 2026',
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    typicalSetup: '13’11"–14’ super-bays (tape-measured 44’2" × 14’11") & 0.5–5 ac prairie shops',
    whereToLook:
      'Atlas @ Trossicks (11530 N. Woolridge Way measured 44’2" pull-thru), Thayer Farms shop lots (confirm 12’ door) & Prairie acreage',
    watchOutFor:
      '100% septic reserve blocks rear slabs + check courtyard turning apron depth for 47-ft hooked-up boat/trailer rigs',
    idxHref: IDX_SHOP_LOT_CANDIDATES_RATHDRUM,
    idxLabel: 'Rathdrum 0.25+ Ac Homes',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Rathdrum Guide',
  },
  {
    id: 'coeur-dalene-rv-shop-corridor',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    verificationStamp: 'Verified Dec 2026',
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    typicalSetup: 'Tuck-under daylight bays & terraced foothill shops (0.25–5 ac)',
    whereToLook: 'Non-HOA county islands, Canfield, Nettleton Gulch & East CdA',
    watchOutFor: 'In-town 24–72 hr HOA driveway bans + steep foothill trailer scrape',
    idxHref: IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE,
    idxLabel: '28 CdA 0.25+ Ac Homes',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens',
    guideLabel: 'CdA Guide',
  },
  {
    id: 'sandpoint-rv-shop-corridor',
    city: 'Sandpoint',
    placeKey: 'sandpoint',
    verificationStamp: 'Verified Nov 2026',
    fitsRigs: ['sprinter', 'wakeboat', 'fifth-wheel'],
    typicalSetup: '36×48 to 40×60 heavy-snow RV & Pend Oreille boat barns',
    whereToLook: 'Sagle, Selle Valley & rural Bonner 1–10+ ac timbered tracts',
    watchOutFor:
      'Put RV doors on GABLE end (snow slides) + no Bonner framing code since 1997 (check BLP & trusses)',
    idxHref: IDX_SHOP_LOT_CANDIDATES_SANDPOINT,
    idxLabel: 'Sandpoint Homes',
    secondaryIdxHref: IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE,
    secondaryIdxLabel: 'Bonner 0.5+ Ac (221)',
    guideHref: '/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho',
    guideLabel: 'Sandpoint Guide',
  },
] as const

export const RV_DIRECTORY_FAQS: readonly RvDirectoryFaqItem[] = [
  {
    q: 'Why is the real parking space inside a shop shorter than what the listing says?',
    a: 'Most listing dimensions are measured around the outside of the building. Once you account for concrete stem walls, insulated framing, drywall, and overhead door tracks, you lose 1 to 3.5 feet of usable interior length. One Hayden shop advertised as 30 feet deep tape-measured 26’ 5" wall-to-door — fitting our 24’ 2" Sprinter only after unpinning the rear bike rack, which is why I measure every bay before you offer.',
  },
  {
    q: 'Do I need a 12-foot or 14-foot garage door for a camper van, wakeboat, or fifth-wheel?',
    a: 'A high-roof Sprinter camper van (around 10’ 2" to 11’ 5" with rooftop A/C or cargo pods) and most wakeboats with the tower up clear a 12-foot door paired with high-lift ceiling tracks and a side-mount jackshaft opener. Fifth-wheels, Class A coaches, and tall toy haulers need a 13’ 11" to 14-foot door plus 44+ feet of clear bay depth.',
    linkHref: '/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist',
    linkLabel: 'Read My 50-Amp, Shop Heating & High-Lift Door Checklist',
  },
  {
    q: 'Why can’t I just check “RV Parking” or “3+ Car Garage” on Zillow or public home-search sites to find these homes?',
    a: 'Public home-search sites have no dedicated checkboxes for 12-to-14-foot door headers, clear bay depth, or 50-amp RV power. Checking “RV Access” or typing “RV Garage” into a basic search bar either returns zero results or mixes in standard 8-foot suburban garages — so I search written Coeur d’Alene MLS agent descriptions directly for real door heights, shop dimensions, and acreage.',
  },
  {
    q: 'What should I verify before reserving a new-construction RV-garage lot in Post Falls, Rathdrum, or Hayden?',
    a: 'Before signing a builder lot reservation, connect with me prior to Visit #1 (preserving dedicated buyer representation under Idaho Code § 54-2085 and § 54-2088), confirm the true clear door framing height in writing (a “12-ft shop wall” often frames only a 10-ft door), price high-lift tracks, insulation, heat, and 50-amp power pre-drywall, and verify the driveway turning apron.',
    linkHref: '/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide',
    linkLabel: 'Compare Rathdrum & Post Falls New-Build RV Bays',
  },
  {
    q: 'How do Dalton Gardens, unincorporated Kootenai County, and Bonner County shop permit rules differ?',
    a: 'Dalton Gardens caps total parcel coverage at 40% (counting house, shop, patios, and paved driveways) with a 25-foot accessory ridge cap. Unincorporated Kootenai County requires full engineered snow-load building permits over 200 sq ft (stamped engineering above 70 psf). Unincorporated Bonner County uses 400 and 1,080 sq ft Building Location Permit tiers without county framing inspections, making State DOPL trade permits and gable-end doors essential.',
    linkHref: '/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho',
    linkLabel: 'Compare Kootenai vs. Bonner County Heavy-Snow Shop Rules',
  },
  {
    q: 'Is it cheaper to buy a North Idaho home that already has a heated shop or build a 30×40 to 40×60 shop after closing?',
    a: 'Buying a turnkey shop home almost always wins on cash math. Once you pay for excavation, 24-inch frost footings, 70-to-90+ psf snow-load trusses, a 6-inch reinforced slab, 12-to-14-foot high-lift doors, and 200A/400A trenching, building a finished heated shop runs $95,000 to $185,000+ out of pocket — whereas resale and turnkey listings routinely price existing shops at 55% to 75% of replacement cost.',
    linkHref: '/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey',
    linkLabel: 'See 2026–2027 North Idaho Shop Build Costs vs. Turnkey Comps',
  },
  {
    q: 'Can I park my Sprinter camper van, wakeboat, or travel trailer in my driveway or behind a side gate in Coeur d’Alene, Post Falls, or Hayden subdivisions?',
    a: 'In most post-2005 master-planned subdivisions, recorded CC&Rs limit driveway RV or boat parking to 24-to-72-hour loading windows and require rigs to sit completely below a 6-foot side fence — which still leaves a 10’ 2" Sprinter roof or wakeboat tower exposed. If you keep your rig at home year-round, target an enclosed 12-to-14-foot bay, a shop-approved enclave, or a non-HOA pocket.',
    linkHref: '/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho',
    linkLabel: 'Read Subdivision HOA Parking Clocks & 10-Year Storage Math',
  },
  {
    q: 'What electrical, heating, and sewer hookups should I inspect inside a North Idaho RV garage?',
    a: 'Confirm whether the outlet is a true 50-amp 125/250V NEMA 14-50R circuit or a 30-amp 120V TT-30R receptacle, match winter heating (cold-climate mini-split, ceiling gas Modine heater, or radiant slab) to -10°F January freezes, and never dump chemical-treated RV blackwater into a rural septic tank over the Rathdrum Prairie Aquifer — Panhandle Health rules protect septic bacteria from holding-tank biocides.',
    linkHref: '/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist',
    linkLabel: 'Open My 50-Amp Power, Heating & Septic RV-Bay Checklist',
  },
  {
    q: 'Why can a backyard shop have a 12- or 14-foot door and still fail a boat or travel-trailer back-in test?',
    a: 'A 2D plot plan hides roof eaves and jackknife geometry. Travel and boat trailers run up to 8’ 6" wide under Idaho Code § 49-1010, so a 16-to-24-inch house roof overhang pinching a narrow side yard — or an 18-to-22-foot courtyard gap ahead of an offset rear shop door — can physically block a 47-foot truck-and-trailer rig from lining up straight.',
    linkHref: '/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho',
    linkLabel: 'See Photographed Side-Yard Eave & Turning-Radius Traps',
  },
  {
    q: 'How do appraisers and lenders treat large detached shops, shop guest quarters, and barndominiums in North Idaho?',
    a: 'Appraisers value unfinished or detached workshops on a separate contributory line item rather than main-home price per square foot, and guest quarters inside a shop only count legally when permitted for habitation under Idaho Code § 39-4116 with approved septic capacity (including 10-acre aquifer ALU rules). For barndominiums, keeping finished living area at 50%+ of total footprint unlocks standard conventional financing.',
    linkHref: '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint',
    linkLabel: 'Read Barndominium Lending, Snow-Load & Permit Rules',
  },
  {
    q: 'Can you measure an active North Idaho shop or RV bay on video before we fly in?',
    a: 'Happily. Share your rig’s bumper-to-bumper length (including any hitch rack or swim platform), roof height at its tallest accessory, and preferred towns — I’ll pull active matches from the Coeur d’Alene MLS and walk any shop on unedited video with a tape measure so you can see the door header, clear depth, power panel, and driveway approach before booking a flight.',
  },
] as const

export const RV_DIRECTORY_SOURCES = [
  {
    label:
      'On-Site Tape-Measure Dual-Bay Audit — 11530 N. Woolridge Way, Atlas @ Trossicks, Rathdrum, ID 83858 (MLS #26-5259, Active $756,500 · 2,100 sq ft “Olympia A” + open-span 44 ft 2 in × 14 ft 11 in pull-through RV Super-Bay w/ 13 ft 11 in front door & 20 ft 0 in × 22 ft 7 in 2-car bay; built by Atlas Building Group; listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty; measured on site December 7, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
  },
  {
    label:
      'On-Site Physical 24 ft 2 in Sprinter 170 EXT Fit Test — 25817 N. Dickens Rd, Bunco Ranch, Northern Kootenai County, ID (MLS #26-10504, Active $998,000 · 2,422 sq ft living + 2,300+ sq ft pull-through heated RV shop on 5.08 acres; listing courtesy of Brad Jordan & Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate; verified December 5, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-2610504-25817-n-dickens-rd-athol-ID-83801',
  },
  {
    label:
      'On-Site Tape-Measure & 24 ft 2 in Sprinter 170 EXT Fit Test — 11059 N. Armonia Way (MLS #26-9005, Active $1,460,000) & 11033 N. Armonia Way (MLS #26-11002, Active $1,440,000), Wyoming Estates, Hayden, ID (built by West Cliff Homes; listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate; field-tested Dec 1, 2026, MLS status checked Dec 5, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
  },
  {
    label:
      'Idaho Code § 54-2053 — Idaho Real Estate Advertising & Brokerage Attribution Requirements (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2053/',
  },
  {
    label:
      'Idaho Code § 54-2085 & § 54-2088 — Idaho Real Estate Brokerage Representation, Agency Disclosure & Assigned Agency Statutes (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
  {
    label:
      'Idaho Code § 54-2088 — Assigned Agency Representation Within a Brokerage (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2088/',
  },
  {
    label:
      'Idaho Code § 49-1010 — Size of Vehicles and Loads (8 ft 6 in / 102-inch legal width benchmark for travel & boat trailers; checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH10/SECT49-1010/',
  },
  {
    label:
      'Idaho Code § 39-4116 — Local Government Building Code Adoption & Habitation Permit Rule (checked December 2026)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title39/T39CH41/SECT39-4116/',
  },
  {
    label:
      'City of Dalton Gardens Municipal Code — 40% maximum total lot coverage (including paved driveways), 25-ft accessory ridge cap & DGID easement rules (checked December 2026)',
    url: 'https://daltongardens.govoffice.com/',
  },
  {
    label:
      'Kootenai County Community Development — Accessory Structure Building Permits (>200 sq ft) & Snow-Load Engineering Standards (checked December 2026)',
    url: 'https://www.kcgov.us/196/Community-Development',
  },
  {
    label:
      'Bonner County Planning Department — Building Location Permit (BLP) & BCRC Title 11 / Title 12 Rules (checked December 2026)',
    url: 'https://www.bonnercountyid.gov/departments/Planning',
  },
  {
    label:
      'Panhandle Health District — Septic Permits, 100% Replacement Drainfield Protection & Rathdrum Prairie Aquifer Density Rules (checked December 2026)',
    url: 'https://panhandlehealthdistrict.org/licensing-and-permitting/septic-permits-and-records/',
  },
  {
    label:
      'Coeur d’Alene MLS via BHHS Jacklin Real Estate — Live Dalton Gardens Single-Family Search (6 active listings, $799,000–$1,500,000, verified December 5, 2026)',
    url: IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS,
  },
] as const
