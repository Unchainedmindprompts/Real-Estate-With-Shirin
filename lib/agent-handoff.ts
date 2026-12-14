import { AGENT_NAME, BASE_URL, LICENSE_LABEL, PHONE_DISPLAY } from './business.ts'
import {
  NEW_CONSTRUCTION_ENTRIES,
  NORTH_IDAHO_BUILDER_MATRIX,
} from './new-construction-directory.ts'
import { RV_MEASURED_HOMES } from './rv-garage-directory.ts'
import { SENIOR_VERIFIED_ENTRIES } from './senior-single-level-directory.ts'
import type { DirectoryFocus, NorthIdahoCityFilter } from './handoff-prefill.ts'

export {
  buildShirinHandoffUrl,
  compareNorthIdahoCities,
  parseContactPrefill,
  parseHandPickedPrefill,
  resolveBuyingPosition,
  resolveMoveTimeline,
  type DirectoryFocus,
  type HandoffChannel,
  type NorthIdahoCityFilter,
  type ParsedContactPrefill,
  type ParsedHandPickedPrefill,
  type ShirinHandoffInput,
} from './handoff-prefill.ts'

export interface DirectorySearchInput {
  city?: NorthIdahoCityFilter | string
  focus?: DirectoryFocus
  needsRvOrShopBay?: boolean
  needsSingleLevel?: boolean
  under500k?: boolean
}

export function searchVerifiedNorthIdahoDirectories(
  input: DirectorySearchInput = {},
  origin: string = BASE_URL,
) {
  const cleanOrigin = origin.replace(/\/+$/, '')
  const normCity = (v: string) => v.trim().toLowerCase().replace(/[\u2018\u2019]/g, "'")
  const cityQuery = normCity(input.city ?? 'all')
  const matchesCity = (entryCity: string) => {
    if (!cityQuery || cityQuery === 'all') return true
    const normalizedEntry = normCity(entryCity)
    if (cityQuery === 'cda') return normalizedEntry.includes('coeur')
    return normalizedEntry.includes(cityQuery)
  }

  const focus: DirectoryFocus = input.focus ?? 'all'

  const newBuilds =
    focus === 'all' || focus === 'new-construction'
      ? NEW_CONSTRUCTION_ENTRIES.filter((e) => {
          if (e.listingStatus === 'sold') return false
          if (!matchesCity(e.city)) return false
          if (input.under500k && !e.filters.includes('under-450k')) return false
          if (input.needsSingleLevel && !e.filters.includes('single-level')) return false
          if (input.needsRvOrShopBay && !e.filters.includes('crew-cab-3car-shop')) {
            return false
          }
          return true
        }).map((e) => ({
          id: e.id,
          title: e.title,
          city: e.city,
          builder: e.builderLabel,
          price: e.priceLabel,
          floorplanAndLot: e.floorplanLotStat.value,
          garageFit: `${e.garageTruckStat.value} (${e.garageTruckStat.sub})`,
          yardInclusions: `${e.yardFenceStat.value} (${e.yardFenceStat.sub})`,
          incentive: `${e.incentiveStat.value} (${e.incentiveStat.sub})`,
          takeaway: e.oneLineTakeaway,
          url: `${cleanOrigin}/new-construction-directory#${e.id}`,
        }))
      : []

  const rvHomes =
    focus === 'all' || focus === 'rv-garage-shop'
      ? RV_MEASURED_HOMES.filter((h) => matchesCity(h.city)).map((h) => ({
          id: h.id,
          title: h.title,
          city: h.city,
          price: h.priceLabel,
          clearDepth: h.clearDepthStat.value,
          clearWidth: h.clearWidthStat.value,
          doorHeight: h.doorHeightStat.value,
          powerAndHeat: h.powerClimateStat.value,
          takeaway: h.oneLineTakeaway,
          url: `${cleanOrigin}/rv-garage-directory#${h.id}`,
        }))
      : []

  const seniorOptions =
    focus === 'all' || focus === '55-plus-single-level'
      ? SENIOR_VERIFIED_ENTRIES.filter((s) => {
          if (!matchesCity(s.city)) return false
          if (input.needsRvOrShopBay && !s.filters.includes('single-level-rv-bay')) {
            return false
          }
          return true
        }).map((s) => ({
          id: s.id,
          title: s.title,
          city: s.city,
          price: s.priceLabel,
          takeaway: s.oneLineTakeaway,
          url: `${cleanOrigin}/55-plus-single-level-directory#${s.id}`,
        }))
      : []

  return {
    agent: {
      name: AGENT_NAME,
      license: LICENSE_LABEL,
      phone: PHONE_DISPLAY,
    },
    filtersApplied: {
      city: input.city ?? 'all',
      focus,
      needsRvOrShopBay: Boolean(input.needsRvOrShopBay),
      needsSingleLevel: Boolean(input.needsSingleLevel),
      under500k: Boolean(input.under500k),
    },
    verifiedNewConstruction: newBuilds,
    tapeMeasuredRvShopHomes: rvHomes,
    verified55PlusAndSingleLevel: seniorOptions,
    buildersAuditedCount: NORTH_IDAHO_BUILDER_MATRIX.length,
    visitOneReminder:
      'Before signing in on a builder model-home iPad (which logs buyers as unrepresented), reach out to Shirin Abplanalp for a zero-lock-in finished-cost check and to keep your builder-paid representation options open.',
  }
}
