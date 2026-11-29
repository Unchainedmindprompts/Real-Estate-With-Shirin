export type CommunityCategory =
  | 'all'
  | 'single-family'
  | '55-single-level'
  | 'townhomes-twins'
  | 'rv-custom'

export interface PostFallsCommunity {
  id: string
  name: string
  corridorTag: string
  locationAnchor: string
  statusBadge: 'Actively Selling' | 'Coming Soon' | 'Active MLS Specs'
  builders: string
  status: string
  priceBand: string
  specs: string
  homeTypes: string
  summary: string
  incentiveNote: string
  /** Optional verified on-site Nikon Z8 photo path under /public/images/... */
  image?: string
  imageAlt?: string
  /** Optional deep-dive internal guide link */
  guideHref?: string
  guideLabel?: string
  secondaryGuideHref?: string
  secondaryGuideLabel?: string
  categories: Exclude<CommunityCategory, 'all'>[]
}

export interface PostFallsSampleHome {
  addressOrPlan: string
  community: string
  communityAnchor: string
  builder: string
  verifiedPrice: string
  specs: string
  standoutDetail: string
}

export const POST_FALLS_SAMPLE_HOMES: PostFallsSampleHome[] = [
  {
    addressOrPlan: '1485 N Wilhelm Way · Riverview Twin',
    community: 'Wildflower Meadows',
    communityAnchor: '#wildflower-meadows',
    builder: 'Viking Construction',
    verifiedPrice: '$375,556',
    specs: '2 bd · 2 ba · 1,161 sq ft',
    standoutDetail: 'Lowest-priced active new build on Post Falls MLS; single-level zero-lot-line ownership',
  },
  {
    addressOrPlan: 'Hamilton Single-Level Cottage',
    community: 'North Place & Trutina 55+',
    communityAnchor: '#trutina-north-place',
    builder: 'Greenstone Homes',
    verifiedPrice: '$404,000 – $415,000',
    specs: '2 bd · 2 ba · 998 sq ft',
    standoutDetail: '$404K all-ages North Place / $415K Trutina 55+; $5K presale or $10K quick-move-in promo',
  },
  {
    addressOrPlan: '1227 E Millworx Loop · Garden Middle',
    community: 'Millworx',
    communityAnchor: '#millworx',
    builder: 'Millworx',
    verifiedPrice: '$420,000',
    specs: '2–3 bd · 2.5 ba · 1,364+ sq ft',
    standoutDetail: 'Walkable central live-work townhome on former 50+ acre mill site; $5,000 builder incentive',
  },
  {
    addressOrPlan: 'Willow Cottage Plan (2-Story)',
    community: 'Crown Reserve',
    communityAnchor: '#crown-reserve',
    builder: 'Lennar (alongside Hayden $414,990+)',
    verifiedPrice: '$439,950',
    specs: '3 bd · 2.5 ba · 1,526 sq ft',
    standoutDetail: 'Cottage single-family series ($420,950–$492,950) next to 14 Hayden quick-move-in specs',
  },
  {
    addressOrPlan: 'Cambridge 1416 · Towne Series Spec',
    community: 'Montrose',
    communityAnchor: '#montrose',
    builder: 'Viking Construction',
    verifiedPrice: '$450,641',
    specs: '3 bd · 2 ba · 1,416 sq ft',
    standoutDetail: 'Finished single-level rancher inside 60 acres of parks & 5+ miles of Centennial-linked trails',
  },
  {
    addressOrPlan: 'Towne Series 2-Story Finished Spec',
    community: 'North Place East',
    communityAnchor: '#north-place',
    builder: 'Viking Construction',
    verifiedPrice: '$568,617',
    specs: '4 bd · 2.5 ba · 2,681 sq ft',
    standoutDetail: 'Move-in-ready large family footprint south of Prairie Ave near Allenby Ave',
  },
  {
    addressOrPlan: 'Stratford & Lexington Park Enclave',
    community: 'Crown Reserve (Park Enclave)',
    communityAnchor: '#crown-reserve',
    builder: 'Monogram Homes',
    verifiedPrice: '$559,999 – $629,999',
    specs: '3 bd · 2 ba · 1,512–1,761 sq ft',
    standoutDetail: 'Full front/back sod, sprinklers & white vinyl fence included + optional 3-car or 32-ft RV bay',
  },
  {
    addressOrPlan: '2655 N Neptune St · RV-Bay Spec',
    community: 'Millsap Landing',
    communityAnchor: '#rv-custom-pockets',
    builder: 'Regional Semi-Custom (MLS)',
    verifiedPrice: '$659,000',
    specs: '3 bd · 2+ ba · 1,815+ sq ft',
    standoutDetail: 'Attached 2-car garage plus tall enclosed RV garage on ~0.20 ac city-sewer lot',
  },
]

export const POST_FALLS_COMMUNITIES: PostFallsCommunity[] = [
  {
    id: 'crown-reserve',
    name: 'Crown Reserve',
    corridorTag: 'Prairie & Central Corridor',
    locationAnchor: 'North-Central Post Falls · Off N Spokane St & Poleline Ave',
    statusBadge: 'Actively Selling',
    builders: 'Hayden Homes, Lennar & Monogram Homes',
    status: 'Actively selling (3 builders · quick move-ins & park-enclave plans)',
    priceBand: 'From $414,990 (Hayden) · $420,950–$492,950 (Lennar) · From $559,999 (Monogram)',
    specs: '3–5 beds · 2–3 baths · 1,323–3,195 sq ft',
    homeTypes: '1- & 2-story single-family homes (2–3 car & 32’ RV-bay options)',
    summary:
      'One of Post Falls’ deepest single-family pockets because three builders build side by side. Hayden Homes spans 1,323 to 3,195 sq ft from $414,990 (14 quick move-ins listed), Lennar offers five 1,526–2,196 sq ft cottage plans ($420,950–$492,950), and Monogram Homes builds 19 park-enclave homesites from $559,999+ — including single-level Stratford (1,512 sq ft) and Lexington (1,761 sq ft, ~$629,999) plans with 3-car or 32-ft RV-garage options, front/back landscaping, sprinklers, and white vinyl fencing.',
    incentiveNote:
      'Checked Nov 23–24, 2026: Hayden advertises its Unwrap Your Savings event (3.99% 1-yr temporary FHA buydown to 5.99% permanent, or up to $20,000 on select homes); Monogram includes full front/back landscaping and fencing in its standard Crown Reserve spec. Confirm current Lennar and Monogram contract windows before touring.',
    guideHref: '/articles/crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans',
    guideLabel: 'Compare All 3 Crown Reserve Builders',
    secondaryGuideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    secondaryGuideLabel: 'RV-Garage Guide',
    categories: ['single-family', '55-single-level', 'rv-custom'],
  },
  {
    id: 'trutina-north-place',
    name: 'Trutina at North Place (55+)',
    corridorTag: '55+ Resort Lifestyle · SRES® Focus',
    locationAnchor: 'South of Prairie Ave · Idaho Rd & Greensferry Corridor',
    statusBadge: 'Actively Selling',
    builders: 'Greenstone Homes',
    status: 'Actively selling (Quick move-in & presale)',
    priceBand: '$415,000 – $527,000',
    specs: '2–3 beds · 2 baths · 998–1,664 sq ft',
    homeTypes: 'Age-restricted 55+ single-level cottages & ranchers',
    summary:
      'Post Falls’ signature age-qualified 55+ neighborhood inside the North Place master plan south of Prairie Avenue. Built around single-level Blue Sky and Cottage Collection layouts, walkable trails, and resort-style community amenities for downsizers who want low winter maintenance without giving up homeownership.',
    incentiveNote:
      'Checked Nov 23, 2026: Greenstone lists a Cottage Home Promo ($5,000 on presale or $10,000 on completed quick move-in cottages toward closing costs or buydown) plus CMG Home Loans closing-cost or design-studio options.',
    guideHref: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
    guideLabel: 'Read All 8 Trutina Plans & 55+ Guide',
    categories: ['55-single-level'],
  },
  {
    id: 'north-place',
    name: 'North Place & North Place East',
    corridorTag: 'Prairie Avenue Master Plan',
    locationAnchor: 'South of Prairie Ave · Idaho Rd to Allenby Ave',
    statusBadge: 'Actively Selling',
    builders: 'Greenstone Homes, Viking Construction & Hayden Homes',
    status: 'Actively selling (Greenstone & Viking) · Hayden phase Coming Soon',
    priceBand: '$404,000–$517,000 (Greenstone) · $568,617 spec (Viking)',
    specs: '2–4 beds · 2–2.5 baths · 998–2,968 sq ft',
    homeTypes: 'Alley-entry cottages, front-entry ranchers & 2-story plans',
    summary:
      'Spanning south of Prairie Avenue between Idaho Road and Greensferry Road, North Place blends Greenstone’s alley-loaded cottages ($404K–$504K) and ranchers ($517K Springfield plan) with Viking’s Towne Series in North Place East (2,681 sq ft finished spec at $568,617) and Hayden’s upcoming 1,408–2,968 sq ft phase.',
    incentiveNote:
      'Checked Nov 23, 2026: Greenstone Cottage & CMG promos published; Hayden’s North Place interest list is open with pricing TBD.',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Compare Sub-$425K Cottages & Twins',
    categories: ['single-family', '55-single-level'],
  },
  {
    id: 'foxtail',
    name: 'Foxtail',
    corridorTag: 'Treaty Rock & Fast I-90 Access',
    locationAnchor: 'East Post Falls · N Darwin Fox St near Treaty Rock Elem',
    statusBadge: 'Actively Selling',
    builders: 'Architerra Homes',
    status: 'Actively selling (Move-in ready & to-be-built)',
    priceBand: '$468,900 – $611,600 (available homes)',
    specs: '3–5 beds · 2–3 baths · 1,336–3,000+ sq ft',
    homeTypes: 'Single-level ranch & two-story single-family homes',
    summary:
      'Positioned near Treaty Rock Elementary with fast I-90 access to both Spokane and Coeur d’Alene, Foxtail pairs connected greenbelts, pocket parks, and playgrounds with Architerra’s modern ranch and two-story elevations. Model home touring sits on N Darwin Fox Street.',
    incentiveNote:
      'Checked Nov 23, 2026: Architerra advertises Year-End Sales financing (4.99% FHA 30-yr fixed / 5.49% Conventional via Loan Peak Financial) plus price reductions on select move-in-ready homes through Dec 31, 2026.',
    guideHref: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
    guideLabel: 'What Base Prices Include vs. Exclude',
    categories: ['single-family', '55-single-level'],
  },
  {
    id: 'the-parkllyn',
    name: 'The Parkllyn',
    corridorTag: 'Highway 41 Corridor',
    locationAnchor: 'North Hwy 41 Pocket · N Cassiopeia St',
    statusBadge: 'Actively Selling',
    builders: 'Architerra Homes',
    status: 'Actively selling (Mid-$400Ks to $1M+ estate specs)',
    priceBand: 'Mid-$400,000s start · Current specs $470,500–$1,002,880',
    specs: '3–7 beds · 2–4 baths · 1,300–3,870 sq ft',
    homeTypes: 'Single-level ranches, family 2-stories & estate-lot builds',
    summary:
      'Located for quick Highway 41 access, grocery/retail convenience, and mountain views across open green space. The Parkllyn stretches wider in price and footprint than almost any other Post Falls tract — from ~1,300 sq ft single-level plans in the mid-$400Ks up to 3,500–3,870 sq ft executive specs on N Cassiopeia Street.',
    incentiveNote:
      'Checked Nov 23, 2026: Eligible select move-in-ready homes participate in Architerra’s Year-End Sales financing event through Dec 31, 2026.',
    guideHref: '/articles/what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades',
    guideLabel: 'See Finished-Cost & Upgrade Checklist',
    categories: ['single-family', '55-single-level', 'rv-custom'],
  },
  {
    id: 'montrose',
    name: 'Montrose',
    corridorTag: 'Established Master Plan · Parks & Trails',
    locationAnchor: 'Central Prairie · Satsop Ave & Poleline Corridor',
    statusBadge: 'Actively Selling',
    builders: 'Greenstone Homes & Viking Construction',
    status: 'Actively selling (New phases & quick move-ins)',
    priceBand: '$450,641 spec (Viking) · $497,000–$558,000 (Greenstone)',
    specs: '3–4 beds · 2–2.5 baths · 1,416–2,338 sq ft',
    homeTypes: 'Clearwater & Towne Series ranchers and 2-story homes',
    summary:
      'Unlike brand-new raw-dirt subdivisions where every tree is a sapling, Montrose is an established Post Falls master plan with mature neighborhood parks, walking trails, and finished streetscapes — while still releasing brand-new Greenstone Clearwater plans and Viking Towne Series specs.',
    incentiveNote:
      'Checked Nov 23, 2026: Greenstone CMG closing-cost or design-studio promo applies on eligible homes; ask for current per-lot incentives on Viking specs.',
    guideHref: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
    guideLabel: 'Compare Single-Level Rancher Plans',
    categories: ['single-family'],
  },
  {
    id: 'millworx',
    name: 'Millworx',
    corridorTag: 'Central Post Falls · 50+ Acre Live-Work District',
    locationAnchor: 'Central Post Falls · E Millworx Loop & E Railroad Ave',
    statusBadge: 'Actively Selling',
    builders: 'Millworx',
    status: 'Actively selling (4 available residences + model pending)',
    priceBand: 'Starting at $405,000 · Current listings $420,000–$799,000',
    specs: '2–4 beds · 2.5–4 baths · 1,364–2,347 sq ft',
    homeTypes: 'Modern architectural townhomes (optional detached garage + ADU)',
    summary:
      'Built on the historic 50+ acre Idaho Veneer site near central Post Falls, Millworx is completely different from prairie tract housing: 61 planned contemporary Garden and Vista townhomes designed for walkable, low-maintenance living, with Vista End units offering a detached 2-car garage plus bonus studio/ADU flexibility.',
    incentiveNote:
      'Checked Nov 23, 2026: Listing 1227 E Millworx Loop ($420,000 Garden Middle) advertises a $5,000 Limited Builder Incentive.',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Compare Sub-$425K Post Falls Options',
    categories: ['townhomes-twins'],
  },
  {
    id: 'wildflower-meadows',
    name: 'Wildflower Meadows',
    corridorTag: 'Sub-$400K Entry Ownership',
    locationAnchor: 'West-Central Post Falls · N Wilhelm Way',
    statusBadge: 'Actively Selling',
    builders: 'Viking Construction',
    status: 'Actively selling (Twin homes & duplexes)',
    priceBand: '$375,556–$376,220 (Twin Homes) · $818,409 (Full Duplex)',
    specs: '2 beds · 2 baths · 1,161 sq ft (Twin) | 3 bd · 1,626 sq ft/side (Duplex)',
    homeTypes: 'Individually owned zero-lot-line twin homes & multi-family duplexes',
    summary:
      'For first-time buyers, downsizers, or investors hunting below $400,000 in Post Falls, Viking’s Riverview Twin Homes on N Wilhelm Way represent the lowest-priced brand-new residential construction verified on the Post Falls MLS on November 23, 2026 — individually owned with zero-lot-line simplicity.',
    incentiveNote:
      'Checked Nov 23, 2026: Active MLS remarks invite buyers to ask about current builder incentives; verify HOA/party-wall covenants before offer.',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Read Sub-$425K Twins & Cottages Guide',
    categories: ['townhomes-twins', '55-single-level'],
  },
  {
    id: 'rv-custom-pockets',
    name: 'Millsap Landing & Estates at Waterstone',
    corridorTag: 'RV-Garage & Spokane River Custom Pockets',
    locationAnchor: 'Central Infill (N Neptune St) & Riverfront (E Ravine Dr)',
    statusBadge: 'Active MLS Specs',
    builders: 'Regional Semi-Custom & Waterfront Builders (MLS)',
    status: 'Active 2026–2027 builds on Post Falls MLS',
    priceBand: '$659,000 (RV-garage infill) to $2,589,000 (Riverfront custom)',
    specs: '3–5 beds · 1,815–4,024+ sq ft · ~0.20 ac & riverfront lots',
    homeTypes: 'Attached RV-bay single-family & custom Spokane River estates',
    summary:
      'Production subdivisions rarely allow tall RV bays or detached shops. Buyers needing indoor boat/camper storage target smaller infill pockets like Millsap Landing (N Neptune St, 2-car + large RV garage on 0.20 ac at $659,000), while Spokane River luxury buyers look to custom to-be-built waterfront parcels such as Estates at Waterstone ($2.589M).',
    incentiveNote:
      'Checked Nov 23, 2026 on Shirin’s kvCORE MLS feed: custom and boutique spec terms are negotiated directly on Idaho RE-21 or builder custom addenda — verify CC&Rs, RV door height, and dock permits upfront.',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho',
    guideLabel: 'Read Full Shop & RV-Garage Guide',
    categories: ['rv-custom'],
  },
  {
    id: 'coming-soon-pipeline',
    name: 'The Post & Rosewater Place (Upcoming)',
    corridorTag: '2026–2027 Pre-Release Pipeline',
    locationAnchor: 'Central Post Falls (The Post) & West McGuire Rd (Rosewater)',
    statusBadge: 'Coming Soon',
    builders: 'Architerra Homes (The Post) & Hayden Homes (Rosewater Place)',
    status: 'Coming Soon — Interest lists open',
    priceBand: 'High $300Ks start (The Post) · Pricing TBD (Rosewater Place)',
    specs: '1,458–1,600 sq ft townhomes (The Post) · 1,024–2,250 sq ft (Rosewater)',
    homeTypes: '83 2-car garage townhomes & west-side single-family plans',
    summary:
      'Two upcoming releases worth tracking early if your move is 3 to 9 months out: Architerra’s The Post plans 83 townhomes with attached 2-car garages starting in the high $300Ks, while Hayden Homes’ Rosewater Place on the west side off McGuire Road brings 1,024–2,250 sq ft single- and two-story plans steps from the Washington border.',
    incentiveNote:
      'Checked Nov 23, 2026: Pre-release phases often price lowest in Lot Release 1 — ask Shirin to register you before public model-home opening.',
    guideHref: '/articles/new-construction-under-425k-post-falls-twin-homes-cottages-townhomes',
    guideLabel: 'Compare Entry-Level Post Falls Pipeline',
    categories: ['townhomes-twins', 'single-family'],
  },
]
