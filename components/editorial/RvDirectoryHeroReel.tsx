'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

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
  objectPosition: string
  fromTransform: string
  toTransform: string
}

export const SLIDE_DURATION_MS = 4500
export const TRANSITION_DURATION_MS = 1250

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
    objectPosition: '54% 48%',
    fromTransform: 'translate3d(1.5%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.5%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'reel-11530-superbay',
    num: '02',
    src: '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
    alt: 'Mountain-modern Olympia A single-level home at 11530 N. Woolridge Way in Rathdrum, Idaho showcasing its 13 ft 11 in tall pull-through RV Super-Bay door and straight concrete driveway approach',
    specPill: '44’ 2" Pull-Through · 13’ 11" RV Door',
    shortLabel: 'Rathdrum 44’2" Super-Bay',
    homeTitle: '11530 N. Woolridge Way · Rathdrum',
    priceAndMls: '$756,500 · MLS #26-5259',
    targetAnchor: '#11530-woolridge-way-atlas-trossicks',
    courtesy:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty.',
    objectPosition: '50% 48%',
    fromTransform: 'translate3d(1.6%, 0.5%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.6%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'reel-25817-doors',
    num: '03',
    src: '/images/dickens-barndo-fit-test/25817-dickens-shirin-14ft-rv-door-sprinter-fit-test.webp',
    alt: 'Shirin Abplanalp at the 14 ft by 14 ft and 10 ft by 14 ft insulated overhead RV shop doors at 25817 N. Dickens Rd with a 24 ft 2 in Sprinter 170 EXT parked inside',
    specPill: '14’ × 14’ + 10’ × 14’ Overhead Doors',
    shortLabel: '14×14 + 10×14 Shop Doors',
    homeTitle: '25817 N. Dickens Rd · Dual-Door Fit Test',
    priceAndMls: '$998,000 · MLS #26-10504',
    targetAnchor: '#25817-dickens-rd-bunco-ranch',
    courtesy:
      'Listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate.',
    objectPosition: '52% 48%',
    fromTransform: 'translate3d(1.4%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.4%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'reel-11059-curb',
    num: '04',
    src: '/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp',
    alt: '24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked at 11059 N. Armonia Way in Hayden, Idaho with the matching 35-foot-deep heated detached RV shop and side-yard RV gate behind it',
    specPill: '35’ 0" × 21’ 0" Mini-Split Heated Shop',
    shortLabel: 'Hayden 35’0" Heated Shop',
    homeTitle: '11059 N. Armonia Way · Hayden',
    priceAndMls: '$1,460,000 · MLS #26-9005',
    targetAnchor: '#11059-armonia-way-wyoming-estates',
    courtesy:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate.',
    objectPosition: '54% 48%',
    fromTransform: 'translate3d(1.6%, 0.5%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.6%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'reel-25817-interior',
    num: '05',
    src: '/images/dickens-barndo-fit-test/25817-dickens-sprinter-inside-2300sqft-heated-shop.webp',
    alt: '24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT parked diagonally inside the 2,300+ sq ft heated RV shop at 25817 N. Dickens Rd in Northern Kootenai County beneath high-lift door tracks and Modine gas heater',
    specPill: '2,300+ Sq Ft Heated Shop · 5.08 Acres',
    shortLabel: '5-Ac Barndo 2,300 Sq Ft',
    homeTitle: '25817 N. Dickens Rd · Bunco Ranch',
    priceAndMls: '$998,000 · MLS #26-10504',
    targetAnchor: '#25817-dickens-rd-bunco-ranch',
    courtesy:
      'Listing courtesy of Brad Jordan & Kaitlyn Jordan, BHHS Jacklin Real Estate.',
    objectPosition: '55% 52%',
    fromTransform: 'translate3d(1.5%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.5%, -0.8%, 0) scale(1.15)',
  },
] as const

export default function RvDirectoryHeroReel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState<number | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [preloadOthers, setPreloadOthers] = useState(false)

  const frameRefs = useRef<(HTMLDivElement | null)[]>([])
  const barRefs = useRef<(HTMLDivElement | null)[]>([])
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const motionAnimsRef = useRef<(Animation | null)[]>([])
  const fadeAnimsRef = useRef<(Animation | null)[]>([])
  const progressAnimRef = useRef<Animation | null>(null)

  const total = RV_HERO_REEL_SLIDES.length
  const activeSlide = RV_HERO_REEL_SLIDES[activeIndex] ?? RV_HERO_REEL_SLIDES[0]

  // Preload slides 2–5 right after initial paint so Slide 1 wins LCP cleanly
  useEffect(() => {
    const t = window.setTimeout(() => setPreloadOthers(true), 250)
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

  // Clean up all running Web Animations only when unmounting the component
  useEffect(() => {
    const motionAnims = motionAnimsRef.current
    const fadeAnims = fadeAnimsRef.current
    return () => {
      motionAnims.forEach((a) => a?.cancel())
      fadeAnims.forEach((a) => a?.cancel())
      progressAnimRef.current?.cancel()
    }
  }, [])

  const advanceTo = useCallback(
    (nextRaw: number) => {
      const normalized = ((nextRaw % total) + total) % total
      setActiveIndex((curr) => {
        if (curr === normalized) return curr
        setPrevIndex(curr)
        return normalized
      })
    },
    [total],
  )

  // Matched-momentum continuous cinema relay:
  // - Uses useLayoutEffect so incoming slide begins at opacity 0 before paint (zero 1-frame flash).
  // - Outgoing prevIndex keeps gliding linearly through the entire 1,250ms overlap (never cancelled or snapped back!).
  // - Incoming activeIndex glides along the exact same linear forward-dolly + leftward tracking vector while dissolving 0 -> 1.
  useLayoutEffect(() => {
    progressAnimRef.current?.cancel()
    progressAnimRef.current = null

    // Cancel stale background layers, while letting prevIndex finish its in-flight linear camera glide!
    for (let i = 0; i < total; i += 1) {
      if (i !== activeIndex && i !== prevIndex) {
        motionAnimsRef.current[i]?.cancel()
        motionAnimsRef.current[i] = null
        fadeAnimsRef.current[i]?.cancel()
        fadeAnimsRef.current[i] = null
      }
    }

    // Ensure prevIndex stays pinned at opacity 1 underneath incoming activeIndex (zero dark bleed-through)
    if (prevIndex !== null && prevIndex !== activeIndex) {
      fadeAnimsRef.current[prevIndex]?.cancel()
      fadeAnimsRef.current[prevIndex] = null
    }

    // Reset incoming slide's own prior animations before starting its fresh relay glide
    motionAnimsRef.current[activeIndex]?.cancel()
    fadeAnimsRef.current[activeIndex]?.cancel()
    motionAnimsRef.current[activeIndex] = null
    fadeAnimsRef.current[activeIndex] = null

    const slide = RV_HERO_REEL_SLIDES[activeIndex]
    const frameEl = frameRefs.current[activeIndex]
    const barEl = barRefs.current[activeIndex]
    const layerEl = layerRefs.current[activeIndex]

    if (layerEl?.animate && prevIndex !== null && !reducedMotion) {
      const fade = layerEl.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: TRANSITION_DURATION_MS,
        easing: 'cubic-bezier(0.45, 0, 0.25, 1)',
        fill: 'forwards',
      })
      if (isPaused) fade.pause()
      fadeAnimsRef.current[activeIndex] = fade
    }

    if (frameEl?.animate && !reducedMotion) {
      const kenBurns = frameEl.animate(
        [{ transform: slide.fromTransform }, { transform: slide.toTransform }],
        {
          duration: SLIDE_DURATION_MS + TRANSITION_DURATION_MS,
          easing: 'linear',
          fill: 'forwards',
        },
      )
      if (isPaused) kenBurns.pause()
      motionAnimsRef.current[activeIndex] = kenBurns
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
        setActiveIndex((curr) => {
          setPrevIndex(curr)
          return (curr + 1) % total
        })
      }
      if (isPaused) progress.pause()
      progressAnimRef.current = progress
    }
  }, [activeIndex, reducedMotion, total]) // eslint-disable-line react-hooks/exhaustive-deps

  // Pause / resume all active Web Animations (including mid-dissolve outgoing glide) cleanly in place
  useEffect(() => {
    if (reducedMotion) return
    if (isPaused) {
      motionAnimsRef.current.forEach((a) => {
        if (a && a.playState === 'running') a.pause()
      })
      fadeAnimsRef.current.forEach((a) => {
        if (a && a.playState === 'running') a.pause()
      })
      progressAnimRef.current?.pause()
    } else {
      motionAnimsRef.current.forEach((a) => {
        if (a && a.playState === 'paused') a.play()
      })
      fadeAnimsRef.current.forEach((a) => {
        if (a && a.playState === 'paused') a.play()
      })
      if (progressAnimRef.current?.playState === 'paused') {
        progressAnimRef.current.play()
      }
    }
  }, [isPaused, reducedMotion])

  return (
    <section
      className="relative w-full bg-[#14231B] pt-[85px] border-b border-white/10 overflow-hidden"
      aria-labelledby="rv-directory-hero-title"
      aria-roledescription="carousel"
    >
      {/* Upper Full-Width Cinema Stage */}
      <div className="relative w-full lg:min-h-[clamp(540px,66svh,700px)] flex flex-col lg:justify-center">
        {/* Moving Cinema Photo Canvas:
            - Mobile/Tablet (<1024px): Full-bleed 100vw 3:2 stage at top with ZERO text or fog over Shirin.
            - Desktop (>=1024px): Anchored to the right 72% of 100vw bleeding all the way to the right browser edge,
              feathered seamlessly into #14231B on its far-left edge so Shirin & the Sprinter sit unobstructed at ~64% X! */}
        <div className="relative w-full aspect-[3/2] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[73%] xl:w-[71%] overflow-hidden bg-[#0E1913]">
          {RV_HERO_REEL_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex
            const isPrev = idx === prevIndex && idx !== activeIndex
            const shouldRender = idx === 0 || preloadOthers || isActive || isPrev

            return (
              <div
                key={slide.id}
                ref={(el) => {
                  layerRefs.current[idx] = el
                }}
                aria-hidden={!isActive}
                style={{
                  opacity: isActive || isPrev ? 1 : 0,
                  zIndex: isActive ? 20 : isPrev ? 10 : 0,
                }}
                className={`absolute inset-0 ${isActive ? '' : 'pointer-events-none'}`}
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
                      sizes="(max-width: 1024px) 100vw, 75vw"
                      style={{ objectPosition: slide.objectPosition }}
                      className="object-cover"
                      priority={idx === 0}
                    />
                  )}
                </div>
              </div>
            )
          })}

          {/* Desktop-Only Left-Edge Seamless Feather Into #14231B (Stops at 36% of image width — NEVER touches Shirin at 50%+!) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[38%] z-30 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #14231B 0%, rgba(20, 35, 27, 0.92) 22%, rgba(20, 35, 27, 0.42) 58%, rgba(20, 35, 27, 0) 100%)',
            }}
          />

          {/* Top-Right Floating Measured Spec Badge + Playback Controls */}
          <div className="absolute top-3.5 right-4 sm:right-6 z-30 flex items-center gap-2">
            <span
              style={{ backgroundColor: 'rgba(14, 25, 19, 0.88)', color: '#E2B872' }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#E2B872]/45 backdrop-blur-md font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em] shadow-md"
            >
              <span
                style={{ color: '#FAF7F1' }}
                className="font-bold tracking-[0.08em] pr-1.5 border-r border-white/20"
              >
                {activeSlide.num}/{String(total).padStart(2, '0')}
              </span>
              <span>{activeSlide.specPill}</span>
            </span>

            <button
              type="button"
              onClick={() => advanceTo(activeIndex - 1)}
              aria-label="Previous RV garage home"
              style={{ backgroundColor: 'rgba(14, 25, 19, 0.88)', color: '#FAF7F1' }}
              className="w-8 h-8 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-md"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play RV showcase reel' : 'Pause RV showcase reel'}
              title={isPaused ? 'Play showcase' : 'Pause showcase'}
              style={{ backgroundColor: 'rgba(14, 25, 19, 0.88)', color: '#E2B872' }}
              className="w-8 h-8 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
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
              onClick={() => advanceTo(activeIndex + 1)}
              aria-label="Next RV garage home"
              style={{ backgroundColor: 'rgba(14, 25, 19, 0.88)', color: '#FAF7F1' }}
              className="w-8 h-8 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-md"
            >
              →
            </button>
          </div>
        </div>

        {/* Left Editorial Headline Overlay Column */}
        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-7 lg:py-14 pointer-events-none">
          <div className="lg:max-w-[500px] xl:max-w-[540px] pointer-events-auto">
            <nav
              className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2 mb-3"
              style={{ color: 'rgba(250, 247, 241, 0.76)' }}
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#E2B872] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/buyers" className="hover:text-[#E2B872] transition-colors">
                Buyers
              </Link>
              <span aria-hidden="true">·</span>
              <span style={{ color: '#FAF7F1' }}>Verified RV Garage &amp; Shop Directory</span>
            </nav>

            <p
              className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.18em] mb-2.5"
              style={{ color: '#E2B872' }}
            >
              On-Site Tape-Measured Clearances · 24’ 2&quot; Sprinter Fit-Tested
            </p>

            <h1
              id="rv-directory-hero-title"
              className="font-cormorant text-4xl sm:text-5xl xl:text-[58px] leading-[1.03] font-medium mb-4"
              style={{
                color: '#FAF7F1',
                textShadow: '0 2px 24px rgba(10, 18, 14, 0.45)',
              }}
            >
              North Idaho Verified{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.06em' }}>
                RV Garage &amp; Shop
              </em>{' '}
              Directory
            </h1>

            <p
              className="text-sm md:text-[15.5px] font-dm-sans max-w-lg leading-relaxed mb-6"
              style={{ color: 'rgba(250, 247, 241, 0.9)' }}
            >
              Real drywall-to-door tape measurements, 12-ft vs. 14-ft clear door heights, and 1080p
              60fps fit-test tours on active RV-shop homes — plus where to hunt across 6 North Idaho
              towns.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#directory-filter-deck"
                style={{ backgroundColor: '#E2B872', color: '#14231B' }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:opacity-95 transition-opacity shadow-sm"
              >
                Filter by Rig Size <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#rv-alert-signup"
                style={{
                  backgroundColor: 'rgba(20, 35, 27, 0.72)',
                  color: '#FAF7F1',
                  borderColor: 'rgba(250, 247, 241, 0.36)',
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#E2B872] transition-colors backdrop-blur-sm"
              >
                Get Custom RV-Bay Alerts <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom 5-Chapter Scrubber & Active Listing Courtesy Bar */}
      <div className="relative z-30 w-full bg-[#0E1913] border-t border-white/12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3.5 space-y-3">
          {/* Active Slide Title, Price, Courtesy Credit & Direct Jump */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
              <p
                style={{ color: '#FAF7F1' }}
                className="font-cormorant text-xl sm:text-2xl font-semibold leading-tight"
                aria-live="polite"
              >
                {activeSlide.homeTitle}
              </p>
              <span
                style={{ color: '#E2B872' }}
                className="font-dm-sans text-xs font-semibold uppercase tracking-[0.1em]"
              >
                {activeSlide.priceAndMls}
              </span>
              <span
                style={{ color: 'rgba(250, 247, 241, 0.64)' }}
                className="font-dm-sans text-[11px] leading-snug"
              >
                · {activeSlide.courtesy}
              </span>
            </div>

            <a
              href={activeSlide.targetAnchor}
              style={{ color: '#E2B872' }}
              className="font-dm-sans text-xs font-semibold hover:underline shrink-0"
            >
              Inspect Full Tape-Measure Specs &amp; Video ↓
            </a>
          </div>

          {/* Full-Width 5-Chapter Progress Scrubber Deck */}
          <div
            className="grid grid-cols-2 sm:grid-cols-5 gap-2"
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
                  onClick={() => advanceTo(idx)}
                  style={{
                    backgroundColor: isCurrent
                      ? 'rgba(226, 184, 114, 0.14)'
                      : 'rgba(255, 255, 255, 0.03)',
                    borderColor: isCurrent ? '#E2B872' : 'rgba(255, 255, 255, 0.12)',
                  }}
                  className="px-3 py-2 rounded-sm border text-left transition-colors cursor-pointer hover:border-[#E2B872]/70"
                >
                  {/* 4.5-Second Animated Gold Timeline Bar */}
                  <div className="h-[3px] w-full rounded-full bg-white/20 overflow-hidden mb-1.5">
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
                  <div className="flex items-baseline gap-1.5">
                    <span
                      style={{ color: '#E2B872' }}
                      className="font-dm-sans text-[10px] font-bold tracking-[0.1em]"
                    >
                      {slide.num}
                    </span>
                    <span
                      style={{ color: isCurrent ? '#FAF7F1' : 'rgba(250, 247, 241, 0.75)' }}
                      className="font-dm-sans text-xs font-medium truncate"
                    >
                      {slide.shortLabel}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
