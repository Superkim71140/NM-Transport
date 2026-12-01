#!/usr/bin/env node
/**
 * scripts/migrate-locations-dataset.mjs
 *
 * One-time (idempotent) migration that brings src/data/bangkok-locations.json in
 * line with the verified 29-district footprint in service-areas-master.ts.
 *
 * What it does:
 *  1. Adds the 18 core districts that did not exist as slugs yet (status "active").
 *  2. Promotes the 3 core districts stuck at "pending_verification" to "active"
 *     (lam-luk-ka, mueang-pathum-thani, khlong-luang) — they are inside the
 *     verified operational footprint, so they must be indexable.
 *  3. Keeps every legacy indexed slug untouched (zero 404 risk) and appends a
 *     `masterSlug` pointer where a legacy page maps onto a core district.
 *
 * Run: node scripts/migrate-locations-dataset.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const FILE = path.join(process.cwd(), 'src/data/bangkok-locations.json');

/** Core districts that must exist as active slugs, with display metadata. */
const CORE_ADDITIONS = [
  ['ramintra', 'รามอินทรา', 'Ram Intra', 'กรุงเทพเหนือ'],
  ['thonburi', 'ธนบุรี', 'Thonburi', 'ฝั่งธนบุรี'],
  ['khlong-san', 'คลองสาน', 'Khlong San', 'ฝั่งธนบุรี'],
  ['chom-thong', 'จอมทอง', 'Chom Thong', 'ฝั่งธนบุรี'],
  ['thawi-watthana', 'ทวีวัฒนา', 'Thawi Watthana', 'ฝั่งธนบุรี'],
  ['bangkok-noi', 'บางกอกน้อย', 'Bangkok Noi', 'ฝั่งธนบุรี'],
  ['bangkok-yai', 'บางกอกใหญ่', 'Bangkok Yai', 'ฝั่งธนบุรี'],
  ['bang-phlat', 'บางพลัด', 'Bang Phlat', 'ฝั่งธนบุรี'],
  ['phasi-charoen', 'ภาษีเจริญ', 'Phasi Charoen', 'ฝั่งธนบุรี'],
  ['nong-khaem', 'หนองแขม', 'Nong Khaem', 'ฝั่งธนบุรี'],
  ['bang-khun-thian', 'บางขุนเทียน', 'Bang Khun Thian', 'ฝั่งธนบุรี'],
  ['rat-burana', 'ราษฎร์บูรณะ', 'Rat Burana', 'ฝั่งธนบุรี'],
  ['thung-khru', 'ทุ่งครุ', 'Thung Khru', 'ฝั่งธนบุรี'],
  ['mueang-chonburi', 'เมืองชลบุรี', 'Mueang Chonburi', 'ชลบุรี'],
  ['bowin-sriracha', 'บ่อวิน (ศรีราชา)', 'Bo Win (Si Racha)', 'ชลบุรี'],
  ['pattaya-bang-lamung', 'พัทยา (บางละมุง)', 'Pattaya (Bang Lamung)', 'ชลบุรี'],
  ['mueang-rayong', 'เมืองระยอง', 'Mueang Rayong', 'ระยอง'],
  ['pluak-daeng', 'ปลวกแดง', 'Pluak Daeng', 'ระยอง'],
];

/** Legacy slugs that must be promoted from draft to indexable. */
const PROMOTE_TO_ACTIVE = ['lam-luk-ka', 'mueang-pathum-thani', 'khlong-luang'];

const locations = JSON.parse(readFileSync(FILE, 'utf8'));
const bySlug = new Map(locations.map((loc) => [loc.slug, loc]));

let added = 0;
let promoted = 0;

for (const [slug, thaiName, englishName, zone] of CORE_ADDITIONS) {
  if (bySlug.has(slug)) continue;
  const record = {
    slug,
    thaiName,
    englishName,
    zone,
    searchTheme: `รถรับจ้างขนของ ${thaiName}`,
    startingPrice: 1000,
    status: 'active',
    keywords: [
      `รถรับจ้าง ${thaiName}`,
      `รถรับจ้างย้ายบ้าน ${thaiName}`,
      `รถกระบะตู้ทึบ ${thaiName}`,
      `ย้ายคอนโด ${thaiName}`,
      `รถขนของ ${thaiName}`,
    ],
  };
  locations.push(record);
  bySlug.set(slug, record);
  added += 1;
}

for (const slug of PROMOTE_TO_ACTIVE) {
  const record = bySlug.get(slug);
  if (record && record.status !== 'active') {
    record.status = 'active';
    promoted += 1;
  }
}

// Legacy area-name pages that map onto a core district get a pointer so the
// location template can surface the richer master content without redirecting
// (redirecting an indexed URL would sacrifice its accumulated equity).
const MASTER_POINTERS = {
  'rama-2': 'bang-khun-thian',
  'tha-kham': 'bang-khun-thian',
  'phetkasem': 'bang-khae',
  'ekkachai': 'bang-bon',
  pinklao: 'bangkok-noi',
};

for (const [slug, masterSlug] of Object.entries(MASTER_POINTERS)) {
  const record = bySlug.get(slug);
  if (record && !record.masterSlug) record.masterSlug = masterSlug;
}

writeFileSync(FILE, `${JSON.stringify(locations, null, 2)}\n`, 'utf8');

const active = locations.filter((loc) => loc.status === 'active').length;
console.log(
  `✓ bangkok-locations.json migrated: +${added} core slugs, ${promoted} promoted to active`
);
console.log(
  `  total ${locations.length} records — ${active} active, ${
    locations.filter((l) => l.status === 'alias').length
  } alias, ${locations.filter((l) => l.status === 'pending_verification').length} draft`
);
