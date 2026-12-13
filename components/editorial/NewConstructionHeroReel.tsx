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
    specPill: 'Rathdrum · Single-Level Spec',
    shortLabel: 'Atlas Olympia A',
    homeTitle: '11530 N. Woolridge Way · Rathdrum',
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
    specPill: 'Post Falls · 10 Active Communities',
    shortLabel: 'Post Falls Enclaves',
    homeTitle: 'Crown Reserve, Montrose & North Place · Post Falls',
    priceAndMls: '$375,556 – $1,002,880',
    targetAnchor: '#crown-reserve-three-builder-enclave',
    courtesy:
      'Verified schedules across Hayden Homes, Lennar, Greenstone, Monogram, Viking, Architerra & Millworx.',
    objectPosition: '52% 58%',
    fromTransform: 'translate3d(1.6%, 0.5%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.6%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'nc-reel-grand-mill-cda',
    num: '03',
    src: '/images/new-construction-directory/grand-mill-spokane-river/04-grand-mill-natural-oak-gourmet-kitchen-double-ovens-island.webp',
    alt: 'Warm natural-oak gourmet kitchen with ceiling-height cabinetry, stainless double wall ovens, and oversized white quartz island at D.R. Horton Grand Mill on the Spokane River in Coeur d’Alene',
    specPill: 'Coeur d’Alene · Spokane River & Trail',
    shortLabel: 'Grand Mill CdA',
    homeTitle: 'D.R. Horton at Grand Mill · Coeur d’Alene',
    priceAndMls: '$639,995 – $799,995 · MLS #26-3695 & #26-3690',
    targetAnchor: '#dr-horton-grand-mill-spokane-river-cda',
    courtesy:
      'Built by D.R. Horton · Active Grand Mill listings courtesy of Lilia Sandberg, DRH Realty Company, Inc.',
    objectPosition: '50% 50%',
    fromTransform: 'translate3d(1.4%, 0.6%, 0) scale(1.04)',
    toTransform: 'translate3d(-1.4%, -0.8%, 0) scale(1.15)',
  },
  {
    id: 'nc-reel-honeysuckle-hayden',
    num: '04',
    src: '/images/field-guide/honeysuckle-glade-hayden-guide.webp',
    alt: 'Northwest Craftsman new-construction homes in Hayden’s Honeysuckle Glade infill corridor beneath tall Ponderosa pines',
    specPill: 'Hayden · Craftsman Infill',
    shortLabel: 'Honeysuckle Glade',
    homeTitle: 'Honeysuckle Glade · Hayden',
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
    specPill: 'Hayden · 3,549 Sq Ft Turnkey',
    shortLabel: 'Wyoming Estates',
    homeTitle: '11059 N. Armonia Way · Hayden',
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
      className="ed-reel-sticky relative w-full bg-[#14191B] pt-[85px] border-b border-white/10 overflow-hidden"
      aria-labelledby="nc-directory-hero-title"
      aria-roledescription="carousel"
    >
      <div className="relative w-full lg:min-h-[clamp(560px,68svh,720px)] flex flex-col lg:justify-center">
        <div className="relative w-full aspect-[3/2] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[73%] xl:w-[71%] overflow-hidden bg-[#0D1113]">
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
                'linear-gradient(90deg, #14191B 0%, rgba(20, 25, 27, 0.92) 22%, rgba(20, 25, 27, 0.42) 58%, rgba(20, 25, 27, 0) 100%)',
            }}
          />

          <div className="absolute top-3.5 right-4 sm:right-6 z-30 flex items-center gap-2">
            <span
              style={{ backgroundColor: 'rgba(15, 20, 22, 0.88)', color: '#D6B384' }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C5A273]/45 backdrop-blur-md font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em] shadow-md"
            >
              <span
                style={{ color: '#FAF7F2' }}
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
              style={{ backgroundColor: 'rgba(15, 20, 22, 0.88)', color: '#FAF7F2' }}
              className="w-8 h-8 border border-white/20 hover:border-[#C5A273] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-md"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play new construction reel' : 'Pause new construction reel'}
              title={isPaused ? 'Play showcase' : 'Pause showcase'}
              style={{ backgroundColor: 'rgba(15, 20, 22, 0.88)', color: '#D6B384' }}
              className="w-8 h-8 border border-white/20 hover:border-[#C5A273] flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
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
              style={{ backgroundColor: 'rgba(15, 20, 22, 0.88)', color: '#FAF7F2' }}
              className="w-8 h-8 border border-white/20 hover:border-[#C5A273] flex items-center justify-center font-dm-sans text-xs transition-colors cursor-pointer backdrop-blur-md"
            >
              →
            </button>
          </div>
        </div>

        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-8 lg:py-16 pointer-events-none">
          <div className="lg:max-w-[470px] xl:max-w-[500px] pointer-events-auto">
            <nav
              className="text-[11px] uppercase tracking-[0.16em] font-dm-sans flex flex-wrap items-center gap-2 mb-4"
              style={{ color: 'rgba(250, 247, 242, 0.72)' }}
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#D6B384] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/buyers" className="hover:text-[#D6B384] transition-colors">
                Buyers
              </Link>
              <span aria-hidden="true">·</span>
              <span style={{ color: '#FAF7F2' }}>New Construction</span>
            </nav>

            <span
              aria-hidden="true"
              style={{ display: 'block', width: '52px', height: '3px', backgroundColor: '#A45F4B', marginBottom: '18px' }}
            />

            <h1
              id="nc-directory-hero-title"
              className="font-cormorant text-4xl sm:text-5xl xl:text-[60px] leading-[1.0] tracking-[-0.035em] font-normal mb-4"
              style={{
                color: '#FAF7F2',
                textShadow: '0 2px 24px rgba(10, 14, 16, 0.5)',
              }}
            >
              North Idaho{' '}
              <em style={{ fontStyle: 'italic', color: '#D6B384', paddingRight: '0.06em' }}>
                New Construction Homes
              </em>{' '}
              &amp; Builders
            </h1>

            <p
              className="text-sm md:text-[15.5px] font-dm-sans max-w-md leading-relaxed mb-7"
              style={{ color: 'rgba(250, 247, 242, 0.88)' }}
            >
              Compare new construction homes for sale across Coeur d’Alene, Post Falls, Hayden,
              Rathdrum, and Sandpoint — 10 builders, $375K to $1.46M specs, and real finished-price
              audits national portals hide.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#directory-filter-deck"
                style={{ backgroundColor: '#C5A273', color: '#13181A' }}
                className="inline-flex items-center gap-2 px-5 py-3 font-dm-sans text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#D8B78A] transition-colors shadow-sm"
              >
                Explore 2026 Specs <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#new-build-alert-signup"
                style={{
                  backgroundColor: 'rgba(20, 25, 27, 0.72)',
                  color: '#FAF7F2',
                  borderColor: 'rgba(250, 247, 242, 0.34)',
                }}
                className="inline-flex items-center gap-2 px-5 py-3 border font-dm-sans text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#C5A273] transition-colors backdrop-blur-sm"
              >
                Get Spec &amp; Rate List <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-30 w-full bg-[#0D1113] border-t border-white/12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3.5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
              <p
                style={{ color: '#FAF7F2' }}
                className="font-cormorant text-xl sm:text-2xl font-medium leading-tight"
                aria-live="polite"
              >
                {activeSlide.homeTitle}
              </p>
              <span
                style={{ color: '#D6B384' }}
                className="font-dm-sans text-xs font-semibold uppercase tracking-[0.1em]"
              >
                {activeSlide.priceAndMls}
              </span>
              <span
                style={{ color: 'rgba(250, 247, 242, 0.62)' }}
                className="font-dm-sans text-[11px] leading-snug"
              >
                · {activeSlide.courtesy}
              </span>
            </div>

            <a
              href={activeSlide.targetAnchor}
              style={{ color: '#D6B384' }}
              className="font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] hover:underline shrink-0"
            >
              Inspect Showroom Specs ↓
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
                      ? 'rgba(197, 162, 115, 0.14)'
                      : 'rgba(255, 255, 255, 0.03)',
                    borderColor: isCurrent ? '#C5A273' : 'rgba(255, 255, 255, 0.12)',
                  }}
                  className="px-3 py-2 border text-left transition-colors cursor-pointer hover:border-[#C5A273]/70"
                >
                  <div className="h-[3px] w-full bg-white/15 overflow-hidden mb-1.5">
                    <div
                      ref={(el) => {
                        barRefs.current[idx] = el
                      }}
                      style={{
                        background: 'linear-gradient(90deg, #A45F4B 0%, #D6B384 100%)',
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
                      style={{ color: '#D6B384' }}
                      className="font-dm-sans text-[10px] font-bold tracking-[0.1em]"
                    >
                      {slide.num}
                    </span>
                    <span
                      style={{ color: isCurrent ? '#FAF7F2' : 'rgba(250, 247, 242, 0.74)' }}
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
