// Single source of truth for Real Estate With Shirin public business facts,
// agent credentials, brokerage details, contact channels, and North Idaho
// service-area definitions. Import from here across UI components, JSON-LD
// schema builders, Markdown mirrors, llms.txt generators, and inquiry routes.

export const BASE_URL = 'https://www.realestatewithshirin.com'

// Agent & practice identity
export const AGENT_NAME = 'Shirin Abplanalp'
export const BRAND_NAME = 'Real Estate With Shirin'
export const AGENT_JOB_TITLE = 'Licensed REALTOR®'
export const AGENT_DESIGNATION = 'SRES®'
export const AGENT_DESIGNATION_FULL = 'Seniors Real Estate Specialist® (SRES®)'
export const LICENSE_NUMBER = '1371861'
export const LICENSE_LABEL = `Idaho Real Estate License #${LICENSE_NUMBER}`
export const LICENSE_SHORT_LABEL = `Idaho License #${LICENSE_NUMBER}`

// Location-agnostic career credentials
export const CAREER_YEARS_STAT = '11+'
export const CAREER_YEARS_LABEL = 'years in residential real estate'
export const CAREER_TRANSACTIONS_STAT = '100+'
export const CAREER_TRANSACTIONS_LABEL = 'closed personal transactions'
export const CAREER_TOP_PRODUCER_STAT = '5×'
export const CAREER_TOP_PRODUCER_LABEL = 'career Top Producer · SRES®'

// Brokerage identity (independently owned & operated franchisee)
export const BROKERAGE_NAME = 'Berkshire Hathaway HomeServices Jacklin Real Estate'
export const BROKERAGE_SHORT_NAME = 'BHHS Jacklin Real Estate'
export const BROKERAGE_URL = 'https://www.jacklinrealestate.com/'
export const BROKERAGE_PHONE = '+1-208-758-7474'
export const BROKERAGE_PHONE_DISPLAY = '(208) 758-7474'
export const BROKERAGE_STREET = '1927 W. Riverstone Drive'
export const BROKERAGE_CITY = "Coeur d'Alene"
export const BROKERAGE_STATE = 'ID'
export const BROKERAGE_POSTAL_CODE = '83814'
export const BROKERAGE_COUNTRY = 'US'
export const BROKERAGE_ADDRESS_LINE = `${BROKERAGE_STREET}, ${BROKERAGE_CITY}, ${BROKERAGE_STATE} ${BROKERAGE_POSTAL_CODE}`

export const BROKERAGE_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: BROKERAGE_STREET,
  addressLocality: BROKERAGE_CITY,
  addressRegion: BROKERAGE_STATE,
  postalCode: BROKERAGE_POSTAL_CODE,
  addressCountry: BROKERAGE_COUNTRY,
} as const

export const BHHS_FRANCHISEE_DISCLOSURE =
  '© 2026 BHH Affiliates, LLC. An independently owned and operated franchisee of BHH Affiliates, LLC. Berkshire Hathaway HomeServices and the Berkshire Hathaway HomeServices symbol are registered service marks of Columbia Insurance Company, a Berkshire Hathaway affiliate. Equal Housing Opportunity.'

// Direct contact channels
export const PHONE = '+1-208-660-7468'
export const PHONE_HREF = 'tel:+12086607468'
export const PHONE_DISPLAY = '(208) 660-7468'
export const EMAIL = 'dreamlifeinidaho@gmail.com'
export const FACEBOOK_URL = 'https://www.facebook.com/ShirinBend'
export const INSTAGRAM_HANDLE = '@thisisnorthidaho'
export const INSTAGRAM_URL = 'https://www.instagram.com/thisisnorthidaho/'
export const YOUTUBE_HANDLE = '@ThisIsNorthIdaho'
export const YOUTUBE_URL = 'https://www.youtube.com/@ThisIsNorthIdaho'
export const KVCORE_URL = 'https://shirinabplanalp.jacklinrealestate.com/'

// Canonical media assets
export const AGENT_IMAGE = `${BASE_URL}/images/shirin-abplanalp.jpg`
export const LOGO_URL = `${BASE_URL}/logo.png`
export const LOGO_WIDTH = 512
export const LOGO_HEIGHT = 512

export const PORTRAIT_2026 = `${BASE_URL}/images/shirin-portrait-2026.png`
export const PORTRAIT_2026_WIDTH = 1448
export const PORTRAIT_2026_HEIGHT = 1086

// Marketed North Idaho service areas (1:1 parity with Footer.tsx & schema @graph)
export const PRIMARY_SERVICE_AREAS = [
  'Post Falls',
  "Coeur d'Alene",
  'Hayden',
  'Rathdrum',
  'Sandpoint',
  'Kootenai County',
  'Bonner County',
] as const

export const REGIONAL_SERVICE_AREAS = ['North Idaho', 'Northern Idaho'] as const

export const SERVICE_AREA_LINKS = [
  { label: 'Post Falls', href: '/areas/post-falls-idaho' },
  { label: "Coeur d'Alene", href: '/areas/coeur-dalene-idaho' },
  { label: 'Hayden', href: '/areas/hayden-idaho' },
  { label: 'Rathdrum', href: '/areas/rathdrum-idaho' },
  { label: 'Sandpoint', href: '/areas/sandpoint-idaho' },
  { label: 'Kootenai County', href: '/areas/kootenai-county' },
  { label: 'Bonner County', href: '/areas/bonner-county' },
] as const
