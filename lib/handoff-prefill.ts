import { AGENT_NAME, BASE_URL, LICENSE_LABEL, PHONE_DISPLAY } from './business.ts'
import {
  HAND_PICKED_BUDGETS,
  HAND_PICKED_CONFIGS,
  SANITY_CHECK_FOCUS_CHIPS,
  normalizeCorridor,
  type BuyingPosition,
  type ConciergeMode,
  type HandPickedVariant,
  type MoveTimeline,
} from './hand-picked-list.ts'
import { HELP_TYPES, type HelpType } from './inquiry-validation.ts'

export type HandoffChannel = 'direct' | 'agent' | 'webmcp'

export type NorthIdahoCityFilter =
  | 'all'
  | 'Post Falls'
  | "Coeur d'Alene"
  | 'Hayden'
  | 'Rathdrum'
  | 'Sandpoint'

export type DirectoryFocus =
  | 'all'
  | 'new-construction'
  | 'rv-garage-shop'
  | '55-plus-single-level'

const CONTROL_STRIP = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g

function sanitizeSingleLine(raw: string | null | undefined, maxLen: number): string {
  if (typeof raw !== 'string') return ''
  return raw
    .replace(/[\r\n]+/g, ' ')
    .replace(CONTROL_STRIP, '')
    .replace(/\b(?:javascript|data|vbscript|file):/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

function sanitizeMultiLine(raw: string | null | undefined, maxLen: number): string {
  if (typeof raw !== 'string') return ''
  return raw
    .replace(/\r\n/g, '\n')
    .replace(CONTROL_STRIP, '')
    .replace(/\b(?:javascript|data|vbscript|file):/gi, '')
    .trim()
    .slice(0, maxLen)
}

function firstParam(params: URLSearchParams, keys: readonly string[]): string | null {
  for (const key of keys) {
    const val = params.get(key)
    if (val && val.trim() !== '') return val
  }
  return null
}

export function resolveMoveTimeline(raw: string | null | undefined): MoveTimeline | null {
  if (!raw) return null
  const clean = raw.trim().toLowerCase()
  if (
    clean === '0-90-days' ||
    clean === '0-90' ||
    clean === 'now' ||
    clean === 'asap' ||
    clean.includes('90') ||
    clean.includes('60') ||
    clean.includes('30') ||
    clean.includes('ready') ||
    clean.includes('soon')
  ) {
    return '0-90-days'
  }
  if (
    clean === '3-6-months' ||
    clean === '3-6' ||
    clean.includes('3-6') ||
    clean.includes('3–6') ||
    clean.includes('three')
  ) {
    return '3-6-months'
  }
  if (
    clean === '6-12-plus-months' ||
    clean === '6-12' ||
    clean === '6-plus' ||
    clean === '6+' ||
    clean.includes('6-12') ||
    clean.includes('6–12') ||
    clean.includes('12') ||
    clean.includes('year') ||
    clean.includes('early')
  ) {
    return '6-12-plus-months'
  }
  return null
}

export function resolveBuyingPosition(raw: string | null | undefined): BuyingPosition | null {
  if (!raw) return null
  const clean = raw.trim().toLowerCase()
  if (
    clean === 'cash-preapproved' ||
    clean.includes('cash') ||
    clean.includes('pre-approv') ||
    clean.includes('preapprov')
  ) {
    return 'cash-preapproved'
  }
  if (
    clean === 'selling-first' ||
    clean.includes('sell') ||
    clean.includes('contingent') ||
    clean.includes('home first')
  ) {
    return 'selling-first'
  }
  if (clean === 'exploring' || clean.includes('explor') || clean.includes('research')) {
    return 'exploring'
  }
  return null
}

function resolveBudget(raw: string | null | undefined): string | null {
  if (!raw) return null
  const clean = raw.trim().toLowerCase()
  for (const b of HAND_PICKED_BUDGETS) {
    if (b.toLowerCase() === clean) return b
  }
  if (clean.includes('cash') || clean.includes('two') || clean.includes('pool')) {
    return 'Pooling Two Home Sales / Cash'
  }

  const numMatch = clean.replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*([km])?/)
  if (numMatch) {
    const val = Number.parseFloat(numMatch[1])
    const unit = numMatch[2]
    let dollars = val
    if (unit === 'm') dollars = val * 1_000_000
    else if (unit === 'k') dollars = val * 1_000
    else if (val < 10) dollars = val * 1_000_000
    else if (val < 5_000) dollars = val * 1_000

    if (clean.includes('under') && dollars <= 500_000) return 'Under $500K'
    if (dollars < 500_000) return 'Under $500K'
    if (dollars < 700_000) return '$500K–$700K'
    if (dollars < 1_000_000) return '$700K–$1M'
    if (dollars < 1_500_000 && !(dollars === 1_500_000 && clean.includes('+'))) {
      return '$1M–$1.5M'
    }
    return '$1.5M+'
  }

  if (clean.includes('under')) return 'Under $500K'
  return null
}

function resolveHelpType(raw: string | null | undefined): HelpType | null {
  if (!raw) return null
  const clean = raw.trim().toLowerCase()
  for (const h of HELP_TYPES) {
    if (h.toLowerCase() === clean) return h
  }
  if (clean.includes('buy') || clean.includes('new') || clean.includes('sanity')) return 'Buying'
  if (clean.includes('sell') || clean.includes('list')) return 'Selling'
  if (clean.includes('reloc') || clean.includes('mov')) return 'Relocating'
  if (clean.includes('explor') || clean.includes('question')) return 'Just Exploring'
  return null
}

export interface ParsedContactPrefill {
  mode: 'message' | 'call'
  name: string
  email: string
  phone: string
  helpType: HelpType | ''
  message: string
  prefilledFields: string[]
  via: HandoffChannel
}

export function parseContactPrefill(
  search: string | URLSearchParams,
): ParsedContactPrefill {
  const params =
    typeof search === 'string'
      ? new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
      : search

  const modeRaw = (params.get('mode') || params.get('topic') || '').trim().toLowerCase()
  const mode: 'message' | 'call' =
    modeRaw === 'call' || modeRaw === '15-min-call' ? 'call' : 'message'

  const name = sanitizeSingleLine(firstParam(params, ['name']), 100)
  const email = sanitizeSingleLine(firstParam(params, ['email']), 254)
  const phone = sanitizeSingleLine(firstParam(params, ['phone', 'tel']), 40)
  const helpType = resolveHelpType(firstParam(params, ['helpType', 'intent'])) ?? ''

  const community = sanitizeSingleLine(firstParam(params, ['community']), 240)
  const listing = sanitizeSingleLine(
    firstParam(params, ['listing', 'listingUrl', 'property', 'address', 'mls']),
    400,
  )
  const builder = sanitizeSingleLine(firstParam(params, ['builder']), 120)
  const city = sanitizeSingleLine(firstParam(params, ['city', 'corridor', 'area']), 100)
  const rawBudget = sanitizeSingleLine(firstParam(params, ['budget', 'price']), 80)
  const budget = resolveBudget(rawBudget) ?? rawBudget

  const rawMessage = sanitizeMultiLine(
    firstParam(params, ['message', 'notes', 'note', 'summary']),
    4200,
  )

  const contextLines: string[] = []
  if (community) {
    contextLines.push(
      `Pre-Visit New-Build Questions & True Finished-Cost Check: ${community}${
        builder ? ` (${builder})` : ''
      }`,
    )
  } else if (listing) {
    contextLines.push(
      `Property / Listing Reference: ${listing}${builder ? ` (${builder})` : ''}`,
    )
  }
  if (city || budget) {
    const scopeParts = [city ? `Area: ${city}` : '', budget ? `Budget: ${budget}` : ''].filter(
      Boolean,
    )
    contextLines.push(`Target Search Scope — ${scopeParts.join(' · ')}`)
  }

  const contextPrefix = contextLines.join('\n')
  const message = [contextPrefix, rawMessage].filter(Boolean).join('\n\n').slice(0, 4500)

  const prefilledFields: string[] = []
  if (name) prefilledFields.push('name')
  if (email) prefilledFields.push('email')
  if (phone) prefilledFields.push('phone')
  if (helpType) prefilledFields.push('helpType')
  if (city) prefilledFields.push('city')
  if (budget) prefilledFields.push('budget')
  if (listing) prefilledFields.push('listing')
  if (community) prefilledFields.push('community')
  if (message) prefilledFields.push('message')

  const viaRaw = (params.get('via') || params.get('handoff') || '').trim().toLowerCase()
  const via: HandoffChannel =
    viaRaw === 'webmcp'
      ? 'webmcp'
      : viaRaw === 'agent' || viaRaw === 'assistant'
        ? 'agent'
        : 'direct'

  return {
    mode,
    name,
    email,
    phone,
    helpType: helpType || (community || listing ? 'Buying' : ''),
    message,
    prefilledFields,
    via,
  }
}

export interface ParsedHandPickedPrefill {
  intent: ConciergeMode | null
  listing: string
  selectedChips: string[] | null
  sanityChips: string[] | null
  timeline: MoveTimeline | null
  position: BuyingPosition | null
  budget: string | null
  corridor: string | null
  name: string
  email: string
  phone: string
  note: string
  prefilledFields: string[]
  via: HandoffChannel
}

export function parseHandPickedPrefill(
  search: string | URLSearchParams,
  variant: HandPickedVariant,
): ParsedHandPickedPrefill {
  const params =
    typeof search === 'string'
      ? new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
      : search

  const config = HAND_PICKED_CONFIGS[variant]
  const chipsRaw = firstParam(params, ['chips', 'criteria', 'mustHaves'])
  let selectedChips: string[] | null = null
  let sanityChips: string[] | null = null
  if (chipsRaw) {
    const tokens = chipsRaw
      .split(/[,|]/)
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
    const matched = config.chips.filter((chip) => {
      const lowerChip = chip.toLowerCase()
      return tokens.some((tok) => lowerChip.includes(tok))
    })
    if (matched.length > 0) selectedChips = matched

    const sanityKeywordMap: readonly (readonly string[])[] = [
      ['remarks', 'remark', 'notes', 'disclosure'],
      ['hoa', 'ccr', 'cc&r', 'str', 'shop', 'rental'],
      ['sod', 'fence', 'a/c', 'ac', 'included', 'finished', 'builder'],
      ['snow', 'winter', 'driveway', 'well', 'septic'],
      ['comps', 'comp', 'sold', 'prices', 'offer'],
    ]
    const matchedSanity = SANITY_CHECK_FOCUS_CHIPS.filter((chip, idx) => {
      const lowerChip = chip.toLowerCase()
      const aliases = sanityKeywordMap[idx] ?? []
      return tokens.some(
        (tok) =>
          lowerChip.includes(tok) ||
          aliases.some((alias) => alias.includes(tok) || tok.includes(alias)),
      )
    })
    if (matchedSanity.length > 0) sanityChips = matchedSanity
  }

  const rawListing = sanitizeSingleLine(
    firstParam(params, ['listing', 'listingUrl', 'address', 'mls']),
    400,
  )
  const community = sanitizeSingleLine(firstParam(params, ['community', 'property']), 160)
  const builder = sanitizeSingleLine(firstParam(params, ['builder']), 120)

  const listing =
    rawListing || (community ? `${community}${builder ? ` (${builder})` : ''}` : '')

  const intentRaw = (firstParam(params, ['intent', 'conciergeMode', 'tab']) ?? '')
    .trim()
    .toLowerCase()
  const intent: ConciergeMode | null =
    variant === 'seller-valuation'
      ? 'mls-match'
      : intentRaw === 'town-fit' || intentRaw === 'fit' || intentRaw === 'scorecard'
        ? 'town-fit'
        : intentRaw === 'sanity-check' ||
            intentRaw === 'sanity' ||
            intentRaw === 'listing-details' ||
            intentRaw === 'ask-home' ||
            Boolean(rawListing) ||
            Boolean(community)
          ? 'sanity-check'
          : intentRaw === 'mls-match' || intentRaw === 'home-list'
            ? 'mls-match'
            : null

  const timeline = resolveMoveTimeline(firstParam(params, ['timeline', 'moveWindow', 'window']))
  const position = resolveBuyingPosition(firstParam(params, ['position', 'buyingPosition']))

  const budget = resolveBudget(firstParam(params, ['budget', 'price']))
  const corridorRaw = firstParam(params, ['corridor', 'city', 'area'])
  const corridor = corridorRaw ? normalizeCorridor(corridorRaw) : null

  const name = sanitizeSingleLine(firstParam(params, ['name']), 100)
  const email = sanitizeSingleLine(firstParam(params, ['email']), 254)
  const phone = sanitizeSingleLine(firstParam(params, ['phone', 'tel']), 40)
  const rawNote = sanitizeSingleLine(firstParam(params, ['note', 'notes', 'summary']), 650)

  const communityNote = community
    ? `Before visiting ${community}${
        builder ? ` (${builder})` : ''
      }: please send active spec availability, true finished-cost inclusions (sod/fence/sprinklers), and Visit #1 representation options`
    : ''
  const note = [communityNote, rawNote].filter(Boolean).join(' — ').slice(0, 750)

  const prefilledFields: string[] = []
  if (intent) prefilledFields.push('intent')
  if (listing) prefilledFields.push('listing')
  if (selectedChips) prefilledFields.push('selectedChips')
  if (sanityChips) prefilledFields.push('sanityChips')
  if (timeline) prefilledFields.push('timeline')
  if (position) prefilledFields.push('position')
  if (budget) prefilledFields.push('budget')
  if (corridor) prefilledFields.push('corridor')
  if (name) prefilledFields.push('name')
  if (email) prefilledFields.push('email')
  if (phone) prefilledFields.push('phone')
  if (note) prefilledFields.push('note')

  const viaRaw = (params.get('via') || params.get('handoff') || '').trim().toLowerCase()
  const via: HandoffChannel =
    viaRaw === 'webmcp'
      ? 'webmcp'
      : viaRaw === 'agent' || viaRaw === 'assistant'
        ? 'agent'
        : 'direct'

  return {
    intent,
    listing,
    selectedChips,
    sanityChips,
    timeline,
    position,
    budget,
    corridor,
    name,
    email,
    phone,
    note,
    prefilledFields,
    via,
  }
}

export interface ShirinHandoffInput {
  target:
    | 'mls-match-list'
    | 'listing-sanity-check'
    | 'pre-visit-new-build-check'
    | 'builder-visit-registration'
    | 'contact-or-call'
  focus?: DirectoryFocus
  intent?: ConciergeMode
  listing?: string
  timeline?: MoveTimeline | string
  position?: BuyingPosition | string
  city?: string
  corridor?: string
  budget?: string
  chips?: string
  community?: string
  builder?: string
  mode?: 'message' | 'call'
  helpType?: HelpType
  name?: string
  email?: string
  phone?: string
  notes?: string
}

export function buildShirinHandoffUrl(
  input: ShirinHandoffInput,
  origin: string = BASE_URL,
) {
  const cleanOrigin = origin.replace(/\/+$/, '')
  const params = new URLSearchParams()
  const prefilledFields: string[] = []

  const cleanName = sanitizeSingleLine(input.name, 100)
  const cleanEmail = sanitizeSingleLine(input.email, 254)
  const cleanPhone = sanitizeSingleLine(input.phone, 40)
  const cleanListing = sanitizeSingleLine(input.listing, 400)
  const cleanCommunity = sanitizeSingleLine(input.community, 160)
  const cleanBuilder = sanitizeSingleLine(input.builder, 120)
  const cleanCity = sanitizeSingleLine(input.corridor || input.city, 80)
  const rawBudget = sanitizeSingleLine(input.budget, 80)
  const cleanBudget = resolveBudget(input.budget)
  const resolvedTimeline = resolveMoveTimeline(input.timeline)
  const resolvedPosition = resolveBuyingPosition(input.position)
  const cleanNotes = sanitizeSingleLine(input.notes, 650)

  if (input.target === 'contact-or-call') {
    if (input.mode === 'call') params.set('mode', 'call')
    const resolvedHelp = input.helpType ?? 'Buying'
    params.set('helpType', resolvedHelp)
    prefilledFields.push('helpType')

    if (cleanName) {
      params.set('name', cleanName)
      prefilledFields.push('name')
    }
    if (cleanEmail) {
      params.set('email', cleanEmail)
      prefilledFields.push('email')
    }
    if (cleanPhone) {
      params.set('phone', cleanPhone)
      prefilledFields.push('phone')
    }
    if (cleanCity) {
      params.set('city', cleanCity)
      prefilledFields.push('city')
    }
    const contactBudget = cleanBudget ?? rawBudget
    if (contactBudget) {
      params.set('budget', contactBudget)
      prefilledFields.push('budget')
    }
    if (cleanListing) {
      params.set('listing', cleanListing)
      prefilledFields.push('listing')
    }
    if (cleanCommunity) {
      params.set('community', cleanCommunity)
      prefilledFields.push('community')
    }
    if (cleanBuilder) {
      params.set('builder', cleanBuilder)
      prefilledFields.push('builder')
    }
    if (cleanNotes) {
      params.set('notes', cleanNotes)
      prefilledFields.push('notes')
    }
    params.set('via', 'agent')

    const missingRequiredFields: string[] = []
    if (!cleanName) missingRequiredFields.push('name')
    if (!cleanEmail && !cleanPhone) missingRequiredFields.push('email_or_phone')

    return {
      target: input.target,
      url: `${cleanOrigin}/contact?${params.toString()}`,
      prefilledFields,
      missingRequiredFields,
      requiresHumanSubmit: true as const,
      expectation: `Opening this URL pre-fills ${AGENT_NAME}'s contact form (${LICENSE_LABEL}) for human confirmation. Submitting requests a direct personal reply (or 15-minute phone call) with zero automated drip spam—not an instant calendar lock or signed brokerage contract.`,
    }
  }

  let routePath = '/new-construction-directory'
  const anchor = '#hand-picked-list'

  if (input.intent === 'town-fit') {
    routePath = '/buyers'
  } else if (input.target === 'listing-sanity-check') {
    if (cleanBuilder || cleanCommunity || input.focus === 'new-construction') {
      routePath = '/new-construction-directory'
    } else if (input.focus === 'rv-garage-shop') {
      routePath = '/rv-garage-directory'
    } else if (input.focus === '55-plus-single-level') {
      routePath = '/55-plus-single-level-directory'
    } else {
      routePath = '/buyers'
    }
  } else if (input.target === 'mls-match-list') {
    if (input.focus === 'rv-garage-shop') {
      routePath = '/rv-garage-directory'
    } else if (input.focus === '55-plus-single-level') {
      routePath = '/55-plus-single-level-directory'
    } else if (cleanCity && (!input.focus || input.focus === 'all')) {
      const lowerCity = cleanCity.toLowerCase()
      if (lowerCity.includes('post falls')) {
        routePath = '/areas/post-falls-idaho'
      } else if (lowerCity.includes('rathdrum')) {
        routePath = '/areas/rathdrum-idaho'
      } else if (lowerCity.includes('hayden')) {
        routePath = '/areas/hayden-idaho'
      } else if (lowerCity.includes('coeur') || lowerCity === 'cda') {
        routePath = '/areas/coeur-dalene-idaho'
      } else if (lowerCity.includes('sandpoint')) {
        routePath = '/areas/sandpoint-idaho'
      }
    }
  }

  const effectiveIntent: ConciergeMode | null =
    input.intent === 'town-fit'
      ? 'town-fit'
      : input.target === 'listing-sanity-check' || input.intent === 'sanity-check'
        ? 'sanity-check'
        : input.intent === 'mls-match'
          ? 'mls-match'
          : null

  if (effectiveIntent) {
    params.set('intent', effectiveIntent)
    prefilledFields.push('intent')
  }
  if (cleanListing) {
    params.set('listing', cleanListing)
    prefilledFields.push('listing')
  }
  if (cleanCity) {
    params.set('corridor', cleanCity)
    prefilledFields.push('corridor')
  }
  if (cleanBudget) {
    params.set('budget', cleanBudget)
    prefilledFields.push('budget')
  }
  if (resolvedTimeline) {
    params.set('timeline', resolvedTimeline)
    prefilledFields.push('timeline')
  }
  if (resolvedPosition) {
    params.set('position', resolvedPosition)
    prefilledFields.push('position')
  }
  if (input.chips) {
    const c = sanitizeSingleLine(input.chips, 200)
    if (c) {
      params.set('chips', c)
      prefilledFields.push('chips')
    }
  }
  if (cleanCommunity) {
    params.set('community', cleanCommunity)
    prefilledFields.push('community')
  }
  if (cleanBuilder) {
    params.set('builder', cleanBuilder)
    prefilledFields.push('builder')
  }
  if (cleanName) {
    params.set('name', cleanName)
    prefilledFields.push('name')
  }
  if (cleanEmail) {
    params.set('email', cleanEmail)
    prefilledFields.push('email')
  }
  if (cleanPhone) {
    params.set('phone', cleanPhone)
    prefilledFields.push('phone')
  }
  if (cleanNotes) {
    params.set('note', cleanNotes)
    prefilledFields.push('note')
  }
  params.set('via', 'agent')

  const missingRequiredFields: string[] = []
  if (!cleanName) missingRequiredFields.push('name')
  if (!cleanEmail) missingRequiredFields.push('email')

  return {
    target: input.target,
    url: `${cleanOrigin}${routePath}?${params.toString()}${anchor}`,
    prefilledFields,
    missingRequiredFields,
    requiresHumanSubmit: true as const,
    expectation:
      effectiveIntent === 'town-fit'
        ? `Opening this URL pre-fills ${AGENT_NAME}'s 60-Second North Idaho Town Fit & Readiness Matcher on /buyers (${PHONE_DISPLAY}) so the buyer can compare matched corridors and request a personal MLS brief without agency lock-in.`
        : input.target === 'listing-sanity-check'
          ? `Opening this URL pre-fills ${AGENT_NAME}'s Zero-Lock-In Pre-Tour Listing & Builder Sanity-Check card (${PHONE_DISPLAY}) so the buyer can verify private Coeur d'Alene MLS agent remarks, CCR/HOA/shop rules, winter access, or true finished builder costs (sod, fence, A/C) without call-center spam or signing an agency contract.`
          : input.target === 'pre-visit-new-build-check' ||
              input.target === 'builder-visit-registration'
            ? `Opening this URL pre-fills a zero-lock-in pre-visit question and true finished-cost check with ${AGENT_NAME} (${PHONE_DISPLAY}) so the buyer sees out-the-door inclusions and keeps builder-paid representation options open before signing in at a model home.`
            : `Opening this URL pre-fills ${AGENT_NAME}'s Hand-Picked Coeur d'Alene MLS Match List card for human review. Submitting requests a personal MLS pull within 1 business day and does not lock the buyer into an agency contract.`,
  }
}

export function compareNorthIdahoCities(origin: string = BASE_URL) {
  const cleanOrigin = origin.replace(/\/+$/, '')
  return {
    effectiveCountyTaxNote:
      'Kootenai County effective property tax averages ~0.452%; Idaho Homeowner Exemption deducts up to $125,000 off primary-residence assessed value.',
    cities: [
      {
        city: 'Post Falls, Idaho',
        medianPrice2026: '~$521,000',
        monthsOfSupply: '1.4 months (tightest in Kootenai County)',
        spokaneCommute: '22–28 min via I-90 (30–35 min to GEG Airport)',
        annualSnowfall: '~40 inches (lightest prairie snow zone)',
        schoolDistrict: 'Post Falls School District #273',
        bestFor:
          'Spokane/GEG cross-border commuters, 2026 new construction ($375.6K twins to custom RV-bay homes across 10 subdivisions), Trutina 55+ living, and ~$80K savings vs. Coeur d’Alene.',
        cityHubUrl: `${cleanOrigin}/areas/post-falls-idaho`,
        realtorGuideUrl: `${cleanOrigin}/post-falls-realtor`,
        newConstructionUrl: `${cleanOrigin}/areas/post-falls-idaho/new-construction`,
      },
      {
        city: "Coeur d'Alene, Idaho",
        medianPrice2026: '~$601,000',
        monthsOfSupply: '2.6 months inland; scarce true lakefront',
        spokaneCommute: '35–45 min via I-90 to GEG Airport',
        annualSnowfall: '~45–52 inches',
        schoolDistrict: "Coeur d'Alene School District #271",
        bestFor:
          'Walkable Sherman Avenue, Fort Grounds & Midtown lifestyle, brand-new in-town D.R. Horton condos at Pinewood ($449,995+ w/ 2-car garages on Downtown/Midtown border) & Grand Mill ($639,995–$799,995 on the Spokane River beach & Centennial Trail), Lake Coeur d’Alene waterfront & view homes, and proximity to Kootenai Health (Level II Trauma).',
        cityHubUrl: `${cleanOrigin}/areas/coeur-dalene-idaho`,
        newConstructionUrl: `${cleanOrigin}/new-construction-directory`,
      },
      {
        city: 'Hayden, Idaho',
        medianPrice2026: '~$553,000',
        monthsOfSupply: '2.1 months',
        spokaneCommute: '40–48 min via US-95 & I-90',
        annualSnowfall: '~48–55 inches',
        schoolDistrict: "Coeur d'Alene School District #271",
        bestFor:
          'Larger wooded residential lots, tape-measured detached heated RV shops (Wyoming Estates), Honeysuckle Glade $579K+ new builds, Avondale/Hayden Lake golf, and Hayden Lake waterfront.',
        cityHubUrl: `${cleanOrigin}/areas/hayden-idaho`,
      },
      {
        city: 'Rathdrum, Idaho',
        medianPrice2026: '~$520,000',
        monthsOfSupply: 'Steady prairie absorption',
        spokaneCommute: '30–35 min via Hwy 53 or Hwy 41 to I-90',
        annualSnowfall: '~45 inches',
        schoolDistrict: 'Lakeland Joint School District #272',
        bestFor:
          '44-ft pull-through RV Super-Bay new construction (Atlas @ Trossicks), 1–5+ acre shop & barndominium parcels, Twin Lakes access, and small-town prairie value.',
        cityHubUrl: `${cleanOrigin}/areas/rathdrum-idaho`,
      },
      {
        city: 'Sandpoint, Idaho',
        medianPrice2026: '~$616,000',
        monthsOfSupply: 'Seasonal four-season resort market',
        spokaneCommute: '~85–95 min to GEG Airport via US-95',
        annualSnowfall: '~85–95 inches in town (120"+ at Schweitzer)',
        schoolDistrict: 'Lake Pend Oreille School District #84',
        bestFor:
          'True mountain-and-lake town living on Lake Pend Oreille, Schweitzer Mountain ski access, Dover Bay waterfront, and wooded Bonner County acreage.',
        cityHubUrl: `${cleanOrigin}/areas/sandpoint-idaho`,
      },
    ],
  }
}
