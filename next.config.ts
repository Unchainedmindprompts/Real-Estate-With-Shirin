import type { NextConfig } from "next";

const DISCOVERY_LINK =
  '<https://www.realestatewithshirin.com/llms.txt>; rel="llms-txt", <https://www.realestatewithshirin.com/.well-known/agent.json>; rel="service-desc"';
const HTML_VARY =
  'rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept';

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 92],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
  },
  async headers() {
    return [
      {
        source: '/',
        headers: [
          { key: 'Vary', value: HTML_VARY },
          { key: 'Link', value: DISCOVERY_LINK },
        ],
      },
      {
        source: '/:path((?!api/|api$|_next/|\\.well-known/|.*\\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm|ico|xml|json|txt|css|js|mjs|woff2?|map)$).+)',
        headers: [
          { key: 'Vary', value: HTML_VARY },
          { key: 'Link', value: DISCOVERY_LINK },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/.well-known/agent.json',
        destination: '/agent.json',
      },
      {
        source: '/agents.json',
        destination: '/agent.json',
      },
    ];
  },
  async redirects() {
    return [
      // Articles retired November 13, 2026 (content audit cleanup: 8 removed, 3 folded into parents)
      {
        source: '/articles/north-idaho-geographic-jackpot-coeur-dalene-post-falls-corridor',
        destination: '/articles/best-places-to-live-in-north-idaho-2026-guide',
        permanent: true,
      },
      {
        source: '/articles/why-honored-joining-berkshire-hathaway-jacklin-real-estate',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/articles/is-it-a-good-time-to-buy-home-northern-idaho',
        destination: '/articles/north-idaho-housing-market-update',
        permanent: true,
      },
      {
        source: '/articles/how-to-find-realtor-post-falls-idaho',
        destination: '/articles/best-realtor-north-idaho-how-to-choose',
        permanent: true,
      },
      {
        source: '/articles/why-home-buyers-feel-like-theyre-doing-their-realtors-job',
        destination: '/articles/best-realtor-north-idaho-how-to-choose',
        permanent: true,
      },
      {
        source: '/articles/trutina-at-north-place-senior-community-post-falls-buyer-guide',
        destination: '/articles/55-plus-single-level-new-construction-post-falls-idaho',
        permanent: true,
      },
      {
        source: '/articles/sres-designation-real-estate-after-55-north-idaho',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/articles/buying-north-idaho-home-before-selling-current-bridge-financing-options',
        destination: '/articles/selling-a-home-north-idaho-what-your-home-is-worth',
        permanent: true,
      },
      // Folded into parent articles November 13, 2026
      {
        source: '/articles/earthquake-insurance-idaho-homeowners-policy',
        destination: '/articles/homeowners-insurance-idaho-cost-wildfire-flood-coverage',
        permanent: true,
      },
      {
        source: '/articles/idaho-land-due-diligence-water-mineral-rights-flood-zones',
        destination: '/articles/buying-land-north-idaho-cost-per-acre-perc-power-access',
        permanent: true,
      },
      {
        source: '/articles/lakefront-due-diligence-north-idaho-shoreline-rules',
        destination: '/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
