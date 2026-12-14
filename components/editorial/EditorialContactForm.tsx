'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { EMAIL, PHONE, PHONE_DISPLAY } from '@/lib/business'
import { parseContactPrefill, type HandoffChannel } from '@/lib/handoff-prefill'
import { hasValidContactMethod } from '@/lib/inquiry-validation'
import { registerWebMcpTools, useUrlSearch } from '@/components/WebMcpBridge'

const TIME_SLOTS = [
  'Morning (9am–12pm PT)',
  'Midday (12pm–3pm PT)',
  'Late Afternoon (3pm–6pm PT)',
  'Weekend',
]

export default function EditorialContactForm() {
  const urlSearch = useUrlSearch()
  const urlPrefill = useMemo(() => parseContactPrefill(urlSearch), [urlSearch])

  const [ready, setReady] = useState(false)
  const mountedAtRef = useRef<number>(0)
  const formRef = useRef<HTMLFormElement | null>(null)

  useEffect(() => {
    mountedAtRef.current = Date.now()
    const id = window.setTimeout(() => setReady(true), 0)
    return () => window.clearTimeout(id)
  }, [])

  const [modeEdit, setModeEdit] = useState<'message' | 'call' | null>(null)
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0])
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [webMcpActive, setWebMcpActive] = useState(false)
  const requestId = useRef<string | null>(null)
  const sending = useRef(false)

  const [edits, setEdits] = useState<{
    name?: string
    email?: string
    phone?: string
    helpType?: string
    message?: string
    website: string
  }>({ website: '' })

  const mode = modeEdit ?? urlPrefill.mode
  const formData = {
    name: edits.name ?? urlPrefill.name,
    email: edits.email ?? urlPrefill.email,
    phone: edits.phone ?? urlPrefill.phone,
    helpType: edits.helpType ?? urlPrefill.helpType,
    message: edits.message ?? urlPrefill.message,
    website: edits.website,
  }
  const viaChannel: HandoffChannel = webMcpActive ? 'webmcp' : urlPrefill.via
  const hasPrefillDraft = webMcpActive || urlPrefill.prefilledFields.length > 0
  const latestFormRef = useRef(formData)
  useEffect(() => {
    latestFormRef.current = formData
  })

  useEffect(() => {
    return registerWebMcpTools([
      {
        name: 'shirin_fill_contact_draft',
        description:
          'Populate Shirin Abplanalp visible Contact / 15-Minute Relocation Call form on /contact as a human-reviewable draft without submitting. The client reviews and clicks submit.',
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: 'object',
          properties: {
            mode: {
              type: 'string',
              enum: ['message', 'call'],
              description: 'Choose "call" for a 15-Minute Call or "message" for a written inquiry.',
            },
            name: { type: 'string', description: 'Client full name.' },
            email: { type: 'string', description: 'Client email address.' },
            phone: { type: 'string', description: 'Client phone number.' },
            helpType: {
              type: 'string',
              enum: ['Buying', 'Selling', 'Relocating', 'Just Exploring'],
            },
            city: {
              type: 'string',
              description: 'Optional target North Idaho city or corridor.',
            },
            budget: {
              type: 'string',
              description: 'Optional target budget band (e.g. $500K-$700K).',
            },
            listing: {
              type: 'string',
              description: 'Optional Zillow/Redfin URL, MLS #, or street address.',
            },
            community: {
              type: 'string',
              description: 'Optional subdivision or property for Visit #1 pre-visit cost check.',
            },
            builder: { type: 'string', description: 'Optional builder name.' },
            message: {
              type: 'string',
              description: 'Timeline, target North Idaho towns, or specific questions.',
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const params = new URLSearchParams()
          for (const key of [
            'mode',
            'name',
            'email',
            'phone',
            'helpType',
            'city',
            'budget',
            'listing',
            'community',
            'builder',
            'message',
          ] as const) {
            const val = args[key]
            if (typeof val === 'string' && val.trim()) {
              params.set(key, val)
            }
          }
          const parsed = parseContactPrefill(params)
          if (args.mode === 'call' || args.mode === 'message') {
            setModeEdit(args.mode)
          }
          setEdits((prev) => ({
            ...prev,
            ...(parsed.name ? { name: parsed.name } : {}),
            ...(parsed.email ? { email: parsed.email } : {}),
            ...(parsed.phone ? { phone: parsed.phone } : {}),
            ...(parsed.helpType ? { helpType: parsed.helpType } : {}),
            ...(parsed.message ? { message: parsed.message } : {}),
          }))
          setWebMcpActive(true)
          setError('')
          setStatus('idle')
          requestId.current = null

          formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })

          const currentForm = latestFormRef.current
          const missingRequiredFields: string[] = []
          if (!parsed.name && !currentForm.name) missingRequiredFields.push('name')
          if (!parsed.helpType && !currentForm.helpType) missingRequiredFields.push('helpType')
          if (
            !parsed.email &&
            !currentForm.email &&
            !parsed.phone &&
            !currentForm.phone
          ) {
            missingRequiredFields.push('email_or_phone')
          }

          const payload = {
            status: 'draft_ready_for_human_submit',
            populatedFields: parsed.prefilledFields,
            missingRequiredFields,
            requiresHumanSubmit: true,
            message:
              'Draft fields are now visible on screen. Ask the client to review and click submit.',
          }
          return {
            content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
            structuredContent: payload,
          }
        },
      },
    ])
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setEdits((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
    setStatus('idle')
    requestId.current = null
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending.current || status === 'accepted') return
    setError('')

    if (!formData.name.trim() || !formData.helpType) {
      setError('Please enter your name and select how Shirin can help.')
      return
    }

    if (!hasValidContactMethod({ email: formData.email, phone: formData.phone })) {
      setError(
        mode === 'call'
          ? 'Please enter a valid phone number (or email address) so Shirin can reach you.'
          : 'Please enter a valid phone number or email address so Shirin can reply.',
      )
      return
    }

    sending.current = true
    setStatus('sending')
    try {
      requestId.current ??= crypto.randomUUID()
      const currentRequestId = requestId.current
      const channelNote =
        viaChannel !== 'direct'
          ? `[Handoff: ${viaChannel === 'webmcp' ? 'WebMCP browser draft' : 'Agent-prefilled link'}]\n`
          : ''
      const compiledMessage = (
        mode === 'call'
          ? `${channelNote}[15-Minute Relocation Call Request — Preferred Time: ${preferredTime}]\n\n${formData.message}`
          : `${channelNote}${formData.message}`
      ).slice(0, 5000)

      const elapsedMs = mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 0
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Elapsed-Ms': String(elapsedMs),
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          helpType: formData.helpType,
          message: compiledMessage,
          website: formData.website,
          requestId: currentRequestId,
        }),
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
            : 'We could not confirm your inquiry was accepted. Please try again or use the email or phone link on this page.',
        )
        setStatus('idle')
        return
      }
      setReference(result.reference)
      setStatus('accepted')
    } catch {
      setError(
        'We could not confirm your inquiry was accepted. Please try again or use the email or phone link on this page.',
      )
      setStatus('idle')
    } finally {
      sending.current = false
    }
  }

  return (
    <div
      style={{
        background: 'var(--alabaster-card)',
        border: '1px solid var(--hairline)',
        padding: '40px 38px',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          border: '1px solid var(--hairline)',
          marginBottom: hasPrefillDraft ? '18px' : '32px',
        }}
        role="tablist"
        aria-label="Inquiry mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'message'}
          onClick={() => setModeEdit('message')}
          style={{
            padding: '14px 16px',
            fontSize: '11px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            borderRight: '1px solid var(--hairline)',
            background: mode === 'message' ? 'var(--pine)' : 'var(--alabaster)',
            color: mode === 'message' ? 'var(--alabaster)' : 'var(--ink-muted)',
          }}
        >
          Send a Message
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'call'}
          onClick={() => setModeEdit('call')}
          style={{
            padding: '14px 16px',
            fontSize: '11px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            background: mode === 'call' ? 'var(--pine)' : 'var(--alabaster)',
            color: mode === 'call' ? 'var(--alabaster)' : 'var(--ink-muted)',
          }}
        >
          Request a 15-Min Call
        </button>
      </div>

      {hasPrefillDraft && status !== 'accepted' && (
        <p
          role="status"
          style={{
            marginBottom: '24px',
            paddingLeft: '12px',
            borderLeft: '3px solid var(--bronze)',
            fontSize: '13px',
            lineHeight: 1.55,
            color: 'var(--pine)',
          }}
        >
          Draft details pre-filled — review or edit anything below before sending directly to
          Shirin.
        </p>
      )}

      <form
        ref={formRef}
        method="post"
        action="/api/contact"
        onSubmit={handleSubmit}
        noValidate
        className="ed-form-grid"
        aria-busy={status === 'sending'}
      >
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
          <label htmlFor="ed-contact-website">Leave this field empty</label>
          <input
            id="ed-contact-website"
            name="website"
            type="text"
            autoComplete="off"
            tabIndex={-1}
            value={formData.website}
            onChange={handleChange}
            maxLength={200}
          />
        </div>

        <div className="ed-field">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            disabled={!ready || status === 'sending' || status === 'accepted'}
          />
        </div>

        <div className="ed-field">
          <label htmlFor="phone">{mode === 'call' ? 'Phone (or Email) *' : 'Phone'}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={formData.phone}
            onChange={handleChange}
            placeholder="(208) 555-0199"
            disabled={!ready || status === 'sending' || status === 'accepted'}
          />
        </div>

        <div className="ed-field">
          <label htmlFor="email">{mode === 'call' ? 'Email (optional)' : 'Email (or Phone) *'}</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={formData.email}
            onChange={handleChange}
            placeholder="name@domain.com"
            disabled={!ready || status === 'sending' || status === 'accepted'}
          />
        </div>

        <div className="ed-field">
          <label htmlFor="helpType">How Can I Help? *</label>
          <select
            id="helpType"
            name="helpType"
            required
            value={formData.helpType}
            onChange={handleChange}
            disabled={!ready || status === 'sending' || status === 'accepted'}
          >
            <option value="">Select one…</option>
            <option value="Buying">Buying</option>
            <option value="Selling">Selling</option>
            <option value="Relocating">Relocating</option>
            <option value="Just Exploring">Just Exploring</option>
          </select>
        </div>

        {mode === 'call' && (
          <div className="ed-field is-full">
            <label>Preferred Time of Day (Pacific Time)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              {TIME_SLOTS.map((slot) => {
                const active = preferredTime === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredTime(slot)}
                    style={{
                      padding: '9px 14px',
                      fontSize: '11px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      border: '1px solid',
                      borderColor: active ? 'var(--forest)' : 'var(--hairline)',
                      background: active ? 'var(--forest)' : 'var(--alabaster)',
                      color: active ? 'var(--alabaster)' : 'var(--pine)',
                    }}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="ed-field is-full">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={5000}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me a little about your timeline, target towns, or any questions on your mind…"
            disabled={!ready || status === 'sending' || status === 'accepted'}
            style={{ resize: 'vertical' }}
          />
        </div>

        {error && (
          <p role="alert" className="ed-field is-full" style={{ color: '#9B2525', fontSize: '14px' }}>
            {error}
          </p>
        )}

        {status === 'accepted' && (
          <div
            role="status"
            className="ed-field is-full"
            style={{ color: 'var(--forest)', fontSize: '14px', lineHeight: 1.65 }}
          >
            <p>Your inquiry was accepted for delivery to Shirin. Thank you for reaching out.</p>
            <p style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>Reference: {reference}</p>
          </div>
        )}

        <div
          className="ed-field is-full"
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginTop: '4px',
          }}
        >
          <button
            type="submit"
            className="ed-btn-pine"
            disabled={!ready || status === 'sending' || status === 'accepted'}
          >
            {status === 'sending'
              ? 'Sending…'
              : status === 'accepted'
                ? 'Inquiry Accepted'
                : mode === 'call'
                  ? 'Request 15-Min Call ↗'
                  : 'Send Inquiry ↗'}
          </button>
          <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
            Or call{' '}
            <a href={`tel:${PHONE}`} style={{ textDecoration: 'underline', color: 'var(--pine)' }}>
              {PHONE_DISPLAY}
            </a>{' '}
            ·{' '}
            <a
              href={`mailto:${EMAIL}`}
              style={{ textDecoration: 'underline', color: 'var(--pine)' }}
            >
              {EMAIL}
            </a>
          </span>
        </div>
      </form>
    </div>
  )
}
