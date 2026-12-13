'use client'

import HandPickedListCard from '@/components/editorial/HandPickedListCard'

/**
 * Backwards-compatible wrapper rendering the unified 3-Tab Buyer Concierge
 * (Sanity-Check · Hidden-Remarks MLS Pull · 60-Second Town Fit Matcher).
 * Phone remains strictly optional ("Optional — only if you prefer a text or call"),
 * and submissions go directly to Shirin Abplanalp — never sold or routed to a call center,
 * and asking a question never locks you into an agency contract.
 */
export default function BuyersFitClient() {
  return (
    <HandPickedListCard
      variant="relocation-custom"
      sourcePath="/buyers"
      enableTownFitTab
    />
  )
}
