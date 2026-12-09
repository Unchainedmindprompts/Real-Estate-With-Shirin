'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import {
  NEW_BUILD_CITIES,
  NEW_BUILD_FILTER_OPTIONS,
  type NewBuildCity,
  type NewBuildFilterKey,
  type NewBuildTownCheatSheet,
  type NewConstructionDirectoryEntry,
  type NorthIdahoBuilderRow,
} from '@/lib/new-construction-directory'

interface NewConstructionDirectoryClientProps {
  entries: readonly NewConstructionDirectoryEntry[]
  builderMatrix: readonly NorthIdahoBuilderRow[]
  townCheatSheets: readonly NewBuildTownCheatSheet[]
}

function NewConstructionEntryCard({ entry }: { entry: NewConstructionDirectoryEntry }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const photos = entry.photos ?? []
  const currentPhoto = photos[activePhotoIdx] ?? photos[0]
  const isSold = entry.listingStatus === 'sold'
  const isPending = entry.listingStatus === 'pending'

  const statTiles = [
    { label: 'Plan & Size', stat: entry.floorplanLotStat },
    { label: 'Garage', stat: entry.garageTruckStat },
    { label: 'Lot & Yard', stat: entry.yardFenceStat },
    { label: 'Highlights', stat: entry.incentiveStat },
  ] as const

  return (
    <article
      id={entry.id}
      className="scroll-mt-28 rounded-sm border border-[#DFD6C7] bg-white shadow-[0_6px_24px_rgba(28,26,23,0.04)] overflow-hidden"
    >
      {/* 1. Calm Editorial Header */}
      <div className="px-6 sm:px-8 py-6 border-b border-[#ECE4D6]">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#8B5416]">
            {entry.city}, Idaho · {entry.builderLabel}
          </p>
          {isPending && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#F5EFE6] border border-[#C4842A]/50 text-[#8B5416] font-dm-sans text-[11px] font-semibold uppercase tracking-[0.08em]">
              Pending
            </span>
          )}
          {isSold && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#F2EFE9] border border-[#D5CEC2] text-[#5C5650] font-dm-sans text-[11px] font-semibold uppercase tracking-[0.08em]">
              Sold · Floor-Plan Benchmark
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3">
          <div className="max-w-2xl">
            <h3 className="font-cormorant text-2xl sm:text-[32px] text-[#1C1A17] font-semibold leading-[1.12]">
              {entry.title}
            </h3>
            <p className="font-dm-sans text-sm text-[#5C5650] mt-1.5 leading-relaxed">
              {entry.subtitle}
            </p>
          </div>
          {!isSold && (
            <div className="sm:text-right shrink-0">
              <p className="font-cormorant text-2xl sm:text-[32px] font-semibold text-[#1C1A17] leading-none">
                {entry.priceLabel}
              </p>
              <p className="font-dm-sans text-[11px] text-[#66605A] mt-1">{entry.priceSub}</p>
            </div>
          )}
        </div>
      </div>

      {/* 2. Optional Photo Gallery + 60fps Video Tour */}
      {(currentPhoto || entry.video) && (
        <div className="p-6 sm:p-8 bg-[#FAF7F1] border-b border-[#ECE4D6]">
          <div
            className={`grid grid-cols-1 ${
              currentPhoto && entry.video ? 'lg:grid-cols-2' : ''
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
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
                <p className="font-dm-sans text-xs text-[#5C5650] mt-2 leading-snug">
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
                            : 'bg-white border-[#DCD2C2] text-[#4A443E] hover:border-[#8B5416]'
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
                  <span className="font-dm-sans text-xs font-medium text-[#4A443E]">
                    {entry.video.durationLabel}
                  </span>
                  <Link
                    href={`/videos#${entry.video.slug}`}
                    className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
                  >
                    Transcript →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Clean 4-Stat Strip */}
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

      {/* 4. Concise Takeaway, Optional Expandable Notes & Actions */}
      <div className="px-6 sm:px-8 py-6 space-y-5 bg-white">
        <p className="font-dm-sans text-sm text-[#2E2A26] leading-relaxed">
          {entry.oneLineTakeaway}
        </p>

        <details className="group rounded-sm border border-[#E5DCCB] bg-[#FAF7F1]">
          <summary className="px-4 py-3 font-dm-sans text-xs font-semibold uppercase tracking-[0.11em] text-[#1C1A17] cursor-pointer select-none flex items-center justify-between">
            <span>Floor Plans, Inclusions &amp; Notes</span>
            <span className="text-[#8B5416] group-open:rotate-180 transition-transform">▾</span>
          </summary>
          <div className="px-4 pb-4 pt-3 border-t border-[#ECE3D5] space-y-3 bg-white">
            <ul className="space-y-1.5">
              {entry.auditBadges.map((b) => (
                <li key={b.label} className="font-dm-sans text-xs sm:text-sm text-[#3A3530]">
                  {b.label}
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#F0E9DC] space-y-2.5">
              {entry.expandedDetails.map((d) => (
                <p
                  key={d.label}
                  className="font-dm-sans text-xs sm:text-sm text-[#4A443E] leading-relaxed"
                >
                  <strong className="text-[#1C1A17]">{d.label}:</strong> {d.text}
                </p>
              ))}
            </div>
          </div>
        </details>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {isSold ? (
              <a
                href="#new-build-alert-signup"
                style={{ color: '#FAF7F1' }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold tracking-wide transition-colors"
              >
                Ask Shirin for Next Release →
              </a>
            ) : (
              <a
                href={entry.idxHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#FAF7F1' }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold tracking-wide transition-colors"
              >
                {entry.idxLabel} <span aria-hidden="true">↗</span>
              </a>
            )}
            <Link
              href={entry.guideHref}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-sm border border-[#D5CAB8] bg-[#FAF7F1] hover:border-[#8B5416] text-[#1C1A17] font-dm-sans text-xs font-semibold transition-colors"
            >
              {entry.guideLabel} →
            </Link>
            {entry.secondaryGuideHref && entry.secondaryGuideLabel && (
              <Link
                href={entry.secondaryGuideHref}
                className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline"
              >
                {entry.secondaryGuideLabel} →
              </Link>
            )}
          </div>
        </div>

        {entry.courtesyAttribution && !isSold && (
          <p className="font-dm-sans text-[11px] text-[#66605A] leading-snug border-t border-[#F0E9DC] pt-3">
            {entry.courtesyAttribution}
          </p>
        )}
      </div>
    </article>
  )
}

export default function NewConstructionDirectoryClient({
  entries,
  builderMatrix,
  townCheatSheets,
}: NewConstructionDirectoryClientProps) {
  const [selectedTier, setSelectedTier] = useState<NewBuildFilterKey>('all')
  const [selectedCity, setSelectedCity] = useState<NewBuildCity | 'all'>('all')

  const matchesFilters = (entry: NewConstructionDirectoryEntry) => {
    const tierOk = selectedTier === 'all' || entry.filters.includes(selectedTier)
    const cityOk = selectedCity === 'all' || entry.city === selectedCity
    return tierOk && cityOk
  }

  const activeEntries = entries.filter((e) => e.listingStatus !== 'sold' && matchesFilters(e))
  const soldBenchmarks = entries.filter((e) => e.listingStatus === 'sold' && matchesFilters(e))
  const visibleTownSheets =
    selectedCity === 'all'
      ? townCheatSheets
      : townCheatSheets.filter((t) => t.city === selectedCity)

  return (
    <div className="space-y-20">
      {/* Clean Filter Bar */}
      <div
        id="directory-filter-deck"
        className="scroll-mt-24 rounded-sm border border-[#DFD6C7] bg-white p-5 sm:p-6 shadow-[0_4px_18px_rgba(28,26,23,0.03)] space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {NEW_BUILD_FILTER_OPTIONS.map((opt) => {
            const active = selectedTier === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedTier(opt.key)}
                aria-pressed={active}
                style={active ? { color: '#FAF7F1' } : undefined}
                className={`px-3.5 py-2.5 rounded-sm border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14231B] border-[#14231B]'
                    : 'bg-[#FAF7F1] border-[#E2D8C8] text-[#1C1A17] hover:border-[#8B5416]'
                }`}
              >
                <span
                  style={active ? { color: '#FAF7F1' } : undefined}
                  className="block font-dm-sans text-xs font-semibold leading-snug"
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

        <div className="pt-3.5 border-t border-[#EFE7DA] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCity('all')}
              aria-pressed={selectedCity === 'all'}
              style={selectedCity === 'all' ? { color: '#FAF7F1' } : undefined}
              className={`px-3 py-1.5 rounded-sm font-dm-sans text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCity === 'all'
                  ? 'bg-[#1C1A17] border-[#1C1A17]'
                  : 'bg-[#FAF7F1] border-[#E2D8C8] text-[#3A3530] hover:border-[#8B5416]'
              }`}
            >
              All Towns
            </button>
            {NEW_BUILD_CITIES.map((city) => {
              const active = selectedCity === city
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  aria-pressed={active}
                  style={active ? { color: '#FAF7F1' } : undefined}
                  className={`px-3 py-1.5 rounded-sm font-dm-sans text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1A17] border-[#1C1A17]'
                      : 'bg-[#FAF7F1] border-[#E2D8C8] text-[#3A3530] hover:border-[#8B5416]'
                  }`}
                >
                  {city}
                </button>
              )
            })}
          </div>

          {(selectedTier !== 'all' || selectedCity !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSelectedTier('all')
                setSelectedCity('all')
              }}
              className="font-dm-sans text-xs font-semibold text-[#8B5416] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Section 1: Featured Spec Homes & Communities */}
      <section aria-labelledby="audited-new-builds-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
              Active Specs &amp; Communities
            </p>
            <h2
              id="audited-new-builds-heading"
              className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1"
            >
              Verified New-Build Options ({activeEntries.length})
            </h2>
          </div>
        </div>

        {activeEntries.length > 0 ? (
          <div className="space-y-10">
            {activeEntries.map((entry) => (
              <NewConstructionEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-[#DFD6C7] bg-white p-8 text-center space-y-3">
            <p className="font-cormorant text-2xl font-semibold text-[#1C1A17]">
              No featured card matches that exact Town + Tier filter yet.
            </p>
            <p className="font-dm-sans text-sm text-[#5C5650] max-w-lg mx-auto">
              Use the {selectedCity !== 'all' ? selectedCity : 'town'} live MLS feed below, or reset
              filters to browse all 8 featured options.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTier('all')
                setSelectedCity('all')
              }}
              style={{ color: '#FAF7F1' }}
              className="inline-flex items-center px-4 py-2 rounded-sm bg-[#14231B] font-dm-sans text-xs font-semibold cursor-pointer"
            >
              Show All Options
            </button>
          </div>
        )}
      </section>

      {/* Sold Benchmark Archive */}
      {soldBenchmarks.length > 0 && (
        <section
          aria-labelledby="sold-benchmarks-heading"
          className="space-y-8 pt-6 border-t border-[#DCD2C2]"
        >
          <h2
            id="sold-benchmarks-heading"
            className="font-cormorant text-2xl sm:text-3xl font-semibold text-[#1C1A17]"
          >
            Past Floor-Plan Benchmarks ({soldBenchmarks.length})
          </h2>
          <div className="space-y-8">
            {soldBenchmarks.map((entry) => (
              <NewConstructionEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      )}

      {/* Section 2: Clean 4-Column Builder Comparison Table */}
      <section aria-labelledby="builder-matrix-heading" className="space-y-5">
        <div>
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
            Builder Overview
          </p>
          <h2
            id="builder-matrix-heading"
            className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1"
          >
            9 North Idaho Builders at a Glance
          </h2>
        </div>

        <div className="overflow-x-auto rounded-sm border border-[#DFD6C7] bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#14231B] border-b border-[#14231B]">
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-4 px-5 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Builder
                </th>
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-4 px-5 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Communities
                </th>
                <th
                  style={{ color: '#E2B872' }}
                  className="py-4 px-5 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  2026 Price Band
                </th>
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-4 px-5 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Standout Details &amp; Guide
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE4D6] font-dm-sans text-xs sm:text-[13px] text-[#2E2A26]">
              {builderMatrix.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF7F1] transition-colors align-top">
                  <td className="py-4 px-5 font-semibold text-[#1C1A17] whitespace-nowrap">
                    {row.builder}
                  </td>
                  <td className="py-4 px-5 leading-relaxed text-[#4A443E]">
                    {row.activeCitiesAndCommunities}
                  </td>
                  <td className="py-4 px-5 font-semibold text-[#1C1A17] whitespace-nowrap">
                    {row.verifiedPriceBand}
                  </td>
                  <td className="py-4 px-5 leading-relaxed text-[#4A443E]">
                    <p className="mb-1.5">{row.yardFenceAndGarageAudit}</p>
                    <Link
                      href={row.guideHref}
                      className="font-semibold text-[#8B5416] hover:underline inline-block"
                    >
                      {row.guideLabel} →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Calm 5-Town New-Build Cards (Zero Yellow Warning Boxes) */}
      <section aria-labelledby="town-new-build-heading" className="space-y-5">
        <div>
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
            Browse by Town
          </p>
          <h2
            id="town-new-build-heading"
            className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1"
          >
            Live New-Build MLS Feeds Across 5 Towns
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTownSheets.map((town) => (
            <article
              key={town.id}
              id={town.id}
              className="rounded-sm border border-[#DFD6C7] bg-white p-6 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#EFE7DA] pb-3">
                  <h3 className="font-cormorant text-2xl font-semibold text-[#1C1A17]">
                    {town.city}, ID
                  </h3>
                  <span className="font-dm-sans text-[11px] font-medium text-[#66605A]">
                    {town.verificationStamp}
                  </span>
                </div>

                <p className="font-dm-sans text-xs sm:text-[13px] text-[#2E2A26] leading-relaxed">
                  {town.active2025PlusSnapshot}
                </p>
                <p className="font-dm-sans text-xs text-[#5C5650] leading-relaxed">
                  {town.primaryBuildersAndPockets}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-[#EFE7DA] flex flex-wrap items-center justify-between gap-2">
                <a
                  href={town.idxHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#FAF7F1' }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold transition-colors"
                >
                  {town.idxLabel} <span aria-hidden="true">↗</span>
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
      </section>
    </div>
  )
}
