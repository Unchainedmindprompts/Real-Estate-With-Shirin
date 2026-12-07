'use client'

import Image from 'next/image'
import { useEffect, useId, useRef, useState } from 'react'
import {
  AGENT_NAME,
  BROKERAGE_SHORT_NAME,
  EMAIL,
  LICENSE_SHORT_LABEL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business'
import {
  buildHandPickedInquiryPayload,
  HAND_PICKED_BUDGETS,
  HAND_PICKED_CONFIGS,
  HAND_PICKED_CORRIDORS,
  normalizeCorridor,
  type HandPickedVariant,
} from '@/lib/hand-picked-list'
import { isValidEmail, isValidPhone } from '@/lib/inquiry-validation'

export interface HandPickedListCardProps {
  variant: HandPickedVariant
  sourcePath: string
  defaultArea?: string
  eyebrowOverride?: string
  headlineOverride?: string
  subheadOverride?: string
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

  const [ready, setReady] = useState(false)
  const mountedAtRef = useRef<number>(0)
  useEffect(() => {
    mountedAtRef.current = Date.now()
    setReady(true)
  }, [])

  const [selectedChips, setSelectedChips] = useState<string[]>([config.chips[0]])
  const [budget, setBudget] = useState<string>(config.defaultBudget)
  const [corridor, setCorridor] = useState<string>(() => normalizeCorridor(defaultArea))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [website, setWebsite] = useState('')

  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')

  const requestIdRef = useRef<string | null>(null)
  const sendingRef = useRef(false)

  const toggleChip = (chip: string) => {
    if (status === 'sending' || status === 'accepted') return
    setError('')
    requestIdRef.current = null
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip],
    )
  }

  const resetSubmissionKey = () => {
    setError('')
    requestIdRef.current = null
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sendingRef.current || status === 'accepted') return
    setError('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedPhone = phone.trim()

    if (!trimmedName) {
      setError('Please enter your name so Shirin knows who to address the list to.')
      return
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError('Please enter a valid email address where Shirin can send your MLS match list.')
      return
    }
    if (trimmedPhone && !isValidPhone(trimmedPhone)) {
      setError(
        'Please check your phone number format (7–15 digits) or leave phone blank for email-only delivery.',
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
        selectedChips,
        budget,
        corridor,
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        note,
        website,
        requestId: currentRequestId,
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

  return (
    <aside
      aria-labelledby={`${uid}-heading`}
      className="my-10 w-full min-w-0 box-border rounded-sm border-2 border-[#C4842A]/55 bg-[#FAF7F1] shadow-[0_12px_34px_rgba(20,35,27,0.08)] overflow-hidden"
    >
      {/* Advisor Header Strip */}
      <div className="bg-[#14231B] px-5 sm:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3.5">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-[#C4842A]/65 bg-[#1C1A17]">
            <Image
              src="/images/shirin-portrait-2026.png"
              alt="Shirin Abplanalp, licensed REALTOR and SRES at BHHS Jacklin Real Estate"
              fill
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p className="font-dm-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E2B872] truncate">
              {eyebrowOverride ?? config.eyebrow}
            </p>
            <p className="font-cormorant text-xl sm:text-[22px] text-[#FAF7F1] font-semibold leading-tight mt-0.5">
              {AGENT_NAME} <span className="text-[#E2B872] font-normal">· REALTOR®, SRES®</span>
            </p>
            <p className="font-dm-sans text-xs text-[#C4BDB4] truncate">
              {BROKERAGE_SHORT_NAME} · ID {LICENSE_SHORT_LABEL.replace(/^Idaho\s+/i, '')}
            </p>
          </div>
        </div>

        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-1.5 font-dm-sans text-xs font-semibold text-[#FAF7F1] bg-white/10 hover:bg-white/15 border border-[#E2B872]/45 px-3.5 py-2 rounded-sm transition-colors shrink-0"
        >
          <span>Call / Text {PHONE_DISPLAY}</span>
        </a>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-7">
        <h3
          id={`${uid}-heading`}
          className="font-cormorant text-2xl sm:text-[31px] text-[#1C1A17] font-semibold leading-[1.14] mb-2.5"
        >
          {headlineOverride ?? config.headline}
        </h3>
        <p className="font-dm-sans text-sm sm:text-[15px] text-[#5C5650] leading-relaxed mb-6">
          {subheadOverride ?? config.subhead}
        </p>

        {status === 'accepted' ? (
          <div
            role="status"
            aria-live="polite"
            className="p-6 bg-[#14231B] text-[#FAF7F1] rounded-sm border border-[#C4842A]/60"
          >
            <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#E2B872] mb-2">
              Personal MLS Pull Queued · Confirmed
            </p>
            <p className="font-cormorant text-2xl sm:text-3xl font-semibold text-[#FAF7F1] mb-2">
              Thank you, {firstName} — Shirin received your criteria.
            </p>
            <p className="font-dm-sans text-sm text-[#D6D0C7] leading-relaxed mb-4">
              Shirin is personally pulling the active Coeur d’Alene MLS sheets (including untagged
              remark matches and current builder addenda) for{' '}
              <strong className="text-[#FAF7F1]">{corridor}</strong> in the{' '}
              <strong className="text-[#FAF7F1]">{budget}</strong> range and will email them
              directly to <strong className="text-[#FAF7F1]">{email.trim()}</strong> within 1
              business day.
            </p>
            <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs font-dm-sans text-[#9AA3AF]">
              <span>Confirmation Ref: {reference}</span>
              <span>
                Urgent showing question? Text{' '}
                <a href={PHONE_HREF} className="text-[#E2B872] underline">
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

            {/* Step 1: 1-Tap Multi-Select Spec Chips */}
            <div>
              <p
                id={`${uid}-chips-label`}
                className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mb-2.5"
              >
                1. Tap What Needs to Fit (Select Any That Apply)
              </p>
              <div
                role="group"
                aria-labelledby={`${uid}-chips-label`}
                className="flex flex-wrap gap-2"
              >
                {config.chips.map((chip) => {
                  const active = selectedChips.includes(chip)
                  return (
                    <button
                      key={chip}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleChip(chip)}
                      disabled={!ready || status === 'sending'}
                      className={`font-dm-sans text-xs sm:text-[13px] leading-snug px-3.5 py-2 rounded-sm border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#14231B] border-[#14231B] text-[#FAF7F1] font-semibold'
                          : 'bg-white border-[#D8CCB8] text-[#3E3934] hover:border-[#8B5416]'
                      }`}
                    >
                      <span aria-hidden="true" className="mr-1.5 text-[#C4842A]">
                        {active ? '✓' : '+'}
                      </span>
                      {chip}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Budget + Preferred Corridor Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="min-w-0">
                <label
                  htmlFor={`${uid}-budget`}
                  className="block font-dm-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#3E3934] mb-1.5"
                >
                  Target Budget
                </label>
                <select
                  id={`${uid}-budget`}
                  name="budget"
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value)
                    resetSubmissionKey()
                  }}
                  disabled={!ready || status === 'sending'}
                  className="w-full min-w-0 bg-white border border-[#D8CCB8] focus:border-[#14231B] focus:outline-none rounded-sm px-3.5 py-2.5 font-dm-sans text-sm text-[#1C1A17]"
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
                  Preferred Corridor
                </label>
                <select
                  id={`${uid}-corridor`}
                  name="corridor"
                  value={corridor}
                  onChange={(e) => {
                    setCorridor(e.target.value)
                    resetSubmissionKey()
                  }}
                  disabled={!ready || status === 'sending'}
                  className="w-full min-w-0 bg-white border border-[#D8CCB8] focus:border-[#14231B] focus:outline-none rounded-sm px-3.5 py-2.5 font-dm-sans text-sm text-[#1C1A17]"
                >
                  {HAND_PICKED_CORRIDORS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Simple Contact Row */}
            <div className="pt-1 border-t border-[#E8DDD0]">
              <p className="font-dm-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#1C1A17] mt-3 mb-2.5">
                2. Where Should Shirin Send Your Matching Listings?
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
                      setName(e.target.value)
                      resetSubmissionKey()
                    }}
                    disabled={!ready || status === 'sending'}
                    className="w-full min-w-0 bg-white border border-[#D8CCB8] focus:border-[#14231B] focus:outline-none rounded-sm px-3 py-2.5 font-dm-sans text-sm text-[#1C1A17] placeholder:text-[#9A9590]"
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
                      setEmail(e.target.value)
                      resetSubmissionKey()
                    }}
                    disabled={!ready || status === 'sending'}
                    className="w-full min-w-0 bg-white border border-[#D8CCB8] focus:border-[#14231B] focus:outline-none rounded-sm px-3 py-2.5 font-dm-sans text-sm text-[#1C1A17] placeholder:text-[#9A9590]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor={`${uid}-phone`}
                    className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                  >
                    Phone <span className="text-[#66605A] font-normal">(optional — for text)</span>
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
                      setPhone(e.target.value)
                      resetSubmissionKey()
                    }}
                    disabled={!ready || status === 'sending'}
                    className="w-full min-w-0 bg-white border border-[#D8CCB8] focus:border-[#14231B] focus:outline-none rounded-sm px-3 py-2.5 font-dm-sans text-sm text-[#1C1A17] placeholder:text-[#9A9590]"
                  />
                </div>
              </div>

              <div className="mt-3 min-w-0">
                <label
                  htmlFor={`${uid}-note`}
                  className="block font-dm-sans text-xs font-medium text-[#3E3934] mb-1"
                >
                  Rig length, timeline, or must-haves{' '}
                  <span className="text-[#66605A] font-normal">(optional)</span>
                </label>
                <input
                  id={`${uid}-note`}
                  name="note"
                  type="text"
                  maxLength={800}
                  placeholder={config.notePlaceholder}
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value)
                    resetSubmissionKey()
                  }}
                  disabled={!ready || status === 'sending'}
                  className="w-full min-w-0 bg-white border border-[#D8CCB8] focus:border-[#14231B] focus:outline-none rounded-sm px-3 py-2.5 font-dm-sans text-sm text-[#1C1A17] placeholder:text-[#9A9590]"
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

            {/* Submit CTA & Zero-Spam Guarantee */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <button
                type="submit"
                disabled={!ready || status === 'sending'}
                className="inline-flex items-center justify-center bg-[#14231B] hover:bg-[#1E3529] disabled:opacity-60 text-[#FAF7F1] font-dm-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.13em] px-6 py-3.5 rounded-sm transition-colors shrink-0 cursor-pointer"
              >
                {status === 'sending' ? 'Sending Request…' : 'Email Me the Matching Homes ↗'}
              </button>
              <p className="font-dm-sans text-xs text-[#66605A] leading-relaxed">
                Personally pulled by Shirin within 1 business day — zero robo-calls, zero automated
                drip spam, and never shared. Prefer email directly?{' '}
                <a href={`mailto:${EMAIL}`} className="text-[#8B5416] underline">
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
