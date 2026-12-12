'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import { dispatchHandPickedPrefill } from '@/components/WebMcpBridge'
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

const TOWN_PHOTOS: Record<string, { src: string; alt: string }> = {
  'Post Falls': {
    src: '/images/community-atlas/post-falls-idaho.webp',
    alt: 'Post Falls, Idaho new construction corridor and Spokane River backdrop',
  },
  Rathdrum: {
    src: '/images/community-atlas/rathdrum-idaho.webp',
    alt: 'Rathdrum Prairie open views and mountain backdrop in Kootenai County',
  },
  Hayden: {
    src: '/images/community-atlas/hayden-idaho.webp',
    alt: 'Hayden, Idaho timbered neighborhoods and custom new construction corridor',
  },
  "Coeur d'Alene": {
    src: '/images/community-atlas/coeur-dalene-idaho.webp',
    alt: "Lake Coeur d'Alene shoreline and surrounding North Idaho residential hills",
  },
  Sandpoint: {
    src: '/images/community-atlas/sandpoint-idaho.webp',
    alt: 'Lake Pend Oreille and Schweitzer mountain backdrop in Sandpoint, Idaho',
  },
}

function NewConstructionEntryCard({ entry }: { entry: NewConstructionDirectoryEntry }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const photos = entry.photos ?? []
  const currentPhoto = photos[activePhotoIdx] ?? photos[0]
  const isPortraitPhoto = Boolean(currentPhoto && currentPhoto.height > currentPhoto.width)
  const showLookbookMosaic = Boolean(currentPhoto && !entry.video && photos.length >= 6)
  const isSold = entry.listingStatus === 'sold'
  const isPending = entry.listingStatus === 'pending'

  const stepPhoto = (delta: number) => {
    if (photos.length <= 1) return
    setActivePhotoIdx((curr) => ((curr + delta) % photos.length + photos.length) % photos.length)
  }

  const statTiles = [
    { label: 'Plan & Size', stat: entry.floorplanLotStat },
    { label: 'Garage', stat: entry.garageTruckStat },
    { label: 'Lot & Yard', stat: entry.yardFenceStat },
    { label: 'Highlights', stat: entry.incentiveStat },
  ] as const

  return (
    <article id={entry.id} className="ed-showroom-card scroll-mt-28">
      {/* 1. High-Contrast Architectural Slate & Copper Crown */}
      <div className="ed-showroom-crown">
        <div className="ed-showroom-kicker-row">
          <p className="ed-showroom-kicker">
            {entry.city}, Idaho · {entry.builderLabel}
          </p>
          {isPending ? (
            <span className="ed-showroom-stamp is-pending">Pending Contract</span>
          ) : isSold ? (
            <span className="ed-showroom-stamp is-sold">Sold · Floor-Plan Benchmark</span>
          ) : (
            <span className="ed-showroom-stamp">2026 Verified Spec</span>
          )}
        </div>

        <div className="ed-showroom-title-row">
          <div style={{ maxWidth: '720px' }}>
            <h3 className="ed-showroom-title">{entry.title}</h3>
            <p className="ed-showroom-subtitle">{entry.subtitle}</p>
          </div>
          {!isSold && (
            <div className="ed-showroom-price-col">
              <p className="ed-showroom-price">{entry.priceLabel}</p>
              <p className="ed-showroom-mls">{entry.priceSub}</p>
            </div>
          )}
        </div>
      </div>

      {/* 2. Optional Widescreen Photo Filmstrip / Architectural Lookbook + 60fps Video Tour Stage */}
      {(currentPhoto || entry.video) && (
        <div className="ed-showroom-stage">
          <div
            className={`grid grid-cols-1 ${
              currentPhoto && entry.video
                ? 'lg:grid-cols-2'
                : showLookbookMosaic
                  ? 'lg:grid-cols-[1.52fr_1fr]'
                  : ''
            } gap-7 items-start`}
          >
            {currentPhoto && (
              <div className="flex flex-col">
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#151A1C] border border-[#1E2426]/15">
                  <Image
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    unoptimized
                    sizes={
                      currentPhoto && (entry.video || showLookbookMosaic)
                        ? '(max-width: 1024px) 100vw, 760px'
                        : '(max-width: 1024px) 100vw, 1180px'
                    }
                    className={isPortraitPhoto ? 'object-contain' : 'object-cover'}
                  />
                  {photos.length > 1 && (
                    <>
                      <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <button
                          type="button"
                          onClick={() => stepPhoto(-1)}
                          aria-label={`Previous photo of ${entry.title}`}
                          className="ed-stage-nav-btn pointer-events-auto cursor-pointer"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => stepPhoto(1)}
                          aria-label={`Next photo of ${entry.title}`}
                          className="ed-stage-nav-btn pointer-events-auto cursor-pointer"
                        >
                          →
                        </button>
                      </div>
                      <span
                        style={{ backgroundColor: 'rgba(21, 26, 28, 0.86)', color: '#FAF7F2' }}
                        className="absolute bottom-3 right-3 px-2.5 py-1 font-dm-sans text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur-sm border border-white/15"
                      >
                        {String(activePhotoIdx + 1).padStart(2, '0')} /{' '}
                        {String(photos.length).padStart(2, '0')}
                      </span>
                    </>
                  )}
                </div>

                <p className="font-dm-sans text-xs text-[#585A56] mt-2.5 leading-snug">
                  {currentPhoto.caption}
                </p>

                {photos.length > 1 && (
                  <div
                    className={`ed-filmstrip ${showLookbookMosaic ? 'lg:hidden' : ''}`}
                    role="group"
                    aria-label={`Photos for ${entry.title}`}
                  >
                    {photos.map((p, idx) => {
                      const active = idx === activePhotoIdx
                      return (
                        <button
                          key={p.src}
                          type="button"
                          onClick={() => setActivePhotoIdx(idx)}
                          aria-pressed={active}
                          data-active={active ? 'true' : 'false'}
                          className="ed-filmstrip-thumb cursor-pointer"
                          aria-label={`Show photo ${idx + 1}: ${p.caption}`}
                        >
                          <Image
                            src={p.src}
                            alt=""
                            fill
                            unoptimized
                            sizes="68px"
                            className="object-cover"
                          />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {showLookbookMosaic && (
              <div className="hidden lg:flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1E2426]/12">
                  <span className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#98523E]">
                    On-Site Nikon Z 8 Photo Tour ({photos.length} Frames)
                  </span>
                  <span className="font-dm-sans text-[11px] text-[#585A56]">
                    Select any room
                  </span>
                </div>
                <div
                  className="ed-lookbook-mosaic"
                  role="group"
                  aria-label={`Architectural gallery for ${entry.title}`}
                >
                  {photos.map((p, idx) => {
                    const active = idx === activePhotoIdx
                    return (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        aria-pressed={active}
                        data-active={active ? 'true' : 'false'}
                        className="ed-lookbook-tile cursor-pointer"
                        aria-label={`Show photo ${idx + 1}: ${p.caption}`}
                      >
                        <Image
                          src={p.src}
                          alt=""
                          fill
                          unoptimized
                          sizes="150px"
                          className="object-cover"
                        />
                        <span
                          style={{
                            backgroundColor: active
                              ? 'rgba(164, 95, 75, 0.92)'
                              : 'rgba(15, 20, 22, 0.72)',
                            color: '#FAF7F2',
                          }}
                          className="absolute top-1.5 left-1.5 px-1.5 py-0.5 font-dm-sans text-[9px] font-bold tracking-[0.08em]"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {entry.video && (
              <div className="flex flex-col">
                <VideoPlayer
                  embedUrl={entry.video.embedUrl}
                  thumbnail={entry.video.thumbnail}
                  title={entry.video.title}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
                  <span className="font-dm-sans text-xs font-medium text-[#585A56]">
                    {entry.video.durationLabel}
                  </span>
                  <Link
                    href={`/videos#${entry.video.slug}`}
                    className="font-dm-sans text-xs font-semibold text-[#98523E] hover:underline"
                  >
                    Transcript →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Monumental 4-Stat Architectural Strip */}
      <div className="ed-showroom-stats">
        {statTiles.map((tile) => (
          <div key={tile.label} className="ed-showroom-stat-cell">
            <p className="ed-showroom-stat-label">{tile.label}</p>
            <p className="ed-showroom-stat-val">{tile.stat.value}</p>
            <p className="ed-showroom-stat-sub">{tile.stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 4. Concise Takeaway, Slide-Open Inclusions Vault & Actions */}
      <div className="px-6 sm:px-9 py-7 space-y-5 bg-[#FAF7F2]">
        <p className="font-dm-sans text-[15px] text-[#1E2426] leading-relaxed">
          {entry.oneLineTakeaway}
        </p>

        <details className="ed-spec-vault group">
          <summary>
            <span>Open Floor Plans, Inclusions &amp; Builder Notes</span>
            <span aria-hidden="true" className="text-[#A45F4B] text-base leading-none">
              +
            </span>
          </summary>
          <div className="p-5 sm:p-6 space-y-4 bg-[#FAF7F2]">
            <ul className="space-y-2">
              {entry.auditBadges.map((b) => (
                <li
                  key={b.label}
                  className="font-dm-sans text-xs sm:text-sm font-medium text-[#1E2426]"
                >
                  {b.label}
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#1E2426]/12 space-y-2.5">
              {entry.expandedDetails.map((d) => (
                <p
                  key={d.label}
                  className="font-dm-sans text-xs sm:text-sm text-[#585A56] leading-relaxed"
                >
                  <strong className="text-[#1E2426]">{d.label}:</strong> {d.text}
                </p>
              ))}
            </div>
          </div>
        </details>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3.5">
            {isSold ? (
              <a href="#new-build-alert-signup" className="ed-btn-pine">
                Ask Shirin for Next Release <span aria-hidden="true">→</span>
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() =>
                    dispatchHandPickedPrefill({
                      community: entry.title,
                      builder: entry.builderLabel,
                      corridor: entry.city,
                    })
                  }
                  className="ed-btn-pine cursor-pointer"
                >
                  Ask Shirin Before Visiting <span aria-hidden="true">↓</span>
                </button>
                <a
                  href={entry.idxHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn-outline-pine"
                >
                  {entry.idxLabel} <span aria-hidden="true">↗</span>
                </a>
              </>
            )}
            <Link href={entry.guideHref} className="ed-link-underlined">
              {entry.guideLabel} <span aria-hidden="true">→</span>
            </Link>
            {entry.secondaryGuideHref && entry.secondaryGuideLabel && (
              <Link href={entry.secondaryGuideHref} className="ed-link-underlined">
                {entry.secondaryGuideLabel} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>

        {entry.courtesyAttribution && !isSold && (
          <p className="font-dm-sans text-[11px] text-[#585A56] leading-snug border-t border-[#1E2426]/12 pt-3">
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

  const hasActiveFilter = selectedTier !== 'all' || selectedCity !== 'all'

  const resetFilters = () => {
    setSelectedTier('all')
    setSelectedCity('all')
  }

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
      {/* Sculpted Charcoal-Slate & Brass New-Build Command Bar */}
      <div className="ed-container">
        <div id="directory-filter-deck" className="ed-command-bar scroll-mt-24">
          <div className="ed-command-head">
            <span className="ed-command-kicker">
              01 · Filter 2026 Quick-Move-In Specs &amp; Builder Communities by Price Tier or Town
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="ed-command-reset cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          <div className="ed-cmd-tabs">
            {NEW_BUILD_FILTER_OPTIONS.map((opt) => {
              const active = selectedTier === opt.key
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedTier(opt.key)}
                  aria-pressed={active}
                  data-active={active ? 'true' : 'false'}
                  className="ed-cmd-tab cursor-pointer"
                >
                  <span className="ed-cmd-tab-label">{opt.label}</span>
                  <span className="ed-cmd-tab-sub">{opt.sub}</span>
                </button>
              )
            })}
          </div>

          <div className="ed-cmd-town-row">
            <div className="ed-cmd-pills" role="group" aria-label="Filter by North Idaho town">
              <button
                type="button"
                onClick={() => setSelectedCity('all')}
                aria-pressed={selectedCity === 'all'}
                data-active={selectedCity === 'all' ? 'true' : 'false'}
                className="ed-cmd-pill cursor-pointer"
              >
                All 5 Towns
              </button>
              {NEW_BUILD_CITIES.map((city) => {
                const active = selectedCity === city
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    aria-pressed={active}
                    data-active={active ? 'true' : 'false'}
                    className="ed-cmd-pill cursor-pointer"
                  >
                    {city}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Featured Spec Homes & Communities */}
      <section aria-labelledby="audited-new-builds-heading" className="ed-container space-y-10">
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">Active Specs &amp; Communities</p>
            <h2 id="audited-new-builds-heading">
              Verified New-Build <em>Showroom</em> ({activeEntries.length})
            </h2>
          </div>
          <p style={{ maxWidth: '44ch', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-muted)' }}>
            Audited for real finished-price inclusions — rear sod, fencing, A/C, Crew-Cab garage depth, and current lender rate buydowns.
          </p>
        </div>

        {activeEntries.length > 0 ? (
          <div className="space-y-12">
            {activeEntries.map((entry) => (
              <NewConstructionEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="border border-[#1E2426]/15 bg-[#FAF7F2] p-10 text-center space-y-4">
            <p className="font-cormorant text-2xl sm:text-3xl text-[#1E2426]">
              No featured showroom card matches that exact Town + Tier filter yet.
            </p>
            <p className="font-dm-sans text-sm text-[#585A56] max-w-lg mx-auto">
              Use the {selectedCity !== 'all' ? selectedCity : 'town'} live MLS feed below, or reset
              filters to browse all {entries.length} featured options.
            </p>
            <button type="button" onClick={resetFilters} className="ed-btn-pine cursor-pointer">
              Show All Featured Options
            </button>
          </div>
        )}
      </section>

      {/* Sold Benchmark Archive */}
      {soldBenchmarks.length > 0 && (
        <section
          aria-labelledby="sold-benchmarks-heading"
          className="ed-container space-y-8 pt-8 border-t border-[#1E2426]/12"
        >
          <div>
            <p className="ed-eyebrow">Closed Floor-Plan Reference</p>
            <h2
              id="sold-benchmarks-heading"
              className="font-cormorant text-3xl sm:text-4xl text-[#1E2426] mt-2"
            >
              Past Floor-Plan Benchmarks ({soldBenchmarks.length})
            </h2>
          </div>
          <div className="space-y-10">
            {soldBenchmarks.map((entry) => (
              <NewConstructionEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      )}

      {/* Full-Bleed Viewport-Locked Panoramic Scroll Window — Page Scrolls Over Waterfall Quartz Great Room */}
      <section className="ed-scroll-window" aria-labelledby="nc-window-title">
        <div className="ed-scroll-window-photo" aria-hidden="true">
          <Image
            src="/images/atlas-trossicks-fit-test/11530-woolridge-waterfall-quartz-kitchen-double-ovens.webp"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="ed-scroll-window-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-scroll-window-head">
            <p className="ed-eyebrow ed-eyebrow-light">Finished Price vs. Base Price</p>
            <h2 id="nc-window-title">
              Know what’s included <em>before you sign a builder contract.</em>
            </h2>
          </div>

          <div className="ed-monumental-grid">
            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                $375<span>K+</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">2026 Verified Entry Point</p>
              <p className="ed-monumental-copy">
                Spanning Post Falls twin homes and 55+ zero-step cottages up to $1.46M custom timber and RV-shop estates.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                {builderMatrix.length} <span>Builders</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Sod · Fence · Garage Audits</p>
              <p className="ed-monumental-copy">
                Side-by-side truth on who includes rear landscaping, fencing, A/C, and 22-ft+ Crew-Cab garage bays.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                $0 <span>Markup</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Visit #1 Buyer Protection</p>
              <p className="ed-monumental-copy">
                Registering with Shirin on your first model-home visit gives you independent contract &amp; inspection advocacy at zero added base-price cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3x3 High-Contrast Charcoal-Slate & Copper Builder Monolith Grid (Replaces 9-Row Spreadsheet Table) */}
      <section aria-labelledby="builder-matrix-heading" className="ed-container space-y-10">
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">Builder-by-Builder Dossier</p>
            <h2 id="builder-matrix-heading">
              {builderMatrix.length} North Idaho builders, <em>compared side by side.</em>
            </h2>
          </div>
          <p style={{ maxWidth: '42ch', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-muted)' }}>
            Published base prices never tell the whole story. Compare 2026 price bands, active subdivisions, and inclusion realities across every major local builder.
          </p>
        </div>

        <div className="ed-builder-grid">
          {builderMatrix.map((row, idx) => (
            <article key={row.id} className="ed-builder-card">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span
                    style={{ color: '#D6B384' }}
                    className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.22em] pt-1"
                  >
                    Builder {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    style={{ color: 'rgba(214, 179, 132, 0.3)' }}
                    className="font-cormorant text-5xl leading-[0.82]"
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3
                  style={{ color: '#FAF7F2' }}
                  className="font-cormorant text-[28px] leading-[1.08] tracking-[-0.025em]"
                >
                  {row.builder}
                </h3>

                <p
                  style={{ color: '#D6B384' }}
                  className="font-cormorant text-[22px] leading-snug mt-1.5"
                >
                  {row.verifiedPriceBand}
                </p>

                <p
                  style={{ color: 'rgba(250, 247, 242, 0.66)' }}
                  className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em] mt-3 pb-3 border-b border-white/12"
                >
                  {row.activeCitiesAndCommunities}
                </p>

                <p
                  style={{ color: 'rgba(250, 247, 242, 0.82)' }}
                  className="font-dm-sans text-[13.5px] leading-relaxed mt-3.5"
                >
                  {row.yardFenceAndGarageAudit}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href={row.guideHref}
                  style={{ color: '#D6B384' }}
                  className="inline-flex items-center gap-2 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.16em] hover:text-[#FAF7F2] transition-colors"
                >
                  {row.guideLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: 5 Photo-Backed Destination Town Cards */}
      <section aria-labelledby="town-new-build-heading" className="ed-container space-y-8">
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">Browse Live New Builds by Town</p>
            <h2 id="town-new-build-heading">
              Five North Idaho <em>new-build markets.</em>
            </h2>
          </div>
          <Link href="/areas/post-falls-idaho/new-construction" className="ed-link-underlined">
            Open Post Falls 10-Subdivision Hub <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="ed-town-grid">
          {visibleTownSheets.map((town) => {
            const photo = TOWN_PHOTOS[town.city] ?? TOWN_PHOTOS['Post Falls']
            return (
              <article key={town.id} id={town.id} className="ed-town-card scroll-mt-28">
                <div className="ed-town-photo">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1020px) 50vw, 33vw"
                  />
                  <div className="ed-town-photo-scrim" aria-hidden="true" />
                  <div className="ed-town-photo-overlay">
                    <div>
                      <span
                        aria-hidden="true"
                        style={{
                          display: 'block',
                          width: '36px',
                          height: '3px',
                          backgroundColor: '#A45F4B',
                          marginBottom: '8px',
                        }}
                      />
                      <h3
                        style={{ color: '#FAF7F2' }}
                        className="font-cormorant text-2xl sm:text-[28px] font-normal leading-none"
                      >
                        {town.city}, ID
                      </h3>
                    </div>
                    <span
                      style={{
                        backgroundColor: 'rgba(21, 26, 28, 0.82)',
                        color: '#D6B384',
                      }}
                      className="px-2.5 py-1 font-dm-sans text-[10px] font-semibold uppercase tracking-[0.14em] border border-white/15 backdrop-blur-sm"
                    >
                      {town.verificationStamp}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="font-dm-sans text-[13.5px] text-[#1E2426] leading-relaxed">
                      {town.active2025PlusSnapshot}
                    </p>
                    <p className="font-dm-sans text-xs text-[#585A56] leading-relaxed">
                      {town.primaryBuildersAndPockets}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1E2426]/12 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={town.idxHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn-pine"
                      style={{ padding: '11px 18px', fontSize: '11px' }}
                    >
                      {town.idxLabel} <span aria-hidden="true">↗</span>
                    </a>
                    <Link href={town.guideHref} className="ed-link-underlined">
                      {town.guideLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
