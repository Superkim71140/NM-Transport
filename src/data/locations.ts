/**
 * src/data/locations.ts
 *
 * Compatibility + enrichment layer for /location/[district].
 *
 * Sources of truth:
 *  - src/data/bangkok-locations.json  → the live slug registry (legacy slugs must
 *    keep resolving; deleting one would create a 404 and lose accumulated equity)
 *  - src/data/service-areas-master.ts → the verified 29-district dataset that
 *    supplies deep, unique local content
 *
 * A location record is "core" when its slug exists in the master dataset. Core
 * pages render the full programmatic content + Service/FAQ/Breadcrumb schema.
 * Legacy pages render a lighter corridor page and cross-link to their parent
 * zone hub (never a redirect, never a 404).
 */

import rawLocations from './bangkok-locations.json';
import {
  getDistrictBySlug,
  type DistrictArea,
  type ZoneSlug,
} from './service-areas-master';

export type LocationStatus = 'active' | 'alias' | 'pending_verification';

export interface LocationRecord {
  slug: string;
  thaiName: string;
  englishName: string;
  zone: string;
  searchTheme: string;
  startingPrice: number;
  status: LocationStatus;
  keywords: string[];
  canonicalSlug?: string;
  /** Points a legacy corridor page at the core district it belongs to. */
  masterSlug?: string;
}

export const LOCATIONS: LocationRecord[] = rawLocations as LocationRecord[];

const LOCATION_BY_SLUG = new Map(LOCATIONS.map((location) => [location.slug, location]));

export function getLocationRecord(slug: string): LocationRecord | undefined {
  return LOCATION_BY_SLUG.get(slug);
}

export function isAlias(location: LocationRecord): boolean {
  return location.status === 'alias' && Boolean(location.canonicalSlug);
}

/** The master-district payload for a slug (core pages only). */
export function getCoreDistrict(slug: string): DistrictArea | undefined {
  return getDistrictBySlug(slug);
}

/** Zone hub that owns a legacy `zone` label from bangkok-locations.json. */
export function zoneSlugForLocation(location: LocationRecord): ZoneSlug | 'bangkok-inner' | 'perimeter' | 'chiangmai' | 'chiangrai' {
  const core = getCoreDistrict(location.slug);
  if (core) return core.zoneSlug;

  const zone = location.zone;
  if (zone.includes('ฝั่งธนบุรี')) return 'thonburi';
  if (zone.includes('กรุงเทพเหนือ')) return 'bangkok-north';
  if (zone.includes('เชียงใหม่')) return 'chiangmai';
  if (zone.includes('เชียงราย')) return 'chiangrai';
  if (zone.startsWith('ปริมณฑล')) return 'perimeter';
  return 'bangkok-inner';
}

/** All slugs that must be statically generated (aliases included → they redirect). */
export function getAllLocationSlugs(): string[] {
  return LOCATIONS.map((location) => location.slug);
}

/** Indexable slugs: only active core districts + enriched corridor pages (excludes thin legacy boilerplate & aliases). */
export function getIndexableLocationSlugs(): string[] {
  return LOCATIONS.filter(
    (location) =>
      location.status === 'active' &&
      (Boolean(getCoreDistrict(location.slug)) || Boolean(location.masterSlug))
  ).map((location) => location.slug);
}

export interface ChecklistItem {
  title: string;
  description: string;
}

/** Shared quotation checklist, phrased generically so it is honest everywhere. */
export const QUOTE_CHECKLIST: ChecklistItem[] = [
  {
    title: 'จุดรับและจุดส่ง (หมุด GPS)',
    description:
      'ส่งพิกัดต้นทาง-ปลายทางพร้อมชื่ออาคารหรือหมู่บ้าน เพื่อคำนวณระยะทางจริงและเลือกเส้นทางที่เร็วที่สุด',
  },
  {
    title: 'รูปถ่ายหรือรายการสิ่งของ',
    description:
      'ถ่ายรูปเฟอร์นิเจอร์และเครื่องใช้ไฟฟ้าชิ้นใหญ่ พร้อมประมาณจำนวนกล่อง เพื่อเลือกขนาดรถให้พอดีในรอบเดียว',
  },
  {
    title: 'ชั้น / ลิฟต์ / ระยะเข็นของ',
    description:
      'แจ้งว่ามีลิฟต์ขนของหรือไม่ ต้องยกขึ้นบันไดกี่ชั้น และระยะทางจากจุดจอดถึงห้อง เพื่อคำนวณจำนวนคนยก',
  },
  {
    title: 'วันและช่วงเวลาที่สะดวก',
    description:
      'ระบุวันและช่วงเวลาที่ยืนยันได้ รวมถึงรอบเวลาที่นิติบุคคลอนุญาต เพื่อล็อคคิวรถและทีมงานล่วงหน้า',
  },
];
