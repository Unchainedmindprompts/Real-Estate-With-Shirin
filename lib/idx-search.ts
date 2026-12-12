// Shirin's kvCORE agent IDX site (BHHS Jacklin Real Estate).
// Search URLs were captured from live searches on the agent site on
// 2026-10-15 and verified against the rendered results (result counts and
// listing cities matched the location filter in each case). The `pak`
// parameter is kvCORE's opaque location code; it differs per location and
// cannot be derived from the place name, so each URL is stored in full.

export const KVCORE_BASE = "https://shirinabplanalp.jacklinrealestate.com";

const SEARCH_PARAMS =
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=5&types%5B%5D=4" +
  "&types%5B%5D=8&types%5B%5D=12&types%5B%5D=15&types%5B%5D=20" +
  "&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+DESC&rtype=grid";

function searchUrl(display: string, pak: string) {
  return `${KVCORE_BASE}/index.php?${SEARCH_PARAMS}&display=${encodeURIComponent(
    display
  )}&pak=${encodeURIComponent(pak)}`;
}

// Keyed by area page slug. Verified 2026-10-15:
// Post Falls 188 results, Coeur d'Alene 290, Hayden 94, Rathdrum 85,
// Sandpoint 93, Kootenai County 1,600, Bonner County 1,046.
// (Counts reflect the full parameter set above, which limits results to
// Active + Coming Soon listings; dropping the statuses parameters widens
// the search to all statuses and inflates the counts.)
export const IDX_SEARCH_BY_AREA: Record<string, string> = {
  "post-falls-idaho": searchUrl("Post Falls", "city:g30_c2kz6zng"),
  "coeur-dalene-idaho": searchUrl("Coeur d'Alene", "city:g30_c2kzqk60"),
  "hayden-idaho": searchUrl("Hayden", "city:g30_c2kzy0h0"),
  "rathdrum-idaho": searchUrl("Rathdrum", "city:g30_c2kzujd7"),
  "sandpoint-idaho": searchUrl("Sandpoint", "city:g30_c2t4et79"),
  "kootenai-county": searchUrl("Kootenai", "county:g40_c2mp0qu7"),
  "bonner-county": searchUrl("Bonner", "county:g40_c2t4f8v8"),
};

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-11-23:
// `yearbuilt=2025` with Active (`0`) + Coming Soon (`57`) returns 37 live
// new/recent-construction listings in Post Falls ($375.6K twin homes to $2.589M
// custom riverfront to-be-built). Do NOT add `options[]=newconstruction` —
// Coeur d'Alene MLS does not populate that kvCORE checkbox flag (returns 0).
export const IDX_NEW_CONSTRUCTION_POST_FALLS =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=5&types%5B%5D=4" +
  "&types%5B%5D=8&types%5B%5D=12&types%5B%5D=15&types%5B%5D=20" +
  "&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=2025&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Post Falls")}&pak=${encodeURIComponent("city:g30_c2kz6zng")}`;

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-12-02:
// `yearbuilt=2025` with Active (`0`) + Coming Soon (`57`) returns 23 live
// new/recent-construction listings in Hayden ($549K+ including Honeysuckle
// Glade's 8517 Avalanche Ln & 8429 Snowflake Ln at $579,000).
export const IDX_NEW_CONSTRUCTION_HAYDEN =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=5&types%5B%5D=4" +
  "&types%5B%5D=8&types%5B%5D=12&types%5B%5D=15&types%5B%5D=20" +
  "&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=2025&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Hayden")}&pak=${encodeURIComponent("city:g30_c2kzy0h0")}`;

export const IDX_NEW_CONSTRUCTION_RATHDRUM =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=5&types%5B%5D=4" +
  "&types%5B%5D=8&types%5B%5D=12&types%5B%5D=15&types%5B%5D=20" +
  "&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=2025&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Rathdrum")}&pak=${encodeURIComponent("city:g30_c2kzujd7")}`;

export const IDX_NEW_CONSTRUCTION_COEUR_DALENE =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=5&types%5B%5D=4" +
  "&types%5B%5D=8&types%5B%5D=12&types%5B%5D=15&types%5B%5D=20" +
  "&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=2025&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Coeur d'Alene")}&pak=${encodeURIComponent("city:g30_c2kzqk60")}`;

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-12-11:
// `types[]=2` (Condos) + `yearbuilt=2025` + Active (`0`) / Coming Soon (`57`)
// in Coeur d'Alene returns 24 live new-construction condominiums/townhome-style
// residences ($449,995+ at D.R. Horton Pinewood and $639,995–$799,995+ at
// D.R. Horton Grand Mill along the Spokane River).
export const IDX_NEW_CONSTRUCTION_CONDOS_COEUR_DALENE =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=2&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=2025&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Coeur d'Alene")}&pak=${encodeURIComponent("city:g30_c2kzqk60")}`;

export const IDX_NEW_CONSTRUCTION_SANDPOINT =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=5&types%5B%5D=4" +
  "&types%5B%5D=8&types%5B%5D=12&types%5B%5D=15&types%5B%5D=20" +
  "&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=2025&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Sandpoint")}&pak=${encodeURIComponent("city:g30_c2t4et79")}`;

// Verified 2026-11-23: kvCORE's public `3+ Garage` / `RV Access` / `Shop`
// checkboxes and free-text `keywords` do not reliably filter Coeur d'Alene MLS
// shop/RV-bay remarks (returning either 0 results or all unfiltered homes).
// Numeric `minacres=0.25` + `types[]=1` (Single Family Active + Coming Soon)
// reliably filters to quarter-acre-plus homesites capable of RV pads/shops.
export const IDX_SHOP_LOT_CANDIDATES_POST_FALLS =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.25&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Post Falls")}&pak=${encodeURIComponent("city:g30_c2kz6zng")}`;

export const IDX_SHOP_LOT_CANDIDATES_RATHDRUM =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.25&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Rathdrum")}&pak=${encodeURIComponent("city:g30_c2kzujd7")}`;

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-11-30:
// Coeur d'Alene 0.25+ ac Single-Family: 28 active results ($499K+)
// Hayden 0.25+ ac Single-Family: 26 active results ($430K+)
// Kootenai County 0.5+ ac Single-Family (covers Dalton Gardens, Hayden, Athol, Spirit Lake): 259 active results
// Sandpoint 0.25+ ac Single-Family: 7 active results ($429K–$4.75M)
// Bonner County 0.5+ ac Single-Family (covers Sagle, rural Sandpoint, Blanchard, Priest River): 221 active results
export const IDX_SHOP_LOT_CANDIDATES_COEUR_DALENE =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.25&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Coeur d'Alene")}&pak=${encodeURIComponent("city:g30_c2kzqk60")}`;

export const IDX_SHOP_LOT_CANDIDATES_HAYDEN =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.25&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Hayden")}&pak=${encodeURIComponent("city:g30_c2kzy0h0")}`;

export const IDX_SHOP_LOT_CANDIDATES_KOOTENAI_HALF_ACRE =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.5&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Kootenai")}&pak=${encodeURIComponent("county:g40_c2mp0qu7")}`;

export const IDX_SHOP_LOT_CANDIDATES_SANDPOINT =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.25&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Sandpoint")}&pak=${encodeURIComponent("city:g30_c2t4et79")}`;

export const IDX_SHOP_LOT_CANDIDATES_BONNER_HALF_ACRE =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0.5&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Bonner")}&pak=${encodeURIComponent("county:g40_c2t4f8v8")}`;

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-12-02:
// Public kvCORE has zero ADU / Guest House / Casita / In-Law checkboxes across
// all 42 Advanced Search options, and plain `keywords=ADU` returns all 726
// Kootenai County SFH unfiltered. However, structured MLS field token
// `keywords=Other+Structures%3DGuest+House` cleanly filters to the 27 active
// tagged Guest-House / ADU listings across Kootenai County, while `beds=4&baths=3&minfootage=2600`
// surfaces 217 multi-generational SFH candidates (daylight-basement suites,
// dual-primary homes, and untagged carriage houses).
export const IDX_GUEST_HOUSE_TAGGED_KOOTENAI =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0" +
  "&keywords=Other+Structures%3DGuest+House" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Kootenai")}&pak=${encodeURIComponent("county:g40_c2mp0qu7")}`;

export const IDX_MULTIGEN_CANDIDATES_KOOTENAI =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=4&baths=3" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=2600&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Kootenai")}&pak=${encodeURIComponent("county:g40_c2mp0qu7")}`;

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-12-03:
// `Architectural Style=Barndominium` and `Architectural Style=Shouse` return 0
// results in Kootenai County and Bonner County because Coeur d'Alene MLS (263-)
// agents classify shop-homes under standard Single Family styles and describe
// the post-frame/shouse build in remarks. Structured `Other Structures=Workshop`
// + 1+ acre SFH + 1–20 acre Land (`types[]=5`) cleanly surface active workshop
// homes and buildable residential barndominium homesites across both counties:
export const IDX_WORKSHOP_HOMES_KOOTENAI =
  "https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=0&maxacres=0&yearbuilt=0&maxyearbuilt=0&walkscore=0&sortby=listings.price+ASC&rtype=grid&keywords=Other%20Structures%3DWorkshop&display=Kootenai&pak=county%3Ag40_c2mp0qu7";

export const IDX_WORKSHOP_HOMES_BONNER =
  "https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=0&maxacres=0&yearbuilt=0&maxyearbuilt=0&walkscore=0&sortby=listings.price+ASC&rtype=grid&keywords=Other%20Structures%3DWorkshop&display=Bonner&pak=county%3Ag40_c2t4f8v8";

export const IDX_ONE_ACRE_SFH_KOOTENAI =
  "https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=1&maxacres=0&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=&sortby=listings.price+ASC&rtype=grid&display=Kootenai&pak=county%3Ag40_c2mp0qu7";

export const IDX_ONE_ACRE_SFH_BONNER =
  "https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=1&maxacres=0&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=&sortby=listings.price+ASC&rtype=grid&display=Bonner&pak=county%3Ag40_c2t4f8v8";

export const IDX_BARNDO_LAND_KOOTENAI_1_TO_20_AC =
  "https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=5&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=1&maxacres=20&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=&sortby=listings.price+ASC&rtype=grid&display=Kootenai&pak=county%3Ag40_c2mp0qu7";

export const IDX_BARNDO_LAND_BONNER_1_TO_20_AC =
  "https://shirinabplanalp.jacklinrealestate.com/index.php?advanced=1&min=0&max=100000000&beds=0&baths=0&types%5B%5D=5&statuses%5B%5D=0&statuses%5B%5D=57&minfootage=0&maxfootage=30000&minacres=1&maxacres=20&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=&sortby=listings.price+ASC&rtype=grid&display=Bonner&pak=county%3Ag40_c2t4f8v8";

// Verified live on shirinabplanalp.jacklinrealestate.com on 2026-12-05:
// Dalton Gardens City (`pak=city:g30_c2kzwc6z`) Active (`0`) + Coming Soon (`57`)
// Single-Family (`types[]=1`) returns 6 live listings ($799,000–$1,500,000).
export const IDX_SHOP_LOT_CANDIDATES_DALTON_GARDENS =
  `${KVCORE_BASE}/index.php?` +
  "advanced=1&min=0&max=100000000&beds=0&baths=0" +
  "&types%5B%5D=1&statuses%5B%5D=0&statuses%5B%5D=57" +
  "&minfootage=0&maxfootage=30000&minacres=0&maxacres=0" +
  "&yearbuilt=0&maxyearbuilt=0&walkscore=0&keywords=" +
  "&sortby=listings.price+ASC&rtype=grid" +
  `&display=${encodeURIComponent("Dalton Gardens")}&pak=${encodeURIComponent("city:g30_c2kzwc6z")}`;
