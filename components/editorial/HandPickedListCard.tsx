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
      style={{ borderTop: '3px solid #A45F4B' }}
      className="my-10 w-full min-w-0 box-border border border-[#1E2426]/16 bg-[#FAF7F2] shadow-[0_24px_54px_-22px_rgba(12,16,18,0.28)] overflow-hidden"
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
        <h3
          id={`${uid}-heading`}
          className="font-cormorant text-2xl sm:text-[34px] text-[#1E2426] font-normal tracking-[-0.025em] leading-[1.1] mb-2.5"
        >
          {headlineOverride ?? config.headline}
        </h3>
        <p className="font-dm-sans text-sm sm:text-[15px] text-[#585A56] leading-relaxed mb-6">
          {subheadOverride ?? config.subhead}
        </p>

        {status === 'accepted' ? (
          <div
            role="status"
            aria-live="polite"
            style={{ borderTop: '3px solid #A45F4B' }}
            className="p-6 bg-[#151A1C] text-[#FAF7F2] border border-[#C5A273]/45"
          >
            <p
              style={{ color: '#D6B384' }}
              className="font-dm-sans text-xs font-semibold uppercase tracking-[0.16em] mb-2"
            >
              Personal MLS Pull Queued · Confirmed
            </p>
            <p
              style={{ color: '#FAF7F2' }}
              className="font-cormorant text-2xl sm:text-3xl font-normal mb-2"
            >
              Thank you, {firstName} — Shirin received your criteria.
            </p>
            <p className="font-dm-sans text-sm text-[#D6D0C7] leading-relaxed mb-4">
              Shirin is personally pulling the active Coeur d’Alene MLS sheets (including untagged
              remark matches and current builder addenda) for{' '}
              <strong className="text-[#FAF7F2]">{corridor}</strong> in the{' '}
              <strong className="text-[#FAF7F2]">{budget}</strong> range and will email them
              directly to <strong className="text-[#FAF7F2]">{email.trim()}</strong> within 1
              business day.
            </p>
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
                      setEmail(e.target.value)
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
                    className="w-full min-w-0 bg-white border border-[#D6CEC0] focus:border-[#A45F4B] focus:outline-none px-3 py-2.5 font-dm-sans text-sm text-[#1E2426] placeholder:text-[#9A9590]"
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

            {/* Submit CTA & Zero-Spam Guarantee */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <button
                type="submit"
                disabled={!ready || status === 'sending'}
                style={{ color: '#FAF7F2' }}
                className="inline-flex items-center justify-center bg-[#151A1C] hover:bg-[#A45F4B] disabled:opacity-60 font-dm-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] px-7 py-4 transition-colors shrink-0 cursor-pointer"
              >
                {status === 'sending' ? 'Sending Request…' : 'Email Me the Matching Homes ↗'}
              </button>
              <p className="font-dm-sans text-xs text-[#585A56] leading-relaxed">
                Personally pulled by Shirin within 1 business day — zero robo-calls, zero automated
                drip spam, and never shared. Prefer email directly?{' '}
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
