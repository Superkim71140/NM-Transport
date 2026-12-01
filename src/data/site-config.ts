/**
 * src/data/site-config.ts
 *
 * SINGLE SOURCE OF TRUTH for brand / NAP (Name-Address-Phone) consistency.
 *
 * Every page, component, sitemap entry and JSON-LD node MUST read the brand,
 * phone, LINE, Facebook, registered-address and canonical-domain values from
 * this module. This prevents the NAP drift that previously produced three
 * different contact names, two different LINE IDs, a fake Bang Khae office in
 * service schemas, and broken /logo-nm18.png image references.
 *
 * Guardrails encoded here:
 *  - Canonical domain is https://www.nm18transport.com (never the legacy nm18tp.com)
 *  - The ONLY postal address is the registered HQ in Kao Liao, Nakhon Sawan.
 *    There is no Bangkok office. Bangkok / Thonburi / provincial coverage is
 *    expressed through `areaServed`, never through a fabricated PostalAddress.
 */

export const SITE_URL = 'https://www.nm18transport.com';

export const SITE = {
  name: 'N&M18 TRANSPORT',
  legalName: 'บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด',
  legalNameEn: 'N&M18 Transport Co., Ltd.',
  tagline: 'รถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ย้ายคอนโด พร้อมคนยกของ',

  /** Display format used in visible text */
  phoneDisplay: '095-801-0958',
  /** E.164 format used in JSON-LD `telephone` */
  phoneE164: '+66958010958',
  /** Ready-to-use href for every <a> that dials the number */
  phoneHref: 'tel:+66958010958',

  lineId: '@952yyanc',
  lineUrl: 'https://liff.line.me/1645278921-kWRPP32q/?accountId=952yyanc',
  lineProfileUrl: 'https://line.me/R/ti/p/@952yyanc',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100085299521050',
  facebookLabel: 'N&M บริการ รถรับจ้าง กระบะตู้ทึบ ขนส่ง ทั่วไทย',

  /** Verified single contact person — must match Footer + Contact page */
  contactName: 'คุณนัท',

  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '฿1,000 - ฿5,000',
  startingPriceThb: 1000,
  currency: 'THB',
  inLanguage: 'th-TH',
  locale: 'th_TH',

  /** Brand marks — verified to exist under public/ */
  logoImage: '/images/logos/logo-nm18.webp',
  logoImageFallback: '/images/logos/logo-nm18.png',
  /** Purpose-built 1200x630 social/OG card (scripts/generate-og-image.mjs) */
  ogImage: '/images/og/nm18-transport-og-1200x630.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,

  developerName: 'Kimx-web',
  developerUrl: 'https://kimx-web.vercel.app/',
} as const;

/**
 * Registered headquarters. This is the ONLY postal address that may ever appear
 * in a `PostalAddress` node or a visible NAP block.
 */
export const REGISTERED_ADDRESS = {
  streetAddress: '232/8 หมู่ 3 ซอยมหาโพธิ 15/1 ต.มหาโพธิ',
  addressLocality: 'อ.เก้าเลี้ยว',
  addressRegion: 'นครสวรรค์',
  postalCode: '60230',
  addressCountry: 'TH',
  /** Human-readable multi-line version for visible address blocks */
  lines: [
    '232/8 หมู่ 3 ซอยมหาโพธิ 15/1',
    'ต.มหาโพธิ อ.เก้าเลี้ยว',
    'จ.นครสวรรค์ 60230',
  ],
} as const;

/** Coordinates for registered headquarters in Kao Liao, Nakhon Sawan */
export const REGISTERED_GEO = {
  latitude: 15.867,
  longitude: 100.08453,
} as const;

/** schema.org PostalAddress node (always the registered HQ) */
export const POSTAL_ADDRESS_NODE = {
  '@type': 'PostalAddress',
  streetAddress: REGISTERED_ADDRESS.streetAddress,
  addressLocality: REGISTERED_ADDRESS.addressLocality,
  addressRegion: REGISTERED_ADDRESS.addressRegion,
  postalCode: REGISTERED_ADDRESS.postalCode,
  addressCountry: REGISTERED_ADDRESS.addressCountry,
} as const;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_ID = `${SITE_URL}/#logo`;

/**
 * Provinces the business genuinely operates in. Used to build reusable
 * `AdministrativeArea` nodes for `areaServed` across every schema graph.
 * `registered` marks the province that hosts the registered office.
 */
export const SERVICE_PROVINCES = [
  { name: 'กรุงเทพมหานคร', en: 'Bangkok', registered: false },
  { name: 'ปทุมธานี', en: 'Pathum Thani', registered: false },
  { name: 'นนทบุรี', en: 'Nonthaburi', registered: false },
  { name: 'ชลบุรี', en: 'Chonburi', registered: false },
  { name: 'ระยอง', en: 'Rayong', registered: false },
  { name: 'สมุทรปราการ', en: 'Samut Prakan', registered: false },
  { name: 'สมุทรสาคร', en: 'Samut Sakhon', registered: false },
  { name: 'นครสวรรค์', en: 'Nakhon Sawan', registered: true },
  { name: 'เชียงใหม่', en: 'Chiang Mai', registered: false },
  { name: 'เชียงราย', en: 'Chiang Rai', registered: false },
] as const;

/** Canonical 5 service provinces used in short marketing copy */
export const CORE_SERVICE_PROVINCES = [
  'ฝั่งธนบุรี',
  'กรุงเทพฯ',
  'ปทุมธานี',
  'นนทบุรี',
  'ชลบุรี',
  'ระยอง',
] as const;

/** Reusable schema.org AdministrativeArea nodes for `areaServed` arrays. */
export function buildAreaServedNodes(): Record<string, unknown>[] {
  return SERVICE_PROVINCES.map((province) => ({
    '@type': 'AdministrativeArea',
    name: province.name,
    containedInPlace: {
      '@type': 'Country',
      name: 'Thailand',
    },
  }));
}

/** Organization `sameAs` signals — consolidated on the new domain only. */
export const SAME_AS = [SITE.facebookUrl, SITE.lineProfileUrl] as const;

/** Footer developer credit (updated from kimx-wed to Kimx-web). */
export const DEVELOPER_CREDIT = {
  label: SITE.developerName,
  href: SITE.developerUrl,
} as const;

/** Absolute URL helper — always emits the canonical https + www host. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
