'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import {
  DIRECTORY_CITIES,
  RIG_FILTER_OPTIONS,
  type DirectoryCity,
  type RigBadgeStatus,
  type RigFilterKey,
  type RvFitMatrix,
  type RvMeasuredHome,
  type RvTownCheatSheet,
} from '@/lib/rv-garage-directory'

interface RvGarageDirectoryClientProps {
  measuredHomes: readonly RvMeasuredHome[]
  townCheatSheets: readonly RvTownCheatSheet[]
}

const MATRIX_STATUS_ICON: Record<RigBadgeStatus, { symbol: string; pillClass: string }> = {
  pass: {
    symbol: '✓',
    pillClass: 'bg-[#E7F4ED] border-[#2D6A4F]/45 text-[#123824]',
  },
  warn: {
    symbol: '⚠',
    pillClass: 'bg-[#FFF6E5] border-[#D99B26]/65 text-[#7A4B00]',
  },
  no: {
    symbol: '✕',
    pillClass: 'bg-[#F2EFE9] border-[#D5CEC2] text-[#5C5650]',
  },
}

function FitMatrixPanel({ matrix }: { matrix: RvFitMatrix }) {
  return (
    <div className="flex flex-col h-full rounded-sm border border-[#DFD6C7] bg-white overflow-hidden">
      <div className="px-4 py-3 bg-[#14231B] border-b border-[#14231B]">
        <p
          style={{ color: '#E2B872' }}
          className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.14em]"
        >
          {matrix.stamp}
        </p>
        <h4
          style={{ color: '#FAF7F1' }}
          className="font-cormorant text-xl sm:text-[22px] font-semibold leading-snug mt-0.5"
        >
          {matrix.heading}
        </h4>
      </div>

      <dl className="divide-y divide-[#ECE3D5] flex-1">
        {matrix.rows.map((row) => {
          const indicator = MATRIX_STATUS_ICON[row.status]
          return (
            <div key={row.label} className="px-4 py-2.5 flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 shrink-0 rounded-sm border font-dm-sans text-[11px] font-bold ${indicator.pillClass}`}
              >
                {indicator.symbol}
              </span>
              <div className="min-w-0 flex-1">
                <dt className="font-dm-sans text-xs font-semibold text-[#1C1A17] leading-snug">
                  {row.label}
                </dt>
                <dd className="font-dm-sans text-xs text-[#4A443E] leading-relaxed mt-0.5">
                  {row.value}
                </dd>
              </div>
            </div>
          )
        })}
      </dl>

      <div className="px-4 py-2.5 bg-[#FAF7F1] border-t border-[#E5DCCB]">
        <p className="font-dm-sans text-xs text-[#2E2A26] leading-relaxed">{matrix.verdict}</p>
      </div>
    </div>
  )
}

function MeasuredHomeCard({ home }: { home: RvMeasuredHome }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const currentPhoto = home.photos[activePhotoIdx] ?? home.photos[0]

  const statTiles = [
    { label: 'Clear Depth', stat: home.clearDepthStat },
    { label: 'Clear Width', stat: home.clearWidthStat },
    { label: 'Door Height', stat: home.doorHeightStat },
    { label: 'Power & Climate', stat: home.powerClimateStat },
  ] as const

  return (
    <article
      id={home.id}
      className="scroll-mt-28 rounded-sm border border-[#DFD6C7] bg-white shadow-[0_6px_24px_rgba(28,26,23,0.04)] overflow-hidden"
    >
      {/* 1. Calm Editorial Header */}
      <div className="px-6 sm:px-8 py-6 border-b border-[#ECE4D6]">
        <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#8B5416] mb-2">
          {home.city}, Idaho · {home.homeSummary}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3">
          <div className="max-w-2xl">
            <h3 className="font-cormorant text-2xl sm:text-[32px] text-[#1C1A17] font-semibold leading-[1.12]">
              {home.title}
            </h3>
            <p className="font-dm-sans text-sm text-[#5C5650] mt-1.5 leading-relaxed">
              {home.subtitle}
            </p>
          </div>
          <div className="sm:text-right shrink-0">
            <p className="font-cormorant text-2xl sm:text-[32px] font-semibold text-[#1C1A17] leading-none">
              {home.priceLabel}
            </p>
            <p className="font-dm-sans text-[11px] text-[#66605A] mt-1">
              {home.mlsNumber} · Active
            </p>
          </div>
        </div>
      </div>

      {/* 2. Side-by-Side Photo Switcher + Click-to-Play VideoPlayer */}
      <div className="p-6 sm:p-8 bg-[#FAF7F1] border-b border-[#ECE4D6]">
        <div
          className={`grid grid-cols-1 ${
            home.video || home.fitMatrix ? 'lg:grid-cols-2' : ''
          } gap-6`}
        >
          {currentPhoto && (
            <div className="flex flex-col">
              <div className="relative w-full aspect-[16/10] rounded-sm overflow-hidden bg-[#1C1A17] border border-[#E2D8C8]">
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
              <p className="font-dm-sans text-xs text-[#5C5650] mt-2 leading-snug">
                {currentPhoto.caption}
              </p>
              {home.photos.length > 1 && (
                <div
                  className="flex flex-wrap gap-2 mt-2.5"
                  role="group"
                  aria-label={`Photo thumbnails for ${home.title}`}
                >
                  {home.photos.map((photo, idx) => {
                    const active = idx === activePhotoIdx
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        aria-pressed={active}
                        className={`relative w-14 h-10 rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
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
                          sizes="56px"
                          className="object-cover"
                        />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {home.video ? (
            <div className="flex flex-col">
              <VideoPlayer
                embedUrl={home.video.embedUrl}
                thumbnail={home.video.thumbnail}
                title={home.video.title}
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-dm-sans text-[#4A443E]">
                <span className="font-medium text-[#4A443E]">{home.video.durationLabel}</span>
                <div className="flex flex-wrap items-center gap-3 font-semibold text-[#8B5416]">
                  <a
                    href={home.video.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {home.video.watchUrl.includes('youtube.com')
                      ? 'Watch on YouTube ↗'
                      : 'Watch 1080p Video ↗'}
                  </a>
                  <Link href={`/videos#${home.video.slug}`} className="hover:underline">
                    Transcript →
                  </Link>
                </div>
              </div>
            </div>
          ) : home.fitMatrix ? (
            <FitMatrixPanel matrix={home.fitMatrix} />
          ) : null}
        </div>
      </div>

      {/* 3. Clean 4-Stat Divider Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#ECE4D6] bg-white border-b border-[#ECE4D6]">
        {statTiles.map((tile) => (
          <div key={tile.label} className="px-5 sm:px-6 py-4">
            <p className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8B5416]">
              {tile.label}
            </p>
            <p className="font-cormorant text-xl sm:text-2xl font-semibold text-[#1C1A17] leading-tight mt-0.5">
              {tile.stat.value}
            </p>
            <p className="font-dm-sans text-[11px] text-[#66605A] mt-0.5">{tile.stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 4. Concise Takeaway, Collapsible Fit & Lot Drawer, and Clean Actions */}
      <div className="px-6 sm:px-8 py-6 space-y-5 bg-white">
        <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">{home.oneLineTakeaway}</p>

        <details className="group rounded-sm border border-[#E5DCCB] bg-[#FAF7F1]">
          <summary className="px-4 py-3 font-dm-sans text-xs font-semibold uppercase tracking-[0.11em] text-[#1C1A17] cursor-pointer select-none flex items-center justify-between">
            <span>Vehicle Fit Checks, Lot &amp; Measurement Notes</span>
            <span aria-hidden="true" className="text-[#8B5416] transition-transform group-open:rotate-180">
              ▾
            </span>
          </summary>
          <div className="px-4 pb-4 pt-3 border-t border-[#ECE3D5] space-y-3 bg-white">
            <ul className="space-y-1.5">
              {home.rigBadges.map((badge) => (
                <li key={badge.label} className="font-dm-sans text-xs sm:text-sm text-[#3A3530]">
                  {badge.label}
                </li>
              ))}
            </ul>

            {home.video && home.fitMatrix && (
              <div className="pt-2">
                <FitMatrixPanel matrix={home.fitMatrix} />
              </div>
            )}

            <div className="pt-2 border-t border-[#F0E9DC] space-y-2.5">
              {home.expandedDetails.map((item) => (
                <p
                  key={item.label}
                  className="font-dm-sans text-xs sm:text-sm text-[#4A443E] leading-relaxed"
                >
                  <strong className="text-[#1C1A17]">{item.label}:</strong> {item.text}
                </p>
              ))}
            </div>
          </div>
        </details>

        <div className="pt-1 flex flex-wrap items-center gap-3">
          <a
            href={home.idxHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#FAF7F1' }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold tracking-wide transition-colors"
          >
            View Live MLS Listing <span aria-hidden="true">↗</span>
          </a>
          <Link
            href={home.guideHref}
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-sm border border-[#D5CAB8] bg-[#FAF7F1] hover:border-[#8B5416] text-[#1C1A17] font-dm-sans text-xs font-semibold transition-colors"
          >
            {home.guideLabel} →
          </Link>
        </div>

        <p className="font-dm-sans text-[11px] text-[#66605A] leading-snug border-t border-[#F0E9DC] pt-3">
          {home.courtesyAttribution}
        </p>
      </div>
    </article>
  )
}

function TownCheatSheetCard({ town }: { town: RvTownCheatSheet }) {
  return (
    <article
      id={town.id}
      className="scroll-mt-28 rounded-sm border border-[#DFD6C7] bg-white p-6 flex flex-col justify-between shadow-sm"
    >
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#EFE7DA]">
          <h3 className="font-cormorant text-2xl text-[#1C1A17] font-semibold leading-tight">
            {town.city}, ID
          </h3>
          <span className="font-dm-sans text-[11px] font-medium text-[#66605A] shrink-0">
            {town.verificationStamp}
          </span>
        </div>

        <p className="font-dm-sans text-xs sm:text-[13px] text-[#2E2A26] leading-relaxed">
          {town.typicalSetup}
        </p>
        <p className="font-dm-sans text-xs text-[#5C5650] leading-relaxed">
          {town.whereToLook}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#EFE7DA] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={town.idxHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#FAF7F1' }}
            className="inline-flex items-center justify-center bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold px-3.5 py-2 rounded-sm transition-colors"
          >
            {town.idxLabel} <span aria-hidden="true">↗</span>
          </a>
          {town.secondaryIdxHref && town.secondaryIdxLabel && (
            <a
              href={town.secondaryIdxHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-dm-sans text-[11px] font-semibold text-[#14231B] hover:underline"
            >
              {town.secondaryIdxLabel} ↗
            </a>
          )}
        </div>

        <Link
          href={town.guideHref}
          className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
        >
          {town.guideLabel} →
        </Link>
      </div>
    </article>
  )
}

export default function RvGarageDirectoryClient({
  measuredHomes,
  townCheatSheets,
}: RvGarageDirectoryClientProps) {
  const citySelectId = useId()
  const [rigFilter, setRigFilter] = useState<RigFilterKey>('all')
  const [cityFilter, setCityFilter] = useState<'all' | DirectoryCity>('all')

  const hasActiveFilter = rigFilter !== 'all' || cityFilter !== 'all'

  const resetFilters = () => {
    setRigFilter('all')
    setCityFilter('all')
  }

  const filteredHomes = measuredHomes.filter((home) => {
    if (rigFilter !== 'all' && !home.fitsRigs.includes(rigFilter)) return false
    if (cityFilter !== 'all' && home.city !== cityFilter) return false
    return true
  })

  const filteredTowns = townCheatSheets.filter((town) => {
    if (rigFilter !== 'all' && !town.fitsRigs.includes(rigFilter)) return false
    if (cityFilter === 'Kootenai County') return town.city !== 'Sandpoint'
    if (cityFilter !== 'all' && town.city !== cityFilter) return false
    return true
  })

  return (
    <div className="space-y-20">
      {/* Clean 1-Row Filter Bar */}
      <div
        aria-label="Filter RV garage homes and North Idaho towns by rig size"
        className="rounded-sm border border-[#DFD6C7] bg-white p-5 sm:p-6 shadow-[0_4px_18px_rgba(28,26,23,0.03)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          {RIG_FILTER_OPTIONS.map((option) => {
            const active = rigFilter === option.key
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={active}
                onClick={() => setRigFilter(option.key)}
                style={{ color: active ? '#FAF7F1' : '#2E2A26' }}
                className={`px-3.5 py-2 rounded-sm font-dm-sans text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14231B] border-[#14231B] font-semibold'
                    : 'bg-[#FAF7F1] border-[#E2D8C8] hover:border-[#8B5416]'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <label
            htmlFor={citySelectId}
            className="font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#66605A]"
          >
            Town
          </label>
          <select
            id={citySelectId}
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value as 'all' | DirectoryCity)}
            className="rounded-sm border border-[#E2D8C8] bg-[#FAF7F1] px-3 py-2 font-dm-sans text-xs font-semibold text-[#1C1A17] focus:outline-none focus:border-[#8B5416]"
          >
            <option value="all">All North Idaho</option>
            {DIRECTORY_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Section A — Measured Homes */}
      <section aria-labelledby="measured-homes-heading" className="space-y-8">
        <div>
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
            Tape-Measured &amp; Fit-Tested
          </p>
          <h2
            id="measured-homes-heading"
            className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] font-semibold mt-1"
          >
            Active RV-Shop Homes ({filteredHomes.length})
          </h2>
        </div>

        {filteredHomes.length === 0 ? (
          <div className="p-8 rounded-sm border border-[#DFD6C7] bg-white text-center space-y-3">
            <p className="font-dm-sans text-sm text-[#3E3934]">
              Today’s 4 measured homes are in Hayden, Rathdrum, and Northern Kootenai County — see
              the matching town feeds below or{' '}
              <a
                href="#rv-alert-signup"
                className="font-semibold text-[#8B5416] underline underline-offset-4"
              >
                send Shirin your rig dimensions ↓
              </a>
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredHomes.map((home) => (
              <MeasuredHomeCard key={home.id} home={home} />
            ))}
          </div>
        )}
      </section>

      {/* Section B — 6-Town Grid */}
      <section aria-labelledby="town-cheat-sheets-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
              Browse by Town
            </p>
            <h2
              id="town-cheat-sheets-heading"
              className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] font-semibold mt-1"
            >
              Where to Shop Across 6 Towns
            </h2>
          </div>
          <Link
            href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
            className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
          >
            Driveway Pinch Points &amp; Turning Math →
          </Link>
        </div>

        {filteredTowns.length === 0 ? (
          <div className="p-6 rounded-sm border border-[#DFD6C7] bg-white flex flex-wrap items-center justify-between gap-3">
            <p className="font-dm-sans text-sm text-[#3E3934]">
              Standard in-town Post Falls subdivisions top out at 12-ft class RV doors — check
              nearby Rathdrum, Hayden, or Dalton Gardens for 14-ft bays and detached shops.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              style={{ color: '#FAF7F1' }}
              className="px-3.5 py-2 rounded-sm bg-[#14231B] font-dm-sans text-xs font-semibold cursor-pointer"
            >
              Show All 6 Towns
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTowns.map((town) => (
              <TownCheatSheetCard key={town.id} town={town} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
