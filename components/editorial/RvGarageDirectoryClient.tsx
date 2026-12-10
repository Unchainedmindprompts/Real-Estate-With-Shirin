'use client'

import { useState } from 'react'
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

const RIG_CONFIG_SUBS: Record<RigFilterKey, string> = {
  all: 'All 4 Measured Bays + 6 Corridors',
  sprinter: '24’2" Sprinter · ~9’8"–10’2" Rooftop A/C',
  wakeboat: 'Tower Folded · 28’–32’+ Tongue-to-Prop',
  'fifth-wheel': '13’6"–14’ Clear Header · 40’–45’+ Bay',
}

const TOWN_PHOTOS: Record<string, { src: string; alt: string }> = {
  Hayden: {
    src: '/images/community-atlas/hayden-idaho.webp',
    alt: 'Hayden, Idaho residential pine corridor and custom shop-home neighborhood',
  },
  'Dalton Gardens': {
    src: '/images/north-idaho-prairie-acreage.webp',
    alt: 'Open one-acre parcels and detached shop acreage near Dalton Gardens, Idaho',
  },
  'Post Falls': {
    src: '/images/community-atlas/post-falls-idaho.webp',
    alt: 'Post Falls, Idaho Spokane River corridor and residential neighborhoods',
  },
  Rathdrum: {
    src: '/images/community-atlas/rathdrum-idaho.webp',
    alt: 'Rathdrum Prairie open views and mountain backdrop in Kootenai County',
  },
  "Coeur d'Alene": {
    src: '/images/community-atlas/coeur-dalene-idaho.webp',
    alt: "Lake Coeur d'Alene shoreline and surrounding North Idaho hills",
  },
  Sandpoint: {
    src: '/images/community-atlas/sandpoint-idaho.webp',
    alt: 'Lake Pend Oreille and Schweitzer mountain backdrop in Sandpoint, Idaho',
  },
}

const MATRIX_STATUS_ICON: Record<RigBadgeStatus, { symbol: string; pillStyle: React.CSSProperties }> = {
  pass: {
    symbol: '✓',
    pillStyle: {
      backgroundColor: 'rgba(197, 162, 115, 0.18)',
      borderColor: '#C5A273',
      color: '#8C523E',
    },
  },
  warn: {
    symbol: '⚠',
    pillStyle: {
      backgroundColor: '#FFF6E5',
      borderColor: '#D99B26',
      color: '#7A4B00',
    },
  },
  no: {
    symbol: '✕',
    pillStyle: {
      backgroundColor: '#F2EFE9',
      borderColor: '#D5CEC2',
      color: '#5C5650',
    },
  },
}

function getLiveRigVerdict(
  home: RvMeasuredHome,
  rigFilter: RigFilterKey,
): { tag: string; verdict: string } {
  if (rigFilter === 'sprinter') {
    const match =
      home.rigBadges.find((b) => /sprinter/i.test(b.label)) ?? home.rigBadges[0]
    return {
      tag: 'Live Sprinter Fit Check',
      verdict: match.label,
    }
  }
  if (rigFilter === 'wakeboat') {
    const match =
      home.rigBadges.find((b) => /boat|wake|tandem|depth|bay/i.test(b.label)) ??
      home.rigBadges[1] ??
      home.rigBadges[0]
    return {
      tag: 'Live Wakeboat & Trailer Check',
      verdict: `${home.clearDepthStat.value} Clear Depth · ${home.doorHeightStat.value} Door — ${match.label}`,
    }
  }
  if (rigFilter === 'fifth-wheel') {
    const match =
      home.rigBadges.find((b) => /class a|5th|44|40|coach|door/i.test(b.label)) ??
      home.rigBadges[0]
    return {
      tag: 'Live 5th-Wheel / Class A Check',
      verdict: `${home.clearDepthStat.value} Clear Depth × ${home.doorHeightStat.value} Door — ${match.label}`,
    }
  }
  return {
    tag: 'On-Site Tape-Measure Verdict',
    verdict: home.rigBadges[0]?.label ?? home.oneLineTakeaway,
  }
}

function FitMatrixPanel({ matrix }: { matrix: RvFitMatrix }) {
  return (
    <div className="flex flex-col h-full border border-[#1E2426]/15 bg-[#FAF7F2] overflow-hidden">
      <div
        style={{ borderTop: '3px solid #A45F4B' }}
        className="px-5 py-3.5 bg-[#151A1C]"
      >
        <p
          style={{ color: '#D6B384' }}
          className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.18em]"
        >
          {matrix.stamp}
        </p>
        <h4
          style={{ color: '#FAF7F2' }}
          className="font-cormorant text-xl sm:text-[23px] font-normal leading-snug mt-0.5"
        >
          {matrix.heading}
        </h4>
      </div>

      <dl className="divide-y divide-[#1E2426]/10 flex-1 bg-[#FAF7F2]">
        {matrix.rows.map((row) => {
          const indicator = MATRIX_STATUS_ICON[row.status]
          return (
            <div key={row.label} className="px-4 py-3 flex items-start gap-3">
              <span
                aria-hidden="true"
                style={indicator.pillStyle}
                className="mt-0.5 inline-flex items-center justify-center w-5 h-5 shrink-0 border font-dm-sans text-[11px] font-bold"
              >
                {indicator.symbol}
              </span>
              <div className="min-w-0 flex-1">
                <dt className="font-dm-sans text-xs font-semibold text-[#1E2426] leading-snug">
                  {row.label}
                </dt>
                <dd className="font-dm-sans text-xs text-[#585A56] leading-relaxed mt-0.5">
                  {row.value}
                </dd>
              </div>
            </div>
          )
        })}
      </dl>

      <div className="px-4 py-3 bg-[#ECE5D8] border-t border-[#1E2426]/12">
        <p className="font-dm-sans text-xs font-medium text-[#1E2426] leading-relaxed">
          {matrix.verdict}
        </p>
      </div>
    </div>
  )
}

function MeasuredHomeCard({
  home,
  rigFilter,
}: {
  home: RvMeasuredHome
  rigFilter: RigFilterKey
}) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const currentPhoto = home.photos[activePhotoIdx] ?? home.photos[0]
  const liveVerdict = getLiveRigVerdict(home, rigFilter)

  const statTiles = [
    { label: 'Clear Depth', stat: home.clearDepthStat },
    { label: 'Clear Width', stat: home.clearWidthStat },
    { label: 'Door Height', stat: home.doorHeightStat },
    { label: 'Power & Climate', stat: home.powerClimateStat },
  ] as const

  return (
    <article id={home.id} className="ed-showroom-card scroll-mt-28">
      {/* 1. High-Contrast Architectural Slate & Copper Crown */}
      <div className="ed-showroom-crown">
        <div className="ed-showroom-kicker-row">
          <p className="ed-showroom-kicker">
            {home.city}, Idaho · {home.homeSummary}
          </p>
          <span className="ed-showroom-stamp">{home.verificationStamp}</span>
        </div>

        <div className="ed-showroom-title-row">
          <div style={{ maxWidth: '720px' }}>
            <h3 className="ed-showroom-title">{home.title}</h3>
            <p className="ed-showroom-subtitle">{home.subtitle}</p>
          </div>
          <div className="ed-showroom-price-col">
            <p className="ed-showroom-price">{home.priceLabel}</p>
            <p className="ed-showroom-mls">{home.mlsNumber} · Active</p>
          </div>
        </div>
      </div>

      {/* 2. Live Interactive Rig Clearance Verdict Ribbon */}
      <div className="ed-clearance-ribbon" aria-live="polite">
        <span className="ed-clearance-tag">{liveVerdict.tag}</span>
        <span className="ed-clearance-verdict">{liveVerdict.verdict}</span>
      </div>

      {/* 3. Widescreen Photo Filmstrip + 1080p 60fps Fit-Test Tour Stage */}
      <div className="ed-showroom-stage">
        <div
          className={`grid grid-cols-1 ${
            home.video || home.fitMatrix ? 'lg:grid-cols-2' : ''
          } gap-7`}
        >
          {currentPhoto && (
            <div className="flex flex-col">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#151A1C] border border-[#1E2426]/15">
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <span
                  style={{ backgroundColor: 'rgba(21, 26, 28, 0.84)', color: '#FAF7F2' }}
                  className="absolute bottom-3 right-3 px-2.5 py-1 font-dm-sans text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur-sm border border-white/15"
                >
                  {String(activePhotoIdx + 1).padStart(2, '0')} /{' '}
                  {String(home.photos.length).padStart(2, '0')}
                </span>
              </div>

              <p className="font-dm-sans text-xs text-[#585A56] mt-2.5 leading-snug">
                {currentPhoto.caption}
              </p>

              {home.photos.length > 1 && (
                <div
                  className="ed-filmstrip"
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
                        data-active={active ? 'true' : 'false'}
                        className="ed-filmstrip-thumb cursor-pointer"
                        aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                      >
                        <Image
                          src={photo.src}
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

          {home.video ? (
            <div className="flex flex-col">
              <VideoPlayer
                embedUrl={home.video.embedUrl}
                thumbnail={home.video.thumbnail}
                title={home.video.title}
              />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-dm-sans text-[#585A56]">
                <span className="font-medium">{home.video.durationLabel}</span>
                <div className="flex flex-wrap items-center gap-4 font-semibold text-[#98523E]">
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

      {/* 4. Monumental 4-Stat Architectural Strip */}
      <div className="ed-showroom-stats">
        {statTiles.map((tile) => (
          <div key={tile.label} className="ed-showroom-stat-cell">
            <p className="ed-showroom-stat-label">{tile.label}</p>
            <p className="ed-showroom-stat-val">{tile.stat.value}</p>
            <p className="ed-showroom-stat-sub">{tile.stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 5. Concise Takeaway, Slide-Open Engineering Vault & Actions */}
      <div className="px-6 sm:px-9 py-7 space-y-5 bg-[#FAF7F2]">
        <p className="font-dm-sans text-[15px] text-[#1E2426] leading-relaxed">
          {home.oneLineTakeaway}
        </p>

        <details className="ed-spec-vault group">
          <summary>
            <span>Open Tape-Measure &amp; Vehicle Fit Vault</span>
            <span aria-hidden="true" className="text-[#A45F4B] text-base leading-none">
              +
            </span>
          </summary>
          <div className="p-5 sm:p-6 space-y-4 bg-[#FAF7F2]">
            <ul className="space-y-2">
              {home.rigBadges.map((badge) => (
                <li
                  key={badge.label}
                  className="font-dm-sans text-xs sm:text-sm font-medium text-[#1E2426]"
                >
                  {badge.label}
                </li>
              ))}
            </ul>

            {home.video && home.fitMatrix && (
              <div className="pt-2">
                <FitMatrixPanel matrix={home.fitMatrix} />
              </div>
            )}

            <div className="pt-3 border-t border-[#1E2426]/12 space-y-2.5">
              {home.expandedDetails.map((item) => (
                <p
                  key={item.label}
                  className="font-dm-sans text-xs sm:text-sm text-[#585A56] leading-relaxed"
                >
                  <strong className="text-[#1E2426]">{item.label}:</strong> {item.text}
                </p>
              ))}
            </div>
          </div>
        </details>

        <div className="pt-1 flex flex-wrap items-center gap-3.5">
          <a
            href={home.idxHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-btn-pine"
          >
            View Live MLS Listing <span aria-hidden="true">↗</span>
          </a>
          <Link href={home.guideHref} className="ed-btn-outline-pine">
            {home.guideLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="font-dm-sans text-[11px] text-[#585A56] leading-snug border-t border-[#1E2426]/12 pt-3">
          {home.courtesyAttribution}
        </p>
      </div>
    </article>
  )
}

function TownCheatSheetCard({ town }: { town: RvTownCheatSheet }) {
  const photo = TOWN_PHOTOS[town.city] ?? TOWN_PHOTOS.Hayden

  return (
    <article id={town.id} className="ed-town-card scroll-mt-28">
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
            {town.typicalSetup}
          </p>
          <p className="font-dm-sans text-xs text-[#585A56] leading-relaxed">
            {town.whereToLook}
          </p>
        </div>

        <div className="pt-4 border-t border-[#1E2426]/12 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={town.idxHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn-pine"
              style={{ padding: '11px 18px', fontSize: '11px' }}
            >
              {town.idxLabel} <span aria-hidden="true">↗</span>
            </a>
            {town.secondaryIdxHref && town.secondaryIdxLabel && (
              <a
                href={town.secondaryIdxHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#98523E] hover:underline"
              >
                {town.secondaryIdxLabel} ↗
              </a>
            )}
          </div>

          <div>
            <Link href={town.guideHref} className="ed-link-underlined">
              {town.guideLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function RvGarageDirectoryClient({
  measuredHomes,
  townCheatSheets,
}: RvGarageDirectoryClientProps) {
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
      {/* Sculpted Charcoal-Slate & Brass Rig Configurator Command Bar */}
      <div className="ed-container">
        <div
          aria-label="Filter RV garage homes and North Idaho towns by rig size"
          className="ed-command-bar"
        >
          <div className="ed-command-head">
            <span className="ed-command-kicker">
              01 · Select Your Rig to Stamp Live Clearances Across Every Bay
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="ed-command-reset cursor-pointer"
              >
                Reset Rig &amp; Town Filters
              </button>
            )}
          </div>

          <div className="ed-cmd-tabs">
            {RIG_FILTER_OPTIONS.map((option) => {
              const active = rigFilter === option.key
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={active}
                  data-active={active ? 'true' : 'false'}
                  onClick={() => setRigFilter(option.key)}
                  className="ed-cmd-tab cursor-pointer"
                >
                  <span className="ed-cmd-tab-label">{option.label}</span>
                  <span className="ed-cmd-tab-sub">{RIG_CONFIG_SUBS[option.key]}</span>
                </button>
              )
            })}
          </div>

          <div className="ed-cmd-town-row">
            <div className="ed-cmd-pills" role="group" aria-label="Filter by North Idaho town">
              <button
                type="button"
                aria-pressed={cityFilter === 'all'}
                data-active={cityFilter === 'all' ? 'true' : 'false'}
                onClick={() => setCityFilter('all')}
                className="ed-cmd-pill cursor-pointer"
              >
                All North Idaho
              </button>
              {DIRECTORY_CITIES.map((city) => {
                const active = cityFilter === city
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={active}
                    data-active={active ? 'true' : 'false'}
                    onClick={() => setCityFilter(city)}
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

      {/* Section A — Active Tape-Measured Showroom Homes */}
      <section aria-labelledby="measured-homes-heading" className="ed-container space-y-10">
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">Tape-Measured &amp; Fit-Tested On Site</p>
            <h2 id="measured-homes-heading">
              Active RV-Shop <em>Showroom</em> ({filteredHomes.length})
            </h2>
          </div>
          <p style={{ maxWidth: '44ch', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-muted)' }}>
            Every bay below has been physically tape-measured drywall-to-door on site — never pulled from unverified MLS remarks.
          </p>
        </div>

        {filteredHomes.length === 0 ? (
          <div className="p-10 border border-[#1E2426]/15 bg-[#FAF7F2] text-center space-y-4">
            <p className="font-cormorant text-2xl sm:text-3xl text-[#1E2426]">
              Today’s 4 measured homes sit in Hayden, Rathdrum, and Northern Kootenai County.
            </p>
            <p className="font-dm-sans text-sm text-[#585A56] max-w-lg mx-auto">
              Browse the matching town MLS feeds below, reset your town filter, or{' '}
              <a
                href="#rv-alert-signup"
                className="font-semibold text-[#98523E] underline underline-offset-4"
              >
                send Shirin your exact rig dimensions ↓
              </a>
            </p>
            <button type="button" onClick={resetFilters} className="ed-btn-pine cursor-pointer">
              Show All 4 Measured Homes
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredHomes.map((home) => (
              <MeasuredHomeCard key={home.id} home={home} rigFilter={rigFilter} />
            ))}
          </div>
        )}
      </section>

      {/* Full-Bleed Viewport-Locked Panoramic Scroll Window — Page Scrolls Smoothly Over 44'2" Super-Bay */}
      <section className="ed-scroll-window" aria-labelledby="rv-window-title">
        <div className="ed-scroll-window-photo" aria-hidden="true">
          <Image
            src="/images/atlas-trossicks-fit-test/11530-woolridge-34ft11in-combined-2car-and-rv-garage-bays.webp"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="ed-scroll-window-scrim" aria-hidden="true" />
        <div className="ed-container">
          <div className="ed-scroll-window-head">
            <p className="ed-eyebrow ed-eyebrow-light">Beyond Broken Portal Checkboxes</p>
            <h2 id="rv-window-title">
              Real tape-measure proof <em>in 1080p 60fps.</em>
            </h2>
          </div>

          <div className="ed-monumental-grid">
            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                44<span>’ 2&quot;</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Longest Active Pull-Through Bay</p>
              <p className="ed-monumental-copy">
                Measured door-to-door on site in Rathdrum with a 34’ 11&quot; open-span dual-bay width and zero dividing wall.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                13<span>’ 11&quot;</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Verified Clear Door Headers</p>
              <p className="ed-monumental-copy">
                Side-mount jackshaft openers and high-lift tracks verified on site so rooftop A/C units and wake towers clear cleanly.
              </p>
            </div>

            <div className="ed-monumental-stat">
              <p className="ed-monumental-value">
                60<span>fps</span>
              </p>
              <span className="ed-monumental-bar" aria-hidden="true" />
              <p className="ed-monumental-label">Cinema Fit-Test Marketing</p>
              <p className="ed-monumental-copy">
                Studio-graded Nikon Z8 imagery and real Sprinter fit tests — the caliber of visual marketing Shirin brings to premier North Idaho shop listings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section B — 6 Photo-Backed Destination Town Cards */}
      <section aria-labelledby="town-cheat-sheets-heading" className="ed-container space-y-8">
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">Where to Hunt by Corridor</p>
            <h2 id="town-cheat-sheets-heading">
              Six North Idaho <em>shop corridors.</em>
            </h2>
          </div>
          <Link
            href="/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho"
            className="ed-link-underlined"
          >
            Field Survey: Driveway Pinch Points &amp; Turning Math <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="ed-town-grid">
          {filteredTowns.map((town) => (
            <TownCheatSheetCard key={town.id} town={town} />
          ))}
        </div>
      </section>
    </div>
  )
}
