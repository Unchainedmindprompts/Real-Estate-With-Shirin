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
    const retiredRoutes: ReadonlyArray<readonly [string, string]> = [
      // Retired legacy meta-SEO blog post -> live /videos catalog
      ['/blog/video-authority-layer-ai-discovery-2026', '/videos'],
      // Articles retired November 13, 2026 (content audit cleanup: 8 removed, 3 folded into parents)
      [
        '/articles/north-idaho-geographic-jackpot-coeur-dalene-post-falls-corridor',
        '/articles/best-places-to-live-in-north-idaho-2026-guide',
      ],
      ['/articles/why-honored-joining-berkshire-hathaway-jacklin-real-estate', '/about'],
      [
        '/articles/is-it-a-good-time-to-buy-home-northern-idaho',
        '/articles/north-idaho-housing-market-update',
      ],
      [
        '/articles/how-to-find-realtor-post-falls-idaho',
        '/articles/best-realtor-north-idaho-how-to-choose',
      ],
      [
        '/articles/why-home-buyers-feel-like-theyre-doing-their-realtors-job',
        '/articles/best-realtor-north-idaho-how-to-choose',
      ],
      [
        '/articles/trutina-at-north-place-senior-community-post-falls-buyer-guide',
        '/articles/55-plus-single-level-new-construction-post-falls-idaho',
      ],
      ['/articles/sres-designation-real-estate-after-55-north-idaho', '/about'],
      [
        '/articles/buying-north-idaho-home-before-selling-current-bridge-financing-options',
        '/articles/selling-a-home-north-idaho-what-your-home-is-worth',
      ],
      // Folded into parent articles November 13, 2026
      [
        '/articles/earthquake-insurance-idaho-homeowners-policy',
        '/articles/homeowners-insurance-idaho-cost-wildfire-flood-coverage',
      ],
      [
        '/articles/idaho-land-due-diligence-water-mineral-rights-flood-zones',
        '/articles/buying-land-north-idaho-cost-per-acre-perc-power-access',
      ],
      [
        '/articles/lakefront-due-diligence-north-idaho-shoreline-rules',
        '/articles/buying-lakefront-property-north-idaho-lake-coeur-dalene-hayden-lake-pend-oreille',
      ],
    ]

    return retiredRoutes.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}.md`, destination: `${destination}.md`, permanent: true },
    ])
  },
};

export default nextConfig;
