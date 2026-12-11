import { BASE_URL } from './business.ts'
import type { ContactInquiry } from './inquiry-validation.ts'

export type HandPickedVariant =
  | 'rv-shop'
  | 'adu-multigen'
  | 'new-construction'
  | 'senior-single-level'
  | 'barndominium'
  | 'relocation-custom'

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
    eyebrow: 'SKIP BROKEN PORTAL FILTERS · PERSONAL MLS PULL',
    headline: 'Want Shirin’s Hand-Picked List of True 12–14 Ft Door RV-Shop Homes?',
    subhead:
      'Because Zillow and public MLS checkboxes miss unmarked shops and misstate interior bay depth, tap what needs to fit below — Shirin will personally pull and email the active North Idaho listings (and quiet builder specs) that actually clear your rig.',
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
    eyebrow: 'HIDDEN MLS REMARKS SEARCH · SRES® MULTI-GEN',
    headline: 'Want Shirin’s Hand-Picked List of Active ADU, Guest-House & In-Law Homes?',
    subhead:
      'Public portals have no ADU checkbox—hiding 80% of carriage houses, casitas, and shop apartments inside private agent remarks. Tap your family’s setup below and Shirin will email the verified active matches.',
    chips: [
      'Zero-Step Ground-Floor Casita / Suite',
      'Detached Guest House (City Sewer)',
      'Acreage Home + Shop Apartment',
      'Daylight-Basement Dual Living',
      'ADU-Eligible Lot to Build',
    ],
    defaultBudget: '$700K–$1M',
    notePlaceholder: 'e.g. Zero stairs for parents, separate kitchen, or selling 2 homes…',
  },
  'new-construction': {
    label: 'New Construction & True Finished-Cost Audit',
    eyebrow: 'ZERO-LOCK-IN BUYER COURTESY · TRUE FINISHED-COST CHECK',
    headline: 'Want Shirin’s Unbiased Move-In-Ready & True Finished-Cost Breakdown?',
    subhead:
      'Asking a question here never locks you into an agency contract — tell Shirin your floor-plan and budget goals and she’ll email active move-in-ready specs, true yard/fence inclusions, and how to keep your builder-paid representation options open before signing in at a model home.',
    chips: [
      'Single-Level Rancher',
      'Main-Floor Primary + Upstairs Guest Rooms',
      'New Build w/ 3-Car or RV Bay',
      'Turnkey Sod, Sprinklers & Fence',
      'Compare Published Builder Terms',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder: 'e.g. 30–60 day move-in, fenced yard for dog, or comparing builders…',
  },
  'senior-single-level': {
    label: '55+ & True Single-Level Homes (SRES®)',
    eyebrow: 'SRES® SCREENED · STEP-FREE & LOW-MAINTENANCE',
    headline: 'Want Shirin’s Hand-Picked List of True Single-Level & 55+ Homes?',
    subhead:
      'Public “Master on Main” checkboxes break on North Idaho portals. Tap what matters most and Shirin will personally pull verified single-level ranchers and 55+ cottages matching your criteria.',
    chips: [
      '55+ Community (Trutina / Cottages)',
      'All-Ages Single-Level Rancher',
      'HOA Snow & Lawn Care Included',
      'Zero-Step Entry / Wide Doors',
      '3-Car Garage / Hobby Space',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder: 'e.g. Zero-step garage entry, close to Kootenai Health, or downsizing…',
  },
  barndominium: {
    label: 'Barndominiums, Shouses & Barndo-Ready Acreage',
    eyebrow: 'ZERO-RESULT PORTAL FIX · PRIVATE MLS REMARKS PULL',
    headline: 'Want Shirin’s Hand-Picked List of Permitted North Idaho Barndominiums, Shouses & Barndo-Ready Land?',
    subhead:
      'Selecting “Barndominium” or “Shouse” on public portals returns 0 Idaho results because Coeur d’Alene MLS hides shop-homes inside agent remarks. Tap what you want below — Shirin will personally pull active permitted shouses and unrestricted 1–20 acre homesites.',
    chips: [
      'Move-In-Ready Permitted Barndo / Shouse',
      'Integrated 12–14 Ft RV / Boat / Shop Bay',
      'Single-Level Radiant-Floor Living (Zero Stairs)',
      '1–20 Ac Unrestricted Land to Build',
      'Conventional / Construction-Loan Eligible',
    ],
    defaultBudget: '$700K–$1M',
    notePlaceholder: 'e.g. 2,000+ sq ft living + 40x60 shop, 2–5 flat acres near Rathdrum/Hayden, or timeline…',
  },
  'relocation-custom': {
    label: 'Relocation, Snow-Zone & Custom Neighborhood Match',
    eyebrow: 'SKIP GENERIC PORTAL GRIDS · PERSONAL MLS PULL',
    headline: 'Want Shirin’s Hand-Picked List of North Idaho Homes Matching Your Priorities?',
    subhead:
      'Public portals can’t filter by snow belt, HOA plowing, non-HOA short-term rental eligibility, or real shop/RV clearance. Tap what matters below — Shirin will personally pull and email active Coeur d’Alene MLS matches.',
    chips: [
      'Low-Snow Prairie / HOA Plowed',
      'True Single-Level / 55+ Cottage',
      'Shop, RV Garage or 0.5–5+ Acres',
      'No-HOA / STR & Airbnb Friendly',
      'Fast Spokane Airport (GEG) / Lake Access',
    ],
    defaultBudget: '$500K–$700K',
    notePlaceholder: 'e.g. Moving from WA/CA/AZ, max 40" snow, non-HOA, or summer timeline…',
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
  if (/athol|spirit lake|sandpoint|bonner/i.test(trimmed)) return 'Athol, Spirit Lake & Sandpoint'
  if (/coeur/i.test(trimmed)) return "Coeur d'Alene In-Town"
  return 'Open Across North Idaho'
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
}

/**
 * Produces an exact 7-key ContactInquiry payload matching `validateInquiry` in
 * `lib/inquiry-validation.ts` (`['name', 'email', 'phone', 'helpType', 'message', 'website', 'requestId']`).
 */
export function buildHandPickedInquiryPayload(input: BuildHandPickedPayloadInput): ContactInquiry {
  const cfg = HAND_PICKED_CONFIGS[input.variant]
  const cleanPath = input.sourcePath.startsWith('/') ? input.sourcePath : `/${input.sourcePath}`
  const cleanNote = sanitizeSingleLine(input.note ?? '', 800)
  const specsLine =
    input.selectedChips.length > 0
      ? input.selectedChips.map((c) => sanitizeSingleLine(c, 120)).join(' · ')
      : 'Open — send best active matches'

  const messageLines = [
    `[Hand-Picked MLS Match List Request — ${cfg.label}]`,
    `Source Guide: ${BASE_URL}${cleanPath}`,
    `Selected Criteria: ${specsLine}`,
    `Target Budget: ${sanitizeSingleLine(input.budget, 80)}`,
    `Preferred Corridor: ${sanitizeSingleLine(input.corridor, 80)}`,
    ...(cleanNote ? [`Buyer Note / Must-Haves: ${cleanNote}`] : []),
  ]

  const compiledMessage = messageLines.join('\n').replace(CONTROL_STRIP, '').slice(0, 4_800)

  return {
    name: sanitizeSingleLine(input.name, 100),
    email: sanitizeSingleLine(input.email, 254),
    phone: sanitizeSingleLine(input.phone ?? '', 40),
    helpType: 'Buying',
    message: compiledMessage,
    website: (input.website ?? '').replace(CONTROL_STRIP, '').trim(),
    requestId: input.requestId.trim(),
  }
}
