'use client'

import Image from 'next/image'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  AGENT_NAME,
  BROKERAGE_SHORT_NAME,
  EMAIL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import { parseHandPickedPrefill, type HandoffChannel } from '@/lib/agent-handoff'
import {
  BUYING_POSITION_OPTIONS,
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
}

type ExtendedPrefillDetail = HandPickedPrefillDetail & {
  listing?: string
  intent?: ConciergeMode
  timeline?: MoveTimeline
  position?: BuyingPosition
}

export default function HandPickedListCard({
  variant,
  sourcePath,
  defaultArea,
  eyebrowOverride,
  headlineOverride,
  subheadOverride,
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
  const [customChannel, setCustomChannel] = useState<HandoffChannel | null>(null)
  const [hasCardSelectionPrefill, setHasCardSelectionPrefill] = useState(false)
  const [website, setWebsite] = useState('')

  const activeMode: ConciergeMode = isSeller
    ? 'mls-match'
    : (modeEdit ?? urlPrefill.intent ?? 'mls-match')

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
  const hasPrefillNotice =
    hasCardSelectionPrefill || urlPrefill.prefilledFields.length > 0

  const readinessTier = useMemo(
    () => scoreReadinessTier(activeMode, timeline, position, targetListing),
    [activeMode, timeline, position, targetListing],
  )

  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [submittedDossier, setSubmittedDossier] = useState('')
  const [copiedReceipt, setCopiedReceipt] = useState(false)

  const requestIdRef = useRef<string | null>(null)
  const sendingRef = useRef(false)

  useEffect(() => {
    const onCardPrefill = (event: Event) => {
      const detail = (event as CustomEvent<ExtendedPrefillDetail>).detail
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
      if (!isSeller && (parsed.intent === 'sanity-check' || detail.community || detail.listing)) {
        setModeEdit('sanity-check')
      }
      if (parsed.listing) setListingEdit(parsed.listing)
      if (parsed.timeline) setTimelineEdit(parsed.timeline)
      if (parsed.position) setPositionEdit(parsed.position)
      if (parsed.corridor) setCorridorEdit(parsed.corridor)
      if (parsed.note) setNoteEdit(parsed.note)
      setHasCardSelectionPrefill(true)
      setError('')
      requestIdRef.current = null
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    window.addEventListener(HANDPICKED_PREFILL_EVENT, onCardPrefill)
    return () => window.removeEventListener(HANDPICKED_PREFILL_EVENT, onCardPrefill)
  }, [isSeller, variant])

  useEffect(() => {
    return registerWebMcpTools([
      {
        name: 'shirin_fill_mls_match_draft',
        description: `Populate Shirin Abplanalp's visible 2-Tab Buyer's-Side Concierge / Pre-Tour Sanity-Check Dossier (${config.label}) as a human-reviewable draft without submitting. The client confirms their name/email and clicks submit.`,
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
              enum: ['mls-match', 'sanity-check'],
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
              description: 'Client buying readiness position.',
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
          if (!isSeller && parsed.intent) setModeEdit(parsed.intent)
          if (parsed.listing) setListingEdit(parsed.listing)
          if (parsed.selectedChips) setMlsChipsEdit(parsed.selectedChips)
          if (parsed.sanityChips) setSanityChipsEdit(parsed.sanityChips)
          if (parsed.timeline) setTimelineEdit(parsed.timeline)
          if (parsed.position) setPositionEdit(parsed.position)
          if (parsed.budget) setBudgetEdit(parsed.budget)
          if (parsed.corridor) setCorridorEdit(parsed.corridor)
          if (parsed.name) setNameEdit(parsed.name)
          if (parsed.email) setEmailEdit(parsed.email)
          if (parsed.phone) setPhoneEdit(parsed.phone)
          if (parsed.note) setNoteEdit(parsed.note)
          setCustomChannel('webmcp')
          setHasCardSelectionPrefill(true)
          setError('')
          requestIdRef.current = null

          cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })

          const missingRequiredFields: string[] = []
          if (!parsed.name && !name) missingRequiredFields.push('name')
          if (!parsed.email && !email) missingRequiredFields.push('email')

          const payload = {
            status: 'draft_ready_for_human_submit',
            conciergeMode: parsed.intent ?? activeMode,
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
  }, [activeMode, config.label, email, isSeller, name, variant])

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

      const payload = buildHandPickedInquiryPayload({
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
            : 'We could not confirm delivery right now. Please try again or text/call Shirin directly at (208) 660-7468.',
        )
        setStatus('idle')
        return
      }

      setSubmittedDossier(payload.message)
      setReference(result.reference)
      setStatus('accepted')
    } catch {
      setError(
        'We could not confirm delivery right now. Please try again or text/call Shirin directly at (208) 660-7468.',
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
      ? 'Sending Dossier…'
      : isSeller
        ? 'Email Me Closed-Sale Comps ↗'
        : activeMode === 'sanity-check'
          ? 'Email Me the Pre-Tour Sanity Check ↗'
          : 'Email Me the Matching Homes ↗'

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
        {/* 2-Tab Buyer's-Side Concierge Switcher (Buyer Variants Only) */}
        {!isSeller && status !== 'accepted' && (
          <div
            role="tablist"
            aria-label="Buyer's-side concierge mode"
            className="grid grid-cols-1 sm:grid-cols-2 border border-[#D6CEC0] bg-[#F5EFE6] mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'mls-match'}
              onClick={() => {
                setModeEdit('mls-match')
                resetSubmissionKey()
              }}
              style={activeMode === 'mls-match' ? { color: '#FAF7F2' } : undefined}
              className={`px-4 py-3.5 text-left font-dm-sans transition-colors cursor-pointer sm:border-r border-b sm:border-b-0 border-[#D6CEC0] ${
                activeMode === 'mls-match'
                  ? 'bg-[#151A1C] text-[#FAF7F2] shadow-[inset_0_3px_0_#A45F4B]'
                  : 'bg-[#F5EFE6] text-[#3E3934] hover:bg-white'
              }`}
            >
              <span
                style={{ color: activeMode === 'mls-match' ? '#D6B384' : '#A45F4B' }}
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] mb-0.5"
              >
                01 · Custom MLS Search
              </span>
              <span className="block text-xs sm:text-[13.5px] font-semibold leading-snug">
                Pull My Hidden-Remarks MLS List
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'sanity-check'}
              onClick={() => {
                setModeEdit('sanity-check')
                resetSubmissionKey()
              }}
              style={activeMode === 'sanity-check' ? { color: '#FAF7F2' } : undefined}
              className={`px-4 py-3.5 text-left font-dm-sans transition-colors cursor-pointer ${
                activeMode === 'sanity-check'
                  ? 'bg-[#151A1C] text-[#FAF7F2] shadow-[inset_0_3px_0_#C4842A]'
                  : 'bg-[#F5EFE6] text-[#3E3934] hover:bg-white'
              }`}
            >
              <span
                style={{ color: activeMode === 'sanity-check' ? '#D6B384' : '#A45F4B' }}
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] mb-0.5"
              >
                02 · Pre-Tour Sanity Check
              </span>
              <span className="block text-xs sm:text-[13.5px] font-semibold leading-snug">
                Sanity-Check a Zillow Listing or Builder Sheet
              </span>
            </button>
          </div>
        )}

        <h3
          id={`${uid}-heading`}
          className="font-cormorant text-2xl sm:text-[34px] text-[#1E2426] font-normal tracking-[-0.025em] leading-[1.1] mb-2.5"
        >
          {activeMode === 'sanity-check'
            ? 'Want Shirin to Sanity-Check a Specific Listing or Builder Sheet Before You Tour?'
            : (headlineOverride ?? config.headline)}
        </h3>
        <p className="font-dm-sans text-sm sm:text-[15px] text-[#585A56] leading-relaxed mb-6">
          {activeMode === 'sanity-check'
            ? 'Spotted a home on Zillow/Redfin or a new-build flyer? Paste the link, address, MLS #, or community — Shirin will check private Coeur d’Alene MLS agent remarks, CCR/HOA/shop rules, snow/well/septic notes, or true finished builder cost (sod, fence, A/C) before you tour.'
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
            className="space-y-5"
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

            {/* Target Listing / Builder Input (Tab 2 Sanity-Check or Optional Seller Property Address) */}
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

            {/* Step 1: 1-Tap Multi-Select Spec / Sanity-Check Focus Chips */}
            <div>
              <p
                id={`${uid}-chips-label`}
                className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-2.5"
              >
                {activeMode === 'sanity-check'
                  ? '1. Tap What Shirin Should Check Before You Tour'
                  : isSeller
                    ? '1. Tap What You Want Included in Your Valuation Read'
                    : '1. Tap What Needs to Fit (Select Any That Apply)'}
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

            {/* Readiness Pills: Move Window + Buying Position */}
            <div
              className={`grid grid-cols-1 ${isSeller ? '' : 'md:grid-cols-2'} gap-3.5 pt-1`}
            >
              <div>
                <p
                  id={`${uid}-timeline-label`}
                  className="font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#3E3934] mb-1.5"
                >
                  {isSeller ? 'Target Selling Window *' : 'Move Window *'}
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
                        className={`font-dm-sans text-xs py-2 px-2 border text-center transition-colors cursor-pointer ${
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

              {!isSeller && (
                <div>
                  <p
                    id={`${uid}-position-label`}
                    className="font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#3E3934] mb-1.5"
                  >
                    Buying Position
                  </p>
                  <div
                    role="group"
                    aria-labelledby={`${uid}-position-label`}
                    className="grid grid-cols-3 gap-1.5"
                  >
                    {BUYING_POSITION_OPTIONS.map((opt) => {
                      const active = position === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setPositionEdit(opt.value)
                            resetSubmissionKey()
                          }}
                          disabled={!ready || status === 'sending'}
                          style={active ? { color: '#FAF7F2' } : undefined}
                          className={`font-dm-sans text-xs py-2 px-2 border text-center transition-colors cursor-pointer ${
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
              )}
            </div>

            {/* Budget + Preferred Corridor Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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

              <div className="min-w-0">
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
            </div>

            {/* Step 2: Simple Email-First Contact Row */}
            <div className="pt-1 border-t border-[#E8DDD0]">
              <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mt-3 mb-2.5">
                {isSeller
                  ? '2. Where Should Shirin Email Your Closed-Sale Valuation?'
                  : activeMode === 'sanity-check'
                    ? '2. Where Should Shirin Email Your Pre-Tour Sanity Check?'
                    : '2. Where Should Shirin Email Your Matching Listings?'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
              </div>

              <div className="mt-3 min-w-0">
                <label
                  htmlFor={`${uid}-note`}
                  className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                >
                  {isSeller
                    ? 'Upgrades, shop dimensions, or timing context '
                    : activeMode === 'sanity-check'
                      ? 'Specific question about this listing or builder '
                      : 'Rig length, commute, or must-haves '}
                  <span className="text-[#66605A] font-normal">(optional)</span>
                </label>
                <input
                  id={`${uid}-note`}
                  name="note"
                  type="text"
                  maxLength={800}
                  placeholder={
                    activeMode === 'sanity-check'
                      ? 'e.g. Does the HOA allow a detached shop, or what does backyard sod/fencing add?'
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
