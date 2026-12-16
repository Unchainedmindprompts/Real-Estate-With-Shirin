'use client'

import Link from 'next/link'
import { useId, useState } from 'react'

export interface FaqItem {
  q: string
  a: string
  linkHref?: string
  linkLabel?: string
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const uid = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="ed-faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const triggerId = `${uid}-faq-btn-${idx}`
        const panelId = `${uid}-faq-panel-${idx}`
        return (
          <div key={item.q} className={`ed-faq-item${isOpen ? ' is-open' : ''}`}>
            <button
              id={triggerId}
              type="button"
              className="ed-faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              <span className="ed-faq-icon" aria-hidden="true" />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              style={{ padding: '0 36px 26px 0' }}
            >
              <p style={{ fontSize: '15px', lineHeight: 1.78, color: 'var(--ink-muted)' }}>{item.a}</p>
              {item.linkHref && item.linkLabel && (
                <p style={{ marginTop: '12px' }}>
                  <Link href={item.linkHref} className="ed-link-underlined">
                    {item.linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
