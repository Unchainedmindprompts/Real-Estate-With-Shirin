'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import {
  NEW_BUILD_CITIES,
  NEW_BUILD_FILTER_OPTIONS,
  type NewBuildBadgeStatus,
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

const BADGE_STYLES: Record<NewBuildBadgeStatus, string> = {
  pass: 'bg-[#E7F4ED] border-[#2D6A4F]/45 text-[#123824]',
  warn: 'bg-[#FFF6E5] border-[#D99B26]/65 text-[#7A4B00]',
  info: 'bg-[#F2EFE9] border-[#D5CEC2] text-[#4A443E]',
}

function NewConstructionEntryCard({ entry }: { entry: NewConstructionDirectoryEntry }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const photos = entry.photos ?? []
  const currentPhoto = photos[activePhotoIdx] ?? photos[0]
  const isSold = entry.listingStatus === 'sold'
  const isPending = entry.listingStatus === 'pending'

  const statTiles = [
    { label: 'Yard & Fence Scope', stat: entry.yardFenceStat },
    { label: 'Garage & Truck Fit', stat: entry.garageTruckStat },
    { label: 'Floor Plan & Lot', stat: entry.floorplanLotStat },
    { label: 'Builder Promo / Spec', stat: entry.incentiveStat },
  ] as const

  return (
    <article
      id={entry.id}
      className="scroll-mt-28 rounded-sm border border-[#DCD2C2] bg-[#FAF7F1] shadow-[0_8px_24px_rgba(28,26,23,0.05)] overflow-hidden"
    >
      {/* 1. Architectural Dossier Header */}
      <div className="px-5 sm:px-7 py-5 bg-white border-b border-[#E5DCCB]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              style={{ color: '#FAF7F1' }}
              className="inline-flex items-center justify-center px-2 py-0.5 rounded-sm bg-[#1C1A17] font-dm-sans text-[11px] font-bold tracking-[0.12em]"
            >
              FOLIO {entry.folio}
            </span>
            {isPending && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#FFF3D6] border border-[#D99B26] text-[#7A4B00] font-dm-sans text-[11px] font-bold uppercase tracking-[0.1em]">
                Pending / Under Contract
              </span>
            )}
            {isSold && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#ECE7DE] border border-[#BFB5A4] text-[#4A443E] font-dm-sans text-[11px] font-bold uppercase tracking-[0.1em]">
                Sold · Past Floor-Plan Benchmark
              </span>
            )}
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
              {entry.builderLabel}
            </p>
          </div>
          {!isSold && (
            <div className="sm:text-right shrink-0">
              <p className="font-cormorant text-2xl sm:text-[30px] font-semibold text-[#1C1A17] leading-none">
                {entry.priceLabel}
              </p>
              <p className="font-dm-sans text-[11px] uppercase tracking-[0.12em] text-[#66605A] font-semibold mt-1">
                {entry.priceSub}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 2. Optional On-Site Nikon Z8 Photo Switcher + Click-to-Play 1080p 60fps Video */}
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

      {/* 3. 4-Tile Out-the-Door & Physical Fit Scorecard */}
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

      {/* 4. Audit Badges, Buyer Takeaway, Expandable Notes & Actions */}
      <div className="px-5 sm:px-7 py-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {entry.auditBadges.map((b) => (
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
          <strong className="text-[#1C1A17]">Buyer Audit Takeaway:</strong> {entry.oneLineTakeaway}
        </p>

        <details className="group rounded-sm border border-[#DCD2C2] bg-white">
          <summary className="px-4 py-2.5 font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1A17] cursor-pointer select-none flex items-center justify-between">
            <span>Floor-Plan, Inclusions &amp; Lot Audit Notes</span>
            <span className="text-[#8B5416] group-open:rotate-180 transition-transform">▾</span>
          </summary>
          <div className="px-4 pb-4 pt-2 border-t border-[#ECE3D5] space-y-2.5">
            {entry.expandedDetails.map((d) => (
              <p
                key={d.label}
                className="font-dm-sans text-xs sm:text-sm text-[#4A443E] leading-relaxed"
              >
                <strong className="text-[#1C1A17]">{d.label}:</strong> {d.text}
              </p>
            ))}
          </div>
        </details>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DCCB]">
          <div className="flex flex-wrap items-center gap-3">
            {isSold ? (
              <a
                href="#new-build-alert-signup"
                style={{ color: '#FAF7F1' }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold tracking-wide transition-colors"
              >
                Missed This Floor Plan? Ask Shirin for Next Release →
              </a>
            ) : (
              <a
                href={entry.idxHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#FAF7F1' }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold tracking-wide transition-colors"
              >
                {entry.idxLabel} <span aria-hidden="true">↗</span>
              </a>
            )}
            <Link
              href={entry.guideHref}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-sm border border-[#CBBFA9] bg-white hover:border-[#8B5416] text-[#1C1A17] font-dm-sans text-xs font-semibold transition-colors"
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
          <p className="font-dm-sans text-[11px] text-[#66605A] leading-snug pt-1">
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
    <div className="space-y-16">
      {/* 2-Axis Buyer-Intent Filter Deck */}
      <div
        id="directory-filter-deck"
        className="scroll-mt-24 rounded-sm border border-[#D8CCB8] bg-white p-5 sm:p-7 shadow-[0_6px_20px_rgba(28,26,23,0.04)] space-y-5"
      >
        <div>
          <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B5416] mb-3">
            1. Filter by Price Band, Floor Plan &amp; Garage Capacity
          </p>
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
                      : 'bg-[#FAF7F1] border-[#DCD2C2] text-[#1C1A17] hover:border-[#8B5416]'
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
        </div>

        <div className="pt-4 border-t border-[#ECE3D5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C5650] mr-1">
              2. Town:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCity('all')}
              aria-pressed={selectedCity === 'all'}
              style={selectedCity === 'all' ? { color: '#FAF7F1' } : undefined}
              className={`px-3 py-1.5 rounded-sm font-dm-sans text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCity === 'all'
                  ? 'bg-[#1C1A17] border-[#1C1A17]'
                  : 'bg-[#FAF7F1] border-[#DCD2C2] text-[#3A3530] hover:border-[#8B5416]'
              }`}
            >
              All North Idaho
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
                      : 'bg-[#FAF7F1] border-[#DCD2C2] text-[#3A3530] hover:border-[#8B5416]'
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

      {/* Section 1: Audited Active Specs & Multi-Builder Enclaves */}
      <section aria-labelledby="audited-new-builds-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
              Part 01 · On-Site &amp; Schedule-Verified Options
            </p>
            <h2
              id="audited-new-builds-heading"
              className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1"
            >
              Audited New-Build Specs &amp; Builder Enclaves ({activeEntries.length})
            </h2>
          </div>
          <p className="font-dm-sans text-xs text-[#5C5650]">
            Showing {activeEntries.length} verified active match{activeEntries.length === 1 ? '' : 'es'}
          </p>
        </div>

        {activeEntries.length > 0 ? (
          <div className="space-y-8">
            {activeEntries.map((entry) => (
              <NewConstructionEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-[#DCD2C2] bg-white p-7 text-center space-y-3">
            <p className="font-cormorant text-2xl font-semibold text-[#1C1A17]">
              No audited card matches that exact Town + Tier filter pair yet.
            </p>
            <p className="font-dm-sans text-sm text-[#5C5650] max-w-xl mx-auto">
              Check the {selectedCity !== 'all' ? selectedCity : '5-Town'} live 2025+ MLS search card
              below, or reset filters to compare all 8 audited enclaves across North Idaho.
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
              Show All 8 Verified Options
            </button>
          </div>
        )}
      </section>

      {/* Automatic Sold Benchmark Archive (renders automatically whenever any entry flips to listingStatus: 'sold') */}
      {soldBenchmarks.length > 0 && (
        <section aria-labelledby="sold-benchmarks-heading" className="space-y-6 pt-4 border-t border-[#DCD2C2]">
          <div>
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#66605A]">
              Past Tape-Measured &amp; Audited Floor-Plan Archive
            </p>
            <h2
              id="sold-benchmarks-heading"
              className="font-cormorant text-2xl sm:text-3xl font-semibold text-[#1C1A17] mt-1"
            >
              Sold Spec Benchmarks ({soldBenchmarks.length})
            </h2>
          </div>
          <div className="space-y-6">
            {soldBenchmarks.map((entry) => (
              <NewConstructionEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      )}

      {/* Section 2: 9-Builder Side-by-Side Comparison Matrix */}
      <section aria-labelledby="builder-matrix-heading" className="space-y-5">
        <div>
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
            Part 02 · Side-by-Side Builder Audit
          </p>
          <h2
            id="builder-matrix-heading"
            className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1"
          >
            9 Active North Idaho Homebuilders Compared
          </h2>
          <p className="font-dm-sans text-sm text-[#4A443E] max-w-3xl mt-1.5">
            Compare active towns, verified 2026 price bands, standard landscaping/fence/garage realities,
            and published financing promos before you register at a model-home desk.
          </p>
        </div>

        <div className="overflow-x-auto rounded-sm border border-[#D8CCB8] bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#14231B] border-b border-[#14231B]">
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-3.5 px-4 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Builder
                </th>
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-3.5 px-4 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Active North Idaho Pockets
                </th>
                <th
                  style={{ color: '#E2B872' }}
                  className="py-3.5 px-4 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Verified 2026 Price Band
                </th>
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-3.5 px-4 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Yard, Fence &amp; Garage Audit
                </th>
                <th
                  style={{ color: '#FAF7F1' }}
                  className="py-3.5 px-4 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  Published Promo / Deep Dive
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DFD1] font-dm-sans text-xs sm:text-[13px] text-[#2E2A26]">
              {builderMatrix.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF7F1] transition-colors align-top">
                  <td className="py-3.5 px-4 font-semibold text-[#1C1A17] whitespace-nowrap">
                    {row.builder}
                  </td>
                  <td className="py-3.5 px-4 leading-relaxed">{row.activeCitiesAndCommunities}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#1C1A17]">{row.verifiedPriceBand}</td>
                  <td className="py-3.5 px-4 leading-relaxed text-[#4A443E]">
                    {row.yardFenceAndGarageAudit}
                  </td>
                  <td className="py-3.5 px-4 leading-relaxed">
                    <p className="text-[#4A443E] mb-1.5">{row.publishedIncentiveCheck}</p>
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

      {/* Section 3: 5-Town New Construction Cheat-Sheets & Live 2025+ MLS Feeds */}
      <section aria-labelledby="town-new-build-heading" className="space-y-5">
        <div>
          <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5416]">
            Part 03 · Pre-Filtered Year-Built 2025+ MLS Portals
          </p>
          <h2
            id="town-new-build-heading"
            className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1"
          >
            Where to Shop New Builds Across 5 North Idaho Towns
          </h2>
          <p className="font-dm-sans text-sm text-[#4A443E] max-w-3xl mt-1.5">
            Because the generic Coeur d’Alene MLS “New Construction” checkbox drops active listings,
            each town button below opens Shirin’s verified numeric <strong>Year Built 2025+</strong>{' '}
            Active &amp; Coming Soon MLS search directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleTownSheets.map((town) => (
            <article
              key={town.id}
              id={town.id}
              className="rounded-sm border border-[#DCD2C2] bg-white p-5 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#ECE3D5] pb-2.5">
                  <h3 className="font-cormorant text-2xl font-semibold text-[#1C1A17]">
                    {town.city}, ID
                  </h3>
                  <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8B5416]">
                    {town.verificationStamp}
                  </span>
                </div>

                <p className="font-dm-sans text-xs text-[#2E2A26] leading-relaxed">
                  <strong className="text-[#1C1A17]">2026 Price Snapshot:</strong>{' '}
                  {town.active2025PlusSnapshot}
                </p>
                <p className="font-dm-sans text-xs text-[#4A443E] leading-relaxed">
                  <strong className="text-[#1C1A17]">Builders &amp; Pockets:</strong>{' '}
                  {town.primaryBuildersAndPockets}
                </p>
                <p className="font-dm-sans text-xs text-[#7A4B00] bg-[#FFF8EB] border border-[#EED9B3] rounded-sm p-2.5 leading-relaxed">
                  <strong>Out-the-Door Watch-Out:</strong> {town.outTheDoorWatchOut}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#ECE3D5] flex flex-wrap items-center justify-between gap-2">
                <a
                  href={town.idxHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#FAF7F1' }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#14231B] hover:bg-[#1E3529] font-dm-sans text-xs font-semibold transition-colors"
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
