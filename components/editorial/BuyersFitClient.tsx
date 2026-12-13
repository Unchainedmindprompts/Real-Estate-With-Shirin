'use client'

import Link from 'next/link'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import {
  BUYER_FIT_BUDGET_OPTIONS,
  BUYER_FIT_LIFESTYLE_OPTIONS,
  BUYER_FIT_SPECIALTY_OPTIONS,
  BUYER_FIT_WINTER_OPTIONS,
  buildBuyerFitDossierPayload,
  evaluateNorthIdahoBuyerFit,
  type BuyerFitBudget,
  type BuyerFitLifestyle,
  type BuyerFitSpecialty,
  type BuyerFitWinter,
} from '@/lib/buyer-fit-scorecard'
import {
  BUYING_POSITION_OPTIONS,
  MOVE_TIMELINE_OPTIONS,
  type BuyingPosition,
  type MoveTimeline,
} from '@/lib/hand-picked-list'
import { isValidEmail, isValidPhone } from '@/lib/inquiry-validation'

export default function BuyersFitClient() {
  const uid = useId()
  const [ready, setReady] = useState(false)
  const mountedAtRef = useRef<number>(0)

  useEffect(() => {
    mountedAtRef.current = Date.now()
    const id = window.setTimeout(() => setReady(true), 0)
    return () => window.clearTimeout(id)
  }, [])

  const [lifestyle, setLifestyle] = useState<BuyerFitLifestyle>('lake-water')
  const [specialty, setSpecialty] = useState<BuyerFitSpecialty>('new-construction')
  const [winter, setWinter] = useState<BuyerFitWinter>('low-snow-prairie')
  const [budget, setBudget] = useState<BuyerFitBudget>('$500K–$700K')
  const [timeline, setTimeline] = useState<MoveTimeline>('3-6-months')
  const [position, setPosition] = useState<BuyingPosition>('cash-preapproved')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [listingOrNote, setListingOrNote] = useState('')
  const [website, setWebsite] = useState('')

  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [submittedReceipt, setSubmittedReceipt] = useState('')
  const [copied, setCopied] = useState(false)

  const requestIdRef = useRef<string | null>(null)
  const sendingRef = useRef(false)

  const fit = useMemo(
    () =>
      evaluateNorthIdahoBuyerFit({
        lifestyle,
        specialty,
        winter,
        budget,
        timeline,
        position,
      }),
    [budget, lifestyle, position, specialty, timeline, winter],
  )

  const resetDraftKey = () => {
    setError('')
    requestIdRef.current = null
    if (status === 'accepted') {
      setStatus('idle')
      setSubmittedReceipt('')
    }
  }

  const handleCopyReceipt = async () => {
    if (!submittedReceipt) return
    try {
      await navigator.clipboard.writeText(submittedReceipt)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3000)
    } catch {
      // Ignore restricted clipboard environments
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sendingRef.current || status === 'accepted') return
    setError('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedPhone = phone.trim()

    if (!trimmedName) {
      setError('Please enter your name so Shirin can address your corridor dossier personally.')
      return
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError('Please enter a valid email address where Shirin can send your matched MLS brief.')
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

      const payload = buildBuyerFitDossierPayload({
        fit,
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        listingOrNote,
        website,
        requestId: currentRequestId,
        sourcePath: '/buyers#fit-finder',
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

      setSubmittedReceipt(payload.message)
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

  return (
    <section className="ed-forest-band" id="fit-finder" aria-labelledby="fit-title">
      <div className="ed-container ed-fit-layout">
        <div>
          <p className="ed-eyebrow ed-eyebrow-light">60-Second Buying-Readiness Scorecard</p>
          <h2
            id="fit-title"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              lineHeight: 1.04,
              letterSpacing: '-0.034em',
              marginTop: '14px',
              color: '#FAF7F2',
            }}
          >
            Find your{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--bronze-light)' }}>
              North Idaho fit.
            </em>
          </h2>
          <p
            style={{
              marginTop: '16px',
              fontSize: '15.5px',
              lineHeight: 1.74,
              color: 'rgba(250,247,242,0.82)',
              maxWidth: '540px',
            }}
          >
            Tap five physical-geography, garage/build, snow-zone, budget, and timing inputs for an
            instant corridor match — then send your compiled scorecard straight to Shirin without
            re-typing a single answer.
          </p>

          <div
            style={{
              marginTop: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {/* 1. Daily Geography & Route Priority */}
            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze-light)',
                  marginBottom: '10px',
                }}
              >
                1. Daily Geography &amp; Route Priority
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {BUYER_FIT_LIFESTYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={lifestyle === opt.value}
                    className={`ed-fit-chip${lifestyle === opt.value ? ' is-active' : ''}`}
                    onClick={() => {
                      setLifestyle(opt.value)
                      resetDraftKey()
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Home, Shop or Build Specialty */}
            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze-light)',
                  marginBottom: '10px',
                }}
              >
                2. Property, Garage or Build Specialty
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {BUYER_FIT_SPECIALTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={specialty === opt.value}
                    className={`ed-fit-chip${specialty === opt.value ? ' is-active' : ''}`}
                    onClick={() => {
                      setSpecialty(opt.value)
                      resetDraftKey()
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Snowfall & Winter Plowing Posture */}
            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze-light)',
                  marginBottom: '10px',
                }}
              >
                3. Winter Snowfall &amp; Plowing Preference
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {BUYER_FIT_WINTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={winter === opt.value}
                    className={`ed-fit-chip${winter === opt.value ? ' is-active' : ''}`}
                    onClick={() => {
                      setWinter(opt.value)
                      resetDraftKey()
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Target Budget Band */}
            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze-light)',
                  marginBottom: '10px',
                }}
              >
                4. Target Budget Range
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {BUYER_FIT_BUDGET_OPTIONS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={budget === val}
                    className={`ed-fit-chip${budget === val ? ' is-active' : ''}`}
                    onClick={() => {
                      setBudget(val)
                      resetDraftKey()
                    }}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Move Window & Buying Position */}
            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze-light)',
                  marginBottom: '10px',
                }}
              >
                5. Move Window &amp; Buying Position
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px', marginBottom: '10px' }}>
                {MOVE_TIMELINE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={timeline === opt.value}
                    className={`ed-fit-chip${timeline === opt.value ? ' is-active' : ''}`}
                    onClick={() => {
                      setTimeline(opt.value)
                      resetDraftKey()
                    }}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {BUYING_POSITION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={position === opt.value}
                    className={`ed-fit-chip${position === opt.value ? ' is-active' : ''}`}
                    onClick={() => {
                      setPosition(opt.value)
                      resetDraftKey()
                    }}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Matched Corridor & Inline Buyer Readiness Dossier Panel */}
        <aside className="ed-fit-result" aria-live="polite">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <p
              style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--bronze)',
              }}
            >
              Your Matched North Idaho Corridors
            </p>
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '4px 10px',
                background: '#151A1C',
                color: '#D6B384',
              }}
            >
              {fit.readinessTier}
            </span>
          </div>

          <h3
            style={{
              fontSize: 'clamp(28px, 2.7vw, 40px)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              marginTop: '10px',
              color: 'var(--pine)',
            }}
          >
            {fit.fitHeadline}
          </h3>
          <p
            style={{
              marginTop: '12px',
              fontSize: '14.5px',
              lineHeight: 1.7,
              color: 'var(--ink-muted)',
            }}
          >
            {fit.fitRationale}
          </p>

          <dl
            style={{
              marginTop: '18px',
              padding: '16px 0',
              borderTop: '1px solid var(--hairline)',
              borderBottom: '1px solid var(--hairline)',
              display: 'flex',
              flexDirection: 'column',
              gap: '11px',
              fontSize: '13px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px' }}>
              <dt style={{ color: 'var(--ink-muted)', flexShrink: 0 }}>Primary Band</dt>
              <dd style={{ fontWeight: 600, color: 'var(--pine)', textAlign: 'right' }}>
                {fit.primaryCorridor.priceBand}
              </dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px' }}>
              <dt style={{ color: 'var(--ink-muted)', flexShrink: 0 }}>Winter Reality</dt>
              <dd style={{ fontWeight: 500, color: 'var(--pine)', textAlign: 'right' }}>
                {fit.primaryCorridor.snowfallReality}
              </dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px' }}>
              <dt style={{ color: 'var(--ink-muted)', flexShrink: 0 }}>Spokane / GEG</dt>
              <dd style={{ fontWeight: 500, color: 'var(--pine)', textAlign: 'right' }}>
                {fit.primaryCorridor.spokaneDriveTime}
              </dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px' }}>
              <dt style={{ color: 'var(--ink-muted)', flexShrink: 0 }}>Directory Focus</dt>
              <dd style={{ fontWeight: 500, color: 'var(--pine)', textAlign: 'right' }}>
                {fit.recommendedDirectory.highlight}
              </dd>
            </div>
          </dl>

          <div
            style={{
              marginTop: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              flexWrap: 'wrap',
            }}
          >
            <Link className="ed-link-underlined" href={fit.recommendedDirectory.href}>
              {fit.recommendedDirectory.label} <span aria-hidden="true">→</span>
            </Link>
            <Link className="ed-link-underlined" href={fit.primaryCorridor.guideHref}>
              {fit.primaryCorridor.guideLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Inline Buyer Readiness Dossier Form */}
          <div
            style={{
              marginTop: '22px',
              paddingTop: '20px',
              borderTop: '1px solid var(--hairline)',
            }}
          >
            {status === 'accepted' ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: '20px',
                  background: '#151A1C',
                  color: '#FAF7F2',
                  borderTop: '3px solid #A45F4B',
                }}
              >
                <p
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#D6B384',
                    marginBottom: '6px',
                  }}
                >
                  Scorecard Dossier Delivered · {fit.readinessTier}
                </p>
                <p
                  className="font-cormorant"
                  style={{ fontSize: '26px', lineHeight: 1.15, color: '#FAF7F2', marginBottom: '8px' }}
                >
                  Shirin has your 5-point North Idaho scorecard.
                </p>
                <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#D6D0C7', marginBottom: '14px' }}>
                  {fit.nextStepNote} Confirmation sent for{' '}
                  <strong style={{ color: '#FAF7F2' }}>{email.trim()}</strong> (Ref: {reference}).
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    style={{
                      padding: '10px 16px',
                      background: '#D6B384',
                      color: '#151A1C',
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.13em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {copied ? '✓ Scorecard Receipt Copied' : 'Copy My Scorecard Receipt'}
                  </button>
                  <a
                    href={PHONE_HREF}
                    style={{ fontSize: '12px', color: '#D6B384', textDecoration: 'underline' }}
                  >
                    Text / Call {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            ) : (
              <form
                method="post"
                action="/api/contact"
                onSubmit={handleSubmit}
                noValidate
                aria-busy={status === 'sending'}
              >
                <p
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--pine)',
                    marginBottom: '6px',
                  }}
                >
                  Email Me Active MLS Matches for This Scorecard
                </p>
                <p
                  style={{
                    fontSize: '12.5px',
                    lineHeight: 1.6,
                    color: 'var(--ink-muted)',
                    marginBottom: '14px',
                  }}
                >
                  {fit.nextStepNote}
                </p>

                {/* Off-screen honeypot */}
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
                  <label htmlFor={`${uid}-website`}>Leave empty</label>
                  <input
                    id={`${uid}-website`}
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    maxLength={200}
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '10px',
                    marginBottom: '10px',
                  }}
                >
                  <div>
                    <label
                      htmlFor={`${uid}-name`}
                      style={{
                        display: 'block',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: 'var(--pine)',
                        marginBottom: '4px',
                      }}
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
                        setError('')
                        requestIdRef.current = null
                      }}
                      disabled={!ready || status === 'sending'}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        fontSize: '13.5px',
                        background: '#FFFFFF',
                        border: '1px solid #D6CEC0',
                        color: '#1E2426',
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-email`}
                      style={{
                        display: 'block',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: 'var(--pine)',
                        marginBottom: '4px',
                      }}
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
                        setError('')
                        requestIdRef.current = null
                      }}
                      disabled={!ready || status === 'sending'}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        fontSize: '13.5px',
                        background: '#FFFFFF',
                        border: '1px solid #D6CEC0',
                        color: '#1E2426',
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <label
                    htmlFor={`${uid}-phone`}
                    style={{
                      display: 'block',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: 'var(--pine)',
                      marginBottom: '4px',
                    }}
                  >
                    Phone{' '}
                    <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>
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
                      setPhone(e.target.value)
                      setError('')
                      requestIdRef.current = null
                    }}
                    disabled={!ready || status === 'sending'}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      fontSize: '13.5px',
                      background: '#FFFFFF',
                      border: '1px solid #D6CEC0',
                      color: '#1E2426',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label
                    htmlFor={`${uid}-note`}
                    style={{
                      display: 'block',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: 'var(--pine)',
                      marginBottom: '4px',
                    }}
                  >
                    Zillow/Builder Link to Sanity-Check or Must-Have Note{' '}
                    <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>(optional)</span>
                  </label>
                  <input
                    id={`${uid}-note`}
                    name="listingOrNote"
                    type="text"
                    maxLength={800}
                    placeholder="Paste a Zillow/builder link, rig length, or specific question…"
                    value={listingOrNote}
                    onChange={(e) => {
                      setListingOrNote(e.target.value)
                      setError('')
                      requestIdRef.current = null
                    }}
                    disabled={!ready || status === 'sending'}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      fontSize: '13.5px',
                      background: '#FFFFFF',
                      border: '1px solid #D6CEC0',
                      color: '#1E2426',
                    }}
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    style={{
                      marginBottom: '12px',
                      padding: '9px 12px',
                      fontSize: '12.5px',
                      color: '#9B2525',
                      background: '#FDF2F2',
                      border: '1px solid #E6B8B8',
                    }}
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="ed-btn-pine"
                  disabled={!ready || status === 'sending'}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {status === 'sending'
                    ? 'Sending Scorecard Dossier…'
                    : 'Send My North Idaho Scorecard to Shirin ↗'}
                </button>

                <p
                  style={{
                    marginTop: '10px',
                    fontSize: '11.5px',
                    lineHeight: 1.55,
                    color: 'var(--ink-muted)',
                  }}
                >
                  Sent directly to Shirin Abplanalp (BHHS Jacklin Real Estate) — never sold or
                  routed to a call center, and asking a question never locks you into an agency
                  contract. Direct email:{' '}
                  <a
                    href={`mailto:${EMAIL}`}
                    style={{ color: 'var(--copper)', textDecoration: 'underline' }}
                  >
                    {EMAIL}
                  </a>
                </p>
              </form>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
