'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import {
  SENIOR_FILTER_OPTIONS,
  type SeniorBadgeStatus,
  type SeniorDirectoryEntry,
  type SeniorFilterKey,
  type SeniorTownCheatSheet,
} from '@/lib/senior-single-level-directory'

interface SeniorSingleLevelDirectoryClientProps {
  entries: readonly SeniorDirectoryEntry[]
  townCheatSheets: readonly SeniorTownCheatSheet[]
}

const BADGE_STYLES: Record<SeniorBadgeStatus, string> = {
  pass: 'bg-[#E7F4ED] border-[#2D6A4F]/45 text-[#123824]',
  warn: 'bg-[#FFF6E5] border-[#D99B26]/65 text-[#7A4B00]',
  info: 'bg-[#F2EFE9] border-[#D5CEC2] text-[#4A443E]',
}

function DirectoryEntryCard({ entry }: { entry: SeniorDirectoryEntry }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const photos = entry.photos ?? []
  const currentPhoto = photos[activePhotoIdx] ?? photos[0]

  const statTiles = [
    { label: 'Age Rule', stat: entry.ageRuleStat },
    { label: 'Entry & Layout', stat: entry.entryStepStat },
    { label: 'HOA Snow / Lawn', stat: entry.hoaSnowLawnStat },
    { label: 'Medical & Garage', stat: entry.medicalGarageStat },
  ] as const

  return (
    <article
      id={entry.id}
      className="scroll-mt-28 rounded-sm border border-[#DCD2C2] bg-[#FAF7F1] shadow-[0_8px_24px_rgba(28,26,23,0.05)] overflow-hidden"
    >
      {/* 1. Sculpted Architectural Dossier Header */}
      <div className="px-5 sm:px-7 py-5 bg-white border-b border-[#E5DCCB]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              style={{ color: '#FAF7F1' }}
              className="inline-flex items-center justify-center px-2 py-0.5 rounded-sm bg-[#1C1A17] font-dm-sans text-[11px] font-bold tracking-[0.12em]"
            >
              FOLIO {entry.folio}
            </span>
            <span className="font-dm-sans text-xs font-medium text-[#5C5650]">
              {entry.city}, ID · {entry.corridorAnchor}
            </span>
          </div>
          <span
            style={{ color: '#E2B872' }}
            className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#14231B] font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
          >
            {entry.verificationStamp}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3">
          <div>
            <h3 className="font-cormorant text-2xl sm:text-[31px] text-[#1C1A17] font-semibold leading-[1.12]">
              {entry.title}
            </h3>
            <p className="font-dm-sans text-sm text-[#5C5650] mt-1">{entry.subtitle}</p>
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#8B5416] mt-1.5">
              {entry.builderOrStatus}
            </p>
          </div>
          <div className="sm:text-right shrink-0">
            <p className="font-cormorant text-2xl sm:text-[30px] font-semibold text-[#1C1A17] leading-none">
              {entry.priceLabel}
            </p>
            <p className="font-dm-sans text-[11px] uppercase tracking-[0.12em] text-[#66605A] font-semibold mt-1">
              {entry.priceSub}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Optional Real On-Site Nikon Z8 Photo Switcher + Click-to-Play 1080p Video */}
      {(currentPhoto || entry.video) && (
        <div className="p-5 sm:p-7 bg-[#F3ECE1] border-b border-[#E3D9C8]">
          <div
            className={`grid grid-cols-1 ${
              currentPhoto && entry.video ? 'lg:grid-cols-2' : ''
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
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
                <p className="font-dm-sans text-xs text-[#4A443E] mt-2 leading-snug">
                  {currentPhoto.caption}
                </p>
                {photos.length > 1 && (
                  <div
                    className="flex flex-wrap gap-2 mt-2.5"
                    role="group"
                    aria-label={`Photos for ${entry.title}`}
                  >
                    {photos.map((p, idx) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        aria-pressed={idx === activePhotoIdx}
                        style={idx === activePhotoIdx ? { color: '#FAF7F1' } : undefined}
                        className={`px-2.5 py-1 rounded-sm font-dm-sans text-[11px] font-semibold border transition-colors cursor-pointer ${
                          idx === activePhotoIdx
                            ? 'bg-[#14231B] border-[#14231B]'
                            : 'bg-white border-[#D5CAB8] text-[#4A443E] hover:border-[#8B5416]'
                        }`}
                      >
                        Photo {idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {entry.video && (
              <div className="flex flex-col">
                <VideoPlayer
                  embedUrl={entry.video.embedUrl}
                  thumbnail={entry.video.thumbnail}
                  title={entry.video.title}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                  <span className="font-dm-sans text-xs font-semibold text-[#1C1A17]">
                    {entry.video.durationLabel}
                  </span>
                  <Link
                    href={`/videos#${entry.video.slug}`}
                    className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                  >
                    Full Scene-by-Scene Transcript →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. 4-Tile SRES® & Accessibility Spec Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#E3D9C8] bg-white border-b border-[#E5DCCB]">
        {statTiles.map((tile) => (
          <div key={tile.label} className="px-4 sm:px-5 py-3.5">
            <p className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8B5416]">
              {tile.label}
            </p>
            <p className="font-cormorant text-xl sm:text-2xl font-semibold text-[#1C1A17] leading-tight mt-0.5">
              {tile.stat.value}
            </p>
            <p className="font-dm-sans text-[11px] text-[#5C5650] mt-0.5">{tile.stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 4. SRES® Badges, Takeaway, Expandable Notes & Actions */}
      <div className="px-5 sm:px-7 py-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {entry.sresBadges.map((b) => (
            <span
              key={b.label}
              className={`inline-flex items-center px-2.5 py-1 rounded-sm border font-dm-sans text-xs font-medium ${
                BADGE_STYLES[b.status]
              }`}
            >
              {b.label}
            </span>
          ))}
        </div>

        <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
          <strong className="text-[#1C1A17]">SRES® Takeaway:</strong> {entry.oneLineTakeaway}
        </p>

        <details className="group rounded-sm border border-[#DCD2C2] bg-white">
          <summary className="px-4 py-2.5 font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1A17] cursor-pointer select-none flex items-center justify-between">
            <span>Floor-Plan, Zero-Step &amp; HOA Audit Notes</span>
            <span className="text-[#8B5416] group-open:rotate-180 transition-transform">▾</span>
          </summary>
          <div className="px-4 pb-4 pt-2 border-t border-[#ECE3D5] space-y-2.5">
            {entry.expandedDetails.map((d) => (
              <p key={d.label} className="font-dm-sans text-xs sm:text-sm text-[#4A443E] leading-relaxed">
                <strong className="text-[#1C1A17]">{d.label}:</strong> {d.text}
              </p>
            ))}
          </div>
        </details>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DCCB]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={entry.idxHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FAF7F1' }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold tracking-wide transition-colors"
            >
              {entry.idxLabel} <span aria-hidden="true">↗</span>
            </a>
            <Link
              href={entry.guideHref}
              className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
            >
              {entry.guideLabel} →
            </Link>
            {entry.secondaryGuideHref && entry.secondaryGuideLabel && (
              <Link
                href={entry.secondaryGuideHref}
                className="font-dm-sans text-xs font-semibold text-[#5C5650] hover:text-[#8B5416] hover:underline"
              >
                {entry.secondaryGuideLabel} →
              </Link>
            )}
          </div>
          <a
            href="#senior-shortlist-signup"
            className="font-dm-sans text-xs font-semibold text-[#1C1A17] underline underline-offset-4 hover:text-[#8B5416]"
          >
            Request Video Step-Count Check ↓
          </a>
        </div>

        {entry.courtesyAttribution && (
          <p className="font-dm-sans text-[11px] text-[#66605A] leading-snug pt-1">
            {entry.courtesyAttribution}
          </p>
        )}
      </div>
    </article>
  )
}

export default function SeniorSingleLevelDirectoryClient({
  entries,
  townCheatSheets,
}: SeniorSingleLevelDirectoryClientProps) {
  const [selectedFilter, setSelectedFilter] = useState<SeniorFilterKey>('all')

  const filteredEntries =
    selectedFilter === 'all'
      ? entries
      : entries.filter((entry) => entry.filters.includes(selectedFilter))

  return (
    <div className="space-y-12">
      {/* 1. Interactive 1-Row SRES® Lifestyle & Accessibility Filter */}
      <div className="rounded-sm border border-[#D8CCB8] bg-[#FAF7F1] p-4 sm:p-5 shadow-[0_2px_10px_rgba(28,26,23,0.04)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5416]">
            Filter by 55+, Zero-Step, HOA Maintenance or RV-Bay Need
          </p>
          <span className="font-dm-sans text-xs text-[#5C5650]">
            Showing <strong className="text-[#1C1A17]">{filteredEntries.length}</strong> of{' '}
            {entries.length} verified communities &amp; measured homes
          </span>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
          role="group"
          aria-label="Filter single-level and 55+ housing options"
        >
          {SENIOR_FILTER_OPTIONS.map((opt) => {
            const active = selectedFilter === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedFilter(opt.key)}
                aria-pressed={active}
                className={`text-left px-3.5 py-2.5 rounded-sm border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#14231B] border-[#14231B] shadow-sm'
                    : 'bg-white border-[#DCD2C2] hover:border-[#8B5416]'
                }`}
              >
                <span
                  style={active ? { color: '#FAF7F1' } : undefined}
                  className={`block font-dm-sans text-xs font-semibold ${
                    active ? '' : 'text-[#1C1A17]'
                  }`}
                >
                  {opt.label}
                </span>
                <span
                  style={active ? { color: '#E2B872' } : undefined}
                  className={`block font-dm-sans text-[11px] mt-0.5 ${
                    active ? '' : 'text-[#66605A]'
                  }`}
                >
                  {opt.sub}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. Verified Communities & On-Site Measured Single-Level Homes */}
      <div className="space-y-7">
        {filteredEntries.map((entry) => (
          <DirectoryEntryCard key={entry.id} entry={entry} />
        ))}
      </div>

      {/* 3. 5-Town North Idaho SRES® Snow, Medical & Downsizing Cheat Sheet */}
      <div className="pt-4">
        <div className="max-w-3xl mb-6">
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
            5-Town SRES® Winter &amp; Hospital Matrix
          </p>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#1C1A17] font-semibold mt-1.5 leading-tight">
            Comparing North Idaho Towns for Single-Level &amp; 55+ Living
          </h2>
          <p className="font-dm-sans text-sm sm:text-base text-[#5C5650] mt-2 leading-relaxed">
            Before choosing a zip code, compare annual valley snowfall, hospital and trauma-center proximity, and where flat single-level inventory actually sits across Kootenai and Bonner Counties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {townCheatSheets.map((town) => (
            <article
              key={town.id}
              id={town.id}
              className="rounded-sm border border-[#DCD2C2] bg-[#FAF7F1] p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#E5DCCB] pb-2.5">
                  <h3 className="font-cormorant text-2xl font-semibold text-[#1C1A17]">
                    {town.city}, ID
                  </h3>
                  <span className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8B5416]">
                    {town.verificationStamp}
                  </span>
                </div>

                <p className="font-dm-sans text-xs text-[#4A443E] leading-relaxed">
                  <strong className="text-[#1C1A17]">Valley Snowfall:</strong> {town.annualSnowBand}
                </p>
                <p className="font-dm-sans text-xs text-[#4A443E] leading-relaxed">
                  <strong className="text-[#1C1A17]">Hospital &amp; Specialists:</strong>{' '}
                  {town.hospitalAccess}
                </p>
                <p className="font-dm-sans text-xs text-[#4A443E] leading-relaxed">
                  <strong className="text-[#1C1A17]">Best Single-Level Pockets:</strong>{' '}
                  {town.singleLevelWhereToLook}
                </p>
                <p className="font-dm-sans text-xs text-[#7A4B00] bg-[#FFF6E5] border border-[#D99B26]/45 rounded-sm p-2.5 leading-relaxed">
                  <strong>SRES® Watch-Out:</strong> {town.sresWatchOut}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-[#E5DCCB] flex flex-wrap items-center justify-between gap-2">
                <a
                  href={town.idxHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-dm-sans text-xs font-semibold text-[#14231B] underline underline-offset-4 hover:text-[#8B5416]"
                >
                  {town.idxLabel} ↗
                </a>
                <Link
                  href={town.guideHref}
                  className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                >
                  {town.guideLabel} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
