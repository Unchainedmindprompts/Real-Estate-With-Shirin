'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  AGENT_NAME,
  BROKERAGE_SHORT_NAME,
  EMAIL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import { parseHandPickedPrefill, type HandoffChannel } from '@/lib/handoff-prefill'
import {
  BUYER_FIT_LIFESTYLE_OPTIONS,
  BUYER_FIT_SPECIALTY_OPTIONS,
  BUYER_FIT_WINTER_OPTIONS,
  buildBuyerFitDossierPayload,
  evaluateNorthIdahoBuyerFit,
  toBuyerFitBudget,
  type BuyerFitLifestyle,
  type BuyerFitSpecialty,
  type BuyerFitWinter,
} from '@/lib/buyer-fit-scorecard'
import {
  buildHandPickedInquiryPayload,
  HAND_PICKED_BUDGETS,
  HAND_PICKED_CONFIGS,
  HAND_PICKED_CORRIDORS,
  MOVE_TIMELINE_OPTIONS,
  normalizeCorridor,
  SANITY_CHECK_FOCUS_CHIPS,
  scoreReadinessTier,
  type BuyingPosition,
  type ConciergeMode,
  type HandPickedVariant,
  type MoveTimeline,
} from '@/lib/hand-picked-list'
import { isValidEmail, isValidPhone } from '@/lib/inquiry-validation'
import {
  HANDPICKED_PREFILL_EVENT,
  registerWebMcpTools,
  useUrlSearch,
  type HandPickedPrefillDetail,
} from '@/components/WebMcpBridge'

export interface HandPickedListCardProps {
  variant: HandPickedVariant
  sourcePath: string
  defaultArea?: string
  eyebrowOverride?: string
  headlineOverride?: string
  subheadOverride?: string
  enableTownFitTab?: boolean
}

export default function HandPickedListCard({
  variant,
  sourcePath,
  defaultArea,
  eyebrowOverride,
  headlineOverride,
  subheadOverride,
  enableTownFitTab = false,
}: HandPickedListCardProps) {
  const uid = useId()
  const config = HAND_PICKED_CONFIGS[variant]
  const isSeller = variant === 'seller-valuation'
  const urlSearch = useUrlSearch()
  const urlPrefill = useMemo(
    () => parseHandPickedPrefill(urlSearch, variant),
    [urlSearch, variant],
  )

  const [ready, setReady] = useState(false)
  const mountedAtRef = useRef<number>(0)
  const cardRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    mountedAtRef.current = Date.now()
    const id = window.setTimeout(() => setReady(true), 0)
    return () => window.clearTimeout(id)
  }, [])

  const [modeEdit, setModeEdit] = useState<ConciergeMode | null>(null)
  const [listingEdit, setListingEdit] = useState<string | null>(null)
  const [mlsChipsEdit, setMlsChipsEdit] = useState<string[] | null>(null)
  const [sanityChipsEdit, setSanityChipsEdit] = useState<string[] | null>(null)
  const [timelineEdit, setTimelineEdit] = useState<MoveTimeline | null>(null)
  const [positionEdit, setPositionEdit] = useState<BuyingPosition | null>(null)
  const [budgetEdit, setBudgetEdit] = useState<string | null>(null)
  const [corridorEdit, setCorridorEdit] = useState<string | null>(null)
  const [nameEdit, setNameEdit] = useState<string | null>(null)
  const [emailEdit, setEmailEdit] = useState<string | null>(null)
  const [phoneEdit, setPhoneEdit] = useState<string | null>(null)
  const [noteEdit, setNoteEdit] = useState<string | null>(null)
  const [optionalOpenEdit, setOptionalOpenEdit] = useState<boolean | null>(null)
  const [customChannel, setCustomChannel] = useState<HandoffChannel | null>(null)
  const [hasCardSelectionPrefill, setHasCardSelectionPrefill] = useState(false)
  const [website, setWebsite] = useState('')

  // 3rd tab ("Not Sure Which Town Fits?") state
  const [fitLifestyle, setFitLifestyle] = useState<BuyerFitLifestyle>('lake-water')
  const [fitSpecialty, setFitSpecialty] = useState<BuyerFitSpecialty>('new-construction')
  const [fitWinter, setFitWinter] = useState<BuyerFitWinter>('low-snow-prairie')

  const defaultMode: ConciergeMode = isSeller
    ? 'mls-match'
    : enableTownFitTab
      ? 'sanity-check'
      : 'mls-match'
  const candidateMode: ConciergeMode = isSeller
    ? 'mls-match'
    : (modeEdit ?? urlPrefill.intent ?? defaultMode)
  const activeMode: ConciergeMode =
    !enableTownFitTab && candidateMode === 'town-fit' ? 'mls-match' : candidateMode

  const defaultSanityChips = useMemo(
    () =>
      variant === 'new-construction'
        ? [SANITY_CHECK_FOCUS_CHIPS[0], SANITY_CHECK_FOCUS_CHIPS[2]]
        : [SANITY_CHECK_FOCUS_CHIPS[0], SANITY_CHECK_FOCUS_CHIPS[1]],
    [variant],
  )

  const selectedMlsChips = mlsChipsEdit ?? urlPrefill.selectedChips ?? [config.chips[0]]
  const selectedSanityChips =
    sanityChipsEdit ?? urlPrefill.sanityChips ?? defaultSanityChips
  const activeChips = activeMode === 'sanity-check' ? selectedSanityChips : selectedMlsChips

  const targetListing = listingEdit ?? urlPrefill.listing
  const timeline: MoveTimeline = timelineEdit ?? urlPrefill.timeline ?? '3-6-months'
  const position: BuyingPosition = positionEdit ?? urlPrefill.position ?? 'exploring'
  const budget = budgetEdit ?? urlPrefill.budget ?? config.defaultBudget
  const corridor = corridorEdit ?? urlPrefill.corridor ?? normalizeCorridor(defaultArea)
  const name = nameEdit ?? urlPrefill.name
  const email = emailEdit ?? urlPrefill.email
  const phone = phoneEdit ?? urlPrefill.phone
  const note = noteEdit ?? urlPrefill.note
  const viaChannel: HandoffChannel = customChannel ?? urlPrefill.via

  const showOptionalDetails =
    optionalOpenEdit ?? Boolean(urlPrefill.phone.trim() || urlPrefill.note.trim())

  const hasPrefillNotice =
    hasCardSelectionPrefill || urlPrefill.prefilledFields.length > 0

  const townFitResult = useMemo(
    () =>
      evaluateNorthIdahoBuyerFit({
        lifestyle: fitLifestyle,
        specialty: fitSpecialty,
        winter: fitWinter,
        budget: toBuyerFitBudget(budget),
        timeline,
        position,
      }),
    [budget, fitLifestyle, fitSpecialty, fitWinter, position, timeline],
  )

  const readinessTier = useMemo(
    () =>
      activeMode === 'town-fit'
        ? townFitResult.readinessTier
        : scoreReadinessTier(activeMode, timeline, position, targetListing),
    [activeMode, position, targetListing, timeline, townFitResult.readinessTier],
  )

  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [submittedDossier, setSubmittedDossier] = useState('')
  const [copiedReceipt, setCopiedReceipt] = useState(false)

  const requestIdRef = useRef<string | null>(null)
  const sendingRef = useRef(false)
  const latestDraftRef = useRef({ activeMode, name, email })
  useEffect(() => {
    latestDraftRef.current = { activeMode, name, email }
  })

  useEffect(() => {
    const onCardPrefill = (event: Event) => {
      const detail = (event as CustomEvent<HandPickedPrefillDetail>).detail
      if (!detail) return
      const params = new URLSearchParams()
      if (detail.intent) params.set('intent', detail.intent)
      if (detail.listing) params.set('listing', detail.listing)
      if (detail.community) params.set('community', detail.community)
      if (detail.builder) params.set('builder', detail.builder)
      if (detail.corridor) params.set('corridor', detail.corridor)
      if (detail.timeline) params.set('timeline', detail.timeline)
      if (detail.position) params.set('position', detail.position)
      if (detail.note) params.set('note', detail.note)
      const parsed = parseHandPickedPrefill(params, variant)
      if (!isSeller) {
        if (enableTownFitTab && parsed.intent === 'town-fit') {
          setModeEdit('town-fit')
        } else if (parsed.intent === 'sanity-check' || detail.community || detail.listing) {
          setModeEdit('sanity-check')
        } else if (parsed.intent === 'mls-match') {
          setModeEdit('mls-match')
        }
      }
      if (parsed.listing) setListingEdit(parsed.listing)
      if (parsed.timeline) setTimelineEdit(parsed.timeline)
      if (parsed.position) setPositionEdit(parsed.position)
      if (parsed.corridor) setCorridorEdit(parsed.corridor)
      if (parsed.note) {
        setNoteEdit(parsed.note)
        setOptionalOpenEdit(true)
      }
      setHasCardSelectionPrefill(true)
      setError('')
      requestIdRef.current = null
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    window.addEventListener(HANDPICKED_PREFILL_EVENT, onCardPrefill)
    return () => window.removeEventListener(HANDPICKED_PREFILL_EVENT, onCardPrefill)
  }, [enableTownFitTab, isSeller, variant])

  useEffect(() => {
    return registerWebMcpTools([
      {
        name: 'shirin_fill_mls_match_draft',
        description: `Populate Shirin Abplanalp's visible Buyer's-Side Concierge / Pre-Tour Sanity-Check Dossier (${config.label}) as a human-reviewable draft without submitting. The client confirms their name/email and clicks submit.`,
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: 'object',
          properties: {
            intent: {
              type: 'string',
              enum: enableTownFitTab
                ? ['sanity-check', 'mls-match', 'town-fit']
                : ['mls-match', 'sanity-check'],
              description:
                'Choose "sanity-check" to check a specific Zillow/Redfin listing, MLS #, street address, or builder community; choose "mls-match" for a personal hidden-remarks MLS shortlist.',
            },
            listing: {
              type: 'string',
              description:
                'Zillow/Redfin URL, street address, MLS #, or builder subdivision to sanity-check before touring.',
            },
            timeline: {
              type: 'string',
              enum: ['0-90-days', '3-6-months', '6-12-plus-months'],
              description: 'Client move window.',
            },
            position: {
              type: 'string',
              enum: ['cash-preapproved', 'selling-first', 'exploring'],
              description: 'Optional buying readiness position.',
            },
            corridor: {
              type: 'string',
              description: 'Target North Idaho city or corridor.',
            },
            budget: {
              type: 'string',
              description: 'Target budget band (e.g. $500K-$700K, $700K-$1M).',
            },
            chips: {
              type: 'string',
              description: 'Comma-separated must-have or sanity-check focus keywords to toggle on.',
            },
            community: {
              type: 'string',
              description:
                'Optional subdivision or property to check before a first model-home visit.',
            },
            builder: {
              type: 'string',
              description: 'Optional builder name.',
            },
            name: { type: 'string', description: 'Client full name.' },
            email: { type: 'string', description: 'Client email address.' },
            phone: {
              type: 'string',
              description: 'Optional phone number (only if client prefers text or call).',
            },
            note: {
              type: 'string',
              description: 'Rig length, timeline, or specific questions.',
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const params = new URLSearchParams()
          for (const key of [
            'intent',
            'listing',
            'timeline',
            'position',
            'corridor',
            'budget',
            'chips',
            'community',
            'builder',
            'name',
            'email',
            'phone',
            'note',
          ] as const) {
            const val = args[key]
            if (typeof val === 'string' && val.trim()) {
              params.set(key, val)
            }
          }
          const parsed = parseHandPickedPrefill(params, variant)
          if (!isSeller && parsed.intent) {
            setModeEdit(
              !enableTownFitTab && parsed.intent === 'town-fit'
                ? 'mls-match'
                : parsed.intent,
            )
          }
          if (parsed.listing) setListingEdit(parsed.listing)
          if (parsed.selectedChips) setMlsChipsEdit(parsed.selectedChips)
          if (parsed.sanityChips) setSanityChipsEdit(parsed.sanityChips)
          if (parsed.timeline) setTimelineEdit(parsed.timeline)
          if (parsed.position) setPositionEdit(parsed.position)
          if (parsed.budget) setBudgetEdit(parsed.budget)
          if (parsed.corridor) setCorridorEdit(parsed.corridor)
          if (parsed.name) setNameEdit(parsed.name)
          if (parsed.email) setEmailEdit(parsed.email)
          if (parsed.phone) {
            setPhoneEdit(parsed.phone)
            setOptionalOpenEdit(true)
          }
          if (parsed.note) {
            setNoteEdit(parsed.note)
            setOptionalOpenEdit(true)
          }
          setCustomChannel('webmcp')
          setHasCardSelectionPrefill(true)
          setError('')
          requestIdRef.current = null

          cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })

          const currentDraft = latestDraftRef.current
          const missingRequiredFields: string[] = []
          if (!parsed.name && !currentDraft.name) missingRequiredFields.push('name')
          if (!parsed.email && !currentDraft.email) missingRequiredFields.push('email')

          const payload = {
            status: 'draft_ready_for_human_submit',
            conciergeMode: parsed.intent ?? currentDraft.activeMode,
            populatedFields: parsed.prefilledFields,
            missingRequiredFields,
            requiresHumanSubmit: true,
            message:
              'Criteria and draft fields are now visible on screen. Ask the client to review and click submit.',
          }
          return {
            content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
            structuredContent: payload,
          }
        },
      },
    ])
  }, [config.label, enableTownFitTab, isSeller, variant])

  const toggleChip = (chip: string) => {
    if (status === 'sending' || status === 'accepted') return
    setError('')
    requestIdRef.current = null
    if (activeMode === 'sanity-check') {
      setSanityChipsEdit(
        selectedSanityChips.includes(chip)
          ? selectedSanityChips.filter((item) => item !== chip)
          : [...selectedSanityChips, chip],
      )
    } else {
      setMlsChipsEdit(
        selectedMlsChips.includes(chip)
          ? selectedMlsChips.filter((item) => item !== chip)
          : [...selectedMlsChips, chip],
      )
    }
  }

  const resetSubmissionKey = () => {
    setError('')
    requestIdRef.current = null
  }

  const handleCopyReceipt = async () => {
    if (!submittedDossier) return
    try {
      await navigator.clipboard.writeText(submittedDossier)
      setCopiedReceipt(true)
      window.setTimeout(() => setCopiedReceipt(false), 3000)
    } catch {
      // Ignore clipboard permission denial on restricted user agents
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sendingRef.current || status === 'accepted') return
    setError('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedPhone = phone.trim()
    const trimmedListing = targetListing.trim()

    if (!trimmedName) {
      setError('Please enter your name so Shirin knows who to address your dossier to.')
      return
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError('Please enter a valid email address where Shirin can send your personal response.')
      return
    }
    if (trimmedPhone && !isValidPhone(trimmedPhone)) {
      setOptionalOpenEdit(true)
      setError(
        'Please check your phone number format (7–15 digits) or leave phone blank for email-only delivery.',
      )
      return
    }
    if (activeMode === 'sanity-check' && !trimmedListing && !note.trim()) {
      setError(
        'Please paste the Zillow/Redfin link, street address, MLS #, or builder subdivision you want Shirin to sanity-check.',
      )
      return
    }

    sendingRef.current = true
    setStatus('sending')

    try {
      requestIdRef.current ??= crypto.randomUUID()
      const currentRequestId = requestIdRef.current

      const payload =
        activeMode === 'town-fit'
          ? buildBuyerFitDossierPayload({
              fit: townFitResult,
              name: trimmedName,
              email: trimmedEmail,
              phone: trimmedPhone,
              listingOrNote:
                budget === 'Pooling Two Home Sales / Cash'
                  ? `[Budget Note: Pooling Two Home Sales / Cash] ${note}`.trim()
                  : note,
              website,
              requestId: currentRequestId,
              sourcePath,
            })
          : buildHandPickedInquiryPayload({
              variant,
              sourcePath,
              selectedChips: activeChips,
              budget,
              corridor,
              name: trimmedName,
              email: trimmedEmail,
              phone: trimmedPhone,
              note,
              website,
              requestId: currentRequestId,
              mode: activeMode,
              targetListing: trimmedListing,
              timeline,
              position,
              via: viaChannel,
            })

      const elapsedMs = mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 0
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Elapsed-Ms': String(elapsedMs),
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000),
      })

      const result = await response.json().catch(() => null)
      if (
        response.status !== 202 ||
        result?.ok !== true ||
        result?.status !== 'accepted' ||
        result?.reference !== currentRequestId
      ) {
        setError(
          typeof result?.error === 'string'
            ? result.error.slice(0, 400)
            : `We could not confirm delivery right now. Please try again or text/call Shirin directly at ${PHONE_DISPLAY}.`,
        )
        setStatus('idle')
        return
      }

      setSubmittedDossier(payload.message)
      setReference(result.reference)
      setStatus('accepted')
    } catch {
      setError(
        `We could not confirm delivery right now. Please try again or text/call Shirin directly at ${PHONE_DISPLAY}.`,
      )
      setStatus('idle')
    } finally {
      sendingRef.current = false
    }
  }

  const firstName = name.trim().split(/\s+/)[0] || 'there'
  const chipPool = activeMode === 'sanity-check' ? SANITY_CHECK_FOCUS_CHIPS : config.chips
  const submitButtonLabel =
    status === 'sending'
      ? 'Sending Request…'
      : isSeller
        ? 'Email Me Closed-Sale Comps ↗'
        : activeMode === 'sanity-check'
          ? 'Email Me the Pre-Tour Sanity Check ↗'
          : activeMode === 'town-fit'
            ? 'Email Me My Matched Town & MLS Brief ↗'
            : 'Email Me the Matching Homes ↗'

  const tabItems: readonly {
    mode: ConciergeMode
    kicker: string
    label: string
    accent: string
  }[] = enableTownFitTab
    ? [
        {
          mode: 'sanity-check',
          kicker: '01 · Pre-Tour Sanity Check',
          label: 'Sanity-Check a Zillow Listing or Builder Sheet',
          accent: '#C4842A',
        },
        {
          mode: 'mls-match',
          kicker: '02 · Custom MLS Search',
          label: 'Pull My Hidden-Remarks MLS List',
          accent: '#A45F4B',
        },
        {
          mode: 'town-fit',
          kicker: '03 · 60-Second Town Match',
          label: 'Not Sure Which Town Fits?',
          accent: '#C4842A',
        },
      ]
    : [
        {
          mode: 'mls-match',
          kicker: '01 · Custom MLS Search',
          label: 'Pull My Hidden-Remarks MLS List',
          accent: '#A45F4B',
        },
        {
          mode: 'sanity-check',
          kicker: '02 · Pre-Tour Sanity Check',
          label: 'Sanity-Check a Zillow Listing or Builder Sheet',
          accent: '#C4842A',
        },
      ]

  return (
    <aside
      id="hand-picked-list"
      ref={cardRef}
      aria-labelledby={`${uid}-heading`}
      style={{ borderTop: '3px solid #A45F4B' }}
      className="my-10 w-full min-w-0 box-border border border-[#1E2426]/16 bg-[#FAF7F2] shadow-[0_24px_54px_-22px_rgba(12,16,18,0.28)] overflow-hidden scroll-mt-24"
    >
      {/* Advisor Header Strip */}
      <div className="bg-[#151A1C] px-5 sm:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3.5">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-14 h-14 overflow-hidden shrink-0 border border-[#C5A273]/55 bg-[#1E2426]">
            <Image
              src="/images/shirin-portrait-2026.png"
              alt="Shirin Abplanalp, licensed REALTOR and SRES at BHHS Jacklin Real Estate"
              fill
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p
              style={{ color: '#D6B384' }}
              className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.18em] truncate"
            >
              {eyebrowOverride ?? config.eyebrow}
            </p>
            <p
              style={{ color: '#FAF7F2' }}
              className="font-cormorant text-xl sm:text-[23px] font-normal leading-tight mt-0.5"
            >
              {AGENT_NAME}{' '}
              <span style={{ color: '#D6B384' }} className="font-normal">
                · REALTOR®, SRES®
              </span>
            </p>
            <p
              style={{ color: 'rgba(250, 247, 242, 0.66)' }}
              className="font-dm-sans text-xs truncate"
            >
              {BROKERAGE_SHORT_NAME} · ID {LICENSE_SHORT_LABEL.replace(/^Idaho\s+/i, '')}
            </p>
          </div>
        </div>

        <a
          href={PHONE_HREF}
          style={{ color: '#FAF7F2' }}
          className="inline-flex items-center gap-1.5 font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] bg-white/8 hover:bg-white/14 border border-[#C5A273]/45 px-4 py-2.5 transition-colors shrink-0"
        >
          <span>Call / Text {PHONE_DISPLAY}</span>
        </a>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-8">
        {/* Buyer's-Side Concierge Tab Bar (2 Tabs Site-Wide · 3 Tabs on /buyers) */}
        {!isSeller && status !== 'accepted' && (
          <div
            role="tablist"
            aria-label="Buyer's-side concierge mode"
            className={`grid grid-cols-1 ${
              enableTownFitTab ? 'md:grid-cols-3' : 'sm:grid-cols-2'
            } border border-[#D6CEC0] bg-[#F5EFE6] mb-6`}
          >
            {tabItems.map((tab, idx) => {
              const isSelected = activeMode === tab.mode
              const hasRightDivider = idx < tabItems.length - 1
              return (
                <button
                  key={tab.mode}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setModeEdit(tab.mode)
                    resetSubmissionKey()
                  }}
                  style={
                    isSelected
                      ? {
                          color: '#FAF7F2',
                          boxShadow: `inset 0 3px 0 ${tab.accent}`,
                        }
                      : undefined
                  }
                  className={`px-4 py-3.5 text-left font-dm-sans transition-colors cursor-pointer ${
                    hasRightDivider
                      ? `${enableTownFitTab ? 'md:border-r' : 'sm:border-r'} border-b ${
                          enableTownFitTab ? 'md:border-b-0' : 'sm:border-b-0'
                        } border-[#D6CEC0]`
                      : ''
                  } ${
                    isSelected
                      ? 'bg-[#151A1C] text-[#FAF7F2]'
                      : 'bg-[#F5EFE6] text-[#3E3934] hover:bg-white'
                  }`}
                >
                  <span
                    style={{ color: isSelected ? '#D6B384' : '#A45F4B' }}
                    className="block text-[10px] font-semibold uppercase tracking-[0.18em] mb-0.5"
                  >
                    {tab.kicker}
                  </span>
                  <span className="block text-xs sm:text-[13.5px] font-semibold leading-snug">
                    {tab.label}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        <h3
          id={`${uid}-heading`}
          className="font-cormorant text-2xl sm:text-[32px] text-[#1E2426] font-normal tracking-[-0.025em] leading-[1.12] mb-2"
        >
          {activeMode === 'sanity-check'
            ? 'Want Shirin to Sanity-Check a Specific Listing or Builder Sheet Before You Tour?'
            : activeMode === 'town-fit'
              ? 'Not Sure Whether Post Falls, Coeur d’Alene, Hayden, Rathdrum, or Sandpoint Fits Best?'
              : (headlineOverride ?? config.headline)}
        </h3>
        <p className="font-dm-sans text-sm sm:text-[15px] text-[#585A56] leading-relaxed mb-5">
          {activeMode === 'sanity-check'
            ? 'Spotted a home on Zillow/Redfin or a new-build flyer? Paste the link, address, MLS #, or community — Shirin will check private Coeur d’Alene MLS agent remarks, CCR/HOA/shop rules, snow/well/septic notes, or true finished builder cost (sod, fence, A/C) before you tour.'
            : activeMode === 'town-fit'
              ? 'Tap three quick preferences below (plus your budget and move window) for an instant North Idaho corridor match — then have Shirin email active MLS listings matching your result.'
              : (subheadOverride ?? config.subhead)}
        </p>

        {hasPrefillNotice && status !== 'accepted' && (
          <p
            role="status"
            style={{ borderLeft: '3px solid #A45F4B' }}
            className="mb-5 pl-3.5 py-1.5 font-dm-sans text-xs sm:text-[13px] text-[#1E2426] bg-white/85 leading-relaxed"
          >
            Draft pre-filled for your review — asking a question never locks you into an agency
            contract. Confirm your name and email below so Shirin can send your personal notes.
          </p>
        )}

        {status === 'accepted' ? (
          <div
            role="status"
            aria-live="polite"
            style={{ borderTop: '3px solid #A45F4B' }}
            className="p-6 bg-[#151A1C] text-[#FAF7F2] border border-[#C5A273]/45"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <p
                style={{ color: '#D6B384' }}
                className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em]"
              >
                {isSeller
                  ? 'Closed-Comp Valuation Queued · Confirmed'
                  : activeMode === 'sanity-check'
                    ? 'Pre-Tour Sanity Check Queued · Confirmed'
                    : activeMode === 'town-fit'
                      ? 'Matched Corridor Dossier Queued · Confirmed'
                      : 'Personal MLS Dossier Queued · Confirmed'}
              </p>
              <span className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-0.5 border border-[#C5A273]/45 text-[#D6B384]">
                {readinessTier}
              </span>
            </div>
            <p
              style={{ color: '#FAF7F2' }}
              className="font-cormorant text-2xl sm:text-3xl font-normal mb-2"
            >
              Thank you, {firstName} — Shirin received your dossier.
            </p>
            <p className="font-dm-sans text-sm text-[#D6D0C7] leading-relaxed mb-4">
              {isSeller ? (
                <>
                  Shirin is pulling closed Coeur d’Alene MLS sales and competing neighborhood
                  absorption for <strong className="text-[#FAF7F2]">{corridor}</strong> and will
                  email your valuation read directly to{' '}
                  <strong className="text-[#FAF7F2]">{email.trim()}</strong> within 1 business day.
                </>
              ) : activeMode === 'sanity-check' ? (
                <>
                  Shirin is checking private Coeur d’Alene MLS agent remarks, CCR/HOA disclosures,
                  and true finished-cost details for{' '}
                  <strong className="text-[#FAF7F2]">
                    {targetListing.trim() || corridor}
                  </strong>{' '}
                  and will email her findings directly to{' '}
                  <strong className="text-[#FAF7F2]">{email.trim()}</strong> within 1 business day.
                </>
              ) : activeMode === 'town-fit' ? (
                <>
                  Shirin is pulling active Coeur d’Alene MLS matches for{' '}
                  <strong className="text-[#FAF7F2]">{townFitResult.fitHeadline}</strong> in the{' '}
                  <strong className="text-[#FAF7F2]">{budget}</strong> band and will email them
                  directly to <strong className="text-[#FAF7F2]">{email.trim()}</strong> within 1
                  business day.
                </>
              ) : (
                <>
                  Shirin is personally pulling the active Coeur d’Alene MLS sheets (including
                  untagged remark matches and current builder addenda) for{' '}
                  <strong className="text-[#FAF7F2]">{corridor}</strong> in the{' '}
                  <strong className="text-[#FAF7F2]">{budget}</strong> range and will email them
                  directly to <strong className="text-[#FAF7F2]">{email.trim()}</strong> within 1
                  business day.
                </>
              )}
            </p>

            {submittedDossier && (
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyReceipt}
                  style={{ color: '#151A1C' }}
                  className="inline-flex items-center gap-2 bg-[#D6B384] hover:bg-[#E4C79E] font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] px-4 py-2.5 transition-colors cursor-pointer"
                >
                  {copiedReceipt ? '✓ Dossier Summary Copied' : 'Copy My Dossier Summary'}
                </button>
                <span className="font-dm-sans text-xs text-[#A6ABA9]">
                  Keep a 1-page copy of the exact criteria sent to Shirin.
                </span>
              </div>
            )}

            <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs font-dm-sans text-[#A6ABA9]">
              <span>Confirmation Ref: {reference}</span>
              <span>
                Urgent showing question? Text{' '}
                <a href={PHONE_HREF} style={{ color: '#D6B384' }} className="underline">
                  {PHONE_DISPLAY}
                </a>
              </span>
            </div>
          </div>
        ) : (
          <form
            method="post"
            action="/api/contact"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={status === 'sending'}
            className="space-y-4"
          >
            {/* Off-Screen Honeypot */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-10000px',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
              }}
            >
              <label htmlFor={`${uid}-website`}>Leave this field empty</label>
              <input
                id={`${uid}-website`}
                name="website"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                maxLength={200}
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {activeMode === 'town-fit' ? (
              /* Tab 3: Compact 3-Row North Idaho Town Fit Matcher */
              <div className="space-y-4">
                <div>
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-2">
                    1. Daily Priority
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUYER_FIT_LIFESTYLE_OPTIONS.map((opt) => {
                      const active = fitLifestyle === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setFitLifestyle(opt.value)
                            resetSubmissionKey()
                          }}
                          disabled={!ready || status === 'sending'}
                          style={active ? { color: '#FAF7F2' } : undefined}
                          className={`font-dm-sans text-xs sm:text-[13px] px-3.5 py-2 border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#151A1C] border-[#151A1C] text-[#FAF7F2] font-semibold shadow-[inset_0_2px_0_#C4842A]'
                              : 'bg-white border-[#D6CEC0] text-[#1E2426] hover:border-[#A45F4B]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-2">
                    2. Home / Garage Specialty
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUYER_FIT_SPECIALTY_OPTIONS.map((opt) => {
                      const active = fitSpecialty === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setFitSpecialty(opt.value)
                            resetSubmissionKey()
                          }}
                          disabled={!ready || status === 'sending'}
                          style={active ? { color: '#FAF7F2' } : undefined}
                          className={`font-dm-sans text-xs sm:text-[13px] px-3.5 py-2 border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#151A1C] border-[#151A1C] text-[#FAF7F2] font-semibold shadow-[inset_0_2px_0_#C4842A]'
                              : 'bg-white border-[#D6CEC0] text-[#1E2426] hover:border-[#A45F4B]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-2">
                    3. Winter Snow Preference
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUYER_FIT_WINTER_OPTIONS.map((opt) => {
                      const active = fitWinter === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setFitWinter(opt.value)
                            resetSubmissionKey()
                          }}
                          disabled={!ready || status === 'sending'}
                          style={active ? { color: '#FAF7F2' } : undefined}
                          className={`font-dm-sans text-xs sm:text-[13px] px-3.5 py-2 border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#151A1C] border-[#151A1C] text-[#FAF7F2] font-semibold shadow-[inset_0_2px_0_#C4842A]'
                              : 'bg-white border-[#D6CEC0] text-[#1E2426] hover:border-[#A45F4B]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Target Listing / Builder Input (Sanity-Check Tab or Optional Seller Property Address) */}
                {(activeMode === 'sanity-check' || isSeller) && (
                  <div className="p-4 bg-[#F5EFE6] border border-[#D6CEC0]">
                    <label
                      htmlFor={`${uid}-listing`}
                      className="block font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-1.5"
                    >
                      {isSeller
                        ? 'Property Street Address or Neighborhood (Optional)'
                        : 'Listing URL, Street Address, MLS #, or Builder Community *'}
                    </label>
                    <input
                      id={`${uid}-listing`}
                      name="listing"
                      type="text"
                      maxLength={400}
                      placeholder={
                        isSeller
                          ? 'e.g. 1234 N. Prairie Ave, Post Falls or Dalton Gardens acreage…'
                          : 'Paste Zillow/Redfin link, street address, MLS #, or builder subdivision…'
                      }
                      value={targetListing}
                      onChange={(e) => {
                        setListingEdit(e.target.value)
                        resetSubmissionKey()
                      }}
                      disabled={!ready || status === 'sending'}
                      className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3.5 py-2.5 font-dm-sans text-sm text-[#1E2426] placeholder:text-[#8E8880]"
                    />
                  </div>
                )}

                {/* 1-Tap Multi-Select Spec / Sanity-Check Focus Chips */}
                <div>
                  <p
                    id={`${uid}-chips-label`}
                    className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-2"
                  >
                    {activeMode === 'sanity-check'
                      ? 'Tap What Shirin Should Check Before You Tour'
                      : isSeller
                        ? 'Tap What You Want Included in Your Valuation Read'
                        : 'Tap What Needs to Fit (Select Any That Apply)'}
                  </p>
                  <div
                    role="group"
                    aria-labelledby={`${uid}-chips-label`}
                    className="flex flex-wrap gap-2"
                  >
                    {chipPool.map((chip) => {
                      const active = activeChips.includes(chip)
                      return (
                        <button
                          key={chip}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleChip(chip)}
                          disabled={!ready || status === 'sending'}
                          style={active ? { color: '#FAF7F2' } : undefined}
                          className={`font-dm-sans text-xs sm:text-[13px] leading-snug px-3.5 py-2 border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#151A1C] border-[#151A1C] text-[#FAF7F2] font-semibold shadow-[inset_0_2px_0_#A45F4B]'
                              : 'bg-white border-[#D6CEC0] text-[#1E2426] hover:border-[#A45F4B]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            style={{ color: active ? '#D6B384' : '#A45F4B' }}
                            className="mr-1.5 font-bold"
                          >
                            {active ? '✓' : '+'}
                          </span>
                          {chip}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Tight Shared Parameters Block: Move Window + Target Budget (+ Preferred Corridor outside town-fit) */}
            <div
              className={`grid grid-cols-1 ${
                activeMode === 'town-fit'
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
              } gap-3 pt-1`}
            >
              <div className="min-w-0">
                <p
                  id={`${uid}-timeline-label`}
                  className="font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#3E3934] mb-1.5"
                >
                  {isSeller ? 'Selling Window *' : 'Move Window *'}
                </p>
                <div
                  role="group"
                  aria-labelledby={`${uid}-timeline-label`}
                  className="grid grid-cols-3 gap-1.5"
                >
                  {MOVE_TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt.value
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setTimelineEdit(opt.value)
                          resetSubmissionKey()
                        }}
                        disabled={!ready || status === 'sending'}
                        style={active ? { color: '#FAF7F2' } : undefined}
                        className={`font-dm-sans text-xs py-2.5 px-1.5 border text-center transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#151A1C] border-[#151A1C] text-[#FAF7F2] font-semibold shadow-[inset_0_2px_0_#C4842A]'
                            : 'bg-white border-[#D6CEC0] text-[#3E3934] hover:border-[#A45F4B]'
                        }`}
                      >
                        {opt.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor={`${uid}-budget`}
                  className="block font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#3E3934] mb-1.5"
                >
                  {isSeller ? 'Estimated Value Band' : 'Target Budget'}
                </label>
                <select
                  id={`${uid}-budget`}
                  name="budget"
                  value={budget}
                  onChange={(e) => {
                    setBudgetEdit(e.target.value)
                    resetSubmissionKey()
                  }}
                  disabled={!ready || status === 'sending'}
                  className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3.5 py-2.5 font-dm-sans text-sm text-[#1E2426]"
                >
                  {HAND_PICKED_BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {activeMode !== 'town-fit' && (
                <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                  <label
                    htmlFor={`${uid}-corridor`}
                    className="block font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#3E3934] mb-1.5"
                  >
                    {isSeller ? 'Property Area / Corridor' : 'Preferred Corridor'}
                  </label>
                  <select
                    id={`${uid}-corridor`}
                    name="corridor"
                    value={corridor}
                    onChange={(e) => {
                      setCorridorEdit(e.target.value)
                      resetSubmissionKey()
                    }}
                    disabled={!ready || status === 'sending'}
                    className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3.5 py-2.5 font-dm-sans text-sm text-[#1E2426]"
                  >
                    {HAND_PICKED_CORRIDORS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Matched North Idaho Corridor Result Box (Tab 3 Town-Fit Only) */}
            {activeMode === 'town-fit' && (
              <div
                aria-live="polite"
                style={{ borderLeft: '3px solid #C4842A' }}
                className="p-4 sm:p-5 bg-[#F5EFE6] border border-[#D6CEC0]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#98523E]">
                    Matched North Idaho Corridors
                  </span>
                  <span className="font-dm-sans text-[10.5px] font-semibold uppercase tracking-[0.12em] px-2.5 py-0.5 bg-[#151A1C] text-[#D6B384]">
                    {townFitResult.readinessTier}
                  </span>
                </div>
                <p className="font-cormorant text-2xl sm:text-[28px] text-[#1E2426] leading-tight mb-2">
                  {townFitResult.fitHeadline}
                </p>
                <p className="font-dm-sans text-xs sm:text-[13.5px] text-[#4E4A45] leading-relaxed mb-3">
                  <strong>Band:</strong> {townFitResult.primaryCorridor.priceBand} ·{' '}
                  <strong>Snow:</strong> {townFitResult.primaryCorridor.snowfallReality} ·{' '}
                  <strong>GEG / Spokane:</strong> {townFitResult.primaryCorridor.spokaneDriveTime}
                </p>
                <p className="font-dm-sans text-xs sm:text-[13px] text-[#585A56] leading-relaxed mb-3">
                  {townFitResult.recommendedDirectory.highlight}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-dm-sans font-semibold">
                  <Link
                    href={townFitResult.recommendedDirectory.href}
                    className="text-[#98523E] underline hover:text-[#151A1C]"
                  >
                    {townFitResult.recommendedDirectory.label} →
                  </Link>
                  <Link
                    href={townFitResult.primaryCorridor.guideHref}
                    className="text-[#1E2426] underline hover:text-[#98523E]"
                  >
                    {townFitResult.primaryCorridor.guideLabel} →
                  </Link>
                </div>
              </div>
            )}

            {/* Minimal 2-Field Contact Row + 1-Click Progressive Optional Expander */}
            <div className="pt-3 border-t border-[#E8DDD0]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label
                    htmlFor={`${uid}-name`}
                    className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="First & last name"
                    value={name}
                    onChange={(e) => {
                      setNameEdit(e.target.value)
                      resetSubmissionKey()
                    }}
                    disabled={!ready || status === 'sending'}
                    className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3 py-2.5 font-dm-sans text-sm text-[#1E2426] placeholder:text-[#9A9590]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor={`${uid}-email`}
                    className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => {
                      setEmailEdit(e.target.value)
                      resetSubmissionKey()
                    }}
                    disabled={!ready || status === 'sending'}
                    className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3 py-2.5 font-dm-sans text-sm text-[#1E2426] placeholder:text-[#9A9590]"
                  />
                </div>
              </div>

              <div className="mt-2.5">
                <button
                  type="button"
                  aria-expanded={showOptionalDetails}
                  onClick={() => setOptionalOpenEdit(!showOptionalDetails)}
                  className="font-dm-sans text-xs font-medium text-[#7A4A3A] hover:text-[#151A1C] underline underline-offset-4 cursor-pointer"
                >
                  {showOptionalDetails
                    ? '− Hide optional phone & question'
                    : '+ Add phone number or specific question (optional)'}
                </button>
              </div>

              {showOptionalDetails && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <label
                      htmlFor={`${uid}-phone`}
                      className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                    >
                      Phone{' '}
                      <span className="text-[#66605A] font-normal">
                        (Optional — only if you prefer a text or call)
                      </span>
                    </label>
                    <input
                      id={`${uid}-phone`}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={40}
                      placeholder="(208) 555-0199"
                      value={phone}
                      onChange={(e) => {
                        setPhoneEdit(e.target.value)
                        resetSubmissionKey()
                      }}
                      disabled={!ready || status === 'sending'}
                      className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3 py-2.5 font-dm-sans text-sm text-[#1E2426] placeholder:text-[#9A9590]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor={`${uid}-note`}
                      className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                    >
                      {isSeller
                        ? 'Upgrades, shop dimensions, or timing '
                        : activeMode === 'sanity-check'
                          ? 'Specific question about this listing '
                          : 'Additional notes or must-haves '}
                      <span className="text-[#66605A] font-normal">(optional)</span>
                    </label>
                    <input
                      id={`${uid}-note`}
                      name="note"
                      type="text"
                      maxLength={800}
                      placeholder={
                        activeMode === 'sanity-check'
                          ? 'e.g. Does the HOA allow a shop, or what does sod/fence add?'
                          : config.notePlaceholder
                      }
                      value={note}
                      onChange={(e) => {
                        setNoteEdit(e.target.value)
                        resetSubmissionKey()
                      }}
                      disabled={!ready || status === 'sending'}
                      className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3 py-2.5 font-dm-sans text-sm text-[#1E2426] placeholder:text-[#9A9590]"
                    />
                  </div>
                </div>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="font-dm-sans text-xs sm:text-sm text-[#9B2525] bg-[#FDF2F2] border border-[#E6B8B8] px-3.5 py-2.5 rounded-sm"
              >
                {error}
              </p>
            )}

            {/* Submit CTA & Zero-Lock-In / Zero Call-Center Spam Guarantee */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <button
                type="submit"
                disabled={!ready || status === 'sending'}
                style={{ color: '#FAF7F2' }}
                className="inline-flex items-center justify-center bg-[#151A1C] hover:bg-[#A45F4B] disabled:opacity-60 font-dm-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] px-7 py-4 transition-colors shrink-0 cursor-pointer"
              >
                {submitButtonLabel}
              </button>
              <p className="font-dm-sans text-xs text-[#585A56] leading-relaxed">
                Sent directly to Shirin Abplanalp (BHHS Jacklin Real Estate) — never sold or routed
                to a call center, and asking a question never locks you into an agency contract.
                Prefer direct email?{' '}
                <a href={`mailto:${EMAIL}`} className="text-[#98523E] underline">
                  {EMAIL}
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </aside>
  )
}
