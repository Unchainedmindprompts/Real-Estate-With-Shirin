// Auto-extracted structured Markdown summaries, headings, key paragraphs, and FAQs
// from app/articles/*/page.tsx so Edge/Proxy Markdown content negotiation serves
// rich, accurate 1:1 article content without filesystem calls at request time.

export interface ArticleMarkdownRecord {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  publishedIso?: string
  modifiedIso?: string
  headings: string[]
  paragraphs: string[]
  faqs: { q: string; a: string }[]
}

export const ARTICLE_MARKDOWN_DATA: Record<string, ArticleMarkdownRecord> = {
  "homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden": {
    "slug": "homes-with-adus-guest-houses-in-law-suites-coeur-dalene-post-falls-hayden",
    "title": "Homes with ADUs, Guest Houses & In-Law Suites in Coeur d’Alene, Post Falls & Hayden: 2026–2027 Zoning, Shop Apartments & the 10-Acre Septic Trap",
    "excerpt": "Why Zillow and public MLS checkboxes miss 80% of North Idaho ADU & shop-apartment homes, how Idaho’s 2026 SB 1354 rewrote city ADU rules (1,000+ sq ft / 75% by right), why Rathdrum Prairie Aquifer septic requires 10 acres for an ALU, and SRES® zero-step casita checks.",
    "category": "Multi-Gen & ADU · SRES®",
    "date": "December 2, 2026",
    "publishedIso": "2026-12-02T15:15:00-08:00",
    "modifiedIso": "2026-12-02T15:15:00-08:00",
    "headings": [
      "1. Why Zillow & Public MLS Portals Miss 80% of North Idaho ADU & In-Law Homes",
      "2. 2026–2027 North Idaho ADU & Secondary Dwelling Rules by Jurisdiction (Post-SB 1354 vs. the 10-Acre Aquifer Trap)",
      "3. Three Real Active Kootenai County ADU & Guest-House Archetypes ($985K–$1.65M)",
      "4. The SRES® Multi-Generational Walk-Through & Permit Audit (5 Checks Before Removing Contingencies)",
      "Primary Sources, Statutory Citations & Scope"
    ],
    "paragraphs": [
      "More relocating households than ever are pooling two generations of home equity into one North Idaho purchase — bringing aging parents into a ground-floor casita, setting up an independent apartment beside a heated RV shop, or adding a legal carriage house in town. Yet between broken MLS portal filters , Idaho’s new 2026 statewide ADU statute (Senate Bill 1354) , and Panhandle Health District’s 10-acre aquifer septic rule , what looks simple in a listing photo can make or break your $850,000-to-$1.8M+ contract.",
      "Every week, families relocating from California, Western Washington, Arizona, and Oregon call me with a clear two-generation brief: “We want to sell two homes, combine $900,000 to $1.6M+ in equity, and buy one property in Coeur d’Alene , Post Falls , or Hayden with a real guest house, detached casita, shop apartment, or full in-law suite.”",
      "Then they open Zillow, Redfin, or a standard brokerage IDX search — and hit a brick wall. Either the search returns three homes across the entire county, or it dumps 700+ ordinary split-levels with a wet bar in the basement into their inbox. Below is why public portals miss roughly 80% of North Idaho’s real ADU inventory, how Idaho’s July 2026 SB 1354 law rewrote city ADU rights, why buying 2 to 5 acres on the Prairie to “build a guest house later” fails septic review , and three live MLS archetypes you can tour right now.",
      "On December 2, 2026, we audited every single filter inside the public Coeur d’Alene MLS / kvCORE Advanced Search interface across all 726 active and coming-soon Single-Family listings in Kootenai County . Here is what happens behind the scenes when you try to search on your own:",
      "While I run custom backend Coeur d’Alene MLS remark sweeps for my clients catching every variation of “casita,” “carriage house,” “second kitchen,” “living quarters,” “ADU,” and “mother-in-law,” you can browse both of our verified live Kootenai County IDX feeds right now:",
      "In North Idaho, whether you can legally build, convert, or rent out a second living unit depends on one boundary question first : are you on incorporated municipal sewer (Coeur d’Alene, Post Falls, Hayden) or individual septic over the Spokane Valley–Rathdrum Prairie Aquifer (Dalton Gardens and unincorporated Kootenai County)?"
    ],
    "faqs": [
      {
        "q": "Why can’t I filter for ADUs, casitas, or in-law suites on Zillow or North Idaho MLS portals?",
        "a": "Public North Idaho IDX portals — including kvCORE’s 42 Advanced Search checkboxes — do not have a dedicated ADU, Casita, or Mother-in-Law checkbox, and typing “ADU” into a public keyword box fails to tokenize (returning all 726 active Kootenai County single-family listings unfiltered on our December 2, 2026 audit). Worse, the underlying Coeur d’Alene MLS sub-fields are split and under-used: “Other Structures = Guest House” surfaces 27 active homes across Kootenai County, while “Interior Amenities = In-Law Floorplan” catches just 1 listing. Roughly four out of five true multi-generational homes hide inside free-text agent remarks (“carriage house,” “shop with living quarters,” “second kitchen,” “separate entrance”), which requires a custom backend MLS remarks search."
      },
      {
        "q": "How did Idaho Senate Bill 1354 (Idaho Code § 67-6541) change ADU rules in Coeur d’Alene, Post Falls, and Hayden?",
        "a": "Effective July 1, 2026 (with a February 1, 2027 deadline for covered cities to update local ordinances), Idaho Senate Bill 1354 enacted Idaho Code § 67-6541, setting a statewide pro-property-rights floor for municipal Accessory Dwelling Units. Covered cities such as Coeur d’Alene, Post Falls, and Hayden can no longer cap an ADU below 1,000 square feet or 75% of the primary residence’s floor area (whichever is larger), can no longer force the property owner to live on-site permanently (ending historic owner-occupancy mandates), and must approve qualifying ADUs administratively (“by right”) without discretionary public hearings. However, SB 1354 does NOT override private subdivision HOA CC&Rs!"
      },
      {
        "q": "Can I build a detached guest house or shop apartment on 2 or 5 acres in Rathdrum, Hayden, or Dalton Gardens?",
        "a": "Over the Spokane Valley–Rathdrum Prairie Sole-Source Aquifer, usually NO — and this is the #1 costly surprise for out-of-state acreage buyers. While Kootenai County Code § 8.4.301 allows an Accessory Living Unit (ALU) up to 1,000 sq ft or 50% of the primary home’s habitable area (excluding shop bays behind an 8-ft+ door), Panhandle Health District enforces a strict septic density rule of 1 dwelling unit per 5 acres over the aquifer. Because a full ALU with a kitchen and sewage hookup counts as a second dwelling unit, you generally need at least 10 ACRES (5 acres for the main home + 5 acres for the ALU) on septic over the aquifer. On 2-to-5-acre parcels, look outside the aquifer boundary in foothills pockets like Cougar Gulch, Hayden Lake hills, Wolf Lodge, or Bonner County where soil/perc conditions govern."
      },
      {
        "q": "Do HOA CC&Rs still block ADUs and guest houses in North Idaho after SB 1354?",
        "a": "Yes. Idaho Code § 67-6541 restricts municipal governments, not private homeowner associations. Under Idaho’s Homeowner’s Association Act (Idaho Code § 55-3212), an HOA cannot retroactively add a brand-new ADU ban against an existing owner without that owner’s written consent, but pre-existing recorded CC&Rs that already prohibit detached guest houses, second kitchens, or non-family occupancy when you buy the lot remain 100% enforceable. Most post-1995 subdivisions in Coeur d’Alene, Post Falls, and Hayden ban detached living quarters unless specifically platted for carriage houses (such as select alleys in Mill River or Midtown)."
      },
      {
        "q": "What is the biggest layout mistake families make when buying a home for aging parents in North Idaho?",
        "a": "Buying an above-garage carriage loft with 14 to 16 stairs. As a certified Seniors Real Estate Specialist® (SRES®), I love above-garage apartments for adult children, visiting grandkids, or long-term rental income — but carrying groceries up 15 steps in January snow or recovering from a knee or hip replacement at Northwest Specialty Hospital quickly turns an upstairs loft into an obstacle. For parents in their 70s and 80s, prioritize a zero-step ground-floor detached casita, a ground-level wing beside a heated shop, or a main-floor internal suite with 36-inch doors, a curbless walk-in shower, and its own heating/cooling zone."
      },
      {
        "q": "How do appraisers and lenders value a North Idaho home with a guest house or shop apartment?",
        "a": "Under Fannie Mae and conventional lending guidelines, finished square footage in a detached guest house or shop apartment cannot simply be added to the main house’s Gross Living Area (GLA). Instead, the appraiser values the primary home on main-house GLA and values a permitted ADU as a separate line-item adjustment supported by comparable sales with similar legal accessory units. Unpermitted “bonus-room kitchens” or unpermitted septic tie-ins often receive minimal or zero appraisal contributory value and can trigger lender underwriting conditions — another reason verifying building permits, sewer ERU taps, and Panhandle Health septic bedroom capacity during inspection is essential."
      }
    ]
  },
  "honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide": {
    "slug": "honeysuckle-glade-hayden-idaho-timbered-ridge-buyer-guide",
    "title": "Honeysuckle Glade in Hayden, Idaho: Independent Buyer’s Guide to Timbered Ridge Floor Plans, 0.10-Acre Lots & HOA Reality",
    "excerpt": "Independent buyer-side guide to Honeysuckle Glade in Hayden, ID: comparing Fernwood & Fernwood II ($579,000 + $10,000 Phase 1 builder incentive), 8 open Block C Phase 2 lots, turnkey yard inclusions, 0.10-acre RV limits, and the $310/mo 2008 condo HOA distinction.",
    "category": "Hayden New Construction",
    "date": "December 2, 2026",
    "publishedIso": "2026-12-02T12:00:00-08:00",
    "modifiedIso": "2026-12-02T12:00:00-08:00",
    "headings": [
      "1. Where Honeysuckle Glade Sits — and How Phase 1 vs. Phase 2 Breaks Down",
      "2. Side-by-Side Comparison: Fernwood II vs. Fernwood vs. the 2008 Condo Next Door",
      "3. Where Timbered Ridge Delivers Genuine Turnkey Value (Plus an SRES® Layout Win)",
      "4. The 4 Questions Timbered Ridge’s Ad Page Leaves Out",
      "Primary Sources, IDX Credits & Verification Scope"
    ],
    "paragraphs": [
      "If Timbered Ridge Homes’ Honeysuckle Glade ad popped up in your feed while researching Hayden, Idaho , you saw the headline numbers — brand-new Northwest Craftsman homes near Hayden Lake starting at $579,000 with a $10,000 Phase 1 builder incentive . What a two-sentence social ad never explains is how the Fernwood and Fernwood II floor plans actually differ, why 0.10-acre lots are ideal for lock-and-leave buyers (and wrong for boat/RV owners), or why googling “Honeysuckle Glade HOA” pulls up a $310/month 2008 condo fee from next door.",
      "In-town Hayden, Idaho has a chronic shortage of move-in-ready new construction under $600,000. Checked on December 2, 2026 across our live Coeur d’Alene MLS feed, all of Hayden carried only 23 active or coming-soon listings built in 2025 or newer — and most newly built single-family homes east of Highway 95 quickly climb from $725,000 past $1.45M once custom acreage or detached shops enter the picture.",
      "That pricing gap is why Honeysuckle Glade (built by local builder Timbered Ridge Homes ) catches the eye of relocating families, remote professionals, and downsizing couples right away. Priced at $579,000 with a $10,000 Phase 1 builder incentive , its finished homes land within ~4.7% of Hayden’s ~$553,000 overall resale median while giving you brand-new mechanicals, a main-floor primary suite, and a fully landscaped and fenced yard from day one. Here is the complete, unvarnished buyer breakdown before you tour or click any builder registration form.",
      "Honeysuckle Glade sits in established central-east Hayden, ID 83835 near the W Honeysuckle Avenue and N Reed Road corridor (anchored around the 8551 Avalanche Ln entry, with quiet internal streets including W Icefall Dr , N Reed Rd , N Avalanche Ln , N Frigg Ave , N Cornice Ln , Monashee Ct , N Snowflake Ln , and Snowpack Ln ). Unlike raw farmland subdivisions twenty minutes north on the prairie, this is true in-town Hayden infill:",
      "Across the 29 mapped Phase 1 and Phase 2 single-family homesites verified on December 2, 2026, inventory breaks into two distinct paths depending on your timeline:",
      "16 sold · 3 reserved · 2 finished move-in-ready homes ( 8517 Avalanche Ln & 8429 Snowflake Ln ) at $579,000 each, eligible for Timbered Ridge’s $10,000 Phase 1 builder incentive ."
    ],
    "faqs": [
      {
        "q": "Where is Honeysuckle Glade located in Hayden, Idaho, and how many lots are left?",
        "a": "Honeysuckle Glade is an in-town residential infill pocket in Hayden, ID 83835 near the W Honeysuckle Avenue and N Reed Road corridor (anchored around 8551 Avalanche Ln, with internal streets including W Icefall Dr, N Avalanche Ln, N Frigg Ave, N Cornice Ln, Monashee Ct, N Snowflake Ln, and Snowpack Ln) — roughly 5 minutes from Honeysuckle Beach on Hayden Lake, Avondale Golf Course, and Hayden Lake Country Club. Checked December 2, 2026 across the 29 mapped Phase 1 and Phase 2 homesites, Phase 1 (Blocks C, D, E, and H) has 16 sold lots, 3 reserved lots, and 2 finished move-in-ready homes at $579,000 each (with a $10,000 Phase 1 builder incentive), while Block C Phase 2 has 8 open homesites (and 2 reserved) releasing next."
      },
      {
        "q": "What is the difference between the Fernwood and Fernwood II floor plans at Honeysuckle Glade?",
        "a": "Both active Phase 1 homes are priced at $579,000 with a $10,000 Phase 1 builder incentive and put the primary bedroom suite plus a dedicated home office on the main floor, but they trade upstairs loft space against a third full bathroom and slightly wider lot footage. The Fernwood II at 8517 Avalanche Ln (MLS #26-5886) offers 2,042 sq ft with 5 bedrooms, 2.5 baths, and an upstairs loft on a 4,356 sq ft (0.10-acre) lot. The Fernwood at 8429 Snowflake Ln (MLS #26-9250) offers 2,004 sq ft with 5 bedrooms and 3 full bathrooms (including a full main-floor bath alongside the office/guest room) on a 5,663 sq ft (0.13-acre) lot."
      },
      {
        "q": "Why do Google searches show a $310/month HOA in Honeysuckle Glade — is that the new-construction fee?",
        "a": "That $310/month figure belongs to the older 2008 condominium section on the adjacent Avalanche Lane phase — such as 8758 Avalanche Ln (MLS #26-10759, a 1,984 sq ft 3-bed / 2.5-bath end-unit condo listed at $459,000), where the condominium association covers exterior building maintenance, snow removal, lawn care, and water. Timbered Ridge Homes’ 2026 Phase 1 and Phase 2 releases are detached fee-simple single-family homes on 0.10-to-0.13-acre lots sharing a neighborhood pickleball court and gazebo park. Always have your buyer’s agent request the specific Phase 1/Phase 2 Single-Family CC&Rs, current HOA budget, and front-yard mowing/snow scope during your contract review."
      },
      {
        "q": "Are backyard sod, sprinklers, fencing, and A/C included in Timbered Ridge’s $579,000 price at Honeysuckle Glade?",
        "a": "Yes — and that is one of Honeysuckle Glade’s strongest practical advantages over bare-dirt base pricing elsewhere in Kootenai County. Checked December 2, 2026, Timbered Ridge’s Phase 1 move-in-ready homes include front and rear landscaping, underground sprinklers, fenced backyards, covered patios, knotty alder cabinetry and trim, granite countertops with a 6×5-foot kitchen island, 9-foot main-floor ceilings, a 97%-efficient gas furnace, central air conditioning with a dedicated second upstairs HVAC zone, a tankless water heater, and R-49 ceiling / R-21 wall insulation. Always confirm the lot-specific inclusion addendum in writing before signing."
      },
      {
        "q": "Can I park an RV, camper van, or Hayden Lake wakeboat at Honeysuckle Glade?",
        "a": "No. With compact 4,356-to-5,663-square-foot (0.10-to-0.13-acre) cottage lots, standard two-car garages, and residential HOA CC&Rs, Honeysuckle Glade is designed for low-maintenance lock-and-leave living rather than boat or RV storage. If keeping a wakeboat, trailer, or 24-foot Sprinter indoors at home is non-negotiable, compare Monogram’s 32-foot RV-bay enclave in Post Falls ($559,999+), West Cliff Homes’ 0.27-acre detached heated RV-shop builds in Hayden’s Wyoming Estates ($1.44M–$1.46M), or 1-to-2.5-acre no-HOA shop properties in nearby Dalton Gardens."
      },
      {
        "q": "Does using Shirin Abplanalp as my independent buyer’s agent cost extra when buying a Timbered Ridge home?",
        "a": "No — the builder’s published home price is identical whether you walk in unrepresented or bring your own licensed buyer’s agent, provided your agent registers or introduces you before your first direct inquiry or model-home visit. Clicking “Request Details” on a builder’s Facebook ad routes you straight to the builder’s listing team (who legally owe fiduciary duties to the seller/builder). Texting or calling Shirin Abplanalp at BHHS Jacklin Real Estate first preserves independent buyer-side advocacy on $10,000 incentive structuring, third-party pre-closing inspections, HOA document review, and Phase 2 lot selection."
      }
    ]
  },
  "homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens": {
    "slug": "homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens",
    "title": "Homes with Shops & RV Garages in Coeur d’Alene, Dalton Gardens & Hayden: On-Site Sprinter Fit Test, 1–2 Acre Tracts & Wakeboat Math",
    "excerpt": "Real-world tape-measure & 24-ft Sprinter 170 EXT fit test inside two Hayden detached RV shops (Wyoming Estates: 35’0” vs. 26’5” interior depth), plus Dalton Gardens’ 1–2.5 acre no-HOA shop rules and Coeur d’Alene HOA walls.",
    "category": "North Idaho Buyer Guides",
    "date": "December 1, 2026",
    "publishedIso": "2026-11-30T00:00:00-08:00",
    "modifiedIso": "2026-12-01T14:30:00-08:00",
    "headings": [
      "1. Field-Tested in Hayden (Dec 1, 2026): Tape-Measuring & Parking a 24-Foot Sprinter 170 EXT Inside Two Wyoming Estates Detached RV Shops",
      "2. Why Searching “RV Garage Coeur d’Alene” Hits an HOA Wall — and Where to Look 5 Minutes North",
      "3. Dalton Gardens: 1-to-2.5-Acre No-HOA Shop Country Right Across Hanley Avenue",
      "4. More Hayden Shop Paths: Trail Creek Estates, Northern Acreage & Hayden Lake Wakeboat Math"
    ],
    "paragraphs": [
      "Pictured above (Dec 1, 2026): Shirin inside the detached heated & cooled shop at 11059 N. Armonia Way in Hayden’s Wyoming Estates after backing our 24’2” Mercedes Sprinter 170 EXT 3500 all the way in — tape-measured at 35’0” clear interior depth × 21’0” width × 14’3” ceiling behind a 12’0” high-lift door. (Listing courtesy of Jennifer Mandel, BHHS Jacklin Real Estate.)",
      "Type “homes with RV garage Coeur d’Alene” into a national listing portal and you run straight into an HOA wall: inside Coeur d’Alene city limits, standard subdivisions restrict driveway boat and RV parking to 24–72 hours and ban tall outbuildings. Yet five minutes north across Hanley Avenue sits Dalton Gardens (flat 1-to-2.5-acre no-HOA shop tracts) and Hayden — where we drove our own 24 ft 2 in Sprinter 170 EXT Sportsmobile 3500 inside two brand-new detached RV shops to show you what MLS dimensions don’t tell you.",
      "Relocating buyers who anchor their search on Coeur d’Alene almost always want the same combination: ten-minute access to Sherman Avenue, Tubbs Hill, and Lake Coeur d’Alene — plus a climate-controlled shop or tall indoor bay for a high-roof Sprinter camper van, 24-foot surf boat, or fifth-wheel. Then they tour three subdivisions in town and discover every garage door stops at 8 feet tall and every CC&R packet bans side-yard trailers.",
      "Unlike the flat commuter prairie covered in Part 1 of our series ( Homes with Shops & RV Garages in Post Falls & Rathdrum ), the central US-95 corridor splits sharply at Hanley Avenue. Below, we start with our on-site tape-measure test inside two active Hayden detached RV shops, then break down Coeur d’Alene’s HOA walls, Dalton Gardens’ 1-to-2.5-acre zoning rules, and Hayden Lake wakeboat clearance math.",
      "Listing sheets quote exterior slab footprints — “22×36 shop” or “20×30 shop” — without telling out-of-state buyers how much interior depth is lost to stem walls, 2×6 framing, drywall, and overhead door tracks. So on December 1, 2026 , my husband Mark and I drove our 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile 3500 (~ 24 ft 2 in bumper-to-bumper, with rooftop A/C and side ladder) through the double RV gates and parked it inside the detached heated and cooled shops at two neighboring 2026 new-construction homes in Hayden’s Wyoming Estates (built by West Cliff Homes near Hayden Lake Country Club and Avondale Golf Course; listings courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate ).",
      "Both homes sit on manicured 0.27-acre in-town Hayden lots with matching architectural siding on the detached shop, paved gated side-yard RV access, 12 ft 0 in tall overhead doors, 14 ft 3 in interior ceilings, mini-split heating and air conditioning, and dedicated 50-amp NEMA 14-50R (125/250V) RV shore-power outlets. Yet pulling the tape measure from the back drywall to the inside face of the closed door track revealed a critical 8-foot-7-inch real-world difference :"
    ],
    "faqs": [
      {
        "q": "Why does a shop advertised as “20×30” on the MLS measure shorter inside when parking a Sprinter or boat?",
        "a": "Builders and listing remarks often quote nominal or exterior footprints, while stem walls, 2×6 insulated wall framing, drywall, and interior overhead-door track hardware eat significant usable interior width and depth. When we field-tested two brand-new detached RV shops in Hayden’s Wyoming Estates on December 1, 2026, the “22×36” shop at 11059 N. Armonia Way tape-measured 21 ft 0 in wide by 35 ft 0 in deep inside (easily fitting our 24 ft 2 in Sprinter 170 EXT with a rear hitch bike rack still mounted), whereas the “20×30” shop at 11033 N. Armonia Way paired an ~10-ft-wide door (+ ~2 ft on each side, safely ~14+ ft wide inside) with 26 ft 5 in of tape-measured interior depth — plenty for the bare 24 ft 2 in van (~27 inches of length buffer), but requiring you to pull off a rear hitch bike rack before shutting the door. Always bring a tape measure before offering."
      },
      {
        "q": "Why is it so hard to find a home with an RV garage inside Coeur d’Alene city limits?",
        "a": "Most post-1995 subdivisions inside Coeur d’Alene city limits — including Coeur d’Alene Place, The Landings at Waterford, and infill pockets — sit on 0.14-to-0.22-acre municipal lots with HOA CC&Rs that prohibit detached metal/pole buildings, cap accessory roof ridges below RV-door height, and restrict driveway RV or boat parking to 24-to-72-hour loading windows. Checked on November 30, 2026, only 28 active single-family listings in Coeur d’Alene sat on 0.25+ acres ($499,000+), mostly on older county islands or sloped foothill lots where driveway departure angles can still scrape a long trailer. Driving five minutes north across Hanley Avenue into Dalton Gardens or Hayden opens up flat 0.27-to-2.5-acre shop country."
      },
      {
        "q": "Does Dalton Gardens have HOAs, and what are the rules for building a shop there?",
        "a": "Classic 1-to-2.5-acre residential tracts in Dalton Gardens generally have no subdivision HOA, making it the most sought-after close-in shop neighborhood near Coeur d’Alene. However, Dalton Gardens is an incorporated city with three strict municipal checks: (1) total residential lot coverage generally cannot exceed 40% of the parcel — and Dalton Gardens counts your house, detached shop, covered patios, AND paved asphalt/concrete driveways toward that 40%; (2) residential accessory structures are typically capped at 25 feet in height (or two stories) and require a structural building permit above 200 sq ft; and (3) you cannot pour a slab or build over a Dalton Gardens Irrigation District (DGID) buried pipeline easement."
      },
      {
        "q": "Can you buy or build a new construction home with a detached heated RV shop in Hayden, Idaho?",
        "a": "Yes — Hayden offers both move-in-ready luxury shop specs and custom half-acre builds. In Wyoming Estates near Avondale and Hayden Lake Country Club, West Cliff Homes builds 0.27-acre residences with matching gated, mini-split heated and cooled detached RV shops (12-ft overhead doors, 14 ft 3 in ceilings, and 50-amp NEMA 14-50R RV shore power, such as 11059 and 11033 N. Armonia Way, active at $1,460,000 and $1,440,000 on December 1, 2026). Nearby at Trail Creek Estates (off Ramsey Rd and W Dakota Ave), Timbered Ridge Homes builds on ~0.50-acre lots with custom attached/detached shop and ADU options. Always register your buyer’s agent prior to your first builder visit."
      },
      {
        "q": "What garage door size do I need to store a Hayden Lake wakeboat or surf boat at home?",
        "a": "A modern 22-to-25-foot wake/surf boat on a tandem trailer typically measures 27 to 31 feet long even with a folding swing-tongue (and 32+ feet fixed) and stands roughly 8.5 to 9.5 feet tall with the tower folded — or 11 to nearly 12 feet with the tower, speakers, and bimini left up. A standard 7- or 8-foot residential door will not clear it even folded. Target a minimum 10-foot-tall by 12-foot-wide door for tower-folded storage, or a 12-foot-tall by 12-foot-wide door with 34 to 38 feet of clear bay depth if you want to back straight in from Honeysuckle Beach without dropping the tower every evening."
      },
      {
        "q": "What utility checks matter most on Dalton Gardens and Hayden RV-shop properties?",
        "a": "Verify four items during your inspection window: (1) true shore power & climate control — look for a dedicated shop subpanel, a 50-amp 125/250V NEMA 14-50R receptacle (so lithium house batteries and coach systems stay conditioned), and an inverter mini-split or gas unit heater so plumbing doesn’t freeze in January; (2) sewer vs. septic — in-town Hayden pockets often have sewer, whereas Dalton Gardens and northern Hayden acreage use septic systems requiring a protected 100% replacement drainfield; (3) DGID or Hayden Lake Irrigation District pipeline easements; and (4) final Kootenai County or city building/electrical permits."
      }
    ]
  },
  "homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho": {
    "slug": "homes-with-shops-rv-garages-athol-spirit-lake-sandpoint-idaho",
    "title": "Homes with Shops & RV Garages in Athol, Spirit Lake, Sagle & Sandpoint: 1–10 Acre Timbered Lots, Snow Loads & Bonner County Permit Rules",
    "excerpt": "Buying a 1–10 acre shop-home along Highway 95 North? How Kootenai County structural snow-load permits differ from unincorporated Bonner County’s Building Location Permit tiers (400 / 1,080 sq ft), gable-end RV doors, and 400A/well utilities.",
    "category": "North Idaho Buyer Guides",
    "date": "November 30, 2026",
    "publishedIso": "2026-11-30T00:00:00-08:00",
    "modifiedIso": "2026-11-30T00:00:00-08:00",
    "headings": [
      "1. Highway 95 North Submarkets: Athol vs. Spirit Lake vs. Sagle vs. Sandpoint",
      "2. The #1 Buyer Blind Spot Crossing the Kootenai–Bonner County Line (Permits & 1997 Building Code Reality)",
      "3. Snow-Load Engineering, Post Rot & Gable-End RV Doors",
      "4. Rural Shop Utilities: 400A Split Service, Deep Wells, Propane & Shoreline Caps"
    ],
    "paragraphs": [
      "Drive north past Highway 54 on US-95 and the North Idaho shop conversation changes completely. Quarter-acre subdivision RV bays give way to 1-to-10-acre timbered parcels , 40×60 insulated pole barns, shop-with-ADU setups, and deep-water Lake Pend Oreille boat storage — and crossing the Kootenai–Bonner County line flips the structural building-permit rulebook upside down.",
      "If your dream North Idaho setup isn’t a 0.20-acre suburban RV garage — if you want 2 to 10 acres in the pines , a heated 36×48 or 40×60 shop with a two-post lift, dry winter storage for a 26-foot cabin cruiser or fifth-wheel, and room to stack firewood and park a cab tractor — your search almost inevitably leads up US-95 and Highway 41 North through Athol , Spirit Lake , Blanchard , Sagle , and Sandpoint .",
      "Checked live on our MLS feed on November 30, 2026 , Bonner County alone carried 221 active single-family listings on 0.50+ acres (with only 7 listings on 0.25+ acres inside Sandpoint city limits , $429,000 to $4.75M), alongside 259 half-acre-plus listings across Kootenai County . Here is what separates the northern timber belt from our Post Falls & Rathdrum Prairie guide and Coeur d’Alene, Dalton Gardens & Hayden guide — starting with the county-line permit rule that catches out-of-state buyers off guard every week.",
      "Portals treat “northern acreage” as one big blur, yet each town along the 40-mile run between Hayden and Sandpoint trades off commute distance, terrain flatness, water depth, and winter snowpack differently:",
      "Just north of Athol and Spirit Lake, US-95 and Highway 41 cross out of Kootenai County into Bonner County (Cocolalla, Careywood, Blanchard, Priest River , Sagle, and rural Sandpoint). That invisible line changes how every detached shop on the market was permitted and built:",
      "As detailed in our North Idaho snow & microclimates guide , winter snowfall climbs steadily as you head north: from ~40 inches on the Post Falls Prairie to ~55–65+ inches in Spirit Lake, Sagle, and Sandpoint — and far heavier wet snow loads on surrounding benches toward Schweitzer and the Selkirk foothills (`60 to 100+ psf` roof-snow zones). When touring an existing shop in unincorporated Bonner County, never judge the building by fresh exterior steel siding alone. Check four structural details inside:"
    ],
    "faqs": [
      {
        "q": "Does Bonner County require a building permit to build a shop or RV garage in Sagle or rural Sandpoint?",
        "a": "Unincorporated Bonner County has not enforced adopted structural building codes since 1997, so the county does not inspect framing or truss engineering — BUT it DOES require location permitting under Bonner County Revised Code Title 11 (verified on bonnercountyid.gov November 30, 2026). Specifically: detached non-habitable accessory structures up to 400 sq ft (with no sewage utilities) are exempt from a Building Location Permit (setbacks still apply); detached non-habitable shops over 400 sq ft up to 1,080 sq ft (with no sewage) require a Small Structure Permit; and any shop over 1,080 sq ft — or any shop of any size with plumbing or ADU living space — requires a full Building Location Permit (BLP). In addition, electrical, plumbing, and HVAC work still requires State of Idaho (DOPL) permits, Panhandle Health permits any septic connection, and incorporated cities like Sandpoint and Ponderay enforce full structural building codes."
      },
      {
        "q": "Why is buying an existing pole barn or shop in unincorporated Bonner County risky without a structural inspection?",
        "a": "Because unincorporated Bonner County hasn’t inspected structural framing since 1997, two identical-looking 36×48 pole barns in Sagle or Blanchard can have wildly different bones. One owner may have ordered engineered 80-psf roof trusses, Perma-Column concrete post bases, and a 6-inch reinforced slab; another may have built an unengineered shed roof with untreated posts set directly in damp soil that will rot or sag under heavy wet February snow. Always hire an inspector (or structural engineer on large spans) to check stamped truss plates inside the rafters, post-to-concrete uplift brackets, header sizing over 12-to-14-foot RV doors, and State of Idaho electrical/plumbing permit stickers inside the subpanel."
      },
      {
        "q": "Why should tall RV garage doors face the gable end instead of the eave side in Sandpoint, Sagle, and Spirit Lake?",
        "a": "Snow-shed physics. From Athol and Spirit Lake north through Sagle and Sandpoint (~60–65+ inches of valley snow and far heavier higher-elevation snow packs), metal shop roofs shed entire multi-ton sheets of snow off the eaves whenever afternoon sun warms the panels. If your 14-foot RV door or walk-in man-door sits under the eave side, a single roof slide buries the threshold in a 3-to-5-foot wall of compacted ice that can crush door panels or trap your tractor inside. Orienting overhead doors on the gable end keeps roof avalanches safely off the side walls."
      },
      {
        "q": "How do Athol and Spirit Lake differ from Sagle and Sandpoint for shop-home buyers?",
        "a": "Athol and Spirit Lake sit in northern Kootenai County (where Kootenai County enforces full structural building permits and engineered snow-load reviews on shops over 200 sq ft), keeping you 20 to 30 minutes from Coeur d’Alene and Hayden and minutes from Farragut State Park’s deep-water Lake Pend Oreille boat launch at Buttonhook Bay. Crossing north into Bonner County (Cocolalla, Sagle, Sandpoint) shifts your town anchor to Sandpoint, Lake Pend Oreille marinas, and Schweitzer Mountain Resort, lowers effective county property tax rates slightly, increases winter snowfall, and moves rural parcels under Bonner County’s BLP system."
      },
      {
        "q": "What water, well, and power specs should I check on 1–10 acre shop properties north of Highway 54?",
        "a": "Check three rural infrastructure items before contingencies expire: (1) Water source — parts of the Athol prairie connect to the Remington Water District (which must sign off if you plumb a shop sink or bath), whereas Hoodoo Valley, Spirit Lake acreage, and Sagle rely on private wells that can range from 250 to 600+ feet deep with low-yield recovery requiring a 1,500–2,500 gallon cistern; (2) Electrical service — verify whether the transformer and meter base deliver 200A or 320A/400A split service (100A–200A dedicated to the shop for welders, lifts, air compressors, and a 50A RV shore pedestal); and (3) Shop heat — natural gas rarely reaches rural 5-acre parcels, so confirm buried/leased propane tank capacity (500–1,000 gal) for overhead radiant tube heat or hydronic slab tubing."
      },
      {
        "q": "Can I live in an RV or build a \"shouse\" / shop-with-ADU while building on North Idaho land?",
        "a": "Rules vary sharply by county, city, and private road CC&Rs. Even on unrestricted rural acreage in Kootenai or Bonner County, any shop apartment, barndominium (\"shouse\"), or long-term RV hookup triggers Panhandle Health District septic permitting (sized by total bedroom count across main house + ADU), potable water verification, county BLP or building/addressing permits for emergency fire access, and explicit lender/insurer underwriting rules. Always verify recorded CC&Rs — many rural 5-acre subdivisions allow detached shops but still prohibit permanent RV occupancy or living solely in a shop past a 12-to-24-month active construction window."
      }
    ]
  },
  "crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans": {
    "slug": "crown-reserve-post-falls-hayden-homes-lennar-monogram-floor-plans",
    "title": "Crown Reserve Post Falls: Comparing Hayden Homes, Lennar & Monogram Floor Plans Side by Side",
    "excerpt": "Inside Post Falls’ largest Prairie Avenue subdivision: how Hayden Homes ($414,990+), Lennar’s 2-story cottage series ($420,950–$492,950), and Monogram’s landscaped park enclave ($559,999+) actually differ on lot width, single-level living, RV bays, and builder incentives.",
    "category": "Post Falls New Construction",
    "date": "November 29, 2026",
    "publishedIso": "2026-11-29T00:00:00-08:00",
    "modifiedIso": "2026-11-29T00:00:00-08:00",
    "headings": [
      "Side-by-Side Matrix: Hayden Homes vs. Lennar vs. Monogram at Crown Reserve",
      "1. Hayden Homes at Crown Reserve ($414,990+ · Widest Footprint Range)",
      "2. Lennar at Crown Reserve ($420,950–$492,950 · Bundled 2-Story Cottages)",
      "3. Monogram Homes Park Enclave ($559,999+ · Turnkey Yard + 32-Ft RV Bays)",
      "Primary Sources & Verification Scope"
    ],
    "paragraphs": [
      "Crown Reserve in north-central Post Falls is the rare North Idaho neighborhood where three completely different builders — Hayden Homes ($414,990+) , Lennar ($420,950–$492,950) , and Monogram Homes ($559,999+ park enclave) — sell side by side off N Spokane Street and Poleline Avenue. On a map, it looks like one subdivision. On a contract, the floor plans, single-level options, RV-garage bays, and backyard inclusions could hardly be more different.",
      "When buyers search for new construction homes for sale in Post Falls, Idaho , Crown Reserve almost always lands near the top of the list — and for good reason. Set on flat Rathdrum Prairie ground off N Spokane Street and Poleline Avenue, it keeps you roughly 6 to 8 minutes from I-90 while giving you three competing builders inside one neighborhood boundary.",
      "Because three builders compete across the street from one another, buyers have real leverage on lender rate buydowns, closing credits, and quick-move-in standing inventory — especially when an independent Post Falls, Idaho REALTOR® registers you prior to Visit #1 at all three model offices. The catch is that each builder sells a very different product tier. Walking into Lennar expecting a single-level 3-car rancher — or comparing Hayden’s $414,990 base elevation directly against Monogram’s $559,999 fully landscaped and fenced park-enclave home without adjusting for backyard costs — leads to apples-to-oranges math.",
      "Verified November 23–24, 2026 from each builder’s Crown Reserve release schedule. Prices, quick-move-in counts, and lender promotions shift weekly — confirm lot-specific addenda before signing.",
      "Hayden Homes anchors the broadest square-footage range in Crown Reserve, spanning 1,323 to 3,195 square feet with 3 to 5 bedrooms, 2 to 3 bathrooms, and 2- to 3-car garages starting at $414,990 (checked November 23, 2026). Unlike Lennar’s section next door, Hayden builds both single-level ranchers and two-story family plans .",
      "For buyers on a 30-to-60-day relocation clock, Hayden listed 14 quick-move-in homes in Crown Reserve during our late-November audit, paired with its Unwrap Your Savings financing event (advertising a 3.99% first-year temporary FHA buydown converting to 5.99% permanent, or up to $20,000 toward select homes via its preferred lender). When evaluating a Hayden spec vs. presale, always check our Post Falls builder base-price & backyard cost checklist to verify whether rear sod, sprinklers, and side fencing are already rolled into that specific lot’s spec price."
    ],
    "faqs": [
      {
        "q": "Where is Crown Reserve located in Post Falls, Idaho?",
        "a": "Crown Reserve sits in north-central Post Falls near the N Spokane Street and Poleline Avenue prairie corridor. That position gives residents flat Rathdrum Prairie streets (~40 inches of average annual snowfall), mountain views toward Mt. Spokane, roughly 6 to 8 minutes south to Interstate 90, 12 to 15 minutes east to Coeur d’Alene, and 25 to 30 minutes west into Spokane."
      },
      {
        "q": "Which builders are building inside Crown Reserve in 2026, and how do their prices compare?",
        "a": "Three distinct builders actively sell inside Crown Reserve (checked November 23–24, 2026): Hayden Homes starts at $414,990 across 1,323 to 3,195 sq ft 1- and 2-story plans (with 14 quick-move-in homes listed); Lennar prices its five two-story cottage plans between $420,950 and $492,950 (1,526 to 2,196 sq ft); and regional builder Monogram Homes builds a 19-lot park enclave starting at $559,999+ (with 1,761 sq ft Lexington specs around $629,999) that includes full front/back landscaping, sprinklers, white vinyl fencing, and optional 32-foot RV bays."
      },
      {
        "q": "Does Lennar offer single-level ranch floor plans in Crown Reserve?",
        "a": "No — and that catches many buyers off guard when browsing portal thumbnails. Checked November 23, 2026 on Lennar’s Crown Reserve schedule, all five of Lennar’s published plans ($420,950–$492,950, 1,526–2,196 sq ft) are 2.5-bath two-story homes. If you specifically want a single-level rancher inside Crown Reserve, focus on Hayden Homes’ single-story elevations ($414,990+ lineup) or Monogram Homes’ single-level Stratford (1,512 sq ft) and Lexington (1,761 sq ft) plans in the park enclave."
      },
      {
        "q": "Can you get a 3-car or RV garage in Crown Reserve Post Falls?",
        "a": "Yes, depending on which builder section you choose. Lennar’s narrower cottage lots focus on compact two-story footprints, whereas Hayden Homes offers 2- and 3-car garage configurations across select plans, and Monogram Homes’ 19-lot park enclave ($559,999+) offers true oversized 3-car and optional 32-foot deep RV-garage bays on single-level plans like the Stratford and Lexington. Always confirm clear garage door height (12 ft vs. 8–10 ft) in writing before signing."
      },
      {
        "q": "Which Crown Reserve builder includes backyard sod, sprinklers, and fencing in the price?",
        "a": "Monogram Homes stands out in Crown Reserve by including front and rear sod, full underground irrigation, and white vinyl perimeter fencing in its standard park-enclave specification ($559,999+). Production base prices from national/regional tract builders often include front-yard landscaping only unless a specific quick-move-in spec sheet or promotional addendum adds rear sod and fencing. Always request the lot-specific inclusion addendum before comparing a $420K base price against a $560K turnkey package."
      },
      {
        "q": "Do I have to register my buyer’s agent separately with Hayden, Lennar, and Monogram at Crown Reserve?",
        "a": "Yes. Even though Hayden Homes, Lennar, and Monogram Homes build inside the same named Post Falls subdivision, they are three separate corporate entities with separate sales offices, separate model homes, and separate first-visit registration tablets. Walking into any one of those three model homes unrepresented on Visit #1 can waive your right to independent buyer representation with that specific builder. Contact Shirin before touring so she can register you across all three builders in advance."
      }
    ]
  },
  "what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades": {
    "slug": "what-post-falls-builders-dont-include-base-price-sod-fencing-upgrades",
    "title": "What Post Falls Builders Don’t Include in Base Price: Backyard Sod, Sprinklers, Fencing, Blinds & True Finished Cost",
    "excerpt": "Before comparing a $425,000 Post Falls new build against a finished resale home, line-item what builders leave out of base pricing — backyard hydroseed vs. sod, irrigation zones, vinyl fencing, window coverings, AC, and passive radon rough-ins.",
    "category": "Post Falls New Construction",
    "date": "November 29, 2026",
    "publishedIso": "2026-11-29T00:00:00-08:00",
    "modifiedIso": "2026-11-29T00:00:00-08:00",
    "headings": [
      "The 6-Item Post Falls Finished-Price Worksheet",
      "1. Backyard Sod, Sprinklers & Rathdrum Prairie Cobble",
      "2. Fencing, Window Coverings & Missing Appliances",
      "3. Lot Premiums, Structural Upgrades & EPA Zone 1 Radon",
      "Primary Sources & Scope"
    ],
    "paragraphs": [
      "Roadside signs across the Post Falls Prairie advertise brand-new homes from $404,000 to $468,900 — well below Post Falls’ $539,900 12-month all-home resale median. Sometimes that new build really is the smarter buy. Other times, six missing contract items turn a “lower” base price into $25,000+ of post-closing out-of-pocket cash. Here is how to audit the true finished number before you sign.",
      "Every week, buyers touring new construction homes for sale in Post Falls, Idaho walk into a decorated model home, fall in love with the ceiling beams, full-height quartz backsplash, covered patio, and manicured backyard, and then ask what the floor plan starts at. The sales rep quotes the honest base elevation price — but almost every upgrade you just admired in the model is an optional addendum.",
      "Even more important than mortgage-financed design upgrades are the post-closing cash items . If you roll an upgrade into your builder contract before construction, you finance it over 30 years. If you close on a house with bare dirt behind the patio, no fence for your dog, no blinds on 20 windows, and no refrigerator, every dollar comes straight out of your checking account in month one — which is why having your own Post Falls buyer’s agent and REALTOR® audit the addendum before signing matters so much.",
      "In most Post Falls tract subdivisions (including standard phases in Foxtail, The Parkllyn, Montrose, North Place East, and Hayden’s base lots), the base price covers front-yard sod and front irrigation only so the streetscape looks uniform for future buyers. Step out the back slider on closing day, and you are often looking at rough-graded Rathdrum Prairie glacial gravel and river cobble.",
      "Because Prairie soil is rocky, finishing a backyard means screening rock, trenching sprinkler zones, bringing in screened topsoil, and laying sod — plus meeting any HOA 6-to-12-month backyard completion deadline in the CC&Rs. Two smart shortcuts exist: either price the builder’s rear-yard option into your loan upfront, or compare turnkey communities like Monogram Homes’ Crown Reserve park enclave ($559,999+) (where front/back sod, sprinklers, and white vinyl fencing are included standard), Honeysuckle Glade in Hayden ($579,000) (where Timbered Ridge includes front/rear landscaping, sprinklers, fenced yards, and dual-zone A/C), and Greenstone’s Cottage Collection at North Place & Trutina 55+ (where HOA lawn maintenance is built in).",
      "When you buy a five-year-old resale home in Post Falls near the $539,900 city median, the previous owner already paid for the 6-foot vinyl fence, cellular shades on every bedroom window, the French-door refrigerator, and garage door openers on every bay."
    ],
    "faqs": [
      {
        "q": "Do Post Falls production builders include backyard grass, sprinklers, and fencing in the base price?",
        "a": "Often no — in standard Post Falls production subdivisions, the advertised base price frequently includes front-yard sod and front irrigation only, leaving bare Rathdrum Prairie soil and cobble behind the rear foundation line and no side or rear fencing. Notable exceptions exist: Monogram Homes’ Crown Reserve park enclave ($559,999+) includes full front/back sod, sprinklers, and white vinyl fencing standard, and completed quick-move-in spec homes from builders like Viking, Architerra, Hayden, or Greenstone sometimes bundle rear landscaping or fencing on a lot-by-lot basis. Always read the lot-specific inclusion sheet before signing."
      },
      {
        "q": "Are window blinds, refrigerators, and washers/dryers included in Post Falls new builds?",
        "a": "Standard builder appliance packages in Post Falls almost always include the range/oven, microwave, and dishwasher, while the kitchen refrigerator, clothes washer, dryer, and whole-house window blinds or shades are routinely excluded from base pricing (unlike existing resale homes, where blinds and kitchen refrigerators typically stay with the house). Moving into a brand-new 18-to-24-window two-story home on a residential street with bare glass requires immediate out-of-pocket cash after closing unless blinds and appliances are negotiated into the builder incentive addendum."
      },
      {
        "q": "Why is Rathdrum Prairie soil an extra surprise when finishing a Post Falls backyard yourself?",
        "a": "Much of Post Falls sits atop glacial outwash gravel and cobble over the Spokane Valley–Rathdrum Prairie Aquifer. Turning raw back-lot dirt into lawn is rarely as simple as rolling sod onto black topsoil: landscapers typically have to rock-hound or screen boulders, trench irrigation laterals through rocky ground, and haul in screened topsoil before laying sod or hydroseed. Getting a written builder option quote vs. an independent Post Falls landscaper bid before closing prevents surprise springtime bills."
      },
      {
        "q": "Are central air conditioning and rain gutters always standard on new homes in Post Falls?",
        "a": "Do not assume either one. Some entry-level Pacific Northwest builder schedules include \"A/C prep\" (rough-in line set and breaker space) rather than the exterior A/C condenser unit itself, or install gutters over the front porch entry only rather than full-perimeter eaves. In a town that sees 90°F+ July afternoons and ~40 inches of winter snowmelt, confirm full central A/C and full-perimeter rain gutters in writing on your specification addendum."
      },
      {
        "q": "How should I use a Post Falls builder’s $5,000 to $20,000 promotional credit?",
        "a": "Checked November 23, 2026, multiple Post Falls builders publish closing or financing incentives — such as Hayden’s up to $20,000 select-home credit or 3.99%/5.99% FHA buydown, Greenstone’s $5,000 presale / $10,000 quick-move-in Cottage Home Promo, Architerra’s 4.99% FHA / 5.49% Conventional Year-End event, and Millworx’s $5,000 Limited Builder Incentive. Directing builder credits toward closing costs, permanent interest-rate buydowns, or functional turnkey items (rear sod, fencing, A/C, refrigerator) usually protects resale equity far better than spending the entire allowance on high-markup decorative tile."
      },
      {
        "q": "Should I ask about radon-resistant construction before my Post Falls home is finished?",
        "a": "Yes. Kootenai County is designated EPA Radon Zone 1 (highest potential). According to the Idaho Department of Health and Welfare, radon-resistant features installed during new construction cost $300 to $500, whereas retrofitting a professional sub-slab mitigation system after closing runs $1,500 to $3,500 in DHW published figures. Even when a builder roughs in a passive vent pipe, run a 48-hour closed-house radon test prior to closing or well before your 11-month builder warranty walkthrough."
      }
    ]
  },
  "new-construction-under-425k-post-falls-twin-homes-cottages-townhomes": {
    "slug": "new-construction-under-425k-post-falls-twin-homes-cottages-townhomes",
    "title": "New Construction Under $425K in Post Falls: Twin Homes, Cottages & Townhomes Compared",
    "excerpt": "Every verified sub-$425K new-build entry point in Post Falls — Wildflower Meadows twin homes ($375,556+), North Place & Trutina 55+ cottages ($404K–$415K), Millworx townhomes ($405K–$420K), and Crown Reserve entry single-family ($414,990+).",
    "category": "Post Falls New Construction",
    "date": "November 29, 2026",
    "publishedIso": "2026-11-29T00:00:00-08:00",
    "modifiedIso": "2026-11-29T00:00:00-08:00",
    "headings": [
      "Every Post Falls New Build Under $425,000 Compared (November 2026)",
      "1. Wildflower Meadows by Viking ($375,556–$376,220 · Sub-$400K Winner)",
      "2. North Place & Trutina Cottages by Greenstone ($404,000–$419,000 · Zero Shared Walls)",
      "3. Millworx Live-Work Townhomes ($405,000 Start · $420,000 Active Spec) & Crown Reserve ($414,990+)",
      "Primary Sources & Verification Scope"
    ],
    "paragraphs": [
      "With Kootenai County’s overall median hovering in the mid-$500,000s, many first-time buyers, solo downsizers, and Spokane commuters assume brand-new construction in North Idaho is out of reach. In Post Falls, it isn’t — if you know where to look. Checked in late November 2026, five active and one pre-release option deliver brand-new construction between $375,556 and $420,950 .",
      "Inside our complete hub for new construction homes for sale in Post Falls, Idaho , the sub-$425,000 bracket is where product architecture varies the most. Below $425K, builders solve land and labor costs in four distinct ways: a zero-lot-line shared party wall, a compact detached alley-garage cottage, a vertical live-work townhome, or an entry detached cottage-lot house.",
      "Choosing the right one isn’t just about picking the lowest sticker price — HOA dues, garage stalls, shared-wall acoustics, and yard maintenance change your true monthly ownership cost and future resale pool. Below is every verified Post Falls option side by side (and if you want independent model-home registration before touring, start at our Post Falls, Idaho REALTOR® representation hub ).",
      "On N Wilhelm Way in west-central Post Falls, Viking Construction’s Riverview Twin Homes (`1485 N Wilhelm Way` and neighboring lots) stood as the lowest-priced brand-new residential homes on the Post Falls MLS on November 23, 2026 at $375,556 to $376,220 .",
      "Each half delivers 1,161 square feet, 2 bedrooms, and 2 bathrooms all on a single level . Because it is a fee-simple zero-lot-line twin home rather than a condo unit, you hold title to the land under your home — a major advantage if you are using FHA, VA, or Idaho Housing (IHFA) first-time buyer financing . (House-hackers and small-multifamily investors should also note Viking’s full Rock Falls Duplex option in the same pocket at $818,409 for 3 bedrooms / 1,626 sq ft per side.)",
      "If sharing even one party wall is a dealbreaker, Greenstone’s alley-loaded Cottage Collection south of Prairie Avenue gives you a completely detached, single-level home under $425,000. On Greenstone’s all-ages North Place schedule (checked November 23, 2026), the Hamilton (998 sq ft, 2 bed / 2 bath, 1-car alley garage) starts at $404,000 , and the larger Victoria (1,248 sq ft, 2 bed / 2 bath, 1-car alley garage) starts at $419,000 ."
    ],
    "faqs": [
      {
        "q": "Can you still buy a brand-new home under $400,000 or $425,000 in Post Falls, Idaho?",
        "a": "Yes. Checked November 23, 2026 on the Coeur d’Alene MLS and official builder schedules, four active Post Falls communities publish brand-new homes at or below $425,000: Viking Construction’s Wildflower Meadows Riverview Twin Homes at $375,556–$376,220 (the only active sub-$400K new build on the Post Falls MLS), Greenstone’s North Place cottages starting at $404,000 (Hamilton, 998 sq ft) and $419,000 (Victoria, 1,248 sq ft) plus Trutina 55+ Hamilton at $415,000, Millworx townhomes starting at $405,000 ($420,000 active at 1227 E Millworx Loop), and detached single-family entry plans at Crown Reserve starting at $414,990 (Hayden Homes) and $420,950 (Lennar). Architerra’s upcoming 83-unit townhome community, The Post, is also slated to open in the high $300,000s."
      },
      {
        "q": "What is a zero-lot-line twin home at Wildflower Meadows, and how is it different from a condo?",
        "a": "A zero-lot-line twin home — like Viking’s Riverview layout at Wildflower Meadows ($375,556–$376,220, 2 bed / 2 bath, 1,161 sq ft) — shares one engineered fire-rated party wall with one neighbor, but unlike a condominium, you own the structure and the land parcel beneath your half on an individual fee-simple deed. That fee-simple ownership typically makes FHA, VA, Conventional, and Idaho Housing and Finance Association (IHFA) financing far simpler than condo-project warrantability reviews, while keeping exterior upkeep minimal. Always review the recorded party-wall maintenance agreement and HOA rules during your contingency window."
      },
      {
        "q": "How do North Place cottages differ from Wildflower Meadows twin homes and Millworx townhomes?",
        "a": "Greenstone’s Hamilton ($404,000 all-ages base / $415,000 Trutina 55+) and Victoria ($419,000 all-ages base) cottages at North Place are fully detached single-level homes with zero shared walls — they achieve an attainable price through compact 998 to 1,248 sq ft footprints, rear alley-loaded 1-car garages, and courtyard-oriented front greenbelts with HOA lawn care. Wildflower Meadows ($375,556) saves roughly $28K–$43K via one shared twin wall and a front-entry garage, whereas Millworx ($405K start / $420K active) trades single-level living for multi-story modern architectural design (1,364+ sq ft, 2.5 baths) in a walkable central Post Falls live-work district."
      },
      {
        "q": "Can I get a detached 3-bedroom single-family house with a 2-car garage under $425K in Post Falls?",
        "a": "Right at the $415,000 to $425,000 ceiling, yes — inside Crown Reserve in north-central Post Falls. Checked November 23, 2026, Hayden Homes starts its Crown Reserve detached single-family lineup at $414,990 (1,323+ sq ft, 3+ beds, 2-car garage), and Lennar’s lowest published two-story cottage plan at Crown Reserve starts at $420,950 (3 beds, 2.5 baths, 1,526+ sq ft). Because those are entry base elevations, confirm lot availability and rear-yard inclusions before comparing total monthly payment against a completed $375.6K twin home or $420K townhome."
      },
      {
        "q": "What is “The Post” Coming Soon community in Post Falls?",
        "a": "The Post is an upcoming 83-residence townhome community by Architerra Homes in central Post Falls, advertising 1,458 to 1,600 sq ft layouts with attached 2-car garages starting in the high $300,000s (checked November 23, 2026). For buyers whose timeline is 3 to 9 months out and who want two full enclosed garage stalls below or near $400K, joining the pre-release list with your buyer’s agent prior to public opening is worth doing early."
      },
      {
        "q": "Do builder incentives apply to sub-$425K Post Falls homes too?",
        "a": "Yes. Checked November 23, 2026, Greenstone’s Cottage Home Promo offers $5,000 on presales or $10,000 on completed quick-move-in cottages toward closing costs or an interest-rate buydown; Millworx advertises a $5,000 Limited Builder Incentive on 1227 E Millworx Loop ($420,000); and Hayden Homes offers preferred-lender rate buydowns on eligible Crown Reserve inventory. On a $375K–$420K purchase, a 0.75%–1.00% permanent rate buydown often lowers your monthly payment far more than an equivalent price reduction."
      }
    ]
  },
  "homes-with-shops-rv-garages-post-falls-rathdrum-idaho": {
    "slug": "homes-with-shops-rv-garages-post-falls-rathdrum-idaho",
    "title": "Homes with Shops & RV Garages in Post Falls and Rathdrum, Idaho: Door Heights, Builders & Why Zillow Misses Half of Them",
    "excerpt": "Why public MLS and Zillow filters miss active RV-bay and shop listings, what a high-roof Sprinter 3500 or fifth-wheel actually requires (12–14 ft doors, bay depth, CC&Rs), and verified Post Falls and Rathdrum shop pockets.",
    "category": "North Idaho Buyer Guides",
    "date": "November 23, 2026",
    "publishedIso": "2026-11-23T00:00:00-08:00",
    "modifiedIso": "2026-11-30T00:00:00-08:00",
    "headings": [
      "1. Why Public Home Search Portals Show “No Matching Results” for Shops & RV Bays",
      "2. The Sprinter & Fifth-Wheel Dimensional Reality Check",
      "3. Where to Find Shop & RV-Garage Homes: Post Falls vs. Rathdrum",
      "4. Five Due-Diligence Checks Before You Buy a Shop Property (or Lot to Build One)"
    ],
    "paragraphs": [
      "If you have tried filtering Zillow or a public MLS website for an RV garage or detached shop in Post Falls or Rathdrum — and stared at a screen saying “No Matching Results” — you didn’t imagine it. Public real estate portals break on Coeur d’Alene MLS shop fields every single day. Here is why those listings disappear online, what door height and bay depth your rig actually requires, and where shop-approved homes are being built and sold across the Prairie right now.",
      "Half the buyers relocating to Post Falls and Rathdrum from Washington, California, Oregon, and Arizona bring toys that do not fit inside a standard suburban two-car garage: a high-roof Sprinter camper van, a 24-foot wake boat, an enclosed car hauler, a fifth-wheel, or woodworking and fabrication gear.",
      "Yet finding a home that actually fits your rig online is maddening. Either you get buried in standard tract subdivisions with strict HOA driveway bans, or you tick an “RV Garage” filter and watch the map drop to zero pins. Here is what is actually happening inside our local MLS database — and how working with a local Post Falls, Idaho REALTOR® uncovers the real inventory across Post Falls and Rathdrum .",
      "On November 23, 2026, we ran a live audit directly against public IDX filters connected to the Coeur d’Alene MLS to test what a buyer sees when searching for a shop or RV garage in Post Falls:",
      "Why does that happen? Because Coeur d’Alene MLS stores outbuildings across more than 100 fractured string combinations (for example, Other Structures=Shed(s),Shop Size,Workshop,Storage,See Remarks — plus a separate architectural style tag called Shouse/Shome ), and busy listing agents frequently skip the sub-fields altogether and type “30x40 heated shop w/ 12’ lean-to” only inside the narrative paragraph. Inside our agent-side MLS terminal, we search raw public and private remarks, outbuilding square-footage fields, and parcel acreage simultaneously so nothing slips through.",
      "My husband Mark and I own the high-roof Mercedes Sprinter 3500 Sportsmobile pictured above. On paper, a bare factory high-roof Sprinter stands just over 9 feet tall. In real life — once you bolt on all-terrain tires, a rooftop A/C unit, and a Thule cargo box on roof racks, plus a two-bike hitch carrier off the rear bumper — your real-world clearance demand jumps past 10.5 to 11+ feet high and 26+ feet long ."
    ],
    "faqs": [
      {
        "q": "Why do Zillow and public MLS search sites miss so many shop and RV-garage homes in Post Falls and Rathdrum?",
        "a": "Because Coeur d’Alene MLS listing agents do not enter shops and RV bays into one uniform checkbox. In our live IDX audit on November 23, 2026, shop and workshop data was splintered across more than 100 different comma-separated \"Other Structures\" and \"Parking Features\" field combinations, while many builders and listing agents only describe an \"attached RV garage\" or \"30x40 heated shop\" inside the written public remarks. Checking a public portal’s \"3+ Garage\" or \"RV Access\" filter routinely returns zero results — hiding active RV-garage homes sitting in the feed that same day. An agent-side MLS text-remarks and outbuilding-dimension search is the only way to catch every listing."
      },
      {
        "q": "What garage door height do I actually need for a high-roof Sprinter van, wakeboat, or fifth-wheel?",
        "a": "Measure your rig at its highest roof-mounted accessory — never trust brochure roof height alone. A standard residential garage door is 7 or 8 feet tall. A high-roof Mercedes Sprinter 2500/3500, Winnebago Revel, or Sportsmobile with rooftop A/C, solar, or a Thule cargo box typically sits around 10.5 to 11.5 feet tall, which will NOT clear an 8-foot, 9-foot, or 10-foot \"oversized\" door — you need a true 12-foot (144-inch) door with high-lift tracks. Full-profile fifth-wheels, Class A motorhomes, and tall toy haulers (often 12.5 to 13.5 feet tall) require a 14-foot (168-inch) door."
      },
      {
        "q": "Can you buy brand-new construction with a shop or RV garage in Post Falls or Rathdrum?",
        "a": "Yes, in specific pockets — though most high-density HOA subdivisions disallow them. Verified November 2026 options include Monogram Homes at Crown Reserve in Post Falls (starting at $559,999+ across 19 park-enclave homesites, where single-level plans like the Stratford offer an optional 32-foot RV garage and the Lexington offers oversized 3-car/RV configurations), Millsap Landing in central Post Falls (where a 2026 3-bed home with an attached 2-car plus large RV garage on 0.20 acres listed at $659,000), Monogram Homes’ Thayer Farms North in Rathdrum (shop lots starting at $539,999+ offering 24 ft × 32 ft × 12 ft shops with a 90-amp subpanel), and Atlas Building Group in Rathdrum (Atlas @ Trossicks from $558,000 and specialized 16 ft × 46 ft attached RV bays with 14-ft doors)."
      },
      {
        "q": "Is Post Falls or Rathdrum better if I want a detached 30×40 or 40×60 shop?",
        "a": "Post Falls wins if you want an attached super-bay/RV garage on city water and sewer with the fastest 22-to-28-minute I-90 commute into Spokane. Rathdrum usually wins if you want a detached 30×40 or 40×60 stick-frame or pole shop on 0.5 to 5 acres, where flat Rathdrum Prairie parcels give you wider side-yard setbacks, easier trailer turnaround radii, and fewer restrictive subdivision CC&Rs — adding roughly 7 to 10 minutes to the Spokane drive."
      },
      {
        "q": "What is the #1 mistake buyers make when planning to add a shop after closing on Rathdrum Prairie land?",
        "a": "Forgetting the septic reserve drainfield. Outside municipal sewer boundaries, Panhandle Health District requires rural parcels over the Spokane Valley–Rathdrum Prairie Aquifer to maintain both an active septic drainfield and a designated 100% replacement (\"reserve\") drainfield area. You cannot pour a concrete shop slab or pave an RV driveway over either zone. Always pull the Panhandle Health septic site plan and recorded CC&Rs during your inspection contingency before assuming a flat side yard is buildable."
      },
      {
        "q": "Do Post Falls and Rathdrum HOAs allow parking a Sprinter camper van or boat in your own driveway?",
        "a": "Most modern production-subdivision HOAs restrict outdoor RV, camper van, boat, and utility-trailer parking in driveways or streets to brief 24-to-72-hour loading/unloading windows unless the rig fits completely behind a closed garage door or an approved sight-obscuring side gate (which many CC&Rs still cap at 6 feet tall). If your Sprinter or boat stays at home year-round, either buy an enclosed 12-to-14-foot bay that swallows the entire rig or target non-HOA / shop-approved neighborhoods."
      }
    ]
  },
  "55-plus-single-level-new-construction-post-falls-idaho": {
    "slug": "55-plus-single-level-new-construction-post-falls-idaho",
    "title": "55+ & Single-Level New Construction in Post Falls, Idaho: Trutina vs. All-Ages Ranchers",
    "excerpt": "Every published Trutina 55+ floor plan ($415,000–$527,000) compared against six all-ages single-level new-build pockets in Post Falls ($375,556+), plus zero-step, snow-removal, and medical access checks.",
    "category": "55+ & Downsizing · SRES®",
    "date": "November 23, 2026",
    "publishedIso": "2026-11-23T00:00:00-08:00",
    "modifiedIso": "2026-11-23T00:00:00-08:00",
    "headings": [
      "1. Inside Trutina at North Place: Post Falls’ Dedicated 55+ Community",
      "2. The $10,000–$11,000 Question: What Age-Restricted 55+ Actually Trades Off",
      "3. Six All-Ages Single-Level New Construction Alternatives in Post Falls",
      "4. The SRES® Physical Walk-Through Checklist: “Single-Level” ≠ “Zero-Step”",
      "5. Healthcare, Snow & Airport Access: Why Retirees Pick Post Falls Over Mountain Towns"
    ],
    "paragraphs": [
      "Most retirees and downsizers searching for a brand-new single-level home in Kootenai County end up focusing on Post Falls for three practical reasons: flat prairie streets averaging ~40 inches of snow, 5-to-15-minute access to Northwest Specialty Hospital and Kootenai Health, and the widest single-level builder lineup in North Idaho. Here is how dedicated 55+ living at Trutina at North Place ($415,000–$527,000) compares plan-for-plan against six non-age-restricted single-level communities ($375,556–$558,000+) right across town.",
      "When buyers 55 and better call me about downsizing or relocating to North Idaho, nine out of ten ask the same opening question: “Does North Idaho have actual 55+ active-adult communities like Arizona, California, or Western Washington — or should we buy a regular single-level rancher in an all-ages neighborhood?”",
      "In Post Falls, you no longer have to guess because both options sit minutes apart on the same flat Rathdrum Prairie — and in one case, the exact same builder builds the exact same floor plans on both sides of the 55+ boundary line. This guide extends our Post Falls New Construction Communities & Builders Hub with every single-level number verified directly on the builders’ sites and the Coeur d’Alene MLS on November 23, 2026 , alongside SRES® downsizing representation on our Post Falls, Idaho REALTOR® hub .",
      "Built by Greenstone Homes south of Prairie Avenue between Idaho Road and Greensferry Road (near Prairie Falls Golf Club), Trutina 55+ at North Place is Post Falls’ flagship age-restricted neighborhood. Unlike massive 5,000-home Sun Belt retirement cities, Trutina is scaled as an intimate enclave inside the broader North Place master plan — surrounded by Haystack Park, Penrose Park, paved prairie walking paths, a planned Future Lodge social hub, and both ownership and elevator-served apartment rental options.",
      "On Greenstone’s Trutina page checked November 23, 2026, eight ownership floor plans are published — seven Cottage Collection homes with rear alley-entry garages (which keep garage doors off the front streetscape and create front-porch walkways) plus one Springfield Rancher with a traditional 2-car front-entry garage:",
      "Source: Greenstone Homes official Trutina 55+, North Place, Montrose, and Cottage Collection pages, checked November 23, 2026. Published base prices exclude lot premiums and Design Studio selections. Greenstone’s Cottage Home Promo offers $5,000 on Pre-Sale or $10,000 on completed Quick Move-In Cottage Collection homes toward closing costs or rate buydown (confirm current eligibility in writing before signing)."
    ],
    "faqs": [
      {
        "q": "What is the only dedicated 55+ new construction community in Post Falls right now?",
        "a": "Checked November 23, 2026, Trutina at North Place by Greenstone Homes is Post Falls’ dedicated age-qualified 55+ resort-style new construction community. Located south of Prairie Avenue inside the North Place master plan near Prairie Falls Golf Club, Trutina publishes eight single-level Cottage and Rancher floor plans ranging from $415,000 (the 998 sq ft, 2-bed/2-bath Hamilton cottage) up to $527,000 (the 1,586 sq ft, 3-bed/2-bath Springfield front-entry rancher), alongside townhome and elevator-served apartment rental options."
      },
      {
        "q": "How much more does Trutina 55+ cost than the same floor plan in all-ages North Place?",
        "a": "On Greenstone’s own community pages checked November 23, 2026, the exact same floor plans carry a $10,000 to $11,000 higher base starting price inside Trutina 55+ than in the adjacent all-ages North Place neighborhood or Greenstone’s base Cottage schedule. For example, the 1,586 sq ft Springfield Rancher lists at $527,000 in Trutina 55+ versus $517,000 in all-ages North Place (and $497,000 in Montrose), while the 998 sq ft Hamilton Cottage starts at $415,000 in Trutina 55+ versus $404,000 on Greenstone’s base Cottage schedule. That price and HOA difference reflects Trutina’s dedicated 55+ resort programming and planned Future Lodge amenities."
      },
      {
        "q": "Does a single-level floor plan automatically mean zero-step entry?",
        "a": "No — and that distinction catches many relocating retirees off guard. \"Single-level\" or \"rancher\" only means the bedrooms, kitchen, and laundry sit on one main floor; the home can still have two or three concrete steps from the garage into the mudroom, a stepped front porch, a 4-inch shower curb, and narrower 30-inch bathroom doors. Greenstone explicitly notes \"zero-step entry options\" on its Cottage Collection, meaning zero-step grading or framing must be confirmed per lot and plan before construction or contract signing rather than assumed."
      },
      {
        "q": "What does \"partial snow removal\" in a Post Falls 55+ or cottage HOA actually mean?",
        "a": "Greenstone’s Cottage Collection description lists lawn care and partial snow removal among its carefree-living features, but every HOA defines snow triggers and boundaries differently in its recorded CC&Rs and annual maintenance contract. Before your inspection or document-review window closes, confirm in writing: (1) the snow-depth trigger (for example, 2 inches vs. 4 inches before plows dispatch), (2) whether private alleys, driveway aprons, and front walkways up to the porch are cleared or only the main street, and (3) whether ice melt is included or excluded."
      },
      {
        "q": "Where can I find non-age-restricted single-level new construction in Post Falls?",
        "a": "Buyers who want single-level living without 55+ age rules (so adult children can live at home indefinitely and future resale stays open to all age groups) have six active Post Falls options checked November 23, 2026: Viking’s Wildflower Meadows single-level twin homes ($375,556–$376,220, 1,161 sq ft), Greenstone’s all-ages North Place cottages and ranchers ($404,000–$517,000), Hayden Homes’ single-story plans at Crown Reserve (community starts at $414,990 — note that Lennar’s five Crown Reserve plans are all two-story), Viking’s Cambridge 1416 at Montrose ($450,641), Architerra’s single-level ranches at The Parkllyn (mid-$400Ks+) and Foxtail ($468,900+), and Greenstone’s seven Clearwater rancher plans at Montrose ($497,000–$558,000, 1,586–2,338 sq ft)."
      },
      {
        "q": "How close are Post Falls new construction neighborhoods to hospitals and medical specialists?",
        "a": "Post Falls sits in arguably the strongest medical corridor in North Idaho. Physician-owned Northwest Specialty Hospital (1593 E Polston Ave — orthopedic joint replacement, spine, ophthalmology, ENT, 3D mammography, and North Idaho’s only open MRI) is right inside Post Falls, 5 to 10 minutes from Prairie and Hwy 41 subdivisions. Kootenai Health’s main campus in Coeur d’Alene (the region’s ACS-verified Level II Trauma Center) is roughly 15 minutes east via I-90, and Spokane’s major tertiary medical centers sit 25 to 30 minutes west on flat Interstate 90."
      }
    ]
  },
  "moving-from-washington-to-north-idaho": {
    "slug": "moving-from-washington-to-north-idaho",
    "title": "Moving from Washington to North Idaho: A Home Buyer’s Planning Guide",
    "excerpt": "A practical, local-first planning guide for out-of-state buyers weighing neighborhoods, lifestyle, taxes, and timing before making the move to North Idaho.",
    "category": "Relocation Guide",
    "date": "October 1, 2026",
    "publishedIso": "2026-10-01T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "Two Washington moves, two different shortlists",
      "Compare your after-move budget, including income tax",
      "Choose the property details you want to live with",
      "Coordinate the Washington sale and Idaho purchase"
    ],
    "paragraphs": [
      "Start with the workday, then the house. A move across the Spokane–Post Falls state line is a different decision from a move out of Seattle or another western Washington city. Set your work arrangement, total ownership budget, and home-sale plan first. Then use those answers to choose which North Idaho locations to tour.",
      "Begin with the Post Falls area guide and a small set of homes that fit your price range and property needs. For each one, test the trip to your actual workplace, including the local streets, freeway interchange, parking, and walk into work. Repeat it in the other direction at your usual finish time.",
      "Do the same for a comparable home in Coeur d'Alene if its location or amenities appeal to you. Decide how much extra travel you would willingly exchange for those features. Use Idaho 511 and WSDOT's travel map for current incidents, weather, and construction. A single quoted commute time is too blunt a tool for this decision.",
      "Establish whether you will have a local job, an approved remote arrangement, or regular travel back to Washington. Airport trips, office attendance, and access to your usual services may narrow the search differently from a daily Spokane commute. Price those trips into the budget instead of treating them as occasional extras.",
      "Write down what you use in a normal week: groceries, appointments, exercise, dining, outdoor access, and any school or care arrangements you need to verify. Visit those destinations from candidate homes. The region-wide North Idaho relocation guide can help you choose the towns to compare.",
      "A lower asking price does not establish a lower cost of living. Compare the financed payment, mortgage insurance if applicable, parcel taxes, insurance, HOA charges, utilities, maintenance, and travel. Use the same down-payment and loan assumptions for each home. Our ownership-cost guide explains the documents to request."
    ],
    "faqs": [
      {
        "q": "Should I start my search in Post Falls if I work in Spokane?",
        "a": "Post Falls is worth testing early because it is west of Coeur d’Alene along I-90. Compare actual addresses against your work destination and hours. Spokane Valley, downtown Spokane, and the airport are different trips, and a route that works off-peak may not suit your daily schedule."
      },
      {
        "q": "Will moving from Washington to Idaho automatically lower my taxes?",
        "a": "No. Idaho taxes residents on income from all sources, subject to applicable rules and credits. Washington’s enacted millionaires tax starts in 2028, and its Washington-source income provisions can affect nonresidents. Your income, residency, work location, deductions, property, and move timing matter. Ask a qualified tax professional to model your situation before treating the move as a tax-saving decision."
      },
      {
        "q": "Can I keep my Washington employer and work remotely from Idaho?",
        "a": "Confirm that arrangement with your employer before committing to a home. Ask about approved work locations, payroll, benefits, required office days, and any effect on compensation. Separately verify internet availability and installation timing at the exact Idaho address."
      },
      {
        "q": "Should I sell my Washington home before buying in North Idaho?",
        "a": "That depends on whether you need the sale proceeds to qualify or close and how much overlap you can comfortably carry. Ask your lender to compare buying after the sale with any approved contingent or overlapping purchase plan. Build in temporary housing or storage options if the two closings do not line up."
      }
    ]
  },
  "moving-from-arizona-to-north-idaho": {
    "slug": "moving-from-arizona-to-north-idaho",
    "title": "Moving from Arizona to North Idaho: What to Check Before You Buy",
    "excerpt": "A practical, local-first planning guide for out-of-state buyers weighing neighborhoods, lifestyle, taxes, and timing before making the move to North Idaho.",
    "category": "Relocation Guide",
    "date": "October 1, 2026",
    "publishedIso": "2026-10-01T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "Start with the amount of upkeep you want",
      "Walk the property with winter questions in hand",
      "Get insurance and ownership costs for the actual address",
      "Use the scouting trip to test ordinary life"
    ],
    "paragraphs": [
      "Choose a home you can enjoy in an ordinary January as well as a beautiful July. If you are moving from Phoenix, Scottsdale, or another Arizona community, give winter access, heating, and maintenance a place near the top of your buying checklist. Arizona itself has very different climates, so build the comparison around the home and routines you are actually leaving.",
      "A wooded lot, extra garage, or long driveway can be appealing on a viewing trip. Before making it a requirement, decide who will maintain it, what equipment or services you will need, and what that will cost. Compare an in-town home with a more rural property if you are unsure. The difference in day-to-day work may be more important than an extra room.",
      "Use Post Falls and Coeur d'Alene as starting points if those locations fit your regular destinations. Include Hayden , Rathdrum , or Sandpoint when their setting and actual routes suit your plans. Each home needs its own access, service, and maintenance check.",
      "The National Weather Service's winter-preparation guidance is a useful planning reference for home and vehicle readiness. Check Idaho 511 before a winter drive. A property with an easy summer approach can still require a more deliberate cold-weather plan.",
      "If you are considering acreage, use the separate well, septic, and road guide to prepare your due-diligence questions. Do not treat a listing's acreage or a map line as proof of access rights or service availability.",
      "Request an insurance quote early. Discuss the home's construction, roof, setting, intended occupancy, deductibles, exclusions, and any insurer-required work. The Idaho Department of Insurance provides consumer guidance. An Arizona premium, an Idaho statewide average, or a seller's policy will not establish the price or coverage offered to you."
    ],
    "faqs": [
      {
        "q": "What should Arizona buyers look at differently in a North Idaho home?",
        "a": "Give extra attention to winter access and the building systems: driveway slope, road and driveway plowing, heating equipment, roof and attic condition, drainage, insulation, and water lines. Ask qualified inspectors to evaluate the home and request available utility and service records. Do not assume that a summer visit shows how the property works year-round."
      },
      {
        "q": "Should I visit North Idaho in winter before buying?",
        "a": "A winter visit can help you evaluate ordinary routines, road access, daylight, parking, and how much snow removal you want to manage. If your purchase schedule does not allow one, ask more detailed questions about winter maintenance and access, and consider renting first if the location or climate is still uncertain."
      },
      {
        "q": "Is Idaho necessarily less expensive than Arizona?",
        "a": "No. Compare actual homes, financing, parcel taxes, insurance, utilities, maintenance, and travel. Arizona’s individual income tax rate has been 2.5% for tax years beginning with 2023; Idaho lists 5.3% for 2025 taxable income. Those headline rates are not a complete household tax comparison. Ask a qualified tax adviser to review your income and move-year residency."
      },
      {
        "q": "Should I start with Post Falls, Coeur d’Alene, or Sandpoint?",
        "a": "Start with where you need to go in a normal week and how much property maintenance you want. Compare actual homes and daily routes in each place rather than assuming every North Idaho location provides the same access. If regular Spokane-area trips matter, evaluate those routes before adding more distant homes to the shortlist."
      }
    ]
  },
  "buying-north-idaho-buy-now-or-wait": {
    "slug": "buying-north-idaho-buy-now-or-wait",
    "title": "Buying a Home in North Idaho in 2026: Should You Buy Now, Wait for Rates, or Look Somewhere Else?",
    "excerpt": "What $500K actually buys in Coeur d’Alene vs Post Falls, whether waiting for lower rates pays, how builder incentives compare to price cuts, and what acreage due diligence really involves.",
    "category": "Buyer Guide",
    "date": "August 19, 2026",
    "publishedIso": "2026-08-19T00:00:00-07:00",
    "modifiedIso": "2026-08-19T00:00:00-07:00",
    "headings": [
      "First: North Idaho Is Not One Housing Market",
      "Should You Wait for Mortgage Rates to Drop?",
      "How Much House Can You Actually Afford in North Idaho?",
      "Can You Still Buy a Home for Under $500,000 in North Idaho?",
      "Coeur d'Alene vs. Post Falls: Where Does Your Money Go Further?",
      "Are North Idaho Sellers Actually Negotiating?",
      "New Construction vs. Resale: Which Is the Better Deal?",
      "Are Builder Rate Buydowns Actually Worth It?"
    ],
    "paragraphs": [
      "A practical August 2026 guide to buying a home in North Idaho: mortgage rates, affordability, seller negotiation, new construction, builder incentives, acreage, and where your budget goes furthest.",
      "If you are thinking about buying a home in North Idaho right now, there is a good chance you are asking some version of the same question:",
      "If mortgage rates fall enough to make your payment noticeably better, you probably will not be the only buyer who notices. More buyers can mean more competition. More competition can mean less negotiating room. And the home that feels expensive today does not automatically become cheaper just because the interest rate does.",
      "It is not the frenzy buyers faced a few years ago, but it is not a bargain basement either. There are more choices, more price reductions, more builder incentives, and more opportunities to negotiate — but those opportunities are not evenly distributed across every town, price range, or property type.",
      "For a deeper look at the timing question alone, I also wrote North Idaho Housing Market Update . This guide goes broader: rates, affordability, new construction, resale, seller leverage, acreage, and where your money actually goes furthest.",
      "So rather than trying to predict exactly what the market will do next, let's look at the questions North Idaho buyers are actually asking in August 2026 — and what the numbers mean when you are the person writing the check."
    ],
    "faqs": [
      {
        "q": "Should I buy a North Idaho home now or wait for mortgage rates to fall?",
        "a": "If today’s payment is comfortable, you expect to stay in the home for several years, and you have found the right property, waiting strictly for a lower mortgage rate is not automatically the better financial decision. Lower rates can reduce payments, but they can also bring more buyers into the market. Freddie Mac reported the average 30-year fixed rate at 6.67% as of August 13, 2026 through its Primary Mortgage Market Survey."
      },
      {
        "q": "What is the median home price in Kootenai County?",
        "a": "For site-built homes on less than two acres, the median sale price was $565,000 year to date through July 2026, according to Coeur d’Alene Regional REALTORS®. Acreage, waterfront, and other property categories can produce significantly different numbers."
      },
      {
        "q": "Can you still buy a house for less than $500,000 in Coeur d’Alene?",
        "a": "Yes, although buyers will generally compromise on size, age, location, or property type. As of August 19, 2026, Greenstone Homes showed several new cottage plans at Coeur d’Alene Place priced below $500,000."
      },
      {
        "q": "Is Post Falls less expensive than Coeur d’Alene?",
        "a": "Generally yes. Recent resale data and comparable new-construction examples show buyers can often get more for their money in Post Falls. However, the better choice also depends on commute, neighborhood, lot size, schools, and lifestyle — not simply the median price."
      },
      {
        "q": "Are sellers negotiating in North Idaho right now?",
        "a": "Yes, particularly on properties that have accumulated market time or were initially priced too aggressively. Roughly 36% of active Kootenai County listings had experienced a price reduction in July 2026, based on Realtor.com data hosted by FRED. Negotiations can also involve closing costs, repairs, and mortgage-rate buydowns rather than just purchase price."
      },
      {
        "q": "What should I check before buying North Idaho acreage?",
        "a": "Start with septic feasibility, well and water availability, zoning, road access, utilities, and any road-maintenance agreements. Panhandle Health District and the Idaho Department of Water Resources should be part of due diligence before assuming a parcel can support what you want to build."
      }
    ]
  },
  "buying-north-idaho-home-from-out-of-state": {
    "slug": "buying-north-idaho-home-from-out-of-state",
    "title": "Buying a Home in North Idaho from Out of State: A Step-by-Step Guide",
    "excerpt": "You can buy here before you ever move — tours, offer, even closing, from another state. The honest step-by-step: financing, remote video tours, wells and septic, private roads and snow, the RE-21 offer, and a mail-away or online-notary closing.",
    "category": "North Idaho Buyer Guides",
    "date": "July 18, 2026",
    "publishedIso": "2026-07-18T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "Can You Buy a Home in North Idaho Before You Move Here?",
      "Start with the questions specific to your move",
      "Step 1 — Narrow Down the Right North Idaho Town",
      "Step 2 — Get Your Financing (or Home-Sale Plan) Ready",
      "Step 3 — Choose a Local Realtor (and Understand Idaho Agency)",
      "Step 4 — Use Video Tours, But Know Their Limits",
      "Step 5 — Watch for the North Idaho Property Details Buyers Miss",
      "Step 6 — Making an Offer From Another State"
    ],
    "paragraphs": [
      "You can buy a North Idaho home before you ever move here — the tours, the offer, even the closing can happen from your living room. The catch is everything the listing photos won't show you. Here's the honest, step-by-step version.",
      "Yes, you can absolutely buy a home in North Idaho before you ever move here — thousands of families and retirees do it every year, and much of the process (touring, offers, signing, even closing) can happen from your living room in California, Texas, or wherever you're leaving. Expect the process to run roughly 30 to 60 days once you're under contract, though that depends on your financing and the property. The catch: listing photos and generic online data won't tell you what actually matters here — the road, the snow zone, the well, the septic, the commute, the heating, how the lot drains. That's the part you need local eyes on.",
      "Having watched Kootenai County grow through several market cycles, I can tell you the buyers who relocate happily are the ones who treat this like the specific place it is — not \"just another housing market.\" If you're still building the big picture, the complete North Idaho relocation guide for out-of-state buyers is the hub; this article is the how-to for actually buying from a distance. Let's walk through it, step by step, the way I'd explain it over coffee.",
      "Yes. You do not have to be an Idaho resident to buy here, and you don't have to be standing in the house to make it yours. Idaho law recognizes electronic signatures and records, so most of your paperwork can be signed digitally ( Idaho Code §28-50-107 ). What you do need is a trusted person on the ground here — because the difference between a great North Idaho property and a money pit is often invisible in the photos.",
      "Remotely, you can get pre-approved, tour homes by live video, review disclosures, make offers, and sign electronically. On the ground — ideally through your agent and the local pros we bring in — you want someone physically walking the property, checking the road and access, eyeballing the roof and drainage, and pulling well and septic records. Think of it as \"remote where it's safe, local where it counts.\"",
      "Once you're pre-approved and we've zeroed in on a home, a typical purchase runs about 30 to 60 days from accepted offer to keys, depending on your loan and the property's due diligence (well, septic, survey items take a little longer). If you're paying cash, it can move faster. We'll build the timeline around your move, not the other way around."
    ],
    "faqs": []
  },
  "when-to-move-coeur-dalene-month-by-month-buyer-guide": {
    "slug": "when-to-move-coeur-dalene-month-by-month-buyer-guide",
    "title": "When to Move to Coeur d'Alene: A Month-by-Month Honest Guide for Buyers",
    "excerpt": "The month you arrive shapes your first year here. An honest local read on what each season feels like, what it does to the market, and how to time your move so North Idaho reveals itself in the right order.",
    "category": "North Idaho Buyer Guides",
    "date": "June 10, 2026",
    "publishedIso": "2026-06-10T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "January and February: The Quiet Test",
      "March and April: The Ugly Beautiful Stretch",
      "May and June: The Reveal",
      "July and August: Peak Everything",
      "September and October: The Local Favorite",
      "November and December: The Settling In",
      "So When Should You Actually Move?",
      "What I'd Tell Someone Sitting Where I Was"
    ],
    "paragraphs": [
      "The month you arrive shapes your entire first year here. An honest local read on what each season feels like, what it does to the market, and how to time your move so the place reveals itself in the right order.",
      "You've already done the homework. You've compared cost of living, looked at the city tradeoffs, maybe read a few articles about what winter looks like up here. Now you're stuck on the question that matters once the decision is made: when should we pull the trigger?",
      "Most relocation pages will hand you a chart of average temperatures and call it done. That's not useful. The month you arrive in North Idaho shapes your entire first year here — your mood, your routines, your impression of the place, your real estate leverage, and how fast your family bonds with it.",
      "I moved here myself. I've helped a lot of people do the same. What follows is the honest month-by-month version — what each season feels like, what it does to the market, and how to think about timing your move so the place reveals itself in the right order.",
      "If you're still building the bigger picture of the move, the complete North Idaho relocation guide for out-of-state buyers is the starting point — this article focuses on the timing question once the decision is made.",
      "January in Coeur d'Alene averages a winter low around 25&deg;F, and the city sees roughly 42 inches of snow in an average year, per BestPlaces climate data . That is well below Boulder, well below Bozeman, and only slightly less than Spokane. The lake itself doesn't freeze — it's too big and too deep — but the surrounding mountains load up, and the ski resorts run full operations."
    ],
    "faqs": []
  },
  "moving-to-north-idaho-cheapest-places-migration-best-small-towns": {
    "slug": "moving-to-north-idaho-cheapest-places-migration-best-small-towns",
    "title": "The Honest Answer About Moving to North Idaho: What's Cheap, What's Not, and Why People Keep Coming",
    "excerpt": "The real version — backed by Census data, U-Haul migration numbers, and Zillow values — of the four questions buyers ask every week: where's cheapest, why people are coming, and the best small towns ranked by what you're optimizing for.",
    "category": "Relocation Guide",
    "date": "May 27, 2026",
    "publishedIso": "2026-05-27T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "First: North Idaho is not the cheapest part of Idaho",
      "What's actually \"cheap\" in North Idaho",
      "Why are people moving to North Idaho? (The data, not the vibes)",
      "What's the best small town to live in Idaho? (My honest opinion)",
      "The cost of living reality (beyond home prices)",
      "So should you move to North Idaho?",
      "Thinking about North Idaho? Let's have an honest conversation."
    ],
    "paragraphs": [
      "The real version — backed by Census data, U-Haul migration numbers, and Zillow values — of the four questions I get every week about relocating here.",
      "The honest answers are not what most relocation websites tell you. So let me give you the real version — backed by Census data, U-Haul migration numbers, Zillow values, and my own daily on-the-ground reality as someone who works this market. Some of this is going to surprise you. Some of it might disappoint you. All of it is true.",
      "If you're still in the research phase, the full relocation guide covers costs, taxes, neighborhoods, schools, and the buying process in one place: Relocating to North Idaho: The Complete Local Guide for Out-of-State Buyers .",
      "Almost every \"cheapest places in Idaho\" article quietly pretends North Idaho doesn't exist — and there's a reason. When Houzeo published its 2026 ranking of the 10 cheapest places to live in Idaho , the entire list was southern and eastern Idaho:",
      "Notice anything? Not a single Kootenai or Bonner County city — the heart of the North Idaho panhandle — is on that list. Lewiston (#9) sits in north-central Idaho on the Snake River; that's the closest thing to \"cheap North Idaho\" you'll find on most lists. Here's what the panhandle actually costs in May 2026 (Zillow ZHVI):",
      "These are premium prices — roughly double the cheapest southern Idaho cities, and they're not coming down. So if \"cheapest\" is your only criterion and you have a $300K–$350K budget, you should be looking at Pocatello, Burley, or Blackfoot. I'd be doing you a disservice to pretend otherwise. But that's almost never what people actually want. They want to know what's affordable for what they're trying to get — and on that question, North Idaho still wins for most of the people I talk to."
    ],
    "faqs": []
  },
  "north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint": {
    "slug": "north-idaho-city-comparison-coeur-dalene-post-falls-hayden-rathdrum-sandpoint",
    "title": "Coeur d'Alene vs Post Falls vs Hayden vs Rathdrum vs Sandpoint: The Honest Comparison",
    "excerpt": "Five North Idaho cities, one honest comparison — home prices, schools, commutes, snow, taxes, and the things people only tell you after closing. Includes a side-by-side data table and an honest pick.",
    "category": "North Idaho Buyer Guides",
    "date": "May 23, 2026",
    "publishedIso": "2026-05-23T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "The comparison at a glance",
      "Coeur d'Alene — the postcard city",
      "Post Falls — the quiet bargain",
      "Hayden — the lake-adjacent prestige play",
      "Rathdrum — the growth play",
      "Sandpoint — the mountain town",
      "How to decide",
      "What I'd buy if I were starting over today"
    ],
    "paragraphs": [
      "Five North Idaho cities, one honest comparison — home prices, schools, commutes, snow, taxes, and the things people only tell you after closing.",
      "Walkability, restaurants, and lake views — Coeur d'Alene. $604,956 typical home value, 25 days to pending, and you'll pay for the privilege.",
      "Best price-to-square-footage in the region — Post Falls. $530,937 typical home value, 10 days to pending, and the schools are quietly better than people give them credit for.",
      "The prestige address with country-club energy — Hayden. $645,199 typical home value, lake access if you can afford the right side of the highway, and tax bills that match.",
      "Growth, value, and room to breathe — Rathdrum. $578,248 typical home value, 6.2% population growth (the fastest of the five), and the smart money has been flowing here for two years.",
      "Scenery so dramatic it stops feeling real — Sandpoint. $634,657 typical home value, the slowest market of the bunch at 39 days to pending, and you'll need to make peace with a 90-minute drive to most things."
    ],
    "faqs": []
  },
  "buying-home-without-agent-nar-settlement-north-idaho": {
    "slug": "buying-home-without-agent-nar-settlement-north-idaho",
    "title": "Buying a Home Without a Buyer's Agent in 2026: What North Idaho Buyers Need to Know After the NAR Settlement",
    "excerpt": "88% of buyers still use an agent — but unrepresented buyer share is rising post-settlement. What the August 2024 rule changes actually mean, why the open house exemption is fueling most of the behavior, and what solo buyers risk losing in real dollars on a North Idaho transaction.",
    "category": "North Idaho Buyer Guides",
    "date": "May 22, 2026",
    "publishedIso": "2026-05-22T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "What changed on August 17, 2024",
      "The data — what's actually happening to buyer representation",
      "Why buyers are going unrepresented — the seven real reasons",
      "What unrepresented buyers actually lose",
      "What buyers actually say when they hesitate — and why most concerns are solvable",
      "The path forward — three realistic options",
      "Common questions about buyer representation after the NAR settlement"
    ],
    "paragraphs": [
      "Yes, you can legally buy a home in North Idaho without your own agent — 88% of buyers still use one , but the NAR's 2025 Profile of Home Buyers and Sellers and a Rice University study by Jefferson Duarte and David Zhang both confirm that more buyers are going unrepresented in the wake of the August 17, 2024 NAR settlement .",
      "The settlement changed two things: (1) listing agents can no longer publish buyer-agent commission offers on the MLS, and (2) buyers working with an agent must sign a written Buyer Representation Agreement before touring a home. Open houses are explicitly exempt — NAR's own consumer guide confirms \"if you are simply visiting an open house on your own, you do not need to sign a written buyer agreement.\" That single exemption is fueling most of the unrepresented-buyer behavior in the field right now.",
      "If you're still early in the relocation decision, the North Idaho relocation guide covers the full buying process context for out-of-state buyers — before the agent decision matters.",
      "The most authoritative data on buyer behavior is the NAR 2025 Profile of Home Buyers and Sellers , based on a survey covering July 2024 through June 2025 — the first full year of post-settlement behavior:",
      "The Duarte and Zhang research notes that \"one possibility regarding solo buyers is that they end up over-paying for properties.\" In practice, the losses cluster in five categories:",
      "A widely-read 2026 thread on r/TorontoRealEstate — where Ontario buyers have lived under mandatory written buyer agreements for years under TRESA, essentially the world U.S. buyers just entered post-settlement — found that 54% of buyers ghosted their agent once the BRA was introduced. The top-voted concerns were not about commission. They were about exclusivity, lock-in, and trust. Here is what buyers said, and what the realistic answer looks like for an Idaho purchase:"
    ],
    "faqs": [
      {
        "q": "Can I legally buy a home in Idaho without a buyer's agent?",
        "a": "Yes. There is no legal requirement that a home buyer be represented by an agent in Idaho or any other state. You can tour open houses without signing any agreement, work directly with a listing agent, write your own offers, and close unrepresented. The 2025 NAR Profile shows 12% of buyers nationally go without an agent. The legal question and the financial question are separate — being allowed to go solo does not mean it is the lowest-cost path on any given transaction."
      },
      {
        "q": "What is a Buyer Representation Agreement and do I have to sign one?",
        "a": "A BRA is a written contract between a buyer and an agent that specifies services, the agent's fee, who pays, and the term length. Since August 17, 2024, NAR rules require that any buyer working with an agent sign a written BRA before touring a home. You do not need to sign a BRA to attend an open house on your own. All BRA terms are fully negotiable per NAR's official consumer guide."
      },
      {
        "q": "Does going to an open house require signing a buyer agreement?",
        "a": "No. NAR's official guide states: 'If you are simply visiting an open house on your own or asking a real estate professional about their services, you do not need to sign a written buyer agreement.' This applies to traditional open houses and builder model home walkthroughs. The listing agent in those settings is working for the seller."
      },
      {
        "q": "Do unrepresented buyers actually save money?",
        "a": "Sometimes — but the research is mixed. The Duarte and Zhang study notes that solo buyers may end up over-paying for properties, with commission savings offset by negotiation losses. A buyer who secures a 2–3% seller credit may save $12,000–$18,000 on a $600,000 home — but only if the seller agrees, the lender allows the concession, and the buyer negotiates as effectively as a represented buyer. In competitive situations, the comparison frequently goes the other way."
      },
      {
        "q": "Will the seller pay my agent's commission after the NAR settlement?",
        "a": "Often, yes — but it must be negotiated rather than assumed. The settlement banned MLS commission-offer publication, not seller-paid buyer-agent fees. A buyer's agent in 2026 typically asks the seller to cover the fee as part of the purchase offer. Most North Idaho sellers in a balanced or slow market still agree, because doing so widens the buyer pool. The amount is no longer standardized — it is negotiable on every transaction."
      },
      {
        "q": "Is going unrepresented riskier with new construction or model homes?",
        "a": "Yes, significantly. The on-site rep at a model home is the listing agent, obligated to the builder. They cannot advise an unrepresented buyer on pricing, upgrades, contingencies, or contract structure. New construction also involves multi-month build timelines, change orders, and walkthrough inspections that an experienced buyer's agent manages routinely. Unrepresented new-construction buyers frequently overpay on upgrades and miss inspection items."
      }
    ]
  },
  "north-idaho-to-spokane-commute-times": {
    "slug": "north-idaho-to-spokane-commute-times",
    "title": "North Idaho to Spokane: Plan Your Commute by Address",
    "excerpt": "Compare the routes from Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Sandpoint to your actual destination. Use current traffic and project information, then test your workday in both directions.",
    "category": "North Idaho Buyer Guides",
    "date": "October 1, 2026",
    "publishedIso": "2026-05-21T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "Treat an estimate as a starting point",
      "Town-by-town routes to compare",
      "The I-90 project between SH-41 and US-95",
      "Winter changes the property question too",
      "Transit, carpool, and remote-work alternatives",
      "What buyers need to verify before closing",
      "Common questions about North Idaho commutes"
    ],
    "paragraphs": [
      "If your job is on the Spokane side of the border, the useful number is your own door-to-door travel time. A home in central Post Falls to an office near Sprague and Browne in downtown Spokane is a different trip from a Hayden address to Liberty Lake, or a Sandpoint address to the airport. Start with the two exact addresses and your actual work schedule.",
      "Routing apps can help compare a departure time or route, but a city-wide number does not predict an individual commute. This guide does not present fixed peak-hour travel times as ITD measurements. Test the route on workdays in both directions, including local streets, the final approach to work, and parking.",
      "Considering Bayview, St. Maries, the Silver Valley, or Bonners Ferry? Build a separate route test for that property. Rural-road access, seasonal conditions, and the destination can matter as much as the nearest town name. A route that works for occasional trips may not fit a fixed daily arrival time.",
      "ITD announced construction in August 2025 on the widening of I-90 between SH-41 in Post Falls and US-95 in Coeur d'Alene. The stated completion target is 2029. The project includes additional lanes, bridge work, and ramp improvements. Construction schedules and traffic management can change, so use current notices when planning a trip.",
      "This corridor lies east of SH-41. Do not assume every Post Falls or Rathdrum trip to Spokane passes through it. Trace the actual route and check both Idaho 511 and WSDOT real-time travel for the rest of the journey.",
      "Avoid a fixed winter delay allowance. Snow, ice, visibility, incidents, and closures vary by route and day. Evaluate the driveway grade, who clears snow, how the local road is maintained, and whether your schedule has room for a safe delay. Check official conditions before travel; a favorable summer test is only one part of the decision."
    ],
    "faqs": []
  },
  "snowiest-cities-north-idaho-ranking": {
    "slug": "snowiest-cities-north-idaho-ranking",
    "title": "Snowiest Cities in North Idaho: A Data-Backed Ranking",
    "excerpt": "Post Falls averages 40 inches a year. Priest Lake averages 120. A town-by-town ranking of 10 North Idaho communities — with real estate implications for buyers in every snow zone.",
    "category": "North Idaho Buyer Guides",
    "date": "May 27, 2026",
    "publishedIso": "2026-05-27T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "The Full Ranking: Lightest to Heaviest",
      "Zone 1: The Rathdrum Prairie Floor (Ranks 1–3)",
      "Zone 2: The Middle Belt (Ranks 4–6)",
      "Zone 3: The Heavy Snow Zone (Ranks 7–10)",
      "Mountain Resorts: Where the Snow Really Stacks",
      "What the Ranking Means If You're Buying a Home",
      "How to Verify Snowfall for a Specific Address",
      "Why This Matters More Than Most Agents Will Tell You"
    ],
    "paragraphs": [
      "North Idaho gets lumped together as one winter. It isn't. Post Falls averages 40 inches a year. Priest Lake averages 120. This is the town-by-town ranking — with real estate implications at every level. (For more on the lowest-snow town in the ranking, see the Post Falls living guide .)",
      "Ask two people how much it snows in North Idaho and you'll get two different answers — because they're probably living in two different climates without knowing it. A buyer who landed in Post Falls will tell you winter is mild, manageable, nothing like what they expected. A buyer who bought a few acres north of Sandpoint might tell you they didn't realize what they were signing up for.",
      "Both are right. North Idaho spans roughly 100 miles from the Rathdrum Prairie to the Canadian border, and snowfall across that distance triples. This ranking pulls from NOAA NCEI 1991–2020 climate normals , NWS Spokane Forecast Office data, and NRCS SNOTEL network readings — not estimates or marketing. The point isn't to scare anyone away from the snowier parts. It's to make sure buyers know what they're choosing, and what equipment budget goes with that choice.",
      "Snow is one factor in the location decision. For everything else — home prices, taxes, schools, and commutes — the full North Idaho relocation guide covers it all.",
      "All figures are annual average snowfall at town or community elevation. Mountain resort numbers are separate — those are covered in a later section.",
      "The Rathdrum Prairie — Post Falls, Rathdrum, Hayden, and the flatter portions of Coeur d'Alene — sits at roughly 2,100–2,200 feet in a wide valley that catches Pacific storm systems only after they've lost most of their moisture against the Cascades and the higher Idaho Panhandle elevations. The result is 40 to 45 inches per year at the valley floor, arriving in moderate doses that typically melt between events."
    ],
    "faqs": [
      {
        "q": "Which North Idaho city gets the most snow?",
        "a": "Among incorporated towns, Priest River averages 72–81 inches per year and Wallace averages 73–82 inches — both among the snowiest in the region. The Priest Lake area, an unincorporated community in Bonner County, is the clear overall leader at roughly 120 inches annually. On the mountain side, Schweitzer Mountain near Sandpoint and Lookout Pass near Wallace each average around 300+ inches at summit elevation."
      },
      {
        "q": "Is Priest Lake an incorporated city?",
        "a": "No. Priest Lake is an unincorporated community and a lake in Bonner County, not an incorporated city. When people reference snowfall at Priest Lake, they mean NOAA station data or NRCS SNOTEL readings from the surrounding area — which average around 120 inches annually, roughly triple the Rathdrum Prairie."
      },
      {
        "q": "Why does Wallace sometimes show more snow than Sandpoint even though Sandpoint is farther north?",
        "a": "Wallace sits at roughly 2,750 feet in a deep Silver Valley canyon — significantly higher than Sandpoint's 2,100 feet at lake level. Elevation is a bigger driver of snowfall than latitude in this part of Idaho. Wallace's canyon location also catches orographic lift from systems tracking up the St. Joe River drainage, producing heavier totals than lower-elevation neighbors just a few miles away."
      },
      {
        "q": "What is the snowiest mountain resort in North Idaho?",
        "a": "Schweitzer Mountain Resort near Sandpoint and Lookout Pass Ski Area on the Idaho–Montana border near Wallace are both among the snowiest in the Pacific Northwest, each averaging 300+ inches annually. Silver Mountain near Kellogg runs lighter — roughly 150–200 inches at resort elevation."
      },
      {
        "q": "Does North Idaho snowfall affect home insurance rates?",
        "a": "Not as an explicit line-item the way flood zones do. But snow load matters indirectly: homes in Bonner and Shoshone counties are generally expected to meet IRC R301 snow load design requirements (typically 40–70 psf). Homes without adequate roof pitch or structural framing can create underwriting issues. It's a structural factor worth reviewing before making an offer in any high-snow zone."
      },
      {
        "q": "Where can I look up historical snowfall for a specific North Idaho address?",
        "a": "Three reliable sources: (1) NOAA NCEI Climate Data Online — pull 1991–2020 climate normals from the nearest station; (2) NWS Spokane at weather.gov/otx covers the entire Panhandle; (3) NRCS SNOTEL network provides snowpack data for mountain and rural areas. Cross-reference all three and note which station is geographically closest to the property."
      }
    ]
  },
  "north-idaho-healthcare-kootenai-spokane": {
    "slug": "north-idaho-healthcare-kootenai-spokane",
    "title": "Navigating Healthcare in Kootenai County: Regional Care vs. Spokane Commutes",
    "excerpt": "Kootenai Health holds the only ACS-verified Level II Trauma designation in the region. For most retirees, the Spokane drive is reserved for a short list of subspecialties — not day-to-day healthcare reality.",
    "category": "Senior Real Estate",
    "date": "May 23, 2026",
    "publishedIso": "2026-05-23T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "Kootenai Health: The Anchor of Regional Care",
      "Northwest Specialty Hospital and the Post Falls Network",
      "When Spokane Actually Matters",
      "The Drive: What Spokane Actually Costs You in Time",
      "Primary Care, Urgent Care, and Specialty Group Density",
      "Medicare, Insurance, and the Idaho-Washington Border Question",
      "What This Means for Your Home Search",
      "Working With a Realtor Who Asks About Healthcare First"
    ],
    "paragraphs": [
      "For the overwhelming majority of medical needs, you do not need to drive to Spokane. Here is what North Idaho's healthcare ecosystem actually looks like.",
      "Healthcare access is a key factor for many relocating families and buyers after 55. The complete North Idaho relocation guide covers all the major relocation considerations in one place.",
      "Kootenai Health is a 330-bed regional medical center located at 2003 Kootenai Health Way in Coeur d'Alene. It serves as the primary hospital for Kootenai, Bonner, Boundary, Benewah, and Shoshone counties in Idaho — and pulls patients from eastern Washington and western Montana as well. It's owned by the city of Coeur d'Alene and operates as a not-for-profit.",
      "What that means in practical terms: heart attacks, strokes, major motor vehicle accidents, severe falls, complex orthopedic injuries — these stay in Coeur d'Alene. Kootenai has on-site cardiothoracic surgery, neurosurgery, vascular surgery, interventional cardiology, an ICU, a Level III NICU, and a robust emergency department that runs around the clock.",
      "For a retiree moving to North Idaho, the practical question is rarely \"can Kootenai handle a heart attack\" (it can) or \"can they do my knee replacement\" (they do them by the hundreds each year). The practical question is what kind of specialist you can establish a relationship with locally before you need them.",
      "Northwest Specialty Hospital at 1593 East Polston Avenue in Post Falls is the second pillar of regional care, and it's the one most often missed in casual relocation research. It's a physician-owned specialty hospital focused on elective surgical care, with a regional reputation that has earned it \"Best Hospital in North Idaho\" recognition in local rankings."
    ],
    "faqs": [
      {
        "q": "Do I need to drive to Spokane for major medical care if I live in Kootenai County?",
        "a": "For the vast majority of medical needs, no. Kootenai Health in Coeur d'Alene is an American College of Surgeons-verified Level II Trauma Center and the only ACS-verified Level II trauma facility in the region. It handles heart attacks, strokes, major trauma, cancer treatment, joint replacement, and complex surgery on-site. Spokane is the right destination for pediatric trauma (Providence Sacred Heart has the only Level II Pediatric Trauma Center in Eastern Washington), organ transplant, advanced burn care, and a handful of academic subspecialties. For most retirees, those are rare scenarios rather than day-to-day healthcare reality."
      },
      {
        "q": "How long does it take to drive from Coeur d'Alene to a Spokane hospital?",
        "a": "Roughly 35–45 minutes from Coeur d'Alene to downtown Spokane in typical conditions via I-90. Post Falls is 25–30 minutes, Hayden Lake or Dalton Gardens is 40–50 minutes, and Sandpoint is roughly 90 minutes. Winter storms can extend these drive times by 30–50%. For non-ambulatory emergency transport, Life Flight Network operates a helicopter critical care base in Coeur d'Alene with dispatch through (800) 232-0911."
      },
      {
        "q": "What is Kootenai Health's trauma designation?",
        "a": "Kootenai Health holds two Level II Trauma Center designations: one from the American College of Surgeons Committee on Trauma (ACS) — the national gold standard — and one from the Idaho Time Sensitive Emergency System administered through the Idaho Department of Health and Welfare. Kootenai is the only ACS-verified Level II trauma center in the region, with on-site cardiothoracic surgery, neurosurgery, interventional cardiology, ICU, and Level III NICU care."
      },
      {
        "q": "What's the difference between Kootenai Health and Northwest Specialty Hospital?",
        "a": "Kootenai Health is the regional 330-bed trauma center handling emergency, acute, and complex care across all major service lines. Northwest Specialty Hospital in Post Falls is a physician-owned specialty hospital focused on elective surgical care — particularly orthopedics, spine, general surgery, bariatrics, and pain management — along with comprehensive outpatient imaging including the only open MRI in North Idaho. They complement each other rather than compete; many local patients use both depending on the type of care needed."
      },
      {
        "q": "Is there air ambulance service in North Idaho?",
        "a": "Yes. Life Flight Network operates a helicopter critical care transport base in Coeur d'Alene, providing rapid air transport for patients requiring time-sensitive transfer to higher-level care — including pediatric trauma transfers to Providence Sacred Heart in Spokane. Life Flight also offers an annual household membership (~$80/year) that covers out-of-pocket transport costs for members, which is particularly worth considering for residents in rural areas of Kootenai or Bonner County."
      },
      {
        "q": "Can I keep my current Spokane specialist if I move to North Idaho?",
        "a": "Generally yes, depending on your insurance plan. Original Medicare covers care at hospitals and providers on both sides of the Idaho-Washington border. Medicare Advantage plans and commercial insurance plans vary — some treat Spokane and Coeur d'Alene as a single regional network, others differentiate. Verify your specific plan's in-network providers on both sides of the state line before you move, especially if you have established specialist relationships you want to maintain."
      }
    ]
  },
  "north-idaho-school-districts-open-enrollment-charters": {
    "slug": "north-idaho-school-districts-open-enrollment-charters",
    "title": "A Parent's Guide to North Idaho Education: Open-Enrollment, Charter Paths, and District Boundaries",
    "excerpt": "How Coeur d'Alene 271, Post Falls 273, and Lakeland 272 compare, how Idaho's 2023 open enrollment law actually works, and what charter and private school options exist in Kootenai County.",
    "category": "Relocation Guide",
    "date": "May 21, 2026",
    "publishedIso": "2026-05-21T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "The Three Public Districts at a Glance",
      "Idaho's Open Enrollment Law: What Actually Changed in 2023",
      "Charter Schools in Kootenai County",
      "Private Schools and Religious Education",
      "Homeschooling and Hybrid Models",
      "What This Means for Your Home Search",
      "Working With a Realtor Who Understands the District Map",
      "Common Questions"
    ],
    "paragraphs": [
      "Which school district your address falls into matters far less than it used to — but knowing the lay of the land before you make an offer still saves real headaches later.",
      "The three public school districts most North Idaho relocation families end up comparing — Coeur d'Alene School District 271 (~9,650 students), Post Falls School District 273 (~5,700 students), and Lakeland Joint School District 272 in Rathdrum (~5,780 students) — each serve a different slice of Kootenai County and operate on meaningfully different schedules, programs, and attendance philosophies. Since Idaho's revised open enrollment law took effect on July 1, 2023 , families also have the legal right to apply to any public school in the state with available space — across district lines, with priority given to applications submitted by February 1 for the following school year. The short version: which district your address falls into matters far less than it used to, but knowing the lay of the land before you make an offer still saves real headaches later.",
      "Schools are one part of the relocation decision. The complete North Idaho relocation guide for out-of-state buyers covers everything else — cost of living, neighborhoods, taxes, and the buying process.",
      "Each district sets its own school calendar, transportation routes, attendance zones, and program emphases. None of them are \"best\" in an absolute sense — they serve different communities with different priorities, and the right fit depends on where you're buying, what your kids need, and what kind of school culture you want.",
      "District 271 is the largest of the three and covers the city of Coeur d'Alene, Dalton Gardens, and portions of southern Hayden. It operates roughly a dozen elementary schools, multiple middle schools, and two comprehensive high schools — Coeur d'Alene High School and Lake City High School — plus an alternative high school program. The district is notable for two magnet schools that use application-and-lottery enrollment rather than strict attendance zones: Sorensen Magnet School of the Arts and Humanities and Ramsey Magnet School of Science . The lottery priority order for both magnets is: children of staff, siblings of current students, students inside the magnet attendance zone, and finally students outside the zone or outside the district.",
      "District 271 is the district most relocation families default to assuming they want — partly because Coeur d'Alene is the most recognizable city name, partly because the magnet programs are well-regarded. But \"the CdA district\" covers a wide geographic area, and the experience at one elementary school can be substantially different from another five miles away."
    ],
    "faqs": [
      {
        "q": "What's the difference between Coeur d'Alene School District 271, Post Falls 273, and Lakeland 272?",
        "a": "District 271 (Coeur d'Alene) is the largest at roughly 9,650 students and covers Coeur d'Alene, Dalton Gardens, and parts of Hayden. District 273 (Post Falls) serves about 5,700 students in one of Idaho's fastest-growing cities. District 272 (Lakeland Joint) serves about 5,780 students across Rathdrum, Spirit Lake, Athol, and rural areas — the most geographically dispersed of the three. Each district sets its own calendar, attendance zones, programs, and bus routes. None is universally best; the right district depends on where you buy and what your family needs."
      },
      {
        "q": "Can my child attend a school in a different district than where we live in Idaho?",
        "a": "Yes. Idaho's revised open enrollment law, effective July 1, 2023, gives every family the right to apply to any public school in the state with available space — including across district lines. You must apply (priority deadline is February 1 for the following school year), the receiving school must have capacity, and you provide transportation. After the first year you only need to notify; after two years your student is essentially grandfathered. Charter schools continue to operate under their own lottery systems separate from open enrollment."
      },
      {
        "q": "How do the charter schools in Kootenai County work?",
        "a": "All three of the most established public charters — Coeur d'Alene Charter Academy (grades 6–12), North Idaho STEM Charter Academy (K–12 in Rathdrum), and Kootenai Classical Academy — are tuition-free public schools that use lottery-based admission. CdA Charter Academy's application deadline is the second Friday in March. Lottery priority generally goes to returning students, then siblings, then in-area applicants, then everyone else. Because charters are public, no district residency requirement applies — a Post Falls family can apply to a Rathdrum charter and a Coeur d'Alene family can apply to a Post Falls charter."
      },
      {
        "q": "Are there magnet schools in Coeur d'Alene School District 271?",
        "a": "Yes. District 271 operates two application-based magnet elementary schools: Sorensen Magnet School of the Arts and Humanities, and Ramsey Magnet School of Science. Both use a lottery enrollment system with priority going to children of staff, siblings of current students, students inside the magnet attendance zone, and finally students outside the zone or outside the district. Unlike charter schools, magnets are part of the regular school district and follow district policies — but the lottery means your home address doesn't automatically determine admission."
      },
      {
        "q": "How many private schools are in Kootenai County?",
        "a": "More than 21, according to Private School Review and the Idaho State Department of Education's annual private schools directory. Options include classical Christian programs like Classical Christian Academy in Rathdrum and Coeur d'Alene Classical Christian School, several Catholic and other denominational schools, and a growing number of smaller private schools and microschools."
      },
      {
        "q": "Is homeschooling legal and easy in Idaho?",
        "a": "Yes, and yes. Idaho is one of the most homeschool-friendly states in the country — there is no state registration requirement, no curriculum approval, no required reporting, and no mandatory testing. Families can homeschool without notifying the state at all. That regulatory simplicity, combined with North Idaho's strong homeschool community and the availability of local hybrid programs, makes the region a popular destination for families pursuing homeschool or hybrid education."
      }
    ]
  },
  "north-idaho-microclimates-rathdrum-prairie-sandpoint-snow": {
    "slug": "north-idaho-microclimates-rathdrum-prairie-sandpoint-snow",
    "title": "North Idaho Micro-Climates: Rathdrum Prairie vs. Sandpoint Snowfall Realities",
    "excerpt": "40 inches or 90 inches — it depends entirely on which side of the lake you land on. An honest breakdown of what winter actually looks like in Post Falls, Rathdrum, Hayden, and Sandpoint, and what equipment each one actually requires.",
    "category": "North Idaho Buyer Guides",
    "date": "May 17, 2026",
    "publishedIso": "2026-05-17T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "The Two North Idahos: Why Rathdrum and Sandpoint Aren't the Same Winter",
      "Rathdrum Prairie: The Quiet Winter Most Buyers Don't Expect",
      "Sandpoint and the Bonner County Snow Belt: A Real Winter",
      "The Highway and Road Maintenance Reality",
      "Local Municipal Snow Removal: What Your Tax Dollars Actually Do",
      "What This Means for Your Home Search Across North Idaho",
      "Why Working With a Local Agent Matters Here",
      "Common Questions"
    ],
    "paragraphs": [
      "If you're moving to North Idaho and trying to figure out how much winter you're signing up for, the honest answer is: it depends entirely on which side of the lake you land on.",
      "The Rathdrum Prairie — Post Falls, Rathdrum, Hayden, and the flatter parts of Coeur d'Alene — averages roughly 40–45 inches of snow per year , with most of it melting between storms. Drive 45 minutes north into Bonner County and Sandpoint, and you're suddenly in a different climate zone: 80 to 90 inches a year at lake level, snow that often stays on the ground from mid-December through early March, and a Schweitzer Mountain summit that pulls in roughly 300 inches annually .",
      "Same state, same general region, completely different winters. As a Realtor who works both sides of this divide every week, the question isn't whether you'll see snow — it's whether the property you're considering needs a plow, a snowblower, or just a good shovel and a set of decent tires.",
      "If micro-climate is driving your location decision, the full North Idaho relocation guide maps it to neighborhoods, commutes, and home prices.",
      "The Rathdrum Prairie sits in a wide, gravelly valley at roughly 2,200 feet, sheltered on the south by the Coeur d'Alene River drainage and on the north by a low band of foothills. That geography matters. Storm systems that roll east off the Pacific dump most of their moisture against the Cascades and the Idaho Panhandle's higher elevations before they reach the prairie floor. By the time they hit Post Falls, Rathdrum, and Hayden, they've usually shed enough water content that we get manageable, plowable snowfalls — typically 2 to 5 inches at a time, occasionally 8 to 10 in a heavier event.",
      "Sandpoint is a different story. The town sits at the north end of Lake Pend Oreille, the deepest lake in Idaho at over 1,150 feet. That body of water acts like a heat reservoir in early winter and a moisture engine all season. Cold Canadian air masses sliding south across the lake pick up moisture and dump it on the north shore — a true lake-effect pattern that the National Weather Service Spokane Forecast Office tracks closely every season. Add the immediate rise of the Selkirk and Cabinet ranges directly behind town, and you have a textbook orographic snow zone. Bonner County's snow belt reputation isn't marketing — it's terrain physics."
    ],
    "faqs": [
      {
        "q": "How many days does snow stay on the ground in Post Falls or Rathdrum?",
        "a": "In a typical winter, the Rathdrum Prairie sees continuous snow cover for roughly 30 to 60 days total — but it's almost always broken into multiple stretches rather than one unbroken blanket. Snow usually arrives in mid-to-late December, comes and goes through January and February with thaws in between, and is mostly gone by mid-March. You can expect bare lawns several times each winter even during the core snow months. This is dramatically different from Sandpoint's pattern of 70-plus consecutive days of ground cover."
      },
      {
        "q": "Do I need a snowplow or tractor if I buy a home in Coeur d'Alene or Hayden?",
        "a": "For a standard residential lot inside city limits, no. A good snow shovel and a single-stage snowblower in the $400 to $800 range handle nearly every storm. The City of Coeur d'Alene only initiates municipal plowing once accumulation reaches 4 to 5 inches, which gives you a sense of the typical storm size. You will need a snowblower or tractor with a plow attachment if you buy rural acreage with a long driveway, a property on a private road, or anywhere north of Athol where snowfall increases."
      },
      {
        "q": "How much more snow does Sandpoint really get compared to Coeur d'Alene?",
        "a": "Roughly double — and sometimes more. Sandpoint averages 80 to 90 inches of snow per year at town elevation, compared to about 40 inches on the Rathdrum Prairie. The gap widens fast as you gain elevation: Schweitzer Mountain Resort, just 11 miles from downtown Sandpoint, averages around 300 inches annually. The difference is driven by lake-effect snow off Lake Pend Oreille and orographic lift against the Selkirk Range, both of which the National Weather Service Spokane Office tracks as predictable seasonal patterns."
      },
      {
        "q": "Are the highways between Coeur d'Alene and Sandpoint safe to drive in winter?",
        "a": "Yes, in almost all conditions, if your vehicle and tires are appropriate. The Idaho Transportation Department maintains US-95 and I-90 as priority winter routes with a statewide fleet of more than 400 snowplows. The Idaho 511 system gives you real-time road conditions, plow camera feeds, and any closure information before you leave the driveway. The right preparation is dedicated winter tires (not all-seasons), AWD or 4WD, an emergency kit, and a habit of checking 511 before any winter trip north of Hayden."
      },
      {
        "q": "Who plows my driveway and the road to my house?",
        "a": "You do, for the driveway — every city in the region. For roads, it depends entirely on whether the road is public (city, county, or state maintained) or private. Public roads are plowed on a priority schedule. Private roads — common in rural Kootenai and Bonner County — are the responsibility of the homeowners or HOA. This is one of the first questions I ask the listing agent on any rural property, because the answer can mean the difference between a $200 annual HOA snow fee and a $5,000 tractor purchase."
      },
      {
        "q": "Is the Rathdrum Prairie really a different micro-climate from Sandpoint, or is that just marketing?",
        "a": "It's a genuine micro-climate difference, well documented by the National Weather Service Spokane Forecast Office, which covers both areas. The Rathdrum Prairie sits in a sheltered valley at about 2,200 feet, with storm systems generally weakened by the time they reach it. Sandpoint sits at the north end of Lake Pend Oreille with the Selkirk Range immediately behind it, creating both lake-effect and orographic snow patterns. The result is roughly double the annual snowfall and significantly longer ground cover in Sandpoint, despite being only 45 minutes north."
      }
    ]
  },
  "north-idaho-property-taxes-county-comparison": {
    "slug": "north-idaho-property-taxes-county-comparison",
    "title": "Property Taxes in North Idaho: Kootenai vs Bonner vs Boundary vs Shoshone vs Benewah (2025 Data)",
    "excerpt": "Official 2025 Idaho State Tax Commission rates for all five panhandle counties — plus the $125,000 homeowner's exemption, the Circuit Breaker program for seniors, and the Disabled Veterans benefit explained.",
    "category": "North Idaho Buyer Guides",
    "date": "May 20, 2026",
    "publishedIso": "2026-05-20T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "How Idaho property tax actually works",
      "The 2025 ranking — five counties, official rates",
      "County-by-county detail",
      "The homeowner's exemption — apply the day you close",
      "The Circuit Breaker — Idaho's Property Tax Reduction program",
      "The 100% Service-Connected Disabled Veterans benefit",
      "What to verify before closing",
      "Sources and data verification"
    ],
    "paragraphs": [
      "Every North Idaho county except Shoshone runs below the Idaho statewide average — and all five run well below the national median. Here are the official 2025 rates, how Idaho calculates your bill, and every exemption program worth knowing before you close.",
      "Property tax is one of the few hard numbers in a real estate decision that you can actually look up before closing — and one of the most consistently under-researched by out-of-state buyers. Comparing North Idaho's five panhandle counties shows meaningful differences: Bonner County's 0.398% overall rate and Shoshone County's 0.673% are separated by nearly 70%, and the urban-vs-rural gap within every county creates a second layer of variation that county averages alone don't capture.",
      "The rates below come from the Idaho State Tax Commission's 2025 Average Property Tax Rates report (EPB00129) , published November 25, 2025, based on actual levied amounts. These are official figures — not estimates or third-party data aggregations.",
      "Property taxes are one part of the cost picture. For the full breakdown — income taxes, cost of living, home prices, and how North Idaho compares to California and Washington — see: Relocating to North Idaho: The Complete Local Guide for Out-of-State Buyers .",
      "Idaho property tax is calculated at the county level but governed by state law (Idaho Code Title 63). Three numbers determine your bill:",
      "The formula is simple: (Assessed Value − Exemptions) × Levy Rate = Annual Tax . The complexity hides in the levy, because two homes on opposite sides of the same street can sit in different fire or school districts and pay meaningfully different bills."
    ],
    "faqs": [
      {
        "q": "Which North Idaho county has the lowest property tax rate?",
        "a": "Bonner County has the lowest overall property tax rate in the five-county panhandle at 0.398%, per the Idaho State Tax Commission's 2025 published averages. Boundary County is second at 0.405%, followed by Kootenai at 0.452%, Benewah at 0.601%, and Shoshone at 0.673%. All five panhandle counties except Shoshone run below the Idaho statewide average of 0.605%, and all five run well below the national median effective rate of approximately 1.02%."
      },
      {
        "q": "What is the Idaho homeowner's exemption and how much does it save?",
        "a": "The Idaho homeowner's exemption removes the lesser of 50% of the home and one-acre value or $125,000 from the taxable value of an owner-occupied primary residence. This $125,000 cap has been in effect since 2021 per Idaho statute. On a $600,000 home in Kootenai County at the 0.452% average rate, the exemption saves approximately $565 per year. The exemption is one-time application through the county assessor and renews automatically as long as you continue to own and occupy the home."
      },
      {
        "q": "How does the Idaho Property Tax Reduction Circuit Breaker work?",
        "a": "The Circuit Breaker reduces property taxes by $250 to $1,500 per year for qualifying Idaho homeowners. To qualify in 2026, total 2025 household income must be $39,130 or less after medical expense deductions, and the applicant must meet at least one qualifying status — age 65 or older, blind, widowed, disabled, former POW or hostage, or a motherless or fatherless child under 18. Applications run January 1 through April 15 each year through the county assessor's office, and the reduction appears on the December property tax bill."
      },
      {
        "q": "Do veterans get a property tax break in Idaho?",
        "a": "Yes. Veterans rated 100% service-connected disabled by the U.S. Department of Veterans Affairs qualify for the Idaho Disabled Veterans Property Tax Reduction, worth up to $1,500 annually with no income limit. The reduction applies to a primary residence and up to one acre of land. Application is through the county assessor and requires current VA disability documentation. This benefit stacks with the standard homeowner's exemption."
      },
      {
        "q": "How is my property's assessed value determined in Idaho?",
        "a": "Idaho county assessors are required by law (Idaho Code 63‑205) to assess property at 90 to 100 percent of fair market value as of January 1 each year. The assessor reviews recent comparable sales, building permits, and physical changes to the property. You receive a value notice in May, and if you disagree, you can meet with the assessor or file a formal appeal with the county Board of Equalization. If you purchase a home for significantly more than its current assessed value, expect the assessor to revalue the property at or near your purchase price the following year."
      },
      {
        "q": "Why are Shoshone and Benewah County rates higher than Kootenai or Bonner?",
        "a": "Smaller populations spread a similar baseline of taxing-district costs across fewer taxpayers. Shoshone County, with roughly 13,000 residents, and Benewah County, with roughly 9,000, both support school districts, fire districts, EMS, hospital districts, and road levies that exist regardless of population. Kootenai County's much larger tax base (180,000+ residents) allows comparable services to be funded at a lower rate per parcel. This is a structural pattern across the rural Mountain West, not specific to North Idaho."
      }
    ]
  },
  "north-idaho-cost-of-living-comparison": {
    "slug": "north-idaho-cost-of-living-comparison",
    "title": "North Idaho Cost of Living: Compare the Full Cost of a Home",
    "excerpt": "Compare mortgage terms, parcel taxes, insurance, utilities, maintenance, and everyday travel. Historical BEA metro data provides context; the home you choose determines your budget.",
    "category": "North Idaho Buyer Guides",
    "date": "October 1, 2026",
    "publishedIso": "2026-05-20T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "The short answer",
      "What a regional cost index can tell you",
      "Build the same budget for every home",
      "Spokane, Seattle, or Arizona: what changes in the comparison?",
      "Taxes: compare your situation, not a state slogan",
      "The property can change the budget as much as the town",
      "Keep everyday life in the calculation",
      "Bring the comparison down to a real home"
    ],
    "paragraphs": [
      "The most useful cost-of-living comparison starts with the home you would actually buy. Mortgage terms, parcel taxes, insurance, and your daily driving can change the answer more than a citywide average.",
      "North Idaho can work well financially when the specific home, financing, and ongoing expenses fit your budget. It is not automatically cheaper than Spokane, and a move from Seattle does not produce the same savings for every buyer. Compare two or three realistic homes using the same budget categories before deciding which market is affordable for you.",
      "A smaller home near your regular destinations and an acreage property outside town can have very different costs, even at the same purchase price. A lake view may come with more land to maintain. A newer home may come with association dues. A lower asking price can leave room for improvements, but only if you have priced the work.",
      "For the broader move, use the North Idaho relocation guide . This guide focuses on the dollars and documents to compare before an offer.",
      "The Bureau of Economic Analysis measures regional price levels against a U.S. average of 100. Its 2024 all-items index for the Coeur d'Alene metro area is 98.293 , as published in the current FRED series. That is roughly 1.7% below the national price level for that year.",
      "This is historical metro-level context. It is not a 2026 home-price quote, a household spending plan, or a prediction of what your move will save. The metro figure also does not describe every property in the wider North Idaho region."
    ],
    "faqs": [
      {
        "q": "Is Coeur d'Alene cheaper than Spokane?",
        "a": "There is no dependable household-wide answer without comparing actual homes and your routine. Match similar properties, then compare financing, parcel taxes, insurance, utilities, maintenance, and commuting. An Idaho resident working in Spokane also needs to account for Idaho income tax. A citywide price or a countywide tax average cannot settle that calculation."
      },
      {
        "q": "Will moving from Seattle to North Idaho lower my cost of living?",
        "a": "It may, especially if the home you buy costs less than the one you sell, but a lower purchase price does not guarantee a lower monthly payment. Your new mortgage terms, down payment, income taxes, insurance, and property expenses matter. Compare your actual Seattle-area costs with written estimates for the North Idaho home you want."
      },
      {
        "q": "What should I include in a North Idaho homeownership budget?",
        "a": "Include mortgage principal and interest, any mortgage insurance, parcel-specific property tax, homeowners insurance, HOA or association dues, utilities, internet, transportation, and maintenance reserves. Keep closing costs, moving expenses, immediate repairs, and emergency cash in a separate upfront budget. Avoid counting taxes and insurance twice if they are already included in an escrow payment."
      },
      {
        "q": "Can I use the seller’s property-tax bill to estimate my costs?",
        "a": "Use it as a starting document, then ask the county assessor about assessed value, exemptions, and changes relevant to your purchase. Confirm whether a new-construction bill includes the completed home. The seller’s exemptions and prior bill may not reflect your circumstances; a countywide average rate is not a parcel-specific quote."
      },
      {
        "q": "How much should I budget for utilities and insurance?",
        "a": "Request the home’s available twelve-month utility history and an insurance quote for the exact address. Heating system, insulation, square footage, occupancy, water source, wildfire exposure, roof condition, and access can change the result. For a well or septic property, budget for power, inspections, servicing, and eventual repairs even when there is no municipal bill."
      },
      {
        "q": "Is North Idaho automatically a lower-cost retirement move?",
        "a": "No. Compare the property’s carrying costs, the treatment of your own retirement income, health-plan coverage, access to your providers, and the work involved in maintaining the home. A paid-off home still has taxes, insurance, utilities, and repairs. Ask a tax professional and your health-plan provider to confirm the parts specific to you."
      }
    ]
  },
  "buying-property-prairie-wells-septic-roads": {
    "slug": "buying-property-prairie-wells-septic-roads",
    "title": "Buying Property on the Prairie: Well Depths, Septic Systems, and County Road Rights-of-Way",
    "excerpt": "The infrastructure costs most relocation buyers never see coming — what it actually costs to drill a well, permit a septic system, and figure out who plows the road in February.",
    "category": "North Idaho Buyer Guides",
    "date": "May 19, 2026",
    "publishedIso": "2026-05-19T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "The First Thing to Verify: Is This Parcel on the Aquifer?",
      "Wells: What You're Actually Paying For",
      "Septic Systems: The Panhandle Health District Process",
      "County Roads, Private Roads, and the Right-of-Way Question",
      "Why North Idaho Buyers Get This Wrong (and How to Get It Right)",
      "Working With a Realtor Who Actually Walks the Land",
      "Common Questions",
      "Want to Know the Real Infrastructure Picture Before You Write an Offer?"
    ],
    "paragraphs": [
      "If you're shopping rural acreage in Athol, Harrison, Worley, or the unincorporated stretches outside Post Falls because you want to escape HOA restrictions, the freedom is real — but so are the line items most relocation buyers don't see coming. A typical residential well in North Idaho's rural communities runs $8,000 to $15,000 drilled, permitted, and pumped, with depths usually between 150 and 400 feet depending on where you sit relative to the Spokane Valley-Rathdrum Prairie Aquifer . A standard septic system permitted through the Panhandle Health District adds another $8,000 to $18,000 installed, plus a non-refundable $950 subsurface sewage permit fee . And if the parcel is on a private road or unimproved county right-of-way, you may be responsible for grading, gravel, snow plowing, and dust abatement — none of which the county does for you.",
      "Rural properties have unique infrastructure considerations. If you're still deciding between rural and neighborhood living, the full North Idaho relocation guide covers what each area of the region actually looks like on the ground.",
      "The single biggest variable in well cost and septic permitting on the Rathdrum Prairie is whether your parcel sits over the Spokane Valley-Rathdrum Prairie Aquifer — a 250-square-mile groundwater body that the EPA designated a Sole Source Aquifer in 1978 , and that Idaho separately designated a Sensitive Resource Aquifer in 1997 — the only one in the state. The aquifer stretches from Lake Pend Oreille south through Coeur d'Alene, Post Falls, Hayden, Rathdrum, and Athol — and west to the Washington state line. It's the drinking water source for nearly everyone in Kootenai County.",
      "This is one of the first questions I ask the listing agent on any raw land showing. If a buyer is looking at a 2-acre parcel sitting on the aquifer and assumes they can put in a conventional septic, the answer is no — and the workaround materially changes the math.",
      "The Idaho Department of Water Resources (IDWR) regulates well construction statewide. Before any well is drilled — including a domestic well on private acreage — the well owner or licensed driller must obtain a drilling permit from IDWR. All wells deeper than 18 vertical feet below land surface require a permit, and every well must be drilled by a contractor holding a valid IDWR driller's license.",
      "What out-of-state buyers usually don't anticipate is the yield variability . The Rathdrum Prairie Aquifer is exceptionally productive — many wells produce 20+ gallons per minute with excellent water quality. But the geology changes fast as you move off the prairie into the foothills around Athol, Spirit Lake, Twin Lakes, and Harrison. Properties in those areas can hit fractured bedrock, lower-yielding zones, or perched water tables that require deeper drilling and sometimes a second attempt."
    ],
    "faqs": [
      {
        "q": "How deep does a well need to be on the Rathdrum Prairie?",
        "a": "Most residential wells on the Rathdrum Prairie hit good water between 150 and 400 feet, drawing from the Spokane Valley-Rathdrum Prairie Aquifer. Properties on the prairie floor near Post Falls, Rathdrum, and Hayden tend toward the shallower end of that range. As you move into the foothills around Athol, Spirit Lake, and Twin Lakes, depths increase to 300–600 feet and yields can be less predictable. The Idaho Department of Water Resources maintains a public well log database, and pulling logs from neighboring parcels is the best pre-purchase predictor of what your specific lot will require."
      },
      {
        "q": "What permits do I need to drill a well in Kootenai County?",
        "a": "An Idaho Department of Water Resources drilling permit is required for any well deeper than 18 feet, including domestic wells on private acreage. The permit is typically filed by the licensed driller you hire — all wells must be constructed by an IDWR-licensed driller. Domestic wells serving a single-family home and using under 13,000 gallons per day do not require a separate water right approval. Multi-family, irrigation, commercial, and municipal wells do require approved water rights before IDWR will issue a drilling permit."
      },
      {
        "q": "How much does a septic system cost to install in North Idaho?",
        "a": "A conventional gravity-fed septic system runs roughly $5,000 to $12,000 installed in Kootenai County. Pressure-distribution or aerobic systems run $7,000 to $18,000, and mound systems for difficult soils run $10,000 to $20,000. Add the Panhandle Health District subsurface sewage permit fee of $950 and any cost for testhole excavation. Soil type — determined by the required 8-foot-deep testhole — dictates which system you're allowed to install, so the final number isn't fully knowable until the EHS site visit."
      },
      {
        "q": "Can I put a standard septic system on a 2-acre lot on the Rathdrum Prairie?",
        "a": "Generally no, unless the parcel was created before December 20, 1977, or sits inside an approved municipal sewage management area. The Panhandle Health District requires a minimum parcel size of 5 acres for septic installations on the Spokane Valley-Rathdrum Prairie Aquifer because of its Sole Source Aquifer status. Smaller parcels on the aquifer typically require connection to municipal sewer, a grandfathered pre-1977 lot certification, or a community sewage arrangement. This is the first thing to verify before writing an offer on small-acreage prairie land."
      },
      {
        "q": "Who plows and maintains private roads in rural Kootenai County?",
        "a": "The maintenance entity — usually the property owners along the road or a formal road association — handles everything: grading, gravel, snow plowing, dust abatement, and culvert maintenance. Kootenai County does not maintain private roads or common driveways. A recorded road maintenance agreement (RMA) is essential and should be in place before closing. Without one, disputes over cost-sharing for plowing or grading can become a recurring problem with neighbors."
      },
      {
        "q": "What's the difference between a public road right-of-way and a private road easement?",
        "a": "A public road right-of-way is dedicated to and maintained by a public highway agency — Kootenai County, the Idaho Transportation Department, or one of the local highway districts. Maintenance, plowing, and improvements are publicly funded. A private road easement gives you legal access across someone else's property, but maintenance is entirely the responsibility of the owners or the road association. Kootenai County Code requires a minimum 60-foot private road easement and 40 feet for common driveways on new parcels."
      }
    ]
  },
  "spokane-vs-coeur-dalene-which-is-right-for-you": {
    "slug": "spokane-vs-coeur-dalene-which-is-right-for-you",
    "title": "Spokane vs. Coeur d'Alene: Which Fits Your Home Search?",
    "excerpt": "Compare the homes, work routes, ownership costs, and daily services that matter to you on either side of the state line, including when to add Post Falls to your search.",
    "category": "Relocation Guide",
    "date": "October 1, 2026",
    "publishedIso": "2026-05-03T00:00:00-07:00",
    "modifiedIso": "2026-10-01T00:00:00-07:00",
    "headings": [
      "The short answer",
      "Three places to compare, with a reason for each",
      "Compare homes you would actually own",
      "Keeping a Spokane job? Test the whole trip",
      "Idaho and Washington taxes: current rules and the 2028 change",
      "Picture an ordinary week before choosing a location",
      "A useful way to plan a comparison visit",
      "Common questions"
    ],
    "paragraphs": [
      "Start with where you need to be during the week, then compare the homes you could actually buy. The state line matters, but so do the driveway, monthly payment, and trip home from work.",
      "Give Spokane a close look if most of your working week happens there. Put Coeur d'Alene on the list if its lake, downtown, and nearby destinations are central to the routine you want. Include Post Falls if you want an Idaho option west of Coeur d'Alene. Then test those choices against real properties, full ownership costs, and your actual routes.",
      "There is no universal winner at the state line. A home that works beautifully for someone with an occasional trip to Spokane can be a poor fit for someone making that trip twice a day. A home near downtown Coeur d'Alene and one with the same city in its mailing address can also create very different daily lives.",
      "Use this comparison to narrow the search. The complete North Idaho relocation guide covers the wider move, and the out-of-state buying guide explains how to organize the purchase from a distance.",
      "For a closer look at the Idaho options, explore the Coeur d'Alene area guide and the Post Falls area guide . Treat each as a starting point for an address-level comparison.",
      "Choose a few candidates with similar usable space, condition, lot requirements, and essential features. An older Spokane home needing a roof and a new Post Falls home with unfinished landscaping are not equivalent simply because they have the same number of bedrooms."
    ],
    "faqs": [
      {
        "q": "Should I live in Spokane or Coeur d'Alene?",
        "a": "Start with your regular destinations and the home you can comfortably own. Spokane deserves a close look when your job, appointments, and everyday activities are concentrated there. Coeur d’Alene belongs on the list when its lake and downtown access fit your routine. Compare actual addresses in both markets, and consider Post Falls if you want an Idaho home with a westward route toward Spokane."
      },
      {
        "q": "Is Coeur d'Alene more expensive than Spokane?",
        "a": "Compare like-for-like homes before drawing a conclusion from a market median. City, county, and metro figures cover different areas, and waterfront homes or new construction can change the mix. For each candidate, add financing, parcel taxes, insurance, dues, utilities, commuting, and maintenance. The lower-priced home will not always have the lower total cost."
      },
      {
        "q": "Can I live in Idaho and work in Spokane?",
        "a": "Yes, but check the work arrangement, commute, and taxes before choosing a home. Idaho generally taxes its residents on income from all sources, including work performed outside Idaho. Test the route from the exact property to the workplace at your usual work hours, and ask a qualified tax professional about your residency and filing obligations."
      },
      {
        "q": "How long is the commute from Coeur d'Alene or Post Falls to Spokane?",
        "a": "There is no single dependable time for every address. Spokane Valley, downtown Spokane, and airport-area workplaces are different trips. The drive also depends on access to I-90, traffic, roadwork, and weather. Test both directions during your normal schedule and consult Idaho 511 and WSDOT conditions rather than relying on a weekend drive."
      },
      {
        "q": "What are the tax differences between Idaho and Washington?",
        "a": "Idaho’s individual income-tax rate is 5.3%, effective January 1, 2025. As of October 2026, Washington has no general individual income tax on wages, but an enacted 9.9% tax begins January 1, 2028 on Washington taxable income after applicable deductions, including a $1 million standard deduction for an individual or a combined $1 million for spouses or state-registered domestic partners. Property, sales, and other tax rules also differ. Ask a qualified tax professional to compare your own situation."
      },
      {
        "q": "Should I include Post Falls in my search?",
        "a": "Include it if an Idaho location between Coeur d’Alene and the Washington border could suit your routine. Compare the specific home’s access to I-90, road and driveway conditions, insurance, dues, and ongoing maintenance. Post Falls is a useful third option to investigate, but the city name alone does not guarantee a shorter commute or lower ownership costs."
      }
    ]
  },
  "post-falls-idaho-housing-market-2026": {
    "slug": "post-falls-idaho-housing-market-2026",
    "title": "Post Falls Idaho Housing Market 2026 — What Buyers and Sellers Need to Know",
    "excerpt": "Median home prices, days on market, inventory levels, and what to expect for the rest of the year. Current data as of March 2026.",
    "category": "Market Reports",
    "date": "March 18, 2026",
    "publishedIso": "2026-03-18T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "Current Home Prices in Post Falls (2026)",
      "How Long Are Homes Sitting on the Market?",
      "Is It a Buyer's Market or Seller's Market in Post Falls?",
      "What's Driving Demand in Post Falls?",
      "2026 Forecast — What to Expect the Rest of the Year",
      "Should You Buy or Sell in Post Falls Right Now?",
      "What Does This Market Mean for You?"
    ],
    "paragraphs": [
      "Median home prices, days on market, inventory levels, and what to expect for the rest of the year. Current data as of March 2026.",
      "The Post Falls housing market in 2026 is balanced, measured, and meaningfully different from the frenzy of 2021 and 2022. Median home prices are up 7.5% year-over-year at $521,138 as of February 2026, but homes are taking longer to sell and most are closing under list price. For buyers and sellers who understand what's actually happening, this market offers real opportunities on both sides.",
      "Post Falls market data is the current snapshot. If you are specifically comparing brand-new builder inventory against existing resales, browse our verified guide to new construction homes for sale in Post Falls, Idaho , or see how buyers and sellers evaluate representation on our Post Falls, Idaho REALTOR® hub . For out-of-state buyers building the full picture, the North Idaho relocation guide covers everything from cost of living to the buying process.",
      "The median sale price in Post Falls hit $521,138 in February 2026, up 7.5% from the same time last year. Price per square foot has climbed to $285 — a 9.4% year-over-year increase that reflects genuine demand for well-located, move-in ready properties.",
      "The gap between list and sale price tells a more nuanced story. The median list price is sitting at $583,300, which means many homes are entering the market priced above where they ultimately sell. About 60.2% of homes closed under list price in recent months, and on average homes are selling for roughly 1% below asking. Sellers who price correctly from the start are getting offers. Sellers who don't are sitting.",
      "Post Falls remains more affordable than the broader Kootenai County median of $558,000, which is part of what continues to draw buyers who've been priced out of Coeur d'Alene proper. For the budget-by-budget price breakdown, see what homes actually cost in Post Falls in 2026 — and for neighborhood-level context, the Post Falls living guide ."
    ],
    "faqs": []
  },
  "how-much-do-homes-cost-post-falls-idaho": {
    "slug": "how-much-do-homes-cost-post-falls-idaho",
    "title": "How Much Do Homes Cost in Post Falls, Idaho? (2026 Buyer's Guide)",
    "excerpt": "A complete price breakdown by budget — from $300K to $650K+ — plus how Post Falls compares to what you'd pay in California, Washington, and Oregon.",
    "category": "Buyer Resources",
    "date": "March 18, 2026",
    "publishedIso": "2026-03-18T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "The Post Falls Price Landscape at a Glance",
      "What Does $300,000–$350,000 Get You in Post Falls?",
      "What Does $350,000–$450,000 Get You in Post Falls?",
      "What Does $450,000–$550,000 Get You in Post Falls?",
      "What Does $550,000–$650,000 Get You in Post Falls?",
      "What Does $650,000 and Above Get You in Post Falls?",
      "Condos and Townhomes in Post Falls — What to Expect",
      "How Post Falls Compares to Where You're Coming From"
    ],
    "paragraphs": [
      "A complete price breakdown by budget — from entry-level to premium — plus how Post Falls compares to what you'd pay in California, Washington, and Oregon.",
      "The median sale price for a home in Post Falls, Idaho is $521,138 as of February 2026 — up 7.5% year-over-year. Depending on your budget, that translates to anything from a modest 3-bedroom starter home to a newer 4-5 bedroom property with room to breathe. For buyers relocating from California, Washington, or Oregon, what that number buys here is almost always more than what they left behind.",
      "Home prices are one input into the relocation decision. Buyers weighing brand-new builds ($375,556 twin homes to $559,999+ RV-bay plans) against established neighborhoods can compare every active subdivision in our guide to new construction homes for sale in Post Falls , review local representation criteria on our Post Falls, Idaho REALTOR® hub , and use the complete North Idaho relocation guide for taxes, cost of living, and schools.",
      "Post Falls spans a wide range of price points, from older starter homes in the low $300,000s to custom builds and acreage properties well above $700,000. The most active segment of the market sits between $350,000 and $450,000 — that's where the most inventory is, the most transactions happen, and where buyers have the most options. At $285 per square foot on average, you're getting significantly more space per dollar than you would in most western metros.",
      "The list price median of $583,300 is notably higher than the sale price median of $521,138 — which tells you something important. Sellers are still testing the market with optimistic pricing, but 60.2% of homes are closing under list. Understanding that gap is part of what makes working with a local agent worthwhile.",
      "This is the tightest part of the Post Falls market. There are typically only 18 to 28 active listings in this price range at any given time, and the well-priced ones move fast. What you're generally looking at are homes built in the 1980s through early 2000s — 3-bedroom, 2-bath properties between 1,100 and 1,400 square feet on established lots in older neighborhoods."
    ],
    "faqs": []
  },
  "how-much-do-homes-cost-coeur-dalene-idaho": {
    "slug": "how-much-do-homes-cost-coeur-dalene-idaho",
    "title": "How Much Do Homes Cost in Coeur d'Alene, Idaho? (2026 Buyer's Guide)",
    "excerpt": "A complete price breakdown by budget — from the under-$500K pockets to the lakefront — plus how Coeur d'Alene compares to Post Falls and the western metros.",
    "category": "Buyer Resources",
    "date": "October 15, 2026",
    "publishedIso": "2026-10-15T00:00:00-07:00",
    "modifiedIso": "2026-10-15T00:00:00-07:00",
    "headings": [
      "The Coeur d'Alene Price Landscape at a Glance",
      "What Does $400,000–$500,000 Get You in Coeur d'Alene?",
      "What Does $500,000–$650,000 Get You in Coeur d'Alene?",
      "What Does $650,000–$850,000 Get You in Coeur d'Alene?",
      "What Does $850,000–$1,200,000 Get You in Coeur d'Alene?",
      "What Does $1,200,000 and Above Get You in Coeur d'Alene?",
      "Condos and Townhomes in Coeur d'Alene — What to Expect",
      "How Coeur d'Alene Compares to Where You're Coming From"
    ],
    "paragraphs": [
      "A complete price breakdown by budget — from the under-$500K pockets to the lakefront — plus how Coeur d'Alene compares to Post Falls and to the western metros buyers relocate from.",
      "The median sale price for a home in Coeur d'Alene, Idaho is $575,000 as of January 2026 — up 4.7% year-over-year (Redfin). The typical home value is $604,956 (Zillow). What that buys depends almost entirely on distance from the lake: a comfortable family home in the north of the city, or merely a starting point for the downtown and waterfront market. Coeur d'Alene is the premium address in North Idaho, and it prices like one.",
      "Home prices are one input into the relocation decision. For the full picture — taxes, cost of living, neighborhoods, and schools — the complete North Idaho relocation guide is the starting point.",
      "Coeur d'Alene is two markets sharing one name. Away from the water, it is a mid-sized Idaho city with a median sale price of $575,000. Near the lake and downtown, it is a resort market: the 83814 zip code lists at a median of $894,900, downtown at $938,000, and waterfront trades in the millions. At $604,956, the typical home value runs about 14% above Post Falls ($530,937) — the premium is the lake, the downtown, and the name.",
      "The median list price of $619,000 sits notably above the $575,000 median sale price, and homes typically close for about 2% under list. Sellers anchor to the resort market; closings happen in the real one. Knowing which of the two markets a specific home belongs to is the entire pricing game in this city.",
      "This is the entry point for detached homes in Coeur d'Alene, and the inventory is thin. Sub-$500,000 listings concentrate in Coeur d'Alene Place in the north of the city, where the median list price is $491,000, and across the 83815 zip code, where the median list is $512,500. What you are generally looking at is a 3-bedroom, 2-bath home between 1,100 and 1,600 square feet, usually built in the 1990s or 2000s, on a standard city lot."
    ],
    "faqs": []
  },
  "how-much-do-homes-cost-hayden-idaho": {
    "slug": "how-much-do-homes-cost-hayden-idaho",
    "title": "How Much Do Homes Cost in Hayden, Idaho? (2026 Buyer's Guide)",
    "excerpt": "A complete price breakdown by budget — from the under-$500K pockets to Hayden Lake — plus how Hayden compares to Coeur d'Alene and the western metros.",
    "category": "Buyer Resources",
    "date": "October 16, 2026",
    "publishedIso": "2026-10-16T00:00:00-07:00",
    "modifiedIso": "2026-10-16T00:00:00-07:00",
    "headings": [
      "The Hayden Price Landscape at a Glance",
      "What Does $400,000–$500,000 Get You in Hayden?",
      "What Does $500,000–$650,000 Get You in Hayden?",
      "What Does $650,000–$850,000 Get You in Hayden?",
      "What Does $850,000–$1,200,000 Get You in Hayden?",
      "What Does $1,200,000 and Above Get You in Hayden?",
      "Condos and Townhomes in Hayden: What to Expect",
      "How Hayden Compares to Where You're Coming From"
    ],
    "paragraphs": [
      "A complete price breakdown by budget, from the under-$500K pockets to Hayden Lake, plus how Hayden compares to Coeur d'Alene and to the western metros buyers relocate from.",
      "The median sale price for a home in Hayden, Idaho is $600,000 over the last 12 months, up 4% year-over-year (Homes.com). The typical home value is $645,199 (Zillow), the highest of the five North Idaho cities in our comparison, and new listings carry a median list price of $565,000 (Redfin, October 2026). What that buys is space: larger homes on larger lots than the same money buys in Coeur d'Alene, in a city that stays residential while the lake and downtown sit minutes away.",
      "Home prices are one input into the relocation decision. For the full picture — taxes, cost of living, neighborhoods, and schools — the complete North Idaho relocation guide is the starting point.",
      "Hayden surprises people. Buyers assume the city north of Coeur d'Alene is the cheaper alternative, and on a typical-value basis it is not: at $645,199, Hayden's typical home value runs about 7% above Coeur d'Alene's $604,956. The reason is the housing stock itself. Hayden homes are bigger, the lots are bigger, and Hayden Lake pulls the top of the market upward. The average single-family home in Hayden runs about 2,312 square feet (Homes.com).",
      "One caution on the numbers you will see elsewhere: a single low-volume month can print a median far below the market. The figure that holds up across sources is the 12-month one. A $600,000 median sale price, a $662,500 median for single-family homes, and an average of $331 per square foot (all Homes.com, last 12 months) describe the same market from three angles, and they agree with each other.",
      "This is the entry point for detached homes in Hayden, and the inventory is thin. Sub-$500,000 options concentrate in Avondale, where the median list price is $442,000 (Redfin, October 2026). What you are generally looking at is a 3-bedroom, 2-bath home between 1,100 and 1,700 square feet, usually an older resale on a standard subdivision lot."
    ],
    "faqs": []
  },
  "how-much-do-homes-cost-rathdrum-idaho": {
    "slug": "how-much-do-homes-cost-rathdrum-idaho",
    "title": "How Much Do Homes Cost in Rathdrum, Idaho? (2026 Buyer's Guide)",
    "excerpt": "A complete price breakdown by budget — from the entry level to acreage and Twin Lakes — plus how Rathdrum compares to Post Falls and the western metros.",
    "category": "Buyer Resources",
    "date": "October 17, 2026",
    "publishedIso": "2026-10-17T00:00:00-07:00",
    "modifiedIso": "2026-10-17T00:00:00-07:00",
    "headings": [
      "The Rathdrum Price Landscape at a Glance",
      "What Does $350,000–$450,000 Get You in Rathdrum?",
      "What Does $450,000–$550,000 Get You in Rathdrum?",
      "What Does $550,000–$650,000 Get You in Rathdrum?",
      "What Does $650,000–$850,000 Get You in Rathdrum?",
      "What Does $850,000 and Above Get You in Rathdrum?",
      "New Construction on the Rathdrum Prairie: What to Expect",
      "How Rathdrum Compares to Where You're Coming From"
    ],
    "paragraphs": [
      "A complete price breakdown by budget, from the entry level to acreage and Twin Lakes, plus how Rathdrum compares to Post Falls and to the western metros buyers relocate from.",
      "The median sale price for a home in Rathdrum, Idaho is $520,000 over the last 12 months, up 11% year-over-year (Homes.com, checked October 2026). The typical home value is $578,248 (Zillow), and the median single-family sale price is $547,435 (Homes.com, last 12 months). What that buys is room: a newer single-family home on a larger lot than the same money buys closer to the lake, in the fastest growing city of the five in our North Idaho comparison, at 6.2% annual population growth.",
      "Home prices are one input into the relocation decision. For the full picture — taxes, cost of living, neighborhoods, and schools — the complete North Idaho relocation guide is the starting point.",
      "Rathdrum is two markets sharing one name. In town and on the Rathdrum Prairie, it is a new construction and family market: the average single-family home runs about 1,769 square feet (Homes.com), the median lot is about 9,147 square feet, and 370 homes sold in the last 12 months (Homes.com). North and east of town, lots get larger, services change from city water and sewer to well and septic, and prices step up with the land.",
      "One caution on the numbers you will see elsewhere: list prices are the least consistent figure in Rathdrum. Homes.com, using its city dataset, puts the median list price at $532,282. Redfin listing data puts it near $619,000, and our five-city comparison, using a wider Rathdrum market area that includes rural large-lot listings, published $642,099. Those are different boundaries, not different facts about the same homes, so this article does not average them. It uses one source per metric: Homes.com for sale prices, Zillow for typical value, and the site comparison for the wider list figure.",
      "The sale figures agree much more closely than the list figures do. A $520,000 median sale price, a $547,435 median for single-family homes, and an average of $310 per square foot (all Homes.com, last 12 months) describe the same market from three angles, and they sit comfortably below the $578,248 typical value (Zillow, up 2.7% year-over-year in our comparison). Homes in Rathdrum sell after about 36 days on market on average (Homes.com), and the median time to pending in our comparison is 31 days."
    ],
    "faqs": []
  },
  "how-much-do-homes-cost-sandpoint-idaho": {
    "slug": "how-much-do-homes-cost-sandpoint-idaho",
    "title": "How Much Do Homes Cost in Sandpoint, Idaho? (2026 Buyer's Guide)",
    "excerpt": "A complete price breakdown by budget — from the in-town entry level to Lake Pend Oreille waterfront and Schweitzer — plus how Sandpoint compares to Coeur d'Alene and the western metros.",
    "category": "Buyer Resources",
    "date": "October 20, 2026",
    "publishedIso": "2026-10-20T00:00:00-07:00",
    "modifiedIso": "2026-10-20T00:00:00-07:00",
    "headings": [
      "The Sandpoint Price Landscape at a Glance",
      "What Does $500,000–$650,000 Get You in Sandpoint?",
      "What Does $650,000–$800,000 Get You in Sandpoint?",
      "What Does $800,000–$1,000,000 Get You in Sandpoint?",
      "What Does $1,000,000–$1,500,000 Get You in Sandpoint?",
      "What Does $1,500,000 and Above Get You in Sandpoint?",
      "The Lake and Schweitzer Premium: How to Read Sandpoint Prices",
      "How Sandpoint Compares to Where You're Coming From"
    ],
    "paragraphs": [
      "A complete price breakdown by budget, from the in-town entry level to Lake Pend Oreille waterfront and Schweitzer, plus how Sandpoint compares to Coeur d'Alene and to the western metros buyers relocate from.",
      "The median sale price for a home in Sandpoint, Idaho is $619,080 over the last 12 months, down 3% year-over-year (Homes.com, checked October 2026). The typical home value is $634,657 (Zillow), and the median single-family sale price is $730,000 (Homes.com, last 12 months). What that buys is a mountain and lake town: Sandpoint sits on Lake Pend Oreille in Bonner County, with Schweitzer Mountain Resort about 11 miles up the road, and it is the slowest and most premium market of the five cities in our North Idaho comparison, at 39 median days to pending.",
      "Home prices are one input into the relocation decision. For the full picture — taxes, cost of living, neighborhoods, and schools — the complete North Idaho relocation guide is the starting point.",
      "Sandpoint is several markets sharing one name. In town, it is a small residential market in the Lake Pend Oreille School District 84: the average single-family home runs about 1,978 square feet (Homes.com), the median lot is about 10,454 square feet, and 318 homes sold in the last 12 months (Homes.com). Around that core sit three premium markets that pull every average upward: Lake Pend Oreille waterfront, homes near Schweitzer, and acreage in Sagle and the surrounding county.",
      "Read the median and the average side by side and the shape of the market is clear. The average (mean) sale price is $1,203,461 (Homes.com, last 12 months), nearly double the $619,080 median. The townhouse median tells the same story at $1,790,000 (Homes.com), because so many Sandpoint townhouses are lake or ski properties. The median is the typical buyer experience. The average is the waterfront and Schweitzer tail.",
      "List prices need the same care. Homes.com puts the median list price at $779,000, within about $12,000 of the $791,417 median list price published in our five-city comparison, so those two figures sit in the same zone. This article uses one source per metric: Homes.com for sale prices, Zillow for typical value, and the site comparison for days to pending. Homes in Sandpoint sell after about 57 days on market on average (Homes.com), and supply sits at 10.0 months (Homes.com, last 12 months), the loosest of the five cities, which is why patient buyers often have more room to negotiate here."
    ],
    "faqs": []
  },
  "buying-land-north-idaho-cost-per-acre-perc-power-access": {
    "slug": "buying-land-north-idaho-cost-per-acre-perc-power-access",
    "title": "Buying Land in North Idaho: Cost Per Acre, Perc, Power, and Access",
    "excerpt": "Land lists at a $57,500 median price per acre in Kootenai County and $37,063 in Bonner County (Land.com, October 2026). The site evaluation, well, power, easement, and zoning checks to finish before you close.",
    "category": "Buyer Resources",
    "date": "October 23, 2026",
    "publishedIso": "2026-10-23T00:00:00-07:00",
    "modifiedIso": "2026-11-13T00:00:00-08:00",
    "headings": [
      "Cost Per Acre: Kootenai vs Bonner, With the Labels Kept Honest",
      "Perc, in North Idaho Terms: The Site Evaluation Is the Contingency",
      "Wells: Use the Neighbor Logs Before You Price the Parcel",
      "Power: Distance Is Priced by the Utility, in Writing, Per Parcel",
      "Access and Easements: Legal Access Is a Recorded Fact",
      "Zoning and Buildability: Bonner Is Not Kootenai With a Different Sign",
      "Due Diligence Beyond the Site: Water Rights, Minerals, Flood Zone, and Tax Status",
      "The Land Purchase Checklist"
    ],
    "paragraphs": [
      "What an acre actually lists for in Kootenai and Bonner counties, and the site, well, power, easement, and zoning checks that decide whether a parcel can become a home.",
      "This guide extends, and does not repeat, our detailed prairie infrastructure guide. For well depths, septic system costs, and private road rules in Kootenai County, read buying property on wells, septic, and rural roads alongside this one, and use the North Idaho city comparison for the improved home markets in the same counties.",
      "The county gap is real in the listing data. Kootenai County land lists at about one and a half times the Bonner County median price per acre, $57,500 against $37,063 (Land.com, checked October 2026). That gap fits what buyers see on the ground: Kootenai parcels sit closer to Coeur d'Alene, Post Falls, and Hayden jobs and services, while Bonner offers larger median lots, 17.8 acres against 15 acres, at a lower median list price. Neither median describes a buildable, power-adjacent, septic-approved parcel. Waterfront, view, timber value, road frontage, and distance to power move a single parcel far above or below its county median, in both directions.",
      "Two cautions belong with these numbers. First, they are list figures. A parcel that sits for months at a high per acre ask is inside the median until it sells or is repriced, so use closed land sales in the same area for an offer, not this chart alone. Second, do not compare these land figures with the home medians elsewhere on this site. A $619,080 median sale price in Sandpoint or a $600,000 median in Hayden describes improved homes on lots, not raw land, and mixing the two produces a number that means nothing.",
      "Source: Land.com market insights for Kootenai County and Bonner County, checked October 2026. All figures are medians of current listings, not closed sales. Bonner County metrics on that page are calculated from listings over 10 acres, excluding commercial properties, per the source's own methodology note.",
      "Sources: Land.com for prices, lot sizes, and days context, checked October 2026; Panhandle Health District, Kootenai County Code, Bonner County, and Kootenai Electric Cooperative for the permit and power rows. Full source links are in Sources and Scope below."
    ],
    "faqs": [
      {
        "q": "How much does land cost per acre in North Idaho?",
        "a": "It depends on the county, and the figures here are listing medians, not sale prices. Land.com put the median price per acre for current land listings at $57,500 in Kootenai County and $37,063 in Bonner County, checked October 2026. The same source put the median list price at $879,000 in Kootenai County, on a 15 acre median lot size, and $745,000 in Bonner County, on a 17.8 acre median lot size. Per acre medians blend lake, timber, prairie, and in-town parcels, so price a specific parcel against comparable land sales in its own area, not against a county median alone."
      },
      {
        "q": "What is a perc test, and do I need one before buying land in North Idaho?",
        "a": "In North Idaho the practical equivalent is the Panhandle Health District site evaluation. Soil type is determined by an eight-foot-deep test hole at the center of the proposed drainfield area, with a second test hole about 75 feet away, and the soil result determines which septic system is allowed and how large it must be. Make the purchase contingent on that evaluation where you can. A parcel that cannot support an approved system, or that needs a mound or other alternative system, carries a very different cost than the listing price suggests."
      },
      {
        "q": "How much does it cost to bring power to raw land in North Idaho?",
        "a": "There is no standard per foot price, because the utility prices the distance and the work for the specific parcel. Kootenai Electric Cooperative, which serves much of Kootenai County, charges a $750 engineering fee, applied towards the project, for low-density new construction where transformers have not been installed, and an $840 high density fee that includes extending service from an existing transformer to a meter base, checked October 2026. The cooperative provides a construction proposal about 2 to 4 weeks after the on-site meeting, and it must be paid before construction. Get that written proposal for your parcel before you close, and confirm which utility actually serves the parcel, because service territory varies."
      },
      {
        "q": "How deep are wells and how much do septic systems cost on North Idaho land?",
        "a": "On the Rathdrum Prairie, most residential wells hit water at 150 to 400 feet, and in the foothills around Athol, Spirit Lake, and Twin Lakes depths rise to 300 to 600 feet with less predictable yields, as published in this site's prairie guide. A typical turnkey well runs $8,000 to $15,000. For septic in Kootenai County, a standard system runs $5,000 to $12,000, pressure-distribution or aerobic systems $7,000 to $18,000, and mound systems $10,000 to $20,000, plus the Panhandle Health District subsurface sewage permit fee of $950. The test hole result decides which system a parcel is allowed."
      },
      {
        "q": "What legal access and easement checks matter when buying land?",
        "a": "Confirm recorded legal access from a public road to the parcel, not just a track that looks usable. In Kootenai County, the county does not maintain private roads, a recorded road maintenance agreement is essential before closing, and county code requires a minimum 60-foot private road easement and 40 feet for a common driveway on new parcels (Kootenai County Code 8.6.705). Read every recorded easement on the title report, including utility, access, and any easement that crosses the likely building site, and check for easements the parcel itself depends on to reach power or a road."
      },
      {
        "q": "What is different about buying land in Bonner County versus Kootenai County?",
        "a": "Three things. First, price: land lists at a lower median price per acre in Bonner County, $37,063 against $57,500 in Kootenai County (Land.com, October 2026). Second, septic still runs through the Panhandle Health District, which covers the five northern counties, but county land use rules differ. Bonner County requires a Building Location Permit for structures over 400 square feet and a Floodplain Development Permit for any man-made change in a designated flood hazard area or floodway, per the county's own published guidance. Third, wells, roads, and snow load conditions are parcel specific in both counties, so never carry a Kootenai figure north as if it were a Bonner fact."
      }
    ]
  },
  "priest-river-idaho-real-estate-guide": {
    "slug": "priest-river-idaho-real-estate-guide",
    "title": "Priest River, Idaho: The Affordable Gateway to Pend Oreille",
    "excerpt": "The median Priest River home sold for $409,000 over the last 12 months (Homes.com, October 2026), about $210,000 below Sandpoint. What that buys, and how Priest River differs from Priest Lake.",
    "category": "Buyer Resources",
    "date": "October 24, 2026",
    "publishedIso": "2026-10-24T00:00:00-07:00",
    "modifiedIso": "2026-10-24T00:00:00-07:00",
    "headings": [
      "The Priest River Price Landscape at a Glance",
      "What Does Under $350,000 Get You in Priest River?",
      "What Does $350,000 to $450,000 Get You in Priest River?",
      "What Does $450,000 to $600,000 Get You in Priest River?",
      "What Does $600,000 and Above Get You in Priest River?",
      "Priest River Is Not Priest Lake",
      "Why Different Websites Show Different Priest River Prices",
      "Daily Life: Rivers, Schools, Snow, and Taxes"
    ],
    "paragraphs": [
      "What a home actually costs in Priest River by budget, how the town differs from Priest Lake and from Sandpoint, and the winter, school, and permit checks that matter before you buy.",
      "The median sale price for a home in Priest River, Idaho is $409,000 over the last 12 months, up 4% year-over-year (Homes.com, checked October 2026). The median list price is $449,000, the median single-family sale price is $419,950, and the median townhouse sale price is $270,000, all from the same Homes.com town data. That median sits about $210,000 below Sandpoint at $619,080, about $111,000 below Rathdrum at $520,000, and below every other city median published in this series. Priest River is a town of 1,696 people at the 2020 census, at the mouth of the Priest River on the Pend Oreille River in Bonner County, and it is the affordable western gateway to the Pend Oreille corridor: Sandpoint is 22 miles northeast on U.S. Route 2, and Newport, Washington is 7 miles west.",
      "Home prices are one input into the relocation decision. For the full picture across the region, start with the flagship North Idaho city comparison and the Bonner County area guide , then use this article for the town those guides could only describe as running lower than Sandpoint. This is the first Priest River price article on this site, and every figure in it is labeled by source and by whether it is a sale price or a list price.",
      "Priest River is a small market, and the article should say so plainly. Homes.com counts 1,234 homes in town and 67 sales in the last 12 months. Homes sell after 73 days on the market on average, against a national average of 53 days in the same source, and supply sits at 3.6 months. The average single-family home runs about 1,804 square feet, and the median lot is about 12,196 square feet. With only 67 sales behind the median, a few higher or lower closings can move the $409,000 figure more than they would in Coeur d'Alene or Post Falls. Read it as the center of a range, not as a price tag for a specific house.",
      "The shape of the market is a working town first, and recreation second. In town, the housing stock is older cottages, ranch homes, and newer builds in subdivisions, at prices anchored by that $419,950 single-family median. Outside town, along the Priest River corridor toward the Washington border and on the roads north, parcels get larger and more rural, which is the pattern our Bonner County guide already published: Priest River and Oldtown run lower than the lake towns, with larger parcels, and are a common landing spot for buyers who want Bonner County acreage without Sandpoint prices. County land data points the same way: land lists at a $37,063 median price per acre in Bonner County (Land.com listing medians, checked October 2026). That is a county listing figure, not a Priest River sale figure, and it belongs in a land search, not in a home price.",
      "Bands described from Homes.com Priest River sale data, last 12 months, checked October 2026: $409,000 median sale, $419,950 median single-family sale, $270,000 median townhouse sale"
    ],
    "faqs": [
      {
        "q": "How much do homes cost in Priest River Idaho in 2026?",
        "a": "The median sale price in Priest River, Idaho is $409,000 over the last 12 months, up 4% year-over-year (Homes.com, checked October 2026). The median list price is $449,000, the median single-family sale price is $419,950, and homes sold at an average of $335 per square foot. Only 67 homes sold in the last 12 months, so this is a small market where a handful of sales can move the median."
      },
      {
        "q": "Why is Priest River more affordable than Sandpoint?",
        "a": "Priest River is a working small town of 1,696 people at the 2020 census, not a lake resort market. Its $409,000 median sale price (Homes.com, last 12 months) sits about $210,000 below Sandpoint at $619,080 over the same kind of 12-month window, and its in-town homes do not carry the Lake Pend Oreille waterfront or Schweitzer premium that pulls Sandpoint prices up. Buyers trade Sandpoint services and the lakefront setting for a lower entry price, larger parcels on the edges of town, and a 22 mile drive northeast to Sandpoint on U.S. Route 2."
      },
      {
        "q": "Is Priest River the same market as Priest Lake?",
        "a": "No. Priest Lake is a 23,000 acre lake in the far northwest corner of Bonner County, reached by Highway 57 about 30 miles north of Priest River, and its market skews waterfront, seasonal, and second-home. Priest River the town sits at the confluence of the Priest River and the Pend Oreille River and is a year-round community. Their winters differ too: Priest River averages 72 to 81 inches of snow a year, while the Priest Lake area averages roughly 120 inches. Never price a Priest River home off Priest Lake listings."
      },
      {
        "q": "Why do different websites show different Priest River home prices?",
        "a": "Because they draw the boundary differently and count a different mix of homes. Homes.com, using the town itself, puts the median sale price at $409,000 and the median list price at $449,000 over the last 12 months, across 67 sales. Realtor.com lists Priest River at a $653,750 median listing price across 192 properties for sale, a count far larger than the town market Homes.com tracks, which points to a wider area that pulls in rural and Priest Lake direction inventory. This article uses Homes.com for Priest River sale and list prices, labels every figure, and does not average sources together."
      },
      {
        "q": "What schools serve Priest River Idaho?",
        "a": "Priest River is served by West Bonner County School District 83. The district runs 4 schools with 927 students in the 2024-2025 school year (National Center for Education Statistics), including Priest River Elementary School and Priest River Lamanna High School for grades 7 to 12. It is a small, rural district, so families should visit the specific schools and confirm programs directly with the district before buying."
      },
      {
        "q": "How much snow does Priest River get, and what does that mean for buyers?",
        "a": "Priest River averages 72 to 81 inches of snow per year, with a table value of 77 inches in this site's snowiest cities ranking, placing it in the heavy snow zone among incorporated North Idaho towns. In practice that means planning for roof loads, snow storage, and private road and driveway clearing, especially on acreage outside town. Bonner County helps on taxes: its 0.398% overall property tax rate is the lowest in the five-county panhandle, and its 0.350% rural average is the lowest rural rate in North Idaho (Idaho State Tax Commission 2025 averages, as published in this site's county comparison)."
      }
    ]
  },
  "north-idaho-housing-market-update": {
    "slug": "north-idaho-housing-market-update",
    "title": "North Idaho Housing Market Update: October 2026",
    "excerpt": "One source, one window, all five cities (Homes.com, last 12 months): Sandpoint $616,050 down 9%, Rathdrum $520,000 up 11%, plus average days on market and months of supply. First issue of the monthly series.",
    "category": "Market Updates",
    "date": "October 25, 2026",
    "publishedIso": "2026-10-25T00:00:00-07:00",
    "modifiedIso": "2026-10-25T00:00:00-07:00",
    "headings": [
      "The Five Cities at a Glance",
      "Rathdrum: $520,000, Up 11%, the Fastest Rise at the Lowest Price",
      "Post Falls: $525,000, Up 4%, and the Tightest Supply of the Five",
      "Coeur d'Alene: $575,000, Down 2%, the Largest Market Pauses",
      "Hayden: $600,000, Up 4%, Small Numbers and the Fastest Pace",
      "Sandpoint: $616,050, Down 9%, the Premium Market Is Cooling",
      "How This Update Is Built, and What It Does Not Claim",
      "What Do These Numbers Mean for Your Move?"
    ],
    "paragraphs": [
      "All five cities from one source and one window: median sale prices, average days on market, and months of supply, and what the split between a rising Rathdrum and a cooling Sandpoint means if you are buying or selling this fall.",
      "The median sale price across North Idaho's five cities runs from $520,000 in Rathdrum to $616,050 in Sandpoint over the last 12 months (Homes.com, checked October 25, 2026). In between sit Post Falls at $525,000, up 4% year-over-year, Coeur d'Alene at $575,000, down 2%, and Hayden at $600,000, up 4%, all from the same Homes.com 12-month window. The headline is the split: the two most affordable cities and Hayden are still rising, Rathdrum fastest at up 11%, while the two highest priced readings include the only declines, Sandpoint down 9% and Coeur d'Alene down 2%. Every figure in this update comes from that one source and one window, pulled on the same day, so the five cities can be compared directly.",
      "For the deeper picture behind any one city, start with the flagship North Idaho city comparison and the individual price guides linked in the sidebar, then use this update for the current, comparable snapshot across all five. This is the first issue of a monthly series, and its closing section explains exactly how the next issue will be measured against it.",
      "Read the table as three stories. First, affordability is concentrated in two cities: Rathdrum at $520,000 and Post Falls at $525,000 sit about $50,000 below the next city. Second, the top of the market is no longer rising in this window: Sandpoint holds the highest median at $616,050 and the steepest decline at down 9%. Third, pace follows price in reverse. The affordable Kootenai County cities sell in 32 to 36 days on average, Coeur d'Alene takes 46 days, and Sandpoint takes 62 days, with 9.0 months of supply against 2.3 to 4.6 months everywhere else.",
      "Source: Homes.com city guides, median sale price over the last 12 months, checked October 25, 2026. Sale prices only; list prices are labeled separately in the city sections below.",
      "Metric note: Homes.com reports average days on market. That is a different metric from median days to pending, which this site's flagship comparison published, and the two are never mixed in one column here."
    ],
    "faqs": [
      {
        "q": "What is the median home price in North Idaho in October 2026?",
        "a": "It depends on the city. From one source and one window, Homes.com over the last 12 months, checked October 25, 2026, the median sale prices are: Sandpoint $616,050, down 9% year-over-year; Hayden $600,000, up 4%; Coeur d'Alene $575,000, down 2%; Post Falls $525,000, up 4%; and Rathdrum $520,000, up 11%. The five cities span a range of about $96,000 from the lowest median to the highest."
      },
      {
        "q": "Which North Idaho city has the lowest median sale price in October 2026?",
        "a": "Rathdrum, at a $520,000 median sale price over the last 12 months (Homes.com, checked October 25, 2026), just below Post Falls at $525,000. Rathdrum is also the fastest rising of the five, up 11% year-over-year in the same Homes.com data, so the gap at the affordable end of the market is narrowing."
      },
      {
        "q": "How long do homes take to sell in North Idaho right now?",
        "a": "Homes.com reports average days on market, not median days to pending, and the two metrics are not interchangeable. Over the last 12 months, checked October 25, 2026, homes sold after 32 days on market on average in Hayden, 34 days in Post Falls, 36 days in Rathdrum, 46 days in Coeur d'Alene, and 62 days in Sandpoint. Sandpoint is moving at roughly half the pace of Hayden in this data."
      },
      {
        "q": "Is the Sandpoint housing market cooling in 2026?",
        "a": "In this data, yes, relative to the other four cities. Sandpoint has the highest median sale price of the five at $616,050, but that figure is down 9% year-over-year (Homes.com, last 12 months, checked October 25, 2026). It also has the slowest pace at 62 days on market on average and the highest supply at 9.0 months, against 2.3 to 4.6 months in the other four cities. That combination gives Sandpoint buyers more time and more choice than buyers in the Kootenai County cities."
      },
      {
        "q": "Why do these market numbers differ from the earlier price articles on this site?",
        "a": "Because the earlier articles used different sources and different windows, and this update does not mix them. Earlier city articles published Redfin single-month figures for Coeur d'Alene and Post Falls and Homes.com 12-month figures for Hayden, Rathdrum, and Sandpoint. This update uses Homes.com, last 12 months, for all five cities, checked on the same day, October 25, 2026, so the five medians can be compared directly. The earlier figures remain the prior baseline this series will compare against in the next issue, labeled by their own source and window."
      },
      {
        "q": "Will there be another North Idaho housing market update?",
        "a": "Yes. This article is the first issue of a monthly series and it is the template for the issues that follow: one source, one window, all five cities, every figure date-stamped, with list prices and sale prices labeled separately. The next issue will compare its fresh pull against the October 2026 baseline published here. A sale-to-list ratio will be added only when the source publishes that ratio for all five cities; this issue does not derive one from list and sale medians, because those are medians of different sets of homes."
      }
    ]
  },
  "new-construction-north-idaho-builders-costs-process": {
    "slug": "new-construction-north-idaho-builders-costs-process",
    "title": "New Construction in North Idaho: Builders, Costs, and Process",
    "excerpt": "New construction communities checked October 27, 2026 start at $429,950 in Post Falls and $459,900 in Rathdrum, against a $525,000 Post Falls median. The builders, the NAHB cost breakdown at $162 per square foot, and the process from lot to keys.",
    "category": "Buyer Resources",
    "date": "October 27, 2026",
    "publishedIso": "2026-10-27T00:00:00-07:00",
    "modifiedIso": "2026-10-27T00:00:00-07:00",
    "headings": [
      "The Three Ways to Buy New in North Idaho",
      "The Builders Working Here",
      "What It Costs: Starting Price, Finished Price, and Cost Per Square Foot",
      "Where the Building Is Happening: Post Falls and the Rathdrum Prairie",
      "The Process, Step by Step",
      "New Construction Against the Existing Home Alternative",
      "Weighing a Build Against a Resale?"
    ],
    "paragraphs": [
      "The builders working in Post Falls, Rathdrum, and Coeur d'Alene, the published starting prices checked this week, where the construction money actually goes, and the process from choosing a lot to holding the keys.",
      "New construction in North Idaho starts, on paper, below the median existing home. In the new construction listings checked on Homes.com on October 27, 2026, Crown Reserve in Post Falls, built by Lennar, is listed from $429,950 to $509,950 for 3 to 4 bedroom homes of 1,526 square feet and up, and Thayer Farms North in Rathdrum, built by Monogram Homes, is listed from $459,900 to $599,900. Against that, the median sale price for all homes is $525,000 in Post Falls and $520,000 in Rathdrum over the last 12 months (Homes.com, checked October 27, 2026). The gap between a starting price and a median is the whole subject of this article: a starting price is a base plan on a standard lot, and the finished price is what you actually pay.",
      "If you are actively shopping Kootenai County’s largest building corridor right now, compare all 10 subdivisions, 7 builders, and move-in-ready specs in our new construction homes for sale in Post Falls, Idaho hub. For the existing home prices this article compares against, start with the flagship North Idaho city comparison and the Post Falls and Rathdrum cost guides linked in the sidebar.",
      "A spec or move-in ready home. The builder built it on the builder schedule and priced it finished. Architerra Homes, for example, lists move-in ready homes alongside its floor plans on its own site, checked October 27, 2026. This is the fastest route and the one with the fewest decisions, and the price you see is closest to the price you pay.",
      "A production home in a subdivision. You choose a community, a floor plan, and a lot, pick finishes from the builder options list, and the builder builds it. Most new homes on the Rathdrum Prairie and in Post Falls are sold this way. Your real price decisions are the lot premium, the structural options, and the design center upgrades, in that order.",
      "A custom or on-your-land build. You own, or buy, the land, and a builder builds a plan on it. Simplicity by Hayden Homes builds this way across Kootenai, Bonner, and Benewah Counties, and custom builders like Monarch Custom Homes and Atlas Building Group in the Coeur d'Alene area work the same ground at a higher finish level. This route gives the most control and carries the most variables, because the site costs sit on top of the construction contract."
    ],
    "faqs": [
      {
        "q": "How much does it cost to build a new home in North Idaho in 2026?",
        "a": "Start with the published community prices. In the North Idaho new construction listings checked on Homes.com on October 27, 2026, Crown Reserve in Post Falls (Lennar) starts at $429,950 and Thayer Farms North in Rathdrum (Monogram Homes) starts at $459,900, and both starting prices rise with lot premiums, options, and upgrades. For a custom or on-your-land build, the national benchmark is the National Association of Home Builders 2024 Construction Cost Survey: an average construction cost of $428,215, about $162 per finished square foot, for construction only. That figure excludes the lot, which is why a finished price on your own land is always the construction contract plus the land and site work."
      },
      {
        "q": "Who builds new homes in North Idaho?",
        "a": "The builders verified on their own sites or in current listings on October 27, 2026 include Architerra Homes, building in Post Falls (Foxtail and The Parkllyn) and Coeur d'Alene (The Trails and The Enclave); Lennar, at Crown Reserve in Post Falls; Monogram Homes, at Thayer Farms North in Rathdrum; Viking Construction, a Hayden based builder that reports nearly 4,000 homes built across the Spokane, Coeur d'Alene, and Tri-Cities areas; Simplicity by Hayden Homes, which builds on your land across Kootenai, Bonner, and Benewah Counties; Monarch Custom Homes, a boutique custom builder in the Coeur d'Alene area; and Atlas Building Group, a Coeur d'Alene design-build firm building at Atlas @ Trossicks in Rathdrum, listed from $558,000. This is a starting list of active builders, not a ranking, and availability changes as communities sell out."
      },
      {
        "q": "Is new construction cheaper than buying an existing home in Post Falls or Rathdrum?",
        "a": "The starting prices can look lower, and the finished prices usually are not. Post Falls has a median sale price of $525,000 over the last 12 months (Homes.com, checked October 27, 2026) and Rathdrum a median sale price of $520,000, while the new construction communities checked the same day start at $429,950 in Post Falls and $459,900 in Rathdrum. A starting price is the base plan on a standard lot before lot premiums, options, and upgrades, so compare the finished price of the new home against the sale price of a comparable existing home, not the advertised start."
      },
      {
        "q": "How long does it take to build a new home in North Idaho?",
        "a": "No single timeline is published for North Idaho, and any builder who gives you one should put the start and completion terms in the contract in writing. The route you choose sets the range: a move-in ready spec home is already built; a production home in a subdivision waits on the builder schedule and permit; and a custom home on your own land adds design, plan review, and site work before construction starts. Kootenai County publishes its residential submittal checklist and offers a Fast Track pathway for eligible permits, but review time is only one step. Winter weather on the Rathdrum Prairie is a real scheduling factor, so ask how the contract handles weather and delay."
      },
      {
        "q": "Do I need my own real estate agent to buy new construction?",
        "a": "You may bring your own agent, and there is a practical reason to decide early: the sales staff in a model home work for the builder, not for you. Builder policies on agent registration vary, and many builders require your agent to be registered with them at your first visit for the builder to recognize that representation, so confirm the policy before your first tour rather than after. Your own agent can compare the builder finished price against existing homes, track the allowances and change order terms in the builder contract, and keep the existing home option open while you decide. Builder contracts are the builder forms, not the standard Idaho purchase agreement, so read them as their own document or have them reviewed."
      },
      {
        "q": "What extra costs come with building on your own land in North Idaho?",
        "a": "The land is only the first line. On raw or rural land, budget for site work, a well or water connection, septic or sewer, power extension, driveway, and permits on top of the construction contract. The NAHB 2024 survey puts site work at 7.6% of construction cost for a typical subdivision home, and rural site costs in North Idaho vary far more than that average because they depend on the parcel: distance to power, perc and septic results, slope, and road access. Our land and prairie guides linked in this article walk through those checks parcel by parcel. Get site costs estimated in writing for the specific lot before you sign a build contract."
      }
    ]
  },
  "selling-a-home-north-idaho-what-your-home-is-worth": {
    "slug": "selling-a-home-north-idaho-what-your-home-is-worth",
    "title": "Selling a Home in North Idaho: What Your Home Is Worth in 2026",
    "excerpt": "Median sale prices checked October 28, 2026 run from $520,000 in Rathdrum to $616,050 in Sandpoint, while median list prices sit higher in every city. Why the list to sale gap is not a discount rate, and how to price from closed sales.",
    "category": "Seller Resources",
    "date": "October 28, 2026",
    "publishedIso": "2026-10-28T00:00:00-07:00",
    "modifiedIso": "2026-10-28T00:00:00-07:00",
    "headings": [
      "Start With Closed Sales, Not Asking Prices",
      "How Your Home Is Actually Priced: The Comparative Market Analysis",
      "Rathdrum and Post Falls: Narrow Gaps, Faster Pace, Less Room to Test the Market",
      "Coeur d'Alene and Hayden: Mid-Range Gaps, and Why the Single-Family Median Matters",
      "Sandpoint: The Widest Gap and the Most Supply",
      "Setting the List Price, Preparing the Home, and Reading the First Weeks",
      "Thinking of Selling? Start With the Closed Sales."
    ],
    "paragraphs": [
      "The closed sale prices in all five cities, the asking prices sitting above them, why the gap between the two medians is not a discount on your home, and how to price from the sales that actually closed.",
      "Your home is worth what a comparable home actually closed for, not what a comparable home is asking. Over the last 12 months, checked October 28, 2026, Homes.com records a median sale price of $616,050 in Sandpoint, $600,000 in Hayden, $575,000 in Coeur d'Alene, $525,000 in Post Falls, and $520,000 in Rathdrum. In every one of those cities the median list price for homes currently for sale sits higher: $759,000 in Sandpoint, $649,950 in Hayden, $649,000 in Coeur d'Alene, $539,500 in Post Falls, and $532,282 in Rathdrum, from the same source and the same check. The difference between those two medians is the pricing gap this article is about, and reading it correctly is the difference between a list price that sells and a list price that sits.",
      "For the full market picture behind these figures, start with the October 2026 North Idaho housing market update and the flagship North Idaho city comparison , then use this guide for the seller side: how worth is determined, how the list to sale gap works city by city, and how to set a price. The seller hub is Selling a Home in Northern Idaho .",
      "A median sale price describes the middle of the homes that sold. A median list price describes the middle of the homes that are for sale now. They are different sets of homes, measured at different moments, so the list median will usually sit above the sale median when sellers are testing higher prices, when higher priced homes take longer to sell and stay in the listing pool, or when the current listing mix is larger and newer than the mix that closed. None of that makes the gap a negotiation discount.",
      "Source: Homes.com city guides, median sale price over the last 12 months, checked October 28, 2026. Sale prices only. List prices are shown separately in the next chart.",
      "The gap is the arithmetic difference between two medians of different home sets. It is not a sale-to-list ratio and it is not the discount an individual seller should expect. Homes.com does not publish a sale-to-list ratio for these cities in this data, so this article does not present one."
    ],
    "faqs": [
      {
        "q": "What is my home worth in North Idaho in 2026?",
        "a": "Start with the closed prices in your city, not the asking prices. Over the last 12 months, checked October 28, 2026, Homes.com records median sale prices of $616,050 in Sandpoint, $600,000 in Hayden, $575,000 in Coeur d'Alene, $525,000 in Post Falls, and $520,000 in Rathdrum. For a single-family home, use the single-family medians from the same source: $707,000 in Sandpoint, $665,000 in Hayden, $649,000 in Coeur d'Alene, $547,435 in Rathdrum, and $540,000 in Post Falls. Your home is then priced against recent sales of comparable homes in your neighborhood, adjusted for size, condition, lot, and location. That comparative market analysis, not a city median, is what sets a list price."
      },
      {
        "q": "Why is the median list price higher than the median sale price, and does that mean sellers accept that much less?",
        "a": "No. The median list price and the median sale price are medians of two different sets of homes. The list median describes homes currently for sale, and the sale median describes homes that closed over the last 12 months (Homes.com, checked October 28, 2026). In Sandpoint that is $759,000 list against $616,050 sale, a $142,950 difference between the two medians. In Post Falls it is $539,500 list against $525,000 sale, a $14,500 difference. Neither difference is a discount rate on an individual home, and neither should be used to price yours. What the gap does show is where asking prices sit relative to where sales have actually closed, which is widest in Sandpoint and Coeur d'Alene in this data."
      },
      {
        "q": "How long will it take to sell my home in North Idaho?",
        "a": "Homes.com reports average days on market over the last 12 months, checked October 28, 2026: 32 days in Hayden, 34 days in Post Falls, 36 days in Rathdrum, 46 days in Coeur d'Alene, and 62 days in Sandpoint. Those are averages across every home that sold, including homes that were overpriced at first and homes that needed price changes. Supply matters alongside pace: Post Falls has 2.3 months of supply and Sandpoint has 9.0 months in the same data, so the same list price strategy does not carry the same risk in both markets. Your agent should give you an expectation for your price range and neighborhood, not just the city average."
      },
      {
        "q": "Should I price my home at, above, or below the median sale price for my city?",
        "a": "Price against comparable closed sales for your home, not against the city median itself. The median is the middle sale in the whole city over 12 months: half the homes sold for more and half for less (Homes.com, checked October 28, 2026). A smaller or older home priced at the city median can still be overpriced, and a larger or updated home priced above the median can still be priced correctly. The useful test is narrower: what did the most similar homes, in the most similar location, close for most recently, and how does your condition compare to theirs?"
      },
      {
        "q": "What is a comparative market analysis, and how is it different from an online estimate?",
        "a": "A comparative market analysis, or CMA, is a pricing review built from recent closed sales of comparable homes near yours, with adjustments for square footage, beds and baths, lot, condition, and features, prepared for your specific home. An online estimate and a typical home value are different tools. This site's flagship comparison publishes Zillow ZHVI typical values of $604,956 for Coeur d'Alene, $530,937 for Post Falls, $645,199 for Hayden, $578,248 for Rathdrum, and $634,657 for Sandpoint. A typical value describes the middle of all homes in a city, including homes that are not for sale. It is useful context, but it has not seen your kitchen, your lot, or your condition, so it is not a list price."
      },
      {
        "q": "What should I fix or update before I list my home?",
        "a": "Start with the basics that buyers and appraisers both notice: a deep clean, decluttering, obvious deferred maintenance, and a strong first impression from the street. Beyond that, the right list depends on your city and price range. In a market with 2.3 months of supply, like Post Falls in the Homes.com data checked October 28, 2026, a well prepared home at a closed-sale price can move in the faster part of the 34 day average. In a market with 9.0 months of supply, like Sandpoint, preparation and pricing matter more, because buyers have more alternatives. Ask your agent for a prioritized list of what is worth doing and what is not before you spend money, because not every improvement returns its cost at sale."
      }
    ]
  },
  "earnest-money-idaho-how-much-when-due-refundable": {
    "slug": "earnest-money-idaho-how-much-when-due-refundable",
    "title": "Earnest Money in Idaho: How Much, When It Is Due, and When You Get It Back",
    "excerpt": "No Idaho law sets the earnest money amount. It is negotiated in the RE-21, typically 1 to 3 percent of the price in practice, due in three business days if the form blank is left empty, and refunded or retained under the contract contingency and default language.",
    "category": "Buyer Resources",
    "date": "October 29, 2026",
    "publishedIso": "2026-10-29T00:00:00-07:00",
    "modifiedIso": "2026-10-29T00:00:00-07:00",
    "headings": [
      "How Much: 1 to 3 Percent in Practice, Negotiated in Every Contract",
      "When It Is Due, and Who Holds It: Two Different Clocks",
      "When You Get It Back: Contingencies First, Default Rules Second",
      "Proof for Your Lender, and Protecting the Wire",
      "Writing an Offer in North Idaho? Read the Deposit Lines First."
    ],
    "paragraphs": [
      "No Idaho law sets the amount. It is negotiated in your purchase agreement, typically 1 to 3 percent of the price in practice, and the contract you sign decides when it is due, who holds it, and when it comes back.",
      "Short answer: there is no Idaho law that sets the earnest money amount. It is a negotiated contract term, written into the purchase agreement itself. Idaho Code 54-2051(4) requires every offer to purchase to state the actual form and amount of the consideration received as earnest money, and a provision for division of earnest money retained as a forfeited payment if the transaction does not close. The statute requires the amount to be written. It does not set it. In practice, buyers typically put down 1 to 3 percent of the purchase price, and that range is practice, not law. On the median sale prices published on this site, that is a computed $5,250 to $15,750 in Post Falls and $5,750 to $17,250 in Coeur d'Alene. The rest of this guide explains when the money is due, who holds it, and the contract language that decides whether it comes back.",
      "Earnest money is one part of the cash you need to buy, alongside your down payment and closing costs. If you are still budgeting the full purchase, start with closing costs in Idaho and the flagship North Idaho city comparison . This article picks up at the offer: the deposit itself, in Idaho terms.",
      "Because no statute sets the amount, the negotiation does. A buyer can offer a smaller deposit to keep cash free, or a larger one to make an offer stand out. A seller can ask for more as a sign of commitment. What matters is that the final number, and its form, are stated in the signed agreement, as 54-2051 requires. Treat any guide that tells you Idaho requires a fixed percentage with caution. No such requirement was found in the Idaho Code sections checked for this article on October 29, 2026.",
      "Computed examples. Medians are Homes.com median sale prices over the last 12 months, checked October 28, 2026, as published in this site selling and market update guides. The range applied is the widely published typical practice range of 1 to 3 percent, not an Idaho legal requirement.",
      "Computed examples only: each city published median sale price multiplied by 1 percent and by 3 percent. Your deposit is the amount in your signed agreement, which can be below, inside, or above this practice range."
    ],
    "faqs": [
      {
        "q": "What is earnest money in a home purchase?",
        "a": "Earnest money is the deposit a buyer puts down when an offer is accepted, to show the seller the buyer is serious. In Idaho it is part of the purchase price, not an extra fee on top of it. The standard Idaho purchase agreement, the RE-21, builds the price out of its parts, and the earnest money is the first part. At closing the deposit is credited inside that price structure, toward the down payment and closing costs in practice. Idaho Code 54-2051(4) requires every offer to purchase to state the actual form and amount of the consideration received as earnest money, and a provision for how earnest money retained as a forfeited payment would be divided if the transaction does not close."
      },
      {
        "q": "How much earnest money do buyers put down?",
        "a": "No Idaho law sets the amount, a minimum, or a cap. The amount is a negotiated contract term written into the purchase agreement. The widely published typical range in practice is 1 to 3 percent of the purchase price, and that is practice, not law. Applied to this site’s published median sale prices (Homes.com, last 12 months, checked October 28, 2026), that is a computed $5,200 to $15,600 in Rathdrum on a $520,000 median, $5,250 to $15,750 in Post Falls on $525,000, $5,750 to $17,250 in Coeur d'Alene on $575,000, $6,000 to $18,000 in Hayden on $600,000, and $6,161 to $18,482 in Sandpoint on $616,050. A competitive situation can push a buyer to offer more, and a seller can ask for more, but neither changes the rule: the signed agreement states the number."
      },
      {
        "q": "Who holds my earnest money in Idaho?",
        "a": "The contract names the holder, and Idaho law provides two routes. Under Idaho Code 54-2045, a broker who receives earnest money deposits it into the broker real estate trust account on or before the banking day immediately following the day of receipt, unless the parties direct otherwise in signed writing. Under Idaho Code 54-2041, the parties can instead instruct in writing to transfer the money to a third party such as a title, escrow, or trust company; the money is then not entrusted to the broker, and the broker keeps a record of the transfer. The seller does not hold the deposit personally. Read your own agreement for which holder your transaction names."
      },
      {
        "q": "When can I get my earnest money back if the deal ends?",
        "a": "It depends on how the deal ends, and your signed agreement controls. If you exit inside a live contingency, in writing, before its deadline, the deposit is protected under that contingency language. If you exit outside a contingency, the RE-21 default section applies: if the buyer defaults, the seller chooses either to accept the earnest money as liquidated damages, which is then the seller’s sole and exclusive remedy, after transaction costs are paid first and the balance is divided one half to the seller and one half to the seller’s broker, capped at the broker’s agreed commission, or to pursue any other lawful remedy, in which case the balance is held pending resolution. If the seller defaults after approving the sale, the buyer’s earnest money is returned and the seller pays the transaction costs listed in the form. No Idaho statute creates a general refund right or a standard contingency period, so the deadlines filled into your contract matter."
      },
      {
        "q": "Does my lender need proof of the earnest money deposit?",
        "a": "In practice, yes, keep the proof. The Consumer Financial Protection Bureau notes that lenders are generally required to verify the source of a borrower’s income and down payment funds, and that a buyer who has made large deposits should be prepared to document the source of the money. Because the earnest money is credited toward the funds you need at closing, keep the cancelled check or the wire confirmation, the bank statement showing the money leaving your account, and the receipt from the holder. That paper trail lets the lender document the deposit without a last-minute scramble. Ask your own lender early what form of proof it wants, because requirements vary by loan."
      },
      {
        "q": "How can I avoid wire fraud when sending earnest money?",
        "a": "Follow the Consumer Financial Protection Bureau mortgage closing scam guidance. Scammers send spoofed emails posing as a real estate agent, settlement agent, or other trusted person, with false instructions for wiring closing funds. Never follow instructions contained in an email. Before wiring, verify the closing instructions, including the account name and number, with your trusted representatives either in person or by using the phone number you previously agreed to, not a number in the email. Do not email financial information. If you think you have wired money to a scammer, contact your bank or wire transfer company immediately and ask for a wire recall, and file a complaint with the FBI Internet Crime Complaint Center at ic3.gov."
      }
    ]
  },
  "homeowners-insurance-idaho-cost-wildfire-flood-coverage": {
    "slug": "homeowners-insurance-idaho-cost-wildfire-flood-coverage",
    "title": "Homeowners Insurance in Idaho: What It Costs and What It Covers",
    "excerpt": "There is no single average cost in Idaho. Homeowners actually paid $884 a year on average in the most recent NAIC data, while current quote averages run roughly $1,400 to $2,500 by sample. Fire and wildfire are covered, flood is not, and the NFIP building cap is $250,000.",
    "category": "Buyer Resources",
    "date": "October 30, 2026",
    "publishedIso": "2026-10-30T00:00:00-07:00",
    "modifiedIso": "2026-11-13T00:00:00-08:00",
    "headings": [
      "What It Costs: A Labeled Range, Not a Single Average",
      "What a Standard Policy Covers, and What It Leaves Out",
      "Wildfire: Covered as a Peril, Harder to Keep in the Interface",
      "Flood: Excluded, and the Separate Policy Has Its Own Limits",
      "Earthquake: Excluded Entirely, and the Deductible Is the Decision",
      "Sewer Backup and the Required Question",
      "Buying in North Idaho? Price the Insurance Before the Offer."
    ],
    "paragraphs": [
      "There is no single average cost. Idaho homeowners actually paid $884 a year on average in the most recent NAIC data, while quotes for a $300,000 to $350,000 dwelling policy currently average roughly $1,400 to $2,500 depending on the source and its sample. Fire and wildfire are covered. Flood is not.",
      "Short answer: do not trust any guide that gives you one bare average for homeowners insurance in Idaho. The honest answer is a labeled range. Idaho policyholders actually paid $884 a year on average in the most recent NAIC data, as compiled by MonitorBankRates on a page updated October 29, 2026 and rechecked October 30, 2026, across all homes and coverage levels. Quotes for a fixed sample policy run higher, because they price a set amount of dwelling coverage on a set sample home: roughly $1,400 to $2,500 a year for a $300,000 to $350,000 dwelling policy, depending on the source. A standard policy covers fire, including wildfire. It does not cover flood. The rest of this guide keeps every figure attached to its basis, then walks through what is covered, what is not, and the two North Idaho risks, wildfire and water, that decide what else you may need.",
      "Insurance belongs in the full cost of buying, alongside closing costs in Idaho and the prices in the flagship North Idaho city comparison . This article covers the policy itself: its cost, its coverage, and its gaps.",
      "Five reputable sources give five different Idaho figures, and each one is correct on its own basis. One measures what policyholders actually paid, across every home and coverage level in the state. The others measure quotes for one fixed sample policy, and the sample changes the answer: the dwelling coverage amount, the deductible, the sample home, and the ZIP codes included. Never average these figures together, and never compare two of them as if they measured the same thing.",
      "Each figure checked October 29 to 30, 2026, on the source named. These are different metrics on different bases. They are shown together only to show the spread, never as one combined average. Your own quote will differ with your home, location, coverage, deductible, and claims history.",
      "The clearest proof that the basis is the story sits inside one source. ValuePenguin puts Idaho at $1,437 a year in its national state table, and at $1,759 a year on its own Idaho page, both for $350,000 of dwelling coverage, because the two pages price different sample homes. Neither page is lying. They are answering slightly different questions, which is exactly why a single stripped number misleads."
    ],
    "faqs": [
      {
        "q": "How much is homeowners insurance in Idaho?",
        "a": "There is no single average, because the published figures measure different things. Idaho policyholders actually paid $884 a year on average in the most recent NAIC data, as compiled by MonitorBankRates (page updated October 29, 2026), across all homes and coverage levels, with a median of $1,088 a year in the same compilation. Current quote averages for a fixed sample policy run higher: ValuePenguin puts Idaho at $1,437 a year for $350,000 dwelling coverage in its national table and $1,759 a year on its Idaho page, Insurify at $1,728 a year for $300,000 dwelling coverage, and InsuranceQuotes at $2,506 a year for a $300,000 sample home across 4 insurers and 75 Idaho ZIP codes, rates as of September 30, 2026. Read each figure with its basis attached. Your own quote depends on your home, location, coverage, and deductible."
      },
      {
        "q": "Will my homeowners policy cover flood damage?",
        "a": "No. The Idaho Department of Insurance states it plainly on its Disasters page, checked October 30, 2026: homeowner and renter insurance policies usually do not provide coverage for damages caused by flooding. Flood coverage is a separate policy, bought through an insurance agent, either through the National Flood Insurance Program (NFIP) or from a private flood insurer. NFIP residential coverage caps at $250,000 for the building and $100,000 for contents, contents are paid at actual cash value, NFIP pays no additional living expenses, and a new policy typically has a 30-day waiting period before coverage takes effect, with narrow exceptions such as a purchase tied to a mortgage closing. FloodSmart notes that nearly one-third of NFIP claims come from properties outside high-risk flood areas, so a home does not need to sit in a high-risk zone for flood coverage to be worth pricing."
      },
      {
        "q": "Does it cover wildfire damage in Idaho?",
        "a": "Yes, as a covered peril, with an availability caveat. Fire is a covered peril in a standard homeowners policy, and the Insurance Information Institute states that a standard policy covers destruction and damage caused by fire, which includes wildfires, including the structure, outbuildings, belongings, and additional living expenses while the home is uninhabitable. That is different from how easy a policy is to get or keep in the wildland-urban interface. In higher-risk areas a carrier can charge more, require mitigation, or decline or non-renew a policy. Coverage if you have a policy and availability of a policy are two separate questions. The Idaho Department of Insurance Consumer Affairs team is the help line if you are turned down: (208) 334-4319, or the Consumer Hotline at 1-800-721-3272."
      },
      {
        "q": "Is homeowners insurance required in Idaho?",
        "a": "Not by law. No Idaho or federal law requires a homeowner to carry homeowners insurance. The requirement is contractual, through your mortgage. The Consumer Financial Protection Bureau explains that when you have a mortgage, your lender wants to make sure your property is protected by insurance, which is why lenders generally require proof that you have homeowner insurance. If you own your home outright, the choice is yours, though you carry the loss yourself if you go without. If coverage lapses on a mortgaged home, the lender may buy force-placed insurance, which in many instances protects only the lender, not you, and is usually more expensive than a policy you shop for yourself."
      },
      {
        "q": "What does homeowners insurance cover in Idaho?",
        "a": "A standard policy covers the structure of your home and your belongings against covered perils such as fire and lightning, wind, and theft, and it covers your liability if someone is injured on your property or you damage theirs. It also provides additional living expenses if a covered loss makes your home uninhabitable. What it does not cover is just as important in Idaho. Flood is excluded and needs a separate NFIP or private flood policy. Earthquake is not automatic: the Idaho Department of Insurance notes that not all policies provide earthquake coverage, and carriers that offer it typically require a separate deductible, which can be higher than the standard deductible. Sewer backup and sump failure are a third bucket, typically handled by a separate endorsement on the homeowners policy, not by the standard policy and not by a flood policy."
      },
      {
        "q": "Does a standard homeowners policy cover earthquakes in Idaho?",
        "a": "No. The February 2026 Idaho Earthquake Guide for Insurance Agents, prepared by CREW in consultation with the Idaho Office of Emergency Management and the Idaho Geological Survey, states that standard homeowners, renters, condo, and business insurance policies do not cover earthquake damage. The Idaho Department of Insurance consumer alert says the same in plain words: flood and earthquake damage are not covered in a typical homeowners or renters policy. Earthquake damage is covered only if the policyholder buys earthquake insurance, either as an endorsement or as a separate policy. Without it, all repairs and any additional living expenses resulting from earthquake damage must be paid out of pocket."
      }
    ]
  },
  "idaho-homestead-exemption-two-exemptions-explained": {
    "slug": "idaho-homestead-exemption-two-exemptions-explained",
    "title": "Idaho's Homestead Exemption, Explained: Two Different Exemptions",
    "excerpt": "Idaho has two unrelated exemptions with one name. Creditor protection covers up to $175,000 of equity under 55-1003 and does not lower property tax. The homeowner's exemption exempts 50 percent of assessed value, capped at $125,000, under 63-602G and does not protect against creditors.",
    "category": "Buyer Resources",
    "date": "October 31, 2026",
    "publishedIso": "2026-10-31T00:00:00-07:00",
    "modifiedIso": "2026-10-31T00:00:00-07:00",
    "headings": [
      "The Two Exemptions, Side by Side",
      "Exemption One: Creditor Protection, Up to $175,000 of Equity",
      "What Creditor Protection Does Not Block",
      "Exemption Two: The Homeowner's Property Tax Exemption, 50 Percent Up to $125,000",
      "The Deadline Question, Answered Carefully",
      "Buying in North Idaho? File the Tax Exemption in Your Own Name."
    ],
    "paragraphs": [
      "Idaho has two unrelated protections with the same name. One protects up to $175,000 of equity from most creditors and does not lower your property tax. The other exempts 50 percent of assessed value, capped at $125,000, from property tax and does not protect you from any creditor.",
      "Short answer: Idaho's homestead exemption is two exemptions, not one, and mixing them up is the most common error in guides on this topic. The first is creditor protection under Idaho Code Title 55, Chapter 10: up to $175,000 of equity in the home you live in, or intend to live in, is exempt from attachment, execution, or forced sale for most debts, under section 55-1003, checked October 31, 2026 on the Idaho Legislature's site. It does not reduce your property tax bill by one dollar. The second is the homeowner's exemption under Idaho Code 63-602G: 50 percent of the assessed value of your home and up to one acre of land, capped at $125,000, is exempt from property taxation. It does not protect your home from any creditor. Every section of this guide names which exemption it is describing, in the same sentence as its dollar figure.",
      "This guide sits alongside the North Idaho property taxes county comparison and the homeowners insurance guide , because all three answer cost and protection questions buyers ask before closing. This one covers the two legal exemptions only: what each one does, who qualifies, how to claim it, and which deadline is real.",
      "Read the table by row, and notice that almost nothing carries across. The amounts measure different things, the acreage rules differ, and the way you get each one differs. A reader who takes the tax number into a creditor dispute, or the creditor number to the assessor's office, has been misled, so this guide never prints either figure without its job attached.",
      "Each rule checked October 31, 2026 against Idaho Code Title 55, Chapter 10, Idaho Code 63-602G, and the Idaho State Tax Commission homeowner's exemption page, as cited in the Sources section below.",
      "Start with what the $175,000 figure measures, because it is not $175,000 of home price. Section 55-1003 says a homestead may consist of lands, as described in section 55-1001, regardless of area, but the homestead exemption amount shall not exceed $175,000. Section 55-1001 defines net value as market value less all liens and encumbrances, so the cap applies to your equity: what your home is worth minus what you owe against it. A home worth $600,000 with a $500,000 mortgage has $100,000 of equity on that definition, which sits inside the cap. The same home with a $300,000 mortgage has $300,000 of equity, and only the first $175,000 of it is protected by this exemption."
    ],
    "faqs": [
      {
        "q": "How Does the Homestead Exemption Work in Idaho?",
        "a": "There are two different exemptions, and they do unrelated jobs. The creditor protection homestead, in Idaho Code Title 55, Chapter 10, protects up to $175,000 of equity in the home you live in, or intend to live in, from attachment, execution, or forced sale for most debts, under section 55-1003. It does not reduce your property tax bill. The homeowner's exemption, in Idaho Code 63-602G, exempts 50 percent of the assessed value of your home and up to one acre of land, capped at $125,000, from property taxation. It does not protect your home from any creditor. Always ask which exemption a source is describing before you use its dollar figure."
      },
      {
        "q": "Do I have to file for the homestead exemption in Idaho?",
        "a": "It depends on which exemption you mean. For creditor protection, no. Under Idaho Code 55-1004, property is automatically protected from and after the time it is occupied as a principal residence by the owner. A declaration of homestead, filed for record with the county recorder, is required only for unimproved or not yet occupied land you intend to make your homestead. For the homeowner's property tax exemption, yes. You apply once with your county assessor's office, on the assessor's form, under Idaho Code 63-602G. A new owner must file a new application, because the exemption does not transfer from the seller."
      },
      {
        "q": "How much is the homestead exemption in Idaho?",
        "a": "There are two amounts, because there are two exemptions. Against creditors, the cap in Idaho Code 55-1003 is $175,000, and that figure measures equity: market value less all liens and encumbrances, under the definition of net value in 55-1001. Section 55-1002, as amended in 2025, says each spouse may separately claim a homestead exemption in the amount specified in 55-1003. Against property tax, the homeowner's exemption in 63-602G is the lesser of 50 percent of the home's market value for assessment purposes or $125,000, covering the home and up to one acre of land. Never use one number for the other job."
      },
      {
        "q": "What is the deadline for the homeowner's exemption in Idaho?",
        "a": "There is no April 15 deadline for the homeowner's exemption. Kootenai County's assessor handout states that H.B. 562, effective January 1, 2021, removed the former annual April 15 application deadline. Under the current text of Idaho Code 63-602G, subsection (5), checked October 31, 2026, the full exemption is in effect as of January 1 of the tax year in which a complete application is submitted and approved, it is not prorated, and to receive it for the current tax year you must apply on or before the end of the county's normal business hours on the last business day of the year. Approved applications received after the second Monday in July are granted as tax cancellations. April 15 is the annual application deadline for the separate Property Tax Reduction program, not for this exemption. Apply as soon as you occupy the home."
      },
      {
        "q": "Does the homestead exemption protect my home from my mortgage lender?",
        "a": "No. The creditor protection homestead does not block a consensual lien. Idaho Code 55-1005 lists the judgments the homestead is still subject to, and item (3) is debts secured by mortgages, deeds of trust, or other consensual liens executed and acknowledged by both spouses, or by an unmarried claimant. The same section also leaves the homestead subject to liens that predate it, mechanic's, laborer's, or vendor's liens, and consensual liens executed and recorded before the homestead became effective. In plain terms, it stops most unsecured creditors. It never stops your mortgage lender."
      }
    ]
  },
  "appeal-property-tax-assessment-idaho-kootenai-bonner": {
    "slug": "appeal-property-tax-assessment-idaho-kootenai-bonner",
    "title": "How to Appeal Your Property Tax Assessment in Idaho",
    "excerpt": "You appeal the January 1 value, not your tax bill. File the county Board of Equalization form by the end of business on the fourth Monday in June, June 28, 2027 for the next cycle. Talking to the assessor helps, but it does not file an appeal.",
    "category": "Buyer Resources",
    "date": "November 1, 2026",
    "publishedIso": "2026-11-01T00:00:00-07:00",
    "modifiedIso": "2026-11-01T00:00:00-07:00",
    "headings": [
      "The Whole Process on One Timeline",
      "You Appeal Value, Not Taxes",
      "Step One: Talk to the Assessor, and Know What That Step Is Not",
      "Step Two: File the County Form, in the Right Office, the Right Way",
      "Step Three: Prove the January 1 Value Is Wrong",
      "If the Board Says No: Thirty Days, Filed With the County Auditor",
      "Got a June Assessment Notice You Want a Second Look At?"
    ],
    "paragraphs": [
      "In Idaho you appeal the value on your assessment notice, not your tax bill, and the window is short. The notice arrives by the first Monday in June, and the written appeal must be filed by the end of business on the fourth Monday in June. For the next cycle that deadline is Monday, June 28, 2027.",
      "Short answer: yes, you can appeal, and this is how the clock works. Idaho property is assessed at market value as of January 1 of the tax year. Your assessment notice must be delivered or mailed no later than the first Monday in June, under Idaho Code 63-308, checked November 1, 2026. A written appeal on the county form, filed with the county board of equalization by the end of business on the fourth Monday of June, under Idaho Code 63-501A, is the only filing that preserves your right. For the next cycle, the notice date is Monday, June 7, 2027 and the appeal deadline is Monday, June 28, 2027. The 2026 window, with a deadline of June 22, 2026, is already closed, so this guide is preparation for June 2027. Talking to the assessor first is smart and often fixes errors, but it does not file an appeal.",
      "This guide sits alongside the North Idaho property taxes county comparison and the homestead exemption guide , because the three questions arrive together every June. The comparison explains how value becomes a tax bill. The exemption guide explains the separate homeowner exemption. This one covers only the appeal: what you challenge, when you file, what evidence counts, and how Kootenai and Bonner County each handle the filing.",
      "Most missed appeals are missed deadlines, not weak evidence. Read the timeline first, then work backward from June 28, 2027 to gather sales and check the county record while there is still time.",
      "Dates checked November 1, 2026 against Idaho Code 63-308, 63-501, 63-501A, and 63-511. The June and July 2027 calendar dates are the Mondays those statutes name for 2027. For other rolls: a subsequent roll appeal is due by the fourth Monday of November, and a missed roll appeal is due before the board adjourns at its January meeting, both under 63-501A. The subsequent roll notice itself is due no later than the third Monday in November under the current text of 63-308.",
      "This distinction decides whether a hearing helps at all. Idaho Code 63-502 confines the board of equalization to assuring that the assessor found market value for assessment purposes. Kootenai County states it in its appeal instructions, checked November 1, 2026: appeals should not be requested based on the amount of your tax bill or because you cannot afford to pay your property taxes, and the appeal hearing is not a forum to protest property taxes. Bonner County states the same rule on its Assessment Notices and Appeals page: the appeal will only address the market value of your property, and an appeal to the board is not a forum to protest property taxes. Its appeal form adds, in capital letters in the original, that the board may only consider current year assessed property values, not taxes."
    ],
    "faqs": [
      {
        "q": "Can I appeal my Idaho property tax assessment if I believe it is too high?",
        "a": "Yes, if you can show the assessed value is not the market value of your property as of January 1 of the tax year. Under Idaho Code 63-501A you appeal the assessment to the county board of equalization, in writing on the county form, by the end of business on the fourth Monday of June. Under Idaho Code 63-502 the board can only decide whether the assessor found market value. You do not appeal the amount of your tax bill, the tax rate, or your ability to pay, and those are not grounds the board can act on."
      },
      {
        "q": "How can I appeal my property tax assessment in Idaho?",
        "a": "First, talk to your county assessor informally and check the county record for factual errors, because many issues are corrected that way. Second, if the value is still wrong, file the county Board of Equalization appeal form with the County Commissioners office by the end of business on the fourth Monday of June, with comparable sales that closed before January 1 and any record errors documented. In Kootenai County that filing goes to the Commissioners office, phone (208) 446-1600, and emailed forms are not accepted. In Bonner County it goes to the Commissioner Office at 1500 Hwy 2, Suite 308, Sandpoint, by 5:00 p.m. that day, one form per parcel with a copy of your assessment notice, and faxed forms are not accepted. If the board rules against you, you have thirty days from mailing or pronouncement of its decision to appeal further, filed with the county auditor."
      },
      {
        "q": "What is the deadline to appeal a property tax assessment in Idaho?",
        "a": "For the main property roll, the deadline is the end of the county normal business hours on the fourth Monday of June, under Idaho Code 63-501A. For the next cycle that date is Monday, June 28, 2027. Bonner County states its close as 5:00 p.m. that day. For the subsequent roll the deadline is the fourth Monday of November, and for the missed roll it is before the board of equalization adjourns at its January meeting. The thirty day clock people often hear about belongs only to the next level, appealing the board decision under Idaho Code 63-511. It is not the deadline for the first appeal."
      },
      {
        "q": "Does talking to the assessor count as filing an appeal?",
        "a": "No. Talking to the assessor is an informal review, and it is worth doing first because errors in square footage, condition, or features can be corrected without a hearing. But Kootenai County states it plainly on its Appeal Process page, checked November 1, 2026: contacting the Assessor Office is not an actual step in filing an appeal, only contacting the Assessor Office does not preserve your right to appeal, and it does not actually start the appeal process. Your appeal exists only when the county form is filed with the Commissioners office by the fourth Monday of June."
      },
      {
        "q": "What evidence do I need to appeal my property tax assessment in Idaho?",
        "a": "You need market evidence that the assessed value is not market value as of January 1. The strongest evidence is comparable sales that closed before January 1 of the assessment year, because both Kootenai and Bonner County state that sales after that date cannot be considered for the current year value. Factual errors in the county own record also matter, such as wrong square footage, condition, or features. A comparative market analysis or an independent appraisal can help organize that evidence. The assessor value is presumed correct, so the burden of proof is on you as the owner. Bonner County states the standard as clear and convincing evidence that you are entitled to the relief claimed."
      },
      {
        "q": "Do I still have to pay my taxes while I appeal?",
        "a": "Yes. Idaho Code 63-511, subsection (1), checked November 1, 2026, says nothing in that section shall be construed so as to suspend the payment of property taxes pending an appeal of a board of equalization decision. Filing an appeal at the county level, or taking the board decision to the Idaho Board of Tax Appeals or district court, does not pause your tax due dates. Pay on the normal schedule while the appeal runs."
      }
    ]
  },
  "buying-manufactured-home-on-land-north-idaho": {
    "slug": "buying-manufactured-home-on-land-north-idaho",
    "title": "Buying a Manufactured Home on Land in North Idaho",
    "excerpt": "Whether you own the land drives the title, the loan, and the tax treatment. Idaho Code 63-304 is the switch: running gear removed, permanently affixed, and a recorded Statement of Intent. Chattel versus mortgage, FHA Title I versus Title II, and the aquifer septic check.",
    "category": "Buyer Resources",
    "date": "November 2, 2026",
    "publishedIso": "2026-11-02T00:00:00-08:00",
    "modifiedIso": "2026-11-02T00:00:00-08:00",
    "headings": [
      "First Check: The June 15, 1976 Line",
      "Chattel Versus Mortgage: Why the Loan Type Matters",
      "Idaho's Switch: The Statement of Intent Under 63-304",
      "The Switch Is Sticky: Reversal Under 63-305",
      "How Idaho Taxes Follow the Same Paper",
      "FHA Has Two Doors, and They Are Not Interchangeable",
      "The Land Checks, Including the Aquifer Trap",
      "Manufactured, Modular, and Mobile Are Three Different Things"
    ],
    "paragraphs": [
      "With a manufactured home, the land question decides almost everything else. Whether you own the land under the home drives how the home is titled, which loan you can get, what that loan costs, and how Idaho taxes the home. Idaho gives the owner a specific legal switch, a recorded Statement of Intent under Idaho Code 63-304, and flipping that switch is what lets assessors and lenders treat the home like any other site-built residence.",
      "Short answer: buy the land and the title paper together, or expect a different and more expensive loan. The Consumer Financial Protection Bureau put it plainly in its manufactured housing finance report, May 2021, on 2019 data, checked November 2, 2026: whether the homeowner owns the underlying land plays a key role in whether the manufactured home is titled as personal or real property. A home on owned land, permanently affixed, can often be titled as real property and financed with a mortgage. A home on leased land, a rented lot in a park or community, is usually personal property, and the loan is usually a chattel loan, secured by the home but not the land.",
      "This guide sits alongside the guide to buying land in North Idaho and the homestead exemption guide , because a manufactured home on land is both purchases at once. The land checks in that guide still apply. What is different here is the home itself: its build date, its title, and the one recorded form that changes how Idaho and lenders treat it.",
      "The federal manufactured home construction and safety standards, the HUD Code, took effect June 15, 1976, and every manufactured home produced since then must meet them. Each section of the home carries a HUD certification label, and the data plate inside the home records its details, including the build date. Homes built before that date are mobile homes in the strict sense: built to no uniform code, and generally outside FHA, VA, Fannie Mae, and Freddie Mac mortgage programs.",
      "So the first check on any used home is not the kitchen. It is the build date, the HUD label on each section, and the data plate. A missing label or a pre-1976 date does not make a home unlivable. It makes the financing menu much shorter, and you want to know that before you write an offer, not after the lender finds it.",
      "About 42 percent of manufactured home purchase loans are chattel loans, per the CFPB report above. Compared with mortgages, the CFPB found, chattel loans carry higher interest rates, shorter terms, lower loan amounts, higher denial rates, and fewer consumer protections, and they are rarely refinanced: less than 4 percent of chattel originations were for refinances. The chattel market is also concentrated, with the top five lenders making nearly 75 percent of chattel loans."
    ],
    "faqs": [
      {
        "q": "Do you offer financing for manufactured homes in North Idaho?",
        "a": "No. Shirin Abplanalp is a licensed REALTOR, not a lender, and this site does not offer financing. What decides the financing is the structure of the purchase. A manufactured home on land you own or are buying, permanently affixed and declared as real property under Idaho Code 63-304, can be financed with a mortgage: conventional, FHA Title II, or another mortgage program, subject to lender approval. A home bought on its own, or on leased land, usually routes to a chattel loan or to FHA Title I. The useful step before an offer is to give a lender the build date, the HUD label information, the foundation facts, and the title status, and ask which loan type the home qualifies for."
      },
      {
        "q": "What is the difference between a chattel loan and a mortgage?",
        "a": "A mortgage is secured by both the home and the land together, and the home is titled as real property. A chattel loan is secured by the home only, and the home is titled as personal property. The Consumer Financial Protection Bureau, in its May 2021 report on 2019 data, found that around 42 percent of manufactured home purchase loans are chattel loans, and that chattel loans in general carry higher interest rates, shorter terms, lower loan amounts, higher denial rates, and fewer consumer protections than mortgages, and are rarely refinanced: less than 4 percent of chattel originations were for refinances. The top five lenders account for nearly 75 percent of chattel lending."
      },
      {
        "q": "Can I customize my mobile or modular home?",
        "a": "That question mixes three different kinds of factory-built housing, and the classification matters more than the customization. A manufactured home is built to the federal HUD Code on a permanent chassis, and every home built on or after June 15, 1976 must meet that code and carry a HUD certification label and a data plate. A modular home is built in sections to state and local building codes and is treated like site-built housing for most financing. A mobile home, in the strict sense, was built before June 15, 1976 to no uniform code, and is generally outside FHA, VA, Fannie Mae, and Freddie Mac mortgage programs. What customization a maker offers is a dealer and manufacturer question. Which loan and which title you can get depends on which of the three the home actually is."
      },
      {
        "q": "How does a manufactured home become real property in Idaho?",
        "a": "Under Idaho Code 63-304, checked November 2, 2026, three things must line up. The running gear is removed. The home becomes permanently affixed to a foundation on land the owner owns or is purchasing; leased land qualifies only when the financing follows Freddie Mac, Fannie Mae, USDA, or similar guidelines. And the owner records a Statement of Intent to Declare the manufactured home as real property with the county recorder in the county where the home sits, on the State Tax Commission form, with the certificate of origin or the original title attached. The assessor forwards the form and the title or certificate of origin to the Idaho Transportation Department, which cancels the vehicle style title. County assessors must then treat the home as any other site-built residence, and lending institutions may treat it as real property."
      },
      {
        "q": "The home is on a permanent foundation. Is it real property?",
        "a": "Not by itself. In Idaho the legal status comes from the recorded Statement of Intent under Idaho Code 63-304 and the cancelled title, not from concrete alone. A home can sit on a permanent foundation and still be titled as personal property if no Statement of Intent was ever recorded. That is the common used home trap. Before you assume mortgage financing will work, check the county records for a recorded Statement of Intent and ask the title company to confirm the status of the home in writing."
      },
      {
        "q": "Can I get the homeowner exemption on a manufactured home?",
        "a": "Yes, if you own the home and occupy it as your primary residence. The homeowner exemption is separate from the 63-304 declaration. It applies to the home and up to one acre of land, and it exempts the lesser of 50 percent of the assessed value or $125,000, under Idaho Code 63-602G. You apply with your county assessor. The declaration decides whether the home is taxed as real or personal property, assessed at market value as of January 1 either way. The exemption is a separate application, and owning the land is not what creates it: occupying the home as your primary residence is."
      }
    ]
  },
  "hoa-north-idaho-subdivisions-fees-rules-what-to-check": {
    "slug": "hoa-north-idaho-subdivisions-fees-rules-what-to-check",
    "title": "HOAs in North Idaho Subdivisions: Fees, Rules, and What to Check Before You Buy",
    "excerpt": "Idaho has no standard HOA fee and no statewide resale packet. The checkable rights instead: a free statement of the seller's account within five business days that binds the HOA, a January 1 fee disclosure that caps the year, and transfer fees only where the CC&Rs allow them.",
    "category": "Buyer Resources",
    "date": "November 3, 2026",
    "publishedIso": "2026-11-03T00:00:00-08:00",
    "modifiedIso": "2026-11-03T00:00:00-08:00",
    "headings": [
      "What HOA Fees Usually Cover",
      "The Buyer’s Key Document: Free, Fast, and Binding",
      "Transfer Fees and the January 1 Disclosure That Caps the Year",
      "How Assessments Are Set, and Why There Is No Dues Cap",
      "Fines Require Due Process",
      "The Governance Floor Every Idaho HOA Sits On",
      "Renting and Accessory Dwelling Units: A Separate, Private Layer",
      "New Subdivisions: Developer Control Has Deadlines, With a Date Limit"
    ],
    "paragraphs": [
      "Idaho has no standard HOA fee and no statewide resale packet. What a buyer gets instead is a set of statutory rights under the Homeowner’s Association Act, Idaho Code Title 55, Chapter 32, that make the subdivision’s own documents checkable before closing: a free statement of the seller’s assessment account within five business days that binds the association, a January 1 fee disclosure that caps that year’s fees, and a transfer fee that is void unless the CC&Rs expressly authorize it. In Idaho the documents, not a state schedule, set the fees and the rules, so the check itself is the headline.",
      "Short answer: do not ask what HOAs charge in North Idaho in general, because Idaho law does not set that number and no primary source publishes one. Ask what this subdivision’s documents say, and use the rights the Homeowner’s Association Act gives you to verify them before closing. The Act, Title 55, Chapter 32, sections 55-3201 to 55-3213, checked November 3, 2026 on the Idaho Legislature site, governs Idaho HOAs. It was created in 2022 and amended since. Older guides that cite sections 55-115 and 55-116 are describing rules that now live in Chapter 32, principally sections 55-3205 and 55-3206, so cite Chapter 32 when you check.",
      "This guide pairs with the new construction guide for buyers in brand new subdivisions, and with the short term rental rules guide , because HOA covenants are a private layer that sits on top of the city and county rules that guide covers. Nothing in the state law limiting local rental permits removed HOA covenants. Keep those two layers separate as you read.",
      "The only spending purpose the Act itself names is maintenance of common areas the HOA owns and maintains, under section 55-3207. Everything beyond that is set by the subdivision’s governing documents. In practice, the governing documents typically assign the HOA common area landscaping and upkeep, private roads and snow removal, common area insurance, amenities the subdivision offers, and reserve funding for future common area work.",
      "Read that list as what documents usually assign, never as an Idaho standard, and attach no dollar figure to it. This guide publishes no typical North Idaho HOA fee, no average, and no range, on purpose: no primary source publishes a median or average fee for North Idaho subdivisions, and aggregator ranges mix condos, townhomes, and single family subdivisions into one number that describes none of them. The honest figure for any home is the dues amount in that subdivision’s own current fee disclosure and financial disclosure, which the next sections show you how to get.",
      "Under section 55-3205(1), checked November 3, 2026, on written request by a member or the member’s agent, the HOA must provide a statement of the member’s assessment account within five business days. The statement must show all outstanding assessments, charges, and fees, including any transfer fee, late fees, and interest, and it must state the amount of any transfer fee that may be charged on a sale. The HOA is bound by the amounts in the statement."
    ],
    "faqs": [
      {
        "q": "What Do HOA Fees Usually Cover?",
        "a": "There is no Idaho standard list and no standard amount. The only spending purpose the Homeowner’s Association Act itself names is maintenance of common areas the HOA owns and maintains, under Idaho Code 55-3207. Beyond that, what dues cover is set by each subdivision’s governing documents. The governing documents typically assign the HOA common area landscaping and upkeep, private roads and snow removal, common area insurance, amenities the subdivision offers, and reserve funding for future common area work. Read that list as what the documents usually assign, not as an Idaho rule, and confirm it in the specific subdivision’s CC&Rs, bylaws, and current financial disclosure before you buy. This guide publishes no typical North Idaho fee amount, because no primary source publishes a median or average HOA fee for North Idaho subdivisions."
      },
      {
        "q": "What are HOAs like in Post Falls and Coeur d’Alene subdivisions?",
        "a": "Most newer subdivisions in Post Falls and Coeur d’Alene have an HOA, and the practical experience varies by subdivision because the governing documents vary. What does not vary is the Idaho floor under all of them: the Homeowner’s Association Act, Idaho Code Title 55, Chapter 32, checked November 3, 2026. Under that Act a buyer can get a free statement of the seller’s assessment account within five business days that binds the HOA, the year’s fees are capped by the January 1 fee disclosure, a transfer fee is allowed only if the CC&Rs expressly authorize it, and fines require thirty days written notice and a majority board vote. Two subdivisions a mile apart can have very different dues, rules, and reserves. The documents for the specific lot are the answer, not the city name."
      },
      {
        "q": "Can an HOA charge a transfer fee in Idaho?",
        "a": "Only if the authority to charge it is expressly stated in the declaration of covenants, conditions, and restrictions, under Idaho Code 55-3205(2), checked November 3, 2026. Only the HOA itself may charge the fee, and no portion of it may go to a third party, including a board member or the HOA’s manager or agent. The amount of any transfer fee must also appear in the seller’s statement of assessment account under 55-3205(1), and fees for a calendar year may not exceed the amounts in that year’s January 1 fee disclosure, with no surcharge or additional transfer fees added. If the CC&Rs do not expressly authorize a transfer fee, the HOA may not charge one."
      },
      {
        "q": "How do I find out what a seller owes the HOA before closing?",
        "a": "Ask for the statement of the seller’s assessment account under Idaho Code 55-3205(1), checked November 3, 2026. On written request by the member or the member’s agent, the HOA must provide it within five business days. It must show all outstanding assessments, charges, and fees, including any transfer fee, late fees, and interest, and the amount of any transfer fee on a sale. The HOA is bound by the amounts in the statement, and no fee may be charged for providing it. Charging a fee for the statement is a violation of the Idaho Consumer Protection Act. Idaho has no separate paid resale packet or estoppel certificate process; this free, binding statement is the Idaho mechanism."
      },
      {
        "q": "Can an Idaho HOA stop me from renting out my home?",
        "a": "It depends on when the restriction was adopted and when you bought. Under Idaho Code 55-3211, checked November 3, 2026, an HOA may not add, amend, or enforce a covenant that limits or prohibits renting a property, for any length of time, unless the affected owner expressly agreed in writing at the time of the addition or amendment. A rental restriction that already applied to the property when you acquired it remains enforceable. The same structure applies to accessory dwelling units under 55-3212. Keep the layers separate: the limits on city and county short term rental permits under Idaho Code 67-6539 are a public layer and did not remove private HOA covenants, which are a separate layer."
      },
      {
        "q": "What should I check before buying in a North Idaho subdivision with an HOA?",
        "a": "Check seven things, in this order. The recorded CC&Rs, bylaws, and current rules for the specific lot. The seller’s statement of account under Idaho Code 55-3205(1), which is free, due within five business days, and binding on the HOA. The current January 1 fee disclosure under 55-3205(2), because the year’s fees may not exceed it and any transfer fee must be authorized in the CC&Rs. The latest reconciled annual financial disclosure, due within sixty days of the close of the fiscal year, and an updated disclosure on request within ten business days. Recent meeting minutes, which must be kept for at least ten years, for planned special assessments, reserve projects, or rule changes. The rental and accessory dwelling unit clauses exactly as recorded, and whether they applied when the seller acquired the property. And for a new subdivision, whether the HOA was formed after July 1, 2025, and where it sits against the developer handover milestones in 55-3204A."
      }
    ]
  },
  "idaho-property-tax-relief-circuit-breaker-exemptions": {
    "slug": "idaho-property-tax-relief-circuit-breaker-exemptions",
    "title": "Idaho Property Tax Relief: The Circuit Breaker, Exemptions, and Programs That Lower the Bill",
    "excerpt": "Relief is three separate levers, not one program. For 2027 the Circuit Breaker pays $250 to $1,500 on 2026 income of $40,030 or less, the veterans benefit pays up to $1,500 with no income limit, and deferral only postpones the tax, with interest.",
    "category": "Buyer Resources",
    "date": "November 12, 2026",
    "publishedIso": "2026-11-12T00:00:00-08:00",
    "modifiedIso": "2026-11-12T00:00:00-08:00",
    "headings": [
      "The Levers, Side by Side",
      "First Lever: The Homeowner's Exemption Lowers Value First",
      "Second Lever: The Circuit Breaker Pays $250 to $1,500 of What Remains",
      "The Home Value Cap, and Why No North Idaho Dollar Cap Exists Yet",
      "The Veterans Benefit: Up to $1,500, With No Income Limit",
      "Third Lever: Deferral Postpones the Tax. It Is a Loan, Not a Reduction",
      "What None of These Programs Touch: Fees",
      "Own a North Idaho Home? Check Every Lever Before the 2027 Window Opens."
    ],
    "paragraphs": [
      "Idaho relief is not one program, and the one most people mean, the Circuit Breaker, is not automatic. For 2027 it pays $250 to $1,500 of the tax that remains after the homeowner's exemption, for qualified homeowners who apply between January 1 and April 15, 2027. A separate veterans benefit pays up to $1,500 with no income limit, and deferral only postpones the tax, with interest.",
      "This guide is the relief companion to the homestead exemption guide , the North Idaho property taxes county comparison , and the property tax assessment appeal guide . The exemption guide explains exemption mechanics in full. This one states only how the exemption interacts with the application programs, then covers each program on its own terms.",
      "Read the table by row. The order matters: the exemption acts first, on value. The reduction and veterans programs act second, on the tax the exemption leaves behind. Deferral acts last and changes only when the tax is paid, never how much is owed in the end.",
      "All 2027 figures checked November 12, 2026 against the Idaho State Tax Commission program pages and 2027 guides cited in the Sources section below.",
      "The exemption, under Idaho Code 63-602G, exempts the lesser of 50 percent of assessed value or $125,000, on the home and up to one acre of land, from property taxation. The Tax Commission's homeowner's exemption page, rechecked November 12, 2026, puts the same rule plainly: it exempts 50 percent of the value of the home and up to one acre, maximum $125,000, you apply with your county assessor, and once approved it lasts until ownership changes or you no longer use the home as your primary residence. Manufactured homes are included.",
      "The interplay is the point of this section, and it is simple. The exemption lowers taxable value first. Every program below then works on what is left, and every one of them requires that the property already have a current homeowner's exemption. A buyer who never files the exemption application after closing is not just missing the exemption itself; they have also closed the door to the Circuit Breaker, the veterans benefit, and deferral for that property. Exemption mechanics, including the current application timing rule, are covered in full in the homestead exemption guide and are not restated here."
    ],
    "faqs": [
      {
        "q": "What is Idaho's Circuit Breaker property tax program?",
        "a": "The Circuit Breaker is the common name for Idaho's Property Tax Reduction program, in Idaho Code Title 63, Chapter 7. It could reduce the property taxes on your home and up to one acre of land by $250 to $1,500, and never by more than your actual property taxes. For the 2027 program, checked November 12, 2026 on the Idaho State Tax Commission's page, you must meet an income test and a status test and own and live in the home as your primary residence, with a current homeowner's exemption. You must apply and qualify every year, between January 1 and April 15, 2027, and an approved benefit appears on your December 2027 property tax bill."
      },
      {
        "q": "What is the income limit for Idaho property tax reduction in 2027?",
        "a": "For the 2027 program, your total 2026 income, after deducting medical expenses, must have been $40,030 or less. That is the Idaho State Tax Commission's published 2027 figure, rechecked November 12, 2026. In the Commission's 2027 income brackets, 2026 income of $0 to $16,110 allows the maximum reduction of $1,500, and the top bracket, $39,331 to $40,030, allows $250. Program income is broader than taxable income: it counts income reported to you and your spouse, including nontaxable income such as Social Security and pensions, minus the deductions the program guide allows. The older $39,130 figure belongs to the closed 2026 program and is not the current limit."
      },
      {
        "q": "Is the Circuit Breaker the same as the homeowner's exemption?",
        "a": "No. The homeowner's exemption, under Idaho Code 63-602G, exempts the lesser of 50 percent of assessed value or $125,000 on your home and up to one acre from property taxation, and it applies to every owner-occupant who files once with the county assessor. The Circuit Breaker works after that: it reduces the tax that remains, by $250 to $1,500, only for homeowners who meet its income and status tests and apply every year. A current homeowner's exemption is a precondition for the Circuit Breaker, the veterans benefit, and deferral. Having the exemption alone does not enroll you in any of them."
      },
      {
        "q": "What happens if my home is worth too much for the Circuit Breaker?",
        "a": "Under Idaho Code 63-705(2), checked November 12, 2026, if your home's current year assessed value exceeds the greater of $400,000 or 200 percent of the median assessed value of all homes in your county receiving the homestead exemption, you are referred instead to the Property Tax Deferral program. Counties report their median to the Tax Commission by the first Monday in June, so the 2027 dollar cap for Kootenai or Bonner County will be calculated in June 2027 and cannot be stated in November 2026. The cap does not apply to a veteran with a 100 percent service-connected disability or an individual unemployability rating paid at the 100 percent rate."
      },
      {
        "q": "What is Idaho's property tax deferral program?",
        "a": "Deferral postpones your property taxes. It does not reduce them. The state pays the county directly, the deferral does not appear on your property tax bill, and the deferred taxes plus interest become a lien that must be repaid to the state, including when the property is sold or transferred or no longer qualifies for the homeowner's exemption. For 2027, checked November 12, 2026 on the Tax Commission's deferral page and its 2027 brochure, total 2026 income must be $63,400 or less, you must meet one of the same qualifying status categories as of January 1, 2027, the home must not have a reverse mortgage or a home equity line of credit, and you must apply and qualify every year between January 1 and September 7, 2027."
      },
      {
        "q": "Is there a property tax benefit for disabled veterans in Idaho?",
        "a": "Yes. A separate Property Tax Benefit for Disabled Veterans could reduce the property taxes on your home and up to one acre of land by as much as $1,500, and it has no income limit. For 2027, checked November 12, 2026, you must be recognized by the VA as 100 percent service-connected disabled, or receiving 100 percent compensation due to individual unemployability, as of January 1, 2027, and own and live in the Idaho home as your primary residence before April 15, 2027, with a current homeowner's exemption. A current VA letter confirming the rating is required. Apply between January 1 and April 15, 2027, except that veterans whose disability is permanent and total do not need to reapply, because the benefit renews automatically. A surviving spouse can use a granted benefit, but it is not transferable to a new property after the veteran's death."
      }
    ]
  },
  "radon-north-idaho-testing-costs-mitigation": {
    "slug": "radon-north-idaho-testing-costs-mitigation",
    "title": "Radon in North Idaho: What Buyers Should Test, What It Costs, and How Mitigation Works",
    "excerpt": "Kootenai, Bonner, and Boundary Counties are EPA Zone 1, and about 2 in 5 tested Idaho homes came back above 4.0 pCi/L. A zone is not a result: testing can be free through Idaho DHW when kits are in stock, and professional mitigation runs $1,500 to $3,500.",
    "category": "Buyer Resources",
    "date": "November 11, 2026",
    "publishedIso": "2026-11-11T00:00:00-08:00",
    "modifiedIso": "2026-11-11T00:00:00-08:00",
    "headings": [
      "What Radon Is, and Why It Matters",
      "Zone 1 Ground, and What a Zone Cannot Tell You",
      "What the Numbers Mean: The Action Ladder",
      "How to Test, and How a Purchase Test Differs",
      "What Testing Costs in Idaho: Free First",
      "How Mitigation Works, and What It Costs",
      "Building Codes, New Homes, and Renters",
      "Buying in North Idaho? Put a Radon Test in the Inspection Window."
    ],
    "paragraphs": [
      "Kootenai, Bonner, and Boundary Counties sit in EPA Zone 1, the highest potential category, and about 2 in 5 tested Idaho homes came back above the action level of 4.0 pCi/L. A zone is not a result for any one house. Testing can be free, and the standard fix is a proven pipe and fan system.",
      "Short answer: test the home. North Idaho sits on Zone 1 ground, and the state test record backs the map up, but neither one can tell you the level inside a specific house. The Idaho Department of Health and Welfare (DHW) radon page, rechecked November 11, 2026, gives buyers one clear instruction: ask for a radon test during the home inspection, and if levels are high, negotiate to have a mitigation system installed. Testing through DHW can be free for Idaho residents when kits are in stock, and the standard mitigation system is a sealed pipe and fan that vents soil gas above the roof. High potential, cheap certainty, solvable problem. That is the whole shape of radon in North Idaho.",
      "Radon has not appeared on this site before, so this guide stands on its own. Buyers who are building their full pre-purchase check list can pair it with the Idaho homeowners insurance guide , which covers wildfire, flood, and earthquake coverage — the other quiet line items that surprise people after closing.",
      "Radon is a gas you cannot see, smell, or taste. It comes from the natural breakdown of uranium in soil and rocks, and it enters a home through small cracks in floors and walls and around pipes, per the DHW radon page. Breathing high levels over time increases lung cancer risk. Radon is the second leading cause of lung cancer in the United States, the number one cause among non-smokers, and is responsible for approximately 21,000 lung cancer deaths annually, per DHW.",
      "DHW puts one reading in terms people can picture: a radon reading of 4 pCi/L, the EPA action level, is equivalent to smoking 8 cigarettes daily. That comparison is a reason to test, not a reason to panic. Levels are measured, and measured levels can be lowered.",
      "The EPA Map of Radon Zones, checked November 11, 2026, defines the categories: Zone 1 is highest potential, with a predicted average indoor radon screening level greater than 4 pCi/L; Zone 2 is moderate, at 2 to 4 pCi/L; and Zone 3 is low, at less than 2 pCi/L. On the EPA map for Idaho, also checked November 11, 2026, Kootenai County, Bonner County, and Boundary County are each Zone 1."
    ],
    "faqs": [
      {
        "q": "Should I test for radon when buying a home in North Idaho?",
        "a": "Yes. Kootenai, Bonner, and Boundary Counties are EPA Zone 1, the highest potential category, and the Idaho Department of Health and Welfare gives buyers direct guidance: ask for a radon test during the home inspection, and if levels are high, negotiate to have a mitigation system installed. For a real estate transaction, EPA protocol is a minimum 48 hour test under closed house conditions, with windows and exterior doors closed, except for normal entry and exit, for 12 hours before and during the test, placed in the lowest level that could be used regularly, and ideally run by a certified third party tester rather than either party to the sale."
      },
      {
        "q": "What radon level requires action?",
        "a": "The EPA recommends taking action at 4.0 pCi/L or higher, usually by installing a mitigation system. Even below that, the EPA suggests considering fixing a home between 2.0 and 4.0 pCi/L, especially if anyone in the home is at higher risk. In the Idaho Department of Health and Welfare action table, 0.4 to 1.3 pCi/L is the average indoor range, with retesting every 2 years; 2.0 to 3.9 means consider a long term test and consider fixing; and 4.0 and higher means fix the home."
      },
      {
        "q": "How much does radon testing cost in Idaho?",
        "a": "Testing can cost nothing. The Idaho Department of Health and Welfare offers Idaho residents a free test, one test every two years, if in stock, checked November 11, 2026, plus a discounted kit through its Air Chek link, kits at hardware and home improvement stores, and free kit lending through the Idaho Radon Library Lending Program at participating public libraries. This guide publishes no professional testing fee, because no primary source checked for this article publishes one for Idaho. A certified tester fee is a quote question; certified testers are listed through the National Radon Proficiency Program and the National Radon Safety Board."
      },
      {
        "q": "How much does radon mitigation cost?",
        "a": "The Idaho Department of Health and Welfare publishes the Idaho ranges, checked November 11, 2026: professional installation typically costs $1,500 to $3,500, do it yourself systems cost $300 to $600 in parts, and radon resistant features in a new home cost $300 to $500 and are easiest to install during construction. DHW notes that costs vary by home. This guide uses only those Idaho published ranges and no national aggregator figures."
      },
      {
        "q": "How does a radon mitigation system work?",
        "a": "The standard system is sub-slab depressurization, also called soil suction: a sealed pipe and a continuously running fan pull soil gas from beneath the slab and vent it above the roof, so the gas never enters the living space. The EPA Consumer Guide to Radon Reduction calls active subslab suction the most common and usually the most reliable method, and says some radon reduction systems can reduce radon levels by up to 99 percent. After installation, retest no sooner than 24 hours after the system starts and within 30 days, then retest at least every two years, and the fan should never be turned off."
      },
      {
        "q": "Is radon a problem in Kootenai County?",
        "a": "Kootenai County is EPA Zone 1, which means highest potential: a predicted average indoor radon screening level greater than 4 pCi/L. Statewide, the Idaho Department of Health and Welfare reports that about 2 out of 5 homes tested in Idaho have radon levels above 4.0 pCi/L, and high levels have been found in every Idaho county. That is a share of tested homes, not a prediction for any one house. EPA guidance is explicit that its zone map should not be used to decide whether a specific home should be tested, because levels vary house to house. The only way to know the level in a Kootenai County home is to test that home."
      }
    ]
  },
  "new-construction-vs-resale-north-idaho-better-value": {
    "slug": "new-construction-vs-resale-north-idaho-better-value",
    "title": "New Construction vs. Resale in North Idaho: Where Are Buyers Finding Better Value?",
    "excerpt": "Neither side wins in general. Crown Reserve starts at $416,950 and Thayer Farms North plans at $459,900, against medians of $539,900 in Post Falls and $551,000 in Rathdrum. Finished price vs. finished price is the comparison that counts.",
    "category": "Buyer Resources",
    "date": "November 9, 2026",
    "publishedIso": "2026-11-09T00:00:00-08:00",
    "modifiedIso": "2026-11-09T00:00:00-08:00",
    "headings": [
      "Finished Price vs. Finished Price Is the Only Honest Comparison",
      "On Running Costs, the Real Edge Is New Systems, Not a Code Jump",
      "Will a New Home Save a Lot on Utilities? In Idaho, Check the Code First",
      "Cash After Closing: Where the Two Sides Trade Places",
      "Warranties and Incentives: Both Are Paper, So Read the Paper",
      "How to Run the Comparison on a Real Pair of Homes",
      "Bring the Pair. Run the Worksheet."
    ],
    "paragraphs": [
      "Neither side wins in general, and any guide that picks a winner without naming a specific pair of homes is selling, not comparing. Value is decided home by home, at the finished price, over the first years of ownership. On November 9, 2026, Lennar’s own site listed Crown Reserve in Post Falls at $416,950 to $492,950, and Monogram’s own site listed its lowest Thayer Farms North plan in Rathdrum, the Sheridan, starting at $459,900. Against those starting points, Homes.com put the median sale price over the last 12 months at $539,900 in Post Falls, up 6%, and $551,000 in Rathdrum, up 9%, checked the same day. A starting price is not a finished price, and a median is not a specific home. The work below is the comparison that actually counts: finished price against finished price, the age of the systems, the cash needed after closing, and the warranty and incentives in writing.",
      "Start with what changed since this site last published these numbers, because honest comparisons date their figures. In October 2026 this site published Post Falls and Rathdrum median sale prices of $525,000 and $520,000 from Homes.com. Checked again on November 9, 2026, Homes.com’s last 12 months figures are $539,900 for Post Falls and $551,000 for Rathdrum. The window rolled forward and the medians moved. This guide uses the November 9 figures, dated, and does not blend them with the older ones. The Crown Reserve starting point moved too: Homes.com listings in October showed Crown Reserve from $429,950, while Lennar’s own community page on November 9 lists the range at $416,950 to $492,950. The builder’s own site is the source used here.",
      "This guide extends New Construction in North Idaho: Builders, Costs, and Process , which covers the builders, the permit steps, and the build process — and if you want to compare live subdivisions, builders, and move-in specs right now, start with our hub for new construction homes for sale in Post Falls, Idaho . It is built from published data and this site’s published figures only. It adds no firsthand anecdotes about specific buyers choosing new over resale, because no notes from Shirin were on file for this article when it was built, and none have been invented. For the surrounding context, see the HOA guide , the homeowners insurance guide , and the flagship city comparison .",
      "Table built November 9, 2026 from the sources in Sources and Scope below. A starting price and a median sale price are different kinds of figures. Do not subtract one from the other or call the difference savings. The comparison that counts is the finished price of a specific new home against the price of a specific resale home.",
      "A starting price is a base plan on a standard lot, before lot premiums, options, and upgrades. At Crown Reserve, Lennar’s page checked November 9, 2026 lists the Willow plan, 3 bed, 2 bath, 1,526 square feet, starting at $439,950, inside a community range of $416,950 to $492,950. At Thayer Farms North, Monogram’s site the same day lists the Sheridan starting at $459,900, the Lexington at $519,900, the Amarillo at $539,900, and the Kensington at $559,900, with shop lots in the same community listed starting at $539,999. Plan choice alone moves the Thayer Farms North price by $100,000 before a lot premium or a single upgrade is added.",
      "Why finishes move the price so much is documented nationally. The National Association of Home Builders 2024 Construction Cost Survey puts interior finishes at 24.1% of construction cost, the largest single stage, ahead of major systems rough-ins at 19.2% and framing at 16.6%. Average construction cost in that survey was $428,215, about $162 per finished square foot, and construction was 64.4% of the average final sales price of $665,298. Those are national figures that explain how a price is assembled. They are not a North Idaho bid, an estimate, or an average for a local home, and this guide never uses them that way. The point they prove is narrow and useful: after the lot, your design selections are the decision most likely to move a new home’s finished price, so a buyer comparing on the starting price is comparing on the one number that is guaranteed to change."
    ],
    "faqs": [
      {
        "q": "Is new construction cheaper than resale in North Idaho?",
        "a": "Not on the evidence checked November 9, 2026, and not in general. A starting price sits below a median only until the finished price is assembled. Lennar’s own Crown Reserve page in Post Falls listed a community range of $416,950 to $492,950, with the Willow plan starting at $439,950, and Monogram’s own site listed its lowest Thayer Farms North plan, the Sheridan, starting at $459,900. The Homes.com median sale prices checked the same day were $539,900 in Post Falls and $551,000 in Rathdrum over the last 12 months. Those are different kinds of figures: a starting price is a base plan on a standard lot before lot premiums, options, and upgrades, and a median is the middle of homes that sold. Never subtract one from the other to claim savings. Compare the finished price of a specific new home with the price of a specific resale home."
      },
      {
        "q": "What does a new home not come with that a resale home usually has?",
        "a": "It depends on the builder contract for that specific home, so confirm each item in writing before you sign: landscaping (front only or full yard), fencing, refrigerator and washer and dryer, window coverings, garage door openers, and the lot premium for the specific lot. A resale home usually includes established landscaping, fencing, and appliances that convey, but that is also a per home check from the listing, not a guarantee. Neither list is universal. On the resale side, confirm from the listing and the inspection the age of the roof, furnace or heat pump, air conditioning, and water heater, what appliances convey, and which condition items the seller will or will not address. HOA dues and what they cover belong on both sides of the checklist."
      },
      {
        "q": "Will a new home save me a lot on utilities?",
        "a": "No published Idaho-specific percentage supports a large savings claim, and this guide publishes none. Idaho Code adopts the 2018 Idaho energy conservation code, as amended, not the 2021 or 2024 IECC. The U.S. Department of Energy Building Energy Codes Program lists Idaho’s current residential code as the 2018 IECC with state amendments, effective January 1, 2021, and rates its equivalent code as the 2009 IECC, because its analysis puts the amendments’ efficiency impact at minus 19.9% versus the model 2018 code (checked November 9, 2026). The honest claim for a new home is narrower: new systems and a new envelope, built to current Idaho code, starting at year zero. For a specific comparison, ask for the resale home’s utility history and the builder’s energy package and any HERS rating for the new home, rather than relying on a percentage."
      },
      {
        "q": "What warranty do I get with a new construction home?",
        "a": "Whatever the builder’s contract for that specific home says. Warranty coverage, duration, and who services the warranty are set by each builder contract and are not standard across builders, a scope rule this site’s October 27, 2026 new construction guide states plainly and this guide keeps. Do not assume a common industry pattern, often described as 1 year workmanship, 2 years systems, and 10 years structural, is a promise from any specific North Idaho builder or an Idaho rule. Get the coverage, the duration for each part, the claim process, and who performs the work in writing before you sign. On the resale side there is no builder warranty: your protection is the inspection and what you negotiate, and a home warranty service contract, if you want one, is an optional purchased contract, not coverage a resale home comes with."
      },
      {
        "q": "Are builder incentives worth it?",
        "a": "Only after you verify the current offer, its terms, and its expiration with the builder, and compare it on total cost. Checked November 9, 2026 on the builders’ own sites: Lennar’s Crown Reserve page invites buyers to ask about promotions through Lennar Mortgage but publishes no incentive amount or expiration date for Crown Reserve in the page checked, and Monogram’s site lists a $5,000 Monogram Match toward a new home in Cedar Park, Crown Reserve, and University Place, terms apply, with no expiration date published in the listing checked and Thayer Farms North not named among those communities. An offer tied to a preferred or affiliated lender must be compared against other lender offers on rate, buydown cost, lender fees, and price together, never on the headline rate alone. The benchmark to compare against is the Freddie Mac average of 7.18% for a 30 year fixed loan as of November 5, 2026, for conventional conforming purchase loans with 20% down and excellent credit. No incentive in this guide is guaranteed to still be available."
      }
    ]
  },
  "are-north-idaho-home-prices-falling": {
    "slug": "are-north-idaho-home-prices-falling",
    "title": "Are North Idaho Home Prices Falling? Why National Headlines Don't Tell the Whole Story",
    "excerpt": "National asking prices fell 2.2%, national sold prices rose 1.3%, and prices fell after inflation. Locally, Kootenai County sold prices were up 4.3% year to date. Four measures, kept separate.",
    "category": "Market Updates",
    "date": "November 8, 2026",
    "publishedIso": "2026-11-08T00:00:00-08:00",
    "modifiedIso": "2026-11-08T00:00:00-08:00",
    "headings": [
      "The Falling Number Is an Asking Price",
      "Sold Prices Nationally Are Still Rising, Slowly",
      "In Real Terms, Prices Are Falling. Here Is the Math",
      "Locally, the Latest Sold Prices Are Up, Not Down",
      "Why a Price Statistic Can Jump When No Home Changed Value",
      "A Zillow Number Is a Third Kind of Thing Entirely",
      "Falling, Rising, or Just Mislabeled?"
    ],
    "paragraphs": [
      "Start with the rule this whole guide follows, because it is the rule the headlines break. List price, sold median, repeat sales index, and modeled typical value are four different instruments. No sentence here subtracts one from another, ranks them, or calls the difference between them a gain or a loss. Every figure carries its measure, its geography, and its date window, every time. A draft that said flatly that prices are falling, or flatly that they are not, would be wrong both ways.",
      "This guide is built from published data and this site published figures only. It adds no firsthand anecdotes about specific listings, price cuts, or seller decisions, because no notes from Shirin were on file for this article when it was built, and none have been invented. For the local baseline behind this piece, see the North Idaho housing market update , Are North Idaho Homebuyers Pulling Back? , and the flagship city comparison .",
      "Table built November 8, 2026 from the sources in Sources and Scope below. These rows are different instruments measuring different things in different places over different windows. Read each row on its own terms. Do not subtract one row from another or treat the gap between rows as a gain, a loss, or a discount.",
      "The softest national number, and the one most headlines quote, is the asking price. Realtor.com October 2026 Housing Report, published November 4, 2026 and checked November 8, 2026, puts the national median list price at $415,000, down 2.2% year over year, with active listings up 7.4%, new listings down 7.5%, homes under contract down 10.5%, and 20.5% of listings taking a price reduction in October, the highest October share since 2022.",
      "An asking price is what a seller hopes to get, set before the market answers. It can fall because sellers start lower, because the mix of homes listed shifts, or because reductions accumulate on homes that sat. All of that is real information about seller expectations nationally. None of it is a record of what homes closed for, in the nation or in North Idaho, and this guide never presents it as one.",
      "The closed record tells the opposite story, at a slow pace. National Association of REALTORS, Existing-Home Sales for September 2026, released October 13, 2026 and re-confirmed at nar.realtor on November 8, 2026: the median existing home price for all housing types was $417,500, up 1.3% from $412,300 in September 2025, the 39th consecutive month of year over year price gains and the highest September median NAR has recorded. The single family median was $422,700, up 1.2%. Sales ran at a 3.99 million seasonally adjusted annual rate, up 1.5% from August and down 2.2% year over year, with unsold inventory at 1.60 million, or 4.8 months of supply. The NAR October report is scheduled for November 12, 2026, after this build, so September is the latest NAR month available and is dated as such here."
    ],
    "faqs": [
      {
        "q": "Are home prices falling in North Idaho?",
        "a": "Not in the latest local sold price source on file. In Kootenai County, the median single family sale price year to date through September 2026 was $569,900, up 4.3% versus the same period in 2025, with 1,975 homes sold, up 4.0% (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026, checked November 8, 2026; the October snapshot had not been published at build time). The falling figure in the headlines is a different measure in a different place: nationally, the median list price was $415,000 in October 2026, down 2.2% year over year (Realtor.com). Asking prices nationally and sold prices in Kootenai County are not the same measure, and no local source on file shows a Kootenai County sold price decline. That is not a promise local prices will keep rising."
      },
      {
        "q": "Why do headlines say prices are dropping if the median is up?",
        "a": "Because three documented stories are being folded into one headline. First, national asking prices fell: median list $415,000, down 2.2% year over year in October 2026, with 20.5% of listings taking a price reduction (Realtor.com). Second, national sold prices rose slowly: median existing home price $417,500 in September 2026, up 1.3% year over year, the 39th consecutive month of gains (National Association of REALTORS, released October 13, 2026). Third, after inflation, national prices fell in real terms: the Case-Shiller National Index rose 2.1% year over year in August 2026 while consumer prices rose 3.4%, which S&P Dow Jones Indices calls the 15th consecutive month of real terms decline (released October 27, 2026). Each story is true about its own measure. A headline that does not name its measure is hiding which one it means."
      },
      {
        "q": "My home’s Zillow estimate went down. Did my home lose value?",
        "a": "Not necessarily, and an estimate movement alone does not prove it. The Zillow Home Value Index is a modeled estimate of a typical home’s value, not a median of homes that sold. For Kootenai County as a whole it stood at $606,179 as of September 2026, up 3.1% versus September 2025 (Zillow Research public data, as compiled at CDA Market Trends, checked November 8, 2026), at the same time the county median of homes that actually sold was $569,900 year to date. Those two figures measure different things and must never be compared as if they were the same measure or used to compute a gain or a drop. An individual home’s modeled estimate can move when the model, its inputs, or the mix around it changes. What your home would actually sell for is tested by recent closed sales of comparable homes nearby, not by an estimate moving on a screen."
      },
      {
        "q": "What should I actually watch to know where North Idaho prices are going?",
        "a": "Watch the local sold data, dated, from one source at a time: the Coeur d’Alene Regional REALTORS monthly snapshot for Kootenai County, which publishes the median sale price and homes sold year to date (through September 2026: $569,900, up 4.3%, and 1,975 sold, up 4.0%, data as of October 5, 2026). Read the year to date window, not a single month, because a thin month’s median or average can move with the mix of homes that happened to close: Windermere’s third quarter report attributes a sharp September jump in Kootenai County’s average sale price to a handful of high end sales and calls it unlikely to reflect an underlying trend, while the median rose much less on its comparison. Then check closed sales of homes comparable to yours. National list prices, national indexes, and a modeled typical value are context. None of them is a North Idaho sold price."
      }
    ]
  },
  "sell-before-holidays-or-wait-until-spring-north-idaho": {
    "slug": "sell-before-holidays-or-wait-until-spring-north-idaho",
    "title": "Sell Before the Holidays or Wait Until Spring? A North Idaho Seller's Guide",
    "excerpt": "December is usually the fewest-listings month, yet NAR averages show sales tick up 3.9% on motivated buyers. Spring historically buys 16.7% more views, not a guaranteed gain. Local closings were up 4.0% through September.",
    "category": "Seller Resources",
    "date": "November 7, 2026",
    "publishedIso": "2026-11-07T00:00:00-08:00",
    "modifiedIso": "2026-11-07T00:00:00-08:00",
    "headings": [
      "December Is Not January",
      "What Waiting for Spring Historically Buys",
      "The Local Picture Going Into Winter",
      "Which Homes Show Well in Winter, and Which Gain Most From Waiting",
      "Holiday Listing, or Spring Launch?"
    ],
    "paragraphs": [
      "Start with what this guide is not. It is not a pitch to list immediately, and it makes no guarantee about the spring 2027 market. No source on file measures a North Idaho seasonal premium or discount, so no such figure appears here. The national seasonal figures below stay national and labeled every time they are used. The local figures are the latest on file, with their windows stated. If your decision needs a number that is not here, that is because it has not been verified, not because it was left out by accident.",
      "This guide is built from published data and this site published figures only. It adds no firsthand showing, offer, or seller anecdotes, because no notes from Shirin were on file for this article when it was built, and none have been invented. For the pricing side, see Selling a Home in North Idaho: What Your Home Is Worth , the North Idaho housing market update , and the flagship city comparison .",
      "The most useful correction in the national data is that the holidays are not one dead stretch. On NAR historical averages, checked November 7, 2026, December sales average about 412,286, up about 3.9% from November at about 398,571, while January falls to about 298,286, down about 27.2% from December. December is also usually the month with the fewest homes for sale, about 2,213,810 compared with about 2,431,429 in November, a typical drop of about 9.4%, and January inches up only about 0.6%. NAR attributes the December buyer pool to year end tax incentives, January job relocations, and families wanting a child in a new school for the second term. First time buyers average about 31.8% of existing home sales and their share usually rises slightly in December. All cash buyers average about 21.7% and their share decreases slightly.",
      "Two cautions travel with those figures. Homes take longer to sell in December than in November on the same NAR pattern, in part because the homes that sell in December are often ones listed for a while as new listings decline sharply. And December prices averaging about 0.5% higher than November is, in NAR own attribution, an effect of fewer listings: an average across different homes sold, not evidence that an individual seller gets a bonus in December. The practical reading is narrower: listing before the holidays puts a home in front of December motivated pool and the year thinnest competition. Listing in mid January enters the sharpest sales drop in the pattern. Those are different decisions.",
      "The spring advantage is real, modest, and measured mostly in attention and pace. Realtor.com Research, 2026 edition, checked November 7, 2026, built its best week from 2018 to 2025 seasonal trends excluding 2020, and deliberately excluded mortgage rates from the score because rates do not follow a seasonal pattern. Its best national week, April 12 to 18 in the 2026 study, historically showed prices 1.3% above the average week and 6.6% above the start of the year, about $5,300 above the average week and about $26,000 above the start of the year on the national median listing price, 16.7% more views per listing, market pace about 17% faster or about 9 days, 11.9% fewer sellers than the average week, and 18.9% fewer homes with a price reduction.",
      "Read that honestly. A listing price pattern across different homes nationally is not appreciation of your one home, and this guide does not convert those percentages into a dollar gain on a North Idaho address. For spring 2027, no best week has been published, so this guide says mid April when it means the historical window, and promises nothing about 2027 prices, rates, or days on market. What waiting also brings is competition: price reductions tend to peak in the fall as sellers left after summer compete for waning attention, and by the end of June new sellers have surged to nearly 1.4 times the start of year level even as prices sit near their seasonal peak. Realtor.com own conclusion is usable in full: a well priced, move in ready home listed outside the best week is still likely to find success. Spring is a better launch window. It is not a different market."
    ],
    "faqs": [
      {
        "q": "Is it better to list my North Idaho home before the holidays or wait until spring?",
        "a": "It depends on your home and your deadline, and no North Idaho seasonal premium or discount has been measured in any source used here, so none is claimed. Nationally, December is usually the month with the fewest listings all year, with inventory typically dropping about 9.4% from November to December, while the buyers still looking are motivated by year end tax timing, January job relocations, and second term school starts (National Association of REALTORS, historical December pattern, checked November 7, 2026). Spring historically buys a better launch window nationally: in Realtor.com best week research, the best week showed 16.7% more views per listing, about 9 days faster pace, and prices 1.3% above the average week. List before the holidays if your home shows well inside and you face the year fewest competing listings. Wait if your home appeal is land, outdoor living, or summer views, and you can carry it comfortably. Neither branch is a guarantee."
      },
      {
        "q": "Do homes actually sell in North Idaho in December?",
        "a": "Homes sell in December nationally, and the local data on file does not show a market collapsing into winter. On NAR historical national averages, existing home sales typically rise about 3.9% from November to December, driven by tax timing, January relocations, and school term moves, then fall about 27.2% in January, so December and January are not the same month. Locally, Kootenai County closed sales were up 4.0% year to date through September 2026, at a median of $569,900, up 4.3% (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026). No local December specific figure is published here, because none was verified. What can be said is that a December buyer pool is smaller and, on the national pattern, deadline driven."
      },
      {
        "q": "What do I actually gain by waiting for spring?",
        "a": "On national historical averages, a better launch window, not a different market. Realtor.com Research, 2026 edition, built from 2018 to 2025 seasonal trends excluding 2020, puts the best national week in mid April: historically 16.7% more views per listing, about 17% or about 9 days faster pace, prices 1.3% above the average week and 6.6% above the start of the year, 11.9% fewer competing sellers than the average week, and 18.9% fewer price reductions. Those are listing week patterns for different homes nationally, not a promised gain on your home. Waiting also brings the year heaviest seller competition, with new sellers surging to nearly 1.4 times the start of year level by the end of June, and no one promises spring brings lower rates: the Freddie Mac benchmark was 7.18% as of November 5, 2026, and rates do not follow a seasonal pattern."
      },
      {
        "q": "Which homes lose the least by listing in winter?",
        "a": "Homes whose appeal is inside the house. An updated, warm, well lit interior loses the least when yards, gardens, and lake or outdoor presentation are dormant, because what a buyer falls for is still fully visible. Homes whose appeal is land, acreage, outdoor living, or a summer view lose the most presentation in a North Idaho winter and gain the most from waiting until that appeal can be seen. This is a framework for your own home, not a statistic: no seasonal price or days on market split by property type was verified for North Idaho, so none is published here. A home that will sit vacant either way also carries winter holding costs, including heat, snow care, and risk, and those belong in the decision even though no per month dollar total is stated here."
      }
    ]
  },
  "how-much-can-you-negotiate-north-idaho-home-november-2026": {
    "slug": "how-much-can-you-negotiate-north-idaho-home-november-2026",
    "title": "How Much Can You Negotiate on a North Idaho Home in November 2026?",
    "excerpt": "No standard discount exists. Nationally 20.5% of listings cut price in October, while local closed sales rose 4.0%. The hard limits are loan rules: seller credits capped at 3%, 6%, or 9% on a conventional loan.",
    "category": "Buyer Resources",
    "date": "November 6, 2026",
    "publishedIso": "2026-11-06T00:00:00-08:00",
    "modifiedIso": "2026-11-06T00:00:00-08:00",
    "headings": [
      "The Cleanest Local Signal Is Days on Market",
      "Seller Credits Have a Hard Ceiling, Set by the Loan",
      "A Buydown and a Price Cut Are Not the Same Ask",
      "Inspection and Terms Are Contract Questions, Not Market Statistics",
      "Writing an Offer This Month?"
    ],
    "paragraphs": [
      "There is no standard November discount, and any guide that names one is inventing it. What the verified data supports is narrower and more useful. Nationally, 20.5% of active listings took a price reduction in October 2026, the highest October share since 2022 (Realtor.com October 2026 Housing Report, published November 4, 2026). Locally, Kootenai County closed sales were up 4.0% year to date through September 2026, at a median of $569,900, up 4.3% (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026). In that combination, across the board low offers are not the play. The negotiable ground is specific: a home that has sat past its city average days on market, a listing that has already cut once, and seller help with costs or a rate buydown, which on a conventional loan is capped by rule, not by optimism.",
      "Start with the two facts that frame every November negotiation here. The first is national and October dated: homes under contract fell 10.5% year over year, new listings fell 7.5%, delistings stayed flat at 4.4% of active listings compared with 4.6% a year earlier, and about 43% of current active listings have had a price reduction at some point (Realtor.com, published November 4, 2026, checked November 6, 2026). Sellers nationally are pausing and trimming, not panicking. The second fact is local and September dated: closed sales and the closed median both rose year to date in Kootenai County (Coeur d’Alene Regional REALTORS). The October local snapshot had not been published in the sources checked for this guide at build time on November 6, 2026, so no local October figure is claimed here.",
      "This guide is built from published data and this site published figures only. It adds no firsthand offer or negotiation anecdotes, and it promises no discount, credit, or outcome. For the city baseline behind it, see the North Idaho housing market update , the buyers pulling back analysis , and the flagship city comparison .",
      "A negotiation needs evidence about one home, and time is the most checkable evidence there is. The site five city baseline, from Homes.com over the last 12 months and published October 25, 2026, puts average days on market at 32 days in Hayden, 34 in Post Falls, 36 in Rathdrum, 46 in Coeur d’Alene, and 62 in Sandpoint. A listing still active well past its own city average has a different recent history from a listing in its first two weeks, and that difference is where a lower offer gets its footing. Quote the home days on market against its city average in the conversation. That is an argument. A national percentage applied to a local address is not.",
      "Homes.com, last 12 months, baseline published October 25, 2026 and re-verified October 28, 2026. Average days on market is labeled as an average throughout this guide and is never mixed with median days to pending.",
      "One warning belongs here, because a negotiation article is exactly where this error wants to happen. The gap between a city median list price and its median sale price is not a discount. This site selling guide established that the two medians describe different sets of homes, and Homes.com does not publish a sale to list ratio for these five cities, so none is derived or published here. Do not take a list median, subtract a sale median, and call the result what sellers accept. It does not measure that."
    ],
    "faqs": [
      {
        "q": "How much can you actually negotiate off a North Idaho home right now?",
        "a": "There is no standard amount, and this guide does not invent one. Nationally, 20.5% of active listings took a price reduction in October 2026, the highest October share since 2022 (Realtor.com October 2026 Housing Report, published November 4, 2026). Locally, Kootenai County closed sales were up 4.0% year to date through September 2026, at a median of $569,900, up 4.3% (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026). A market with rising local closings is not a market where across the board low offers work. The room, where it exists, is specific to the home: how long it has sat against its city average days on market, whether it has already cut its price once, and what terms, credits, or a buydown can do inside the loan rules."
      },
      {
        "q": "Is there a limit to how much a seller can pay toward my closing costs?",
        "a": "Yes, on a conventional loan. Fannie Mae Selling Guide B3-4.1-02 caps financing concessions for a principal residence or second home at 3% when loan to value is above 90%, 6% at 75.01% to 90%, and 9% at 75% or less, and at 2% for an investment property, calculated on the lower of the sales price or the appraised value. The credit cannot exceed your actual closing costs, and it cannot be used for your down payment, reserves, or minimum borrower contribution. On a $569,900 purchase, the Kootenai County median, those caps are $17,097 at the 3% tier and $34,194 at the 6% tier, before the closing costs ceiling. FHA, VA, and USDA loans set their own limits, so your lender confirms the ceiling for your program before the offer is written."
      },
      {
        "q": "Is a seller-paid rate buydown better than a price cut?",
        "a": "They do different things, and on a conventional loan they spend the same pot. A seller funded buydown counts toward the same Fannie Mae interested party contribution maximum as a closing cost credit, so it is credit toward costs or toward a buydown, not both on top of each other. A temporary 2-1 buydown sets your payment as if the rate were 2 points below the note rate in year one and 1 point below in year two, then the full note rate applies from year three, and you are qualified at the full note rate. A price cut lowers the price, and the payment, for the whole loan. With the Freddie Mac benchmark at 7.18% as of November 5, 2026, the right choice depends on how long you expect to keep the loan and the home, and neither outcome is promised here."
      },
      {
        "q": "When does a low offer lose the house instead of starting a negotiation?",
        "a": "When the offer ignores what the specific home and its city are doing. Local closed sales were up 4.0% year to date through September 2026 (Coeur d’Alene Regional REALTORS), and the site five city baseline puts average days on market at 32 days in Hayden and 34 days in Post Falls, compared with 62 days in Sandpoint (Homes.com, last 12 months, baseline October 25, 2026). A fresh listing in a city where homes move in about a month is a different negotiation from a listing that has sat well past its city average or has already reduced its price. In the first case, a deep discount offer is likely to be set aside for a cleaner one. In the second, the days on market and the price history are the evidence for a lower offer, stated in the offer itself."
      }
    ]
  },
  "are-north-idaho-buyers-pulling-back-housing-market": {
    "slug": "are-north-idaho-buyers-pulling-back-housing-market",
    "title": "Are North Idaho Homebuyers Pulling Back? What the Latest Housing Data Means Locally",
    "excerpt": "Nationally, homes under contract fell 10.5% in October. Locally, Kootenai County closed sales were up 4.0% year to date through September at a $569,900 median, up 4.3%. The windows differ, and October locally is still unmeasured.",
    "category": "Market Updates",
    "date": "November 5, 2026",
    "publishedIso": "2026-11-05T00:00:00-08:00",
    "modifiedIso": "2026-11-05T00:00:00-08:00",
    "headings": [
      "What Happened Nationally in October 2026",
      "What the Latest Local Snapshot Shows Through September",
      "The Rate Behind Both Stories",
      "City by City, the Baseline Has Not Changed in This Guide",
      "Wondering What the Headlines Mean on Your Street?"
    ],
    "paragraphs": [
      "Nationally, yes, in October. Locally, not in the latest published closed data. Homes under contract across the United States fell 10.5% year over year in October 2026 (Realtor.com October 2026 Housing Report, published November 4, 2026). In Kootenai County, homes sold year to date through September 2026 were 1,975, up 4.0% from the same period in 2025, at a median sale price of $569,900, up 4.3% (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026). The two figures measure different months and different stages of a sale, and this guide keeps them separate. No local October pending figure has been published in the snapshot used here, so the honest answer is steady locally through September, with October locally still to be measured.",
      "Short answer first, with the dates attached. The national pullback is real and it is October data: pending activity fell sharply, fewer new listings arrived, and asking prices softened for a twelfth straight month (Realtor.com, published November 4, 2026). The local record in this guide is September data, and it points the other way on the measures it covers: more closed sales than a year earlier, a higher median, and slightly fewer active listings (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026). A pending sale in October and a closed sale counted through September are not the same event, and a national average is not a Kootenai County count. Read the two side by side below, each labeled by source, geography, and window.",
      "This guide is built from published data and this site’s own published figures only. It adds no firsthand showing or offer anecdotes, because a pattern worth publishing has to be checkable against a source a reader can open. For the city by city baseline behind this piece, start with the October 2026 North Idaho housing market update and the flagship North Idaho city comparison .",
      "Realtor.com’s October 2026 Housing Report, published November 4, 2026 and checked November 5, 2026, describes a national pause. The stock of homes under contract fell 10.5% year over year, the steepest annual decline since October 2023, and contract signings fell 17%. Active listings rose 7.4% year over year to 1,183,500, while new listings fell 7.5% year over year to 357,000, the steepest new listing decline of 2026 in that report. The national median listing price was $415,000, down 2.2% year over year. A preliminary 20.5% of listings had a price reduction, and delistings held at 4.4% of active listings, compared with 4.6% a year earlier.",
      "Read that combination carefully. More total listings with fewer new listings means homes are staying listed longer, not that a wave of new sellers arrived. A steady delisting rate with fewer contracts means sellers already in the market are largely staying in it. And a falling median listing price is a fact about asking prices nationally. It says nothing by itself about what a home in Post Falls or Hayden closed for.",
      "The authorized local source for closed sales here is the Coeur d’Alene Regional REALTORS September 2026 Market Snapshot, data as of October 5, 2026, checked November 5, 2026. For Kootenai County single-family, site-built homes on less than 2 acres, it reports a median sale price year to date of $569,900, up 4.3% from the same period in 2025, and 1,975 homes sold year to date, up 4.0%. Active residential listings on October 5, 2026 were 1,094, compared with 1,123 a year earlier. Days from listing to close in September 2026 were 80, down 12.1% from September 2025. The Coeur d’Alene Press report of the same snapshot, published October 13, 2026, put the Bonner County median at $543,000 in the same release."
    ],
    "faqs": [
      {
        "q": "Are North Idaho homebuyers pulling back?",
        "a": "Not in the latest local closed data. Nationally, homes under contract fell 10.5% year over year in October 2026 (Realtor.com October 2026 Housing Report, published November 4, 2026). In Kootenai County, homes sold year to date through September 2026 were 1,975, up 4.0% from the same period in 2025, at a median sale price of $569,900, up 4.3% (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot, data as of October 5, 2026). Those are different windows: the national figure is an October pending indicator, the local figure is closed sales through September. No local October pending figure has been published in the snapshot this guide uses, so this guide does not claim October locally moved the same way, or the opposite way."
      },
      {
        "q": "What did the Realtor.com October 2026 report actually show?",
        "a": "Nationally, for October 2026: homes under contract down 10.5% year over year, contract signings down 17%, active listings up 7.4% year over year to 1,183,500, new listings down 7.5% year over year to 357,000, the national median listing price at $415,000, down 2.2% year over year, and 20.5% of listings with a price reduction (Realtor.com Economic Research, published November 4, 2026, checked November 5, 2026). Every one of those figures is a national figure. None of them is a North Idaho figure, and this guide never presents them as one."
      },
      {
        "q": "Why are sellers staying put if buyers are pulling back nationally?",
        "a": "Two national facts sit together. New listings fell 7.5% year over year in October 2026, so fewer owners entered the market, while delistings held at 4.4% of active listings, compared with 4.6% a year earlier, so sellers already listed did not broadly withdraw (Realtor.com, October 2026). Behind that pattern is the rate gap: about half of outstanding mortgages carry a rate of 4% or lower and nearly 80% carry a rate below 6% (Federal Reserve staff calculations for the second quarter of 2026, reported September 23, 2026), against a new purchase average of 7.24% for the week ending October 29, 2026 (Freddie Mac). An owner who would trade a rate below 4% for a rate above 7% needs a strong reason to move."
      },
      {
        "q": "Does rising national inventory mean more choice for North Idaho buyers?",
        "a": "Not on the latest local count. National active listings rose 7.4% year over year in October 2026 (Realtor.com). In Kootenai County, active residential listings on October 5, 2026 were 1,094, compared with 1,123 a year earlier, a small decline, not a rise (Coeur d’Alene Regional REALTORS, September 2026 Market Snapshot). National inventory growth does not automatically create local choice. In North Idaho, choice still depends on the city and price band, and on the five-city baseline this site published October 25, 2026, where supply ranged from 2.3 months in Post Falls to 9.0 months in Sandpoint (Homes.com, last 12 months)."
      },
      {
        "q": "What mortgage rate should a North Idaho buyer plan around in November 2026?",
        "a": "Plan around the rate you can actually lock, not a forecast. The Freddie Mac Primary Mortgage Market Survey averaged 7.24% for a 30-year fixed loan for the week ending October 29, 2026, down from 7.32% the prior week and up from 6.17% a year earlier (checked November 5, 2026). That survey is a national average for conventional conforming purchase loans with 20% down and excellent credit. It is a benchmark, not a quote. Your lender prices your credit, your down payment, and your loan type, and this guide makes no forecast about where rates go next."
      },
      {
        "q": "What should a North Idaho buyer or seller do with this split picture?",
        "a": "Use each figure for what it measures. If you are buying, the national pending decline is a reason to ask about time on market and price reductions on the specific homes you are watching, not a reason to assume a discount in Kootenai County, where closed prices rose 4.3% year to date through September 2026 and listings were slightly down. If you are selling, price against closed sales in your city, not against national headlines or against asking prices. In both cases, the next local test is the October snapshot from Coeur d’Alene Regional REALTORS when it is published. Until then, the honest local answer is steady through September, with October locally unmeasured in published data."
      }
    ]
  },
  "short-term-rental-rules-north-idaho-cities": {
    "slug": "short-term-rental-rules-north-idaho-cities",
    "title": "Short-Term Rental Rules in North Idaho Cities: What Changed July 1, 2026",
    "excerpt": "Since July 1, 2026, no Idaho city or county can require a permit, license, fee, or registration for a short-term rental (HB 583, 67-6539). The five safety items that remain, the taxes that did not go away, and why HOA rules still matter.",
    "category": "Buyer Resources",
    "date": "October 26, 2026",
    "publishedIso": "2026-10-26T00:00:00-07:00",
    "modifiedIso": "2026-10-26T00:00:00-07:00",
    "headings": [
      "The State Law Is Now the Whole Permit Story",
      "The Five Safety Items a City May Still Require",
      "What Each City Used to Require, Labeled as History",
      "Taxes Did Not Go Away",
      "The Rules That Still Decide Whether You Can Host: HOAs, Leases, and Insurance",
      "What This Means If You Are Buying",
      "Thinking About a Home That Can Earn?"
    ],
    "paragraphs": [
      "No city permit, no cap, and no owner-occupation rule: the state law that replaced four city permit conversations, the five safety items that remain, and the taxes and HOA rules that did not go away.",
      "Since July 1, 2026, no city or county in Idaho can require a license, fee, permit, certification, or registration to operate a short-term rental. That sentence is Idaho Code 67-6539(5), as amended by House Bill 583 in 2026, checked October 26, 2026 in the bill text on the Idaho Legislature site. It applies the same way in Coeur d'Alene, Post Falls, Hayden, and Sandpoint. If you are reading an older guide that walks you through a city permit application, a renewal date, or a cap on the number of rentals, you are reading the rules as they stood before July 1, 2026.",
      "This article is general information about the current state law, not legal advice for a specific property. For the city by city picture, start with the flagship North Idaho city comparison and the area guides linked in the sidebar, then use this guide for what you must, and must not, do before your first guest.",
      "House Bill 583 was signed on March 16, 2026, and took effect on July 1, 2026 under its emergency clause. Section 1 rewrote Idaho Code 67-6539. Short-term rentals are classified as a non-transient residential land use for zoning and building code purposes, and no city or county may enact or enforce an ordinance with the express or practical effect of prohibiting them.",
      "Section 67-6539(2) then names the restrictions a city may not impose only because a home is a short-term rental. The list includes owner-occupation requirements, professional management mandates, extra insurance, use reporting, extra fire sprinklers, extra parking, inspections, signage or notice rules, limits on rental days, neighbor notices, conditional use permits in residential zones, proximity limits, and caps on the number of short-term rentals. If a rule is on that list, a city cannot bring it back under a different name.",
      "One caution matters when you research this yourself. Online code libraries still display older permit text for some North Idaho cities, and search results still surface it as if it were current. Read any permit chapter against 67-6539 as amended. Where the older text conflicts with the statute, the statute controls, and this article labels every older rule below as history with its date attached."
    ],
    "faqs": [
      {
        "q": "Do you need a permit to run a short-term rental in North Idaho in 2026?",
        "a": "No city or county permit. Since July 1, 2026, Idaho Code 67-6539(5), as amended by House Bill 583, states that no county or city shall require a license, fee, permit, certification, or registration to operate a short-term rental. That rule applies in Coeur d'Alene, Post Falls, Hayden, Sandpoint, and everywhere else in Idaho. Tax permits are different: if you take direct bookings, the Idaho State Tax Commission requires a seller's permit and a travel and convention tax permit for that income."
      },
      {
        "q": "Can a North Idaho city ban or cap short-term rentals?",
        "a": "No. Idaho Code 67-6539(1) bars any ordinance with the express or practical effect of prohibiting short-term rentals, and 67-6539(2) lists the restrictions a city may not impose only on short-term rentals, including owner-occupation requirements, limits on rental days, proximity limits, and restricting the number of short-term rentals in a city or county. Sandpoint's old limit of 35 non-owner-occupied units in residential zones is an example of a cap that cannot stand under the current statute."
      },
      {
        "q": "What rules can a city still impose on a short-term rental in Idaho?",
        "a": "Only the five items in Idaho Code 67-6539(3): functioning smoke alarms in all sleeping areas; a functioning fire extinguisher and a functioning carbon monoxide detector on each floor; removable escape ladders in above-ground sleeping areas with a window; maximum occupancy no higher than the International Building Code non-transient residential limits adopted in Idaho; and an accessible emergency information handout listing exit locations, extinguisher locations, any first aid kit, and an owner or manager emergency phone number. Beyond that list, short-term rentals remain subject to the general residential ordinances that apply to everyone, including noise, parking, nuisance, curfew, and traffic rules under 67-6539(6)."
      },
      {
        "q": "Do short-term rental rules differ between Coeur d'Alene, Post Falls, Hayden, and Sandpoint?",
        "a": "For permits, no longer. Before July 1, 2026 they differed: Coeur d'Alene had a permit ordinance dating to 2017, and Sandpoint licensed rentals and capped non-owner-occupied units in residential zones at 35 citywide. No dedicated City of Hayden short-term rental permit chapter and no City of Post Falls short-term rental permit chapter were found in the city sources checked October 26, 2026, and the permit ordinance that appears in search for Hayden Lake belongs to the separate City of Hayden Lake. Since July 1, 2026, the state rule in 67-6539 controls in all four cities, whatever older permit text a code library still displays."
      },
      {
        "q": "What taxes do you pay on a short-term rental in Idaho?",
        "a": "Stays of 30 days or less carry 6% Idaho sales tax and 2% travel and convention tax, for an 8% statewide baseline, plus an auditorium district tax if the property is in a district and any city local option tax the Tax Commission does not administer. Under Idaho Code 63-1804, a short-term rental marketplace must register with the State Tax Commission and collect, report, and pay those taxes on transactions it facilitates. An owner who rents directly, without a marketplace, takes on those same duties personally and must register and remit."
      },
      {
        "q": "Can an HOA still restrict short-term rentals in North Idaho?",
        "a": "Yes, check your own documents. House Bill 583 limits what cities and counties can require. It does not cancel a private covenant, CC&R, condominium declaration, or lease term you agreed to. A homeowners association rule that bans or limits short-term rentals is a private contract question, not a city permit question, so read your CC&Rs and ask the association before you list, and get legal advice if the documents are unclear. This article is general information, not legal advice."
      }
    ]
  },
  "buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille": {
    "slug": "buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille",
    "title": "Buying Lakefront Property in North Idaho: Lake Coeur d'Alene, Hayden Lake, and Lake Pend Oreille",
    "excerpt": "City medians do not price waterfront — Sanders Beach lists at $946,500, Hayden Lake at $1,372,500, and Sandpoint's average sale is $1,203,461. Frontage, dock permits, septic, and lake levels, lake by lake.",
    "category": "Buyer Resources",
    "date": "October 22, 2026",
    "publishedIso": "2026-10-22T00:00:00-07:00",
    "modifiedIso": "2026-11-13T00:00:00-08:00",
    "headings": [
      "Why City Medians Do Not Price Waterfront",
      "Lake Coeur d'Alene: The Resort Shoreline",
      "Hayden Lake: The Quiet Shoreline",
      "Lake Pend Oreille: The Big Water",
      "Frontage, Access, and Views: Three Different Products",
      "Docks and Encroachment Permits: The Paperwork That Comes With the Water",
      "Shoreline and Dock Rules: Two Properties, One Purchase",
      "Water, Sewer, and Septic: Verify the Parcel, Not the Lake"
    ],
    "paragraphs": [
      "City medians do not price waterfront. What the three big lakes actually cost at the shoreline, how frontage and dock rights drive the price, and the permits, septic, and lake level checks to finish before you close.",
      "Home prices are one input into the relocation decision. For the full picture — taxes, cost of living, neighborhoods, and schools — the complete North Idaho relocation guide is the starting point, and the North Idaho city comparison puts the off-water city markets in one table.",
      "Start with the caution this site already publishes. For site-built homes on less than two acres, the Kootenai County median sale price was $565,000 year to date through July 2026, according to Coeur d'Alene Regional REALTORS, and acreage, waterfront, and other property categories produce significantly different numbers. That sentence is the whole pricing problem in one line. A city median blends in-town homes on city lots with everything else that sold, so it describes the typical purchase in the city. It does not describe a shoreline parcel, where the land, the frontage, and the dock carry most of the value and the house is often the smaller part of the price.",
      "The Sandpoint figures make the point with published numbers. The median sale price is $619,080 and the average sale price is $1,203,461 over the same 12 months (Homes.com). Both are correct. They describe different slices of one small market: the median is the typical in-town buyer experience, and the average is what happens when lakefront and Schweitzer sales at $1,000,000 and above enter the same dataset. The practical rule from our Sandpoint cost guide applies on every lake in this article: price your own slice. An in-town home is priced against the city median. A waterfront home is priced against its own comparable waterfront sales.",
      "List medians and sale medians are labeled separately and are not averaged. Near-water figures (83814, Sanders Beach, Hayden Lake) are median list prices as published in this site's Coeur d'Alene and Hayden cost guides. Citywide figures are median sale prices: Coeur d'Alene as of January 2026 (Redfin), Hayden and Sandpoint over the last 12 months (Homes.com), checked October 2026.",
      "Sources: this site's Coeur d'Alene, Hayden, and Sandpoint cost guides for prices; National Academies for Lake Coeur d'Alene size and levels; U.S. Geological Survey naming records via Wikipedia for Hayden Lake size; Northwest Power and Conservation Council and the U.S. Army Corps of Engineers for Lake Pend Oreille size and levels. Full source links are in Sources and Scope below."
    ],
    "faqs": [
      {
        "q": "How much does lakefront property cost in North Idaho?",
        "a": "There is no single lakefront price, because waterfront is priced against its own comparable sales, not against a city median. The published anchors on this site keep list medians and sale medians labeled separately. Near Lake Coeur d'Alene, Sanders Beach lists at a $946,500 median and the 83814 zip code at $894,900, against a Coeur d'Alene citywide median sale price of $575,000 as of January 2026 (Redfin). Hayden Lake, the shoreline community, lists at a $1,372,500 median, against a $600,000 median sale price in the city of Hayden over the last 12 months (Homes.com). On Lake Pend Oreille, Sandpoint recorded a $619,080 median sale price and a $1,203,461 average sale price over the last 12 months (Homes.com), a gap the waterfront and Schweitzer sales explain. True waterfront sits in the $1,200,000 and above band this site publishes for waterfront and estates."
      },
      {
        "q": "What is the difference between Hayden and Hayden Lake?",
        "a": "They are two different places. Hayden is the city of about 17,500 people directly north of Coeur d'Alene, with a $600,000 median sale price over the last 12 months (Homes.com). Hayden Lake is the lake itself and the small community on its shore, where the median list price is $1,372,500. A search for Hayden and a search for Hayden Lake return very different homes at very different prices, so be specific about which one you mean."
      },
      {
        "q": "Do I need a permit for a dock on a North Idaho lake?",
        "a": "Yes, in most cases. The Idaho Department of Lands administers the Idaho Lake Protection Act and regulates encroachments on, in, or above navigable lakes, and its published examples of permitted encroachments include docks, marinas, bridges, utility lines, mooring buoys, and float homes. Only a littoral owner, someone who owns waterfront property on a navigable waterbody, can apply for an encroachment permit. Portions of Lake Pend Oreille are also navigable waters for the U.S. Army Corps of Engineers, so a Corps permit can be required there as well. Verify the permit status of any existing dock with the Department of Lands before you buy, not after."
      },
      {
        "q": "Does a dock permit transfer to the buyer when waterfront property sells in Idaho?",
        "a": "Not on its own. The permit stays with the parcel, but transferring it takes an assignment approved by the Idaho Department of Lands, and the property must be in compliance before a permit can be assigned. The permit must be recorded with the county to be valid and eligible for assignment. Buyer and seller jointly submit the Assignment Form with a non-refundable $300 processing fee, per IDL’s current fee schedule (ENC-007, revised July 2025, checked November 13, 2026), and assignments are typically processed in 1 to 2 months. If the last permit holder cannot sign, a chain of title from the permit holder to the new owner may be provided instead. Compliance means every encroachment, including docks, boat lifts, buoys, riprap or bank stabilization, waterlines, and boat garages, is permitted and matches the permitted design. Start it early: it does not finish at the closing table by itself."
      },
      {
        "q": "What should a buyer check about a dock or shoreline structure before closing?",
        "a": "Four things, all before closing. First, that a recorded encroachment permit exists for the parcel: if no recorded permit is on record, contact IDL. Second, that every encroachment is accurately listed on that permit: docks, boat lifts, water intake lines, shoreline stabilization, and buoys. Third, that the structures as built match the permit in size and location, and that a single-family dock meets the current standards in IDAPA 20.03.04 (no part over 10 feet wide excluding the slip cutout, no more than 700 square feet of decking waterward of the high water mark, nothing beyond the line of navigability, and no part closer than 10 feet to an adjacent littoral right line without written consent). Fourth, that the assignment to you has been started. IDL is plain about the risk: if no permit exists, or the structures do not match it, the buyer may become responsible to correct any violations."
      },
      {
        "q": "Do I need a permit to put in riprap or fix an eroding shoreline?",
        "a": "Yes. Bank stabilization is an encroachment, and an encroachment permit from the Idaho Department of Lands is required before the work, under the Lake Protection Act and IDAPA 20.03.04. IDL encourages planting native vegetation first, and where structural control is necessary the riprap standards are in IDAPA 20.03.04: sound, dense, durable angular rock sized for anticipated wave heights, placed along the present shoreline contour at no steeper than 1.5H to 1V, over a distinct filter layer, and keyed into the bed below the high water mark. A different design needs a plan signed and stamped by an Idaho-registered professional engineer. The current fee schedule lists bank stabilization at a $550 filing fee plus a $75 publication deposit. On many navigable lakes a U.S. Army Corps of Engineers permit is also required, under Clean Water Act Section 404 and Rivers and Harbors Act Section 10. Repair of an existing, validly permitted encroachment is the narrow exception in Idaho Code 58-1305, not a general right to rebuild."
      }
    ]
  },
  "post-falls-vs-rathdrum-which-is-right-for-you": {
    "slug": "post-falls-vs-rathdrum-which-is-right-for-you",
    "title": "Post Falls vs Rathdrum: Which Is Right for You? (2026 Guide)",
    "excerpt": "Median sale prices are tied at $521,138 and $520,000 — so the real choice is entry price and speed in Post Falls vs room, new construction, and growth in Rathdrum.",
    "category": "Relocation Guide",
    "date": "October 21, 2026",
    "publishedIso": "2026-10-21T00:00:00-07:00",
    "modifiedIso": "2026-10-21T00:00:00-07:00",
    "headings": [
      "The Side-by-Side Numbers",
      "Where Post Falls Wins: Entry Price, Speed, and Position",
      "Where Rathdrum Wins: Room, New Construction, and Trajectory",
      "Services, Weather, and the Commute: The Ties and the Trades",
      "Which One Fits You?",
      "Post Falls or Rathdrum: Which Fits Your Life?"
    ],
    "paragraphs": [
      "The median sale prices are $1,138 apart, so price alone will not decide this one. What separates the two cities is entry level, speed, lot size, new construction, and how your week actually runs.",
      "Post Falls or Rathdrum? On sale price, the two cities are effectively tied. The median sale price in Post Falls is $521,138 as of February 2026, and the median sale price in Rathdrum is $520,000 over the last 12 months (Homes.com, checked October 2026), a difference of $1,138. So this choice is not really about which city is cheaper. It is about what the same money buys. Post Falls buys a lower entry price, a faster market, and the Spokane side position on I-90. Rathdrum buys larger lots, newer construction on the Rathdrum Prairie, and the fastest growth of the five cities in our North Idaho comparison, at 6.2% a year. Every figure in this guide comes from the two city cost guides and the five city comparison already published on this site, with each statistic carrying the date its source used.",
      "Home prices are one input into the relocation decision. If brand-new subdivisions are on your shortlist, compare all 10 active communities in our new construction homes for sale in Post Falls hub, or review Post Falls buyer and builder representation on our Post Falls, Idaho REALTOR® page . For taxes, cost of living, neighborhoods, and schools, the complete North Idaho relocation guide is the starting point, and the North Idaho city comparison puts both cities in the full five city table.",
      "The one price figure that does separate the cities is typical home value. Rathdrum's typical home value is $578,248 ( Zillow ZHVI , as published in our city comparison), $47,311 above Post Falls at $530,937 ( Zillow ZHVI ). That gap does not mean the same house costs more in Rathdrum. It reflects a different housing stock: larger lots and a higher share of newer homes. The Rathdrum cost guide makes the same point, and the sale medians, which track what buyers actually paid, land in the same place in both cities.",
      "One figure this guide deliberately does not headline is a Rathdrum list price, because the published sources draw the boundary differently. Homes.com, using its city dataset, puts the Rathdrum median list price at $532,282. Redfin listing data puts it near $619,000, and our five city comparison, using a wider Rathdrum market area that includes rural large-lot listings, published $642,099. Those are different market areas, not different facts about the same homes, so they are not averaged here. For comparison, the Post Falls median list price published in its cost guide is $583,300, against a $521,138 sale median, and 60.2% of Post Falls homes close under list.",
      "Sale medians keep their own source dates: Post Falls as of February 2026, Rathdrum over the last 12 months as checked in October 2026. Typical values are Zillow ZHVI as published in this site's city comparison, October 1, 2026."
    ],
    "faqs": [
      {
        "q": "Is Post Falls cheaper than Rathdrum Idaho?",
        "a": "On median sale price, no: the two cities are effectively tied. Post Falls recorded a median sale price of $521,138 as of February 2026, and Rathdrum recorded $520,000 over the last 12 months (Homes.com), a difference of $1,138. Post Falls is cheaper to enter, with single-family homes starting in the mid-$300,000s against the low to mid-$400,000s in Rathdrum, and it costs less per square foot, $285 against $310. Rathdrum has the higher typical home value, $578,248 against $530,937 in Post Falls (Zillow), which reflects larger lots and a newer housing stock rather than a higher price for the same house."
      },
      {
        "q": "Which is better, Post Falls or Rathdrum?",
        "a": "Neither city is better for everyone, because the sale prices are tied and the difference is the product. Choose Post Falls for a lower entry price, the fastest market of the five cities in our comparison at 10 median days to pending, city water and sewer as the usual default, and local access to I-90 heading west. Choose Rathdrum for larger lots, newer construction on the Rathdrum Prairie, and the fastest growth of the five at 6.2% a year, with a typical home value that has risen 2.7% in a year against 1.5% in Post Falls. The two cities are about 15 minutes apart, so most buyers can tour both in one trip."
      },
      {
        "q": "Which is better for commuting to Spokane, Post Falls or Rathdrum?",
        "a": "Post Falls has the more direct position, with local access to I-90 heading west, while Rathdrum drivers reach I-90 by State Highway 41 (SH-41) heading south. This site does not publish a fixed minute claim for either commute, because Spokane Valley, downtown Spokane, and airport area workplaces are different trips, and traffic, roadwork, and weather change the drive. Test the route from the exact home to your exact workplace at your usual hours, in both directions, and check Idaho 511 for current conditions before you decide."
      },
      {
        "q": "Why do different websites show different Rathdrum list prices?",
        "a": "Because they draw the boundary differently. Homes.com, using its city dataset, puts the Rathdrum median list price at $532,282. Redfin listing data puts it near $619,000, and our five-city comparison, using a wider Rathdrum market area that includes rural large-lot listings, published $642,099. Those are different market areas, not different facts about the same homes, and this guide does not average them. The sale figures agree much more closely: $520,000 in Rathdrum over the last 12 months (Homes.com) and $521,138 in Post Falls as of February 2026."
      },
      {
        "q": "What are the school districts in Post Falls and Rathdrum?",
        "a": "Post Falls is served by Post Falls School District 273. Rathdrum is served by Lakeland Joint School District 272, which also covers Spirit Lake and Athol. Both districts are in Kootenai County. School assignment depends on the exact address, so verify the school for any home you are considering directly with the district before you buy."
      }
    ]
  },
  "first-time-home-buyer-north-idaho-idaho-housing-down-payment": {
    "slug": "first-time-home-buyer-north-idaho-idaho-housing-down-payment",
    "title": "First-Time Home Buyer in North Idaho: Idaho Housing Programs and Down Payment Help",
    "excerpt": "Idaho Housing finances up to 8 percent of the price toward your down payment and closing costs, with as little as $500 of your own money. How the assistance, the loans, and the eight steps work.",
    "category": "Buyer Resources",
    "date": "October 21, 2026",
    "publishedIso": "2026-10-21T00:00:00-07:00",
    "modifiedIso": "2026-10-21T00:00:00-07:00",
    "headings": [
      "The Cash Barrier, in Numbers",
      "How the Assistance Actually Works",
      "The Loans It Pairs With, and Two Special Cases",
      "The Step-by-Step Path, Start to Keys",
      "Renting While You Save, or Buying Now?",
      "Buying Your First North Idaho Home? Start With the Numbers."
    ],
    "paragraphs": [
      "Most first-time buyers here are not blocked by the monthly payment. They are blocked by the cash at the start. Idaho runs a program built for exactly that gap, and it is more generous, and more usable, than most buyers realize.",
      "Short answer: you may not need to save the full down payment before you can buy in North Idaho. Idaho Housing and Finance Association , the state’s housing finance agency, will finance up to 8 percent of the sales price toward your down payment and closing costs, structured as a second mortgage, and your own contribution can be as little as $500. The assistance is open to repeat buyers as well as first-time buyers, it runs through participating local lenders rather than a state office, and it comes with homework: a homebuyer education course called Finally Home! This guide lays out the numbers on North Idaho medians, how the assistance actually works, the loans it pairs with, and the eight steps Idaho Housing itself publishes for getting from renter to owner.",
      "Two companion guides fill in the rest of the money picture: what the closing bill itself looks like is covered in our guide to closing costs in Idaho , and what each city’s homes cost is in the North Idaho city comparison . This article is about the front door: the down payment, the programs that shrink it, and the order the steps actually happen in.",
      "Without assistance, the minimum down payment on a typical loan is a percentage of the price: 3 percent for a conventional loan, 3.5 percent for FHA, and as low as 0 percent for eligible veterans using VA. On the median sale prices published in this site’s city guides, 3 percent is $17,250 in Coeur d’Alene, $15,634 in Post Falls, and $15,600 in Rathdrum, before closing costs. Idaho Housing’s own example makes the same point at a rounder price: on a $400,000 home bought with an Idaho Housing conventional loan, the minimum down payment out of pocket is $12,000, and with Idaho Housing assistance the buyer’s own contribution drops to $500 while Idaho Housing finances the rest. The table below runs the same arithmetic on the three Kootenai County medians this site publishes.",
      "Computed estimates. Medians are this site’s published figures: Coeur d’Alene as of January 2026, Post Falls as of February 2026, Rathdrum over the last 12 months (Homes.com), each as published in its city cost guide. Percentages are Idaho Housing’s published minimums for conventional (3%) loans.",
      "Computed estimates: each city’s published median sale price multiplied by Idaho Housing’s published percentages, the 3% and 3.5% minimum down payments and the 8% maximum assistance. The 8% column is assistance toward down payment and closing costs combined, delivered as a repayable second mortgage, not a grant. Your own minimum contribution with assistance is $500, not the full down payment."
    ],
    "faqs": [
      {
        "q": "What local programs can shrink your down payment in Idaho?",
        "a": "The main one is Idaho Housing and Finance Association’s down payment assistance. Idaho Housing will finance up to 8 percent of the sales price toward your down payment and closing costs, delivered as a second mortgage you repay in small monthly payments alongside your first mortgage. Your own contribution can be as little as $500. Eligibility runs through Idaho Housing’s published rules: household income at or below $170,000 for the main products, completion of the Finally Home! homebuyer education course, and a loan from a participating lender, because Idaho Housing does not lend directly. A second program, the Idaho Heroes Loan, gives essential workers, including law enforcement, firefighters, paramedics, nurses, doctors, teachers, retail employees, and current or former military, a reduced mortgage rate with down payment and closing cost assistance included."
      },
      {
        "q": "Can You Use Down Payment Assistance?",
        "a": "Yes, if you meet Idaho Housing’s published conditions, and you do not have to be a first-time buyer to use it. Idaho Housing states that down payment assistance is available to all eligible Idaho homebuyers, not just first-time homebuyers. The conditions are a household income at or below $170,000 (some loan programs require lower), the Finally Home! homebuyer education course, and a participating lender who packages the assistance with your first mortgage and confirms your eligibility during underwriting. Understand what the assistance is: a second loan with its own monthly payment, not a grant and not forgiven money. It shrinks the cash you need at closing, and in exchange your total monthly payment rises slightly, which your lender has to confirm you can afford."
      },
      {
        "q": "What’s the step-by-step path to buying in Coeur d’Alene?",
        "a": "Idaho Housing publishes the path in eight steps, and a North Idaho purchase follows it closely. One, gather your financial information: review your credit (Idaho Housing notes a score of 620 or greater is typically beneficial), know your budget, and consider assistance early. Two, connect with a lender, who must be approved by Idaho Housing if you want its programs, and get a pre-approval letter that sets your price range. Three, take the Finally Home! homebuyer education course. Four, explore the loan options with your lender: conventional, FHA, veterans, or Rural Development. Five, shop for the home; your Realtor submits your offer with the pre-approval letter attached, negotiates, and finalizes the purchase agreement. Six, the lender finalizes the loan: appraisal ordered, income, assets, debt, and credit verified, and your assistance eligibility confirmed. Seven, review the Closing Disclosure at least three business days before closing and compare it with your Loan Estimate. Eight, closing day: sign the documents, pay the required funds, and take the keys."
      },
      {
        "q": "Why does owning beat renting in Kootenai County?",
        "a": "The short version is where the monthly check goes. Rent pays for housing and builds the landlord’s equity; a mortgage payment also pays for housing, and the principal portion of it builds yours. That trade used to be decided by the down payment, because a renter who could afford the monthly payment still could not clear the cash barrier of 3 to 3.5 percent down plus closing costs. Idaho Housing’s assistance, up to 8 percent of the price with as little as $500 of your own funds, is built to close exactly that gap, which is why the rent-versus-buy answer in Kootenai County is closer than the sticker prices suggest. The honest other side: owners pay property taxes, homeowners insurance, and every repair, and buying only beats renting if you stay long enough for the equity to outweigh the transaction costs of buying and selling. Run your own timeline before you decide, and if your stay is short, renting can still be the right answer."
      },
      {
        "q": "Do I have to be a first-time buyer to use Idaho Housing programs?",
        "a": "For most of them, no. Idaho Housing’s regular loan products and its down payment assistance are open to repeat buyers as well as first-time buyers, and the assistance page says so directly. The exception is the tax-exempt First Loan product, which carries a first-time buyer requirement; first-time generally means you have not owned and occupied a primary residence during the previous three years, and the requirement can be waived in targeted areas. Because product rules and county limits change, treat that as the shape of the rule and have a participating lender confirm which product you are being quoted and which definition applies to you."
      },
      {
        "q": "Will a seller reject my offer because I am using down payment assistance?",
        "a": "Idaho Housing answers this one itself: a seller may prefer an all-cash offer, but that does not mean they will reject an offer that uses assistance. The proof point Idaho Housing publishes is 3,230 Idahoans who bought homes with its down payment assistance in 2021 alone, a year when nearly every listing drew multiple offers. In practice, what a seller weighs is the whole package: price, contingencies, timeline, and the strength of the pre-approval behind the offer. A complete pre-approval from a participating lender and clean terms do more for acceptance than the source of your down payment money."
      }
    ]
  },
  "closing-costs-idaho-what-buyers-pay": {
    "slug": "closing-costs-idaho-what-buyers-pay",
    "title": "Closing Costs in Idaho: What Buyers Actually Pay",
    "excerpt": "Budget 2 to 5 percent of the price on top of your down payment, and know why Idaho's measured fee average is only $3,497. Who pays what, city by city.",
    "category": "Buyer Resources",
    "date": "October 21, 2026",
    "publishedIso": "2026-10-21T00:00:00-07:00",
    "modifiedIso": "2026-10-21T00:00:00-07:00",
    "headings": [
      "The Two Numbers, and Why Both Are True",
      "Who Pays What in an Idaho Closing",
      "Cash to Close: The Number That Actually Matters",
      "How Buyers Bring the Number Down",
      "Buying in North Idaho? Let’s Run Your Numbers First."
    ],
    "paragraphs": [
      "The price gets the attention, but the closing bill decides what you need in the bank. Idaho’s fees are among the lowest in the country. The full cash a financed buyer should budget is a bigger number, and the honest answer holds both.",
      "Short answer: budget 2 to 5 percent of the purchase price for closing costs, in cash, on top of your down payment. That is the budgeting rule the Consumer Financial Protection Bureau gives home buyers when they are deciding how much to put down. Applied to the median sale prices published in this site’s city guides, it produces a computed $10,400 to $26,000 in Rathdrum, $10,423 to $26,057 in Post Falls, $11,500 to $28,750 in Coeur d’Alene, $12,000 to $30,000 in Hayden, and $12,382 to $30,954 in Sandpoint. Every one of those is a computed estimate, the published median multiplied by the CFPB range, and the table below shows the arithmetic city by city. There is also a second number you will see quoted for Idaho, an average of $3,497, and it is not a contradiction. It is measuring something narrower, and knowing the difference is what keeps the closing statement from surprising you.",
      "Closing costs ride on top of the price decision, so if you are still comparing places, start with the North Idaho city comparison and the complete North Idaho relocation guide . This article picks up where they stop: the money that changes hands at the end, who pays which part of it in Idaho, and how to bring your share down before you are committed.",
      "The smaller number is a measurement. Bankrate’s analysis of closing cost data from LodeStar Software Solutions puts the average Idaho purchase closing costs at $3,497, including recording fees and taxes, which works out to 0.70 percent of the average Idaho sale price. The same study puts the national average at $4,661. Idaho sits at the low end of the state table for two structural reasons: Idaho charges no real estate transfer tax and no mortgage tax, which are major line items in high cost states, and its title and settlement charges are comparatively modest. What that $3,497 counts is the fee layer of the transaction: lender charges, title search and insurance premiums, settlement and escrow charges, recording, and taxes.",
      "What the fee tally leaves out is the prepaid layer, and the prepaid layer is real money at closing. The CFPB’s own list of closing charges includes prepaid expenses: the first year of homeowners insurance, paid at closing; property tax and insurance escrow deposits, the reserves your lender holds so those bills get paid on time; and prepaid interest, which covers the days between your closing and your first regular payment. Add the prepaid layer, and any discount points you choose to buy, to the fee tally on a median priced North Idaho home, and the total lands inside the CFPB’s 2 to 5 percent budgeting range. The fees are low in Idaho. The cash to close is still a five figure plan, and it is better made in October than discovered at the signing table.",
      "Computed estimates. Medians are this site’s published figures: Coeur d’Alene as of January 2026, Post Falls as of February 2026, Hayden, Rathdrum, and Sandpoint over the last 12 months (Homes.com), each as published in its city cost guide. The range applied is the CFPB’s 2 to 5 percent budgeting rule, not an Idaho specific statistic."
    ],
    "faqs": [
      {
        "q": "How Much Are Closing Costs in Idaho?",
        "a": "Budget 2 to 5 percent of the home price, the budgeting rule the Consumer Financial Protection Bureau gives buyers. Applied to this site’s published median sale prices, that is a computed $10,400 to $26,000 in Rathdrum, $10,423 to $26,057 in Post Falls, $11,500 to $28,750 in Coeur d’Alene, $12,000 to $30,000 in Hayden, and $12,382 to $30,954 in Sandpoint. The measured average is smaller: Bankrate’s analysis of LodeStar data puts average Idaho purchase closing costs at $3,497, or 0.70 percent of the average sale price, counting lender, title, settlement, recording, and tax charges. That tally leaves out prepaid items, the first year of homeowners insurance, tax escrow reserves, and prepaid interest, which accounts for most of the distance between the two numbers. Your lender’s Loan Estimate is the first figure that is actually yours."
      },
      {
        "q": "Who Pays Closing Costs in Idaho: Sellers or Buyers?",
        "a": "Both, and the contract, not a statute, has the final word. The CFPB’s starting point is that the buyer generally pays the costs of the transaction. Idaho custom then assigns specific lines, as published in Old Republic Title’s state customs guide: the seller pays the owner’s title insurance policy premium, the buyer pays the lender’s title policy premium, closing fees are divided equally, the buyer pays to record the deed and mortgage, and the seller pays to record documents that remove encumbrances. The seller also covers property taxes prorated to the closing date. North Idaho Title’s published who-pays-what chart for local closings shows the same split. Because these are customs, any line can be moved in negotiation."
      },
      {
        "q": "How Much Are Closing Costs for Buyers in Idaho",
        "a": "For a financed purchase, plan on the CFPB’s 2 to 5 percent of the price, in cash, on top of your down payment. Where you land in the range depends on your loan: a straightforward loan with no discount points and modest prepaid deposits sits at the low end, while a purchase that prepays a full year of homeowners insurance, funds several months of tax escrow reserves, and buys the rate down with points reaches the high end. The fee portion alone is lower: the measured Idaho average for lender, title, settlement, recording, and tax charges is 0.70 percent of the price, $3,497 on the average Idaho sale (Bankrate, LodeStar data). Cash buyers pay no lender charges at all and land near that fee-only level."
      },
      {
        "q": "Can the seller pay some of my closing costs in Idaho?",
        "a": "Yes. A seller credit toward the buyer’s closing costs is a normal negotiated term in an Idaho purchase agreement, subject to the limits your loan program sets. The CFPB adds the caution that makes the trade honest: a seller who agrees to a credit will usually require a higher price for the home to cover it, so the credit is rarely free. The lender side has a mirror version of the same trade, a lender credit that lowers your cash to close in exchange for a higher interest rate. Price both trades on your Loan Estimate before you pick one."
      },
      {
        "q": "Do cash buyers pay closing costs in Idaho?",
        "a": "Yes, but a much shorter list. With no loan there are no lender charges, no lender-ordered appraisal, no lender’s title policy, and no prepaid interest or escrow reserves. A cash buyer still pays their half of the closing and escrow fee, which Idaho custom divides equally, the recording fees for the deed, and any inspections they order for themselves. By Idaho custom the seller still pays the owner’s title policy premium. A cash closing on a median priced North Idaho home usually costs closer to the 0.70 percent fee average in this guide than to the top of the 2 to 5 percent range."
      },
      {
        "q": "When do I find out exactly what my closing costs are?",
        "a": "Twice, in writing. Your lender must send a Loan Estimate within three business days of your application, with estimated closing costs for that specific loan. At least three business days before closing you receive the Closing Disclosure with the final numbers. The CFPB advises using those three days to compare the Closing Disclosure against the Loan Estimate line by line: by law, some fees cannot increase at all, and another group is limited to a 10 percent increase in total. If a number moved more than the rules allow, ask before you sign, not after."
      }
    ]
  },
  "best-realtor-north-idaho-how-to-choose": {
    "slug": "best-realtor-north-idaho-how-to-choose",
    "title": "Best Realtor in North Idaho: How to Choose One (2026 Guide)",
    "excerpt": "How to evaluate any agent on checkable criteria — license, experience, relocation know-how, and reviews read per platform — with one local agent's verified record as the worked example.",
    "category": "Buyer Resources",
    "date": "October 18, 2026",
    "publishedIso": "2026-10-18T00:00:00-07:00",
    "modifiedIso": "2026-10-18T00:00:00-07:00",
    "headings": [
      "Start With the License and the Brokerage",
      "Match Experience to Your Purchase, Not to a Headline Number",
      "If You Are Relocating, Ask Who Has Done It Themselves",
      "Read Reviews Where They Live, One Platform at a Time",
      "A Note on Awards and Track Record",
      "The Interview: Five Questions and What Good Answers Sound Like",
      "Interviewing Agents in North Idaho?"
    ],
    "paragraphs": [
      "There is no single best agent for every buyer. There is a short list of things you can actually check, and this guide runs through them, with one local agent measured against the same list.",
      "If your search is already narrowed specifically to Post Falls (83854), jump straight to our Post Falls, Idaho REALTOR® representation & builder-registration hub . If you are still deciding which town fits best across the region, the North Idaho city comparison puts all five cities side by side on price, taxes, and daily life, and the complete North Idaho relocation guide covers the move itself.",
      "In Idaho, the first check takes a minute. An agent should publish their Idaho license number and name their brokerage plainly, the way Shirin's record does: Idaho License #1371861, Berkshire Hathaway HomeServices Jacklin Real Estate. You can confirm a license with the Idaho Real Estate Commission. An agent who is vague about either fact has failed the easiest test there is.",
      "Membership matters for a practical reason as well. Shirin is a member of the National Association of REALTORS® and the Coeur d'Alene Association of REALTORS®. REALTOR® membership means the agent has agreed to a code of ethics beyond what state licensing requires, and local association membership is part of how an agent accesses the local MLS and its sold data, which is what honest pricing advice is built on.",
      "Years and transaction counts only mean something in context, so state them plainly. Shirin's figures are career totals: 11 years in real estate and 100+ transactions closed. They are not North Idaho production rankings, and you should be cautious with any agent who presents career numbers as if they were local ones. Ask instead where the recent work actually is: which cities, which price ranges, and what kind of property.",
      "For North Idaho, the useful follow-up questions are specific. Does the agent work regularly in Post Falls, Coeur d'Alene, Hayden, Rathdrum, or Sandpoint, or only list one city on a website? Do they know the difference between a home on city water and sewer and one on a well and septic? Can they explain what a budget buys in your target city right now, from recent sales rather than list prices? Our cost guides for Post Falls , Coeur d'Alene , Hayden , and Rathdrum show the level of local price detail a buyer should expect an agent to be able to talk through."
    ],
    "faqs": []
  },
  "best-places-to-live-in-north-idaho-2026-guide": {
    "slug": "best-places-to-live-in-north-idaho-2026-guide",
    "title": "Best Places to Live in North Idaho (2026 Guide)",
    "excerpt": "The five main cities ranked on the published city comparison — typical values from Post Falls at $530,937 to Hayden at $645,199 — plus the small towns, and links down to the tax, snow, school, and cost guides.",
    "category": "Relocation Guide",
    "date": "October 19, 2026",
    "publishedIso": "2026-10-19T00:00:00-07:00",
    "modifiedIso": "2026-10-19T00:00:00-07:00",
    "headings": [
      "1. Post Falls: The Value and Commuter Choice",
      "2. Coeur d'Alene: The Lake and Downtown Choice",
      "3. Rathdrum: The Growth and Room Choice",
      "4. Hayden: The Established Neighborhood Choice",
      "5. Sandpoint: The Mountain Town Choice",
      "The Small Towns: Quieter, and Judged Differently",
      "Moving From California: How the Shortlist Usually Forms",
      "Decide by the Factor That Matters Most to You"
    ],
    "paragraphs": [
      "Five main cities, a handful of small towns, and no single right answer. This hub ranks the places on the published data and links you down to the guides that go deeper on each one.",
      "The best places to live in North Idaho are Post Falls, Coeur d'Alene, Rathdrum, Hayden, and Sandpoint, and the right one for you depends on your budget and the life you want to live day to day. On the figures published in this site's North Idaho city comparison (October 1, 2026), Post Falls has the lowest typical home value of the five at $530,937 and the fastest market at 10 days to pending. Hayden has the highest typical value at $645,199. Between those two points sit Rathdrum at $578,248, Coeur d'Alene at $604,956, and Sandpoint at $634,657. Those are typical home values, not median sale prices, and this guide uses them consistently so you can compare the five cities on one measure. This page is the hub: it ranks the places, then links down to the detailed guides on prices, taxes, snow, schools, commutes, and cost of living, so you can check any claim where it was first published.",
      "If you are starting from the very beginning of a move, the complete North Idaho relocation guide covers the move itself, and the guide for buyers leaving California covers the version of this decision most relocating buyers here are actually making.",
      "Typical home values from the North Idaho city comparison published on this site, October 1, 2026. Typical value is not the same statistic as median sale price; the per city cost guides cover median sale prices separately.",
      "Post Falls is the city most relocating buyers underestimate. It has the lowest typical home value of the five at $530,937 and the fastest market at 10 days to pending, both as published in the city comparison. It sits on the I-90 corridor west of Coeur d'Alene, which makes it the practical choice for anyone whose work or family life runs toward Spokane as well as into Kootenai County. Annual snowfall is 45 to 55 inches, the lightest range of the five, and the effective property tax rate is about 0.55%, the same as the other Kootenai County cities in the comparison.",
      "Choose Post Falls if your priority is what your budget buys and how easily you can get around. Go deeper with the Post Falls area page , the Post Falls cost guide , and the commute times guide ."
    ],
    "faqs": []
  },
  "best-places-to-live-north-idaho-leaving-california": {
    "slug": "best-places-to-live-north-idaho-leaving-california",
    "title": "Best Places to Live in North Idaho for People Leaving California",
    "excerpt": "A 2026 relocation guide for Californians moving to North Idaho. Compare Coeur d'Alene, Post Falls, Hayden, and Sandpoint for cost, lifestyle, taxes, and community.",
    "category": "Relocation Guide",
    "date": "April 22, 2026",
    "publishedIso": "2026-04-22T00:00:00-07:00",
    "modifiedIso": "2026-07-07T00:00:00-07:00",
    "headings": [
      "Why Californians Are Moving to North Idaho",
      "Is North Idaho a Good Place to Live?",
      "The Four Best Places to Live in North Idaho",
      "Moving from California to Idaho: What to Expect",
      "Working with a Local Realtor Who Made the Move Herself",
      "Thinking About the Move from California?"
    ],
    "paragraphs": [
      "For Californians relocating to North Idaho in 2026, the four best places to land are Coeur d'Alene, Post Falls, Hayden, and Sandpoint. Each offers a lower cost of living than California, four-season outdoor recreation, and a community-oriented pace of life, but they differ in price, size, and character. This guide walks through what to expect from each town, what Californians actually save when they move here, and what to know before you start your search.",
      "The migration from California to Idaho has been one of the steadiest patterns of the last five years, and it has not slowed in 2026. The reasons people give when they sit down to talk about the move are consistent: taxes, home prices, cost of living, safety, politics, and a desire for a quieter life closer to the outdoors.",
      "This article focuses on location options for California buyers. For the full picture — taxes, cost of living, schools, weather, and the buying process — the complete North Idaho relocation guide covers it all.",
      "What surprises most Californians when they arrive is not any single one of those things. It is the combination. You are not just saving on income tax. You are also paying less for your house, less for gas, less at the grocery store, less for your car registration, and in most cases less for your insurance. Small differences stacked together produce a lifestyle most Californians had given up on affording.",
      "Yes. North Idaho consistently ranks among the top regions in the country for families, retirees, and remote workers relocating from higher-cost states. The region offers genuine four-season weather, some of the cleanest air in the Pacific Northwest, strong public schools, low crime rates compared to most California metros, and a cost of living roughly 20 to 30 percent below California averages.",
      "The trade-offs are real and worth naming honestly. Winters are real winters. You will need to own a snow shovel and know how to drive on ice. Summers can be hot and, in some years, smoky from regional wildfires. The pace is slower than Los Angeles, San Francisco, or San Diego. Dining, shopping, and entertainment options are good but not endless. If you are moving here expecting a transplanted version of your coastal California life, you will be disappointed. If you are moving here because you want a different kind of life, you will probably love it."
    ],
    "faqs": []
  }
}
