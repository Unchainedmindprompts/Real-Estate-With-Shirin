'use client'

import { useEffect, useRef, useState } from 'react'
import { PHONE_DISPLAY } from '@/lib/business'
import { hasValidContactMethod } from '@/lib/inquiry-validation'

const STRATEGIES = {
  pricing: {
    num: '01 · Valuation',
    label: 'Pricing from Closed Sales',
    title: 'Pricing from closed sales, not wishful list prices.',
    desc: 'Overpriced homes sit — and sitting costs sellers far more than pricing accurately on day one. Shirin builds your pricing strategy from real recent closings, active competition, and neighborhood absorption.',
    points: [
      'Honest comparative market analysis grounded in closed Kootenai & Bonner County comps',
      'Clear view of list-to-sale ratios (currently 97–98% in Coeur d’Alene)',
      'Strategic launch pricing engineered to spark early showing momentum',
    ],
  },
  prep: {
    num: '02 · Presentation',
    label: 'Staging & Photography',
    title: 'Editorial presentation & high-ROI preparation.',
    desc: 'Not every pre-listing project pays you back. Before the photographer arrives, Shirin walks through room by room to separate high-impact updates from unnecessary expense.',
    points: [
      'Prioritized prep checklist focused on natural light, flow, and curb appeal',
      'Editorial photography and twilight/aerial media tailored to North Idaho buyers',
      'Honest guidance on deferred maintenance before buyer inspections',
    ],
  },
  reach: {
    num: '03 · Exposure',
    label: 'Local & National Reach',
    title: 'Reaching local move-up buyers, Spokane commuters & national relocators.',
    desc: 'Whether your strongest buyer already lives ten minutes away in Kootenai County, commutes across the state line from Spokane, or is relocating from out of state, your listing has to win their shortlist online before they ever book a showing.',
    points: [
      'Targeted exposure to local Kootenai & Bonner County move-up, shop, and downsizing buyers',
      'Cross-border Spokane metro reach plus national Berkshire Hathaway HomeServices syndication',
      'Seamless private showing coordination paired with detailed video tours for out-of-area buyers',
    ],
  },
  closing: {
    num: '04 · Execution',
    label: 'Negotiation & Close',
    title: 'Steady negotiation through closing day.',
    desc: 'Getting an offer is only half the job. Protecting your net proceeds through inspection requests, appraisal, financing contingencies, and Idaho RE-21 deadlines is where experience pays off.',
    points: [
      'Line-by-line offer review comparing price, terms, financing strength, and contingencies',
      'Calm, fact-based inspection negotiation to prevent unnecessary concessions',
      'Clear, proactive communication from contract acceptance to keys',
    ],
  },
} as const

type StrategyKey = keyof typeof STRATEGIES

export default function SellersStrategyClient() {
  const [active, setActive] = useState<StrategyKey>('pricing')
  const [address, setAddress] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [timing, setTiming] = useState('Within the next 3 months')
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const reqId = useRef<string | null>(null)
  const mountedAtRef = useRef<number>(0)

  useEffect(() => {
    mountedAtRef.current = Date.now()
  }, [])

  async function handleValuationSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending' || status === 'accepted') return
    if (!name.trim() || !address.trim()) {
      setStatus('error')
      setMsg('Please enter your name and property address or neighborhood.')
      return
    }
    if (!hasValidContactMethod({ email, phone })) {
      setStatus('error')
      setMsg('Please enter a valid phone number or email address so Shirin can reply.')
      return
    }
    setStatus('sending')
    setMsg('')
    try {
      reqId.current ??= crypto.randomUUID()
      const elapsedMs = mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 0
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Elapsed-Ms': String(elapsedMs),
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          helpType: 'Selling',
          message: `Local Home Valuation Request\nProperty Address / Neighborhood: ${address.trim()}\nTarget Timeline: ${timing}`,
          website: '',
          requestId: reqId.current,
        }),
        signal: AbortSignal.timeout(15_000),
      })
      const data = await res.json().catch(() => null)
      if (res.status === 202 && data?.ok === true) {
        setStatus('accepted')
        setMsg('Received — Shirin will follow up personally with a local market analysis.')
      } else {
        setStatus('error')
        setMsg(typeof data?.error === 'string' ? data.error : `Could not send right now. Please call ${PHONE_DISPLAY} or use the Contact page.`)
      }
    } catch {
      setStatus('error')
      setMsg(`Could not send right now. Please call ${PHONE_DISPLAY} or use the Contact page.`)
    }
  }

  return (
    <>
      <section style={{ padding: 'clamp(76px, 8vw, 112px) 0', background: 'var(--alabaster-warm)', borderBottom: '1px solid var(--hairline)' }} id="strategy">
        <div className="ed-container">
          <div className="ed-section-header">
            <div>
              <p className="ed-eyebrow">How We Position Your Home</p>
              <h2>
                Strategy that <em>moves the needle.</em>
              </h2>
            </div>
            <p style={{ maxWidth: '42ch', fontSize: '15px', lineHeight: 1.72, color: 'var(--ink-muted)' }}>
              Select each phase below to see how we price, prepare, market, and protect your equity through closing.
            </p>
          </div>

          <div className="ed-strategy-tabs" role="tablist" aria-label="Seller strategy pillars">
            {(Object.keys(STRATEGIES) as StrategyKey[]).map((key) => {
              const item = STRATEGIES[key]
              const isSelected = active === key
              return (
                <button
                  key={key}
                  id={`seller-strategy-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`seller-strategy-panel-${key}`}
                  className={`ed-strategy-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => setActive(key)}
                >
                  <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: isSelected ? 'var(--bronze-light)' : 'var(--bronze)' }}>
                    {item.num}
                  </span>
                  <span style={{ fontFamily: 'var(--serif)', fontSize: '23px', lineHeight: 1.18 }}>{item.label}</span>
                </button>
              )
            })}
          </div>

          {(Object.keys(STRATEGIES) as StrategyKey[]).map((key) => {
            const s = STRATEGIES[key]
            const isSelected = active === key
            return (
              <div
                key={key}
                id={`seller-strategy-panel-${key}`}
                role="tabpanel"
                aria-labelledby={`seller-strategy-tab-${key}`}
                hidden={!isSelected}
                className="ed-strategy-panel"
              >
                <div>
                  <span className="ed-accent-bar" style={{ marginBottom: '18px' }} aria-hidden="true" />
                  <h3 style={{ fontSize: 'clamp(30px, 3vw, 44px)', lineHeight: 1.08, letterSpacing: '-0.03em', color: 'var(--pine)' }}>{s.title}</h3>
                  <p style={{ marginTop: '16px', fontSize: '16px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>{s.desc}</p>
                </div>
                <ul style={{ listStyle: 'none', padding: '0 0 0 28px', borderLeft: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {s.points.map((pt) => (
                    <li key={pt} style={{ position: 'relative', paddingLeft: '20px', fontSize: '14.5px', lineHeight: 1.65, color: 'var(--pine)' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'var(--copper)', fontWeight: 700 }}>—</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      <section className="ed-forest-band" id="valuation" aria-labelledby="valuation-title">
        <div className="ed-container ed-market-grid" style={{ alignItems: 'center' }}>
          <div>
            <p className="ed-eyebrow ed-eyebrow-light">Honest Home Valuation</p>
            <h2 id="valuation-title" style={{ fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: 1.04, letterSpacing: '-0.034em', marginTop: '14px', color: '#FAF7F2' }}>
              What is your home <em style={{ fontStyle: 'italic', color: 'var(--bronze-light)' }}>actually worth?</em>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '15.5px', lineHeight: 1.76, color: 'rgba(250,247,242,0.84)' }}>
              Automated online algorithms miss shop bays, lake views, lot orientation, and custom finishes in North Idaho. Share a few details and Shirin will prepare a street-level comparative market analysis grounded in recent closed sales.
            </p>
          </div>

          <form
            onSubmit={handleValuationSubmit}
            noValidate
            className="ed-form-grid"
            style={{
              background: 'var(--alabaster-card)',
              color: 'var(--pine)',
              padding: '40px 38px',
              borderTop: '3px solid var(--copper)',
              boxShadow: '0 28px 64px rgba(8, 12, 14, 0.38)',
            }}
          >
            <div className="ed-field is-full">
              <label htmlFor="ed-val-addr">Property Address or Neighborhood *</label>
              <input
                id="ed-val-addr"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. 123 Pine St, Coeur d’Alene or Post Falls"
                required
              />
            </div>
            <div className="ed-field">
              <label htmlFor="ed-val-name">Your Name *</label>
              <input id="ed-val-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="First & last name" required />
            </div>
            <div className="ed-field">
              <label htmlFor="ed-val-phone">Phone (or Email) *</label>
              <input id="ed-val-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(208) 555-0199" />
            </div>
            <div className="ed-field">
              <label htmlFor="ed-val-email">Email (or Phone) *</label>
              <input id="ed-val-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@domain.com" />
            </div>
            <div className="ed-field">
              <label htmlFor="ed-val-time">Target Timeline</label>
              <select id="ed-val-time" value={timing} onChange={(e) => setTiming(e.target.value)}>
                <option value="Within the next 3 months">Within the next 3 months</option>
                <option value="Next 3 – 6 months">Next 3 – 6 months</option>
                <option value="Just exploring my options">Just exploring my options</option>
              </select>
            </div>
            <div className="ed-field is-full" style={{ marginTop: '8px', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <button type="submit" className="ed-btn-pine" disabled={status === 'sending' || status === 'accepted'}>
                {status === 'sending' ? 'Sending…' : status === 'accepted' ? 'Request Received' : 'Request Valuation ↗'}
              </button>
              {msg && (
                <span aria-live="polite" style={{ fontSize: '13px', fontWeight: 500, color: status === 'error' ? '#8c2d23' : 'var(--bronze)' }}>
                  {msg}
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
