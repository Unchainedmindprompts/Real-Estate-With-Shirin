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

const RIG_BADGE_STYLES: Record<RigBadgeStatus, string> = {
  pass: 'bg-[#E7F4ED] border-[#2D6A4F]/45 text-[#123824]',
  warn: 'bg-[#FFF6E5] border-[#D99B26]/65 text-[#7A4B00]',
  no: 'bg-[#F2EFE9] border-[#D5CEC2] text-[#5C5650]',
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
    <div className="flex flex-col h-full rounded-sm border border-[#D8CCB8] bg-white overflow-hidden shadow-[0_2px_10px_rgba(28,26,23,0.04)]">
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
        <p className="font-dm-sans text-xs text-[#2E2A26] leading-relaxed">
          <strong className="text-[#8B5416] uppercase tracking-[0.08em] text-[11px] mr-1.5">
            Field Verdict:
          </strong>
          {matrix.verdict}
        </p>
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
      className="scroll-mt-28 rounded-sm border border-[#DCD2C2] bg-[#FAF7F1] shadow-[0_8px_24px_rgba(28,26,23,0.05)] overflow-hidden"
    >
      {/* 1. Clean Header: Title + City + Big Price + Verification Badge */}
      <div className="px-5 sm:px-7 py-5 bg-white border-b border-[#E5DCCB]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="font-dm-sans text-xs font-medium text-[#5C5650]">
            {home.city}, ID · {home.homeSummary}
          </span>
          <span
            style={{ color: '#E2B872' }}
            className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#14231B] text-[#E2B872] font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
          >
            {home.verificationStamp}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <div>
            <h3 className="font-cormorant text-2xl sm:text-[32px] text-[#1C1A17] font-semibold leading-[1.12]">
              {home.title}
            </h3>
            <p className="font-dm-sans text-sm text-[#5C5650] mt-0.5">{home.subtitle}</p>
          </div>
          <div className="sm:text-right shrink-0">
            <p className="font-cormorant text-2xl sm:text-[30px] font-semibold text-[#1C1A17] leading-none">
              {home.priceLabel}
            </p>
            <p className="font-dm-sans text-[11px] uppercase tracking-[0.12em] text-[#8B5416] font-semibold mt-1">
              {home.mlsNumber} · Active
            </p>
          </div>
        </div>
      </div>

      {/* 2. Side-by-Side 4K Photo Switcher + Click-to-Play VideoPlayer (or Fit Matrix) */}
      <div className="p-5 sm:p-7 bg-[#F3ECE1] border-b border-[#E3D9C8]">
        <div
          className={`grid grid-cols-1 ${
            home.video || home.fitMatrix ? 'lg:grid-cols-2' : ''
          } gap-6`}
        >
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
                  Photo {activePhotoIdx + 1}/{home.photos.length}:
                </strong>{' '}
                {currentPhoto.caption}
              </p>
              {home.photos.length > 1 && (
                <div
                  className="flex flex-wrap gap-2 mt-2"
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
                <span className="font-semibold text-[#1C1A17]">{home.video.durationLabel}</span>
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

      {/* 3. Big Number Spec Tiles + Rig Fit Pills + Drawer + Footer */}
      <div className="p-5 sm:p-7 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {statTiles.map((tile) => (
            <div
              key={tile.label}
              className="p-3.5 sm:p-4 rounded-sm bg-white border border-[#E5DCCB]"
            >
              <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8B5416]">
                {tile.label}
              </p>
              <p className="font-cormorant text-2xl sm:text-[30px] font-semibold text-[#1C1A17] leading-tight mt-1">
                {tile.stat.value}
              </p>
              <p className="font-dm-sans text-xs text-[#66605A] mt-0.5">{tile.stat.sub}</p>
            </div>
          ))}
        </div>

        {/* 4. Color-Coded Rig Fit Pills + 1-Line Takeaway */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {home.rigBadges.map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex items-center px-3 py-1.5 rounded-sm border font-dm-sans text-xs font-semibold ${RIG_BADGE_STYLES[badge.status]}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
          <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
            {home.oneLineTakeaway}
          </p>
        </div>

        {/* Optional Fit Matrix above Details when both video and fitMatrix exist */}
        {home.video && home.fitMatrix && <FitMatrixPanel matrix={home.fitMatrix} />}

        {/* 5. Collapsible Details Drawer */}
        <details className="group rounded-sm border border-[#E5DCCB] bg-white">
          <summary className="px-4 py-3 font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1A17] cursor-pointer select-none flex items-center justify-between">
            <span>More Lot, Utility &amp; Measurement Details</span>
            <span aria-hidden="true" className="text-[#8B5416] transition-transform group-open:rotate-180">
              ▾
            </span>
          </summary>
          <div className="px-4 pb-4 pt-1 border-t border-[#EFE8DC] space-y-2">
            {home.expandedDetails.map((item) => (
              <p key={item.label} className="font-dm-sans text-xs sm:text-sm text-[#3E3934] leading-relaxed">
                <strong className="text-[#1C1A17]">{item.label}:</strong> {item.text}
              </p>
            ))}
          </div>
        </details>

        {/* 6. Crisp Footer */}
        <div className="pt-3 border-t border-[#E5DCCB] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <p className="font-dm-sans text-xs text-[#66605A] leading-relaxed">
            {home.courtesyAttribution}
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={home.idxHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FAF7F1' }}
              className="inline-flex items-center justify-center bg-[#1C1A17] hover:bg-[#2E2A25] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-sm transition-colors"
            >
              View Live MLS Listing ↗
            </a>
            <Link
              href={home.guideHref}
              className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
            >
              {home.guideLabel} →
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

function TownCheatSheetCard({ town }: { town: RvTownCheatSheet }) {
  return (
    <article
      id={town.id}
      className="scroll-mt-28 rounded-sm border border-[#DCD2C2] bg-[#FAF7F1] p-5 flex flex-col justify-between shadow-[0_4px_14px_rgba(28,26,23,0.04)]"
    >
      <div>
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#E5DCCB]">
          <h3 className="font-cormorant text-2xl text-[#1C1A17] font-semibold leading-tight">
            {town.city}
          </h3>
          <span className="font-dm-sans text-[11px] uppercase tracking-[0.11em] text-[#8B5416] font-semibold shrink-0">
            {town.verificationStamp}
          </span>
        </div>

        <ul className="mt-3.5 space-y-2 font-dm-sans text-xs sm:text-[13px] text-[#3E3934] leading-snug">
          <li>
            <strong className="text-[#1C1A17]">Setup:</strong> {town.typicalSetup}
          </li>
          <li>
            <strong className="text-[#1C1A17]">Where:</strong> {town.whereToLook}
          </li>
          <li>
            <strong className="text-[#8B5416]">Rule:</strong> {town.watchOutFor}
          </li>
        </ul>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#E5DCCB] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={town.idxHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#FAF7F1' }}
            className="inline-flex items-center justify-center bg-[#14231B] hover:bg-[#1E3328] text-[#FAF7F1] font-dm-sans text-[11px] font-semibold uppercase tracking-[0.11em] px-3 py-2 rounded-sm transition-colors"
          >
            {town.idxLabel} ↗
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
    <div className="space-y-12">
      {/* Single Clean 1-Row Filter Bar */}
      <div
        aria-label="Filter RV garage homes and North Idaho towns by rig size"
        className="rounded-sm border border-[#D8CCB8] bg-[#FAF7F1] p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#66605A] mr-1">
            What needs to fit?
          </span>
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
                    ? 'bg-[#14231B] border-[#14231B] text-[#FAF7F1] font-semibold'
                    : 'bg-white border-[#D8CCB8] text-[#2E2A26] hover:border-[#8B5416]'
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
            Location
          </label>
          <select
            id={citySelectId}
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value as 'all' | DirectoryCity)}
            className="rounded-sm border border-[#D8CCB8] bg-white px-3 py-2 font-dm-sans text-xs font-semibold text-[#1C1A17] focus:outline-none focus:border-[#8B5416]"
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

      {/* Section A — On-Site Sprinter Fit-Tested & Measured Homes */}
      <section aria-labelledby="measured-homes-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="measured-homes-heading"
            className="font-cormorant text-2xl sm:text-3xl text-[#1C1A17] font-semibold"
          >
            On-Site Sprinter Fit-Tested &amp; Measured Homes ({filteredHomes.length})
          </h2>
          <p className="font-dm-sans text-xs text-[#66605A]">
            Personally verified on site w/ 24’2” Mercedes-Benz Sprinter 170 EXT
          </p>
        </div>

        {filteredHomes.length === 0 ? (
          <div className="p-5 rounded-sm border border-[#D8CCB8] bg-[#FAF7F1] flex flex-wrap items-center justify-between gap-3">
            <p className="font-dm-sans text-sm text-[#3E3934]">
              Today’s 4 field-tested homes are in Hayden, Rathdrum, and Northern Kootenai County —
              see the matching town pockets below or{' '}
              <a
                href="#rv-alert-signup"
                className="font-semibold text-[#8B5416] underline underline-offset-4"
              >
                tell Shirin your rig length so she can measure active MLS candidates for you ↓
              </a>
            </p>
          </div>
        ) : (
          <div className="space-y-7">
            {filteredHomes.map((home) => (
              <MeasuredHomeCard key={home.id} home={home} />
            ))}
          </div>
        )}
      </section>

      {/* Section B — Compact "Where to Hunt by Town" 6-Card Grid */}
      <section aria-labelledby="town-cheat-sheets-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="town-cheat-sheets-heading"
            className="font-cormorant text-2xl sm:text-3xl text-[#1C1A17] font-semibold"
          >
            Where to Hunt by Town ({filteredTowns.length})
          </h2>
          <Link
            href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
            className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
          >
            Why Driveway Pinch Points &amp; Eave Overhangs Matter →
          </Link>
        </div>

        {filteredTowns.length === 0 ? (
          <div className="p-5 rounded-sm border border-[#D8CCB8] bg-[#FAF7F1] flex flex-wrap items-center justify-between gap-3">
            <p className="font-dm-sans text-sm text-[#3E3934]">
              Standard in-town Post Falls subdivisions top out at 12-ft class RV doors — check
              nearby Rathdrum, Hayden, or Dalton Gardens for 14-ft super-bays and detached acreage
              shops.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-3.5 py-2 rounded-sm bg-[#1C1A17] text-[#FAF7F1] font-dm-sans text-xs font-semibold uppercase tracking-[0.11em] cursor-pointer"
            >
              Show All 6 Towns
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTowns.map((town) => (
              <TownCheatSheetCard key={town.id} town={town} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
