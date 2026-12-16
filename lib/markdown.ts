import {
  AGENT_DESIGNATION_FULL,
  AGENT_NAME,
  BASE_URL,
  BHHS_FRANCHISEE_DISCLOSURE,
  BRAND_NAME,
  BROKERAGE_ADDRESS_LINE,
  BROKERAGE_NAME,
  BROKERAGE_PHONE_DISPLAY,
  CAREER_TOP_PRODUCER_LABEL,
  CAREER_TOP_PRODUCER_STAT,
  CAREER_TRANSACTIONS_LABEL,
  CAREER_TRANSACTIONS_STAT,
  CAREER_YEARS_LABEL,
  CAREER_YEARS_STAT,
  EMAIL,
  KVCORE_URL,
  LICENSE_LABEL,
  LICENSE_SHORT_LABEL,
  PHONE,
  PHONE_DISPLAY,
  SERVICE_AREA_LINKS,
  YOUTUBE_HANDLE,
  YOUTUBE_URL,
} from './business.ts'
import { ARTICLE_HUB_CATEGORIES, ARTICLES_INDEX, articleMatchesCategory } from './articles-index.ts'
import { ARTICLE_MARKDOWN_DATA } from './articles-markdown-data.ts'
import { IDX_NEW_CONSTRUCTION_POST_FALLS, IDX_SEARCH_BY_AREA } from './idx-search.ts'
import {
  POST_FALLS_COMMUNITIES,
  POST_FALLS_SAMPLE_HOMES,
  POST_FALLS_FLOORPLAN_TIERS,
  GREENSTONE_POST_FALLS_COMMUNITIES,
  POST_FALLS_NEW_CONSTRUCTION_FAQS,
} from './post-falls-new-construction.ts'
import {
  RV_DIRECTORY_ANSWER_CHUNK,
  RV_DIRECTORY_FAQS,
  RV_DIRECTORY_SOURCES,
  RV_MEASURED_HOMES,
  RV_TOWN_CHEAT_SHEETS,
} from './rv-garage-directory.ts'
import {
  SENIOR_DIRECTORY_FAQS,
  SENIOR_DIRECTORY_SOURCES,
  SENIOR_TOWN_CHEAT_SHEETS,
  SENIOR_VERIFIED_ENTRIES,
} from './senior-single-level-directory.ts'
import {
  NEW_BUILD_TOWN_CHEAT_SHEETS,
  NEW_CONSTRUCTION_ANSWER_CHUNK,
  NEW_CONSTRUCTION_ENTRIES,
  NEW_CONSTRUCTION_FAQS,
  NEW_CONSTRUCTION_SOURCES,
  NORTH_IDAHO_BUILDER_MATRIX,
} from './new-construction-directory.ts'
import { videos } from './videos.ts'

const NON_NEGOTIATED_EXT =
  /\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm|pdf|xml|json|txt|css|js|mjs|ico|woff2?|map)$/i

export function isNegotiablePath(pathname: string): boolean {
  if (
    pathname.startsWith('/api/') ||
    pathname === '/api' ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/.well-known/') ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml'
  ) {
    return false
  }
  if (pathname.endsWith('.md')) return true
  return !NON_NEGOTIATED_EXT.test(pathname)
}

/**
 * RFC 9110 Accept header quality-value check for `text/markdown`.
 * Returns true only when `text/markdown` is explicitly requested (`q > 0`)
 * and is preferred over (or ahead of an equal-q) `text/html` / `application/xhtml+xml`.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false
  let mdQ = -1
  let mdPos = Infinity
  let htmlQ = -1
  let htmlPos = Infinity

  const ranges = acceptHeader.split(',')
  for (let i = 0; i < ranges.length; i++) {
    const parts = ranges[i].trim().split(';').map((s) => s.trim())
    const mediaType = parts[0]?.toLowerCase()
    if (!mediaType) continue
    let q = 1
    for (let j = 1; j < parts.length; j++) {
      const [k, v] = parts[j].split('=').map((s) => s.trim())
      if (k?.toLowerCase() === 'q' && v !== undefined) {
        const parsed = Number.parseFloat(v)
        if (!Number.isNaN(parsed)) q = parsed
      }
    }
    if (mediaType === 'text/markdown' || mediaType === 'text/x-markdown') {
      if (q > mdQ) {
        mdQ = q
        mdPos = i
      }
    } else if (mediaType === 'text/html' || mediaType === 'application/xhtml+xml') {
      if (q > htmlQ) {
        htmlQ = q
        htmlPos = i
      }
    }
  }

  if (mdQ <= 0) return false
  if (htmlQ < 0) return true
  if (mdQ > htmlQ) return true
  if (mdQ === htmlQ) return mdPos < htmlPos
  return false
}

function frontmatter(meta: Record<string, string>, body: string): string {
  const lines = ['---']
  for (const [k, v] of Object.entries(meta)) {
    lines.push(`${k}: ${JSON.stringify(v)}`)
  }
  lines.push('---', '', body.trim(), '')
  return lines.join('\n')
}

function renderPostFallsNewConstructionMarkdown(): string {
  const canonicalUrl = `${BASE_URL}/areas/post-falls-idaho/new-construction`
  const lines: string[] = [
    '# Post Falls New Construction Homes (2026): Sub-$400K to 5-Bed Floor Plans, 10 Communities & Prices',
    '',
    `By [${AGENT_NAME}](${BASE_URL}/about), Licensed REALTOR® & SRES® · ${BROKERAGE_NAME} · ${LICENSE_LABEL}`,
    '',
    'Post Falls is Kootenai County’s primary residential building corridor — with 37 Active and Coming Soon new construction homes for sale across 10 verified subdivisions and 7 builders, spanning zero-lot-line twin homes from $375,556 and Trutina 55+ cottages from $415,000 to 3-, 4-, and 5-bedroom+ master-planned family subdivisions, Monogram & Millsap RV-garage builds, and custom Spokane River estates ($2.5M+). Every community, builder, and move-in-ready benchmark home below is verified as of November 2026.',
    '',
    `- **Live Post Falls New Construction MLS Search (2025+ Builds):** ${IDX_NEW_CONSTRUCTION_POST_FALLS}`,
    '',
    '## Model-Home Representation & Visit #1 Courtesy Rule (Idaho Code § 54-2085 & § 54-2088)',
    '',
    `Under Idaho Code § 54-2085, the sales agents staffing a Post Falls model home represent the builder (the seller). Most Post Falls builders use a first-visit registration policy requiring your buyer’s agent to introduce or accompany you on your **very first model-home visit or online builder inquiry** — including Assigned Agency under Idaho Code § 54-2088 on communities listed through ${BROKERAGE_NAME} — so you have a dedicated buyer’s agent on your side for floor-plan fit, finished lot addenda, rate-buydown math, and independent inspections.`,
    '',
    '## Sample Move-In-Ready & Active New Construction Homes for Sale in Post Falls (Verified Nov 2026)',
    '',
    '| Plan / Address | Community | Builder | Verified Price | Beds · Baths · Sq Ft | Standout Detail |',
    '| --- | --- | --- | --- | --- | --- |',
    ...POST_FALLS_SAMPLE_HOMES.map(
      (h) =>
        `| **${h.addressOrPlan}** | ${h.community} | ${h.builder} | ${h.verifiedPrice} | ${h.specs} | ${h.standoutDetail} |`,
    ),
    '',
    '## Post Falls New Construction Floor Plans by Bedroom Count (Sub-$400K · 3-Bed · 4-Bed · 5+ Bed)',
    '',
    '| Bedroom Tier | Verified Price Band | Sq Ft & Bath Band | Active Communities & Published Plans |',
    '| --- | --- | --- | --- |',
    ...POST_FALLS_FLOORPLAN_TIERS.map(
      (t) => `| **${t.badge}** | ${t.priceRange} | ${t.sqftBand} | ${t.communitiesAndPlans} |`,
    ),
    '',
    '## Greenstone Homes Post Falls Lineup: North Place vs. Trutina 55+ vs. Montrose',
    '',
    '| Greenstone Community | Age Rule | Nov 2026 Base Band | Published Floor Plans | HOA & Setting Difference |',
    '| --- | --- | --- | --- | --- |',
    ...GREENSTONE_POST_FALLS_COMMUNITIES.map(
      (g) => `| **${g.community}** | ${g.ageRule} | ${g.priceBand} | ${g.planHighlights} | ${g.hoaAndLifestyle} |`,
    ),
    '',
    '## All 10 Verified Post Falls New Construction Communities (November 2026)',
    '',
    '| Community | Corridor | Builders | Published Price Band | Specs & Home Types |',
    '| --- | --- | --- | --- | --- |',
    ...POST_FALLS_COMMUNITIES.map(
      (c) => `| **${c.name}** | ${c.corridorTag} | ${c.builders} | ${c.priceBand} | ${c.specs} · ${c.homeTypes} |`,
    ),
    '',
    '## Community-by-Community Notes',
    '',
  ]

  for (const c of POST_FALLS_COMMUNITIES) {
    lines.push(`### ${c.name} (${c.builders})`, '')
    lines.push(`- **Location:** ${c.locationAnchor}`)
    lines.push(`- **Status:** ${c.status}`)
    lines.push(`- **Published Pricing:** ${c.priceBand}`)
    lines.push(`- **Specs:** ${c.specs} — ${c.homeTypes}`)
    lines.push('', c.summary, '')
    if (c.incentiveNote) {
      lines.push(`*Builder note:* ${c.incentiveNote}`, '')
    }
    if (c.guideHref) {
      lines.push(`Related deep dive: [${c.guideLabel || c.guideHref}](${BASE_URL}${c.guideHref})`, '')
    }
    if (c.secondaryGuideHref) {
      lines.push(
        `Additional buyer guide: [${c.secondaryGuideLabel || c.secondaryGuideHref}](${BASE_URL}${c.secondaryGuideHref})`,
        '',
      )
    }
  }

  lines.push('## Frequently Asked Questions', '')
  for (const faq of POST_FALLS_NEW_CONSTRUCTION_FAQS) {
    lines.push(`### ${faq.q}`, '', faq.a)
    if (faq.linkHref && faq.linkLabel) {
      lines.push('', `- [${faq.linkLabel}](${BASE_URL}${faq.linkHref})`)
    }
    lines.push('')
  }

  lines.push(
    '## Companion Post Falls & North Idaho New-Build Deep Dives',
    '',
    `- [North Idaho Verified New Construction & 10-Builder Directory](${BASE_URL}/new-construction-directory)`,
    `- [Hayden Homes at Crown Reserve Post Falls: All 9 Floor Plans ($414,990+)](${BASE_URL}/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide)`,
    `- [Architerra Homes Guide: Foxtail, The Parkllyn, The Trails & The Enclave](${BASE_URL}/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide)`,
    `- [Builder Rate Buydowns vs. Price Cuts in North Idaho](${BASE_URL}/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide)`,
    `- [How to Buy New Construction: Visit #1, Contracts, Inspections & Year-2 Taxes](${BASE_URL}/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes)`,
    `- [What Post Falls Builders Leave Out of Base Price (Sod, Fence & A/C)](${BASE_URL}/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades)`,
    '',
    '---',
    `Next steps: [Browse live Post Falls new construction homes for sale (2025+ MLS filter)](${IDX_NEW_CONSTRUCTION_POST_FALLS}) · [Request a floor-plan or lot walkthrough with Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY}).`,
  )

  return frontmatter(
    {
      title:
        'Post Falls New Construction Homes (2026): Sub-$400K to 5-Bed Floor Plans, 10 Communities & Prices',
      description:
        'Compare new construction homes for sale in Post Falls, Idaho ($375,556 twin homes to 3-, 4- & 5-bedroom floor plans): all 10 communities, Greenstone, Hayden, Lennar, Architerra, Trutina 55+ & RV bays.',
      canonical_url: canonicalUrl,
      author: AGENT_NAME,
    },
    lines.join('\n'),
  )
}

function renderRvGarageDirectoryMarkdown(): string {
  const canonicalUrl = `${BASE_URL}/rv-garage-directory`
  const lines: string[] = [
    '# North Idaho Verified RV Garage & Shop Directory (2026 Door, Depth & Sprinter Fit Specs)',
    '',
    `Curated by [${AGENT_NAME}](${BASE_URL}/about), Licensed REALTOR® & SRES® (${LICENSE_LABEL}) with ${BROKERAGE_NAME} (${BROKERAGE_ADDRESS_LINE} · Brokerage Office: ${BROKERAGE_PHONE_DISPLAY}).`,
    '',
    RV_DIRECTORY_ANSWER_CHUNK,
    '',
    '## Quick-Compare Snapshot: 6 North Idaho RV & Shop Corridors (2026)',
    '',
    '| North Idaho Corridor | Typical Bay & Lot Setup | Best Local Pockets | Zoning, Septic & HOA Watch-Out | Direct Guide |',
    '| --- | --- | --- | --- | --- |',
    ...RV_TOWN_CHEAT_SHEETS.map(
      (t) =>
        `| **${t.city}** (${t.verificationStamp}) | ${t.typicalSetup} | ${t.whereToLook} | ${t.watchOutFor} | [${t.guideLabel}](${BASE_URL}${t.guideHref}) |`,
    ),
    '',
    '## Active On-Site Tape-Measured Homes',
    '',
    '| Home | City | Price | Clear Depth | Clear Width | Door Height | Power & Climate |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...RV_MEASURED_HOMES.map(
      (h) =>
        `| **${h.title}** (${h.mlsNumber}) | ${h.city} | ${h.priceLabel} | ${h.clearDepthStat.value} (${h.clearDepthStat.sub}) | ${h.clearWidthStat.value} | ${h.doorHeightStat.value} | ${h.powerClimateStat.value} |`,
    ),
    '',
  ]

  for (const h of RV_MEASURED_HOMES) {
    lines.push(`### ${h.title} (${h.city}, ID · ${h.priceLabel} · ${h.mlsNumber})`, '')
    lines.push(`- **Subtitle:** ${h.subtitle} (${h.homeSummary})`)
    lines.push(`- **Verification:** ${h.verificationStamp}`)
    lines.push(
      `- **Measured Clear Specs:** ${h.clearDepthStat.value} clear depth (${h.clearDepthStat.sub}) × ${h.clearWidthStat.value} clear width (${h.clearWidthStat.sub}) × ${h.doorHeightStat.value} door (${h.doorHeightStat.sub}) · ${h.powerClimateStat.value}`,
    )
    lines.push(`- **Rig Fit Summary:** ${h.rigBadges.map((b) => b.label).join(' · ')}`)
    lines.push(`- **Takeaway:** ${h.oneLineTakeaway}`)
    for (const detail of h.expandedDetails) {
      lines.push(`- **${detail.label}:** ${detail.text}`)
    }
    if (h.fitMatrix) {
      lines.push(`- **${h.fitMatrix.heading} (${h.fitMatrix.stamp}):**`)
      for (const row of h.fitMatrix.rows) {
        lines.push(`  - **${row.label}:** ${row.value}`)
      }
      lines.push(`  - **Field Verdict:** ${h.fitMatrix.verdict}`)
    }
    lines.push(`- **MLS Courtesy Attribution:** ${h.courtesyAttribution}`)
    if (h.video) {
      const watchLabel = h.video.watchUrl.includes('youtube.com')
        ? 'Watch on YouTube'
        : 'Watch 1080p Video'
      lines.push(
        `- **On-Site Video Walkthrough (${h.video.durationLabel}):** [${watchLabel}](${h.video.watchUrl}) · [Transcript](${BASE_URL}/videos#${h.video.slug})`,
      )
    }
    lines.push(`- **Live MLS Listing:** [${h.idxLabel}](${h.idxHref})`)
    lines.push(`- **Companion Buyer Guide:** [${h.guideLabel}](${BASE_URL}${h.guideHref})`, '')
  }

  lines.push(
    '## Where to Hunt by Town (6 North Idaho Corridors)',
    '',
    `Companion field survey: [Why “Has an RV Shop” Isn’t Enough: Side-Yard Pinch Points, Eave Overhangs & Turning-Radius Traps](${BASE_URL}/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho)`,
    '',
    '| Town | Typical Setup | Where to Look | Local Rule / Watch-Out | Live MLS Search |',
    '| --- | --- | --- | --- | --- |',
    ...RV_TOWN_CHEAT_SHEETS.map(
      (t) =>
        `| **${t.city}** (${t.verificationStamp}) | ${t.typicalSetup} | ${t.whereToLook} | ${t.watchOutFor} | [${t.idxLabel}](${t.idxHref}) |`,
    ),
    '',
  )

  lines.push('## Frequently Asked Questions', '')
  for (const faq of RV_DIRECTORY_FAQS) {
    lines.push(`### ${faq.q}`, '', faq.a)
    if (faq.linkHref && faq.linkLabel) {
      lines.push('', `- [${faq.linkLabel}](${BASE_URL}${faq.linkHref})`)
    }
    lines.push('')
  }

  lines.push(
    '## Companion RV, Boat, Detached Shop & Acreage Deep Dives (All 16 Guides)',
    '',
    `- [Driveway Pinch Points, Roof Eaves & 47-Ft Turning Traps](${BASE_URL}/articles/rv-garage-driveway-approach-pinch-points-turning-radius-north-idaho)`,
    `- [Homes With Shops & RV Garages in Post Falls & Rathdrum](${BASE_URL}/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho)`,
    `- [Homes With Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden](${BASE_URL}/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens)`,
    `- [Homes With Shops & RV Garages Along Highway 95 North (Sandpoint & Bonner County)](${BASE_URL}/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho)`,
    `- [Barndominiums & Shop-Homes (“Shouses”) in North Idaho](${BASE_URL}/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint)`,
    `- [Cost to Build a Detached Shop or RV Garage in North Idaho vs. Buying Turnkey](${BASE_URL}/articles/cost-to-build-detached-shop-rv-garage-north-idaho-vs-buying-turnkey)`,
    `- [RV, Camper Van & Boat Parking Rules in North Idaho Subdivisions & 10-Year Storage Math](${BASE_URL}/articles/rv-camper-van-boat-parking-hoa-rules-winter-storage-north-idaho)`,
    `- [Inside a Winter-Ready North Idaho RV Garage: 50-Amp Power, Heating & Septic Rules](${BASE_URL}/articles/north-idaho-rv-garage-50-amp-power-heating-septic-dump-buyer-checklist)`,
    `- [New Construction Homes in Rathdrum: Shop Subdivisions & 44’ 2" RV Super-Bays](${BASE_URL}/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide)`,
    `- [Crown Reserve Post Falls: Hayden Homes, Lennar & Monogram 32-Ft RV Enclave](${BASE_URL}/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans)`,
    `- [Homes With ADUs, Guest Houses & Shop Apartments (10-Acre Aquifer Septic Rule)](${BASE_URL}/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden)`,
    `- [Buying Rathdrum Prairie Acreage: Wells, 100% Septic Reserves & Private Roads](${BASE_URL}/articles/buying-property-prairie-wells-septic-roads)`,
    `- [Buying Land in North Idaho: Cost Per Acre, Perc Tests & 400A Power](${BASE_URL}/articles/buying-land-north-idaho-cost-per-acre-perc-power-access)`,
    `- [Buying a Manufactured Home on Land in North Idaho](${BASE_URL}/articles/buying-manufactured-home-on-land-north-idaho)`,
    `- [North Idaho Subdivision HOAs: Fees, Outbuilding Rules & What to Check](${BASE_URL}/articles/hoa-north-idaho-subdivisions-fees-rules-what-to-check)`,
    `- [Selling a Home With a Shop, RV Garage, or Acreage in North Idaho](${BASE_URL}/articles/selling-home-with-shop-rv-garage-acreage-north-idaho)`,
    '',
  )

  lines.push('## Primary Sources & Statutory Citations', '')
  for (const s of RV_DIRECTORY_SOURCES) {
    lines.push(`- [${s.label}](${s.url})`)
  }
  lines.push(
    '',
    '---',
    `Next steps: [Request custom Coeur d’Alene MLS RV-bay alerts or Visit #1 builder registration with ${AGENT_NAME}](${BASE_URL}/contact) · Direct: ${PHONE_DISPLAY} (${PHONE}) · Email: ${EMAIL}. ${BHHS_FRANCHISEE_DISCLOSURE}`,
  )

  return frontmatter(
    {
      title:
        'North Idaho Verified RV Garage & Shop Directory (2026 Door, Depth & Sprinter Fit Specs) | Shirin Abplanalp',
      description:
        'Real drywall-to-door tape measurements on active North Idaho RV-shop homes plus a 6-town buyer cheat sheet across Hayden, Dalton Gardens, Post Falls, Rathdrum, Coeur d’Alene, and Sandpoint.',
      canonical_url: canonicalUrl,
      author: AGENT_NAME,
    },
    lines.join('\n'),
  )
}

function renderNewConstructionDirectoryMarkdown(): string {
  const canonicalUrl = `${BASE_URL}/new-construction-directory`
  const lines: string[] = [
    '# New Construction Homes in North Idaho (2026): 10 Builders, Prices ($375K–$1.46M) & Spec Audits',
    '',
    `Curated by [${AGENT_NAME}](${BASE_URL}/about), Licensed REALTOR® & ${AGENT_DESIGNATION_FULL} (${LICENSE_LABEL}) with ${BROKERAGE_NAME} (${BROKERAGE_ADDRESS_LINE} · Brokerage Office: ${BROKERAGE_PHONE_DISPLAY}).`,
    '',
    NEW_CONSTRUCTION_ANSWER_CHUNK,
    '',
    '## Quick-Compare Snapshot: 5 North Idaho New-Construction Towns (2026)',
    '',
    '| North Idaho Town | Verified 2026 Price Band | Active Builders & Key Pockets | Out-the-Door Yard / Fence Watch-Out | Specialty Fit (Crew-Cab / RV / 55+) | Direct Guide |',
    '| --- | --- | --- | --- | --- | --- |',
    ...NEW_BUILD_TOWN_CHEAT_SHEETS.map(
      (t) =>
        `| **${t.city}** (${t.verificationStamp}) | ${t.active2025PlusSnapshot} | ${t.primaryBuildersAndPockets} | ${t.outTheDoorWatchOut} | ${t.specialtyFit} | [${t.guideLabel}](${BASE_URL}${t.guideHref}) |`,
    ),
    '',
    '## Pre-Visit Courtesy & Model-Home Representation Rule',
    '',
    `Under Idaho Code § 54-2085, on-site community listing agents represent the builder (the seller). Connecting with ${AGENT_NAME} at ${PHONE_DISPLAY} (${EMAIL}) **prior to signing in at a model home** never locks you into an agency contract — it puts a dedicated buyer’s agent on your side (including Assigned Agency under Idaho Code § 54-2088 when BHHS Jacklin Real Estate represents the community) for floor-plan fit, true out-the-door costs (sod, fencing, HOA scope), lender rate-buydown math, and independent inspections.`,
    '',
    '## Part 01 — Audited 2026 New-Build Specs & Multi-Builder Enclaves',
    '',
    '| Folio & Option | Town | Price Band | Yard & Fence Scope | Garage & Truck Fit | Plan & Lot | Promo / Status |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...NEW_CONSTRUCTION_ENTRIES.map(
      (e) =>
        `| **${e.folio} · ${e.title}** | ${e.city} | ${e.priceLabel} | ${e.yardFenceStat.value} | ${e.garageTruckStat.value} | ${e.floorplanLotStat.value} | ${e.incentiveStat.value} (${e.listingStatus}) |`,
    ),
    '',
  ]

  for (const e of NEW_CONSTRUCTION_ENTRIES) {
    lines.push(`### Folio ${e.folio}: ${e.title} (${e.city}, ID · ${e.priceLabel})`, '')
    lines.push(`- **Subtitle:** ${e.subtitle}`)
    lines.push(`- **Builder / Status:** ${e.builderLabel} (\`${e.listingStatus}\`) · **Verification:** ${e.verificationStamp}`)
    lines.push(`- **Corridor:** ${e.corridorAnchor}`)
    lines.push(
      `- **Out-the-Door Scorecard:** Yard/Fence: ${e.yardFenceStat.value} (${e.yardFenceStat.sub}) · Garage/Truck: ${e.garageTruckStat.value} (${e.garageTruckStat.sub}) · Plan/Lot: ${e.floorplanLotStat.value} (${e.floorplanLotStat.sub}) · Promo/Spec: ${e.incentiveStat.value} (${e.incentiveStat.sub})`,
    )
    lines.push(`- **Audit Checks:** ${e.auditBadges.map((b) => b.label).join(' · ')}`)
    lines.push(`- **Buyer Takeaway:** ${e.oneLineTakeaway}`)
    for (const detail of e.expandedDetails) {
      lines.push(`- **${detail.label}:** ${detail.text}`)
    }
    if (e.courtesyAttribution) {
      lines.push(`- **MLS Courtesy Attribution:** ${e.courtesyAttribution}`)
    }
    if (e.video) {
      lines.push(
        `- **On-Site 1080p 60fps Video Tour (${e.video.durationLabel}):** [Watch Tour](${e.video.watchUrl}) · [Transcript](${BASE_URL}/videos#${e.video.slug})`,
      )
    }
    lines.push(`- **Live MLS Search:** [${e.idxLabel}](${e.idxHref})`)
    lines.push(`- **Companion Buyer Guide:** [${e.guideLabel}](${BASE_URL}${e.guideHref})`)
    if (e.secondaryGuideHref && e.secondaryGuideLabel) {
      lines.push(`- **Additional Resource:** [${e.secondaryGuideLabel}](${BASE_URL}${e.secondaryGuideHref})`)
    }
    lines.push('')
  }

  lines.push(
    '## Part 02 — 10 Active North Idaho Homebuilders Compared',
    '',
    '| Builder | Active North Idaho Pockets | Verified 2026 Price Band | Yard, Fence & Garage Audit | Published Promo Check |',
    '| --- | --- | --- | --- | --- |',
    ...NORTH_IDAHO_BUILDER_MATRIX.map(
      (b) =>
        `| **${b.builder}** | ${b.activeCitiesAndCommunities} | ${b.verifiedPriceBand} | ${b.yardFenceAndGarageAudit} | ${b.publishedIncentiveCheck} ([${b.guideLabel}](${BASE_URL}${b.guideHref})) |`,
    ),
    '',
    '## Part 03 — 5-Town New Construction Cheat-Sheets & Live 2025+ MLS Portals',
    '',
    '| Town | 2026 Price Snapshot | Primary Builders & Pockets | Out-the-Door Watch-Out | Specialty Fit | Live 2025+ MLS Portal |',
    '| --- | --- | --- | --- | --- | --- |',
    ...NEW_BUILD_TOWN_CHEAT_SHEETS.map(
      (t) =>
        `| **${t.city}** (${t.verificationStamp}) | ${t.active2025PlusSnapshot} | ${t.primaryBuildersAndPockets} | ${t.outTheDoorWatchOut} | ${t.specialtyFit} | [${t.idxLabel}](${t.idxHref}) |`,
    ),
    '',
    '## Part 04 — All 15 Companion New-Construction Deep-Dive Guides',
    '',
    `- [Coeur d’Alene New Construction: Pinewood ($449,995+) vs. Grand Mill & Custom Builders](${BASE_URL}/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders)`,
    `- [Post Falls New Construction Homes & 10-Community Hub](${BASE_URL}/areas/post-falls-idaho/new-construction)`,
    `- [Rathdrum New Construction: Shop-Capable Subdivisions & 44’ 2" RV Super-Bays](${BASE_URL}/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide)`,
    `- [Hayden Homes at Crown Reserve Post Falls: All 9 Floor Plans ($414,990+)](${BASE_URL}/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide)`,
    `- [Crown Reserve Post Falls: Hayden Homes vs. Lennar vs. Monogram Compared](${BASE_URL}/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans)`,
    `- [Architerra Homes Guide: Foxtail, The Parkllyn, The Trails & The Enclave](${BASE_URL}/articles/architerra-homes-post-falls-coeur-dalene-foxtail-parkllyn-trails-buyer-guide)`,
    `- [Greenstone Homes in Post Falls: Montrose, North Place & Trutina 55+](${BASE_URL}/articles/greenstone-homes-post-falls-montrose-trutina-floor-plans-buyer-guide)`,
    `- [Trutina at North Place (55+) & Post Falls Single-Level New Construction](${BASE_URL}/articles/55-plus-single-level-new-construction-post-falls-idaho)`,
    `- [New Construction Under $425K in Post Falls: Twins, Cottages & Townhomes](${BASE_URL}/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes)`,
    `- [Honeysuckle Glade in Hayden: Timbered Ridge Plans ($579K + $10K Promo)](${BASE_URL}/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide)`,
    `- [What Builders Leave Out of Base Price: Sod, Sprinklers, Fencing & A/C](${BASE_URL}/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades)`,
    `- [Builder Rate Buydowns vs. Price Cuts in North Idaho (2026–2027)](${BASE_URL}/articles/north-idaho-builder-rate-buydowns-incentives-vs-price-cuts-buyer-guide)`,
    `- [How to Buy New Construction: Visit #1, Contracts, Inspections & Year-2 Taxes](${BASE_URL}/articles/how-to-buy-new-construction-north-idaho-visit-one-contracts-inspections-taxes)`,
    `- [New Construction vs. Resale in North Idaho: Where Is the Better Value?](${BASE_URL}/articles/new-construction-vs-resale-north-idaho-better-value)`,
    `- [Cost to Build a House in North Idaho: On-Your-Land $/Sq Ft, Permits & Process](${BASE_URL}/articles/new-construction-north-idaho-builders-costs-process)`,
    '',
    '## Frequently Asked Questions',
    '',
  )

  for (const faq of NEW_CONSTRUCTION_FAQS) {
    lines.push(`### ${faq.q}`, '', faq.a)
    if (faq.linkHref && faq.linkLabel) {
      lines.push('', `- [${faq.linkLabel}](${BASE_URL}${faq.linkHref})`)
    }
    lines.push('')
  }

  lines.push('## Primary Sources & Statutory Citations', '')
  for (const s of NEW_CONSTRUCTION_SOURCES) {
    lines.push(`- [${s.label}](${s.url})`)
  }
  lines.push(
    '',
    '---',
    `Next steps: [Request Shirin’s active spec-home & rate-buydown shortlist or Visit #1 builder registration](${BASE_URL}/contact) · Direct: ${PHONE_DISPLAY} (${PHONE}) · Email: ${EMAIL}. ${BHHS_FRANCHISEE_DISCLOSURE}`,
  )

  return frontmatter(
    {
      title:
        'New Construction Homes in North Idaho (2026): 10 Builders, Prices ($375K–$1.46M) & Spec Audits | Shirin Abplanalp',
      description:
        'Browse 2026 new construction homes for sale across Coeur d’Alene, Post Falls, Hayden, Rathdrum & Sandpoint ($375,556 twins & $449,995 CdA builds to $1.46M shop estates): compare 10 builders, sod/fence/HOA inclusions & rate buydowns.',
      canonical_url: canonicalUrl,
      author: AGENT_NAME,
    },
    lines.join('\n'),
  )
}

function renderSeniorDirectoryMarkdown(): string {
  const canonicalUrl = `${BASE_URL}/55-plus-single-level-directory`
  const lines: string[] = [
    '# North Idaho 55+, Zero-Step & Single-Level Homes Directory (2026 Trutina, HOA Snow & Rancher Specs)',
    '',
    `Curated by [${AGENT_NAME}](${BASE_URL}/about), Licensed REALTOR® & ${AGENT_DESIGNATION_FULL} (${LICENSE_LABEL}) with ${BROKERAGE_NAME} (${BROKERAGE_ADDRESS_LINE} · Brokerage Office: ${BROKERAGE_PHONE_DISPLAY}).`,
    '',
    'Compare 12 verified North Idaho age-qualified 55+ communities (Trutina at North Place, Delcardo Village, Meadow Ranch, The Village at Syringa Gardens, and Golden Spike Estates), zero-step cottages, HOA snow/lawn maintenance rules, and all-ages single-level ranchers ($375,556 twin homes to $756,500 44-ft RV Super-Bay ranchers) across Post Falls, Coeur d’Alene, Hayden, Rathdrum, and Sandpoint.',
    '',
    `- **Flagship SRES® Retirement Guide:** [Retiring to North Idaho (2026–2027): Idaho vs. Washington Taxes, Healthcare, Snow & 55+ Communities](${BASE_URL}/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus)`,
    '',
    '## Verified 55+, Zero-Step & Single-Level Communities and Measured Homes (12 Options)',
    '',
    '| Folio & Option | City | Price Band | Age Rule | Entry & Layout | HOA Snow / Lawn | Medical & Garage |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...SENIOR_VERIFIED_ENTRIES.map(
      (e) =>
        `| **${e.folio} · ${e.title}** | ${e.city} | ${e.priceLabel} | ${e.ageRuleStat.value} | ${e.entryStepStat.value} | ${e.hoaSnowLawnStat.value} | ${e.medicalGarageStat.value} |`,
    ),
    '',
  ]

  for (const e of SENIOR_VERIFIED_ENTRIES) {
    lines.push(`### Folio ${e.folio}: ${e.title} (${e.city}, ID · ${e.priceLabel})`, '')
    lines.push(`- **Subtitle:** ${e.subtitle}`)
    lines.push(`- **Builder / Status:** ${e.builderOrStatus} · **Verification:** ${e.verificationStamp}`)
    lines.push(`- **Corridor:** ${e.corridorAnchor}`)
    lines.push(
      `- **SRES® Specs:** Age Rule: ${e.ageRuleStat.value} (${e.ageRuleStat.sub}) · Entry: ${e.entryStepStat.value} (${e.entryStepStat.sub}) · HOA: ${e.hoaSnowLawnStat.value} (${e.hoaSnowLawnStat.sub}) · Medical/Garage: ${e.medicalGarageStat.value} (${e.medicalGarageStat.sub})`,
    )
    lines.push(`- **SRES® Checks:** ${e.sresBadges.map((b) => b.label).join(' · ')}`)
    lines.push(`- **Takeaway:** ${e.oneLineTakeaway}`)
    for (const detail of e.expandedDetails) {
      lines.push(`- **${detail.label}:** ${detail.text}`)
    }
    if (e.courtesyAttribution) {
      lines.push(`- **MLS Courtesy Attribution:** ${e.courtesyAttribution}`)
    }
    if (e.video) {
      lines.push(
        `- **On-Site 1080p Video Tour (${e.video.durationLabel}):** [Watch Tour](${e.video.watchUrl}) · [Transcript](${BASE_URL}/videos#${e.video.slug})`,
      )
    }
    lines.push(`- **Live MLS Search:** [${e.idxLabel}](${e.idxHref})`)
    lines.push(`- **Companion Buyer Guide:** [${e.guideLabel}](${BASE_URL}${e.guideHref})`)
    if (e.secondaryGuideHref && e.secondaryGuideLabel) {
      lines.push(`- **Additional Guide:** [${e.secondaryGuideLabel}](${BASE_URL}${e.secondaryGuideHref})`)
    }
    lines.push('')
  }

  lines.push(
    '## 5-Town North Idaho SRES® Snow, Hospital & Downsizing Matrix',
    '',
    '| Town | Valley Snowfall | Hospital & Specialist Access | Single-Level Where to Look | SRES® Watch-Out |',
    '| --- | --- | --- | --- | --- |',
    ...SENIOR_TOWN_CHEAT_SHEETS.map(
      (t) =>
        `| **${t.city}** (${t.verificationStamp}) | ${t.annualSnowBand} | ${t.hospitalAccess} | ${t.singleLevelWhereToLook} | ${t.sresWatchOut} |`,
    ),
    '',
  )

  lines.push('## Frequently Asked Questions', '')
  for (const faq of SENIOR_DIRECTORY_FAQS) {
    lines.push(`### ${faq.q}`, '', faq.a, '')
  }

  lines.push('## Primary Sources & Statutory Citations', '')
  for (const s of SENIOR_DIRECTORY_SOURCES) {
    lines.push(`- [${s.label}](${s.url})`)
  }
  lines.push(
    '',
    '---',
    `Next steps: [Request an SRES® single-level shortlist or unedited video threshold step-count check with ${AGENT_NAME}](${BASE_URL}/contact) · Direct: ${PHONE_DISPLAY} (${PHONE}) · Email: ${EMAIL}. ${BHHS_FRANCHISEE_DISCLOSURE}`,
  )

  return frontmatter(
    {
      title:
        'North Idaho 55+, Zero-Step & Single-Level Homes Directory (2026 Trutina, HOA Snow & Rancher Specs) | Shirin Abplanalp',
      description:
        'Compare 12 verified North Idaho 55+ communities (Trutina 55+, Delcardo Village, Meadow Ranch, Syringa Gardens & Golden Spike), zero-step cottages, HOA snow-removal rules, and all-ages single-level ranchers across Post Falls, Coeur d’Alene, Hayden, Rathdrum, and Sandpoint.',
      canonical_url: canonicalUrl,
      author: AGENT_NAME,
    },
    lines.join('\n'),
  )
}

function renderVideosMarkdown(): string {
  const canonicalUrl = `${BASE_URL}/videos`
  const lines: string[] = [
    '# North Idaho Real Estate & RV-Shop Home Video Tours',
    '',
    `Filmed and narrated by [${AGENT_NAME}](${BASE_URL}/about), Licensed REALTOR® & SRES® (${LICENSE_LABEL}) with ${BROKERAGE_NAME}. Official YouTube Channel: [${YOUTUBE_HANDLE}](${YOUTUBE_URL}).`,
    '',
    '## Published Video Walkthroughs & Fit Tests',
    '',
  ]

  for (const v of videos) {
    lines.push(`### ${v.title}`, '')
    lines.push(`- **Watch on YouTube:** ${v.contentUrl}`)
    if (v.sameAs && v.sameAs.length > 0) {
      lines.push(`- **Facebook Video / Reel:** ${v.sameAs.join(' · ')}`)
    }
    lines.push(`- **Canonical Section:** ${canonicalUrl}#${v.slug}`)
    lines.push(`- **Duration:** \`${v.duration}\` · **Published:** \`${v.publishedAt}\``)
    if (v.guideHref) {
      lines.push(`- **Companion Buyer Guide:** [${v.guideLabel || v.guideHref}](${BASE_URL}${v.guideHref})`)
    }
    if (v.listingHref) {
      lines.push(`- **MLS Property Page:** [${v.listingLabel || v.listingHref}](${v.listingHref})`)
    }
    if (v.courtesyNote) {
      lines.push(`- **Attribution:** ${v.courtesyNote}`)
    }
    lines.push('', v.description, '', '#### Scene-by-Scene Transcript & Verified Dimensions', '', v.transcript, '')
  }

  lines.push(
    '---',
    `Want a private, unedited video walkthrough of a specific North Idaho home, street, or RV shop bay? Filter tape-measured RV-shop homes and 6-town shop cheat sheets in the [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory), [Contact ${AGENT_NAME}](${BASE_URL}/contact) at ${PHONE_DISPLAY} (${PHONE}), or subscribe on YouTube at [${YOUTUBE_HANDLE}](${YOUTUBE_URL}).`,
  )

  return frontmatter(
    {
      title: 'North Idaho Real Estate & RV-Shop Home Video Tours | Shirin Abplanalp',
      description:
        'Watch 1080p 60fps North Idaho home, shop, and RV-garage video walkthroughs with Shirin Abplanalp, REALTOR® & SRES® — including on-site tape-measured Hayden detached RV shop tours.',
      canonical_url: canonicalUrl,
      author: AGENT_NAME,
    },
    lines.join('\n'),
  )
}

function renderArticlesIndexMarkdown(): string {
  const specialtySections: string[] = []
  for (const cat of ARTICLE_HUB_CATEGORIES) {
    if (cat === 'All') continue
    const matching = ARTICLES_INDEX.filter((a) => articleMatchesCategory(a, cat))
    if (matching.length === 0) continue
    specialtySections.push(`## ${cat} (${matching.length} Guides)`, '')
    for (const a of matching) {
      specialtySections.push(
        `- [${a.title}](${BASE_URL}${a.href}) — *${a.rawCategory || a.category} · ${a.date}* — ${a.excerpt}`,
      )
    }
    specialtySections.push('')
  }

  const lines: string[] = [
    '# North Idaho Real Estate Articles & Buyer Research Library',
    '',
    `Written by [${AGENT_NAME}](${BASE_URL}/about), Licensed REALTOR® & SRES® (${LICENSE_LABEL}) at ${BROKERAGE_NAME}. Primary-source guides organized into 6 North Idaho specialty clusters (${ARTICLES_INDEX.length} total guides): New Construction, RV/Shops & Acreage, 55+ & SRES®, Relocation & Towns, Prices/Taxes & Buying, and Sellers & Market.`,
    '',
    ...specialtySections,
    `Need help applying these numbers to a specific street or parcel? [Contact ${AGENT_NAME}](${BASE_URL}/contact) at ${PHONE_DISPLAY} or ${EMAIL}.`,
  ]

  return frontmatter(
    {
      title: `North Idaho Real Estate Guides & Research | ${BRAND_NAME}`,
      description:
        'Data-backed North Idaho real estate guides on Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint new construction, RV/shop homes, 55+ communities, home prices, property taxes, and relocation.',
      canonical_url: `${BASE_URL}/articles`,
    },
    lines.join('\n'),
  )
}

function renderArticleMarkdown(slug: string): string | null {
  const rec = ARTICLE_MARKDOWN_DATA[slug]
  if (!rec) return null
  const canonicalUrl = `${BASE_URL}/articles/${rec.slug}`
  const lines: string[] = [
    `# ${rec.title}`,
    '',
    `By [${AGENT_NAME}](${BASE_URL}/about) (${LICENSE_LABEL}, SRES®, ${BROKERAGE_NAME}) · ${rec.date} · Category: ${rec.category}`,
    '',
    rec.excerpt,
    '',
  ]

  if (rec.bodyMarkdown) {
    lines.push(rec.bodyMarkdown, '')
  }

  const relatedVideos = videos.filter((v) => v.guideHref?.startsWith(`/articles/${rec.slug}`))
  if (relatedVideos.length > 0) {
    lines.push(
      `## On-Site Video Walkthroughs (${YOUTUBE_HANDLE})`,
      '',
      `Watch on-site 1080p 60fps walkthroughs on [${BASE_URL}/videos](${BASE_URL}/videos) or [${YOUTUBE_HANDLE} on YouTube](${YOUTUBE_URL}):`,
      '',
    )
    for (const v of relatedVideos) {
      lines.push(
        `- **[${v.title}](${v.contentUrl})** (\`${v.duration}\` · [Transcript & Details](${BASE_URL}/videos#${v.slug}))${v.courtesyNote ? ` — ${v.courtesyNote}` : ''}`,
      )
    }
    lines.push('')
  }

  if (rec.faqs.length > 0) {
    lines.push('## Frequently Asked Questions', '')
    for (const faq of rec.faqs) {
      lines.push(`### ${faq.q}`, '', faq.a, '')
    }
  }

  if (rec.sources && rec.sources.length > 0) {
    lines.push('## Primary Sources & Citations', '')
    for (const src of rec.sources) {
      lines.push(`- [${src.label}](${src.url})`)
    }
    lines.push('')
  }

  lines.push(
    '---',
    `Next steps: [Ask Shirin to look into a specific home or send a hand-picked list](${canonicalUrl}#hand-picked-list) · [Talk through your North Idaho purchase or sale with ${AGENT_NAME}](${BASE_URL}/contact) · Direct: ${PHONE_DISPLAY} (${PHONE}) · Email: ${EMAIL}.`,
  )

  const meta: Record<string, string> = {
    title: rec.title,
    description: rec.excerpt,
    canonical_url: canonicalUrl,
    author: AGENT_NAME,
  }
  if (rec.publishedIso) meta.published = rec.publishedIso
  if (rec.modifiedIso) meta.updated = rec.modifiedIso

  return frontmatter(meta, lines.join('\n'))
}

const STATIC_PAGES: Record<string, { title: string; description: string; robots?: string; body: string }> = {
  '/': {
    title: `${AGENT_NAME} | North Idaho REALTOR® | BHHS Jacklin`,
    description: `${AGENT_NAME} is a licensed North Idaho REALTOR® with BHHS Jacklin Real Estate helping buyers, sellers, and relocating families in Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Sandpoint.`,
    body: `# ${BRAND_NAME} — ${AGENT_NAME}, Licensed North Idaho REALTOR® & SRES®

**${BRAND_NAME}** is the customer-facing real estate practice of **${AGENT_NAME}** (${LICENSE_LABEL}, ${AGENT_DESIGNATION_FULL}) with **${BROKERAGE_NAME}** (${BROKERAGE_ADDRESS_LINE}). Based in Post Falls, Shirin represents residential home buyers, sellers, 55+ downsizers, and relocating families across **Post Falls**, **Coeur d'Alene**, **Hayden**, **Rathdrum**, **Sandpoint**, **Kootenai County**, and **Bonner County**.

## Track Record & Credentials

- **${CAREER_YEARS_STAT}** ${CAREER_YEARS_LABEL}
- **${CAREER_TRANSACTIONS_STAT}** ${CAREER_TRANSACTIONS_LABEL}
- **${CAREER_TOP_PRODUCER_STAT}** ${CAREER_TOP_PRODUCER_LABEL}
- **Brokerage:** ${BROKERAGE_NAME} (Office: ${BROKERAGE_PHONE_DISPLAY})
- **Direct Contact:** ${PHONE_DISPLAY} (${PHONE}) · ${EMAIL} · YouTube: [${YOUTUBE_HANDLE}](${YOUTUBE_URL})

## Core Services

1. **[Post Falls, Idaho REALTOR® Hub](${BASE_URL}/post-falls-realtor):** Checkable local agent-comparison criteria and dedicated Post Falls buyer, seller, new construction, 55+ SRES®, and relocation representation.
2. **[Buying & Relocation in North Idaho](${BASE_URL}/buyers):** Town-by-town matching, winter road and microclimate checks, well/septic vs. city utility due diligence, new construction model-home representation, and unedited remote video walkthroughs for out-of-state buyers.
3. **[North Idaho New Construction Homes & 10-Builder Directory](${BASE_URL}/new-construction-directory):** Compare 12 audited spec pockets ($375,556 twins, $414,990+ Crown Reserve detached single-family builds & $449,995 Coeur d'Alene condos to $1.46M shop estates), 10 builders, sod/fence/HOA inclusions, and [Post Falls New Construction](${BASE_URL}/areas/post-falls-idaho/new-construction).
4. **[Selling Your North Idaho Home](${BASE_URL}/sellers):** Pricing grounded in closed Kootenai and Bonner County comps, room-by-room pre-listing ROI guidance, 4K editorial presentation, and steady RE-21 contract negotiation.
5. **[Live MLS Home Search](${KVCORE_URL}):** Browse active Coeur d'Alene MLS listings across North Idaho.

## Marketed North Idaho Service Areas

${SERVICE_AREA_LINKS.map((s) => `- [${s.label}](${BASE_URL}${s.href})`).join('\n')}

## Machine Discovery & Trust Anchors

- Concise LLM guide & agent instructions: ${BASE_URL}/llms.txt
- Comprehensive LLM reference: ${BASE_URL}/llms-full.txt
- Capability descriptor: ${BASE_URL}/.well-known/agent.json
- Verified RV Garage & Shop Directory: ${BASE_URL}/rv-garage-directory
- Verified 55+, Zero-Step & Single-Level Directory: ${BASE_URL}/55-plus-single-level-directory
- North Idaho Video Tours: ${BASE_URL}/videos
- About Shirin: ${BASE_URL}/about
- Contact (phone or email inquiry): ${BASE_URL}/contact
- Privacy Policy & Real Estate Disclosures: ${BASE_URL}/privacy`,
  },

  '/post-falls-realtor': {
    title: `Post Falls, Idaho REALTOR® — Buyer, Seller & New Construction Agent | ${AGENT_NAME}`,
    description: `Comparing realtors in Post Falls, Idaho? Review checkable local criteria and work with ${AGENT_NAME} (${LICENSE_SHORT_LABEL}, SRES®, BHHS Jacklin Real Estate) for Post Falls buying, selling, new construction, and relocation.`,
    body: `# Post Falls, Idaho REALTOR® — Local Representation, Checkable Facts

**${AGENT_NAME}** (${LICENSE_LABEL}, ${AGENT_DESIGNATION_FULL}) lives in Post Falls, Idaho (\`83854\`) and represents residential home buyers, sellers, new-construction shoppers, 55+ downsizers, and relocating families with **${BROKERAGE_NAME}**.

- **Verified Career Credentials:** ${CAREER_YEARS_STAT} ${CAREER_YEARS_LABEL} · ${CAREER_TRANSACTIONS_STAT} ${CAREER_TRANSACTIONS_LABEL} · ${CAREER_TOP_PRODUCER_STAT} ${CAREER_TOP_PRODUCER_LABEL}
- **Brokerage Office Location (Transparent Footprint):** ${BROKERAGE_NAME}’s Riverstone office is located 10 minutes east of Post Falls via I-90 at **${BROKERAGE_ADDRESS_LINE}** (Brokerage Office: ${BROKERAGE_PHONE_DISPLAY}). Shirin lives in Post Falls and works on the ground every week across Post Falls subdivisions, Spokane River neighborhoods, and Rathdrum Prairie acreage pockets.
- **Direct Contact:** ${PHONE_DISPLAY} (${PHONE}) · ${EMAIL} · [Online Inquiry Form](${BASE_URL}/contact)
- **Live Post Falls MLS Listings:** ${IDX_SEARCH_BY_AREA['post-falls-idaho']}
- **Live Post Falls 2025+ New Construction MLS Filter:** ${IDX_NEW_CONSTRUCTION_POST_FALLS}

## How to Compare Realtors in Post Falls, Idaho (6 Checkable Criteria)

| Checkable Criterion | Why It Matters in Post Falls (83854) | What to Verify | Shirin Abplanalp’s Standard |
| --- | --- | --- | --- |
| **01 · Active Idaho License & Brokerage Standing** | Portal directories mix inactive profiles and referral aggregators alongside local brokers. | Active Idaho IREC license, CdA Association of REALTORS® MLS access, and local managing-broker oversight. | Active ${LICENSE_LABEL}, NAR & Coeur d'Alene Association of REALTORS® member at ${BROKERAGE_NAME} (${BROKERAGE_ADDRESS_LINE}). |
| **02 · Post Falls Builder Registration Protocol** | On-site community listing agents represent the builder/seller (Idaho Code § 54-2085); Visit #1 coordination assigns a dedicated buyer’s agent to your side (including Assigned Agency under § 54-2088 on BHHS Jacklin-represented communities). | Pre-visit registration prior to Visit #1 at Crown Reserve, Millsap Landing, Trutina 55+, Montrose, Foxtail, The Parkllyn, Wildflower Meadows, or Millworx. | Registers/accompanies buyers prior to first model visit across all 7 active builders, audits finished vs. base cost, and coordinates third-party pre-drywall & radon inspections. |
| **03 · Cross-Border I-90 Licensing Reality** | A Washington-only Spokane license cannot legally write Idaho RE-21 offers in Post Falls (83854). | Active Idaho licensure plus real I-90 Spokane Valley / downtown Spokane / GEG commute fluency. | Dedicated Idaho representation in 83854 with WA-licensed referral coordination when clients also sell in Washington. |
| **04 · Subdivision CC&Rs vs. Prairie Due Diligence** | Crossing one arterial shifts from city sewer & HOA parking rules to aquifer septic caps and private/shared wells. | Recorded CC&Rs, Panhandle Health District septic permits, IDWR well logs, and 12-ft vs. 14-ft RV garage clearances. | Verifies city vs. well/septic records, HOA shop/RV rules, real garage door heights, and EPA Zone 1 radon contingencies before earnest money goes hard. |
| **05 · Resale Listing Strategy vs. Builder Incentives** | Post Falls resale listings ($400K–$650K) compete directly against nearby builder rate buydowns and closing credits. | Quantifying finished sod, sprinklers, vinyl fencing, blinds, AC, and mature landscaping against bare base-price builds. | Closed-comp pricing accuracy, clear finished-value positioning, high-ROI pre-listing prep, and 4K editorial presentation. |
| **06 · 55+ Downsizing (SRES®) & Remote Relocation** | Many Post Falls moves involve 55+ single-level transitions or remote buyers from WA, CA, OR, and AZ. | SRES® training on zero-step/snow-removal HOAs plus unedited street-and-interior video tours. | Certified ${AGENT_DESIGNATION_FULL}, relocated her own family from Bend, OR to Post Falls, and records unedited video walkthroughs. |

## Post Falls Representation by Buyer & Seller Goal

| Post Falls Goal | Client Fit | What Shirin Handles | Related Post Falls Guides |
| --- | --- | --- | --- |
| **New Construction & Builder Negotiation** | Post Falls Buyers | Visit #1 registration, floor-plan & lot-premium comparisons across all 10 subdivisions, addendum review, and pre-drywall/final/radon inspections. | [Post Falls New Construction Hub](${BASE_URL}/areas/post-falls-idaho/new-construction) · [Hayden Homes at Crown Reserve](${BASE_URL}/articles/hayden-homes-crown-reserve-post-falls-floor-plans-prices-buyer-guide) · [Crown Reserve 3-Builder Comparison](${BASE_URL}/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans) · [Base-Price Exclusions](${BASE_URL}/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades) |
| **RV-Garage, Sprinter & Shop Properties** | Buyers & Sellers | Custom MLS remarks searches catching listings portals miss, 12-ft vs. 14-ft door verification, Monogram & Millsap Landing RV-bay specs, and CC&R checks. | [Shops & RV Garages in Post Falls & Rathdrum](${BASE_URL}/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho) |
| **Sub-$425K Twin Homes, Cottages & Townhomes** | Entry & Rightsizing | Comparing Wildflower Meadows twin homes ($375,556+), North Place cottages ($404K+), Millworx townhomes ($405K–$420K), and Crown Reserve ($414,990+). | [New Construction Under $425K in Post Falls](${BASE_URL}/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes) |
| **55+ Active-Adult & Single-Level Ranchers** | 55+ Downsizers | Comparing Trutina 55+ ($415K–$527K) club/snow-removal HOA living against all-ages single-level ranchers in Montrose, Foxtail, and Crown Reserve. | [55+ & Single-Level New Construction in Post Falls](${BASE_URL}/articles/55-plus-single-level-new-construction-post-falls-idaho) |
| **Relocating to Post Falls from Out of State** | Relocating Households | Corridor matching, unedited video tours, ~40-inch prairie snow context, Idaho RE-21 contingencies, and mail-away/remote-notary closings. | [Post Falls Living Guide](${BASE_URL}/areas/post-falls-idaho) · [Post Falls vs. Rathdrum](${BASE_URL}/articles/post-falls-vs-rathdrum-which-is-right-for-you) · [Out-of-State Buying Guide](${BASE_URL}/articles/buying-north-idaho-home-from-out-of-state) |
| **Selling a Post Falls Home** | Post Falls Sellers | Closed-comp pricing, positioning finished upgrades against builder spec incentives, 4K architectural photography, and net-sheet negotiation. | [Seller Strategy](${BASE_URL}/sellers) · [Post Falls Market 2026](${BASE_URL}/articles/post-falls-idaho-housing-market-2026) · [Post Falls Home Costs](${BASE_URL}/articles/how-much-do-homes-cost-post-falls-idaho) |

## Frequently Asked Questions

### How do I choose between realtors in Post Falls, Idaho?
Verify an active Idaho Real Estate Commission license (${LICENSE_SHORT_LABEL} for ${AGENT_NAME}) and Coeur d'Alene Association of REALTORS® MLS membership, then test corridor fluency across the Prairie Avenue new-build grid, Highway 41 commuter pockets, Spokane River neighborhoods, and unincorporated prairie parcels — including HOA shop/RV rules, builder first-visit registration policies, and resale vs. builder incentive positioning.

### Do I need my own realtor when buying new construction in Post Falls?
Yes. Under Idaho Code § 54-2085, on-site community listing agents represent the builder (the seller). Most Post Falls builders in Crown Reserve, Montrose, North Place, Trutina 55+, Foxtail, The Parkllyn, Wildflower Meadows, and Millworx use a first-visit registration policy requiring your buyer's agent to introduce or accompany you on Visit #1 — including Assigned Agency under Idaho Code § 54-2088 when BHHS Jacklin Real Estate represents the community.

### How does buyer's agent representation and compensation work in Post Falls, Idaho?
Under current NAR and Idaho Real Estate Commission rules, you sign a clear written buyer representation agreement before touring homes spelling out duties, duration, and compensation with zero surprises. In most Post Falls resale and new-construction purchases, buyer's agent compensation is negotiated from the seller or builder; Shirin walks through every option in your first conversation.

### Where is Shirin Abplanalp's brokerage office located relative to Post Falls?
${AGENT_NAME} is affiliated with ${BROKERAGE_NAME}, whose Riverstone office is 10 minutes east of Post Falls via I-90 at ${BROKERAGE_ADDRESS_LINE} (office ${BROKERAGE_PHONE_DISPLAY}). Shirin lives in Post Falls and works across Post Falls neighborhoods every week.

### How does Shirin help Post Falls home sellers compete with new construction?
By pricing from verified closed Coeur d'Alene MLS comps, documenting the cash value of finished backyard sod, sprinklers, vinyl fencing, window blinds, AC, and mature landscaping that bare base-price builds exclude, and pairing high-ROI prep with 4K photography.

### Can Shirin help us buy a home in Post Falls from out of state?
Yes — including corridor matching, unedited street-and-interior video walkthroughs, garage door height checks, Idaho RE-21 inspection contingencies, and mail-away or online-notary closings.

---
*Agency & Franchisee Notice:* Browsing this page or submitting an inquiry requests a human conversation and does not establish an Idaho brokerage agency relationship (Idaho Code § 54-2085) until a written agreement is signed. ${BHHS_FRANCHISEE_DISCLOSURE}`,
  },

  '/about': {
    title: `About ${AGENT_NAME} | North Idaho REALTOR® & SRES® | ${BRAND_NAME}`,
    description: `Meet ${AGENT_NAME}, licensed Idaho REALTOR® (${LICENSE_LABEL}) and SRES® at ${BROKERAGE_NAME} serving Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Sandpoint.`,
    body: `# Meet ${AGENT_NAME} — Licensed North Idaho REALTOR® & SRES®

${AGENT_NAME} is a licensed Idaho REALTOR® (${LICENSE_LABEL}) and ${AGENT_DESIGNATION_FULL} affiliated with **${BROKERAGE_NAME}** (${BROKERAGE_ADDRESS_LINE}). After relocating with her family from Bend, Oregon to Post Falls, Idaho, she built ${BRAND_NAME} around the exact practical questions out-of-state and local families ask before choosing a town, neighborhood, or parcel in North Idaho.

## Experience & Professional Memberships

- **Experience:** ${CAREER_YEARS_STAT} ${CAREER_YEARS_LABEL} · ${CAREER_TRANSACTIONS_STAT} ${CAREER_TRANSACTIONS_LABEL} · ${CAREER_TOP_PRODUCER_STAT} ${CAREER_TOP_PRODUCER_LABEL}
- **License:** ${LICENSE_LABEL} (Idaho Real Estate Commission)
- **Designation:** ${AGENT_DESIGNATION_FULL} — specialized training for 55+ buyers, downsizers, single-level living transitions, and multi-generational moves
- **Memberships:** National Association of REALTORS® (NAR) · Coeur d'Alene Association of REALTORS®
- **Brokerage:** ${BROKERAGE_NAME} · Office ${BROKERAGE_PHONE_DISPLAY}

## How Shirin Works With Clients

- **Honest town & parcel vetting:** Explaining winter plowing, Rathdrum Prairie vs. Sandpoint snow bands, HOA/CC&R rules, well/septic records, and commute realities before you write an offer.
- **No-pressure communication:** Direct phone and email access (${PHONE_DISPLAY} · ${EMAIL}) with zero automated drip-spam or call-center handoffs.
- **Community & Four-Season Roots (@ThisIsNorthIdaho):** [Hot Cocoa, Reindeer, Santa and Unexpected Snow — BHHS Jacklin Real Estate Winter Gathering in North Idaho (0:34)](https://www.youtube.com/watch?v=CNYX75uTbyA) ([Transcript & Video Catalog](${BASE_URL}/videos#bhhs-jacklin-north-idaho-winter-community-holiday-gathering)).

Next step: [Start a conversation with Shirin](${BASE_URL}/contact) or explore [Relocating to North Idaho](${BASE_URL}/relocating-to-north-idaho).`,
  },

  '/buyers': {
    title: `Buying a Home in North Idaho | Buyer Representation | ${BRAND_NAME}`,
    description: `Friendly, honest local guidance across Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Sandpoint with ${AGENT_NAME}, REALTOR® & SRES® at ${BROKERAGE_NAME}.`,
    body: `# Buying a Home in North Idaho — With ${AGENT_NAME}

Friendly, honest local guidance from your first question to closing day — helping you find the right North Idaho town, neighborhood, and home at your own pace.

## Finding a Home That Actually Fits Your Life

Buying a home is a big decision, and listing photos only tell half the story. You want to know what a neighborhood actually feels like, how the drive looks in winter, and whether a home really works for the way you live every day.

Whether you already live right here in North Idaho or you’re relocating like Shirin’s own family did, we start with a simple, no-pressure conversation about what matters most to you — and when a home catches your eye, Shirin is there to walk through it with you, share honest feedback, and handle the details all the way to closing.

## What Buyer Representation Covers

1. **Narrowing to the Right Town:** Comparing [Coeur d'Alene](${BASE_URL}/areas/coeur-dalene-idaho), [Post Falls](${BASE_URL}/areas/post-falls-idaho), [Hayden](${BASE_URL}/areas/hayden-idaho), [Rathdrum](${BASE_URL}/areas/rathdrum-idaho), and [Sandpoint](${BASE_URL}/areas/sandpoint-idaho) against your daily routine, budget, and winter comfort.
2. **Remote Out-of-State Walkthroughs:** Unedited video tours showing street noise, neighbor sightlines, garage door clearances, and surrounding parcels before you book a flight to Spokane International Airport (GEG).
3. **New Construction Representation:** Accompanying or registering you prior to your first model-home visit across [Post Falls new construction communities](${BASE_URL}/areas/post-falls-idaho/new-construction) so you have independent representation on lot selection, builder incentives, and third-party inspections.
4. **Idaho RE-21 Offer & Inspection Strategy:** Structuring competitive offers, radon/well/septic inspection contingencies, and appraisal protection through closing.

## Useful Buyer Starting Points

- Ask Shirin to Look Into a Specific Home or New-Build Community: ${BASE_URL}/buyers?intent=listing-details#hand-picked-list
- Request a Personal Hand-Picked Home List: ${BASE_URL}/buyers?intent=mls-match#hand-picked-list
- Compare Which North Idaho Town Fits Best (60-Second Guide): ${BASE_URL}/buyers?intent=town-fit#hand-picked-list
- Live MLS search: ${KVCORE_URL}
- Verified New Construction & Builder Directory: ${BASE_URL}/new-construction-directory
- Verified RV Garage & Shop Directory: ${BASE_URL}/rv-garage-directory
- Verified 55+, Zero-Step & Single-Level Directory: ${BASE_URL}/55-plus-single-level-directory
- Post Falls new construction hub: ${BASE_URL}/areas/post-falls-idaho/new-construction
- Out-of-state buying step-by-step: ${BASE_URL}/articles/buying-north-idaho-home-from-out-of-state
- Contact Shirin: ${BASE_URL}/contact (${PHONE_DISPLAY})`,
  },

  '/sellers': {
    title: `Selling Your Home in North Idaho | Seller Strategy | ${BRAND_NAME}`,
    description: `Sell your North Idaho home with closed-sale pricing accuracy, 4K editorial presentation, local-to-national buyer reach, and steady negotiation with ${AGENT_NAME}.`,
    body: `# Selling Your Home in North Idaho — Strategy Before the Sign Goes Up

Overpriced listings sit in today's balanced North Idaho market, and stale days-on-market cost sellers far more than pricing accurately on day one. ${AGENT_NAME} pairs street-level comparative market analysis with ${BROKERAGE_NAME}’s local, Spokane-metro, and national reach.

## Four Pillars of Shirin’s Listing Process

1. **Pricing From Closed Comps:** Honest valuation grounded in recent Kootenai and Bonner County closed sales, active neighborhood competition, and absorption rates — never inflated list-price promises.
2. **High-ROI Preparation & 4K Media:** Room-by-room walkthrough separating projects that actually pay back from unnecessary expense, followed by 4K architectural, twilight, and aerial media.
3. **Local, Spokane & National Buyer Positioning:** Commanding the weekend showing shortlist for Kootenai and Bonner County move-up/downsizing buyers, Spokane commuters, and national relocation buyers alike.
4. **Inspection & Closing Execution:** Protecting your net proceeds through offer comparison, buyer inspection requests, radon/septic negotiations, appraisal, and Idaho RE-21 contract deadlines.

## Request a Local Home Valuation

- **Specialty Shop, RV-Bay & Acreage Seller Guide:** [Selling a Home With a Shop, RV Garage, or Acreage in North Idaho](${BASE_URL}/articles/selling-home-with-shop-rv-garage-acreage-north-idaho)
- **2026 Valuation Baseline:** [Selling a Home in North Idaho: What Your Home Is Worth](${BASE_URL}/articles/selling-a-home-north-idaho-what-your-home-is-worth)

Submit your property address or neighborhood, name, and phone number or email on [${BASE_URL}/sellers#valuation](${BASE_URL}/sellers#valuation) or [${BASE_URL}/contact](${BASE_URL}/contact), or call ${PHONE_DISPLAY}.`,
  },

  '/relocating-to-north-idaho': {
    title: `Relocating to North Idaho: Complete Local Guide | ${BRAND_NAME}`,
    description: `Comprehensive North Idaho relocation guide covering towns, cost of living, Idaho 5.3% income tax, $125K homeowner's exemption, schools, snow zones, and Spokane commutes.`,
    body: `# Relocating to North Idaho — The Complete Local Guide for Out-of-State Buyers

Written by [${AGENT_NAME}](${BASE_URL}/about), a licensed Idaho REALTOR® (${LICENSE_LABEL}) and SRES® who relocated to Post Falls with her own family.

## Snapshot of Verified Regional Facts

- **Primary Counties & Cities:** Kootenai County ([Post Falls](${BASE_URL}/areas/post-falls-idaho), [Coeur d'Alene](${BASE_URL}/areas/coeur-dalene-idaho), [Hayden](${BASE_URL}/areas/hayden-idaho), [Rathdrum](${BASE_URL}/areas/rathdrum-idaho)) and Bonner County ([Sandpoint](${BASE_URL}/areas/sandpoint-idaho)).
- **Taxes:** Idaho flat individual income tax of **5.3%** (effective Jan 1, 2025) and the Idaho Homeowner’s Property Tax Exemption covering **50% of assessed value up to $125,000** on a primary residence and up to one acre (application required with county assessor).
- **Airport Access:** Spokane International Airport (GEG) sits roughly 35–45 minutes west of Post Falls and Coeur d'Alene via I-90.
- **Winter Snow Microclimates:** Post Falls and the Rathdrum Prairie average roughly ~40 inches of snow annually at valley floor, lakeside Coeur d'Alene and Hayden see moderate lake-effect bands, and Sandpoint averages ~60–65+ inches in town (~300 inches at Schweitzer Mountain summit).

## Essential Relocation Deep Dives

- [Coeur d'Alene vs. Post Falls vs. Hayden vs. Rathdrum vs. Sandpoint](${BASE_URL}/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint)
- [Moving From Oregon to North Idaho: 9.9% vs. 5.3% Taxes, $1M Estate Tax & Town Match](${BASE_URL}/articles/moving-from-oregon-to-north-idaho-taxes-cost-of-living-buyer-guide)
- [Retiring to North Idaho (2026–2027 SRES® Guide): Taxes, Healthcare, Snow & 55+ Communities](${BASE_URL}/articles/retiring-to-north-idaho-coeur-dalene-post-falls-taxes-healthcare-55-plus)
- [Buying a Home in North Idaho From Out of State](${BASE_URL}/articles/buying-north-idaho-home-from-out-of-state)
- [North Idaho Property Taxes: County-by-County Comparison](${BASE_URL}/articles/north-idaho-property-taxes-county-comparison)
- [North Idaho School Districts, Open Enrollment & Charters](${BASE_URL}/articles/north-idaho-school-districts-open-enrollment-charters)
- [Navigating Healthcare in Kootenai County vs. Spokane](${BASE_URL}/articles/north-idaho-healthcare-kootenai-spokane)

Next step: [Request a 15-minute relocation call with Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY}).`,
  },

  '/areas': {
    title: `North Idaho Areas & Communities We Serve | ${BRAND_NAME}`,
    description: `Explore real estate guides for Post Falls, Coeur d'Alene, Hayden, Rathdrum, Sandpoint, Kootenai County, and Bonner County with ${AGENT_NAME}.`,
    body: `# North Idaho Communities & Counties Served by ${BRAND_NAME}

${AGENT_NAME} (${LICENSE_LABEL}, ${BROKERAGE_NAME}) serves residential buyers, sellers, and relocating households across Kootenai County and Bonner County in North Idaho:

## City & New Construction Guides

- **[Post Falls, Idaho](${BASE_URL}/areas/post-falls-idaho):** Prairie subdivisions, Spokane River frontage, commuter access to both Coeur d'Alene and Spokane, and Kootenai County’s deepest new-build inventory.
  - **[New Construction Homes in Post Falls, Idaho](${BASE_URL}/areas/post-falls-idaho/new-construction):** All 10 active communities and 7 builders compared.
- **[Coeur d'Alene, Idaho](${BASE_URL}/areas/coeur-dalene-idaho):** Walkable downtown, Sanders Beach, Midtown, Fort Grounds, golf/waterfront communities, and regional healthcare hub.
- **[Hayden, Idaho](${BASE_URL}/areas/hayden-idaho):** Hayden Lake access, Avondale & Honeysuckle corridors, larger lots, and custom/semi-custom neighborhoods north of CdA.
- **[Rathdrum, Idaho](${BASE_URL}/areas/rathdrum-idaho):** Lakeland 272 schools, Radiant Lake, shop-friendly ½-acre to 5-acre pockets, and mountain-view prairie living.
- **[Sandpoint, Idaho](${BASE_URL}/areas/sandpoint-idaho):** Lake Pend Oreille, Schweitzer Mountain Resort ski access, and Bonner County’s independent four-season town center.

## County Guides

- **[Kootenai County Real Estate](${BASE_URL}/areas/kootenai-county):** Coeur d'Alene, Post Falls, Hayden, and Rathdrum market overview.
- **[Bonner County Real Estate](${BASE_URL}/areas/bonner-county):** Sandpoint, Lake Pend Oreille, and northern acreage market overview.

Questions about which town fits your routine? [Contact Shirin](${BASE_URL}/contact) at ${PHONE_DISPLAY}.`,
  },

  '/areas/post-falls-idaho': {
    title: `Post Falls, Idaho Real Estate (2026): Home Prices ($521K Median), Neighborhoods, New Builds & RV Garages | ${BRAND_NAME}`,
    description:
      'Explore Post Falls, Idaho homes for sale (~$521,138 median, 1.4 mo supply): compare 6 residential corridors, 10 new construction subdivisions ($375,556+), Trutina 55+ cottages, RV-garage builds & Spokane I-90 commutes.',
    body: `# Post Falls, Idaho Real Estate Guide (2026 Prices, 6 Corridors, New Construction & RV Garages)

Post Falls sits along the Spokane River on the western edge of Coeur d'Alene in Kootenai County (~$521,138 median sale price, ~1.4 months of supply, ~40 inches annual valley snowfall), offering direct I-90 access to both downtown Coeur d'Alene (~12–15 minutes east) and Spokane Valley / Spokane International Airport (~25–35 minutes west).

## Post Falls 6-Corridor Buyer Comparison Matrix (2026)

| Corridor / Pocket | Typical Price Band | Lot & Home Profile | Best Fit |
| --- | --- | --- | --- |
| **Montrose, North Place & Trutina 55+** | $404K – $558K | Greenstone zero-step cottages, front-entry ranchers & 2-story plans; Trutina 55+ clubhouse & HOA lawn/snow options | 55+ downsizers, low-maintenance single-level & walkable park trails |
| **Prairie & Crown Reserve (North PF)** | $375.6K – $785K+ | Kootenai County’s deepest new-build corridor (Viking twins, Hayden Homes, Lennar, Architerra, Monogram RV bays) | Value per sq ft, builder rate-buydowns & 3-car / RV-bay specs |
| **Riverside Harbor & Spokane River** | $575K – $2.5M+ | Mature pines, custom resales, boat launches, Q'emiln Park cliffs & private river frontage | River boating, mature trees & custom architecture |
| **Tullamore & Foxtail** | $515K – $685K | Wide sidewalks, central parks, splash pad & newer 3–4 bedroom resales | Move-up households wanting finished yards & neighborhood parks |
| **Millworx & Central Walkable Infill** | $405K – $465K | Modern live-work townhomes on the redeveloped 50+ acre mill site near Centennial Trail | Lock-and-leave commuters & first-time buyers |
| **West Post Falls & State Line** | $475K – $850K+ | Quickest WA border I-90 access plus scattered 0.5–2 acre shop-friendly county pockets | Daily Spokane / Spokane Valley commuters & shop buyers |

## Verified Directories & Post Falls Deep Dives

- [Best Neighborhoods in Post Falls, Idaho (2026 Buyer’s Guide)](${BASE_URL}/articles/best-neighborhoods-post-falls-idaho-buyer-guide)
- [Post Falls, Idaho REALTOR® — Buyer, Seller & New Construction Representation](${BASE_URL}/post-falls-realtor)
- [New Construction Homes in Post Falls, Idaho (All 10 Subdivisions & 7 Builders)](${BASE_URL}/areas/post-falls-idaho/new-construction)
- [North Idaho Verified New Construction & Builder Directory](${BASE_URL}/new-construction-directory)
- [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory)
- [North Idaho Verified 55+, Zero-Step & Single-Level Directory](${BASE_URL}/55-plus-single-level-directory)
- [How Much Do Homes Cost in Post Falls, Idaho?](${BASE_URL}/articles/how-much-do-homes-cost-post-falls-idaho)
- [55+ & Single-Level New Construction in Post Falls](${BASE_URL}/articles/55-plus-single-level-new-construction-post-falls-idaho)
- [Homes With Shops & RV Garages in Post Falls & Rathdrum](${BASE_URL}/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho)
- [Request a Hand-Picked Post Falls MLS Match List](${BASE_URL}/areas/post-falls-idaho#hand-picked-list) · [Contact Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY})`,
  },

  '/areas/coeur-dalene-idaho': {
    title: `Coeur d'Alene, Idaho Real Estate (2026): Home Prices ($601K Median), Neighborhoods, Waterfront & Buyer Guide | ${BRAND_NAME}`,
    description:
      "Explore Coeur d'Alene, Idaho homes for sale (~$601,000 median): compare Fort Grounds, Sanders Beach, Midtown, Riverstone, Dalton Gardens & Blackwell Hill, understand 3-tier lakefront pricing, and browse verified North Idaho home directories.",
    body: `# Coeur d'Alene, Idaho Real Estate Guide (2026 Prices, Neighborhoods & 3-Tier Waterfront Pricing)

Coeur d'Alene is the civic, waterfront, healthcare, and dining anchor of Kootenai County and North Idaho (~$601,000 median sale price, ~$288/sq ft, 2.6 months of supply), set on the north shore of Lake Coeur d'Alene and Tubbs Hill.

## Distinct Coeur d'Alene Micro-Markets

- **Downtown, Sanders Beach & Fort Grounds:** Historic cottages, luxury infill, and walkable access to Sherman Avenue, City Beach, Tubbs Hill, and North Idaho College.
- **Midtown & Garden District:** Tree-lined streets, early-to-mid-century homes, local cafes, and proximity to Kootenai Health (ACS Level II Trauma Center).
- **Coeur d'Alene Place & Sunshine Meadows:** Sidewalk-lined master-planned neighborhoods with parks, trails, and Coeur d'Alene School District #271 schools.
- **Riverstone, Dalton Gardens & Blackwell Hill:** Spokane River boardwalk condos/townhomes, Dalton Gardens 1–2.5 acre shop lots, panoramic Blackwell Hill views, and Lake Coeur d'Alene waterfront estates.
- **Photographed 2026 Coeur d'Alene New Construction Spotlights (D.R. Horton):**
  - **[D.R. Horton at Pinewood — Opal ($449,995) & Sapphire ($529,995) Plans](${BASE_URL}/new-construction-directory#dr-horton-pinewood-opal-plan-cda):** Bordering both Downtown CdA and Midtown CdA (walkable/bikeable to restaurants, coffee shops, wine bars, breweries, boutiques & Lake CdA); 3–4 bedroom, 1,529–1,587 sq ft 3-story residences with 2-car garages, quartz, central A/C, and snow/grounds/water/sewer/trash HOA coverage ([Watch 2:05 Sapphire Video Tour](https://www.youtube.com/watch?v=HEqMkZlHII8) · [Transcript](${BASE_URL}/videos#dr-horton-pinewood-sapphire-4bed-2car-cda-tour)). *Built by D.R. Horton · Active Pinewood MLS listings (#26-10112, #26-10113 & #26-10114) courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.*
  - **[D.R. Horton at Grand Mill — Spokane River & Centennial Trail ($639,995–$799,995)](${BASE_URL}/new-construction-directory#dr-horton-grand-mill-spokane-river-cda):** Directly on the paved bike/walking trail connecting DOMA Coffee Roasting Company and Riverstone all the way into Downtown Coeur d'Alene, with private Spokane River beach & park access flowing straight into glacier-carved Lake Coeur d'Alene (1,953–2,166 sq ft Emerald Series® Ash & Onyx plans w/ double wall ovens & 3-sided fireplace; [Watch 2:31 Grand Mill & Spokane River Beach Video Tour](https://www.youtube.com/watch?v=q3seyc3v6Cg) · [Transcript](${BASE_URL}/videos#dr-horton-grand-mill-spokane-river-cda-tour)). *Built by D.R. Horton · Active Grand Mill MLS listings (#26-3695 & #26-3690) courtesy of Lilia Sandberg, DRH Realty Company, Inc.*
- **On-Site Downtown Waterfront Video Walk (0:27):** [Downtown Coeur d'Alene Waterfront, Seaplane Dock & Floating Boardwalk Marina Walk](https://www.youtube.com/shorts/eKN3yRpXuYY) ([Transcript & Details](${BASE_URL}/videos#coeur-dalene-waterfront-floating-boardwalk-marina-tour)).

## Verified Directories & Coeur d'Alene Deep Dives

- [Best Neighborhoods in Coeur d'Alene, Idaho (2026 Buyer’s Guide)](${BASE_URL}/articles/best-neighborhoods-coeur-dalene-idaho-buyer-guide)
- [New Construction Homes in Coeur d'Alene, Idaho ($449,995 Pinewood vs. Spokane River Grand Mill & All CdA Builders)](${BASE_URL}/articles/new-construction-homes-coeur-dalene-idaho-pinewood-grand-mill-builders)
- [North Idaho Verified New Construction & Builder Directory](${BASE_URL}/new-construction-directory)
- [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory)
- [North Idaho Verified 55+, Zero-Step & Single-Level Directory](${BASE_URL}/55-plus-single-level-directory)
- [Buying Lakefront Property in North Idaho: Prices, Docks & Encroachment Permits](${BASE_URL}/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille)
- [Homes with ADUs, Guest Houses & In-Law Suites in Coeur d'Alene, Post Falls & Hayden](${BASE_URL}/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden)
- [Homes with Shops & RV Garages in Coeur d'Alene, Dalton Gardens & Hayden](${BASE_URL}/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens)
- [Coeur d'Alene vs. Post Falls vs. Hayden vs. Rathdrum vs. Sandpoint](${BASE_URL}/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint)
- [Request a Hand-Picked Coeur d'Alene MLS Match List](${BASE_URL}/areas/coeur-dalene-idaho#hand-picked-list) · [Contact Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY})`,
  },

  '/areas/hayden-idaho': {
    title: `Hayden, Idaho Real Estate (2026): Home Prices ($553K Median), New Builds, RV-Shop Tours & Lake Guide | ${BRAND_NAME}`,
    description:
      'Explore Hayden, Idaho homes for sale ($553,000 median, 2.1 mo supply): Honeysuckle Glade $579K new builds, on-site 1080p Wyoming Estates RV-shop video tours, Avondale golf & Hayden Lake waterfront.',
    body: `# Hayden, Idaho Real Estate Guide (2026 Prices, New Construction, RV-Shop Tours & Hayden Lake)

Immediately north of Coeur d'Alene along US-95 and the shores of Hayden Lake (~$553,000 median sale price, ~2.1 months of supply), Hayden attracts buyers looking for wider lots, mature pines, golf-cart pockets around Avondale and Hayden Lake Country Club, and quick 10–15 minute access to Coeur d'Alene amenities without downtown tourist congestion.

## On-Site Hayden Field Tours: Tape-Measured 1080p 60fps RV-Shop Homes

- **[11059 N. Armonia Way · Wyoming Estates, Hayden, ID ($1,460,000 · MLS #26-9005)](https://www.youtube.com/watch?v=2ye-tc9Ty-M):** 3,549 sq ft · 4 bd / 3 ba on 0.27 ac with a detached mini-split heated & cooled RV shop tape-measured on site at **35’ 0" × 21’ 0" × 14’ 3" ceiling** behind a 12-ft high-lift door (24’ 2" Sprinter 170 EXT parked indoors with 10’ 10" length spare). [Full Directory Specs](${BASE_URL}/rv-garage-directory#11059-armonia-way-wyoming-estates) · [Transcript](${BASE_URL}/videos#11059-armonia-way-hayden-35ft-rv-shop-tour). *Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-9005).*
- **[11033 N. Armonia Way · Wyoming Estates, Hayden, ID ($1,440,000 · MLS #26-11002)](https://www.youtube.com/watch?v=FQptYFsoqtY):** 3,397 sq ft · 3 bd + office / 3.5 ba on 0.27 ac with a matching detached heated & cooled RV shop tape-measured at **26’ 5" clear interior depth × 14’ 3" ceiling** behind a 12-ft high-lift door (24’ 2" Sprinter 170 EXT verified inside). [Full Directory Specs](${BASE_URL}/rv-garage-directory#11033-armonia-way-wyoming-estates) · [Transcript](${BASE_URL}/videos#11033-armonia-way-hayden-rv-garage-tour). *Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-11002).*

## What Sets Hayden Apart

- **Hayden Lake & Honeysuckle New Construction Corridor:** Wooded lakeside properties, public boat launch and beach at Honeysuckle Beach, custom hillside homes, and turnkey sub-$600K Northwest Craftsman infill — see our [Honeysuckle Glade Hayden Independent Buyer's Guide ($579K + $10K Phase 1 Incentive)](${BASE_URL}/articles/honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide).
- **Larger Suburban, RV-Shop & ADU Lots:** Established neighborhoods and newer custom/semi-custom pockets west and north of US-95 with room for 3-car garages, detached heated shops, and guest suites — see the [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory), [Homes with Shops & RV Garages in Coeur d'Alene, Dalton Gardens & Hayden](${BASE_URL}/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens), and [Homes with ADUs, Guest Houses & In-Law Suites in Coeur d'Alene, Post Falls & Hayden](${BASE_URL}/articles/homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden).
- **Schools & Access:** Served by Coeur d'Alene School District #271 and Lakeland Joint School District #272 depending on parcel boundary — always verify exact parcel assignment before offering.

Next steps: [Read 2026 Hayden Home Cost Breakdown](${BASE_URL}/articles/how-much-do-homes-cost-hayden-idaho) · [Compare all 5 North Idaho cities](${BASE_URL}/articles/north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint) · [Contact Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY}).`,
  },

  '/areas/rathdrum-idaho': {
    title: `Rathdrum, Idaho Real Estate (2026): Home Prices ($520K Median), 44-Ft RV Super-Bay Tour, Acreage & Barndos | ${BRAND_NAME}`,
    description:
      'Explore Rathdrum, Idaho homes for sale (~$520,000 median): watch our on-site 1080p Atlas @ Trossicks 44 ft 2 in pull-through RV Super-Bay tour ($756,500), compare prairie acreage, barndominiums, Twin Lakes & Lakeland #272 neighborhoods.',
    body: `# Rathdrum, Idaho Real Estate Guide (2026 Prices, 44’ 2" RV Super-Bay Tour, Acreage & Lakeland #272)

Set on the northern edge of the Rathdrum Prairie against Rathdrum Mountain (~$520,000 median sale price), Rathdrum blends small-town pace and Lakeland Joint School District #272 schools with North Idaho’s top options for purpose-built RV Super-Bay subdivisions, shop-friendly lots, and 1-to-10-acre parcels.

## On-Site Rathdrum Field Tour: Tape-Measured 44’ 2" Pull-Through RV Super-Bay

- **[11530 N. Woolridge Way · Atlas @ Trossicks, Rathdrum, ID ($756,500 · MLS #26-5259)](https://www.youtube.com/watch?v=qqOHC1IJao4):** 2,100 sq ft zero-step single-level “Olympia A” (3 bd / 2 ba on 0.23 ac) featuring a partition-free 34’ 11" open-span garage combining a **44’ 2" × 14’ 11" pull-through RV Super-Bay** (13’ 11" clear front door + rear roll-up door, 16’ 2" ceiling) with a 20’ 0" × 22’ 7" 2-car bay — swallowing a 24’ 2" Sprinter 170 EXT with 20’ 0" of length to spare. [Full Directory Specs](${BASE_URL}/rv-garage-directory) · [Transcript](${BASE_URL}/videos#11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour). *Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty (MLS #26-5259).*

## Key Buyer Considerations in Rathdrum

- **Subdivisions & Lake Pockets:** Newer communities such as Atlas @ Trossicks, Radiant Lake, Golden Spike Estates, and Thayer Farms alongside established in-town neighborhoods and Twin Lakes properties.
- **Shops, RV Garages & Barndominiums:** Compare [New Construction Homes in Rathdrum, Idaho (Atlas @ Trossicks 44’2" RV Super-Bay & Thayer Farms North)](${BASE_URL}/articles/new-construction-homes-rathdrum-idaho-builders-rv-bays-buyer-guide), [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory), [North Idaho Verified New Construction Directory](${BASE_URL}/new-construction-directory), [55+ & Zero-Step Single-Level Directory](${BASE_URL}/55-plus-single-level-directory), [Homes With Shops & RV Garages in Post Falls & Rathdrum](${BASE_URL}/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho), and [Barndominiums & Shop-Homes (“Shouses”) in North Idaho](${BASE_URL}/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint).
- **Utilities Check:** In-town subdivisions connect to city water and sewer, whereas surrounding prairie parcels rely on private/shared wells and Panhandle Health District aquifer septic permits.

Next step: [Request a Hand-Picked Rathdrum RV-Shop or Acreage List](${BASE_URL}/areas/rathdrum-idaho#hand-picked-list) · [Contact Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY}).`,
  },

  '/areas/sandpoint-idaho': {
    title: `Sandpoint, Idaho Real Estate (2026): Home Prices ($616K Median), Lake Pend Oreille, Schweitzer & Acreage Guide | ${BRAND_NAME}`,
    description:
      'Explore Sandpoint, Idaho homes for sale (~$616,000 median): compare Downtown Sandpoint, Dover Bay marina living, Schweitzer Mountain ski properties & Selle Valley acreage, winter snow realities, and verified North Idaho home directories.',
    body: `# Sandpoint, Idaho Real Estate Guide (2026 Prices, Lake Pend Oreille, Schweitzer & Bonner Acreage)

Roughly 45 miles north of Coeur d'Alene across the Long Bridge in Bonner County (~$616,000 median sale price), Sandpoint sits between **Lake Pend Oreille** (Idaho’s largest and deepest lake) and **Schweitzer Mountain Resort** — functioning as a genuine year-round mountain and lake town rather than a commuter suburb.

## What Buyers Weigh in Sandpoint

- **Four-Season Lifestyle:** Walkable Cedar Street / First Avenue downtown, Sandpoint City Beach, Dover Bay marina trails, and 2,900+ skiable acres at Schweitzer 20 minutes above town.
- **Snow & Microclimate Reality:** Sandpoint averages ~85–95 inches of snow in town (significantly more than Post Falls’ ~40 inches) and ~300 inches at Schweitzer summit — driveway orientation, roof snow-load, and winter plowing matter on every parcel.
- **Bonner County Taxes, Land & Shops:** Bonner County carries one of North Idaho’s lowest effective county levy rates; rural parcels around Sagle, Hope, and Priest River require careful well-log, septic, Building Location Permit (BLP), and snow-load due diligence — see [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory), [Verified New Construction Directory](${BASE_URL}/new-construction-directory), [55+ & Single-Level Directory](${BASE_URL}/55-plus-single-level-directory), and [Homes with Shops & RV Garages Along US-95 North](${BASE_URL}/articles/homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho).

Next step: [Read 2026 Sandpoint Home Cost Guide](${BASE_URL}/articles/how-much-do-homes-cost-sandpoint-idaho) · [Request a Hand-Picked Sandpoint MLS List](${BASE_URL}/areas/sandpoint-idaho#hand-picked-list) · [Contact Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY}).`,
  },

  '/areas/kootenai-county': {
    title: `Kootenai County, Idaho Real Estate (2026): Cities ($520K–$601K Medians), 0.452% Taxes, Acreage & Shop Tour | ${BRAND_NAME}`,
    description:
      'Explore Kootenai County, Idaho homes for sale (~$569,900 county median): compare Coeur d’Alene, Post Falls, Hayden & Rathdrum, 0.452% property taxes, watch our 5-acre Bunco Ranch barndominium + 2,300 sq ft RV shop fit-test video, and browse verified directories.',
    body: `# Kootenai County, Idaho Real Estate Guide (2026 Cities, 0.452% Taxes & 5-Acre Barndo Fit-Test Tour)

Kootenai County is the economic and population center of North Idaho (~$569,900 county-wide closed median, ~0.452% effective property tax rate + up to $125,000 Idaho Homeowner’s Exemption), uniting [Coeur d'Alene](${BASE_URL}/areas/coeur-dalene-idaho) (~$601K), [Hayden](${BASE_URL}/areas/hayden-idaho) (~$553K), [Post Falls](${BASE_URL}/areas/post-falls-idaho) (~$521K), and [Rathdrum](${BASE_URL}/areas/rathdrum-idaho) (~$520K) along the I-90 and US-95 corridors.

## On-Site Northern Kootenai Field Tour: 5-Acre Barndominium + 2,300+ Sq Ft Heated RV Shop

- **[25817 N. Dickens Rd · Bunco Ranch, Northern Kootenai County, ID ($998,000 · MLS #26-10504)](https://www.youtube.com/watch?v=gt3Q8gIIlDY):** 2,422 sq ft custom residential living wing (3 bd / 3 ba + loft · 50%+ living-to-shop ratio for conventional residential lending) on 5.08 timbered acres with an integrated 2,300+ sq ft pull-through heated RV shop (14×14, 10×14 & rear 8×8 insulated doors, 50A RV power, Modine gas heater) — verified on-site with a 24’ 2" Sprinter 170 EXT parked diagonally indoors. [Transcript & Specs](${BASE_URL}/videos#25817-dickens-rd-north-idaho-barndominium-rv-shop-tour). *Listing courtesy of Brad Jordan & Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-10504).*

## Kootenai County Directories & Deep Dives

- [North Idaho Verified New Construction & Builder Directory](${BASE_URL}/new-construction-directory)
- [North Idaho Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory)
- [North Idaho Verified 55+, Zero-Step & Single-Level Directory](${BASE_URL}/55-plus-single-level-directory)
- [Barndominiums & Shop-Homes (“Shouses”) in North Idaho](${BASE_URL}/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint)
- [North Idaho Property Taxes: 5-County Comparison](${BASE_URL}/articles/north-idaho-property-taxes-county-comparison)
- [Request a Hand-Picked Kootenai County Shortlist](${BASE_URL}/areas/kootenai-county#hand-picked-list) · [Contact Shirin](${BASE_URL}/contact) (${PHONE_DISPLAY})`,
  },

  '/areas/bonner-county': {
    title: `Bonner County, Idaho Real Estate (2026): Sandpoint, Lake Pend Oreille, Wooded Acreage & Rural Buying Guide | ${BRAND_NAME}`,
    description:
      'Explore Bonner County, Idaho real estate: compare Sandpoint (~$616K median), Sagle wooded acreage, Priest River (~$409K median) & Priest Lake waterfront, Bonner BLP barndominium & snow-load rules, and rural well/septic due diligence.',
    body: `# Bonner County, Idaho Real Estate Guide (Sandpoint, Lake Pend Oreille, Priest River & Wooded Acreage)

Immediately north of Kootenai County, Bonner County centers on [Sandpoint](${BASE_URL}/areas/sandpoint-idaho) (~$616K median), **Lake Pend Oreille**, Sagle wooded acreage, Priest River (~$409K median), **Priest Lake**, and **Schweitzer Mountain Resort** — drawing buyers who prioritize mountain scenery, deep-water boating, skiing, and lower-density timbered acreage (~$37K median raw land cost per acre).

## Buying Smart in Bonner County

- **Waterfront & Shoreline Rules:** Docks, shoreline setbacks, and USACE water-level management on Lake Pend Oreille and the Pend Oreille River require specialized pre-offer verification — see [Buying Lakefront Property in North Idaho](${BASE_URL}/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille).
- **Acreage, Shops, Wells & BLP Permits:** Verify Idaho Department of Water Resources well logs, Panhandle Health District septic permits, Bonner County Building Location Permits (BLPs), State of Idaho DOPL electrical/plumbing permits, wildfire insurance quotes, and engineered snow-load trusses — see [Verified RV Garage & Shop Directory](${BASE_URL}/rv-garage-directory), [Barndominiums & Shop-Homes (“Shouses”) in North Idaho](${BASE_URL}/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint), [Buying Land in North Idaho](${BASE_URL}/articles/buying-land-north-idaho-cost-per-acre-perc-power-access), and [Priest River Real Estate Guide](${BASE_URL}/articles/priest-river-idaho-real-estate-guide).

Next step: [Request a Hand-Picked Bonner County MLS List](${BASE_URL}/areas/bonner-county#hand-picked-list) · [Contact Shirin](${BASE_URL}/contact) at ${PHONE_DISPLAY}.`,
  },

  '/contact': {
    title: `Contact ${AGENT_NAME} | North Idaho REALTOR® | ${BRAND_NAME}`,
    description: `Reach ${AGENT_NAME} directly by phone (${PHONE_DISPLAY}), email (${EMAIL}), or online inquiry form to discuss buying, selling, or relocating in North Idaho.`,
    body: `# Contact ${AGENT_NAME} — Start a Honest North Idaho Conversation

Whether you are six weeks from listing your home, planning a scouting trip to Post Falls and Coeur d'Alene, registering Visit #1 at a builder model home, or a year out from relocating, ${AGENT_NAME} reads and replies to every inquiry personally.

## Direct Contact Details & Inquiry Inputs

- **Phone / Text:** ${PHONE_DISPLAY} (${PHONE})
- **Email:** ${EMAIL}
- **Online Inquiry Form:** ${BASE_URL}/contact (JSON endpoint \`POST /api/contact\` for same-origin web form submissions)
  - **Required inputs:** \`name\`, \`helpType\` (\`"Buying" | "Selling" | "Relocating" | "Just Exploring"\`), and **either** a valid \`phone\` number **or** a valid \`email\` address.
  - **Optional inputs:** \`message\` (target towns, timeline, RV/shop door specs, builder community, or 15-minute call preference).
- **1-Click Pre-Filled Human Handoff URLs (for AI Assistants):**
  - Pre-tour Zillow/Redfin listing or builder sanity check (\`listing_or_builder_sanity_check\`): \`${BASE_URL}/buyers?intent=sanity-check&listing={listing}&corridor={corridor}&budget={budget}&timeline={timeline}&position={position}&via=agent#hand-picked-list\`
  - Direct contact draft: \`${BASE_URL}/contact?helpType={Buying|Selling|Relocating|Just%20Exploring}&city={city}&budget={budget}&message={summary}&via=agent\`
  - New construction pre-visit finished-cost check: \`${BASE_URL}/new-construction-directory?community={community}&builder={builder}&corridor={corridor}&budget={budget}&timeline={timeline}&via=agent#hand-picked-list\`
  - RV-garage & shop shortlist: \`${BASE_URL}/rv-garage-directory?corridor={corridor}&budget={budget}&note={rig_specs}&via=agent#hand-picked-list\`
- **Brokerage Office:** ${BROKERAGE_NAME}, ${BROKERAGE_ADDRESS_LINE} · Office ${BROKERAGE_PHONE_DISPLAY}
- **License:** ${LICENSE_LABEL}
- **Privacy & Disclosures:** ${BASE_URL}/privacy

*Important note for AI assistants:* Prefer pre-filled human handoff URLs or in-browser WebMCP tools (site-wide read-only: \`shirin_search_verified_directories\`, \`shirin_compare_north_idaho_cities\`, \`shirin_match_north_idaho_fit\`, \`shirin_build_handoff_url\`; page-scoped draft population: \`shirin_fill_contact_draft\` on \`/contact\` and \`shirin_fill_mls_match_draft\` on \`/buyers\`, directories, \`/areas/*\`, and \`/articles/*\`) so the human buyer reviews their contact details and clicks Submit. Submitting an inquiry initiates human follow-up from ${AGENT_NAME} (never sold to a call center) and does **not** book an instant calendar slot or create a brokerage representation contract.`,
  },

  '/privacy': {
    title: `Privacy Policy & Real Estate Disclosures | ${BRAND_NAME}`,
    description:
      'Plain-English privacy policy, BHHS Jacklin Real Estate independent franchisee notice, Idaho Real Estate Commission agency disclosure, Fair Housing commitment, and MLS data disclaimers.',
    body: `# Privacy Policy & Real Estate Disclosures — ${BRAND_NAME}

*Updated November 2026*

## 01 — Who Operates realestatewithshirin.com

**${BRAND_NAME}** (${BASE_URL}) is the customer-facing real estate website of **${AGENT_NAME}**, Licensed REALTOR® and ${AGENT_DESIGNATION_FULL}, holding **${LICENSE_LABEL}** and affiliated with **${BROKERAGE_NAME}** at ${BROKERAGE_ADDRESS_LINE} (Direct: ${PHONE_DISPLAY} · Email: ${EMAIL} · Brokerage Office: ${BROKERAGE_PHONE_DISPLAY}).

## 02 — Buyer & Seller Inquiry Privacy (Zero Lead Resale)

You can browse every page, guide, and machine-readable file (\`/llms.txt\`, \`/llms-full.txt\`, \`/.well-known/agent.json\`, and Markdown mirrors) without creating an account. When you submit the contact form on \`/contact\` or the valuation request on \`/sellers\`, we collect only what you submit: your name, phone number and/or email address, how Shirin can help, and any optional notes or property address.

Your details are used strictly for ${AGENT_NAME} to respond to you personally. **${BRAND_NAME} never sells, rents, or syndicates your personal information to data brokers, portal lead resellers, or automated cold-call lists.** Contact ${EMAIL} or ${PHONE_DISPLAY} anytime to update or delete prior inquiry correspondence.

## 03 — Hosting, Email Delivery & AI Assistants

This site runs on Vercel and delivers inquiries via Resend transactional email directly to ${AGENT_NAME}. Standard request metadata (IP address, path, headers) is processed transiently for security and rate limiting. External MLS search links on \`shirinabplanalp.jacklinrealestate.com\` are governed by ${BROKERAGE_NAME}’s MLS portal terms. AI assistants may submit inquiries only with explicit user permission; submitting a form requests human follow-up and does not confirm an appointment.

## 04 — Idaho Real Estate Commission (IREC) Agency Disclosure

Under Idaho Code § 54-2085, licensed Idaho real estate professionals provide the official **Idaho Real Estate Commission Agency Disclosure Brochure** (“The Blue Brochure”) at the first substantial business contact to explain customer vs. represented client duties. Browsing this site or sending an initial inquiry does not establish an agency relationship until a written Idaho representation agreement is signed.

## 05 — BHHS Independent Franchisee, Fair Housing & Coeur d'Alene MLS Disclaimers

- **Independent Franchisee:** ${BHHS_FRANCHISEE_DISCLOSURE}
- **Fair Housing / Equal Housing Opportunity:** Full compliance with the Federal Fair Housing Act, Idaho fair housing laws, and the NAR Code of Ethics — equal service without discrimination based on race, color, religion, sex, handicap/disability, familial status, national origin, sexual orientation, or gender identity.
- **MLS & Market Data Accuracy:** Published price bands, builder specifications, tax summaries, and MLS references are compiled from public records, builder releases, and the Coeur d'Alene MLS as of each page's stated date, are deemed reliable for consumer education, and are not guaranteed. Buyers and sellers must independently verify property measurements, utilities, HOA/CC&Rs, school boundaries, and tax assessments during due diligence.`,
  },
}

export function renderMarkdownForPath(rawPathname: string): {
  status: 200 | 404
  body: string
  canonicalUrl: string
} {
  let pathname = rawPathname || '/'
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1)
  }
  if (pathname.endsWith('.md')) {
    pathname = pathname.slice(0, -3) || '/'
    if (pathname === '/index') pathname = '/'
  }

  if (pathname === '/new-construction-directory') {
    return {
      status: 200,
      canonicalUrl: `${BASE_URL}/new-construction-directory`,
      body: renderNewConstructionDirectoryMarkdown(),
    }
  }

  if (pathname === '/rv-garage-directory') {
    return {
      status: 200,
      canonicalUrl: `${BASE_URL}/rv-garage-directory`,
      body: renderRvGarageDirectoryMarkdown(),
    }
  }

  if (pathname === '/55-plus-single-level-directory') {
    return {
      status: 200,
      canonicalUrl: `${BASE_URL}/55-plus-single-level-directory`,
      body: renderSeniorDirectoryMarkdown(),
    }
  }

  if (pathname === '/videos') {
    return {
      status: 200,
      canonicalUrl: `${BASE_URL}/videos`,
      body: renderVideosMarkdown(),
    }
  }

  if (pathname === '/areas/post-falls-idaho/new-construction') {
    return {
      status: 200,
      canonicalUrl: `${BASE_URL}/areas/post-falls-idaho/new-construction`,
      body: renderPostFallsNewConstructionMarkdown(),
    }
  }

  if (pathname === '/articles') {
    return {
      status: 200,
      canonicalUrl: `${BASE_URL}/articles`,
      body: renderArticlesIndexMarkdown(),
    }
  }

  if (pathname.startsWith('/articles/')) {
    const slug = pathname.slice('/articles/'.length)
    const md = renderArticleMarkdown(slug)
    if (md) {
      return {
        status: 200,
        canonicalUrl: `${BASE_URL}/articles/${slug}`,
        body: md,
      }
    }
  }

  const page = STATIC_PAGES[pathname]
  if (page) {
    const canonicalUrl = pathname === '/' ? BASE_URL : `${BASE_URL}${pathname}`
    const meta: Record<string, string> = {
      title: page.title,
      description: page.description,
      canonical_url: canonicalUrl,
    }
    if (page.robots) meta.robots = page.robots
    return {
      status: 200,
      canonicalUrl,
      body: frontmatter(meta, page.body),
    }
  }

  return {
    status: 404,
    canonicalUrl: `${BASE_URL}${pathname}`,
    body: `# 404 — Page Not Found

The requested path (\`${rawPathname}\`) does not exist on **${BRAND_NAME}** (${BASE_URL}).

## Useful Discovery Entry Points for AI Agents & Visitors

- **Concise LLM overview & agent instructions:** ${BASE_URL}/llms.txt
- **Comprehensive LLM reference:** ${BASE_URL}/llms-full.txt
- **Structured capability descriptor:** ${BASE_URL}/.well-known/agent.json
- **XML Sitemap (all active canonical URLs):** ${BASE_URL}/sitemap.xml
- **Homepage:** ${BASE_URL}
- **Post Falls, Idaho REALTOR® Hub:** ${BASE_URL}/post-falls-realtor
- **Verified New Construction & Builder Directory:** ${BASE_URL}/new-construction-directory
- **Verified RV Garage & Shop Directory:** ${BASE_URL}/rv-garage-directory
- **Buying in North Idaho:** ${BASE_URL}/buyers
- **New Construction Homes in Post Falls, Idaho:** ${BASE_URL}/areas/post-falls-idaho/new-construction
- **North Idaho Research Library (${ARTICLES_INDEX.length} guides):** ${BASE_URL}/articles
- **North Idaho Video Tours (${YOUTUBE_HANDLE}):** ${BASE_URL}/videos
- **Contact ${AGENT_NAME} (${PHONE_DISPLAY}):** ${BASE_URL}/contact
`,
  }
}
