'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import {
  DIRECTORY_CITIES,
  DIRECTORY_FEATURE_LABELS,
  type DirectoryCity,
  type DirectoryFeatureFlag,
  type DirectoryTier,
  type MinDepthFilter,
  type MinDoorFilter,
  type RvDirectoryEntry,
} from '@/lib/rv-garage-directory'

interface RvGarageDirectoryClientProps {
  entries: readonly RvDirectoryEntry[]
}

const FEATURE_KEYS: readonly DirectoryFeatureFlag[] = [
  '50a-power',
  'heated-cooled',
  'video-tour',
  'no-hoa-or-shop-approved',
] as const

function DirectoryEntryCard({ entry }: { entry: RvDirectoryEntry }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const photos = entry.photos ?? []
  const currentPhoto = photos[activePhotoIdx] ?? photos[0]

  const isTier1 = entry.tier === 'active-verified'
  const isTier2 = entry.tier === 'builder-coming-soon'

  const badgeStyles = isTier1
    ? 'bg-[#14231B] text-[#E2B872] border-[#C4842A]/60'
    : isTier2
      ? 'bg-[#2C241B] text-[#F5D8AC] border-[#C4842A]/45'
      : 'bg-[#26231F] text-[#D8D0C5] border-white/20'

  return (
    <article
      id={entry.id}
      className="scroll-mt-28 rounded-sm border border-[#DCD2C2] bg-[#FAF7F1] shadow-[0_10px_28px_rgba(28,26,23,0.06)] overflow-hidden"
    >
      {/* Architectural Dossier Header Strip */}
      <div className="bg-[#1C1A17] px-5 sm:px-7 py-5 border-b border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-sm bg-[#C4842A] text-[#1C1A17] font-dm-sans text-xs font-bold tracking-widest">
              FOLIO {entry.folio}
            </span>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-sm border font-dm-sans text-[11px] font-semibold uppercase tracking-[0.13em] ${badgeStyles}`}
            >
              {entry.tierBadgeLabel}
            </span>
            <span className="font-dm-sans text-xs text-[#D6CEC2]">
              {entry.city}, ID · {entry.corridorLabel}
            </span>
          </div>
          <span className="font-dm-sans text-[11px] uppercase tracking-[0.12em] text-[#E2B872]">
            {entry.verificationStamp}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div>
            <h3 className="font-cormorant text-2xl sm:text-[32px] text-[#FAF7F1] font-semibold leading-[1.12]">
              {entry.title}
            </h3>
            <p className="font-dm-sans text-sm text-[#C4BDB4] mt-1">{entry.subtitle}</p>
          </div>
          <div className="lg:text-right shrink-0">
            <p className="font-dm-sans text-[11px] uppercase tracking-[0.14em] text-[#9AA3AF]">
              {entry.measurementBasis}
            </p>
            <p className="font-dm-sans text-sm font-semibold text-[#E2B872] mt-0.5">
              {entry.priceContext}
            </p>
          </div>
        </div>
      </div>

      {/* Tier 1 4K Photo Switcher + Click-to-Play Video Tour */}
      {(currentPhoto || entry.video) && (
        <div className="p-5 sm:p-7 bg-[#F3ECE1] border-b border-[#E3D9C8]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentPhoto && (
              <div className="flex flex-col">
                <div className="relative w-full aspect-[16/10] rounded-sm overflow-hidden bg-[#1C1A17] border border-[#D8CCB8]">
                  <Image
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </div>
                <p className="font-dm-sans text-xs text-[#4A443E] mt-2 leading-relaxed">
                  <strong className="text-[#1C1A17]">
                    On-Site Photo {activePhotoIdx + 1} of {photos.length}:
                  </strong>{' '}
                  {currentPhoto.caption}
                </p>
                {photos.length > 1 && (
                  <div
                    className="flex flex-wrap gap-2 mt-2.5"
                    role="group"
                    aria-label={`Photo thumbnails for ${entry.title}`}
                  >
                    {photos.map((photo, idx) => {
                      const active = idx === activePhotoIdx
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setActivePhotoIdx(idx)}
                          aria-pressed={active}
                          className={`relative w-16 h-11 rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
                            active
                              ? 'border-[#8B5416] ring-1 ring-[#8B5416]'
                              : 'border-[#D8CCB8] opacity-75 hover:opacity-100'
                          }`}
                          aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                        >
                          <Image
                            src={photo.src}
                            alt=""
                            fill
                            unoptimized
                            sizes="64px"
                            className="object-cover"
                          />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {entry.video && (
              <div className="flex flex-col justify-between">
                <div>
                  <VideoPlayer
                    embedUrl={entry.video.embedUrl}
                    thumbnail={entry.video.thumbnail}
                    title={entry.video.title}
                  />
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-dm-sans text-[#4A443E]">
                    <span>
                      <strong className="text-[#1C1A17]">Click-to-Play Tour:</strong>{' '}
                      {entry.video.durationLabel} (zero third-party script weight until clicked)
                    </span>
                    <div className="flex flex-wrap items-center gap-3 font-semibold text-[#8B5416]">
                      <a
                        href={entry.video.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        Watch on YouTube ↗
                      </a>
                      <Link href={`/videos#${entry.video.slug}`} className="hover:underline">
                        Transcript →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Feature Flag Pills + 4-Cell Spec Grid + Fit Verdict */}
      <div className="p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#66605A] mr-1">
            Verified Tags:
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#EDE6DA] text-[#1C1A17] font-dm-sans text-xs font-semibold">
            {entry.maxDoorHeightFt} ft Class Door
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#EDE6DA] text-[#1C1A17] font-dm-sans text-xs font-semibold">
            ~{entry.maxBayDepthFt} ft Max Depth Class
          </span>
          {entry.featureFlags.map((flag) => (
            <span
              key={flag}
              className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#14231B]/10 border border-[#14231B]/20 text-[#14231B] font-dm-sans text-xs font-medium"
            >
              ✓ {DIRECTORY_FEATURE_LABELS[flag]}
            </span>
          ))}
        </div>

        {/* 4-Cell Architectural Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-sm bg-white border border-[#E5DCCB]">
            <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8B5416] mb-1.5">
              01 · Garage Bay L × W × Ceiling Height
            </p>
            <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
              {entry.bayDimensions}
            </p>
          </div>

          <div className="p-4 rounded-sm bg-white border border-[#E5DCCB]">
            <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8B5416] mb-1.5">
              02 · Actual Door Opening &amp; Track Clearance
            </p>
            <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
              {entry.doorOpening}
            </p>
          </div>

          <div className="p-4 rounded-sm bg-white border border-[#E5DCCB]">
            <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8B5416] mb-1.5">
              03 · 30A / 50A Shore Power, Heat / A/C &amp; Water
            </p>
            <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">{entry.utilities}</p>
          </div>

          <div className="p-4 rounded-sm bg-white border border-[#E5DCCB]">
            <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8B5416] mb-1.5">
              04 · Lot, Sewer / Septic &amp; HOA / Permit Rules
            </p>
            <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
              {entry.lotAndHoaNotes}
            </p>
          </div>
        </div>

        {/* Highlighted Sprinter / Rig Fit-Test Verdict */}
        <div className="p-4 sm:p-5 rounded-sm bg-[#14231B] text-[#FAF7F1] border-l-4 border-[#C4842A]">
          <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E2B872] mb-1">
            Sprinter / Wakeboat / Class A Fit-Test Verdict
          </p>
          <p className="font-dm-sans text-sm text-[#E8E2D7] leading-relaxed">
            {entry.sprinterFitVerdict}
          </p>
        </div>

        {entry.courtesyAttribution && (
          <p className="font-dm-sans text-xs text-[#66605A] leading-relaxed border-t border-[#E5DCCB] pt-3">
            <strong className="text-[#1C1A17]">MLS Attribution:</strong> {entry.courtesyAttribution}
          </p>
        )}

        {/* Action Row */}
        <div className="pt-3 border-t border-[#E5DCCB] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={entry.idxHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#1C1A17] hover:bg-[#2E2A25] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-sm transition-colors"
            >
              {entry.idxLabel} ↗
            </a>
            <Link
              href={entry.guideHref}
              className="inline-flex items-center justify-center border border-[#8B5416] text-[#8B5416] hover:bg-[#8B5416]/10 font-dm-sans text-xs font-semibold uppercase tracking-[0.11em] px-4 py-2.5 rounded-sm transition-colors"
            >
              {entry.guideLabel} →
            </Link>
          </div>

          <a
            href="#rv-alert-signup"
            className="font-dm-sans text-xs font-semibold text-[#14231B] hover:text-[#8B5416] underline underline-offset-4"
          >
            {isTier2
              ? 'Register Visit #1 Buyer Representation w/ Shirin ↓'
              : 'Send Me Similar Verified RV-Bay Listings ↓'}
          </a>
        </div>
      </div>
    </article>
  )
}

export default function RvGarageDirectoryClient({ entries }: RvGarageDirectoryClientProps) {
  const [tierFilter, setTierFilter] = useState<'all' | DirectoryTier>('all')
  const [cityFilter, setCityFilter] = useState<'all' | DirectoryCity>('all')
  const [minDoor, setMinDoor] = useState<MinDoorFilter>('any')
  const [minDepth, setMinDepth] = useState<MinDepthFilter>('any')
  const [selectedFeatures, setSelectedFeatures] = useState<DirectoryFeatureFlag[]>([])

  const toggleFeature = (flag: DirectoryFeatureFlag) => {
    setSelectedFeatures((prev) =>
      prev.includes(flag) ? prev.filter((item) => item !== flag) : [...prev, flag],
    )
  }

  const resetFilters = () => {
    setTierFilter('all')
    setCityFilter('all')
    setMinDoor('any')
    setMinDepth('any')
    setSelectedFeatures([])
  }

  const hasActiveFilter =
    tierFilter !== 'all' ||
    cityFilter !== 'all' ||
    minDoor !== 'any' ||
    minDepth !== 'any' ||
    selectedFeatures.length > 0

  const filteredEntries = entries.filter((entry) => {
    if (tierFilter !== 'all' && entry.tier !== tierFilter) return false
    if (cityFilter !== 'all' && entry.city !== cityFilter) return false
    if (minDoor === '12' && entry.maxDoorHeightFt < 12) return false
    if (minDoor === '14' && entry.maxDoorHeightFt < 14) return false
    if (minDepth === '26' && entry.maxBayDepthFt < 26) return false
    if (minDepth === '35' && entry.maxBayDepthFt < 35) return false
    if (minDepth === '45' && entry.maxBayDepthFt < 45) return false
    for (const flag of selectedFeatures) {
      if (!entry.featureFlags.includes(flag)) return false
    }
    return true
  })

  const countByTier = (tier: DirectoryTier) => entries.filter((e) => e.tier === tier).length
  const countByCity = (city: DirectoryCity) => entries.filter((e) => e.city === city).length

  return (
    <div>
      {/* 3-Row Interactive Filter Deck */}
      <div
        aria-label="Filter RV garage and shop directory entries"
        className="mb-10 rounded-sm border border-[#D8CCB8] bg-[#FAF7F1] p-5 sm:p-6 shadow-sm space-y-5"
      >
        {/* Row 1: Inventory Tier Tabs */}
        <div>
          <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#66605A] mb-2.5">
            1. Inventory Tier
          </p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: `All Entries (${entries.length})` },
                {
                  key: 'active-verified',
                  label: `Active Verified (${countByTier('active-verified')})`,
                },
                {
                  key: 'builder-coming-soon',
                  label: `Builder / Coming Soon (${countByTier('builder-coming-soon')})`,
                },
                {
                  key: 'subdivision-reference',
                  label: `Subdivision & Floorplan Reference (${countByTier('subdivision-reference')})`,
                },
              ] as const
            ).map((tab) => {
              const active = tierFilter === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTierFilter(tab.key)}
                  className={`px-3.5 py-2 rounded-sm font-dm-sans text-xs sm:text-[13px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1A17] border-[#1C1A17] text-[#FAF7F1] font-semibold'
                      : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Row 2: City Pills */}
        <div className="pt-4 border-t border-[#E8DDD0]">
          <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#66605A] mb-2.5">
            2. North Idaho City / Corridor
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={cityFilter === 'all'}
              onClick={() => setCityFilter('all')}
              className={`px-3.5 py-1.5 rounded-sm font-dm-sans text-xs border transition-colors cursor-pointer ${
                cityFilter === 'all'
                  ? 'bg-[#14231B] border-[#14231B] text-[#FAF7F1] font-semibold'
                  : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
              }`}
            >
              All Cities
            </button>
            {DIRECTORY_CITIES.map((city) => {
              const active = cityFilter === city
              return (
                <button
                  key={city}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCityFilter(city)}
                  className={`px-3.5 py-1.5 rounded-sm font-dm-sans text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14231B] border-[#14231B] text-[#FAF7F1] font-semibold'
                      : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
                  }`}
                >
                  {city} ({countByCity(city)})
                </button>
              )
            })}
          </div>
        </div>

        {/* Row 3: Door Height, Bay Depth & 1-Tap Feature Chips */}
        <div className="pt-4 border-t border-[#E8DDD0] space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#66605A] mb-2">
                3A. Minimum Door Height
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'any', label: 'Any Door' },
                    { key: '12', label: '12 ft+ (Sprinter / Wakeboat)' },
                    { key: '14', label: '14 ft+ (Class A / 5th-Wheel)' },
                  ] as const
                ).map((opt) => {
                  const active = minDoor === opt.key
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMinDoor(opt.key)}
                      className={`px-3 py-1.5 rounded-sm font-dm-sans text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8B5416] border-[#8B5416] text-white font-semibold'
                          : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#66605A] mb-2">
                3B. Minimum Clear Bay Depth
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'any', label: 'Any Depth' },
                    { key: '26', label: "26'+ (Bare Sprinter)" },
                    { key: '35', label: "35'+ (Sprinter w/ Rack · Boat)" },
                    { key: '45', label: "45'+ (Class A / Super-Bay)" },
                  ] as const
                ).map((opt) => {
                  const active = minDepth === opt.key
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMinDepth(opt.key)}
                      className={`px-3 py-1.5 rounded-sm font-dm-sans text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8B5416] border-[#8B5416] text-white font-semibold'
                          : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#66605A] mr-1">
                Features:
              </span>
              {FEATURE_KEYS.map((flag) => {
                const active = selectedFeatures.includes(flag)
                return (
                  <button
                    key={flag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFeature(flag)}
                    className={`px-3 py-1.5 rounded-sm font-dm-sans text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14231B] border-[#14231B] text-[#FAF7F1] font-semibold'
                        : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
                    }`}
                  >
                    <span aria-hidden="true" className="mr-1 text-[#C4842A]">
                      {active ? '✓' : '+'}
                    </span>
                    {DIRECTORY_FEATURE_LABELS[flag]}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-3">
              <p
                aria-live="polite"
                className="font-dm-sans text-xs font-semibold text-[#1C1A17]"
              >
                Showing {filteredEntries.length} of {entries.length} verified entries
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-3 py-1.5 rounded-sm border border-[#1C1A17] text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#FAF7F1] font-dm-sans text-xs font-semibold transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Directory Cards Stack */}
      {filteredEntries.length === 0 ? (
        <div className="p-8 rounded-sm border border-[#D8CCB8] bg-[#FAF7F1] text-center">
          <p className="font-cormorant text-2xl sm:text-3xl text-[#1C1A17] font-semibold mb-2">
            No cataloged benchmark matches that exact filter combination yet.
          </p>
          <p className="font-dm-sans text-sm text-[#5C5650] max-w-xl mx-auto mb-5 leading-relaxed">
            New unlisted resales and custom builder lots with 12-to-14-foot RV doors hit Coeur
            d’Alene MLS remarks throughout the season. Reset your filters above or send Shirin your
            exact rig dimensions below for a custom remarks pull.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-sm bg-[#1C1A17] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] cursor-pointer"
            >
              Reset Filters (Show All {entries.length})
            </button>
            <a
              href="#rv-alert-signup"
              className="px-5 py-2.5 rounded-sm border border-[#8B5416] text-[#8B5416] font-dm-sans text-xs font-semibold uppercase tracking-[0.13em]"
            >
              Send Shirin My Rig Dimensions ↓
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredEntries.map((entry) => (
            <DirectoryEntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  )
}
