import { BASE_URL } from './business.ts'
import {
  BUYING_POSITION_OPTIONS,
  MOVE_TIMELINE_OPTIONS,
  scoreReadinessTier,
  type BuyingPosition,
  type MoveTimeline,
  type ReadinessTier,
} from './hand-picked-list.ts'
import type { ContactInquiry, HelpType } from './inquiry-validation.ts'

export type BuyerFitLifestyle =
  | 'lake-water'
  | 'walkable-town'
  | 'commute-convenience'
  | 'acreage-privacy'

export type BuyerFitSpecialty =
  | 'residential'
  | 'rv-garage-shop'
  | 'new-construction'
  | 'single-level-55'
  | 'adu-multigen'

export type BuyerFitWinter =
  | 'low-snow-prairie'
  | 'hoa-plowed-turnkey'
  | 'mountain-timber-ok'

export type BuyerFitBudget =
  | 'Under $500K'
  | '$500K–$700K'
  | '$700K–$1M'
  | '$1M–$1.5M'
  | '$1.5M+'

export type NorthIdahoCorridorId =
  | 'post-falls'
  | 'coeur-dalene'
  | 'hayden-dalton'
  | 'rathdrum-prairie'
  | 'sandpoint-bonner'

export const BUYER_FIT_LIFESTYLE_OPTIONS: readonly {
  value: BuyerFitLifestyle
  label: string
}[] = [
  { value: 'lake-water', label: 'Lake & Water Access' },
  { value: 'walkable-town', label: 'Walkable Town & Trails' },
  { value: 'commute-convenience', label: 'I-90 / GEG Airport Commute' },
  { value: 'acreage-privacy', label: 'Space, Acreage & Privacy' },
] as const

export const BUYER_FIT_SPECIALTY_OPTIONS: readonly {
  value: BuyerFitSpecialty
  label: string
}[] = [
  { value: 'residential', label: 'Standard Residential' },
  { value: 'new-construction', label: '2026 New Construction' },
  { value: 'rv-garage-shop', label: 'RV Garage / Heated Shop' },
  { value: 'single-level-55', label: 'Single-Level / 55+ HOPA' },
  { value: 'adu-multigen', label: 'ADU / Guest Suite' },
] as const

export const BUYER_FIT_WINTER_OPTIONS: readonly {
  value: BuyerFitWinter
  label: string
}[] = [
  { value: 'low-snow-prairie', label: 'Lightest Valley Snow (~40")' },
  { value: 'hoa-plowed-turnkey', label: 'HOA-Plowed / Lock & Leave' },
  { value: 'mountain-timber-ok', label: 'Four-Season Timber & Ski Snow' },
] as const

export const BUYER_FIT_BUDGET_OPTIONS: readonly BuyerFitBudget[] = [
  'Under $500K',
  '$500K–$700K',
  '$700K–$1M',
  '$1M–$1.5M',
  '$1.5M+',
] as const

export function toBuyerFitBudget(raw: string): BuyerFitBudget {
  if ((BUYER_FIT_BUDGET_OPTIONS as readonly string[]).includes(raw)) {
    return raw as BuyerFitBudget
  }
  if (/pool|cash|two/i.test(raw)) {
    return '$1M–$1.5M'
  }
  return '$500K–$700K'
}

export interface BuyerFitCorridorProfile {
  id: NorthIdahoCorridorId
  name: string
  priceBand: string
  snowfallReality: string
  spokaneDriveTime: string
  guideHref: string
  guideLabel: string
  physicalSummary: string
}

export const NORTH_IDAHO_CORRIDOR_PROFILES: Record<
  NorthIdahoCorridorId,
  BuyerFitCorridorProfile
> = {
  'post-falls': {
    id: 'post-falls',
    name: 'Post Falls, Idaho',
    priceBand: '$375.6K – $785K+ (~$521K median)',
    snowfallReality: '~40 in/yr valley floor — lightest prairie snow band in Kootenai County',
    spokaneDriveTime: '22–28 min to Spokane via I-90 · 30–35 min to GEG Airport',
    guideHref: '/areas/post-falls-idaho',
    guideLabel: 'Explore Post Falls Guide',
    physicalSummary:
      'Direct I-90 corridor with Kootenai County’s deepest 2026 subdivision supply (10 active new-build communities from $375,556 twin homes, Trutina 55+ HOA-plowed cottages, and Spokane River custom pockets).',
  },
  'coeur-dalene': {
    id: 'coeur-dalene',
    name: 'Coeur d’Alene, Idaho',
    priceBand: '$449,995 condos – $2M+ waterfront (~$601K median)',
    snowfallReality: '~45–52 in/yr in town · municipal arterial plowing & condo HOA snow options',
    spokaneDriveTime: '35–45 min to GEG Airport via I-90',
    guideHref: '/areas/coeur-dalene-idaho',
    guideLabel: 'Explore Coeur d’Alene Guide',
    physicalSummary:
      'Lake Coeur d’Alene shoreline, Sherman Avenue & Midtown walkability, paved Centennial Trail bike access, Kootenai Health Level II Trauma proximity, and D.R. Horton Pinewood ($449,995+) & Spokane River Grand Mill builds.',
  },
  'hayden-dalton': {
    id: 'hayden-dalton',
    name: 'Hayden & Dalton Gardens',
    priceBand: '$525K – $1.46M+ (~$553K Hayden median)',
    snowfallReality: '~48–55 in/yr · flat wider suburban lots & 1–2.5 acre shop tracts',
    spokaneDriveTime: '40–48 min to GEG Airport via US-95 & I-90',
    guideHref: '/areas/hayden-idaho',
    guideLabel: 'Explore Hayden & Lake Guide',
    physicalSummary:
      'Hayden Lake public boat launches and golf corridors paired with wider residential lots, Honeysuckle Glade $579K turnkey builds, Wyoming Estates tape-measured detached RV shops, and Dalton Gardens 1–2.5 acre non-HOA shop parcels.',
  },
  'rathdrum-prairie': {
    id: 'rathdrum-prairie',
    name: 'Rathdrum Prairie',
    priceBand: '$435K – $998K+ (~$520K median)',
    snowfallReality: '~45 in/yr open prairie floor (higher in surrounding timbered foothills)',
    spokaneDriveTime: '30–38 min to Spokane / GEG via Hwy 53 or Hwy 41 to I-90',
    guideHref: '/areas/rathdrum-idaho',
    guideLabel: 'Explore Rathdrum Prairie Guide',
    physicalSummary:
      'Level Rathdrum Prairie geometry built for straight-shot 44-ft pull-through RV Super-Bay subdivisions (Atlas @ Trossicks), 1–5+ acre permitted barndominium/shop parcels, and Twin Lakes access.',
  },
  'sandpoint-bonner': {
    id: 'sandpoint-bonner',
    name: 'Sandpoint & Bonner County',
    priceBand: '$409K Priest River – $1.5M+ Lake Pend Oreille (~$616K Sandpoint median)',
    snowfallReality: '~65–95 in/yr in town · ~300 in/yr at Schweitzer Mountain summit',
    spokaneDriveTime: '85–95 min to GEG Airport via US-95',
    guideHref: '/areas/sandpoint-idaho',
    guideLabel: 'Explore Sandpoint & Bonner Guide',
    physicalSummary:
      'Four-season Lake Pend Oreille deep-water shoreline, walkable Cedar Street town center, 2,900+ skiable acres at Schweitzer, and wooded Bonner County acreage with low effective county levy rates.',
  },
}

export interface BuyerFitInput {
  lifestyle: BuyerFitLifestyle
  specialty: BuyerFitSpecialty
  winter: BuyerFitWinter
  budget: BuyerFitBudget
  timeline: MoveTimeline
  position?: BuyingPosition
}

export interface BuyerFitRecommendedDirectory {
  href:
    | '/new-construction-directory'
    | '/rv-garage-directory'
    | '/55-plus-single-level-directory'
    | '/relocating-to-north-idaho'
  label: string
  highlight: string
}

export interface BuyerFitResult {
  input: Required<BuyerFitInput>
  primaryCorridor: BuyerFitCorridorProfile
  secondaryCorridor: BuyerFitCorridorProfile
  fitHeadline: string
  fitRationale: string
  recommendedDirectory: BuyerFitRecommendedDirectory
  readinessTier: ReadinessTier
  nextStepNote: string
}

export function evaluateNorthIdahoBuyerFit(rawInput: BuyerFitInput): BuyerFitResult {
  const input: Required<BuyerFitInput> = {
    lifestyle: rawInput.lifestyle,
    specialty: rawInput.specialty,
    winter: rawInput.winter,
    budget: rawInput.budget,
    timeline: rawInput.timeline,
    position: rawInput.position ?? 'exploring',
  }

  const scores: Record<NorthIdahoCorridorId, number> = {
    'post-falls': 0,
    'coeur-dalene': 0,
    'hayden-dalton': 0,
    'rathdrum-prairie': 0,
    'sandpoint-bonner': 0,
  }

  // 1. Physical geography & daily route priority
  switch (input.lifestyle) {
    case 'lake-water':
      scores['coeur-dalene'] += 35
      scores['sandpoint-bonner'] += 28
      scores['hayden-dalton'] += 26
      scores['post-falls'] += 14
      scores['rathdrum-prairie'] += 8
      break
    case 'walkable-town':
      scores['coeur-dalene'] += 40
      scores['sandpoint-bonner'] += 26
      scores['post-falls'] += 20
      scores['hayden-dalton'] += 10
      scores['rathdrum-prairie'] += 4
      break
    case 'commute-convenience':
      scores['post-falls'] += 42
      scores['coeur-dalene'] += 24
      scores['rathdrum-prairie'] += 22
      scores['hayden-dalton'] += 14
      scores['sandpoint-bonner'] -= 20
      break
    case 'acreage-privacy':
      scores['rathdrum-prairie'] += 36
      scores['sandpoint-bonner'] += 32
      scores['hayden-dalton'] += 30
      scores['post-falls'] += 10
      scores['coeur-dalene'] += 4
      break
  }

  // 2. Property architecture & parcel specialty
  switch (input.specialty) {
    case 'residential':
      scores['coeur-dalene'] += 12
      scores['post-falls'] += 12
      scores['hayden-dalton'] += 12
      scores['rathdrum-prairie'] += 8
      scores['sandpoint-bonner'] += 8
      break
    case 'new-construction':
      scores['post-falls'] += 30
      scores['coeur-dalene'] += 24
      scores['rathdrum-prairie'] += 18
      scores['hayden-dalton'] += 16
      scores['sandpoint-bonner'] += 4
      break
    case 'rv-garage-shop':
      scores['rathdrum-prairie'] += 30
      scores['hayden-dalton'] += 28
      scores['post-falls'] += 16
      scores['sandpoint-bonner'] += 14
      scores['coeur-dalene'] -= 6
      break
    case 'single-level-55':
      scores['post-falls'] += 30
      scores['hayden-dalton'] += 18
      scores['coeur-dalene'] += 16
      scores['rathdrum-prairie'] += 14
      scores['sandpoint-bonner'] -= 8
      break
    case 'adu-multigen':
      scores['coeur-dalene'] += 24
      scores['post-falls'] += 22
      scores['hayden-dalton'] += 22
      scores['rathdrum-prairie'] += 12
      scores['sandpoint-bonner'] += 10
      break
  }

  // 3. Snowfall elevation & winter maintenance posture
  switch (input.winter) {
    case 'low-snow-prairie':
      scores['post-falls'] += 26
      scores['rathdrum-prairie'] += 20
      scores['coeur-dalene'] += 12
      scores['hayden-dalton'] += 8
      scores['sandpoint-bonner'] -= 35
      break
    case 'hoa-plowed-turnkey':
      scores['post-falls'] += 24
      scores['coeur-dalene'] += 24
      scores['hayden-dalton'] += 14
      scores['rathdrum-prairie'] += 4
      scores['sandpoint-bonner'] -= 12
      break
    case 'mountain-timber-ok':
      scores['sandpoint-bonner'] += 28
      scores['hayden-dalton'] += 18
      scores['coeur-dalene'] += 14
      scores['rathdrum-prairie'] += 12
      scores['post-falls'] += 6
      break
  }

  // 4. Published market price band feasibility
  switch (input.budget) {
    case 'Under $500K':
      scores['post-falls'] += 30
      scores['rathdrum-prairie'] += 24
      scores['coeur-dalene'] += 18
      scores['hayden-dalton'] -= 8
      scores['sandpoint-bonner'] -= 8
      break
    case '$500K–$700K':
      scores['post-falls'] += 20
      scores['hayden-dalton'] += 20
      scores['rathdrum-prairie'] += 18
      scores['coeur-dalene'] += 18
      scores['sandpoint-bonner'] += 14
      break
    case '$700K–$1M':
      scores['coeur-dalene'] += 22
      scores['hayden-dalton'] += 22
      scores['rathdrum-prairie'] += 20
      scores['sandpoint-bonner'] += 18
      scores['post-falls'] += 14
      break
    case '$1M–$1.5M':
      scores['hayden-dalton'] += 26
      scores['coeur-dalene'] += 24
      scores['sandpoint-bonner'] += 22
      scores['post-falls'] += 12
      scores['rathdrum-prairie'] += 10
      break
    case '$1.5M+':
      scores['coeur-dalene'] += 30
      scores['sandpoint-bonner'] += 26
      scores['hayden-dalton'] += 24
      scores['post-falls'] += 14
      scores['rathdrum-prairie'] += 6
      break
  }

  const orderedIds = (Object.keys(scores) as NorthIdahoCorridorId[]).sort(
    (a, b) => scores[b] - scores[a],
  )
  const primaryCorridor = NORTH_IDAHO_CORRIDOR_PROFILES[orderedIds[0]]
  const secondaryCorridor = NORTH_IDAHO_CORRIDOR_PROFILES[orderedIds[1]]

  const recommendedDirectory = resolveRecommendedDirectory(input)
  const readinessTier = scoreReadinessTier('mls-match', input.timeline, input.position, false)

  const nextStepNote =
    readinessTier === 'Tier A (Priority Ready · 0–90d)'
      ? 'Priority 0–90 day window: Shirin will pull active private-remarks MLS sheets, check HOA/CCR or builder finished-cost addenda, and line up on-the-ground or live 4K video tours right away.'
      : readinessTier === 'Tier B (3–6m Narrowing)'
        ? 'Ideal 3–6 month narrowing window: compare closed-sale comps and winter/utility differences across your top two corridors now so you can tour decisively—and check in before any Visit #1 builder model-home stop.'
        : '6–12+ month research window: Shirin will send a low-pressure baseline packet covering seasonal timing, Idaho $125K homeowner exemption rules, and live corridor benchmarks—zero drip spam.'

  const fitHeadline = `${primaryCorridor.name} + ${secondaryCorridor.name}`
  const fitRationale = buildFitRationale(input, primaryCorridor, secondaryCorridor)

  return {
    input,
    primaryCorridor,
    secondaryCorridor,
    fitHeadline,
    fitRationale,
    recommendedDirectory,
    readinessTier,
    nextStepNote,
  }
}

function resolveRecommendedDirectory(
  input: Required<BuyerFitInput>,
): BuyerFitRecommendedDirectory {
  if (input.specialty === 'new-construction') {
    const highlight =
      input.budget === 'Under $500K'
        ? 'Sub-$500K new-build sweet spot: compare $375.6K Post Falls twin homes, $404K–$420K cottages/townhomes, $414,990+ Crown Reserve detached single-family homes, and $449,995 in-town Coeur d’Alene Pinewood condos (with 2-car garages & HOA snow coverage).'
        : 'Compare 12 audited 2026 spec & enclave options across 10 North Idaho builders—including rear-yard sod/fence gaps, Crew-Cab garage depths, and rate-buydown terms.'
    return {
      href: '/new-construction-directory',
      label: 'Explore Verified New Construction Directory',
      highlight,
    }
  }

  if (input.specialty === 'rv-garage-shop') {
    const highlight =
      input.budget === 'Under $500K'
        ? 'True 12–14 ft RV-door homes under $500K are scarce in Kootenai County—Shirin searches unmarked non-HOA shop lots across Rathdrum Prairie, Spirit Lake, and Priest River.'
        : 'Compare on-site drywall-to-door tape measurements (26’5" to 44’2" pull-through RV Super-Bays, 12-ft vs. 13’11"/14-ft clear doors) and 6-town shop rules.'
    return {
      href: '/rv-garage-directory',
      label: 'Explore Verified RV Garage & Shop Directory',
      highlight,
    }
  }

  if (input.specialty === 'single-level-55') {
    return {
      href: '/55-plus-single-level-directory',
      label: 'Explore 55+, Zero-Step & Single-Level Directory',
      highlight:
        'SRES®-curated comparison of age-qualified 55+ HOPA cottages (Trutina at North Place $415K–$527K w/ HOA snow/lawn options) alongside all-ages zero-step ranchers and Kootenai Health drive times.',
    }
  }

  if (input.specialty === 'adu-multigen') {
    return {
      href: '/relocating-to-north-idaho',
      label: 'Explore Complete North Idaho Relocation Hub',
      highlight:
        '80% of North Idaho casitas, carriage houses, and shop apartments sit hidden inside private MLS remarks (plus city SB 1354 ADU rules vs. the 10-acre Rathdrum Prairie Aquifer septic rule).',
    }
  }

  if (input.budget === 'Under $500K' && input.winter === 'hoa-plowed-turnkey') {
    return {
      href: '/new-construction-directory',
      label: 'Explore Sub-$500K Turnkey New Construction',
      highlight:
        'See $375.6K Post Falls twin homes, $404K–$420K cottages/townhomes, $414,990+ Crown Reserve detached single-family homes, and $449,995 in-town Coeur d’Alene Pinewood condos with 2-car garages and HOA exterior/snow coverage.',
    }
  }

  return {
    href: '/relocating-to-north-idaho',
    label: 'Explore Complete North Idaho Relocation Guide',
    highlight:
      'Compare parcel-specific property taxes ($125K Idaho homeowner exemption), town-by-town snow microclimates, well/septic vs. city sewer checks, and GEG airport drive times.',
  }
}

function buildFitRationale(
  input: Required<BuyerFitInput>,
  primary: BuyerFitCorridorProfile,
  secondary: BuyerFitCorridorProfile,
): string {
  const parts: string[] = [primary.physicalSummary]
  if (input.budget === 'Under $500K' && input.specialty === 'new-construction') {
    parts.push(
      'In the Under $500K new-construction band, focus directly on $375.6K Post Falls twin homes and $449,995 in-town Coeur d’Alene Pinewood 3-bed/2-car-garage residences before touring bare-dirt base-price specs.',
    )
  } else {
    parts.push(
      `Pair ${primary.name} alongside ${secondary.name} (${secondary.spokaneDriveTime}) to benchmark lot size, snow plowing, and closed-sale comps side by side.`,
    )
  }
  return parts.join(' ')
}

const CONTROL_STRIP = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g

function sanitizeSingleLine(raw: string, maxLen: number): string {
  return raw.replace(/[\r\n]+/g, ' ').replace(CONTROL_STRIP, '').trim().slice(0, maxLen)
}

export interface BuildScorecardDossierPayloadInput {
  fit: BuyerFitResult
  name: string
  email: string
  phone?: string
  listingOrNote?: string
  website?: string
  requestId: string
  sourcePath?: string
  submittedAt?: string
}

/**
 * Compiles all 5 Buyer Fit Scorecard answers + matched corridors + Readiness Tier
 * into an exact 7-key ContactInquiry payload for `POST /api/contact`.
 */
export function buildBuyerFitDossierPayload(
  input: BuildScorecardDossierPayloadInput,
): ContactInquiry {
  const cleanNote = sanitizeSingleLine(input.listingOrNote ?? '', 800)
  const looksLikeSpecificListing =
    /https?:\/\/|zillow\.com|redfin\.com|realtor\.com|\bmls\b|#?\d{2}-\d{3,}/i.test(cleanNote)

  const effectiveTier = looksLikeSpecificListing
    ? scoreReadinessTier('sanity-check', input.fit.input.timeline, input.fit.input.position, true)
    : input.fit.readinessTier
  const tierHeader = effectiveTier.replace(/^Tier /, 'TIER ')

  const lifestyleLabel =
    BUYER_FIT_LIFESTYLE_OPTIONS.find((o) => o.value === input.fit.input.lifestyle)?.label ??
    input.fit.input.lifestyle
  const specialtyLabel =
    BUYER_FIT_SPECIALTY_OPTIONS.find((o) => o.value === input.fit.input.specialty)?.label ??
    input.fit.input.specialty
  const winterLabel =
    BUYER_FIT_WINTER_OPTIONS.find((o) => o.value === input.fit.input.winter)?.label ??
    input.fit.input.winter
  const timelineLabel =
    MOVE_TIMELINE_OPTIONS.find((o) => o.value === input.fit.input.timeline)?.fullLabel ??
    input.fit.input.timeline
  const positionLabel =
    BUYING_POSITION_OPTIONS.find((o) => o.value === input.fit.input.position)?.fullLabel ??
    input.fit.input.position

  const cleanPath = (input.sourcePath ?? '/buyers#fit-finder').startsWith('/')
    ? (input.sourcePath ?? '/buyers#fit-finder')
    : `/${input.sourcePath}`
  const timestampIso = sanitizeSingleLine(input.submittedAt ?? new Date().toISOString(), 40)

  const headerLine = looksLikeSpecificListing
    ? `[Pre-Tour Listing & Builder Sanity Check — ${tierHeader}]`
    : `[North Idaho Buyer Dossier — ${tierHeader}]`

  const messageLines = [
    headerLine,
    `Readiness Tier: ${effectiveTier}`,
    'Mode: 60-Second North Idaho Fit & Readiness Scorecard',
    `Source Guide: ${BASE_URL}${cleanPath}`,
    `Matched Primary Corridor: ${input.fit.primaryCorridor.name} (${input.fit.primaryCorridor.priceBand})`,
    `Matched Secondary Corridor: ${input.fit.secondaryCorridor.name} (${input.fit.secondaryCorridor.priceBand})`,
    `Recommended Hub: ${BASE_URL}${input.fit.recommendedDirectory.href}`,
    `1. Daily Priority: ${lifestyleLabel}`,
    `2. Property / Garage Specialty: ${specialtyLabel}`,
    `3. Winter & Snow Posture: ${winterLabel}`,
    `4. Target Budget: ${input.fit.input.budget}`,
    `5. Move Window: ${timelineLabel}`,
    `Buying Position: ${positionLabel}`,
    ...(cleanNote ? [`Listing Link / Buyer Must-Haves: ${cleanNote}`] : []),
    `Compiled UTC: ${timestampIso}`,
  ]

  const helpType: HelpType =
    input.fit.input.timeline === '0-90-days' || looksLikeSpecificListing ? 'Buying' : 'Relocating'

  return {
    name: sanitizeSingleLine(input.name, 100),
    email: sanitizeSingleLine(input.email, 254),
    phone: sanitizeSingleLine(input.phone ?? '', 40),
    helpType,
    message: messageLines.join('\n').replace(CONTROL_STRIP, '').slice(0, 4_800),
    website: (input.website ?? '').replace(CONTROL_STRIP, '').trim(),
    requestId: input.requestId.trim(),
  }
}
