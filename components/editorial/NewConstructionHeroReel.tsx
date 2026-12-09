'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export interface NewBuildHeroSlide {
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

export const NEW_BUILD_HERO_SLIDES: readonly NewBuildHeroSlide[] = [
  {
    id: 'nc-reel-11530-kitchen',
    num: '01',
    src: '/images/atlas-trossicks-fit-test/11530-woolridge-waterfall-quartz-kitchen-double-ovens.webp',
    alt: 'Waterfall quartz kitchen island, custom wood cabinetry, and Bosch stainless double wall ovens inside 11530 N. Woolridge Way in Rathdrum, Idaho',
    specPill: 'Bosch Double Ovens · 22’ 7" Crew-Cab Bay + 44’ 2" RV Bay',
    shortLabel: 'Atlas Olympia A Kitchen',
    homeTitle: '11530 N. Woolridge Way · Atlas @ Trossicks (Rathdrum)',
    priceAndMls: '$756,500 · MLS #26-5259',
    targetAnchor: '#atlas-trossicks-11530-woolridge-olympia-a',
    courtesy:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty.',
    objectPosition: '50% 52%',
    fromTransform: 'translate3d(1.5%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.5%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'nc-reel-post-falls-corridor',
    num: '02',
    src: '/images/community-atlas/post-falls-idaho.webp',
    alt: 'Post Falls Prairie new construction corridor with model-home flags, autumn maples, and forested North Idaho mountains',
    specPill: '10 Post Falls Enclaves · $375,556 Twins to $1M+ Specs',
    shortLabel: 'Crown Reserve & Montrose',
    homeTitle: 'Crown Reserve, Montrose & North Place · Post Falls',
    priceAndMls: '$375,556 – $1,002,880 · 37 Live 2025+ Builds',
    targetAnchor: '#crown-reserve-three-builder-enclave',
    courtesy:
      'Verified schedules across Hayden Homes, Lennar, Greenstone, Monogram, Viking, Architerra & Millworx.',
    objectPosition: '52% 58%',
    fromTransform: 'translate3d(1.6%, 0.5%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.6%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'nc-reel-11530-great-room',
    num: '03',
    src: '/images/atlas-trossicks-fit-test/11530-woolridge-charcoal-fireplace-floating-led-hearth.webp',
    alt: 'Vaulted great room inside 11530 N. Woolridge Way featuring floor-to-ceiling charcoal linear fireplace and floating LED-backlit hearth',
    specPill: '2,100 Sq Ft Single-Level · LED Hearth & Open-Span Bays',
    shortLabel: 'Rathdrum Single-Level',
    homeTitle: '11530 N. Woolridge Way · Single-Level “Olympia A”',
    priceAndMls: '$756,500 · MLS #26-5259',
    targetAnchor: '#atlas-trossicks-11530-woolridge-olympia-a',
    courtesy:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty.',
    objectPosition: '50% 48%',
    fromTransform: 'translate3d(1.4%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.4%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'nc-reel-honeysuckle-hayden',
    num: '04',
    src: '/images/field-guide/honeysuckle-glade-hayden-guide.webp',
    alt: 'Northwest Craftsman new-construction homes in Hayden’s Honeysuckle Glade infill corridor beneath tall Ponderosa pines',
    specPill: 'Active $579K Hayden Specs · $10,000 Phase 1 Promo Check',
    shortLabel: 'Hayden $579K Craftsman',
    homeTitle: 'Honeysuckle Glade · Timbered Ridge Homes (Hayden)',
    priceAndMls: '$579,000 · MLS #26-5886 & #26-9250',
    targetAnchor: '#honeysuckle-glade-timbered-ridge-hayden',
    courtesy:
      '8517 Avalanche Ln courtesy of Nicole Tripp, Windermere/CdA Realty; 8429 Snowflake Ln courtesy of Chad Salsbury, Windermere/Hayden.',
    objectPosition: '50% 48%',
    fromTransform: 'translate3d(1.6%, 0.5%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.6%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'nc-reel-11059-wyoming',
    num: '05',
    src: '/images/hayden-rv-fit-test/11059-armonia-way-hayden-sprinter-curb-appeal.webp',
    alt: '11059 N. Armonia Way white and cedar luxury new-construction home in Hayden’s Wyoming Estates with 3-car garage and gated side-yard drive to 35-ft heated shop',
    specPill: '3,549 Sq Ft Turnkey Luxury · Full Yard, Fence & 35’ Shop',
    shortLabel: 'Wyoming Estates $1.46M',
    homeTitle: '11059 N. Armonia Way · Wyoming Estates (Hayden)',
    priceAndMls: '$1,460,000 · MLS #26-9005',
    targetAnchor: '#wyoming-estates-west-cliff-luxury-hayden',
    courtesy:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate.',
    objectPosition: '54% 48%',
    fromTransform: 'translate3d(1.5%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.5%, -0.8%, 0) scale(1.15)',
  },
] as const

export default function NewConstructionHeroReel() {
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

  const total = NEW_BUILD_HERO_SLIDES.length
  const activeSlide = NEW_BUILD_HERO_SLIDES[activeIndex] ?? NEW_BUILD_HERO_SLIDES[0]

  useEffect(() => {
    const t = window.setTimeout(() => setPreloadOthers(true), 250)
    return () => window.clearTimeout(t)
  }, [])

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

  useLayoutEffect(() => {
    progressAnimRef.current?.cancel()
    progressAnimRef.current = null

    for (let i = 0; i < total; i += 1) {
      if (i !== activeIndex && i !== prevIndex) {
        motionAnimsRef.current[i]?.cancel()
        motionAnimsRef.current[i] = null
        fadeAnimsRef.current[i]?.cancel()
        fadeAnimsRef.current[i] = null
      }
    }

    if (prevIndex !== null && prevIndex !== activeIndex) {
      fadeAnimsRef.current[prevIndex]?.cancel()
      fadeAnimsRef.current[prevIndex] = null
    }

    motionAnimsRef.current[activeIndex]?.cancel()
    fadeAnimsRef.current[activeIndex]?.cancel()
    motionAnimsRef.current[activeIndex] = null
    fadeAnimsRef.current[activeIndex] = null

    const slide = NEW_BUILD_HERO_SLIDES[activeIndex]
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
      aria-labelledby="nc-directory-hero-title"
      aria-roledescription="carousel"
    >
      <div className="relative w-full lg:min-h-[clamp(540px,66svh,700px)] flex flex-col lg:justify-center">
        <div className="relative w-full aspect-[3/2] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[73%] xl:w-[71%] overflow-hidden bg-[#0E1913]">
          {NEW_BUILD_HERO_SLIDES.map((slide, idx) => {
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

          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[38%] z-30 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #14231B 0%, rgba(20, 35, 27, 0.92) 22%, rgba(20, 35, 27, 0.42) 58%, rgba(20, 35, 27, 0) 100%)',
            }}
          />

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
              aria-label="Previous new construction highlight"
              style={{ backgroundColor: 'rgba(14, 25, 19, 0.88)', color: '#FAF7F1' }}
              className="w-8 h-8 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-md"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play new construction reel' : 'Pause new construction reel'}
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
              aria-label="Next new construction highlight"
              style={{ backgroundColor: 'rgba(14, 25, 19, 0.88)', color: '#FAF7F1' }}
              className="w-8 h-8 rounded-sm border border-white/20 hover:border-[#E2B872] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-md"
            >
              →
            </button>
          </div>
        </div>

        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-7 lg:py-14 pointer-events-none">
          <div className="lg:max-w-[515px] xl:max-w-[555px] pointer-events-auto">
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
              <span style={{ color: '#FAF7F1' }}>Verified New Construction Directory</span>
            </nav>

            <p
              className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.18em] mb-2.5"
              style={{ color: '#E2B872' }}
            >
              Out-the-Door Sod &amp; Fence Audits · Crew-Cab Garage Checks · 9 Builders
            </p>

            <h1
              id="nc-directory-hero-title"
              className="font-cormorant text-4xl sm:text-5xl xl:text-[56px] leading-[1.03] font-medium mb-4"
              style={{
                color: '#FAF7F1',
                textShadow: '0 2px 24px rgba(10, 18, 14, 0.45)',
              }}
            >
              North Idaho Verified{' '}
              <em style={{ fontStyle: 'italic', color: '#E2B872', paddingRight: '0.06em' }}>
                New Construction &amp; Builder
              </em>{' '}
              Directory
            </h1>

            <p
              className="text-sm md:text-[15.5px] font-dm-sans max-w-lg leading-relaxed mb-6"
              style={{ color: 'rgba(250, 247, 241, 0.9)' }}
            >
              Compare active 2026 spec homes, 9 builders, rear-yard &amp; fence inclusions, Crew-Cab
              garage depths, and rate-buydown promos across Post Falls, Rathdrum, Hayden, Coeur
              d’Alene, and Sandpoint — from $375,556 twins to $1.46M turnkey estates.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#directory-filter-deck"
                style={{ backgroundColor: '#E2B872', color: '#14231B' }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:opacity-95 transition-opacity shadow-sm"
              >
                Filter by Price &amp; Layout <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#new-build-alert-signup"
                style={{
                  backgroundColor: 'rgba(20, 35, 27, 0.72)',
                  color: '#FAF7F1',
                  borderColor: 'rgba(250, 247, 241, 0.36)',
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#E2B872] transition-colors backdrop-blur-sm"
              >
                Get Builder Spec &amp; Rate List <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-30 w-full bg-[#0E1913] border-t border-white/12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3.5 space-y-3">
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
              Inspect Out-the-Door Audit ↓
            </a>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-5 gap-2"
            role="tablist"
            aria-label="New construction showcase chapters"
          >
            {NEW_BUILD_HERO_SLIDES.map((slide, idx) => {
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
