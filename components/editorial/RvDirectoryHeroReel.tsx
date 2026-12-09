'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export interface RvHeroReelSlide {
  id: string
  num: string
  src: string
  alt: string
  specPill: string
  shortLabel: string
  homeTitle: string
  priceAndMls: string
  targetAnchor: string
  courtesy: string
  fromTransform: string
  toTransform: string
}

const SLIDE_DURATION_MS = 8000

export const RV_HERO_REEL_SLIDES: readonly RvHeroReelSlide[] = [
  {
    id: 'reel-11033-threshold',
    num: '01',
    src: '/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp',
    alt: 'Shirin Abplanalp standing in daylight at the 12-foot high-lift doorway of 11033 N. Armonia Way in Hayden, Idaho with a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked completely inside',
    specPill: '12’ 0" High-Lift Door · 26’ 5" Heated Bay',
    shortLabel: 'Hayden 26’5" Shop',
    homeTitle: '11033 N. Armonia Way · Hayden',
    priceAndMls: '$1,440,000 · MLS #26-11002',
    targetAnchor: '#11033-armonia-way-wyoming-estates',
    courtesy:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate.',
    fromTransform: 'translate3d(0%, 0%, 0) scale(1)',
    toTransform: 'translate3d(0%, -1.2%, 0) scale(1.075)',
  },
  {
    id: 'reel-11530-superbay',
    num: '02',
    src: '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
    alt: 'Mountain-modern Olympia A single-level home at 11530 N. Woolridge Way in Rathdrum, Idaho showcasing its 13 ft 11 in tall pull-through RV Super-Bay door and straight concrete driveway approach',
    specPill: '44’ 2" Pull-Through · 13’ 11" RV Door',
    shortLabel: 'Rathdrum 44’2" Bay',
    homeTitle: '11530 N. Woolridge Way · Rathdrum',
    priceAndMls: '$756,500 · MLS #26-5259',
    targetAnchor: '#11530-woolridge-way-atlas-trossicks',
    courtesy:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty.',
    fromTransform: 'translate3d(1.8%, 0%, 0) scale(1.07)',
    toTransform: 'translate3d(-1.6%, -0.8%, 0) scale(1.01)',
  },
  {
    id: 'reel-25817-interior',
    num: '03',
    src: '/images/dickens-barndo-fit-test/25817-dickens-sprinter-inside-2300sqft-heated-shop.webp',
    alt: '24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT parked diagonally inside the 2,300+ sq ft heated RV shop at 25817 N. Dickens Rd in Northern Kootenai County beneath high-lift door tracks and Modine gas heater',
    specPill: '2,300+ Sq Ft Heated Shop · 5.08 Acres',
    shortLabel: '5-Ac Barndo Shop',
    homeTitle: '25817 N. Dickens Rd · Bunco Ranch',
    priceAndMls: '$998,000 · MLS #26-10504',
    targetAnchor: '#25817-dickens-rd-bunco-ranch',
    courtesy:
      'Listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate.',
    fromTransform: 'translate3d(0%, 0%, 0) scale(1)',
    toTransform: 'translate3d(-1.8%, -1%, 0) scale(1.085)',
  },
  {
    id: 'reel-11059-curb',
    num: '04',
    src: '/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp',
    alt: '24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked at 11059 N. Armonia Way in Hayden, Idaho with the matching 35-foot-deep heated detached RV shop and side-yard RV gate behind it',
    specPill: '35’ 0" × 21’ 0" Mini-Split Heated Shop',
    shortLabel: 'Hayden 35’0" Shop',
    homeTitle: '11059 N. Armonia Way · Hayden',
    priceAndMls: '$1,460,000 · MLS #26-9005',
    targetAnchor: '#11059-armonia-way-wyoming-estates',
    courtesy:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate.',
    fromTransform: 'translate3d(-1.8%, 0%, 0) scale(1.04)',
    toTransform: 'translate3d(1.6%, -1%, 0) scale(1.09)',
  },
  {
    id: 'reel-25817-doors',
    num: '05',
    src: '/images/dickens-barndo-fit-test/25817-dickens-shirin-14ft-rv-door-sprinter-fit-test.webp',
    alt: 'Shirin Abplanalp at the 14 ft by 14 ft and 10 ft by 14 ft insulated overhead RV shop doors at 25817 N. Dickens Rd with a 24 ft 2 in Sprinter 170 EXT parked inside',
    specPill: '14’ × 14’ + 10’ × 14’ Overhead Doors',
    shortLabel: '14×14 Dual Doors',
    homeTitle: '25817 N. Dickens Rd · Dual-Door Fit Test',
    priceAndMls: '$998,000 · MLS #26-10504',
    targetAnchor: '#25817-dickens-rd-bunco-ranch',
    courtesy:
      'Listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate.',
    fromTransform: 'translate3d(0%, 1%, 0) scale(1.08)',
    toTransform: 'translate3d(0%, 0%, 0) scale(1.005)',
  },
] as const

export default function RvDirectoryHeroReel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [preloadOthers, setPreloadOthers] = useState(false)

  const frameRefs = useRef<(HTMLDivElement | null)[]>([])
  const barRefs = useRef<(HTMLDivElement | null)[]>([])
  const motionAnimRef = useRef<Animation | null>(null)
  const progressAnimRef = useRef<Animation | null>(null)

  const total = RV_HERO_REEL_SLIDES.length
  const activeSlide = RV_HERO_REEL_SLIDES[activeIndex] ?? RV_HERO_REEL_SLIDES[0]

  // Defer loading slides 2–5 slightly after initial hydration so Slide 1 wins LCP cleanly
  useEffect(() => {
    const t = window.setTimeout(() => setPreloadOthers(true), 350)
    return () => window.clearTimeout(t)
  }, [])

  // Respect OS prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) setIsPaused(true)
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total
      setActiveIndex(normalized)
    },
    [total],
  )

  // Drive the 8-second GPU Ken Burns glide + 8-second gold timeline bar in lockstep
  useEffect(() => {
    motionAnimRef.current?.cancel()
    progressAnimRef.current?.cancel()
    motionAnimRef.current = null
    progressAnimRef.current = null

    const slide = RV_HERO_REEL_SLIDES[activeIndex]
    const frameEl = frameRefs.current[activeIndex]
    const barEl = barRefs.current[activeIndex]

    if (frameEl?.animate && !reducedMotion) {
      const kenBurns = frameEl.animate(
        [{ transform: slide.fromTransform }, { transform: slide.toTransform }],
        {
          duration: SLIDE_DURATION_MS,
          easing: 'cubic-bezier(0.22, 0.18, 0.78, 0.92)',
          fill: 'forwards',
        },
      )
      if (isPaused) kenBurns.pause()
      motionAnimRef.current = kenBurns
    }

    if (barEl?.animate && !reducedMotion) {
      const progress = barEl.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        {
          duration: SLIDE_DURATION_MS,
          easing: 'linear',
          fill: 'forwards',
        },
      )
      progress.onfinish = () => {
        setActiveIndex((prev) => (prev + 1) % total)
      }
      if (isPaused) progress.pause()
      progressAnimRef.current = progress
    }

    return () => {
      motionAnimRef.current?.cancel()
      progressAnimRef.current?.cancel()
    }
  }, [activeIndex, reducedMotion, total]) // eslint-disable-line react-hooks/exhaustive-deps

  // Pause / resume active Web Animations cleanly without resetting elapsed progress
  useEffect(() => {
    if (reducedMotion) return
    if (isPaused) {
      motionAnimRef.current?.pause()
      progressAnimRef.current?.pause()
    } else {
      motionAnimRef.current?.play()
      progressAnimRef.current?.play()
    }
  }, [isPaused, reducedMotion])

  return (
    <div
      className="lg:col-span-6 flex flex-col"
      aria-roledescription="carousel"
      aria-label="Tape-measured North Idaho RV garage and shop video showcase"
    >
      {/* Main 3:2 Cinema Viewport — Zero Dark Gradient Fog Over Subjects */}
      <div className="relative w-full aspect-[3/2] rounded-t-sm overflow-hidden border border-white/15 border-b-0 bg-[#0E1913] shadow-[0_20px_48px_rgba(0,0,0,0.42)]">
        {RV_HERO_REEL_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex
          const shouldRender = idx === 0 || preloadOthers || isActive

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div
                ref={(el) => {
                  frameRefs.current[idx] = el
                }}
                className="relative w-full h-full will-change-transform"
              >
                {shouldRender && (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover"
                    priority={idx === 0}
                  />
                )}
              </div>
            </div>
          )
        })}

        {/* Top-Left Measured Dimension Pill (Sits on upper corner, never over Shirin) */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-2 pointer-events-none">
          <span
            style={{ backgroundColor: 'rgba(20, 35, 27, 0.9)', color: '#E2B872' }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#E2B872]/45 backdrop-blur-sm font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.12em] shadow-sm"
          >
            <span
              style={{ color: '#FAF7F1' }}
              className="font-bold tracking-[0.08em] pr-1 border-r border-white/20"
            >
              {activeSlide.num}/{String(total).padStart(2, '0')}
            </span>
            <span>{activeSlide.specPill}</span>
          </span>
        </div>

        {/* Top-Right Prev / Pause-Play / Next Controls */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Previous RV garage home"
            style={{ backgroundColor: 'rgba(20, 35, 27, 0.86)', color: '#FAF7F1' }}
            className="w-7 h-7 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-sm"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Play 8-second RV showcase reel' : 'Pause RV showcase reel'}
            title={isPaused ? 'Play showcase' : 'Pause showcase'}
            style={{ backgroundColor: 'rgba(20, 35, 27, 0.86)', color: '#E2B872' }}
            className="w-7 h-7 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
          >
            {isPaused ? (
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 2.5l10 5.5-10 5.5V2.5z" />
              </svg>
            ) : (
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M3.5 2.5h3v11h-3v-11zm6 0h3v11h-3v-11z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Next RV garage home"
            style={{ backgroundColor: 'rgba(20, 35, 27, 0.86)', color: '#FAF7F1' }}
            className="w-7 h-7 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-sm"
          >
            →
          </button>
        </div>

        {/* 5-Segment 8-Second Gold Timeline Progress Bar Along Bottom Edge */}
        <div
          className="absolute bottom-0 inset-x-0 z-20 grid grid-cols-5 gap-1 px-2.5 pb-2 pt-1 bg-gradient-to-t from-black/45 to-transparent"
          role="tablist"
          aria-label="RV showcase chapters"
        >
          {RV_HERO_REEL_SLIDES.map((slide, idx) => {
            const isPast = idx < activeIndex
            const isCurrent = idx === activeIndex
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Scene ${slide.num}: ${slide.homeTitle}`}
                onClick={() => goToSlide(idx)}
                className="group py-1.5 cursor-pointer focus:outline-none"
              >
                <div className="h-[3px] w-full rounded-full bg-white/30 overflow-hidden">
                  <div
                    ref={(el) => {
                      barRefs.current[idx] = el
                    }}
                    style={{
                      backgroundColor: '#E2B872',
                      transformOrigin: 'left center',
                      transform: isPast
                        ? 'scaleX(1)'
                        : isCurrent && reducedMotion
                          ? 'scaleX(1)'
                          : 'scaleX(0)',
                    }}
                    className="h-full w-full"
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Architectural Caption Bar + Direct Jump Link (Below Photo — Zero Obstruction) */}
      <div className="px-3.5 py-3 bg-[#0E1913] border border-white/15 rounded-b-sm flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="min-w-0">
            <p
              style={{ color: '#FAF7F1' }}
              className="font-cormorant text-lg sm:text-xl font-semibold leading-tight"
              aria-live="polite"
            >
              {activeSlide.homeTitle}{' '}
              <span
                style={{ color: '#E2B872' }}
                className="font-dm-sans text-xs font-semibold tracking-wide ml-1"
              >
                {activeSlide.priceAndMls}
              </span>
            </p>
          </div>
          <a
            href={activeSlide.targetAnchor}
            style={{ color: '#E2B872' }}
            className="font-dm-sans text-xs font-semibold hover:underline shrink-0"
          >
            Inspect Full Specs &amp; Video ↓
          </a>
        </div>

        <p
          style={{ color: 'rgba(250, 247, 241, 0.68)' }}
          className="font-dm-sans text-[11px] leading-snug"
        >
          {activeSlide.courtesy}
        </p>

        {/* 5-Chip Interactive Chapter Selector Filmstrip */}
        <div className="grid grid-cols-5 gap-1.5 pt-1.5 border-t border-white/10">
          {RV_HERO_REEL_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-pressed={isCurrent}
                style={{
                  backgroundColor: isCurrent ? 'rgba(226, 184, 114, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                  borderColor: isCurrent ? '#E2B872' : 'rgba(255, 255, 255, 0.12)',
                  color: isCurrent ? '#FAF7F1' : 'rgba(250, 247, 241, 0.72)',
                }}
                className="px-1.5 py-1.5 rounded-sm border text-left transition-colors cursor-pointer hover:border-[#E2B872]/70"
              >
                <span
                  style={{ color: '#E2B872' }}
                  className="block font-dm-sans text-[9.5px] font-bold tracking-[0.1em]"
                >
                  {slide.num}
                </span>
                <span className="block font-dm-sans text-[10px] font-medium leading-tight truncate mt-0.5">
                  {slide.shortLabel}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
