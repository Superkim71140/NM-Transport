import routes from '../data/long-haul-routes.json';
import { AREA_ZONES } from '../data/zones';
import { getIndexableLocationSlugs } from '../data/locations';
import { portfolioItems } from '../data/portfolio';
import { SITE_URL } from '../data/site-config';

export interface SitemapEntry {
  url: string;
  lastModified: Date;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  images?: string[];
}

/**
 * Truthful `lastModified` values.
 *
 * The previous implementation used `const now = new Date()`, which told Google
 * that all ~100 URLs changed on every request. Google treats an always-changing
 * lastmod as noise and ignores it — or worse, distrusts the whole sitemap.
 *
 * Each constant below is a real content-review date:
 *  - 2026-11-30 = Phase 10 SEO/AEO rebuild (this release)
 *  - 2026-09-29 = last real content commit before Phase 10 (git: src/app/works)
 *  - 2026-06-13 = legacy blog articles, unchanged
 *
 * Bump a constant ONLY when the visible content of that section actually changes.
 */
const LAST_MODIFIED = {
  home: '2026-12-02',
  services: '2026-12-02',
  contact: '2026-12-02',
  works: '2026-12-02',
  areas: '2026-12-02',
  locations: '2026-12-02',
  routes: '2026-12-02',
  blogLegacy: '2026-12-02',
  blogUltimate: '2026-12-02',
  blogCondo: '2026-12-02',
  blogNew: '2026-12-02',
  blogHub: '2026-12-02',
} as const;

const toDate = (iso: string): Date => new Date(`${iso}T00:00:00+07:00`);

export function getSitemapEntries(): SitemapEntry[] {
  const domain = SITE_URL;

  // 1. Homepage
  const homePage: SitemapEntry[] = [
    {
      url: domain,
      lastModified: toDate(LAST_MODIFIED.home),
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${domain}/images/hero/nm18-enclosed-pickup-moving-hero-wide.webp`,
        `${domain}/images/hero/nm18-transport-nationwide-service-hero.webp`,
        `${domain}/images/portfolio/nm18-team-trolley-house-moving-loading.webp`,
        `${domain}/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp`,
        `${domain}/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp`,
        `${domain}/images/portfolio/nm18-night-service-24h-moving-truck.webp`,
      ],
    },
  ];

  // 2. Core service pages
  const serviceImages: Record<string, string[]> = {
    '/service/moving': [
      `${domain}/images/portfolio/nm18-team-trolley-house-moving-loading.webp`,
      `${domain}/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp`,
      `${domain}/images/portfolio/nm18-night-service-24h-moving-truck.webp`,
    ],
    '/service/moto': [
      `${domain}/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp`,
      `${domain}/images/portfolio/nm18-vespa-scooter-door-to-door-delivery.webp`,
      `${domain}/images/portfolio/nm18-multi-truck-wrapped-scooter-fleet.webp`,
      `${domain}/images/portfolio/nm18-bikeshop-multi-motorcycle-charter.webp`,
    ],
    '/service/pets': [`${domain}/images/services/nm18-pet-taxi-service.webp`],
    '/service/cargo': [
      `${domain}/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp`,
      `${domain}/images/portfolio/nm18-forklift-drum-loading-enclosed-pickup.webp`,
      `${domain}/images/portfolio/nm18-forklift-cable-reel-factory-cargo.webp`,
      `${domain}/images/portfolio/nm18-pallet-industrial-cargo-enclosed-pickup.webp`,
      `${domain}/images/portfolio/nm18-wooden-crate-machinery-enclosed-pickup.webp`,
    ],
  };

  const servicePages: SitemapEntry[] = [
    '/service/moving',
    '/service/moto',
    '/service/pets',
    '/service/cargo',
  ].map((route) => ({
    url: `${domain}${route}`,
    lastModified: toDate(LAST_MODIFIED.services),
    changeFrequency: 'monthly',
    priority: 0.9,
    images: serviceImages[route],
  }));

  // 3. Authority & conversion pages
  const corePages: SitemapEntry[] = [
    {
      url: `${domain}/works`,
      lastModified: toDate(LAST_MODIFIED.works),
      changeFrequency: 'monthly',
      priority: 0.8,
      images: portfolioItems.map((item) => `${domain}${item.imgSrc}`),
    },
    {
      url: `${domain}/contact`,
      lastModified: toDate(LAST_MODIFIED.contact),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ];

  // 4. Area hub + zone hubs (10 zones)
  const areaPages: SitemapEntry[] = [
    {
      url: `${domain}/area`,
      lastModified: toDate(LAST_MODIFIED.areas),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...Object.values(AREA_ZONES).map((zone) => ({
      url: `${domain}/area/${zone.slug}`,
      lastModified: toDate(LAST_MODIFIED.areas),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
      images: Array.from(
        new Set([
          `${domain}${zone.coverImage}`,
          ...(zone.slug === 'thonburi'
            ? [
                `${domain}/images/portfolio/nm18-team-trolley-house-moving-loading.webp`,
                `${domain}/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp`,
              ]
            : []),
        ])
      ),
    })),
  ];

  // 5. Blog / educational content
  const blogPages: SitemapEntry[] = [
    {
      url: `${domain}/blog`,
      lastModified: toDate(LAST_MODIFIED.blogHub),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${domain}/blog/ultimate-moving-guide`,
      lastModified: toDate(LAST_MODIFIED.blogUltimate),
      changeFrequency: 'yearly',
      priority: 0.65,
      images: [
        `${domain}/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp`,
        `${domain}/images/portfolio/S__2531422.webp`,
        `${domain}/images/portfolio/nm18-night-service-24h-moving-truck.webp`,
      ],
    },
    {
      url: `${domain}/blog/packing-fragile-items`,
      lastModified: toDate(LAST_MODIFIED.blogLegacy),
      changeFrequency: 'yearly',
      priority: 0.6,
      images: [
        `${domain}/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp`,
        `${domain}/images/portfolio/S__2531422.webp`,
        `${domain}/images/portfolio/S__2531424.webp`,
      ],
    },
    {
      url: `${domain}/blog/condo-moving-thonburi-bangkok`,
      lastModified: toDate(LAST_MODIFIED.blogCondo),
      changeFrequency: 'monthly',
      priority: 0.75,
      images: [
        `${domain}/images/portfolio/nm18-team-trolley-house-moving-loading.webp`,
        `${domain}/images/portfolio/S__2531426.webp`,
        `${domain}/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp`,
      ],
    },
    {
      url: `${domain}/blog/pet-transport-bangkok-chonburi-rayong`,
      lastModified: toDate(LAST_MODIFIED.blogNew),
      changeFrequency: 'monthly',
      priority: 0.75,
      images: [
        `${domain}/images/services/nm18-pet-taxi-service.webp`,
        `${domain}/images/portfolio/S__2531423.webp`,
        `${domain}/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp`,
      ],
    },
  ];

  // 6. District / location pages — ACTIVE slugs only.
  //    Aliases (302/301 redirects) and pending_verification (noindex) are excluded
  //    so the sitemap never advertises a redirect or a noindexed URL.
  const locationPages: SitemapEntry[] = getIndexableLocationSlugs().map((slug) => ({
    url: `${domain}/location/${slug}`,
    lastModified: toDate(LAST_MODIFIED.locations),
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  // 7. Interprovincial route hub + route detail pages
  const routeHub: SitemapEntry[] = [
    {
      url: `${domain}/route`,
      lastModified: toDate(LAST_MODIFIED.routes),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  const routePages: SitemapEntry[] = routes.map((route) => ({
    url: `${domain}/route/${route.originSlug}/${route.destinationSlug}`,
    lastModified: toDate(LAST_MODIFIED.routes),
    changeFrequency: 'monthly',
    priority: route.isTopRoute ? 0.8 : 0.7,
  }));

  return [
    ...homePage,
    ...servicePages,
    ...corePages,
    ...areaPages,
    ...routeHub,
    ...routePages,
    ...blogPages,
    ...locationPages,
  ];
}
