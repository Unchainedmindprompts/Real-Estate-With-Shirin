import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  buildShirinHandoffUrl,
  compareNorthIdahoCities,
  parseContactPrefill,
  parseHandPickedPrefill,
  searchVerifiedNorthIdahoDirectories,
} from '../lib/agent-handoff.ts'

test('parseContactPrefill normalizes URL params, Visit #1 community prefixes, and strips dangerous schemes', () => {
  const parsed = parseContactPrefill(
    '?mode=call&name=Alex%20Mercer&email=alex@example.com&phone=208-555-0199&helpType=relocating&community=Crown%20Reserve&builder=Hayden%20Homes&notes=javascript:alert(1)%20Touring%20next%20Friday&via=agent',
  )
  assert.equal(parsed.mode, 'call')
  assert.equal(parsed.name, 'Alex Mercer')
  assert.equal(parsed.email, 'alex@example.com')
  assert.equal(parsed.phone, '208-555-0199')
  assert.equal(parsed.helpType, 'Relocating')
  assert.equal(parsed.via, 'agent')
  assert.match(parsed.message, /Pre-Visit New-Build Questions & True Finished-Cost Check: Crown Reserve \(Hayden Homes\)/)
  assert.doesNotMatch(parsed.message, /javascript:/i)
  assert.ok(parsed.prefilledFields.includes('name'))
  assert.ok(parsed.prefilledFields.includes('message'))

  const cityBudgetListing = parseContactPrefill(
    '?city=Post%20Falls&budget=600k&listing=https%3A%2F%2Fwww.zillow.com%2Fhomedetails%2F11530-Woolridge-Way-Rathdrum-ID%2F123456_zpid%2F&via=agent',
  )
  assert.match(cityBudgetListing.message, /Post Falls/)
  assert.match(cityBudgetListing.message, /\$500K–\$700K/)
  assert.match(
    cityBudgetListing.message,
    /https:\/\/www\.zillow\.com\/homedetails\/11530-Woolridge-Way-Rathdrum-ID\/123456_zpid\//,
  )
})

test('parseHandPickedPrefill matches variant chips, normalizes budgets/corridors, and auto-activates sanity-check for listing or community URLs', () => {
  const nc = parseHandPickedPrefill(
    '?chips=rancher,rv%20bay&budget=600k&corridor=Post%20Falls&community=Montrose&builder=Greenstone%20Homes&name=Dana&email=dana@example.com&via=webmcp',
    'new-construction',
  )
  assert.equal(nc.intent, 'sanity-check')
  assert.equal(nc.listing, 'Montrose (Greenstone Homes)')
  assert.equal(nc.budget, '$500K–$700K')
  assert.equal(nc.corridor, 'Post Falls & Rathdrum')
  assert.equal(nc.via, 'webmcp')
  assert.ok(nc.selectedChips?.includes('Single-Level Rancher'))
  assert.ok(nc.selectedChips?.includes('New Build w/ 3-Car or RV Bay'))
  assert.match(nc.note, /Before visiting Montrose \(Greenstone Homes\): please send active spec availability, true finished-cost inclusions/)

  const sanity = parseHandPickedPrefill(
    '?intent=sanity-check&listing=https%3A%2F%2Fwww.zillow.com%2Fhomedetails%2F11530-Woolridge%2F1_zpid%2F&timeline=0-90-days&position=cash-preapproved&chips=remarks,sod&budget=750k&corridor=Rathdrum&via=agent',
    'relocation-custom',
  )
  assert.equal(sanity.intent, 'sanity-check')
  assert.match(sanity.listing, /zillow\.com/)
  assert.equal(sanity.timeline, '0-90-days')
  assert.equal(sanity.position, 'cash-preapproved')
  assert.equal(sanity.budget, '$700K–$1M')
  assert.equal(sanity.corridor, 'Post Falls & Rathdrum')
  assert.ok(sanity.sanityChips?.includes('Full MLS Notes & Seller Disclosures'))
  assert.ok(sanity.sanityChips?.includes('What’s Included in a New Build (Sod, Fence, A/C)'))
  assert.equal(sanity.via, 'agent')

  const friendlyAliases = parseHandPickedPrefill(
    '?intent=listing-details&chips=hoa,snow,comps&via=agent',
    'relocation-custom',
  )
  assert.equal(friendlyAliases.intent, 'sanity-check')
  assert.ok(friendlyAliases.sanityChips?.includes('HOA Rules, Shops & Short-Term Rentals'))
  assert.ok(friendlyAliases.sanityChips?.includes('Winter Snow, Driveway, Well & Septic'))
  assert.ok(friendlyAliases.sanityChips?.includes('Recent Sold Prices Nearby'))

  const rv = parseHandPickedPrefill(
    '?chips=sprinter,5th-wheel&budget=850k&city=Rathdrum&note=42ft%20fifth%20wheel&via=agent',
    'rv-shop',
  )
  assert.equal(rv.intent, null)
  assert.equal(rv.budget, '$700K–$1M')
  assert.equal(rv.corridor, 'Post Falls & Rathdrum')
  assert.ok(rv.selectedChips?.some((c) => c.includes('Sprinter')))
  assert.ok(rv.selectedChips?.some((c) => c.includes('5th-Wheel')))
})

test('buildShirinHandoffUrl generates canonical pre-filled human handoff URLs including listing-sanity-check with requiresHumanSubmit=true', () => {
  const zillowSanity = buildShirinHandoffUrl({
    target: 'listing-sanity-check',
    listing: 'https://www.zillow.com/homedetails/cda-id/999_zpid/',
    corridor: "Coeur d'Alene",
    budget: '$625K',
    timeline: '0-90-days',
    position: 'cash-preapproved',
  })
  assert.equal(zillowSanity.requiresHumanSubmit, true)
  assert.ok(zillowSanity.url.startsWith('https://www.realestatewithshirin.com/buyers?'))
  assert.ok(zillowSanity.url.endsWith('#hand-picked-list'))
  assert.match(zillowSanity.url, /intent=sanity-check/)
  assert.match(zillowSanity.url, /listing=https%3A%2F%2Fwww\.zillow\.com/)
  assert.match(zillowSanity.url, /timeline=0-90-days/)
  assert.match(zillowSanity.url, /position=cash-preapproved/)
  assert.match(zillowSanity.url, /via=agent/)

  const builderSanity = buildShirinHandoffUrl({
    target: 'listing-sanity-check',
    community: 'Pinewood',
    builder: 'D.R. Horton',
    city: "Coeur d'Alene",
    budget: '$450K',
    timeline: '3-6-months',
  })
  assert.ok(
    builderSanity.url.startsWith('https://www.realestatewithshirin.com/new-construction-directory?'),
  )
  assert.ok(builderSanity.url.endsWith('#hand-picked-list'))
  assert.match(builderSanity.url, /intent=sanity-check/)
  assert.match(builderSanity.url, /builder=D\.R\.\+Horton/)

  const visitOne = buildShirinHandoffUrl({
    target: 'pre-visit-new-build-check',
    community: 'Trutina at North Place',
    builder: 'Greenstone Homes',
    city: 'Post Falls',
    budget: '$450K',
  })
  assert.equal(visitOne.requiresHumanSubmit, true)
  assert.ok(visitOne.url.startsWith('https://www.realestatewithshirin.com/new-construction-directory?'))
  assert.ok(visitOne.url.endsWith('#hand-picked-list'))
  assert.match(visitOne.url, /community=Trutina\+at\+North\+Place/)
  assert.match(visitOne.url, /via=agent/)
  assert.deepEqual(visitOne.missingRequiredFields, ['name', 'email'])

  const cityHub = buildShirinHandoffUrl({
    target: 'mls-match-list',
    city: 'Post Falls',
    budget: '$550K',
    name: 'Chris',
    email: 'chris@example.com',
  })
  assert.ok(cityHub.url.startsWith('https://www.realestatewithshirin.com/areas/post-falls-idaho?'))
  assert.ok(cityHub.url.endsWith('#hand-picked-list'))
  assert.deepEqual(cityHub.missingRequiredFields, [])

  const townFit = buildShirinHandoffUrl({
    target: 'mls-match-list',
    intent: 'town-fit',
    budget: '$650K',
    timeline: '3-6-months',
  })
  assert.ok(townFit.url.startsWith('https://www.realestatewithshirin.com/buyers?'))
  assert.match(townFit.url, /intent=town-fit/)
  assert.ok(townFit.url.endsWith('#hand-picked-list'))

  const contact = buildShirinHandoffUrl({
    target: 'contact-or-call',
    mode: 'call',
    helpType: 'Selling',
    notes: 'Selling 4-bed in Hayden',
  })
  assert.ok(contact.url.startsWith('https://www.realestatewithshirin.com/contact?'))
  assert.match(contact.url, /mode=call/)
  assert.match(contact.url, /helpType=Selling/)
  assert.deepEqual(contact.missingRequiredFields, ['name', 'email_or_phone'])
})

test('searchVerifiedNorthIdahoDirectories and compareNorthIdahoCities return deterministic audited North Idaho data', () => {
  const rathdrumRv = searchVerifiedNorthIdahoDirectories({
    city: 'Rathdrum',
    focus: 'rv-garage-shop',
  })
  assert.ok(rathdrumRv.tapeMeasuredRvShopHomes.length >= 1)
  assert.equal(rathdrumRv.verifiedNewConstruction.length, 0)
  assert.ok(
    rathdrumRv.tapeMeasuredRvShopHomes.some((h) => h.title.includes('11530') || h.city.includes('Rathdrum')),
  )

  const pfSingle = searchVerifiedNorthIdahoDirectories({
    city: 'Post Falls',
    focus: 'new-construction',
    needsSingleLevel: true,
  })
  assert.ok(pfSingle.verifiedNewConstruction.length >= 1)
  assert.equal(pfSingle.buildersAuditedCount, 10)

  const cdaNewBuilds = searchVerifiedNorthIdahoDirectories({
    city: "Coeur d'Alene",
    focus: 'new-construction',
  })
  assert.equal(cdaNewBuilds.verifiedNewConstruction.length, 3)
  assert.deepEqual(
    cdaNewBuilds.verifiedNewConstruction.map((e) => e.id),
    [
      'dr-horton-grand-mill-spokane-river-cda',
      'dr-horton-pinewood-sapphire-plan-cda',
      'dr-horton-pinewood-opal-plan-cda',
    ],
  )

  const cdaEntryAlias = searchVerifiedNorthIdahoDirectories({
    city: 'cda',
    focus: 'new-construction',
    under500k: true,
  })
  assert.ok(
    cdaEntryAlias.verifiedNewConstruction.some((e) => e.id === 'dr-horton-pinewood-opal-plan-cda'),
  )

  const cda55Search = searchVerifiedNorthIdahoDirectories({
    city: 'Coeur d’Alene',
    focus: '55-plus-single-level',
  })
  assert.deepEqual(
    cda55Search.verified55PlusAndSingleLevel.map((e) => e.id),
    ['delcardo-village-55-plus-cda', 'meadow-ranch-55-plus-cda'],
  )

  const cdaCardClick = parseHandPickedPrefill(
    "?community=D.R.%20Horton%20at%20Grand%20Mill&builder=D.R.%20Horton&corridor=Coeur%20d'Alene",
    'new-construction',
  )
  assert.equal(cdaCardClick.intent, 'sanity-check')
  assert.equal(cdaCardClick.listing, 'D.R. Horton at Grand Mill (D.R. Horton)')
  assert.equal(cdaCardClick.corridor, "Coeur d'Alene In-Town")
  assert.match(cdaCardClick.note, /Before visiting D\.R\. Horton at Grand Mill \(D\.R\. Horton\)/)

  const comparison = compareNorthIdahoCities()
  assert.equal(comparison.cities.length, 5)
  assert.ok(comparison.cities.some((c) => c.city === 'Post Falls, Idaho' && c.cityHubUrl.endsWith('/areas/post-falls-idaho')))
  assert.ok(comparison.cities.some((c) => c.city === 'Sandpoint, Idaho' && c.cityHubUrl.endsWith('/areas/sandpoint-idaho')))
  const cdaRow = comparison.cities.find((c) => c.city === "Coeur d'Alene, Idaho")
  assert.ok(cdaRow)
  assert.match(cdaRow.bestFor, /Pinewood/)
  assert.match(cdaRow.bestFor, /Grand Mill/)
  assert.equal(cdaRow.newConstructionUrl, 'https://www.realestatewithshirin.com/new-construction-directory')
})

test('agent.json, llms.txt, llms-full.txt, and WebMcpBridge advertise matching WebMCP tools and sanity-check handoff URLs', () => {
  const agentJson = JSON.parse(fs.readFileSync('public/agent.json', 'utf8'))
  assert.equal(agentJson.capabilities.prefilled_handoff_urls, true)
  assert.equal(agentJson.capabilities.webmcp_progressive, true)
  assert.equal(agentJson.agent_interaction.autonomous_submission, false)
  assert.ok(
    agentJson.agent_interaction.human_handoff_urls.listing_or_builder_sanity_check.includes(
      '/buyers?intent=sanity-check&listing={listing}',
    ),
  )

  const expectedTools = [
    'shirin_search_verified_directories',
    'shirin_compare_north_idaho_cities',
    'shirin_match_north_idaho_fit',
    'shirin_build_handoff_url',
    'shirin_fill_mls_match_draft',
    'shirin_fill_contact_draft',
  ]
  assert.deepEqual(agentJson.agent_interaction.webmcp_browser_tools, expectedTools)

  const llms = fs.readFileSync('public/llms.txt', 'utf8')
  const llmsFull = fs.readFileSync('public/llms-full.txt', 'utf8')
  const bridge = fs.readFileSync('components/WebMcpBridge.tsx', 'utf8')
  const handPicked = fs.readFileSync('components/editorial/HandPickedListCard.tsx', 'utf8')
  const contactForm = fs.readFileSync('components/editorial/EditorialContactForm.tsx', 'utf8')

  assert.ok(llms.includes('listing_or_builder_sanity_check'))
  assert.ok(llmsFull.includes('listing_or_builder_sanity_check'))

  for (const toolName of expectedTools) {
    assert.ok(llms.includes(toolName), `public/llms.txt missing ${toolName}`)
    assert.ok(llmsFull.includes(toolName), `public/llms-full.txt missing ${toolName}`)
    assert.ok(
      bridge.includes(toolName) || handPicked.includes(toolName) || contactForm.includes(toolName),
      `WebMCP implementation missing ${toolName}`,
    )
  }
})
