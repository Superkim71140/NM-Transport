/**
 * src/data/zones.ts
 *
 * Composed zone-hub registry consumed by /area, /area/[zone], the sitemap and
 * any component that needs the full hub list.
 *
 * Composition (not duplication):
 *   BASE_ZONES (area-zones.ts)              → 5 legacy hubs (thonburi, bangkok-inner,
 *                                             perimeter, chiangmai, chiangrai)
 *   THONBURI_OVERLAY                        → expands thonburi to 15 เขต / 57 แขวง
 *   OPERATIONAL_ZONE_HUBS                   → 5 new hubs (bangkok-north, pathum-thani,
 *                                             nonthaburi, chonburi, rayong)
 *
 * Result: 10 zone hubs → 29 district spokes. No district is reachable from more
 * than one hub and no hub links to a district that does not exist.
 */

import { AREA_ZONES as BASE_ZONES, type AreaZone } from './area-zones';
import { OPERATIONAL_ZONE_HUBS, THONBURI_OVERLAY } from './area-zones-operational';

const ZONE_HERO_COVERS: Record<string, string> = {
  thonburi: '/images/portfolio/S__17556168.webp',
  'bangkok-north': '/images/portfolio/nm18-team-trolley-house-moving-loading.webp',
  'bangkok-inner': '/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp',
  'pathum-thani': '/images/portfolio/nm18-multi-truck-wrapped-scooter-fleet.webp',
  nonthaburi: '/images/portfolio/S__2531437.webp',
  chonburi: '/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp',
  rayong: '/images/portfolio/nm18-forklift-drum-loading-enclosed-pickup.webp',
  perimeter: '/images/portfolio/nm18-night-service-24h-moving-truck.webp',
  chiangmai: '/images/portfolio/nm18-bikeshop-multi-motorcycle-charter.webp',
  chiangrai: '/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp',
};

const RAW_AREA_ZONES: Record<string, AreaZone> = {
  ...BASE_ZONES,
  thonburi: {
    ...BASE_ZONES.thonburi,
    ...THONBURI_OVERLAY,
  } as AreaZone,
  ...OPERATIONAL_ZONE_HUBS,
};

export const AREA_ZONES: Record<string, AreaZone> = Object.fromEntries(
  Object.entries(RAW_AREA_ZONES).map(([slug, zone]) => [
    slug,
    {
      ...zone,
      coverImage: ZONE_HERO_COVERS[slug] ?? '/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp',
    },
  ])
);

/** Ordered zone slugs for navigation and the sitemap. */
export const ZONE_SLUGS: string[] = Object.keys(AREA_ZONES);

/** Hubs grouped for the /area overview page. */
export const ZONE_GROUPS: {
  title: string;
  description: string;
  slugs: string[];
}[] = [
  {
    title: 'กรุงเทพมหานคร (6 ฮับพื้นที่)',
    description:
      'ครอบคลุม 19 เขต 66 แขวง ทั้งฝั่งธนบุรี กรุงเทพฯ ตอนเหนือ และกรุงเทพฯ ชั้นใน',
    slugs: ['thonburi', 'bangkok-north', 'bangkok-inner'],
  },
  {
    title: 'ปริมณฑลและชายฝั่งตะวันออก (4 ฮับพื้นที่)',
    description:
      'ปทุมธานี นนทบุรี ชลบุรี ระยอง รวมถึงพื้นที่ปริมณฑลเดิม (สมุทรปราการ สมุทรสาคร)',
    slugs: ['pathum-thani', 'nonthaburi', 'chonburi', 'rayong'],
  },
  {
    title: 'ภาคเหนือ (2 ฮับพื้นที่)',
    description: 'เชียงใหม่และเชียงราย สำหรับเส้นทางขนย้ายระยะไกล',
    slugs: ['chiangmai', 'chiangrai'],
  },
  {
    title: 'ปริมณฑลรอบกรุง (ฮับเดิม)',
    description: 'นนทบุรี ปทุมธานี สมุทรปราการ สมุทรสาคร ในมุมมองภาพรวมเดิม',
    slugs: ['perimeter'],
  },
];

export function getZone(slug: string): AreaZone | undefined {
  return AREA_ZONES[slug];
}

export type { AreaZone } from './area-zones';
