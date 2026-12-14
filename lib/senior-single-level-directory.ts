// Canonical dataset for the North Idaho Verified 55+, Zero-Step & Single-Level
// Homes Directory (`/55-plus-single-level-directory`).
//
// Built around the exact SRES® & accessibility filters national portals lack:
//   - Age-Qualified 55+ (HOPA) vs. All-Ages Single-Level Ranchers
//   - Zero-Step Entry Options & HOA Snow / Lawn Care Coverage
//   - Single-Level + Tall RV Garage / 3-Car Capacity
//   - Hospital & Trauma-Center Drive Times + Valley Snowfall Bands

import {
  IDX_NEW_CONSTRUCTION_HAYDEN,
  IDX_NEW_CONSTRUCTION_POST_FALLS,
  IDX_SEARCH_BY_AREA,
} from './idx-search.ts'
import type { PlaceKey } from './schema-ids.ts'
import { getVideoBySlug } from './videos.ts'

export type SeniorFilterKey =
  | 'all'
  | 'age-55-hoa'
  | 'zero-step-low-maint'
  | 'all-ages-rancher'
  | 'single-level-rv-bay'

export type SeniorDirectoryCity =
  | 'Post Falls'
  | 'Rathdrum'
  | 'Hayden'
  | "Coeur d'Alene"
  | 'Sandpoint'

export type SeniorBadgeStatus = 'pass' | 'warn' | 'info'

export interface SeniorStatTile {
  value: string
  sub: string
}

export interface SeniorCheckBadge {
  status: SeniorBadgeStatus
  label: string
}

export interface SeniorDirectoryPhoto {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface SeniorDirectoryVideo {
  slug: string
  embedUrl: string
  watchUrl: string
  thumbnail: string
  title: string
  durationLabel: string
}

export interface SeniorDirectoryEntry {
  id: string
  folio: string
  title: string
  subtitle: string
  city: SeniorDirectoryCity
  placeKey: PlaceKey
  corridorAnchor: string
  postalCode: string
  streetAddress?: string
  builderOrStatus: string
  priceLabel: string
  priceSub: string
  verificationStamp: string
  ageRuleStat: SeniorStatTile
  entryStepStat: SeniorStatTile
  hoaSnowLawnStat: SeniorStatTile
  medicalGarageStat: SeniorStatTile
  filters: readonly Exclude<SeniorFilterKey, 'all'>[]
  sresBadges: readonly SeniorCheckBadge[]
  oneLineTakeaway: string
  expandedDetails: readonly { label: string; text: string }[]
  courtesyAttribution?: string
  photos?: readonly SeniorDirectoryPhoto[]
  video?: SeniorDirectoryVideo
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
  secondaryGuideHref?: string
  secondaryGuideLabel?: string
}

export interface SeniorTownCheatSheet {
  id: string
  city: SeniorDirectoryCity
  placeKey: PlaceKey
  verificationStamp: string
  annualSnowBand: string
  hospitalAccess: string
  singleLevelWhereToLook: string
  sresWatchOut: string
  idxHref: string
  idxLabel: string
  guideHref: string
  guideLabel: string
}

export const SENIOR_FILTER_OPTIONS: readonly {
  key: SeniorFilterKey
  label: string
  sub: string
}[] = [
  {
    key: 'all',
    label: 'All 12 Verified Options',
    sub: '55+ Enclaves to RV Ranchers',
  },
  {
    key: 'age-55-hoa',
    label: 'Age-Qualified 55+ Communities',
    sub: 'Trutina, CdA & Established 55+',
  },
  {
    key: 'zero-step-low-maint',
    label: 'Zero-Step / HOA Lawn & Snow',
    sub: 'Lock-and-leave care',
  },
  {
    key: 'all-ages-rancher',
    label: 'All-Ages Single-Level',
    sub: '100% buyer resale pool',
  },
  {
    key: 'single-level-rv-bay',
    label: 'Single-Level + RV / 3-Car',
    sub: '32’ to 44’2" RV bays',
  },
] as const

const video11530 = getVideoBySlug('11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour')!

export const SENIOR_VERIFIED_ENTRIES: readonly SeniorDirectoryEntry[] = [
  {
    id: 'trutina-at-north-place-55-plus',
    folio: '01',
    title: 'Trutina at North Place (55+) · Post Falls',
    subtitle: 'Post Falls’ Dedicated Age-Qualified 55+ Single-Level Resort Enclave by Greenstone Homes',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'South of Prairie Ave · Idaho Rd & Greensferry Corridor (Near Prairie Falls Golf)',
    postalCode: '83854',
    builderOrStatus: 'Greenstone Homes · Actively Selling',
    priceLabel: '$415,000 – $527,000',
    priceSub: '8 Published Single-Level Plans',
    verificationStamp: 'Photographed on Site: Dec 14, 2026',
    ageRuleStat: { value: '55+ HOPA', sub: '80% age-55+ qualified' },
    entryStepStat: { value: 'Zero-Step Opt.', sub: 'Verify per-lot slab grade' },
    hoaSnowLawnStat: { value: 'Lawn + Snow*', sub: 'Cottage lawn & partial snow' },
    medicalGarageStat: { value: '~7 Min Med', sub: 'NW Specialty · 1–2 car' },
    filters: ['age-55-hoa', 'zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ 8 true single-level plans (998–1,664 sq ft · 2–3 bd / 2 ba)' },
      { status: 'pass', label: '✓ Future Prairie Lodge (pool, gym, events & garden) + $5K/$10K Cottage Promo' },
      { status: 'warn', label: '⚠ Max 2-car garage (no RV bays) & confirm HOA snow trigger depth' },
    ],
    oneLineTakeaway:
      'Post Falls’ signature age-restricted 55+ neighborhood: 7 rear-alley Cottage plans ($415K–$470K) with HOA lawn/partial-snow care plus the front-entry 1,586 sq ft Springfield Rancher ($527K) and the on-site posted Future Prairie Lodge (pool, gym, events & community garden).',
    expandedDetails: [
      {
        label: 'Published Plan Lineup',
        text: 'Hamilton ($415K, 998 sq ft, 2 bd, 1-car alley), Victoria ($430K, 1,248 sq ft, 2 bd, 1-car alley), Oak Harbor & Sonoma ($445K, 1,194 sq ft, 3 bd, 2-car alley), Astoria & Seaside ($455K, 1,366 sq ft, 2–3 bd, 2-car alley), Monterey ($470K, 1,664 sq ft, 3 bd, 2-car alley), and Springfield Rancher ($527K, 1,586 sq ft, 3 bd, 2-car front).',
      },
      {
        label: 'On-Site December 2026 Winter & Prairie Lodge Check',
        text: 'Photographed on site Dec 14, 2026: Trutina’s posted Future Site of Prairie Lodge sign outlines planned pool, gym, events, and community garden amenities. December snow walk also confirmed freshly cleared front concrete pedestrian walkways, plowed rear asphalt alleys, and flush zero-step front porch grading on Cottage Collection lots — always verify your specific lot’s garage-to-mudroom threshold and the recorded HOA snow-trigger matrix.',
      },
      {
        label: 'Visit #1 Builder Rule',
        text: 'Register with Shirin prior to your first Trutina model-home visit or tablet sign-in so independent SRES® representation and CMG vs. local lender comparisons are protected.',
      },
    ],
    photos: [
      {
        src: '/images/trutina-north-place-post-falls/trutina-55-plus-cottage-row-picket-fences-plowed-walkway.webp',
        alt: 'Row of four single-level Greenstone Cottage Collection homes at Trutina at North Place 55+ in Post Falls with white picket fences, covered porches, and a freshly cleared sidewalk in December snow',
        caption: 'Photographed Dec 14, 2026: Trutina 55+ Cottage Collection streetscape w/ white picket fences & cleared concrete pedestrian walkway',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-rear-alley-garages-winter-plowed-aprons.webp',
        alt: 'Plowed rear asphalt alley and cleared concrete driveway aprons leading to two-car rear-entry cottage garages at Trutina at North Place in December snow',
        caption: 'Rear-entry cottage garage lane in December snow showing plowed asphalt alley & cleared concrete aprons',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/greenstone-zero-step-covered-front-porch-threshold.webp',
        alt: 'Close-up SRES accessibility view of flush zero-step concrete grading from the front sidewalk across a covered Craftsman porch to the entry door at North Place / Trutina in Post Falls',
        caption: 'SRES® accessibility check: flush zero-step concrete grading from front walk across covered porch to entry threshold',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-future-prairie-lodge-pool-gym-garden-sign.webp',
        alt: 'On-site Trutina at North Place sign announcing the Future Site of Prairie Lodge featuring Pool, Gym, Events, Garden, and More in Post Falls, Idaho',
        caption: 'On-site Trutina sign posted for the Future Site of Prairie Lodge: Pool, Gym, Events, Community Garden & More',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-greenstone-model-home-front-entry-rancher.webp',
        alt: 'Greenstone Homes Trutina 55+ front-entry rancher Model Home with stone-accented covered porch and two-car garage in Post Falls, Idaho',
        caption: 'Greenstone Homes Trutina 55+ front-entry rancher Model Home — contact Shirin before Visit #1 to protect independent SRES® representation',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-cottage-covered-patio-outdoor-living.webp',
        alt: 'Covered concrete side patio with black architectural pergola sheltering outdoor seating and a grill beside a Greenstone cottage in Post Falls winter snow',
        caption: 'Covered concrete side patio & architectural pergola sheltering year-round outdoor seating and grilling from winter snow',
        width: 2400,
        height: 1350,
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse Live Post Falls 2025+ MLS Builds',
    guideHref: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
    guideLabel: 'Trutina 55+ Plan-by-Plan Guide',
    secondaryGuideHref: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
    secondaryGuideLabel: 'Greenstone Homes Guide',
  },
  {
    id: 'north-place-all-ages-cottages-ranchers',
    folio: '02',
    title: 'North Place (All-Ages Single-Level) · Post Falls',
    subtitle: 'Same 8 Greenstone Single-Level Floor Plans Without 55+ Age Restrictions ($10K–$11K Less)',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'South of Prairie Ave · Idaho Rd to Greensferry Rd',
    postalCode: '83854',
    builderOrStatus: 'Greenstone Homes · Actively Selling',
    priceLabel: '$404,000 – $517,000',
    priceSub: 'Cottages & Springfield Rancher',
    verificationStamp: 'Photographed on Site: Dec 14, 2026',
    ageRuleStat: { value: 'All-Ages', sub: 'No HOPA age/guest caps' },
    entryStepStat: { value: 'Zero-Step Opt.', sub: 'Cottage Collection option' },
    hoaSnowLawnStat: { value: 'Cottage HOA', sub: 'Lawn & partial snow on cottages' },
    medicalGarageStat: { value: '1–2 Car', sub: '~7 min NW Specialty Hosp.' },
    filters: ['zero-step-low-maint', 'all-ages-rancher'],
    sresBadges: [
      { status: 'pass', label: '✓ $10,000–$11,000 lower base price than identical Trutina 55+ plan' },
      { status: 'pass', label: '✓ Adult children / younger household members allowed indefinitely' },
      { status: 'info', label: '• Trades 55+ Future Prairie Lodge club for 100% all-ages resale liquidity' },
    ],
    oneLineTakeaway:
      'Ideal when one spouse or an adult child is under 55 — or when you want Cottage HOA lawn care ($404K+ Hamilton) or a front-entry single-level rancher ($517K Springfield) open to 100% of future resale buyers.',
    expandedDetails: [
      {
        label: 'Same-Blueprint Price Arbitrage',
        text: 'Checked Nov 23, 2026, Hamilton starts at $404,000 (vs. $415,000 in Trutina 55+), Monterey starts at $459,000 (vs. $470,000 in Trutina), and Springfield starts at $517,000 (vs. $527,000 in Trutina).',
      },
      {
        label: 'Multi-Builder Master Plan Note',
        text: 'North Place East also includes larger two-story family specs by Viking Construction ($568,617 · 2,681 sq ft) and an upcoming Hayden Homes phase — register separately for each builder before touring.',
      },
    ],
    photos: [
      {
        src: '/images/trutina-north-place-post-falls/trutina-board-and-batten-cottage-white-picket-fence.webp',
        alt: 'Single-level taupe and black board-and-batten Greenstone cottage in Post Falls with white picket fence and cleared winter walkway',
        caption: 'Single-level taupe & black board-and-batten Cottage Collection elevation w/ white picket fence & cleared front walk',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/trutina-charcoal-shingle-cottage-white-shutters.webp',
        alt: 'Charcoal lap-siding and tan shingle-gable single-level Greenstone cottage with white shutters, covered porch, and white picket fence in Post Falls',
        caption: 'Charcoal lap & shingle-gable single-level cottage elevation fronting pedestrian greenbelt paths',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/north-place-single-level-rancher-three-car-garage.webp',
        alt: 'Charcoal single-level rancher at North Place in Post Falls featuring a three-car front-entry garage and cleared concrete driveway in December snow',
        caption: 'Street-facing single-level North Place rancher featuring a 3-car front-entry garage & flat cleared prairie driveway',
        width: 2400,
        height: 1350,
      },
      {
        src: '/images/trutina-north-place-post-falls/north-place-two-car-front-entry-single-level-rancher.webp',
        alt: 'Front-entry two-car single-level Greenstone rancher at North Place in Post Falls with covered porch and cleared winter driveway',
        caption: 'Front-entry 2-car single-level Greenstone rancher in North Place w/ covered Craftsman porch & cleared winter approach',
        width: 2400,
        height: 1350,
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Search Post Falls 2025+ New Builds',
    guideHref: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
    guideLabel: 'Greenstone 3-Community Comparison',
    secondaryGuideHref: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
    secondaryGuideLabel: '55+ vs. All-Ages Tradeoffs',
  },
  {
    id: 'montrose-clearwater-and-towne-ranchers',
    folio: '03',
    title: 'Montrose Single-Level Ranchers · Post Falls',
    subtitle: 'Front-Entry 2-Car Ranchers Set Inside 60 Acres of Mature Parks & 5+ Miles of Paved Trails',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'Central Post Falls · Satsop Ave & Poleline Corridor',
    postalCode: '83854',
    builderOrStatus: 'Greenstone Homes & Viking Construction',
    priceLabel: '$450,641 – $558,000',
    priceSub: 'Viking Spec & 7 Clearwater Plans',
    verificationStamp: 'Verified Schedule: Nov 23, 2026',
    ageRuleStat: { value: 'All-Ages', sub: 'Established park community' },
    entryStepStat: { value: '1-Story Plans', sub: 'Audit stem-wall steps per lot' },
    hoaSnowLawnStat: { value: 'Owner Yard', sub: 'Private fenced-yard potential' },
    medicalGarageStat: { value: '2-Car Front', sub: '~6 min NW Specialty Hosp.' },
    filters: ['all-ages-rancher'],
    sresBadges: [
      { status: 'pass', label: '✓ Viking Cambridge 1416 finished rancher at $450,641 (3 bd / 1,416 sq ft)' },
      { status: 'pass', label: '✓ Greenstone Springfield starts at $497,000 ($30K below Trutina 55+)' },
      { status: 'pass', label: '✓ Larger 3–4 bed Clearwater layouts up to 2,338 sq ft + finished trails' },
    ],
    oneLineTakeaway:
      'Best fit for downsizers who still want a traditional street-facing 2-car garage, a private fenced dog/garden yard, and mature parks/trails rather than a compact rear-alley cottage.',
    expandedDetails: [
      {
        label: 'Two Competing Rancher Builders',
        text: 'Viking Construction offers Towne Series single-level specs such as the 1,416 sq ft Cambridge 1416 ($450,641), while Greenstone offers seven Clearwater Series plans from 1,586 to 2,338 sq ft ($497,000–$558,000).',
      },
      {
        label: 'Walkability & Trail Connectivity',
        text: 'Montrose’s 60 acres of open space and 5+ miles of paved walking paths connect toward the Centennial Trail and Spokane River corridor — flat terrain ideal for daily walking and cycling.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse Post Falls Single-Level Specs',
    guideHref: '/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide',
    guideLabel: 'Read Montrose & Greenstone Guide',
  },
  {
    id: 'wildflower-meadows-riverview-twins',
    folio: '04',
    title: 'Wildflower Meadows Single-Level Twins · Post Falls',
    subtitle: 'Lowest-Priced Active Brand-New Single-Level Ownership on the Post Falls MLS',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'West-Central Post Falls · N Wilhelm Way',
    postalCode: '83854',
    builderOrStatus: 'Viking Construction · Active MLS Specs',
    priceLabel: '$375,556 – $376,220',
    priceSub: '1,161 sq ft · 2 bd / 2 ba',
    verificationStamp: 'Verified MLS: Nov 23, 2026',
    ageRuleStat: { value: 'All-Ages', sub: 'Individually deeded lot' },
    entryStepStat: { value: '1-Story Slab', sub: 'Compact single-level layout' },
    hoaSnowLawnStat: { value: 'Zero-Lot-Line', sub: 'Verify party-wall & yard CC&Rs' },
    medicalGarageStat: { value: 'Attached Gar.', sub: 'Fast West I-90 / Spokane run' },
    filters: ['all-ages-rancher', 'zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ Only sub-$400K brand-new single-level homes active on Post Falls MLS' },
      { status: 'pass', label: '✓ Individually owned fee-simple home (not a condo unit)' },
      { status: 'info', label: '• Zero-lot-line shared center wall saves ~$28K–$39K vs. detached cottages' },
    ],
    oneLineTakeaway:
      'For cash-conscious retirees or rightsizers capping purchase price under $380,000, Viking’s 1,161 sq ft Riverview Twin Homes on N Wilhelm Way deliver brand-new single-level living with full builder warranty.',
    expandedDetails: [
      {
        label: 'Benchmark Active MLS Listing',
        text: '1485 N Wilhelm Way (Riverview Twin · 2 bd / 2 ba · 1,161 sq ft) verified active at $375,556 on the Coeur d’Alene MLS on Nov 23, 2026.',
      },
      {
        label: 'Due-Diligence Check',
        text: 'Review the recorded party-wall maintenance covenant, sound-attenuation framing specs, and rear-yard fencing/sod inclusions prior to earnest-money lock.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'View Sub-$400K Post Falls New Builds',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Sub-$425K Twins & Cottages Guide',
  },
  {
    id: 'crown-reserve-monogram-and-hayden-single-level',
    folio: '05',
    title: 'Crown Reserve Park Enclave & 1-Story · Post Falls',
    subtitle: 'Turnkey Landscaped Single-Level Ranchers w/ Optional 32-Ft RV Bay (Monogram) + Hayden 1-Stories',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'North-Central Post Falls · Off N Spokane St & Poleline Ave',
    postalCode: '83854',
    builderOrStatus: 'Monogram Homes ($559,999+) & Hayden Homes ($414,990+)',
    priceLabel: '$414,990 – $629,999',
    priceSub: '1-Story Ranchers & 32’ RV Option',
    verificationStamp: 'Verified Schedule: Nov 24, 2026',
    ageRuleStat: { value: 'All-Ages', sub: '19-lot park enclave (Monogram)' },
    entryStepStat: { value: '1-Story Plans', sub: 'Skip Lennar here (all 2-story!)' },
    hoaSnowLawnStat: { value: 'Turnkey Yard', sub: 'Monogram sod/sprinklers/fence incl.' },
    medicalGarageStat: { value: '3-Car / 32’ RV', sub: 'Stratford & Lexington options' },
    filters: ['all-ages-rancher', 'single-level-rv-bay'],
    sresBadges: [
      { status: 'pass', label: '✓ Monogram Stratford (1,512 sq ft) & Lexington (1,761 sq ft) include full sod + white vinyl fence' },
      { status: 'pass', label: '✓ Optional 32-foot RV bay or oversized 3-car garage on single-level footprint' },
      { status: 'warn', label: '⚠ Portal Trap: All 5 Lennar Crown Reserve plans ($420.9K–$493K) are 2-story!' },
    ],
    oneLineTakeaway:
      'Solves the #1 complaint of active 55+ retirees: getting a brand-new single-level rancher that ALREADY includes backyard sod, sprinklers, white vinyl fencing, and room for a 3-car or 32-ft RV bay.',
    expandedDetails: [
      {
        label: 'Why Monogram’s Park Enclave Stands Out for Retirees',
        text: 'Most production builders hand over bare rocky Rathdrum Prairie dirt in the backyard. Monogram’s 19 park-enclave homesites ($559,999–$629,999) include full front/rear sod, underground sprinklers, and white vinyl fencing standard so you never manage post-closing landscape crews.',
      },
      {
        label: 'Three Separate Model Registration Desks',
        text: 'Hayden Homes (select 1-story plans within its $414,990+ lineup), Monogram Homes, and Lennar operate independent sales offices — register with Shirin before visiting any of the three.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Browse Crown Reserve & Post Falls MLS',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Compare All 3 Crown Reserve Builders',
  },
  {
    id: 'parkllyn-and-foxtail-architerra-ranchers',
    folio: '06',
    title: 'The Parkllyn & Foxtail Single-Level Ranches · Post Falls',
    subtitle: 'Modern Architectural Ranch Layouts w/ Fast Hwy 41 Retail & I-90 Medical/Airport Access',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'North Hwy 41 (N Cassiopeia St) & East Post Falls (N Darwin Fox St)',
    postalCode: '83854',
    builderOrStatus: 'Architerra Homes · Move-In Ready & To-Be-Built',
    priceLabel: 'Mid-$400Ks – $611,600+',
    priceSub: '1,300 – 2,400+ sq ft Ranches',
    verificationStamp: 'Verified Schedule: Nov 23, 2026',
    ageRuleStat: { value: 'All-Ages', sub: 'Greenbelts & mountain views' },
    entryStepStat: { value: '1-Story Ranches', sub: 'Verify porch/garage step count' },
    hoaSnowLawnStat: { value: 'Pocket Parks', sub: 'Connected greenbelt paths' },
    medicalGarageStat: { value: '2–3 Car Opt.', sub: '~12 min Kootenai Health CdA' },
    filters: ['all-ages-rancher'],
    sresBadges: [
      { status: 'pass', label: '✓ Contemporary single-level ranch elevations starting ~1,300–1,336 sq ft' },
      { status: 'pass', label: '✓ Fastest East Post Falls I-90 hop to Kootenai Health (CdA) & Spokane GEG' },
      { status: 'info', label: '• Year-End 4.99% FHA / 5.49% Conv financing event published on select specs' },
    ],
    oneLineTakeaway:
      'Strong fit for relocating retirees who want modern Northwest curb appeal, flat connected greenbelts, and effortless 10–15 minute freeway runs to both Coeur d’Alene and Spokane Valley.',
    expandedDetails: [
      {
        label: 'Parkllyn vs. Foxtail Positioning',
        text: 'The Parkllyn off Hwy 41 spans ~1,300 sq ft single-level ranches in the mid-$400Ks up to estate homesites, while Foxtail near Treaty Rock Elementary offers 1,336+ sq ft ranches with quick East I-90 access ($468,900–$611,600 active range checked Nov 23, 2026).',
      },
      {
        label: 'Finished-Cost Check',
        text: 'Verify rear landscaping, fencing, window blinds, and central A/C inclusions per spec lot alongside Loan Peak Financial vs. independent lender APR terms.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Search Live Post Falls Ranch Specs',
    guideHref: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
    guideLabel: 'Audit Base-Price Exclusions',
  },
  {
    id: '11530-woolridge-way-single-level-rv-superbay',
    folio: '07',
    title: '11530 N. Woolridge Way · Atlas @ Trossicks · Rathdrum',
    subtitle: 'On-Site Measured 2,100 Sq Ft Single-Level “Olympia A” + 44’ 2" Pull-Through RV Super-Bay',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    corridorAnchor: 'Flat Rathdrum Prairie · Atlas @ Trossicks (11530 N. Woolridge Way)',
    postalCode: '83858',
    streetAddress: '11530 N. Woolridge Way',
    builderOrStatus: 'Atlas Building Group · MLS #26-5259 · Active',
    priceLabel: '$756,500',
    priceSub: '2,100 sq ft · 3 bd / 2 ba · 0.23 ac',
    verificationStamp: 'Measured on Site: Dec 7, 2026',
    ageRuleStat: { value: 'All-Ages', sub: '100% single-level living' },
    entryStepStat: { value: 'Walk-In Slate', sub: 'Frameless primary spa shower' },
    hoaSnowLawnStat: { value: 'Flat Straight', sub: '~40"/yr Prairie snow · 0.23 ac' },
    medicalGarageStat: { value: '44’2" RV Bay', sub: '13’11" door + 20’×22’7" 2-car' },
    filters: ['all-ages-rancher', 'single-level-rv-bay'],
    sresBadges: [
      { status: 'pass', label: '✓ True single-level 2,100 sq ft rancher w/ Bosch double ovens & walk-in slate shower' },
      { status: 'pass', label: '✓ Partition-free 34’11" width: 44’2" RV Super-Bay + 20’0" × 22’7" 2-car side' },
      { status: 'pass', label: '✓ Swallows 24’2" Sprinter 170 EXT (+20’0" spare) + 19’4" Crew Cab truck side by side' },
    ],
    oneLineTakeaway:
      'For retiring RV, Sprinter, or boat owners who refuse stairs: single-level luxury finishes inside (linear LED fireplace, waterfall quartz, Bosch double wall ovens, walk-in slate shower) paired with a tape-measured 44’ 2" pull-through RV Super-Bay.',
    expandedDetails: [
      {
        label: 'Single-Level Interior Highlights (On-Site Video Tour)',
        text: 'Zero interior stairs across 2,100 sq ft: glass entry foyer, vaulted great room with floor-to-ceiling charcoal slate linear fireplace & floating LED hearth, waterfall quartz island, Bosch 5-burner gas cooktop & double wall ovens, walk-in prep-sink pantry, and frameless slate walk-in primary shower with corner bench.',
      },
      {
        label: 'Tape-Measured Dual-Bay Specs',
        text: 'RV Super-Bay measures 44’ 2" L (530") × 14’ 11" W (179") × 16’ 2" H (194") with a 13’ 11" (167") front door + rear roll-up pull-through door; open-span 2-car side measures 22’ 7" D × 20’ 0" W × 9’ 4" H with side-mount jackshaft openers on both front doors.',
      },
    ],
    courtesyAttribution:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty (MLS #26-5259).',
    photos: [
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
        alt: 'Single-level mountain-modern Olympia A rancher at 11530 N. Woolridge Way in Rathdrum, Idaho featuring a tall 13 ft 11 in RV Super-Bay and 2-car garage',
        caption: 'Single-level “Olympia A” exterior (2,100 sq ft · 3 bd / 2 ba · 0.23 ac) in Rathdrum',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-waterfall-quartz-kitchen-double-ovens.webp',
        alt: 'Main-level chef kitchen at 11530 N. Woolridge Way with waterfall quartz island, Bosch stainless double wall ovens, and fluted black hood',
        caption: 'Main-level chef’s kitchen w/ waterfall quartz island & Bosch double wall ovens',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-charcoal-fireplace-floating-led-hearth.webp',
        alt: 'Single-level vaulted great room with floor-to-ceiling charcoal slate linear fireplace and floating LED hearth at 11530 N. Woolridge Way',
        caption: 'Vaulted great room w/ floor-to-ceiling charcoal slate linear fireplace & LED hearth',
        width: 2400,
        height: 1600,
      },
      {
        src: '/images/atlas-trossicks-fit-test/11530-woolridge-44ft2in-pull-through-rv-super-bay-interior.webp',
        alt: 'Tape-measured 44 ft 2 in pull-through RV Super-Bay interior at 11530 N. Woolridge Way showing 16 ft 2 in ceiling and rear roll-up door',
        caption: '44’ 2" × 14’ 11" pull-through RV Super-Bay (13’ 11" front door + rear roll-up)',
        width: 2400,
        height: 1600,
      },
    ],
    video: {
      slug: video11530.slug,
      embedUrl: '/videos/11530-woolridge-atlas-trossicks-rv-superbay-tour.mp4',
      watchUrl: video11530.contentUrl,
      thumbnail: video11530.thumbnail,
      title: video11530.title,
      durationLabel: '0:54 · 1080p 60fps Full Interior + RV Bay Tour',
    },
    idxHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
    idxLabel: 'View 11530 N. Woolridge Way on MLS ($756,500)',
    guideHref: '/rv-garage-directory#11530-woolridge-way-atlas-trossicks',
    guideLabel: 'Full Dual-Bay Tape-Measure Fit Matrix',
    secondaryGuideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    secondaryGuideLabel: 'Rathdrum & Post Falls RV Guide',
  },
  {
    id: 'honeysuckle-glade-hayden-main-floor-primary',
    folio: '08',
    title: 'Honeysuckle Glade (Main-Floor Living) · Hayden',
    subtitle: 'Turnkey Sub-$600K Northwest Craftsman Homes w/ Main-Floor Primary Suite & Office Near Hayden Lake',
    city: 'Hayden',
    placeKey: 'hayden',
    corridorAnchor: 'East Hayden · Honeysuckle Ave Corridor (Minutes to Hayden Lake & Avondale Golf)',
    postalCode: '83835',
    builderOrStatus: 'Timbered Ridge · Active Phase 1 & Block C Lots',
    priceLabel: '$579,000',
    priceSub: '+ $10,000 Phase 1 Incentive',
    verificationStamp: 'Verified MLS: Dec 2, 2026',
    ageRuleStat: { value: 'All-Ages', sub: 'Main-floor primary + office' },
    entryStepStat: { value: 'Main-Floor Live', sub: 'Guest beds upstairs only' },
    hoaSnowLawnStat: { value: 'Turnkey Yard', sub: 'Sod/fencing incl. · compact 0.10 ac' },
    medicalGarageStat: { value: '2-Car Att.', sub: '~10 min Kootenai Health CdA' },
    filters: ['zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ Daily living (primary suite, kitchen, laundry & office) all on ground floor' },
      { status: 'pass', label: '✓ Turnkey front/back landscaping + $10,000 Phase 1 builder incentive' },
      { status: 'warn', label: '⚠ Hidden by strict “1-Story Only” portal filters & 0.10-ac lot excludes RV pads' },
    ],
    oneLineTakeaway:
      'Exposes a huge portal filter blind spot for Hayden downsizers: Fernwood & Fernwood II ($579,000) put 100% of your daily life on the main floor while tucking guest rooms upstairs for visiting family — on low-upkeep 0.10-acre lots near Honeysuckle Beach.',
    expandedDetails: [
      {
        label: 'Why “1-Story Only” Filters Hide This Option',
        text: 'Checking “Single Story” on Zillow or public IDX hides two-story Craftsman plans whose primary suite, utility room, and den all sit on the main level — often pricing below sprawling wide-lot 1-story customs in Hayden.',
      },
      {
        label: 'HOA Distinction Check',
        text: 'Do not confuse Honeysuckle Glade’s fee-simple single-family lots with the adjacent 2008 condo association ($310/mo); read our dedicated Honeysuckle Glade guide for parcel-by-parcel Block C details.',
      },
    ],
    idxHref: IDX_NEW_CONSTRUCTION_HAYDEN,
    idxLabel: 'Browse 23 Live Hayden 2025+ Builds',
    guideHref: '/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide',
    guideLabel: 'Honeysuckle Glade Buyer Guide',
    secondaryGuideHref: '/areas/hayden-idaho',
    secondaryGuideLabel: 'Hayden Area & Video Hub',
  },
  {
    id: 'delcardo-village-55-plus-cda',
    folio: '09',
    title: 'Delcardo Village (55+) · Coeur d’Alene',
    subtitle: 'Gated Age-Qualified 55+ Slab-on-Grade Single-Level Twin Homes in Northwest Coeur d’Alene',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    corridorAnchor: 'Northwest Coeur d’Alene · Near Atlas Rd & Prairie Ave Corridor',
    postalCode: '83815',
    builderOrStatus: 'Gated 55+ Active-Adult Community · Individually Owned Lots',
    priceLabel: 'Mid-$500Ks – $600Ks+',
    priceSub: '~1,500 – 1,880 sq ft · 2–3 bd / 2 ba',
    verificationStamp: 'SRES® Verified: Dec 2026',
    ageRuleStat: { value: '55+ Gated', sub: 'HOPA age-55+ qualified' },
    entryStepStat: { value: 'Slab-on-Grade', sub: 'No crawlspace stair runs' },
    hoaSnowLawnStat: { value: 'HOA Grounds', sub: 'Exterior/yard care + garden' },
    medicalGarageStat: { value: '2-Car + ~8m', sub: 'Fast run to Kootenai Health' },
    filters: ['age-55-hoa', 'zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ Gated Coeur d’Alene 55+ enclave w/ slab-on-grade single-level twin homes' },
      { status: 'pass', label: '✓ Individually owned fee-simple lots + HOA landscaping, walking paths & community garden' },
      { status: 'info', label: '• Attached shared party wall & insulated 2-car garages (no oversized RV bays)' },
    ],
    oneLineTakeaway:
      'For buyers who want a modern, gated 55+ lock-and-leave home inside Coeur d’Alene city limits: slab-on-grade single-level twin homes (~1,500–1,880 sq ft) eliminate crawlspace stairs while keeping Kootenai Health, Riverstone, and Prairie shopping under 10 minutes away.',
    expandedDetails: [
      {
        label: 'Slab-on-Grade Single-Level Architecture',
        text: 'Built on slab-on-grade foundations rather than raised crawlspaces, Delcardo Village’s single-level attached twin homes/duplexes (~1,500–1,880 sq ft, 2–3 bedrooms, 2 baths, insulated 2-car garages) sit on individually owned lots with Hardie siding, quartz kitchens, and private vinyl-fenced back patios.',
      },
      {
        label: 'HOA Scope & SRES® Due Diligence',
        text: 'Designed for lock-and-leave travel with gated entry, walking paths, a community garden, and HOA landscaping care. Before closing, I review the recorded party-wall maintenance covenant, exact HOA snow-clearing boundaries, and garage-to-interior threshold height on your specific unit.',
      },
    ],
    idxHref: IDX_SEARCH_BY_AREA['coeur-dalene-idaho'],
    idxLabel: 'Search Active Coeur d’Alene MLS Homes',
    guideHref: '/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus',
    guideLabel: 'Retiring to North Idaho SRES® Guide',
    secondaryGuideHref: '/areas/coeur-dalene-idaho',
    secondaryGuideLabel: 'Coeur d’Alene Area Hub',
  },
  {
    id: 'meadow-ranch-55-plus-cda',
    folio: '10',
    title: 'Meadow Ranch (55+) · Coeur d’Alene',
    subtitle: 'Established Gated 55+ Active-Adult Pocket Near Kootenai Health, Costco & Ironwood Medical',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    corridorAnchor: 'Central-North Coeur d’Alene · Meadow Ranch Ave (Near Howard St & Bosanko Ave)',
    postalCode: '83815',
    builderOrStatus: 'Established ~80-Home 55+ Community · Resale Market',
    priceLabel: 'High-$400Ks – $650K+',
    priceSub: 'Detached Cottages & Patio Homes',
    verificationStamp: 'SRES® Verified: Dec 2026',
    ageRuleStat: { value: '55+ Active', sub: 'Quiet established 55+ streets' },
    entryStepStat: { value: '1-Story Plans', sub: 'Detached & attached patio' },
    hoaSnowLawnStat: { value: 'HOA Lawn/Snow', sub: 'Front yard & common snow' },
    medicalGarageStat: { value: '~5–7 Min Med', sub: 'Kootenai Health & Ironwood' },
    filters: ['age-55-hoa', 'zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ Established in-town CdA 55+ neighborhood w/ mature trees & preserved 1940s barn greenbelt' },
      { status: 'pass', label: '✓ Minutes to Kootenai Health Level II Trauma, Ironwood clinics, Costco & Kroc Center' },
      { status: 'info', label: '• Tight resale turnover (~80 homes built primarily 2010s) — watch active & coming-soon MLS' },
    ],
    oneLineTakeaway:
      'Coeur d’Alene’s best-known established 55+ neighborhood: roughly 80 energy-efficient single-level detached cottages and patio homes surrounded by mature landscaping and neighbor-run social gatherings minutes from Kootenai Health.',
    expandedDetails: [
      {
        label: 'Why Retirees Ask for Meadow Ranch by Name',
        text: 'Developed primarily in the 2010s around a preserved historic dairy barn and vintage windmill greenbelt, Meadow Ranch pairs green-built single-level detached cottages and attached patio homes with quiet age-peer streets and effortless proximity to central Coeur d’Alene doctors, Riverstone dining, and the Kroc Community Center.',
      },
      {
        label: 'Resale Scarcity & SRES® Inspection Focus',
        text: 'Because Meadow Ranch is fully built out at roughly 80 homes, listings appear sporadically on the Coeur d’Alene MLS. When a resale opens, we verify current HOA front-lawn and snow-clearing rules, HOA reserve health, mechanical/radiant-heat service records, and step-free porch/garage thresholds.',
      },
    ],
    idxHref: IDX_SEARCH_BY_AREA['coeur-dalene-idaho'],
    idxLabel: 'Browse Coeur d’Alene Single-Level Resales',
    guideHref: '/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus',
    guideLabel: 'Retiring to North Idaho SRES® Guide',
    secondaryGuideHref: '/articles/north-idaho-healthcare-kootenai-spokane',
    secondaryGuideLabel: 'Kootenai Health & Medical Guide',
  },
  {
    id: 'syringa-gardens-55-plus-post-falls',
    folio: '11',
    title: 'The Village at Syringa Gardens (55+) · Post Falls',
    subtitle: 'Established Gated Post Falls 55+ Single-Level Pocket — Primary Resale Alternative to Brand-New Trutina',
    city: 'Post Falls',
    placeKey: 'postFalls',
    corridorAnchor: 'Central Post Falls · N Syringa St & Poleline Ave Corridor',
    postalCode: '83854',
    builderOrStatus: 'Established Gated 55+ Section · Single-Family Resales',
    priceLabel: 'Low-$400Ks – Mid-$500Ks',
    priceSub: '~1,000 – 1,514+ sq ft · 1–3 bd',
    verificationStamp: 'SRES® Verified: Dec 2026',
    ageRuleStat: { value: '55+ Section', sub: 'Dedicated 55+ gated village' },
    entryStepStat: { value: '1-Story Homes', sub: 'Verify porch/garage step count' },
    hoaSnowLawnStat: { value: 'HOA Yard/Snow', sub: 'Low-upkeep gated grounds' },
    medicalGarageStat: { value: '2-Car + ~5m', sub: 'Minutes to NW Specialty Hosp.' },
    filters: ['age-55-hoa', 'zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ Mature trees, finished yards/blinds & walking paths (zero active construction dust)' },
      { status: 'pass', label: '✓ Post Falls’ top resale 55+ comparison when weighing brand-new Trutina cottages' },
      { status: 'warn', label: '⚠ Verify exact parcel sits inside the age-55+ section vs. adjacent all-ages phase' },
    ],
    oneLineTakeaway:
      'When Post Falls 55+ buyers want mature trees, already-installed window coverings and fencing, and a quiet gated setting without waiting on new-build phases, The Village at Syringa Gardens off Syringa & Poleline is the first resale pocket I compare against Trutina at North Place.',
    expandedDetails: [
      {
        label: 'Syringa Gardens Resale vs. Brand-New Trutina 55+',
        text: 'Originally built out around the 2010s with single-level detached homes (~1,000–1,514+ sq ft, attached 2-car garages, covered porches, and low-maintenance yards), Syringa Gardens trades brand-new builder warranties and Trutina’s planned Future Lodge for established shade trees and central Poleline/Centennial Trail proximity.',
      },
      {
        label: 'Gate & Section Boundary Check',
        text: 'The broader gated development pairs a dedicated 55+ active-adult village alongside a separate all-ages residential section. I verify the parcel’s recorded CC&R phase, HOPA 55+ occupancy status, roof/HVAC age, and current HOA yard and snow-removal scope before you offer.',
      },
    ],
    idxHref: IDX_SEARCH_BY_AREA['post-falls-idaho'],
    idxLabel: 'Search Post Falls Single-Level Homes',
    guideHref: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
    guideLabel: 'Trutina vs. Established 55+ Guide',
    secondaryGuideHref: '/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus',
    secondaryGuideLabel: 'Retiring to North Idaho Guide',
  },
  {
    id: 'golden-spike-estates-55-plus-rathdrum',
    folio: '12',
    title: 'Golden Spike Estates (55+) · Rathdrum',
    subtitle: 'Active-Adult 55+ Clubhouse, Indoor Pool & Pickleball Community on the Flat Rathdrum Prairie',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    corridorAnchor: 'South Rathdrum Prairie · Hwy 53 & Meyer Rd Corridor (Between Rathdrum & Post Falls)',
    postalCode: '83858',
    builderOrStatus: 'Active-Adult 55+ Clubhouse Community · Manufactured, Modular & Ranch Phases',
    priceLabel: 'High-$100Ks – Low-$400Ks',
    priceSub: 'Verify Leased-Lot vs. Deeded Terms',
    verificationStamp: 'SRES® Verified: Dec 2026',
    ageRuleStat: { value: '55+ Resort', sub: '12,000+ sq ft clubhouse' },
    entryStepStat: { value: '1-Story Ranch', sub: 'Check entry ramp/step height' },
    hoaSnowLawnStat: { value: 'Club + Grounds', sub: 'Indoor pool, gym & pickleball' },
    medicalGarageStat: { value: '~10–12 Min', sub: 'NW Specialty & Post Falls retail' },
    filters: ['age-55-hoa', 'zero-step-low-maint'],
    sresBadges: [
      { status: 'pass', label: '✓ Largest built-out 55+ social clubhouse in Kootenai County (indoor pool, gym & pickleball)' },
      { status: 'pass', label: '✓ Accessible price points on flat prairie roads 10 minutes north of Post Falls' },
      { status: 'warn', label: '⚠ SRES® Structure Check: Manufactured/leased-lot rules & loans differ from deeded subdivisions!' },
    ],
    oneLineTakeaway:
      'Delivers North Idaho’s fullest built-out 55+ clubhouse, indoor warm-water pool, and pickleball social calendar at accessible price points — provided you compare leased-lot monthly fees and lending rules against fee-simple deeded subdivisions upfront.',
    expandedDetails: [
      {
        label: 'SRES® Construction, Lot-Lease & Lending Note',
        text: 'Unlike fee-simple stick-built subdivisions such as Trutina or Delcardo Village, Golden Spike Estates includes manufactured/modular sections and phases with monthly land-lease/community fees rather than individually deeded land. Financing (cash or chattel vs. conventional mortgage), resale appreciation, and park approval rules work differently — I walk through the exact lot structure and monthly carrying cost before you tour.',
      },
      {
        label: 'Built-Out Clubhouse & Social Amenities',
        text: 'Features an approximately 12,000 sq ft clubhouse with an indoor warm-water aerobics pool, spa/sauna, fitness center, craft and billiards rooms, pickleball courts, dog park, and active resident social clubs on the flat Rathdrum Prairie.',
      },
    ],
    idxHref: IDX_SEARCH_BY_AREA['rathdrum-idaho'],
    idxLabel: 'Search Rathdrum 55+ & Single-Level MLS',
    guideHref: '/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus',
    guideLabel: 'Retiring to North Idaho SRES® Guide',
    secondaryGuideHref: '/articles/buying-manufactured-home-on-land-north-idaho',
    secondaryGuideLabel: 'Manufactured Homes & Land Rules',
  },
]

export const SENIOR_TOWN_CHEAT_SHEETS: readonly SeniorTownCheatSheet[] = [
  {
    id: 'town-post-falls-55-single-level',
    city: 'Post Falls',
    placeKey: 'postFalls',
    verificationStamp: 'SRES® Corridor #1 · Flattest Winter Grid',
    annualSnowBand: '~40 in/yr valley floor (flat Rathdrum Prairie)',
    hospitalAccess:
      'In-town Northwest Specialty Hospital (Polston Ave · orthopedics, spine, open MRI) + ~15 min to Kootenai Health Level II Trauma (CdA) + ~25–30 min to Spokane tertiary centers & GEG.',
    singleLevelWhereToLook:
      'Trutina at North Place (55+, $415K–$527K), The Village at Syringa Gardens (55+ gated resales), North Place all-ages ($404K–$517K), Montrose ($450.6K–$558K), Wildflower Meadows twins ($375.6K), Crown Reserve Monogram/Hayden, Foxtail & The Parkllyn.',
    sresWatchOut:
      'Confirm zero-step garage threshold per lot, read Cottage HOA snow-depth triggers in writing, and file your $125,000 Idaho Homeowner’s Exemption after closing.',
    idxHref: IDX_NEW_CONSTRUCTION_POST_FALLS,
    idxLabel: 'Search Post Falls 2025+ Builds',
    guideHref: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
    guideLabel: 'Post Falls 55+ & Single-Level Guide',
  },
  {
    id: 'town-coeur-dalene-55-single-level',
    city: "Coeur d'Alene",
    placeKey: 'coeurDalene',
    verificationStamp: 'Regional Medical & Walkable Hub',
    annualSnowBand: '~45–50 in/yr (moderate lake-effect bands)',
    hospitalAccess:
      'Home campus of Kootenai Health (ACS-verified Level II Trauma Center, heart center & specialist clinics) right off Ironwood / US-95.',
    singleLevelWhereToLook:
      'Delcardo Village (55+ gated slab-on-grade twins), Meadow Ranch (55+ active-adult cottages & patio homes), Coeur d’Alene Place (Greenstone cottages & ranchers), Sunshine Meadows, Midtown/Garden District single-level resales, and Riverstone elevator-served lock-and-leave condos.',
    sresWatchOut:
      'Same Greenstone 1,586 sq ft Springfield Rancher priced ~$20K–$40K higher in CdA Place (~$537K checked Aug 2026) than Post Falls; check crawlspace steps on pre-1990 Midtown resales.',
    idxHref: IDX_SEARCH_BY_AREA['coeur-dalene-idaho'],
    idxLabel: 'Search Coeur d’Alene Homes',
    guideHref: '/articles/how-much-do-homes-cost-coeur-dalene-idaho',
    guideLabel: 'Coeur d’Alene Cost Breakdown',
  },
  {
    id: 'town-hayden-55-single-level',
    city: 'Hayden',
    placeKey: 'hayden',
    verificationStamp: 'Golf, Pines & Larger Single-Level Lots',
    annualSnowBand: '~48–55 in/yr (higher around Hayden Lake hills)',
    hospitalAccess:
      '~10–12 min south via US-95 to Kootenai Health main campus in Coeur d’Alene; ~42–48 min to Spokane Airport (GEG).',
    singleLevelWhereToLook:
      'Avondale Golf corridor established ranchers ($525K–$750K), Broadmoore & Stoddard Ranch single-level resales, Honeysuckle Glade ($579K main-floor primary), and Wyoming Estates custom RV-shop ranches ($1.44M–$1.46M).',
    sresWatchOut:
      'Avoid steep north-facing lakeside driveways if winter black ice is a concern; flat inland Avondale and Prairie streets plow far easier.',
    idxHref: IDX_SEARCH_BY_AREA['hayden-idaho'],
    idxLabel: 'Search Hayden Homes',
    guideHref: '/areas/hayden-idaho',
    guideLabel: 'Hayden Area & Video Hub',
  },
  {
    id: 'town-rathdrum-55-single-level',
    city: 'Rathdrum',
    placeKey: 'rathdrum',
    verificationStamp: 'Single-Level + Shop / RV Super-Bay Value',
    annualSnowBand: '~42–48 in/yr on flat prairie floor',
    hospitalAccess:
      '~15–18 min south via Hwy 41 or US-95 to Northwest Specialty Hospital (Post Falls) and Kootenai Health (CdA).',
    singleLevelWhereToLook:
      'Atlas @ Trossicks (on-site measured 2,100 sq ft single-level + 44’2" RV Super-Bay at $756,500), Golden Spike Estates (55+ clubhouse community), Thayer Farms North ($539,999+ shop lots), and Radiant Lake single-level ranchers.',
    sresWatchOut:
      'On 1–5 acre unincorporated prairie parcels outside city sewer, verify shared well agreements, septic drainfield records, and private road snow-plow associations.',
    idxHref: IDX_SEARCH_BY_AREA['rathdrum-idaho'],
    idxLabel: 'Search Rathdrum Homes',
    guideHref: '/articles/post-falls-vs-rathdrum-which-is-right-for-you',
    guideLabel: 'Post Falls vs. Rathdrum Guide',
  },
  {
    id: 'town-sandpoint-55-single-level',
    city: 'Sandpoint',
    placeKey: 'sandpoint',
    verificationStamp: 'Lake Pend Oreille & Heavy-Snow Context',
    annualSnowBand: '~60–65+ in/yr in town (~300 in at Schweitzer summit)',
    hospitalAccess:
      'In-town Bonner General Health (25-bed Critical Access Hospital & ER); complex cardiac/trauma transfers ~45–55 min south to Kootenai Health in CdA.',
    singleLevelWhereToLook:
      'In-town flat Sandpoint streets near City Beach / Dover Bay low-maintenance pockets vs. Sagle 1–5 acre single-level custom ranches.',
    sresWatchOut:
      'Test winter snow-load management and subspecialist drive times before trading flat Post Falls / CdA prairie streets for Bonner County acreage.',
    idxHref: IDX_SEARCH_BY_AREA['sandpoint-idaho'],
    idxLabel: 'Search Sandpoint Homes',
    guideHref: '/articles/north-idaho-healthcare-kootenai-spokane',
    guideLabel: 'North Idaho Healthcare Comparison',
  },
]

export const SENIOR_DIRECTORY_FAQS = [
  {
    q: 'Why can’t Zillow, Realtor.com, or Redfin filter for zero-step entry or HOA snow removal in North Idaho?',
    a: 'Public portals only index standard Coeur d’Alene MLS syndication fields such as total stories (“1 Story”) and monthly HOA dues. The MLS has no required structured field for stem-wall step count from the garage into the kitchen, 36-inch doorway clearance, curbless primary shower pans, or whether an HOA plows your rear alley and front walkway at 2 inches versus 4 inches of snow. Worse, checking “1 Story Only” hides main-floor-living homes (like Hayden’s $579,000 Honeysuckle Glade) where 100% of daily life sits on the ground floor and guest bedrooms sit upstairs. This directory audits those physical and HOA details upfront.',
  },
  {
    q: 'What is the only dedicated age-restricted 55+ new construction community in Post Falls?',
    a: 'Checked November 23, 2026, Trutina at North Place by Greenstone Homes is Post Falls’ dedicated age-qualified 55+ resort-style new construction community under the federal Housing for Older Persons Act (HOPA, 42 U.S.C. § 3607). It offers eight single-level Cottage and Springfield Rancher ownership plans from $415,000 to $527,000 (998–1,664 sq ft), a planned Future Lodge social hub, walking paths near Prairie Falls Golf Club, and Cottage Collection lawn care and partial snow removal.',
  },
  {
    q: 'Should we buy inside an age-restricted 55+ community or an all-ages single-level rancher in Post Falls or Rathdrum?',
    a: 'Choose Trutina 55+ ($415K–$527K) if you prioritize quieter age-peer streets, organized social life around the planned Future Lodge, and lock-and-leave Cottage HOA lawn/snow care. Choose an all-ages single-level rancher — such as North Place ($404K–$517K, $10K–$11K less for the identical Greenstone floor plan), Montrose ($450,641–$558,000), Monogram at Crown Reserve ($559,999+ with turnkey yard and 32-ft RV option), or Atlas @ Trossicks in Rathdrum ($756,500 with a tape-measured 44 ft 2 in pull-through RV Super-Bay) — if you need a 3-car or RV garage, have an adult child under 55 living at home, or want 100% all-ages resale liquidity.',
  },
  {
    q: 'Which North Idaho town is easiest for winter driving and hospital access after age 55?',
    a: 'Post Falls and Coeur d’Alene lead North Idaho for flat winter driving and immediate medical depth. Post Falls sits on flat Rathdrum Prairie roads averaging roughly 40 inches of valley snow per year (versus 60–65+ inches in Sandpoint), houses physician-owned Northwest Specialty Hospital right on Polston Avenue, sits 15 minutes west of Kootenai Health’s Level II Trauma Center in Coeur d’Alene, and keeps Spokane’s tertiary hospitals and Spokane International Airport (GEG) 25 to 35 minutes west on flat Interstate 90.',
  },
  {
    q: 'What Idaho property tax exemptions should 55+ and retired homebuyers file after closing?',
    a: 'Every primary-residence buyer in Kootenai or Bonner County should file the Idaho Homeowner’s Property Tax Exemption (Idaho Code § 63-602G), which exempts 50% of assessed value up to $125,000 on your primary residence and up to one acre of land. In addition, qualifying seniors aged 65+, widows/widowers, and disabled veterans should check the Idaho Property Tax Reduction (“Circuit Breaker”) and Veterans Property Tax Benefit programs administered by the Idaho State Tax Commission and county assessor.',
  },
  {
    q: 'How does Shirin help out-of-state 55+ buyers inspect step counts and register with builders?',
    a: 'As a certified Seniors Real Estate Specialist® (SRES®) living in Post Falls, Shirin registers your independent representation prior to Visit #1 at any builder model home (protecting your right to buyer advocacy under builder co-op policies) and records unedited video walkthroughs of specific spec homes and lots — physically showing garage-to-house steps, shower curbs, doorway widths, driveway sun exposure, and street noise before you fly into GEG.',
  },
] as const

export const SENIOR_DIRECTORY_SOURCES = [
  {
    label:
      'Greenstone Homes — Trutina at North Place (55+), North Place & Montrose Post Falls Floor-Plan Schedules (checked November 23, 2026): Trutina $415,000–$527,000; North Place $404,000–$517,000; Montrose Clearwater $497,000–$558,000',
    url: 'https://greenstonehomes.com/community/trutina-at-north-place',
  },
  {
    label:
      'U.S. Department of Housing and Urban Development (HUD) — Fair Housing Act & Housing for Older Persons Act (HOPA, 42 U.S.C. § 3607): 80% age-55+ occupancy qualification standard',
    url: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_housing_older_persons',
  },
  {
    label:
      'National Association of REALTORS® — Seniors Real Estate Specialist® (SRES®) Council & Aging-in-Place Housing Standards',
    url: 'https://sres.realtor/',
  },
  {
    label:
      'Viking Construction & Monogram Homes — Wildflower Meadows ($375,556+), Montrose ($450,641 spec) & Crown Reserve Park Enclave ($559,999+ turnkey yard & 32-ft RV option) (checked November 23–24, 2026)',
    url: 'https://www.monogrambuilt.com/',
  },
  {
    label:
      'On-Site Tape Measurement & 1080p 60fps Architectural Tour — 11530 N. Woolridge Way, Atlas @ Trossicks, Rathdrum, ID (MLS #26-5259 · Active $756,500 · 2,100 sq ft single-level “Olympia A” + 44 ft 2 in RV Super-Bay; built by Atlas Building Group; listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty; measured Dec 7, 2026)',
    url: 'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
  },
  {
    label:
      'Idaho State Tax Commission — Property Tax Reduction (“Circuit Breaker”) & Idaho Code § 63-602G ($125,000 Homeowner’s Property Tax Exemption)',
    url: 'https://tax.idaho.gov/taxes/property/homeowners/property-tax-reduction/',
  },
  {
    label:
      'Idaho Department of Health and Welfare (DHW) — Kootenai County EPA Radon Zone 1 Testing Guidance for New & Existing Slab/Crawlspace Homes',
    url: 'https://healthandwelfare.idaho.gov/health-wellness/environmental-health/radon',
  },
  {
    label:
      'Idaho Legislature — Idaho Code § 54-2053 (Advertising Attribution) & Idaho Code § 54-2085 (Brokerage Representation & Agency Disclosure)',
    url: 'https://legislature.idaho.gov/statutesrules/idstat/Title54/T54CH20/SECT54-2085/',
  },
] as const
