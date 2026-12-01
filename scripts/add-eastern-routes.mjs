#!/usr/bin/env node
/**
 * scripts/add-eastern-routes.mjs
 *
 * Adds the 5 high-priority Eastern-Seaboard / Thonburi-origin routes requested
 * for Phase 2, and repairs one malformed vehicle label in the existing dataset
 * ("http://รถ 4 ล้อใหญ่ตู้ทึบ" → "รถ 4 ล้อใหญ่ตู้ทึบ").
 *
 * Idempotent: routes are keyed by originSlug + destinationSlug.
 *
 * Run: node scripts/add-eastern-routes.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const FILE = path.join(process.cwd(), 'src/data/long-haul-routes.json');

const BANGKOK_GEO = { latitude: 13.7563, longitude: 100.5018 };
const THONBURI_GEO = { latitude: 13.725, longitude: 100.466 };

const NEW_ROUTES = [
  {
    originSlug: 'bangkok',
    destinationSlug: 'pluak-daeng',
    originThai: 'กรุงเทพฯ',
    destinationThai: 'ปลวกแดง',
    searchTheme: 'รถกระบะรับจ้างย้ายบ้าน กรุงเทพไปปลวกแดง',
    estimatedDistance: 160,
    originEnglish: 'Bangkok',
    destinationEnglish: 'Pluak Daeng',
    destinationProvinceThai: 'ระยอง',
    destinationProvinceEnglish: 'Rayong',
    originGeo: BANGKOK_GEO,
    destinationGeo: { latitude: 12.9722, longitude: 101.2103 },
    serviceRadiusMeters: 35000,
    priority: 98,
    isTopRoute: true,
    routeCategory: 'Eastern',
    routeHighlights: [
      'เส้นทางตรงสู่เขตอุตสาหกรรมปลวกแดงผ่านมอเตอร์เวย์หมายเลข 7 และทางหลวงหมายเลข 331',
      'ครอบคลุมนิคมอุตสาหกรรมอมตะซิตี้และ Eastern Seaboard ฝั่งระยอง',
      'มีรถกระบะตู้ทึบและ 4 ล้อใหญ่ให้เลือกตามปริมาณสัมภาระของหอพักพนักงาน',
    ],
    recommendedVehicles: ['รถกระบะตู้ทึบ', 'รถ 4 ล้อใหญ่ตู้ทึบ', 'รถ 6 ล้อตู้ทึบ'],
    nearbyAreas: ['ปลวกแดง', 'ตาสิทธิ์', 'ละหาร', 'แม่น้ำคู้', 'มาบยางพร', 'หนองไร่'],
    keywords: [
      'รถกระบะรับจ้างย้ายบ้าน กรุงเทพไปปลวกแดง',
      'รถรับจ้าง กรุงเทพ ไป ปลวกแดง',
      'รถขนของ กรุงเทพ ปลวกแดง',
      'ย้ายหอพัก ปลวกแดง',
      'รถรับจ้าง อมตะซิตี้',
    ],
    localizedFaqs: [
      {
        question: 'ย้ายหอพักจากกรุงเทพฯ ไปปลวกแดง ใช้เวลากี่ชั่วโมง?',
        answer:
          'ประมาณ 2.5–3 ชั่วโมงผ่านมอเตอร์เวย์หมายเลข 7 และทางหลวงหมายเลข 331 ครับ ขึ้นอยู่กับจุดรับต้นทางและจุดส่งในนิคมอุตสาหกรรม เราแจ้งเวลาถึงโดยประมาณให้ผู้รับทราบล่วงหน้า',
      },
      {
        question: 'เข้าหอพักหรือนิคมฯ ปลวกแดง ต้องลงทะเบียนรถล่วงหน้าไหม?',
        answer:
          'บางนิคมและบางหอพักกำหนดให้แจ้งทะเบียนรถ ชื่อคนขับ และเลขบัตรประชาชนล่วงหน้าอย่างน้อย 1 วันทำการครับ ทีมงานจะส่งข้อมูลที่ต้องใช้ให้ลูกค้าส่งต่อผู้ดูแลพื้นที่',
      },
      {
        question: 'ขนส่งสัตว์เลี้ยงไปปลวกแดงด้วยกันได้ไหม?',
        answer:
          'ได้ครับ เรามีบริการ Pet Taxi ด้วยรถตู้ทึบที่แยกพื้นที่กรงสัตว์เลี้ยงออกจากสัมภาระ จัดการอุณหภูมิและยึดกรงอย่างแน่นหนา พร้อมอัปเดตภาพระหว่างทาง',
      },
    ],
  },
  {
    originSlug: 'bangkok',
    destinationSlug: 'bowin-sriracha',
    originThai: 'กรุงเทพฯ',
    destinationThai: 'บ่อวิน (ศรีราชา)',
    searchTheme: 'รถรับจ้างย้ายบ้าน บ่อวิน ศรีราชา',
    estimatedDistance: 140,
    originEnglish: 'Bangkok',
    destinationEnglish: 'Bo Win (Si Racha)',
    destinationProvinceThai: 'ชลบุรี',
    destinationProvinceEnglish: 'Chonburi',
    originGeo: BANGKOK_GEO,
    destinationGeo: { latitude: 13.0833, longitude: 101.0167 },
    serviceRadiusMeters: 30000,
    priority: 97,
    isTopRoute: true,
    routeCategory: 'Eastern',
    routeHighlights: [
      'เส้นทางสู่โซนนิคมอุตสาหกรรมบ่อวิน-ศรีราชาผ่านมอเตอร์เวย์หมายเลข 7',
      'เหมาะกับการย้ายหอพักพนักงานโรงงานและบ้านเช่าครอบครัว',
      'มีรถกระบะตู้ทึบขนาดคล่องตัวสำหรับซอยหอพักรอบนิคมฯ',
    ],
    recommendedVehicles: ['รถกระบะตู้ทึบ', 'รถ 4 ล้อใหญ่ตู้ทึบ', 'รถ 6 ล้อตู้ทึบ'],
    nearbyAreas: ['บ่อวิน', 'ศรีราชา', 'แหลมฉบัง', 'หนองขาม', 'สุรศักดิ์'],
    keywords: [
      'รถรับจ้างย้ายบ้าน บ่อวิน ศรีราชา',
      'รถรับจ้าง กรุงเทพ ไป บ่อวิน',
      'รถขนของ กรุงเทพ บ่อวิน',
      'ย้ายหอพัก บ่อวิน',
      'รถกระบะรับจ้าง ศรีราชา',
    ],
    localizedFaqs: [
      {
        question: 'ย้ายบ้านจากกรุงเทพฯ ไปบ่อวิน ใช้เวลาเท่าไหร่?',
        answer:
          'ประมาณ 2–2.5 ชั่วโมงผ่านมอเตอร์เวย์หมายเลข 7 ครับ หากปลายทางอยู่ลึกในซอยหอพักหรือนิคมฯ อาจเพิ่มเวลาอีก 15–30 นาทีเพื่อความปลอดภัยในการเข้าพื้นที่',
      },
      {
        question: 'มีคนช่วยยกของขึ้นหอพักชั้น 4 ที่ไม่มีลิฟต์ไหม?',
        answer:
          'มีครับ ทีมยกของของเรายกขึ้นบันไดให้ได้ โดยประเมินจำนวนคนจากจำนวนชั้นและปริมาณของล่วงหน้า และแจ้งราคารวมไว้ในใบเสนอราคาแล้ว',
      },
      {
        question: 'ราคารถรับจ้างกรุงเทพฯ ไปบ่อวินรวมค่าทางด่วนหรือยัง?',
        answer:
          'รวมแล้วครับ ราคาเหมาจ่ายที่แจ้งจะครอบคลุมค่าทางด่วนและค่าใช้จ่ายที่เกี่ยวข้องตามเส้นทางที่ตกลง ไม่มีเรียกเก็บเพิ่มหน้างาน',
      },
    ],
  },
  {
    originSlug: 'bangkok',
    destinationSlug: 'pattaya-bang-lamung',
    originThai: 'กรุงเทพฯ',
    destinationThai: 'พัทยา (บางละมุง)',
    searchTheme: 'รถรับจ้างย้ายคอนโด พัทยา บางละมุง',
    estimatedDistance: 150,
    originEnglish: 'Bangkok',
    destinationEnglish: 'Pattaya (Bang Lamung)',
    destinationProvinceThai: 'ชลบุรี',
    destinationProvinceEnglish: 'Chonburi',
    originGeo: BANGKOK_GEO,
    destinationGeo: { latitude: 12.9236, longitude: 100.8825 },
    serviceRadiusMeters: 30000,
    priority: 96,
    isTopRoute: true,
    routeCategory: 'Eastern',
    routeHighlights: [
      'เส้นทางมอเตอร์เวย์หมายเลข 7 ต่อทางหลวงหมายเลข 36 เข้าพัทยาโดยตรง',
      'ชำนาญคอนโดตากอากาศ ทั้งการจองลิฟต์ขนของและข้อจำกัดรถบนถนนเลียบชายหาด',
      'รองรับการขนย้ายพร้อมสัตว์เลี้ยงในเที่ยวเดียวสำหรับผู้ย้ายถิ่นฐาน',
    ],
    recommendedVehicles: ['รถกระบะตู้ทึบ', 'รถ 4 ล้อใหญ่ตู้ทึบ'],
    nearbyAreas: ['พัทยา', 'จอมเทียน', 'นาเกลือ', 'หนองปรือ', 'ห้วยใหญ่', 'บางละมุง'],
    keywords: [
      'รถรับจ้างย้ายคอนโด พัทยา บางละมุง',
      'รถรับจ้าง กรุงเทพ ไป พัทยา',
      'รถขนของ กรุงเทพ พัทยา',
      'ย้ายคอนโด พัทยา',
      'รถกระบะตู้ทึบ พัทยา',
    ],
    localizedFaqs: [
      {
        question: 'ย้ายคอนโดจากกรุงเทพฯ ไปพัทยา ต้องจองลิฟต์ล่วงหน้ากี่วัน?',
        answer:
          'แนะนำอย่างน้อย 1–2 วันครับ เพราะคอนโดในพัทยาหลายแห่งกำหนดรอบเวลาขนของและเรียกเก็บเงินประกันความเสียหาย ทีมงานจะช่วยเตรียมข้อมูลรถให้ยื่นกับนิติบุคคล',
      },
      {
        question: 'รถขนของเข้า Walking Street หรือถนนเลียบชายหาดได้ไหม?',
        answer:
          'บางช่วงเวลาไม่สามารถนำรถบรรทุกเข้าได้ครับ ทีมงานจะใช้จุดจอดสำรองที่ใกล้ที่สุดและลำเลียงของด้วยรถเข็น โดยแจ้งระยะทางเพิ่มเติมก่อนยืนยันราคา',
      },
      {
        question: 'พัทยามีค่าใช้จ่ายเรื่องทางด่วนเพิ่มไหม?',
        answer:
          'ไม่มีครับ ค่าผ่านทางรวมอยู่ในราคาเหมาจ่ายแล้ว ราคาที่แจ้งคือราคาสุทธิที่จะจ่ายเมื่อทำงานตามขอบเขตที่ตกลงเสร็จสิ้น',
      },
    ],
  },
  {
    originSlug: 'thonburi',
    destinationSlug: 'chonburi',
    originThai: 'ฝั่งธนบุรี',
    destinationThai: 'ชลบุรี',
    searchTheme: 'ขนย้าย & รับส่งสุนัข/สัตว์เลี้ยง ฝั่งธนบุรีไปชลบุรี',
    estimatedDistance: 130,
    originEnglish: 'Thonburi (Bangkok West)',
    destinationEnglish: 'Chonburi',
    destinationProvinceThai: 'ชลบุรี',
    destinationProvinceEnglish: 'Chonburi',
    originGeo: THONBURI_GEO,
    destinationGeo: { latitude: 13.3611, longitude: 100.9847 },
    serviceRadiusMeters: 30000,
    priority: 95,
    isTopRoute: true,
    routeCategory: 'Eastern',
    routeHighlights: [
      'ออกจากฝั่งธนบุรีผ่านทางด่วนศรีรัช-วงแหวนและมอเตอร์เวย์หมายเลข 7',
      'ให้บริการทั้งขนย้ายที่พักและรับส่งสุนัข-แมวพร้อมกันในเที่ยวเดียว',
      'แยกพื้นที่กรงสัตว์เลี้ยงออกจากสัมภาระ พร้อมระบบจัดการอุณหภูมิในตู้ทึบ',
    ],
    recommendedVehicles: ['รถกระบะตู้ทึบ', 'รถ 4 ล้อใหญ่ตู้ทึบ', 'รถ 6 ล้อตู้ทึบ'],
    nearbyAreas: ['เมืองชลบุรี', 'บางแสน', 'บ่อวิน', 'ศรีราชา', 'หนองรี', 'บ้านสวน'],
    keywords: [
      'ขนย้าย ฝั่งธนบุรี ไป ชลบุรี',
      'รับส่งสุนัข ฝั่งธนบุรี ไป ชลบุรี',
      'รถรับจ้าง ฝั่งธนบุรี ชลบุรี',
      'Pet Taxi ฝั่งธนบุรี ชลบุรี',
      'รถขนของ กรุงเทพ ชลบุรี',
    ],
    localizedFaqs: [
      {
        question: 'ย้ายบ้านจากฝั่งธนบุรีไปชลบุรี ใช้เวลากี่ชั่วโมง?',
        answer:
          'ประมาณ 2–2.5 ชั่วโมงผ่านทางด่วนและมอเตอร์เวย์หมายเลข 7 ครับ ขึ้นอยู่กับจุดรับในฝั่งธนบุรีและจุดส่งในชลบุรี เราแจ้งเวลาถึงโดยประมาณล่วงหน้าเพื่อให้ผู้รับเตรียมพร้อม',
      },
      {
        question: 'รับส่งสุนัขจากฝั่งธนบุรีไปชลบุรี ต้องเตรียมอะไรบ้าง?',
        answer:
          'แนะนำให้เตรียมกรงหรือ Box ที่แข็งแรงและขนาดพอเหมาะ พร้อมผ้ารองซับและน้ำดื่มครับ ทีมงานจะยึดกรงกับพื้นตู้ไม่ให้ขยับ และอัปเดตภาพหรือวิดีโอระหว่างทาง',
      },
      {
        question: 'ขนของและสัตว์เลี้ยงไปพร้อมกันในคันเดียวได้ไหม?',
        answer:
          'ได้ครับ เราแบ่งพื้นที่ในตู้ทึบให้กรงสัตว์เลี้ยงอยู่คนละส่วนกับสัมภาระ เพื่อความปลอดภัยและลดความเครียดของสัตว์ระหว่างเดินทาง',
      },
    ],
  },
  {
    originSlug: 'thonburi',
    destinationSlug: 'rayong',
    originThai: 'ฝั่งธนบุรี',
    destinationThai: 'ระยอง',
    searchTheme: 'ขนย้าย & รับส่งแมว/สัตว์เลี้ยง ฝั่งธนบุรีไประยอง',
    estimatedDistance: 190,
    originEnglish: 'Thonburi (Bangkok West)',
    destinationEnglish: 'Rayong',
    destinationProvinceThai: 'ระยอง',
    destinationProvinceEnglish: 'Rayong',
    originGeo: THONBURI_GEO,
    destinationGeo: { latitude: 12.6825, longitude: 101.2813 },
    serviceRadiusMeters: 35000,
    priority: 94,
    isTopRoute: true,
    routeCategory: 'Eastern',
    routeHighlights: [
      'เส้นทางไกลฝั่งตะวันออก ผ่านมอเตอร์เวย์หมายเลข 7 และทางหลวงหมายเลข 36',
      'รองรับการย้ายที่พักพร้อมแมวหรือสุนัขสำหรับผู้เริ่มงานในนิคมอุตสาหกรรม',
      'มีรถ 4 ล้อใหญ่และ 6 ล้อสำหรับย้ายบ้านทั้งหลังในรอบเดียว',
    ],
    recommendedVehicles: ['รถกระบะตู้ทึบ', 'รถ 4 ล้อใหญ่ตู้ทึบ', 'รถ 6 ล้อตู้ทึบ'],
    nearbyAreas: ['เมืองระยอง', 'มาบตาพุด', 'ห้วยโป่ง', 'ปลวกแดง', 'บ้านฉาง', 'แกลง'],
    keywords: [
      'ขนย้าย ฝั่งธนบุรี ไป ระยอง',
      'บริการส่งแมว กรุงเทพ ไประยอง',
      'รถรับจ้าง ฝั่งธนบุรี ระยอง',
      'Pet Taxi ฝั่งธนบุรี ระยอง',
      'รถขนของ กรุงเทพ ระยอง',
    ],
    localizedFaqs: [
      {
        question: 'ส่งแมวจากฝั่งธนบุรีไประยอง ใช้เวลานานไหม แมวจะเครียดหรือเปล่า?',
        answer:
          'ใช้เวลาประมาณ 3–3.5 ชั่วโมงครับ เราแนะนำให้งดอาหารก่อนเดินทาง 2–3 ชั่วโมง ใช้กรงที่คุ้นเคยและปูผ้ารองซับ ทีมงานจะขับนุ่มนวลและแวะพักตามความเหมาะสมเพื่อลดความเครียด',
      },
      {
        question: 'ย้ายบ้านทั้งหลังจากฝั่งธนบุรีไประยอง ต้องใช้รถกี่คัน?',
        answer:
          'บ้านเดี่ยว 2–3 ห้องนอนโดยทั่วไปใช้รถ 4 ล้อใหญ่ตู้ทึบ 1 คันหรือรถ 6 ล้อ 1 คันครับ แนะนำส่งรายการของหลักและรูปถ่ายเพื่อให้ประเมินจำนวนรถได้แม่นยำ',
      },
      {
        question: 'เข้าพื้นที่นิคมฯ ระยองต้องเตรียมเอกสารอะไร?',
        answer:
          'โดยทั่วไปต้องแจ้งทะเบียนรถ ชื่อคนขับ และเลขบัตรประชาชนล่วงหน้าอย่างน้อย 1 วันทำการครับ บางนิคมมีขั้นตอนตรวจความปลอดภัยที่จุดเข้าเพิ่มเติม',
      },
    ],
  },
];

const routes = JSON.parse(readFileSync(FILE, 'utf8'));

// 1. Repair malformed vehicle labels
let repaired = 0;
for (const route of routes) {
  if (Array.isArray(route.recommendedVehicles)) {
    route.recommendedVehicles = route.recommendedVehicles.map((vehicle) => {
      if (typeof vehicle === 'string' && vehicle.includes('http://')) {
        repaired += 1;
        return vehicle.replace(/^https?:\/\//, '');
      }
      return vehicle;
    });
  }
}

// 2. Insert new routes (replace any existing entry with the same key)
const key = (r) => `${r.originSlug}->${r.destinationSlug}`;
const existing = new Map(routes.map((route) => [key(route), route]));
let added = 0;
let updated = 0;

for (const route of NEW_ROUTES) {
  if (existing.has(key(route))) {
    const index = routes.findIndex((r) => key(r) === key(route));
    routes[index] = route;
    updated += 1;
  } else {
    routes.push(route);
    added += 1;
  }
}

routes.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));

writeFileSync(FILE, `${JSON.stringify(routes, null, 2)}\n`, 'utf8');

const origins = [...new Set(routes.map((r) => r.originSlug))];
console.log(
  `✓ long-haul-routes.json: +${added} added, ${updated} updated, ${repaired} malformed vehicle label(s) repaired`
);
console.log(`  total ${routes.length} routes · origins: ${origins.join(', ')}`);
console.log(
  `  top routes: ${routes.filter((r) => r.isTopRoute).map((r) => key(r)).join(', ')}`
);
