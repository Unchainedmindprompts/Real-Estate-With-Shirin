// Single source of truth for Shirin's videos.
//
// Each entry produces a VideoObject JSON-LD block on /videos with @id keyed to
// the page URL + #slug — making realestatewithshirin.com the canonical structured
// entity home for each video alongside Shirin's @ThisIsNorthIdaho YouTube channel.
//
// The schema wires into the existing entity graph by reference:
//   creator/author → #agent (Shirin Person)
//   publisher     → #business (Real Estate With Shirin)
//   isPartOf      → /videos#collection (the CollectionPage itself)

import { AGENT_NAME, BROKERAGE_SHORT_NAME, LICENSE_SHORT_LABEL } from './business.ts'
import { IDX_SEARCH_BY_AREA } from './idx-search.ts'

export type Video = {
  slug: string                  // url anchor, e.g. "11059-armonia-way-hayden-35ft-rv-shop-tour"
  title: string
  description: string
  contentUrl: string            // canonical YouTube watch / shorts URL
  embedUrl: string              // privacy-enhanced iframe URL (youtube-nocookie.com)
  thumbnail: string             // path under /public
  publishedAt: string           // ISO 8601 datetime with timezone offset (-08:00 / -07:00)
  duration: string              // ISO 8601 duration — PT<H>H<M>M<S>S
  aspectRatio?: '16 / 9' | '9 / 16'
  transcript: string            // visible scene-by-scene transcript & dimension summary
  guideHref?: string
  guideLabel?: string
  listingHref?: string
  listingLabel?: string
  courtesyNote?: string
  sameAs?: readonly string[]    // verified cross-platform URLs (e.g. Facebook Reels)
}

export const videos: Video[] = [
  {
    slug: 'dr-horton-grand-mill-spokane-river-cda-tour',
    title:
      'Brand-New Spokane River & Centennial Trail Townhomes in Coeur d’Alene - D.R. Horton Grand Mill Tour',
    description:
      'Take a 2-minute 31-second 1080p 60fps on-site tour inside D.R. Horton’s Grand Mill Emerald Series® residences along the Spokane River in Coeur d’Alene, Idaho ($639,995 Ash plan · 1,953 sq ft · MLS #26-3695 up to the photographed $799,995 Onyx plan · 2,166 sq ft · 4 bed / 3.5 bath + private 2nd-floor office & covered balcony · MLS #26-3690) — showcasing 10-ft main-level ceilings, warm natural-oak ceiling-height cabinetry with stainless double wall ovens & 5-burner gas cooktop, oversized white quartz island, 3-sided matte-black glass fireplace, direct paved River Mill / Centennial bike-trail frontage (ride from DOMA Coffee Roasting Company straight through Riverstone into Downtown Coeur d’Alene), and private neighborhood Spokane River sandy beach & park access flowing directly into glacier-carved Lake Coeur d’Alene. Built by D.R. Horton; active Grand Mill MLS listings courtesy of Lilia Sandberg, DRH Realty Company, Inc.',
    contentUrl: 'https://www.youtube.com/watch?v=q3seyc3v6Cg',
    embedUrl: 'https://www.youtube-nocookie.com/embed/q3seyc3v6Cg?rel=0',
    thumbnail:
      '/images/new-construction-directory/grand-mill-spokane-river/04-grand-mill-natural-oak-gourmet-kitchen-double-ovens-island.webp',
    publishedAt: '2026-12-15T15:46:11-08:00',
    duration: 'PT2M31S',
    guideHref: '/new-construction-directory#dr-horton-grand-mill-spokane-river-cda',
    guideLabel: 'View All 12 Grand Mill Photos & CdA Spokane River Audit',
    listingHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-263690-3276-n-grandmill-ln-101-coeur-d-alene-ID-83814',
    listingLabel: 'View 3276 N. Grandmill Ln #101 on MLS ($799,995)',
    courtesyNote:
      'Built by D.R. Horton · Active Grand Mill MLS listings (including 3232 N. Grandmill Ln #103, MLS #26-3695 & 3276 N. Grandmill Ln #101, MLS #26-3690) courtesy of Lilia Sandberg, DRH Realty Company, Inc.',
    transcript: [
      `[00:00–00:46] On-camera walkthrough with ${AGENT_NAME} (${LICENSE_SHORT_LABEL}, ${BROKERAGE_SHORT_NAME}) inside the 10-ft-ceiling second-floor main living level of D.R. Horton’s Emerald Series® Onyx residence at Grand Mill in Coeur d’Alene, Idaho (3276 N. Grandmill Ln #101 · MLS #26-3690 · $799,995; companion 1,953 sq ft Ash plan at 3232 N. Grandmill Ln #103 · MLS #26-3695 starting at $639,995) — highlighting the warm natural-oak gourmet kitchen, 5-burner stainless gas cooktop, built-in stainless double wall ovens, walk-in corner pantry, oversized white quartz island, spacious open dining and living room, and private second-floor office opening through glass sliding doors onto a covered outdoor entertaining balcony deck.`,
      '[00:46–01:46] Full architectural B-roll sweep across the 3-sided matte-black glass fireplace column, sunlit triple kitchen window bank, ground-floor en-suite guest bedroom & rear-entry 2-car garage level, and upstairs third-floor primary suite featuring a dark vertical board-and-batten accent wall, walk-in closet, and 9-drawer dual natural-oak quartz spa vanity with frameless glass shower.',
      '[01:46–02:31] On-site Spokane River shoreline & neighborhood park walk directly across from the Grand Mill front doors — showing the <2-minute walk across the paved River Mill / Centennial Trail corridor to the neighborhood sandy beach, park lawn, and calm Spokane River water flowing into Lake Coeur d’Alene, noting recent community pricing starting in the $600Ks ($639,995+), and closing with statutory MLS courtesy credit: Built by D.R. Horton · Active Grand Mill listings courtesy of Lilia Sandberg, DRH Realty Company, Inc.',
    ].join('\n\n'),
  },
  {
    slug: 'dr-horton-pinewood-sapphire-4bed-2car-cda-tour',
    title:
      'Brand-New 4-Bedroom + 2-Car Garage Home - Coeur d’Alene’s Downtown & Midtown Border | D.R. Horton',
    description:
      'Take a 2-minute 5-second 1080p 60fps walkthrough of the 4-bedroom, 1,587 sq ft Sapphire Plan at D.R. Horton’s Pinewood community in Coeur d’Alene, Idaho (active spec at 1129 W. Pinewood Loop · $529,995 · MLS #26-10113; community starting at $449,995) — positioned right on the Downtown and Midtown Coeur d’Alene border with an attached 2-car garage, ground-floor private office / fourth bedroom, open second-floor white Shaker & quartz island kitchen with Whirlpool 5-burner stainless gas range, slate-blue vertical shiplap primary suite, central A/C, and snow/grounds/water/sewer/trash HOA coverage. Built by D.R. Horton; active Pinewood MLS listings courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    contentUrl: 'https://www.youtube.com/watch?v=HEqMkZlHII8',
    embedUrl: 'https://www.youtube-nocookie.com/embed/HEqMkZlHII8?rel=0',
    thumbnail:
      '/images/new-construction-directory/pinewood-unit-1/02-pinewood-sapphire-white-shaker-kitchen-quartz-island.webp',
    publishedAt: '2026-12-12T13:45:50-08:00',
    duration: 'PT2M6S',
    guideHref: '/new-construction-directory#dr-horton-pinewood-sapphire-plan-cda',
    guideLabel: 'View All 12 Sapphire Photos & CdA New-Build Audit',
    listingHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2610113-1129-w-pinewood-loop-coeur-d-alene-ID-83814',
    listingLabel: 'View 1129 W. Pinewood Loop on MLS ($529,995)',
    courtesyNote:
      'Built by D.R. Horton · Active Pinewood MLS listings (including 1129 W. Pinewood Loop, MLS #26-10113) courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    transcript: [
      '[00:00–00:43] Full open-concept second-floor walkthrough of the 1,587 sq ft Sapphire Plan at D.R. Horton’s Pinewood in Coeur d’Alene, Idaho (1129 W. Pinewood Loop · MLS #26-10113 · $529,995 active spec; community starting at $449,995), panning across the sunlit living room, 6-seat dining area, white soft-close Shaker cabinetry, white quartz center island with deep drawer storage, walk-in pantry, and Whirlpool 5-burner stainless gas range on the Downtown & Midtown Coeur d’Alene border.',
      '[00:43–02:01] Upstairs third-floor bedroom tour showcasing the primary suite with slate-blue vertical shiplap accent wall, walk-in closet, and quartz en-suite bath with glass walk-in shower alongside two additional bright upstairs bedrooms and full hall bath (complementing the secluded ground-floor 4th bedroom / private home office and attached 2-car garage below).',
      `[02:01–02:05] Pre-visit Coeur d’Alene new-construction buyer guidance with ${AGENT_NAME}, REALTOR® | SRES® (${LICENSE_SHORT_LABEL}, ${BROKERAGE_SHORT_NAME}) and statutory MLS courtesy credit: Built by D.R. Horton · Listing courtesy of Felix Oleynik & Dan Carpenter, Berkshire Hathaway HomeServices Jacklin Real Estate.`,
    ].join('\n\n'),
  },
  {
    slug: '11530-woolridge-way-rathdrum-44ft-rv-super-bay-tour',
    title:
      '11530 N. Woolridge Way (Rathdrum, ID) — Tape-Measured 44’ 2" Pull-Through RV Super-Bay Home Tour',
    description:
      'Take a 54-second 1080p 60fps full interior architectural tour and on-site tape-measure RV garage audit of 11530 N. Woolridge Way in Rathdrum’s Atlas @ Trossicks (MLS #26-5259 · Active at $756,500 · 2,100 sq ft single-level “Olympia A” · 3 bed / 2 bath on 0.23 acres), showcasing the glass entry foyer, floor-to-ceiling charcoal slate linear fireplace with floating LED hearth, waterfall quartz kitchen with Bosch double wall ovens, Bosch 5-burner gas cooktop, fluted black hood, secondary prep sink & walk-in pantry, primary spa bath with slate walk-in shower, and the partition-free 34 ft 11 in open-span garage combining a 44 ft 2 in × 14 ft 11 in pull-through RV Super-Bay (13 ft 11 in front door + rear roll-up door, 16 ft 2 in ceiling) with a 20 ft 0 in × 22 ft 7 in 2-car bay. Built by Atlas Building Group; listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty.',
    contentUrl: 'https://www.youtube.com/watch?v=qqOHC1IJao4',
    embedUrl: 'https://www.youtube-nocookie.com/embed/qqOHC1IJao4?rel=0',
    thumbnail:
      '/images/atlas-trossicks-fit-test/11530-woolridge-atlas-trossicks-mountain-modern-exterior.webp',
    publishedAt: '2026-12-07T19:26:00-08:00',
    duration: 'PT54S',
    guideHref: '/articles/homes-with-shops-rv-garages-post-falls-rathdrum-idaho#atlas-trossicks-fit-test',
    guideLabel: 'Read Full Post Falls & Rathdrum RV-Bay Guide',
    listingHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-265259-11530-n-woolridge-way-rathdrum-ID-83858',
    listingLabel: 'View 11530 N. Woolridge Way on MLS ($756,500)',
    courtesyNote:
      'Built by Atlas Building Group · Listing courtesy of Hayden Anderl & Leslie Clark, Coldwell Banker Schneidmiller Realty (MLS #26-5259).',
    transcript: [
      '[00:00–00:08] Exterior architectural reveal & straight-shot concrete approach at 11530 N. Woolridge Way in Atlas @ Trossicks, Rathdrum, Idaho (MLS #26-5259 · Active $756,500 · 2,100 sq ft single-level “Olympia A” · 3 bed / 2 bath · 0.23 ac), showing the wide direct driveway apron aligned straight into the tape-measured 13 ft 11 in (167") clear RV Super-Bay door and adjacent 2-car garage door with zero tight side-yard S-curve or roof-eave pinch.',
      '[00:08–00:19] Glass entry foyer sweeping into the vaulted great room featuring wide-plank LVP flooring, twin Rathdrum Prairie picture windows, and a floor-to-ceiling charcoal slate linear gas fireplace with a cantilevered floating hearth and recessed warm LED underglow.',
      '[00:19–00:37] European-industrial chef’s kitchen, butler’s pantry & dining suite: textured charcoal cabinetry, waterfall quartz prep island with under-cabinet LEDs, upgraded Bosch stainless double wall ovens, Bosch 5-burner gas cooktop with continuous cast-iron grates, statement matte-black fluted hood, walk-in pantry with secondary prep sink, and dining credenza opening to the covered rear patio.',
      '[00:37–00:41] Main-level primary suite spa bathroom showcasing a frameless glass floor-to-ceiling slate walk-in shower with built-in corner bench alongside a dual-sink quartz vanity with matte-black fixtures.',
      '[00:41–00:54] On-site tape-measured dual-bay garage & vehicle fit-check math across the partition-free 34 ft 11 in (419") combined open-span width: the 20 ft 0 in × 22 ft 7 in × 9 ft 4 in ceiling 2-car side parks a 19 ft 4 in Chevy Silverado RST Crew Cab (+3 ft 3 in bumper spare), while the 44 ft 2 in (530") L × 14 ft 11 in (179") W × 16 ft 2 in (194") H RV Super-Bay (dual side-mount jackshaft openers + rear roll-up pull-through door) swallows a 24 ft 2 in high-roof Sprinter 170 EXT with 20 ft 0 in of length, 8 ft 3 in of width, and 5 ft 1 in of door height to spare.',
    ].join('\n\n'),
  },
  {
    slug: '25817-dickens-rd-north-idaho-barndominium-rv-shop-tour',
    title: 'North Idaho Barndominium + 2,300 Sq Ft Heated RV Shop Fit-Test (24-Ft Sprinter Inside!) | N. Idaho',
    description:
      'Take a 31-second on-site walkthrough and physical Sprinter fit test of 25817 N. Dickens Rd in Bunco Ranch, Northern Kootenai County, Idaho (MLS #26-10504 · Active at $998,000 · 2,422 sq ft custom residential living · 3 bed / 3 bath + upper flex loft on 5.08 wooded acres), featuring an integrated 2,300+ sq ft drywall-finished pull-through heated RV shop with 14×14, 10×14, and rear 8×8 insulated roll-up doors, high-lift tracks, 50-amp RV power, and a ceiling-hung Modine Hot Dawg gas unit heater — shown with a 24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT parked diagonally indoors with massive clearance to spare. Listing courtesy of Brad Jordan & Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    contentUrl: 'https://www.youtube.com/watch?v=gt3Q8gIIlDY',
    embedUrl: 'https://www.youtube-nocookie.com/embed/gt3Q8gIIlDY?rel=0',
    sameAs: ['https://www.facebook.com/ShirinBend/videos/1145422521626564/'],
    thumbnail: '/images/dickens-barndo-fit-test/25817-dickens-shirin-14ft-rv-door-sprinter-fit-test.webp',
    publishedAt: '2026-12-05T11:55:00-08:00',
    duration: 'PT31S',
    guideHref:
      '/articles/barndominiums-shouses-shop-homes-north-idaho-coeur-dalene-rathdrum-sandpoint#dickens-barndominium-fit-test',
    guideLabel: 'Read Full North Idaho Barndominium Fit-Test Guide',
    listingHref:
      'https://shirinabplanalp.jacklinrealestate.com/property/263-2610504-25817-n-dickens-rd-athol-ID-83801',
    listingLabel: 'View 25817 N. Dickens Rd on MLS ($998,000)',
    courtesyNote:
      'Listing courtesy of Brad Jordan & Kaitlyn Jordan, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-10504).',
    transcript: [
      '[00:00–00:08] Paved driveway approach and exterior reveal of 25817 N. Dickens Rd in Bunco Ranch (Northern Kootenai County, ID · MLS #26-10504 · $998,000) on 5.08 timbered acres, highlighting the wrap-around covered timber porch, 2,422 sq ft custom residential home (50%+ living-to-shop ratio for residential mortgage underwriting), and integrated 2,300+ sq ft drywall-finished RV/workshop wing framed with 14×14 and 10×14 front insulated steel roll-up doors.',
      '[00:08–00:19] On-site physical fit test with Shirin Abplanalp at the 14 ft × 14 ft overhead RV door and inside the 2,300+ sq ft (MLS spec) pull-through shop bay: a 24 ft 2 in high-roof Mercedes-Benz Sprinter 170 EXT (with rooftop A/C, solar array, and rear hitch rack) parks diagonally indoors beneath high-lift door tracks, LED bay lighting, 50-amp RV shore-power service, a ceiling-hung Modine Hot Dawg gas unit heater, and a rear 8×8 pull-through roll-up door.',
      '[00:19–00:31] Interior residential tour of the 3-bedroom, 3-bath custom living wing featuring a two-story vaulted tongue-and-groove great room with wood stove, chef’s quartz island kitchen, central air conditioning, and upper flex loft with custom iron railing overlooking the living area.',
    ].join('\n\n'),
  },
  {
    slug: '11059-armonia-way-hayden-35ft-rv-shop-tour',
    title: '11059 N. Armonia Way (Hayden, ID) — New Construction Home + 35-Foot Heated RV Shop Tour',
    description:
      'Take a 34-second day-to-twilight architectural tour of 11059 N. Armonia Way in Hayden’s Wyoming Estates (MLS #26-9005 · 3,549 sq ft · 4 bed / 3 bath · 0.27 ac), featuring a detached mini-split heated and cooled RV shop measured on site at 35 ft 0 in clear interior depth × 21 ft 0 in width × 14 ft 3 in ceiling behind a 12-ft high-lift door—field-tested on-site with a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT. Built by West Cliff Homes; listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    contentUrl: 'https://www.youtube.com/watch?v=2ye-tc9Ty-M',
    embedUrl: 'https://www.youtube-nocookie.com/embed/2ye-tc9Ty-M?rel=0',
    sameAs: [
      'https://www.facebook.com/ShirinBend/videos/1157992903265524/',
      'https://www.facebook.com/ShirinBend/videos/1138112659156309/',
    ],
    thumbnail: '/images/hayden-rv-fit-test/wyoming-estates-35ft-heated-rv-shop-hayden.webp',
    publishedAt: '2026-12-03T19:14:35-08:00',
    duration: 'PT34S',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Read Full Hayden RV-Shop Fit-Test Guide',
    listingHref: 'https://shirinabplanalp.jacklinrealestate.com/property/263-269005-11059-n-armonia-way-hayden-lake-ID-83835',
    listingLabel: 'View 11059 N. Armonia Way on MLS ($1.46M)',
    courtesyNote:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-9005).',
    transcript: [
      '[00:00–00:06] Day-to-twilight exterior architectural reveal of 11059 N. Armonia Way in Hayden, Idaho (Wyoming Estates) — 3,549 sq ft, 4 bedrooms, 3 baths on a manicured 0.27-acre in-town lot with white board-and-batten siding, warm cedar accents, 3-car house garage, and wide horizontal wood privacy gate leading to the matching detached RV shop.',
      '[00:06–00:14] Interior tour of the vaulted great room with floor-to-ceiling stone fireplace and custom built-ins, flowing into the gourmet chef’s kitchen featuring an oversized quartz island, custom cabinetry, professional-grade range, and walk-in pantry.',
      '[00:14–00:21] Main-level spa primary suite with dual vanities, freestanding soaking tub, walk-in tile shower, and covered rear patio opening onto the fenced backyard.',
      '[00:21–00:34] Gated paved side-yard RV drive and on-site fit test inside the detached heated and air-conditioned RV shop: measured on site at 35 ft 0 in (420") clear interior depth × 21 ft 0 in (252") drywall-to-drywall width × 14 ft 3 in (171") ceiling height behind a 12 ft 0 in high-lift overhead door, equipped with Samsung WindFree mini-split HVAC, recessed LED strip lighting, and a 50-amp NEMA 14-50R (125/250V) RV shore-power outlet — shown with Shirin Abplanalp and a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked completely inside with 10 ft 10 in of length margin to spare.',
    ].join('\n\n'),
  },
  {
    slug: '11033-armonia-way-hayden-rv-garage-tour',
    title: '11033 N. Armonia Way (Hayden, ID) — Contemporary Home + Detached Heated RV Garage Tour',
    description:
      'Tour 11033 N. Armonia Way in Hayden’s Wyoming Estates (MLS #26-11002 · 3,397 sq ft · 3 bed + office / 3.5 bath · 0.27 ac), showcasing paved double-gated side-yard RV parking, vaulted open-concept living with an expansive quartz island kitchen, and a matching detached heated and cooled RV garage/shop (12-ft high-lift door, 14 ft 3 in ceiling, 26 ft 5 in tape-measured interior depth, and 50A RV shore power) fit-tested on-site with a 24 ft 2 in Sprinter 170 EXT. Built by West Cliff Homes; listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate.',
    contentUrl: 'https://www.youtube.com/watch?v=FQptYFsoqtY',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FQptYFsoqtY?rel=0',
    sameAs: [
      'https://www.facebook.com/ShirinBend/videos/beautiful-home-incredible-shop-endless-possibilities-love-the-north-idaho-lifest/929581120143926/',
    ],
    thumbnail: '/images/hayden-rv-fit-test/11033-armonia-charcoal-26ft-rv-shop-shirin.webp',
    publishedAt: '2026-12-03T19:05:52-08:00',
    duration: 'PT20S',
    guideHref: '/articles/homes-with-shops-rv-garages-coeur-dalene-hayden-dalton-gardens#wyoming-estates-fit-test',
    guideLabel: 'Compare 11059 vs. 11033 Shop Depth Math',
    listingHref: 'https://shirinabplanalp.jacklinrealestate.com/property/263-2611002-11033-n-armonia-way-hayden-ID-83835',
    listingLabel: 'View 11033 N. Armonia Way on MLS ($1.44M)',
    courtesyNote:
      'Built by West Cliff Homes · Listing courtesy of Jennifer Mandel, Berkshire Hathaway HomeServices Jacklin Real Estate (MLS #26-11002).',
    transcript: [
      '[00:00–00:05] Charcoal-and-stone contemporary front elevation of 11033 N. Armonia Way in Hayden’s Wyoming Estates (3,397 sq ft, 3 bedrooms + dedicated office, 3.5 baths on 0.27 acres), highlighting the wide driveway and double cedar side-yard RV gates.',
      '[00:05–00:12] Vaulted open-concept great room with statement fireplace and natural light, opening to an expansive quartz island and custom cabinetry kitchen with designer lighting and walk-in storage.',
      '[00:12–00:20] Paver walkway and gated side-yard pad leading to the matching charcoal detached heated and cooled RV garage/shop — verified on-site with Shirin Abplanalp and a 24 ft 2 in Mercedes-Benz Sprinter 170 EXT parked inside: 12 ft 0 in high-lift overhead door (~10 ft wide opening, ~14+ ft interior width), 14 ft 3 in ceiling height, 26 ft 5 in (317") tape-measured clear interior depth (~27 inches combined front/rear buffer for the bare van), mini-split heat/AC, dedicated subpanel, and 50-amp NEMA 14-50R RV shore power.',
    ].join('\n\n'),
  },
  {
    slug: 'coeur-dalene-waterfront-floating-boardwalk-marina-tour',
    title:
      'Downtown Coeur d’Alene Waterfront, Seaplane Dock & Floating Boardwalk Marina Walk',
    description:
      'Take a 27-second shoreline walk along downtown Coeur d’Alene’s Lake Coeur d’Alene waterfront — from a lakeside louvered pergola patio overlooking Tubbs Hill onto the 3,300-foot Coeur d’Alene Resort Floating Boardwalk & 362-slip Boardwalk Marina, passing the lakefront seaplane dock and downtown park plaza steps from Sherman Avenue, Sanders Beach, and Fort Grounds.',
    contentUrl: 'https://www.youtube.com/shorts/eKN3yRpXuYY',
    embedUrl: 'https://www.youtube-nocookie.com/embed/eKN3yRpXuYY?rel=0',
    thumbnail: '/images/community-atlas/coeur-dalene-idaho.webp',
    publishedAt: '2026-10-12T11:22:48-07:00',
    duration: 'PT27S',
    aspectRatio: '9 / 16',
    guideHref:
      '/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille',
    guideLabel: 'Read North Idaho Lakefront & Dock Permit Guide',
    listingHref: IDX_SEARCH_BY_AREA['coeur-dalene-idaho'],
    listingLabel: 'Browse Coeur d’Alene Homes on MLS',
    transcript: [
      '[00:00–00:04] Waterfront patio lounge beneath a louvered pergola with string lights and flower planters looking out across calm Lake Coeur d’Alene water toward forested Tubbs Hill and shoreline hills.',
      '[00:05–00:14] Walking onto the wooden Floating Boardwalk with white nautical rope railings overlooking Lake Coeur d’Alene, the lakefront seaplane dock with a moored floatplane, and pine-covered mountains.',
      '[00:15–00:24] Shoreline pan across The Coeur d’Alene Resort marina grounds, waterfront park plaza lawn, manicured gardens, and neighboring downtown Coeur d’Alene towers (including Parkside Tower) steps from Sherman Avenue, Fort Grounds, and Sanders Beach.',
      '[00:25–00:27] Close-up of The Boardwalk Marina bronze landmark plaque welcoming visitors to the 3,300-foot Floating Boardwalk and 362-slip Lake Coeur d’Alene marina.',
    ].join('\n\n'),
  },
  {
    slug: 'bhhs-jacklin-north-idaho-winter-community-holiday-gathering',
    title: 'Hot Cocoa, Reindeer, Santa and Unexpected Snow | Holiday Fun in North Idaho',
    description:
      'Take a 34-second glimpse into four-season community life in North Idaho at Berkshire Hathaway HomeServices Jacklin Real Estate’s outdoor winter holiday gathering in Coeur d’Alene — featuring live reindeer, hot cocoa beneath the BHHS Jacklin Real Estate canopy, and fresh December snowfall.',
    contentUrl: 'https://www.youtube.com/watch?v=CNYX75uTbyA',
    embedUrl: 'https://www.youtube-nocookie.com/embed/CNYX75uTbyA?rel=0',
    thumbnail: '/images/north-idaho-snowfall-ranking.webp',
    publishedAt: '2026-12-12T12:46:04-08:00',
    duration: 'PT34S',
    guideHref: '/articles/when-to-move-coeur-dalene-month-by-month-buyer-guide',
    guideLabel: 'Read Month-by-Month Coeur d’Alene Four-Season Guide',
    courtesyNote:
      'Hosted by Berkshire Hathaway HomeServices Jacklin Real Estate · Filmed on site in Coeur d’Alene, Idaho (@ThisIsNorthIdaho).',
    transcript: [
      '[00:00–00:10] Fresh evening December snowfall arriving right on cue over Berkshire Hathaway HomeServices Jacklin Real Estate’s outdoor community holiday gathering in Coeur d’Alene, Idaho, framed by evergreens and winter lights.',
      '[00:10–00:22] Live reindeer in jingle-bell harnesses and a winter petting enclosure greeting neighbors and guests out in the falling North Idaho snow.',
      '[00:22–00:34] Neighbors warming up at the outdoor hot cocoa station beneath the Berkshire Hathaway HomeServices Jacklin Real Estate canopy tent as snow falls across the plaza.',
    ].join('\n\n'),
  },
]

export function getVideoBySlug(slug: string): Video | undefined {
  return videos.find((v) => v.slug === slug)
}
