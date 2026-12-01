/**
 * src/data/service-areas-master.ts
 *
 * ═══════════════════════════════════════════════════════════════════════
 *  SINGLE SOURCE OF TRUTH — 29 districts/amphoes · 159 sub-districts
 * ═══════════════════════════════════════════════════════════════════════
 *
 * Every location page, zone hub, sitemap entry, service-area directory and
 * JSON-LD `areaServed` array is derived from this module. No page may
 * hard-code a sub-district list again.
 *
 * Coverage geometry (verified footprint):
 *   กรุงเทพมหานคร 19 เขต / 66 แขวง
 *     · โซนเหนือ     4 เขต /  9 แขวง
 *     · กรุงธนเหนือ  8 เขต / 34 แขวง
 *     · กรุงธนใต้    7 เขต / 23 แขวง
 *   ต่างจังหวัด 10 อำเภอ / 93 ตำบล
 *     · ปทุมธานี 3 / 29   · นนทบุรี 2 / 16
 *     · ชลบุรี   3 / 27   · ระยอง  2 / 21
 *
 * ANTI-DOORWAY RULE
 * 159 sub-districts are NEVER individual URLs. They are rendered as structured
 * content inside their parent district page (/location/[district]) and listed
 * inside their zone hub (/area/[zone]). URL count stays at 29 district pages.
 */

import type { DistrictArea, RegionKey, RegionMeta, ZoneSlug } from './areas/types';
import { BANGKOK_NORTH_DISTRICTS } from './areas/bangkok-north';
import { THONBURI_NORTH_DISTRICTS } from './areas/thonburi-north';
import { THONBURI_SOUTH_DISTRICTS } from './areas/thonburi-south';
import { PERIMETER_DISTRICTS } from './areas/perimeter-provinces';
import { EASTERN_SEABOARD_DISTRICTS } from './areas/eastern-seaboard';

export type { DistrictArea, RegionKey, RegionMeta, ZoneSlug } from './areas/types';

/** All 29 core service districts/amphoes in display order. */
export const SERVICE_AREAS_MASTER: DistrictArea[] = [
  ...BANGKOK_NORTH_DISTRICTS,
  ...THONBURI_NORTH_DISTRICTS,
  ...THONBURI_SOUTH_DISTRICTS,
  ...PERIMETER_DISTRICTS,
  ...EASTERN_SEABOARD_DISTRICTS,
];

/**
 * The 40 target keywords this build is optimised for. District pages pick their
 * local subset; hubs and pillar pages target the head terms.
 */
export const TARGET_KEYWORDS = [
  'รถกระบะตู้ทึบรับจ้างย้ายบ้าน',
  'รถรับจ้างย้ายคอนโดพร้อมคนยกของ',
  'รถกระบะรับจ้างขนของ รามอินทรา',
  'รถรับจ้างย้ายบ้าน สายไหม',
  'รถรับจ้างย้ายคอนโด ดอนเมือง',
  'รถรับจ้างขนของย้ายคอนโด ลาดพร้าว',
  'รถกระบะตู้ทึบรับจ้าง ลำลูกกา',
  'รถรับจ้างย้ายบ้าน เมืองปทุมธานี',
  'รถรับจ้างย้ายหอพัก คลองหลวง',
  'รถรับจ้างย้ายคอนโด เมืองนนทบุรี',
  'รถรับจ้างขนเฟอร์นิเจอร์ บางใหญ่',
  'รถกระบะรับจ้างขนของ เมืองชลบุรี',
  'รถรับจ้างย้ายบ้าน บ่อวิน ศรีราชา',
  'รถรับจ้างย้ายคอนโด พัทยา บางละมุง',
  'รถรับจ้างย้ายบ้าน เมืองระยอง',
  'รถกระบะรับจ้างย้ายบ้าน กรุงเทพไปปลวกแดง',
  'รถรับส่งสัตว์เลี้ยงต่างจังหวัด',
  'Pet Taxi กรุงเทพ ปทุมธานี',
  'รถรับส่งสุนัข กรุงเทพไปชลบุรี',
  'บริการส่งแมว กรุงเทพไประยอง',
  'รถกระบะตู้ทึบรับจ้างย้ายบ้าน ฝั่งธนบุรี',
  'รถรับจ้างย้ายคอนโด ฝั่งธน พร้อมคนยกของ',
  'รถรับจ้างย้ายบ้าน ตลาดพลู เขตธนบุรี',
  'รถรับจ้างย้ายคอนโด เจริญนคร คลองสาน',
  'รถกระบะรับจ้างขนของ จอมทอง',
  'รถรับจ้างย้ายบ้าน ตลิ่งชัน',
  'รถกระบะรับจ้างขนของ ทวีวัฒนา ศาลาธรรมสพน์',
  'รถรับจ้างย้ายหอพัก ศิริราช บางกอกน้อย',
  'รถรับจ้างย้ายคอนโด ท่าพระ บางกอกใหญ่',
  'รถรับจ้างย้ายคอนโด บางพลัด จรัญสนิทวงศ์',
  'รถรับจ้างย้ายคอนโด บางหว้า ภาษีเจริญ',
  'รถกระบะตู้ทึบรับจ้าง บางแค เพชรเกษม',
  'รถรับจ้างย้ายบ้าน หนองแขม หนองค้างพลู',
  'รถกระบะตู้ทึบรับจ้าง พระราม 2 บางขุนเทียน',
  'รถกระบะรับจ้างขนเฟอร์นิเจอร์ บางบอน',
  'รถรับจ้างย้ายบ้าน บางปะกอก ราษฎร์บูรณะ',
  'รถรับจ้างย้ายหอพัก ประชาอุทิศ ทุ่งครุ',
  'รถรับส่งสัตว์เลี้ยง ฝั่งธนบุรี',
  'รถรับส่งสุนัข ฝั่งธนบุรีไปชลบุรี',
  'รถรับส่งแมว ฝั่งธนบุรีไประยอง',
] as const;

export const REGIONS: RegionMeta[] = [
  {
    key: 'thonburi-north',
    label: 'ฝั่งธนบุรี (กรุงธนเหนือ)',
    shortLabel: 'กรุงธนเหนือ',
    zoneSlug: 'thonburi',
    description:
      '8 เขต / 34 แขวง — ธนบุรี คลองสาน จอมทอง ตลิ่งชัน ทวีวัฒนา บางกอกน้อย บางกอกใหญ่ บางพลัด',
    order: 1,
  },
  {
    key: 'thonburi-south',
    label: 'ฝั่งธนบุรี (กรุงธนใต้)',
    shortLabel: 'กรุงธนใต้',
    zoneSlug: 'thonburi',
    description:
      '7 เขต / 23 แขวง — ภาษีเจริญ บางแค หนองแขม บางขุนเทียน บางบอน ราษฎร์บูรณะ ทุ่งครุ',
    order: 2,
  },
  {
    key: 'bangkok-north',
    label: 'กรุงเทพฯ ตอนเหนือ',
    shortLabel: 'กทม. เหนือ',
    zoneSlug: 'bangkok-north',
    description:
      '4 เขต / 9 แขวง — รามอินทรา (เขตคันนายาว) สายไหม ดอนเมือง ลาดพร้าว',
    order: 3,
  },
  {
    key: 'pathum-thani',
    label: 'ปทุมธานี',
    shortLabel: 'ปทุมธานี',
    zoneSlug: 'pathum-thani',
    description: '3 อำเภอ / 29 ตำบล — ลำลูกกา เมืองปทุมธานี คลองหลวง',
    order: 4,
  },
  {
    key: 'nonthaburi',
    label: 'นนทบุรี',
    shortLabel: 'นนทบุรี',
    zoneSlug: 'nonthaburi',
    description: '2 อำเภอ / 16 ตำบล — เมืองนนทบุรี บางใหญ่',
    order: 5,
  },
  {
    key: 'chonburi',
    label: 'ชลบุรี',
    shortLabel: 'ชลบุรี',
    zoneSlug: 'chonburi',
    description: '3 อำเภอ / 27 ตำบล — เมืองชลบุรี บ่อวิน (ศรีราชา) พัทยา-บางละมุง',
    order: 6,
  },
  {
    key: 'rayong',
    label: 'ระยอง',
    shortLabel: 'ระยอง',
    zoneSlug: 'rayong',
    description: '2 อำเภอ / 21 ตำบล — เมืองระยอง ปลวกแดง',
    order: 7,
  },
];

/** Zone hub slugs that own district pages (Phase 2 operational hubs). */
export const OPERATIONAL_ZONES: ZoneSlug[] = [
  'thonburi',
  'bangkok-north',
  'pathum-thani',
  'nonthaburi',
  'chonburi',
  'rayong',
];

/** Total expected counts — used by the integrity guard below. */
export const EXPECTED = {
  districts: 29,
  subDistricts: 159,
  bangkokDistricts: 19,
  bangkokSubDistricts: 66,
  provincialDistricts: 10,
  provincialSubDistricts: 93,
} as const;

// ── Derived indexes ────────────────────────────────────────────────────

export const DISTRICT_BY_SLUG: ReadonlyMap<string, DistrictArea> = new Map(
  SERVICE_AREAS_MASTER.map((district) => [district.slug, district])
);

/** Alias slug → canonical slug (legacy + colloquial names). */
export const ALIAS_TO_SLUG: ReadonlyMap<string, string> = new Map(
  SERVICE_AREAS_MASTER.flatMap((district) =>
    district.aliases.map((alias) => [alias, district.slug] as const)
  )
);

export function getDistrictBySlug(slug: string): DistrictArea | undefined {
  return DISTRICT_BY_SLUG.get(slug) ?? DISTRICT_BY_SLUG.get(ALIAS_TO_SLUG.get(slug) ?? '');
}

export function getDistrictsByRegion(region: RegionKey): DistrictArea[] {
  return SERVICE_AREAS_MASTER.filter((district) => district.region === region);
}

export function getDistrictsByZone(zone: ZoneSlug): DistrictArea[] {
  return SERVICE_AREAS_MASTER.filter((district) => district.zoneSlug === zone);
}

/** Flat list of every verified sub-district name (159 entries). */
export const ALL_SUB_DISTRICTS: string[] = SERVICE_AREAS_MASTER.flatMap(
  (district) => district.subDistricts
);

export const DISTRICT_SLUGS: string[] = SERVICE_AREAS_MASTER.map((d) => d.slug);

/** Grouped directory used by Hub/Spoke components (tabs + zone hubs). */
export interface DistrictGroup {
  key: RegionKey;
  label: string;
  shortLabel: string;
  zoneSlug: ZoneSlug;
  description: string;
  districts: DistrictArea[];
  subDistrictCount: number;
}

export const DISTRICT_GROUPS: DistrictGroup[] = REGIONS.map((region) => {
  const districts = getDistrictsByRegion(region.key);
  return {
    key: region.key,
    label: region.label,
    shortLabel: region.shortLabel,
    zoneSlug: region.zoneSlug,
    description: region.description,
    districts,
    subDistrictCount: districts.reduce((total, d) => total + d.subDistricts.length, 0),
  };
});

/** Groups for the two Thonburi regions merged into one tab (15 เขต / 57 แขวง). */
export const THONBURI_GROUP: DistrictGroup = {
  key: 'thonburi-south',
  label: 'ฝั่งธนบุรี (15 เขต / 57 แขวง)',
  shortLabel: 'ฝั่งธนบุรี',
  zoneSlug: 'thonburi',
  description:
    'กรุงธนเหนือ 8 เขต / 34 แขวง + กรุงธนใต้ 7 เขต / 23 แขวง รวม 15 เขต 57 แขวง',
  districts: [...THONBURI_NORTH_DISTRICTS, ...THONBURI_SOUTH_DISTRICTS],
  subDistrictCount: 57,
};

/** Tabbed directory groups used by ServiceLocalSEO + ProgrammaticHub. */
export const DIRECTORY_GROUPS: DistrictGroup[] = [
  THONBURI_GROUP,
  ...DISTRICT_GROUPS.filter(
    (group) => group.key !== 'thonburi-north' && group.key !== 'thonburi-south'
  ),
];

// ── Convenience selectors ──────────────────────────────────────────────

export function getSiblingDistricts(slug: string, limit = 4): DistrictArea[] {
  const current = getDistrictBySlug(slug);
  if (!current) return [];
  return SERVICE_AREAS_MASTER.filter(
    (district) => district.slug !== current.slug && district.region === current.region
  ).slice(0, limit);
}

export function getAllKeywords(): string[] {
  const set = new Set<string>();
  SERVICE_AREAS_MASTER.forEach((district) => {
    district.keywords.forEach((keyword) => set.add(keyword));
  });
  return Array.from(set);
}

/** "แขวง/ตำบล" sentence used inside visible content on district pages. */
export function formatSubDistrictSentence(district: DistrictArea): string {
  const label = district.subDistrictLabel;
  const count = district.subDistricts.length;
  const list = district.subDistricts.map((name) => `${label}${name}`).join(' · ');
  return `${label}ที่ให้บริการ ${count} ${label}: ${list}`;
}

/** Human-readable count summary, e.g. "แขวงรามอินทรา 1 แขวง". */
export function formatSubDistrictCount(district: DistrictArea): string {
  return `${district.subDistricts.length} ${district.subDistrictLabel}`;
}

// ── Integrity guard ────────────────────────────────────────────────────

/**
 * Fails the build loudly if the dataset geometry ever drifts from the verified
 * footprint. This is the cheapest possible protection against silent programmatic
 * SEO corruption (wrong counts = wrong schema, wrong directories, wrong sitemap).
 */
export function assertDatasetIntegrity(): void {
  const errors: string[] = [];
  const bangkok = SERVICE_AREAS_MASTER.filter((d) => d.province === 'กรุงเทพมหานคร');
  const provincial = SERVICE_AREAS_MASTER.filter((d) => d.province !== 'กรุงเทพมหานคร');
  const bangkokSubs = bangkok.reduce((n, d) => n + d.subDistricts.length, 0);
  const provincialSubs = provincial.reduce((n, d) => n + d.subDistricts.length, 0);

  if (SERVICE_AREAS_MASTER.length !== EXPECTED.districts) {
    errors.push(
      `district count = ${SERVICE_AREAS_MASTER.length}, expected ${EXPECTED.districts}`
    );
  }
  if (bangkok.length !== EXPECTED.bangkokDistricts) {
    errors.push(`Bangkok districts = ${bangkok.length}, expected ${EXPECTED.bangkokDistricts}`);
  }
  if (bangkokSubs !== EXPECTED.bangkokSubDistricts) {
    errors.push(`Bangkok sub-districts = ${bangkokSubs}, expected ${EXPECTED.bangkokSubDistricts}`);
  }
  if (provincial.length !== EXPECTED.provincialDistricts) {
    errors.push(
      `provincial districts = ${provincial.length}, expected ${EXPECTED.provincialDistricts}`
    );
  }
  if (provincialSubs !== EXPECTED.provincialSubDistricts) {
    errors.push(
      `provincial sub-districts = ${provincialSubs}, expected ${EXPECTED.provincialSubDistricts}`
    );
  }

  const seen = new Set<string>();
  SERVICE_AREAS_MASTER.forEach((district) => {
    if (seen.has(district.slug)) errors.push(`duplicate district slug: ${district.slug}`);
    seen.add(district.slug);
    if (district.faqs.length < 3) {
      errors.push(`${district.slug} has ${district.faqs.length} FAQ items, minimum is 3`);
    }
    if (district.subDistricts.length === 0) {
      errors.push(`${district.slug} has no sub-districts`);
    }
  });

  if (errors.length > 0) {
    throw new Error(
      `service-areas-master integrity check failed:\n - ${errors.join('\n - ')}`
    );
  }
}

assertDatasetIntegrity();
