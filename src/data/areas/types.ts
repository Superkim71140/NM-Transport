/**
 * src/data/areas/types.ts
 *
 * Type contracts for the 29-district / 159-sub-district service-area dataset.
 *
 * Coverage geometry (verified footprint, do not alter without client sign-off):
 *  - กรุงเทพมหานคร 19 เขต / 66 แขวง
 *      · โซนเหนือ 4 เขต / 9 แขวง  (คันนายาว-เฉพาะรามอินทรา, สายไหม, ดอนเมือง, ลาดพร้าว)
 *      · กรุงธนเหนือ 8 เขต / 34 แขวง
 *      · กรุงธนใต้ 7 เขต / 23 แขวง
 *  - ต่างจังหวัด 10 อำเภอ / 93 ตำบล
 *      · ปทุมธานี 3 อำเภอ / 29 ตำบล
 *      · นนทบุรี 2 อำเภอ / 16 ตำบล
 *      · ชลบุรี 3 อำเภอ / 27 ตำบล
 *      · ระยอง 2 อำเภอ / 21 ตำบล
 *  รวม 29 อำเภอ/เขต และ 159 ตำบล/แขวง
 */

export type SubDistrictKind = 'khet' | 'amphoe';

/** Hub slug that owns this district page in the Hub-and-Spoke architecture. */
export type ZoneSlug =
  | 'thonburi'
  | 'bangkok-north'
  | 'pathum-thani'
  | 'nonthaburi'
  | 'chonburi'
  | 'rayong';

/** Internal grouping used for tabbed directories and schema `areaServed`. */
export type RegionKey =
  | 'bangkok-north'
  | 'thonburi-north'
  | 'thonburi-south'
  | 'pathum-thani'
  | 'nonthaburi'
  | 'chonburi'
  | 'rayong';

export interface AreaFaq {
  question: string;
  answer: string;
}

export interface DistrictArea {
  /** URL slug under /location/[district] — must be stable, never rename. */
  slug: string;
  thaiName: string;
  englishName: string;
  kind: SubDistrictKind;
  province: string;
  region: RegionKey;
  zoneSlug: ZoneSlug;
  /** Thai label for the sub-district level: แขวง (Bangkok) or ตำบล (upcountry). */
  subDistrictLabel: 'แขวง' | 'ตำบล';
  /** Verified full sub-district list. Drives schema + visible area lists. */
  subDistricts: string[];
  /**
   * Human-readable disambiguation / boundary notes. Used to prevent the classic
   * programmatic-SEO errors (e.g. treating both บางมด as one place, or assuming
   * ต.แกลง means อ.แกลง).
   */
  geoNotes: string[];
  roads: string[];
  landmarks: string[];
  /** Typical access constraints that affect a move (building rules, alley width). */
  accessNotes: string[];
  movingScenarios: string[];
  petScenarios: string[];
  /** Local keyword set drawn from the 40-keyword target list. */
  keywords: string[];
  faqs: AreaFaq[];
  /** Legacy / colloquial names that must still resolve to this district. */
  aliases: string[];
  /** Approximate straight-line distance from the registered HQ (Nakhon Sawan). */
  hqDistanceKm: number;
}

export interface RegionMeta {
  key: RegionKey;
  label: string;
  shortLabel: string;
  zoneSlug: ZoneSlug;
  description: string;
  /** Display order in directories. */
  order: number;
}
