'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VideoPlayer from '@/components/VideoPlayer'
import { dispatchHandPickedPrefill } from '@/components/WebMcpBridge'
import {
  DIRECTORY_CITIES,
  RIG_FILTER_OPTIONS,
  RV_DIRECTORY_ANSWER_CHUNK,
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

const RIG_CALCULATOR_PRESETS = [
  {
    id: 'sprinter-170-ext',
    label: '24’ 2" Sprinter 170 EXT',
    sub: 'Rooftop A/C ~10’ 2" H · Needs 12’ 0" Door',
    lengthIn: 290,
    heightIn: 122,
    minDoorIn: 144,
    isBoatOrTrailer: false,
  },
  {
    id: 'wakeboat-tandem',
    label: '23’ Wakeboat on Tandem Trailer',
    sub: '27’ 0" Tongue-to-Swim-Deck · Tower ~9’ 10"–11’ 4"',
    lengthIn: 324,
    heightIn: 136,
    minDoorIn: 144,
    isBoatOrTrailer: true,
  },
  {
    id: 'fifth-wheel-coach',
    label: '38’ Fifth-Wheel / Class A Coach',
    sub: '~13’ 2" Roof A/C Height · Needs 13’ 10"+ Door',
    lengthIn: 456,
    heightIn: 158,
    minDoorIn: 166,
    isBoatOrTrailer: false,
  },
  {
    id: 'truck-toy-trailer',
    label: '19’ 4" Crew-Cab + 18’ Toy Trailer',
    sub: '23’ 0" Unhooked Trailer (~8’ 10" H · 10’+ Door)',
    lengthIn: 276,
    heightIn: 106,
    minDoorIn: 120,
    isBoatOrTrailer: true,
  },
] as const

const BAY_SLAB_PRESETS = [
  {
    id: 'mls-20x30',
    label: 'MLS “20×30” Detached Shop',
    sub: '26’ 5" Clear Depth × 12’ 0" Door',
    clearDepthIn: 317,
    clearDoorIn: 144,
    benchmark: '11033 N. Armonia Way · Hayden (−3’ 7" wall/track loss)',
  },
  {
    id: 'mls-22x36',
    label: 'MLS “22×36” Heated RV Shop',
    sub: '35’ 0" Clear Depth × 12’ 0" Door',
    clearDepthIn: 420,
    clearDoorIn: 144,
    benchmark: '11059 N. Armonia Way · Hayden (−1’ 0" wall/track loss)',
  },
  {
    id: 'super-bay-44',
    label: '44’ 2" Pull-Through RV Super-Bay',
    sub: '44’ 2" Clear Depth × 13’ 11" Door',
    clearDepthIn: 530,
    clearDoorIn: 167,
    benchmark: '11530 N. Woolridge Way · Rathdrum (measured door-to-door)',
  },
  {
    id: 'acreage-40x50',
    label: '40×50 Acreage Shop / Barndo',
    sub: '~47’ 0" Clear Depth × 14’ 0" Door',
    clearDepthIn: 564,
    clearDoorIn: 168,
    benchmark: '25817 N. Dickens Rd class (~3’ 0" framing/girt loss)',
  },
] as const

const RIG_BUFFER_TOGGLES = [
  {
    id: 'hitch-rack',
    label: 'Rear Hitch Bike Rack / Cargo Carrier (+3’ 0")',
    deltaIn: 36,
    note: 'Adds 36" behind the rear bumper so you never have to unpin bikes before closing the door.',
    boatOnly: false,
  },
  {
    id: 'workbench-buffer',
    label: 'Rear Workbench & Walk-Around Buffer (+4’ 0")',
    deltaIn: 48,
    note: 'Reserves 48" for a rear tool bench and comfortable walk-around room with the door shut.',
    boatOnly: false,
  },
  {
    id: 'swing-tongue',
    label: 'Folding / Swing Boat Trailer Tongue (−2’ 6")',
    deltaIn: -30,
    note: 'Saves ~30" of parked length when a wakeboat or enclosed toy trailer has a folding coupler.',
    boatOnly: true,
  },
] as const

function formatFeetInches(totalInches: number): string {
  const abs = Math.round(Math.abs(totalInches))
  const feet = Math.floor(abs / 12)
  const inches = abs % 12
  return `${feet}’ ${inches}"`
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
  hidden = false,
}: {
  home: RvMeasuredHome
  rigFilter: RigFilterKey
  hidden?: boolean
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
    <article
      id={home.id}
      hidden={hidden}
      style={hidden ? { display: 'none' } : undefined}
      className="ed-showroom-card scroll-mt-28"
    >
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

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3.5">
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

          <button
            type="button"
            onClick={() => {
              dispatchHandPickedPrefill({
                intent: 'mls-match',
                corridor: home.city === 'Kootenai County' ? 'Rathdrum & Prairie' : home.city,
                note: `Looking for active North Idaho homes with an RV/shop bay similar to ${home.title} (${home.clearDepthStat.value} clear depth · ${home.doorHeightStat.value} door).`,
              })
              document
                .getElementById('hand-picked-list')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
            className="font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#98523E] hover:underline cursor-pointer"
          >
            Ask Me to Measure Similar Bays <span aria-hidden="true">↓</span>
          </button>
        </div>

        <p className="font-dm-sans text-[11px] text-[#585A56] leading-snug border-t border-[#1E2426]/12 pt-3">
          {home.courtesyAttribution}
        </p>
      </div>
    </article>
  )
}

function TownCheatSheetCard({
  town,
  hidden = false,
}: {
  town: RvTownCheatSheet
  hidden?: boolean
}) {
  const photo = TOWN_PHOTOS[town.city] ?? TOWN_PHOTOS.Hayden

  return (
    <article
      id={town.id}
      hidden={hidden}
      style={hidden ? { display: 'none' } : undefined}
      className="ed-town-card scroll-mt-28"
    >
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
          <p className="font-dm-sans text-xs text-[#585A56] leading-relaxed border-l-2 border-[#A45F4B]/65 pl-3">
            <strong className="text-[#1E2426]">Watch Out For:</strong> {town.watchOutFor}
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

  // Interactive Rig vs. Clear-Depth Calculator state
  const [calcRigIdx, setCalcRigIdx] = useState(0)
  const [calcBayIdx, setCalcBayIdx] = useState(0)
  const [checkedBuffers, setCheckedBuffers] = useState<Record<string, boolean>>({
    'hitch-rack': true,
    'workbench-buffer': false,
    'swing-tongue': false,
  })

  const hasActiveFilter = rigFilter !== 'all' || cityFilter !== 'all'

  const resetFilters = () => {
    setRigFilter('all')
    setCityFilter('all')
  }

  const matchesHome = (home: RvMeasuredHome): boolean => {
    if (rigFilter !== 'all' && !home.fitsRigs.includes(rigFilter)) return false
    if (cityFilter !== 'all' && home.city !== cityFilter) return false
    return true
  }

  const matchesTown = (town: RvTownCheatSheet): boolean => {
    if (rigFilter !== 'all' && !town.fitsRigs.includes(rigFilter)) return false
    if (cityFilter === 'Kootenai County') return town.city !== 'Sandpoint'
    if (cityFilter !== 'all' && town.city !== cityFilter) return false
    return true
  }

  const matchingHomeCount = measuredHomes.filter(matchesHome).length

  // Automatically reveal any filtered-out card when a user clicks a Hero Reel #anchor jump
  useEffect(() => {
    const knownFilterableIds = new Set<string>([
      ...measuredHomes.map((h) => h.id),
      ...townCheatSheets.map((t) => t.id),
    ])

    const revealAndScrollIfFiltered = (rawHash: string, event?: MouseEvent) => {
      if (!rawHash || !rawHash.startsWith('#') || rawHash.length < 2) return
      const targetId = decodeURIComponent(rawHash.slice(1))
      if (!knownFilterableIds.has(targetId)) return

      const targetEl = document.getElementById(targetId)
      if (!targetEl || !targetEl.hidden) return

      event?.preventDefault()
      setRigFilter('all')
      setCityFilter('all')
      if (window.location.hash !== rawHash) {
        window.history.pushState(null, '', rawHash)
      }
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      })
    }

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (href) revealAndScrollIfFiltered(href, event)
    }

    const handleHashChange = () => {
      revealAndScrollIfFiltered(window.location.hash)
    }

    document.addEventListener('click', handleDocumentClick)
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      document.removeEventListener('click', handleDocumentClick)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [measuredHomes, townCheatSheets])

  return (
    <div className="space-y-20">
      {/* Top-of-Directory First-Person Answer Chunk + 6-Corridor Semantic HTML Quick-Compare Table */}
      <section
        id="north-idaho-rv-shop-quick-compare"
        aria-labelledby="rv-quick-compare-heading"
        className="ed-container space-y-7"
      >
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">2026 North Idaho RV &amp; Shop Snapshot · 6 Corridors Compared</p>
            <h2 id="rv-quick-compare-heading">
              Where 12–14 ft RV bays &amp; detached shops actually fit <em>across North Idaho.</em>
            </h2>
          </div>
          <Link
            href="/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey"
            className="ed-link-underlined"
          >
            Read My 2026–2027 Cost to Build a Shop vs. Buy Turnkey Guide <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          style={{
            background: 'var(--alabaster-warm)',
            border: '1px solid var(--hairline)',
            borderLeft: '3px solid var(--copper)',
            padding: '22px 26px',
          }}
        >
          <p
            style={{ color: 'var(--pine)', fontSize: '16px', lineHeight: 1.75 }}
            className="font-dm-sans"
          >
            {RV_DIRECTORY_ANSWER_CHUNK}
          </p>
        </div>

        <div className="ed-nc-table-wrap">
          <table className="ed-nc-table">
            <caption className="sr-only">
              2026 North Idaho RV garage and detached shop comparison across Hayden, Dalton Gardens,
              Post Falls, Rathdrum, Coeur d’Alene, and Sandpoint by typical bay setup, top local
              pockets, and zoning, septic, or HOA watch-outs
            </caption>
            <thead>
              <tr>
                <th scope="col">North Idaho Corridor</th>
                <th scope="col">Typical Bay &amp; Lot Setup</th>
                <th scope="col">Best Local Pockets</th>
                <th scope="col">Zoning, Septic &amp; HOA Watch-Out</th>
                <th scope="col">Direct Guide</th>
              </tr>
            </thead>
            <tbody>
              {townCheatSheets.map((town) => (
                <tr key={`quick-${town.id}`}>
                  <th
                    scope="row"
                    style={{
                      textAlign: 'left',
                      padding: '15px 18px',
                      borderTop: '1px solid var(--hairline)',
                      verticalAlign: 'top',
                    }}
                  >
                    <strong style={{ color: 'var(--pine)', display: 'block', fontSize: '15px' }}>
                      {town.city}
                    </strong>
                    <span
                      style={{
                        display: 'block',
                        marginTop: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        color: 'var(--bronze)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {town.verificationStamp}
                    </span>
                  </th>
                  <td>
                    <strong>{town.typicalSetup}</strong>
                  </td>
                  <td>{town.whereToLook}</td>
                  <td>{town.watchOutFor}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <Link href={town.guideHref} className="ed-link-underlined">
                      {town.guideLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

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

      {/* Section A — Active Tape-Measured Showroom Homes (100% SSR-Persistent DOM) */}
      <section aria-labelledby="measured-homes-heading" className="ed-container space-y-10">
        <div className="ed-section-header" style={{ marginBottom: 0 }}>
          <div>
            <p className="ed-eyebrow">Tape-Measured &amp; Fit-Tested On Site</p>
            <h2 id="measured-homes-heading">
              Active RV-Shop <em>Showroom</em> ({matchingHomeCount})
            </h2>
          </div>
          <p style={{ maxWidth: '44ch', fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-muted)' }}>
            Every bay below has been physically tape-measured drywall-to-door on site — never pulled from unverified MLS remarks.
          </p>
        </div>

        <div
          hidden={matchingHomeCount === 0}
          style={matchingHomeCount === 0 ? { display: 'none' } : undefined}
          className="space-y-12"
        >
          {measuredHomes.map((home) => (
            <MeasuredHomeCard
              key={home.id}
              home={home}
              rigFilter={rigFilter}
              hidden={!matchesHome(home)}
            />
          ))}
        </div>

        <div
          hidden={matchingHomeCount > 0}
          style={matchingHomeCount > 0 ? { display: 'none' } : undefined}
          className="p-10 border border-[#1E2426]/15 bg-[#FAF7F2] text-center space-y-4"
        >
          <p className="font-cormorant text-2xl sm:text-3xl text-[#1E2426]">
            Today’s 4 measured homes sit in Hayden, Rathdrum, and Northern Kootenai County.
          </p>
          <p className="font-dm-sans text-sm text-[#585A56] max-w-lg mx-auto">
            Browse the matching town MLS feeds below, reset your town filter, or{' '}
            <a
              href="#rv-alert-signup"
              className="font-semibold text-[#98523E] underline underline-offset-4"
            >
              send me your exact rig dimensions ↓
            </a>
          </p>
          <button type="button" onClick={resetFilters} className="ed-btn-pine cursor-pointer">
            Show All 4 Measured Homes
          </button>
        </div>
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

      {/* Interactive "Will My Rig Actually Fit?" Slab-vs.-Clear-Depth Diagnostic Checker */}
      <section
        id="rig-clearance-calculator"
        aria-labelledby="rig-calculator-heading"
        className="ed-container"
      >
        <div className="border border-[#1E2426]/18 bg-[#14191B] text-[#FAF7F2] p-6 sm:p-10 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_1fr] gap-8 lg:gap-12 items-start">
            <div className="space-y-6">
              <div>
                <p
                  style={{ color: '#D6B384' }}
                  className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.22em]"
                >
                  Interactive Tape-Measure Check · Nominal MLS Slab vs. Interior Clear Space
                </p>
                <h2
                  id="rig-calculator-heading"
                  style={{ color: '#FAF7F2' }}
                  className="font-cormorant text-3xl sm:text-4xl leading-[1.08] mt-2"
                >
                  Will my rig actually fit{' '}
                  <em style={{ color: '#D6B384', fontStyle: 'italic' }}>with the door shut?</em>
                </h2>
                <p
                  style={{ color: 'rgba(250, 247, 242, 0.78)' }}
                  className="font-dm-sans text-sm leading-relaxed mt-2.5"
                >
                  MLS listings quote exterior concrete footprints — losing 1 to 3.5+ feet inside to
                  stem walls, 2×6 framing, and overhead door tracks. Pick your rig, choose a North
                  Idaho bay tier, and toggle real-world gear buffers:
                </p>
              </div>

              <div className="space-y-2">
                <p
                  style={{ color: '#D6B384' }}
                  className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.16em]"
                >
                  01 · Select Your Rig
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Select your rig">
                  {RIG_CALCULATOR_PRESETS.map((rig, idx) => {
                    const active = calcRigIdx === idx
                    return (
                      <button
                        key={rig.id}
                        type="button"
                        onClick={() => setCalcRigIdx(idx)}
                        aria-pressed={active}
                        style={{
                          backgroundColor: active ? '#C5A273' : 'rgba(255, 255, 255, 0.06)',
                          color: active ? '#13181A' : '#FAF7F2',
                          borderColor: active ? '#C5A273' : 'rgba(255, 255, 255, 0.16)',
                        }}
                        className="px-3.5 py-2.5 border font-dm-sans text-xs font-semibold tracking-[0.03em] transition-colors cursor-pointer text-left"
                      >
                        <span className="block">{rig.label}</span>
                        <span
                          style={{
                            color: active
                              ? 'rgba(19, 24, 26, 0.78)'
                              : 'rgba(250, 247, 242, 0.62)',
                          }}
                          className="block text-[10.5px] font-normal mt-0.5"
                        >
                          {rig.sub}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p
                  style={{ color: '#D6B384' }}
                  className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.16em]"
                >
                  02 · Compare Nominal MLS Slab vs. Tape-Measured Bay
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Select bay size">
                  {BAY_SLAB_PRESETS.map((bay, idx) => {
                    const active = calcBayIdx === idx
                    return (
                      <button
                        key={bay.id}
                        type="button"
                        onClick={() => setCalcBayIdx(idx)}
                        aria-pressed={active}
                        style={{
                          backgroundColor: active ? '#C5A273' : 'rgba(255, 255, 255, 0.06)',
                          color: active ? '#13181A' : '#FAF7F2',
                          borderColor: active ? '#C5A273' : 'rgba(255, 255, 255, 0.16)',
                        }}
                        className="px-3.5 py-2.5 border font-dm-sans text-xs font-semibold tracking-[0.03em] transition-colors cursor-pointer text-left"
                      >
                        <span className="block">{bay.label}</span>
                        <span
                          style={{
                            color: active
                              ? 'rgba(19, 24, 26, 0.8)'
                              : 'rgba(250, 247, 242, 0.65)',
                          }}
                          className="block text-[10.5px] font-normal mt-0.5"
                        >
                          {bay.sub}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p
                  style={{ color: '#D6B384' }}
                  className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.16em]"
                >
                  03 · Practical Hitch, Workbench &amp; Trailer-Tongue Adjustments
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {RIG_BUFFER_TOGGLES.map((toggle) => {
                    const selectedRig = RIG_CALCULATOR_PRESETS[calcRigIdx]
                    const disabled = toggle.boatOnly && !selectedRig.isBoatOrTrailer
                    const checked = !disabled && Boolean(checkedBuffers[toggle.id])
                    const sign = toggle.deltaIn >= 0 ? '+' : '−'
                    return (
                      <button
                        key={toggle.id}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          setCheckedBuffers((prev) => ({
                            ...prev,
                            [toggle.id]: !prev[toggle.id],
                          }))
                        }
                        aria-pressed={checked}
                        style={{
                          backgroundColor: checked
                            ? 'rgba(197, 162, 115, 0.14)'
                            : 'rgba(255, 255, 255, 0.03)',
                          borderColor: checked
                            ? 'rgba(214, 179, 132, 0.65)'
                            : 'rgba(255, 255, 255, 0.12)',
                          opacity: disabled ? 0.45 : 1,
                        }}
                        className={`p-3 border text-left transition-colors ${
                          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
                        } flex flex-col gap-1`}
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="font-dm-sans text-xs font-semibold text-[#FAF7F2]">
                            {checked ? '✓ ' : '+ '}
                            {toggle.label}
                          </span>
                          <span
                            style={{ color: toggle.deltaIn < 0 ? '#9CD3A8' : '#D6B384' }}
                            className="font-dm-sans text-xs font-bold shrink-0"
                          >
                            {disabled
                              ? 'Boat / Trailer Only'
                              : `${sign}${formatFeetInches(toggle.deltaIn)}`}
                          </span>
                        </div>
                        <span
                          style={{ color: 'rgba(250, 247, 242, 0.64)' }}
                          className="font-dm-sans text-[11px] leading-snug"
                        >
                          {toggle.note}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {(() => {
              const selectedRig = RIG_CALCULATOR_PRESETS[calcRigIdx]
              const selectedBay = BAY_SLAB_PRESETS[calcBayIdx]
              const bufferIn = RIG_BUFFER_TOGGLES.reduce((sum, item) => {
                if (item.boatOnly && !selectedRig.isBoatOrTrailer) return sum
                return sum + (checkedBuffers[item.id] ? item.deltaIn : 0)
              }, 0)
              const requiredLengthIn = selectedRig.lengthIn + bufferIn
              const depthSpareIn = selectedBay.clearDepthIn - requiredLengthIn
              const overheadMarginIn = selectedBay.clearDoorIn - selectedRig.heightIn
              const doorPasses =
                selectedBay.clearDoorIn >= selectedRig.minDoorIn && overheadMarginIn >= 6

              let verdictTitle = 'PASS — Fits Cleanly With Door Shut'
              let verdictColor = '#9CD3A8'
              let verdictDetail = `+${formatFeetInches(depthSpareIn)} clear interior length spare and +${formatFeetInches(overheadMarginIn)} overhead margin under a high-lift door.`

              if (!doorPasses || depthSpareIn < 0) {
                verdictTitle = 'FAILS — Door or Bay Too Short'
                verdictColor = '#F4A698'
                if (!doorPasses && depthSpareIn < 0) {
                  verdictDetail = `Needs a ${formatFeetInches(selectedRig.minDoorIn)}+ clear door (this bay has ${formatFeetInches(selectedBay.clearDoorIn)}) AND runs ${formatFeetInches(depthSpareIn)} too long for the ${formatFeetInches(selectedBay.clearDepthIn)} interior bay.`
                } else if (!doorPasses) {
                  verdictDetail = `Length fits, but the ${formatFeetInches(selectedBay.clearDoorIn)} door header fails ${selectedRig.label} (~${formatFeetInches(selectedRig.heightIn)} tall; step up to a ${formatFeetInches(selectedRig.minDoorIn)}+ door).`
                } else {
                  verdictDetail = `Door height clears, but your rig + selected buffers run ${formatFeetInches(depthSpareIn)} longer than the ${formatFeetInches(selectedBay.clearDepthIn)} usable wall-to-door depth.`
                }
              } else if (depthSpareIn < 18) {
                verdictTitle = 'TIGHT — <18" Spare'
                verdictColor = '#F3C978'
                verdictDetail = `Paper fit with only ${formatFeetInches(depthSpareIn)} total front-and-rear bumper margin — unpin hitch gear and confirm wall-to-track inches with a tape measure before offering.`
              }

              const activeBufferNames = RIG_BUFFER_TOGGLES.filter(
                (t) => !(t.boatOnly && !selectedRig.isBoatOrTrailer) && checkedBuffers[t.id],
              ).map((t) => t.label)

              return (
                <div className="border border-[#C5A273]/35 bg-[#0D1113] p-6 sm:p-8 space-y-5">
                  <div>
                    <p
                      style={{ color: '#D6B384' }}
                      className="font-dm-sans text-[10px] font-semibold uppercase tracking-[0.22em]"
                    >
                      Live Tape-Measure Verdict · {selectedBay.label}
                    </p>
                    <p
                      style={{ color: 'rgba(250, 247, 242, 0.58)' }}
                      className="font-dm-sans text-[11px] mt-1"
                    >
                      Benchmark: {selectedBay.benchmark}
                    </p>
                  </div>

                  <div
                    style={{
                      borderColor: verdictColor,
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    }}
                    className="p-4 border-l-4 space-y-1.5"
                    aria-live="polite"
                  >
                    <p
                      style={{ color: verdictColor }}
                      className="font-dm-sans text-xs font-bold uppercase tracking-[0.12em]"
                    >
                      {verdictTitle}
                    </p>
                    <p
                      style={{ color: 'rgba(250, 247, 242, 0.84)' }}
                      className="font-dm-sans text-xs leading-relaxed"
                    >
                      {verdictDetail}
                    </p>
                  </div>

                  <div className="space-y-2.5 pb-4 border-b border-white/12 font-dm-sans text-xs">
                    <div className="flex items-center justify-between">
                      <span style={{ color: 'rgba(250, 247, 242, 0.72)' }}>
                        Usable Wall-to-Door Depth
                      </span>
                      <span className="font-semibold text-[#FAF7F2]">
                        {formatFeetInches(selectedBay.clearDepthIn)} ({selectedBay.clearDepthIn}&quot;)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ color: 'rgba(250, 247, 242, 0.72)' }}>
                        Required Rig + Buffer Length
                      </span>
                      <span className="font-semibold text-[#FAF7F2]">
                        {formatFeetInches(requiredLengthIn)} ({requiredLengthIn}&quot;)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ color: 'rgba(250, 247, 242, 0.72)' }}>
                        Clear Door Header vs. Rig Height
                      </span>
                      <span
                        style={{ color: doorPasses ? '#9CD3A8' : '#F4A698' }}
                        className="font-semibold"
                      >
                        {formatFeetInches(selectedBay.clearDoorIn)} door vs. ~
                        {formatFeetInches(selectedRig.heightIn)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p
                      style={{ color: 'rgba(250, 247, 242, 0.62)' }}
                      className="font-dm-sans text-[11px] uppercase tracking-[0.14em]"
                    >
                      {depthSpareIn >= 0 ? 'Net Interior Length Spare' : 'Interior Length Deficit'}
                    </p>
                    <p
                      style={{ color: depthSpareIn >= 18 ? '#FAF7F2' : verdictColor }}
                      className="font-cormorant text-5xl sm:text-[52px] leading-none mt-1"
                    >
                      {depthSpareIn >= 0 ? '+' : '−'}
                      {formatFeetInches(depthSpareIn)}
                    </p>
                  </div>

                  <p
                    style={{ color: 'rgba(250, 247, 242, 0.72)' }}
                    className="font-dm-sans text-xs leading-relaxed"
                  >
                    Assumes high-lift door tracks and a side-mount jackshaft opener (standard
                    center-rail openers hang 12&quot;–16&quot; lower). I verify door headers, slab
                    depth, and driveway turning angles on video before you tour.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      dispatchHandPickedPrefill({
                        intent: 'mls-match',
                        corridor:
                          cityFilter === 'all' || cityFilter === 'Kootenai County'
                            ? 'Hayden & Rathdrum'
                            : cityFilter,
                        note: `My rig: ${selectedRig.label} (needs ~${formatFeetInches(requiredLengthIn)} clear bay depth${
                          activeBufferNames.length > 0 ? ` w/ ${activeBufferNames.join(', ')}` : ''
                        } and ${formatFeetInches(selectedRig.minDoorIn)}+ clear door). Please pull matching North Idaho RV-bay & shop homes.`,
                      })
                      document
                        .getElementById('hand-picked-list')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }}
                    style={{ backgroundColor: '#C5A273', color: '#13181A' }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 font-dm-sans text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#D8B78A] transition-colors cursor-pointer"
                  >
                    Send Shirin My Rig Specs for a Verified MLS Pull <span aria-hidden="true">↓</span>
                  </button>
                </div>
              )
            })()}
          </div>
        </div>
      </section>

      {/* Section B — 6 Photo-Backed Destination Town Cards (100% SSR-Persistent DOM) */}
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
          {townCheatSheets.map((town) => (
            <TownCheatSheetCard key={town.id} town={town} hidden={!matchesTown(town)} />
          ))}
        </div>
      </section>
    </div>
  )
}
