import { BASE_URL } from './business.ts'
import type { ContactInquiry, HelpType } from './inquiry-validation.ts'

export type HandPickedVariant =
  | 'rv-shop'
  | 'adu-multigen'
  | 'new-construction'
  | 'senior-single-level'
  | 'barndominium'
  | 'relocation-custom'
  | 'seller-valuation'

export type ConciergeMode = 'mls-match' | 'sanity-check' | 'town-fit'

export type MoveTimeline = '0-90-days' | '3-6-months' | '6-12-plus-months'

export type BuyingPosition = 'cash-preapproved' | 'selling-first' | 'exploring'

export type ReadinessTier =
  | 'Tier A (Priority Ready · 0–90d)'
  | 'Tier B (3–6m Narrowing)'
  | 'Tier C (6–12m+ Watch)'

export const MOVE_TIMELINE_OPTIONS: readonly {
  value: MoveTimeline
  shortLabel: string
  fullLabel: string
}[] = [
  {
    value: '0-90-days',
    shortLabel: '0–90 Days',
    fullLabel: '0–90 Days · Ready / Touring Soon',
  },
  {
    value: '3-6-months',
    shortLabel: '3–6 Months',
    fullLabel: '3–6 Months',
  },
  {
    value: '6-12-plus-months',
    shortLabel: '6–12+ Months',
    fullLabel: '6–12+ Months · Early Research',
  },
] as const

export const BUYING_POSITION_OPTIONS: readonly {
  value: BuyingPosition
  shortLabel: string
  fullLabel: string
}[] = [
  {
    value: 'cash-preapproved',
    shortLabel: 'Cash / Pre-Approved',
    fullLabel: 'Cash or Pre-Approved',
  },
  {
    value: 'selling-first',
    shortLabel: 'Home to Sell First',
    fullLabel: 'Selling Current Home First',
  },
  {
    value: 'exploring',
    shortLabel: 'Exploring',
    fullLabel: 'Exploring Options',
  },
] as const

export const SANITY_CHECK_FOCUS_CHIPS = [
  'Full MLS Notes & Seller Disclosures',
  'HOA Rules, Shops & Short-Term Rentals',
  'What’s Included in a New Build (Sod, Fence, A/C)',
  'Winter Snow, Driveway, Well & Septic',
  'Recent Sold Prices Nearby',
] as const

export const HAND_PICKED_BUDGETS = [
  'Under $500K',
  '$500K–$700K',
  '$700K–$1M',
  '$1M–$1.5M',
  '$1.5M+',
  'Pooling Two Home Sales / Cash',
] as const

export const HAND_PICKED_CORRIDORS = [
  'Open Across North Idaho',
  'Post Falls & Rathdrum',
  'Hayden, Dalton Gardens & CdA',
  "Coeur d'Alene In-Town",
  'Athol, Spirit Lake & Sandpoint',
] as const

export interface HandPickedVariantConfig {
  label: string
  eyebrow: string
  headline: string
  subhead: string
  chips: readonly string[]
  defaultBudget: (typeof HAND_PICKED_BUDGETS)[number]
  notePlaceholder: string
}

export const HAND_PICKED_CONFIGS: Record<HandPickedVariant, HandPickedVariantConfig> = {
  'rv-shop': {
    label: 'RV-Garage & Shop Homes',
    eyebrow: 'PERSONAL NORTH IDAHO HOME SEARCH · RV & SHOP HOMES',
    headline:
      'Looking for a Home With a Real 12–14 Ft RV or Shop Door? Let Me Hand-Pick a List for You.',
    subhead:
      'Because Zillow checkboxes miss unmarked shops and often misstate interior bay depth, tap what needs to fit below and I’ll personally pull active North Idaho homes that clear your rig — or switch to the second tab if you already have a specific home you’d like me to look into.',
    chips: [
      "High-Roof Sprinter / Class B (12'+ Door)",
      "Class A / 5th-Wheel (14' Door · 40'+ Deep)",
      'Wakeboat / Tow Rig',
      'Heated Workshop / Lift Bay',
      '0.5–5+ Acre No-HOA Lot',
    ],
    defaultBudget: '$700K–$1M',
    notePlaceholder: 'e.g. 24-ft Sprinter w/ rooftop A/C, 38-ft 5th wheel, or summer timeline…',
  },
  'adu-multigen': {
    label: 'ADU, Guest-House & Multi-Generational Homes',
    eyebrow: 'PERSONAL HOME SEARCH · GUEST HOUSES & MULTI-GEN',
    headline:
      'Looking for an ADU, Guest House, or In-Law Setup? I’d Love to Pull Active Matches for You.',
    subhead:
      'Public search portals don’t have a reliable ADU filter, so most carriage houses, casitas, and shop apartments stay tucked inside full MLS notes. Tap what fits your household below — or share a specific home on the second tab and I’ll check its zoning and septic details for you.',
    chips: [
      'Zero-Step Ground-Floor Casita / Suite',
      'Detached Guest House (City Sewer)',
      'Acreage Home + Shop Apartment',
      'Daylight-Basement Dual Living',
      'ADU-Eligible Lot to Build',
    ],
    defaultBudget: '$700K–$1M',
    notePlaceholder: 'e.g. Zero-step suite, separate kitchen, or pooling two home sales…',
  },
  'new-construction': {
    label: 'New Construction & True Finished-Cost Audit',
    eyebrow: 'FRIENDLY LOCAL GUIDANCE · NEW CONSTRUCTION',
    headline:
      'Comparing New Builds? I’m Happy to Share Move-In-Ready Homes & What’s Actually Included.',
    subhead:
      'Asking a question is always free with zero obligation — tap what you’re looking for below (or share a builder community on the second tab) and I’ll email current move-in-ready homes, what’s actually included like sod, fencing, and A/C, and how to keep your buyer-representation options open before visiting a model home.',
    chips: [
      'Single-Level Rancher',
      'Main-Floor Primary + Upstairs Guest Rooms',
      'New Build w/ 3-Car or RV Bay',
      'Turnkey Sod, Sprinklers & Fence',
      'Compare Published Builder Terms',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder: 'e.g. 30–60 day move-in, fenced yard, or comparing two builders…',
  },
  'senior-single-level': {
    label: '55+ & True Single-Level Homes (SRES®)',
    eyebrow: 'SRES® PERSONAL SEARCH · SINGLE-LEVEL & 55+ HOMES',
    headline:
      'Looking for a True Step-Free Single-Level or 55+ Home? Let Me Send Over the Best Matches.',
    subhead:
      'Online “single-level” filters often include homes with sunken rooms or garage stairs. Tap what matters most below and I’ll personally pull step-free ranchers and 55+ cottages — or share a specific home on the second tab so I can check entry steps and HOA snow care for you.',
    chips: [
      '55+ Community (Trutina / Cottages)',
      'All-Ages Single-Level Rancher',
      'HOA Snow & Lawn Care Included',
      'Zero-Step Entry / Wide Doors',
      '3-Car Garage / Hobby Space',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder: 'e.g. Zero-step garage entry, proximity to Kootenai Health, or downsizing…',
  },
  barndominium: {
    label: 'Barndominiums, Shouses & Barndo-Ready Acreage',
    eyebrow: 'PERSONAL HOME SEARCH · BARNDOMINIUMS & ACREAGE',
    headline:
      'Looking for a Permitted North Idaho Barndominium, Shouse, or Acreage to Build?',
    subhead:
      'Typing “barndominium” or “shouse” into big real-estate portals usually turns up zero results because local listings describe shop-homes inside the full MLS notes. Tap what you have in mind below — or share a rural property on the second tab and I’ll look into its permits and loan details for you.',
    chips: [
      'Move-In-Ready Permitted Barndo / Shouse',
      'Integrated 12–14 Ft RV / Boat / Shop Bay',
      'Single-Level Radiant-Floor Living (Zero Stairs)',
      '1–20 Ac Unrestricted Land to Build',
      'Conventional / Construction-Loan Eligible',
    ],
    defaultBudget: '$700K–$1M',
    notePlaceholder:
      'e.g. 2,000+ sq ft living + 40x60 shop, 2–5 flat acres near Rathdrum/Hayden, or timeline…',
  },
  'relocation-custom': {
    label: 'Relocation, Snow-Zone & Custom Neighborhood Match',
    eyebrow: 'PERSONAL NORTH IDAHO HOME SEARCH',
    headline: 'Tell Me How You Want to Live — I’ll Hand-Pick North Idaho Homes That Actually Fit.',
    subhead:
      'National portals can’t filter by snow belt, HOA plowing, non-HOA flexibility, or real shop and RV clearance. Tap what matters to you below and I’ll email active matches — or switch tabs if you already spotted a home you’d like me to look into.',
    chips: [
      'Low-Snow Prairie / HOA Plowed',
      'True Single-Level / 55+ Cottage',
      'Shop, RV Garage or 0.5–5+ Acres',
      'No-HOA / STR & Airbnb Friendly',
      'Fast Spokane Airport (GEG) / Lake Access',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder: 'e.g. Moving from WA/CA/AZ, max 40" snow, non-HOA, or target move month…',
  },
  'seller-valuation': {
    label: 'North Idaho Home Valuation & Closed-Comp Review',
    eyebrow: 'HONEST LOCAL READ · RECENT SOLD HOMES',
    headline: 'Curious What Your North Idaho Home Would Actually Sell For Today?',
    subhead:
      'Automated online estimates miss heated shops, RV bays, finished landscaping, view corridors, and competing new-build incentives. Tap what would be most helpful below — I’ll personally pull recent closed sales nearby and email you a straightforward, zero-pressure read.',
    chips: [
      'Closed-Sale Comps (Not Portal Zestimates)',
      'Shop / RV Bay / Acreage Valuation',
      'Sell Now vs. Wait Timing Read',
      'Net Proceeds & Prep Checklist',
      'Buying & Selling Simultaneously',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder:
      'e.g. Street address or subdivision, shop/RV bay dimensions, upgrades, or target listing window…',
  },
}

const CONTROL_STRIP = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g

function sanitizeSingleLine(raw: string, maxLen: number): string {
  return raw.replace(/[\r\n]+/g, ' ').replace(CONTROL_STRIP, '').trim().slice(0, maxLen)
}

export function normalizeCorridor(defaultArea?: string): string {
  if (!defaultArea) return 'Open Across North Idaho'
  const trimmed = defaultArea.trim()
  if ((HAND_PICKED_CORRIDORS as readonly string[]).includes(trimmed)) {
    return trimmed
  }
  if (/hayden|dalton/i.test(trimmed)) return 'Hayden, Dalton Gardens & CdA'
  if (/post falls|rathdrum/i.test(trimmed)) return 'Post Falls & Rathdrum'
  if (/athol|spirit lake|sandpoint|bonner|priest/i.test(trimmed)) {
    return 'Athol, Spirit Lake & Sandpoint'
  }
  if (/coeur|\bcda\b/i.test(trimmed)) return "Coeur d'Alene In-Town"
  return 'Open Across North Idaho'
}

export function scoreReadinessTier(
  mode: ConciergeMode,
  timeline: MoveTimeline,
  _position: BuyingPosition,
  targetListingOrHasTarget?: string | boolean,
): ReadinessTier {
  void _position
  const hasTarget =
    targetListingOrHasTarget === undefined
      ? mode === 'sanity-check'
      : typeof targetListingOrHasTarget === 'string'
        ? targetListingOrHasTarget.trim().length > 0
        : Boolean(targetListingOrHasTarget)

  if (timeline === '0-90-days' || (mode === 'sanity-check' && hasTarget)) {
    return 'Tier A (Priority Ready · 0–90d)'
  }
  if (timeline === '3-6-months') {
    return 'Tier B (3–6m Narrowing)'
  }
  return 'Tier C (6–12m+ Watch)'
}

export interface BuildHandPickedPayloadInput {
  variant: HandPickedVariant
  sourcePath: string
  selectedChips: string[]
  budget: string
  corridor: string
  name: string
  email: string
  phone?: string
  note?: string
  website?: string
  requestId: string
  mode?: ConciergeMode
  targetListing?: string
  timeline?: MoveTimeline
  position?: BuyingPosition
  via?: 'direct' | 'agent' | 'webmcp'
  submittedAt?: string
}

/**
 * Produces an exact 7-key ContactInquiry payload matching `validateInquiry` in
 * `lib/inquiry-validation.ts` (`['name', 'email', 'phone', 'helpType', 'message', 'website', 'requestId']`).
 */
export function buildHandPickedInquiryPayload(input: BuildHandPickedPayloadInput): ContactInquiry {
  const cfg = HAND_PICKED_CONFIGS[input.variant]
  const isSeller = input.variant === 'seller-valuation'
  const mode: ConciergeMode = isSeller ? 'mls-match' : (input.mode ?? 'mls-match')
  const timeline: MoveTimeline = input.timeline ?? '3-6-months'
  const position: BuyingPosition = input.position ?? 'exploring'
  const via = input.via ?? 'direct'

  const cleanPath = input.sourcePath.startsWith('/') ? input.sourcePath : `/${input.sourcePath}`
  const cleanNote = sanitizeSingleLine(input.note ?? '', 800)
  const cleanTarget = sanitizeSingleLine(input.targetListing ?? '', 400)

  const tier = scoreReadinessTier(mode, timeline, position, cleanTarget)
  const tierHeaderBadge = tier.replace(/^Tier /, 'TIER ')

  const timelineLabel =
    MOVE_TIMELINE_OPTIONS.find((opt) => opt.value === timeline)?.fullLabel ?? timeline
  const positionLabel =
    BUYING_POSITION_OPTIONS.find((opt) => opt.value === position)?.fullLabel ?? position

  const specsLine =
    input.selectedChips.length > 0
      ? input.selectedChips.map((c) => sanitizeSingleLine(c, 120)).join(' · ')
      : isSeller
        ? 'Closed-Sale Comps & Local Valuation Read'
        : mode === 'sanity-check'
          ? 'Private MLS Remarks, CCR/HOA Rules & True Finished-Cost Check'
          : 'Open — send best active matches'

  const headerLine = isSeller
    ? `[North Idaho Seller Valuation — ${tierHeaderBadge}]`
    : mode === 'sanity-check'
      ? `[Pre-Tour Listing & Builder Sanity Check — ${tierHeaderBadge}]`
      : `[North Idaho Buyer Dossier — ${tierHeaderBadge}]`

  const modeLine = isSeller
    ? `Mode: Seller Closed-Comp Valuation (${cfg.label})`
    : mode === 'sanity-check'
      ? `Mode: Pre-Tour Listing & Builder Sanity-Check (${cfg.label})`
      : `Mode: Hand-Picked Hidden-Remarks MLS Match List (${cfg.label})`

  const timestampIso = sanitizeSingleLine(input.submittedAt ?? new Date().toISOString(), 40)

  const messageLines: string[] = [
    headerLine,
    `Readiness Tier: ${tier}`,
    modeLine,
    `Source Guide: ${BASE_URL}${cleanPath}`,
    ...(mode === 'sanity-check'
      ? [
          `Target Listing / Builder Sheet: ${cleanTarget || 'Not specified — see notes below'}`,
          `Sanity-Check Focus: ${specsLine}`,
        ]
      : [
          ...(cleanTarget ? [`Property / Community: ${cleanTarget}`] : []),
          `Selected Criteria: ${specsLine}`,
        ]),
    `Move Window: ${timelineLabel}`,
    ...(isSeller
      ? [
          `Estimated Value Band: ${sanitizeSingleLine(input.budget, 80)}`,
          `Property Corridor: ${sanitizeSingleLine(input.corridor, 80)}`,
        ]
      : [
          `Buying Position: ${positionLabel}`,
          `Target Budget: ${sanitizeSingleLine(input.budget, 80)}`,
          `Preferred Corridor: ${sanitizeSingleLine(input.corridor, 80)}`,
        ]),
    `Referral Channel: ${via}`,
    ...(cleanNote
      ? [`${isSeller ? 'Seller Notes / Property Details' : 'Buyer Notes / Must-Haves'}: ${cleanNote}`]
      : []),
    `Compiled UTC: ${timestampIso}`,
  ]

  const compiledMessage = messageLines.join('\n').replace(CONTROL_STRIP, '').slice(0, 4_800)

  const helpType: HelpType = isSeller
    ? 'Selling'
    : input.variant === 'relocation-custom' && timeline !== '0-90-days'
      ? 'Relocating'
      : 'Buying'

  return {
    name: sanitizeSingleLine(input.name, 100),
    email: sanitizeSingleLine(input.email, 254),
    phone: sanitizeSingleLine(input.phone ?? '', 40),
    helpType,
    message: compiledMessage,
    website: (input.website ?? '').replace(CONTROL_STRIP, '').trim(),
    requestId: input.requestId.trim(),
  }
}
