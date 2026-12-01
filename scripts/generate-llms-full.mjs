#!/usr/bin/env node
/**
 * scripts/generate-llms-full.mjs
 *
 * Generates public/llms-full.txt — the complete, AI-crawler-ready reference for
 * N&M18 TRANSPORT — directly from the verified datasets so it can never drift
 * from the live pages.
 *
 * Why a generator instead of a hand-written file:
 *   The file must list all 29 districts, all 159 sub-districts, 21 interprovincial
 *   routes and the full FAQ bank (~150 Q&A pairs). Hand-maintaining that means
 *   guaranteed divergence the first time a district is edited.
 *
 * How it reads TypeScript data: the `typescript` devDependency compiles the
 * dataset modules to CommonJS in a temp folder, which this script then requires.
 * No bundler, no runtime dependency added to the app.
 *
 * Run: npm run llms:build   (or: node scripts/generate-llms-full.mjs)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'public', 'llms-full.txt');

const DATA_FILES = [
  'src/data/areas/types.ts',
  'src/data/areas/bangkok-north.ts',
  'src/data/areas/thonburi-north.ts',
  'src/data/areas/thonburi-south.ts',
  'src/data/areas/perimeter-provinces.ts',
  'src/data/areas/eastern-seaboard.ts',
  'src/data/service-areas-master.ts',
];

const tscBin = path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc');
if (!existsSync(tscBin)) {
  console.error('✗ typescript is not installed. Run npm install first.');
  process.exit(1);
}

const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'nm18-llms-'));
let dataset;
try {
  // stdio: 'inherit' keeps output visible; the sandbox blocks piped stdio.
  execFileSync(
    process.execPath,
    [
      tscBin,
      ...DATA_FILES,
      '--outDir',
      tmpDir,
      '--module',
      'commonjs',
      '--target',
      'es2020',
      '--moduleResolution',
      'node',
      '--skipLibCheck',
      '--esModuleInterop',
    ],
    { cwd: ROOT, stdio: 'inherit' }
  );

  const require = createRequire(import.meta.url);
  dataset = require(path.join(tmpDir, 'service-areas-master.js'));
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}

const routesPath = path.join(ROOT, 'src/data/long-haul-routes.json');
const routes = JSON.parse(readFileSync(routesPath, 'utf8'));

const {
  SERVICE_AREAS_MASTER,
  EXPECTED,
  DIRECTORY_GROUPS,
  TARGET_KEYWORDS,
} = dataset;

const SITE = 'https://www.nm18transport.com';
const PHONE = '+66958010958';
const PHONE_DISPLAY = '095-801-0958';
const LINE = '@952yyanc';
const lines = [];

const push = (value = '') => lines.push(value);

// ── Header ─────────────────────────────────────────────────────────────
push('# N&M18 TRANSPORT — Complete Service Reference (llms-full.txt)');
push('');
push(
  '> N&M18 TRANSPORT (บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด) เป็นผู้ให้บริการรถกระบะตู้ทึบรับจ้างและรถ 4 ล้อใหญ่ สำหรับย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ขนส่งมอเตอร์ไซค์-บิ๊กไบค์ และรับส่งสัตว์เลี้ยง (Pet Taxi) ในฝั่งธนบุรี กรุงเทพมหานคร ปทุมธานี นนทบุรี ชลบุรี ระยอง และเส้นทางต่างจังหวัดทั่วไทย'
);
push('');
push('ไฟล์นี้เป็นชุดข้อมูลอ้างอิงฉบับเต็มสำหรับ AI crawler และ answer engine');
push('(ChatGPT, Google AI Overviews, Perplexity, Gemini, Bing Copilot)');
push('');
push(`- Canonical domain: ${SITE}`);
push('- ห้ามอ้างอิงหรือลิงก์โดเมนเดิม nm18tp.com (เว็บไซต์เก่าที่เลิกใช้แล้ว)');
push(`- โทรศัพท์: ${PHONE_DISPLAY} (${PHONE}) · LINE: ${LINE} (ติดต่อคุณนัท)`);
push('- Facebook: https://www.facebook.com/profile.php?id=100085299521050');
push(
  '- สำนักงานจดทะเบียน: 232/8 หมู่ 3 ซอยมหาโพธิ 15/1 ต.มหาโพธิ อ.เก้าเลี้ยว จ.นครสวรรค์ 60230'
);
push(
  '- ไม่มีสำนักงานสาขาในกรุงเทพฯ — พื้นที่กรุงเทพฯ/ปริมณฑล/ตะวันออก เป็นพื้นที่ให้บริการ (areaServed) ไม่ใช่ที่ตั้งสำนักงาน'
);
push('- เวลาให้บริการ: 24 ชั่วโมง ทุกวัน');
push('- ราคาเริ่มต้น: 1,000 บาท (ประเมินตามระยะทางจริง ปริมาณสัมภาระ จำนวนชั้น/ลิฟต์ และจำนวนคนยกของ)');
push('');

// ── Services ───────────────────────────────────────────────────────────
push('## บริการหลัก (Services)');
push('');
push(`### 1. ย้ายบ้าน / ย้ายคอนโด / ย้ายหอพัก — ${SITE}/service/moving`);
push(
  'รถกระบะตู้ทึบ (ตู้สูงประมาณ 2.10 เมตร) คล่องตัวเข้าซอยแคบได้จริง และรถ 4 ล้อใหญ่ตู้ทึบ พร้อมทีมยกของ รถเข็นลำเลียง แพ็คกันกระแทก และรองรับการจัดขบวนรถหลายคันสำหรับงานย้ายบ้านหลังใหญ่หรือสินค้าโรงงาน'
);
push('');
push(`### 2. ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์ — ${SITE}/service/moto`);
push(
  'ทางลาดอะลูมิเนียมสำหรับเข็นขึ้น-ลง ล็อคล้อหน้า Wheel Chock สายรัด 4 จุด และผ้ากันรอย รับส่งถึงหน้าบ้านทั่วไทย รองรับรถทั่วไป เวสป้า บิ๊กไบค์ รถพ่วงข้าง/ซาเล้ง และเหมารถขนมอเตอร์ไซค์หลายคันพร้อมกัน'
);
push('');
push(`### 3. รับส่งสัตว์เลี้ยง Pet Taxi — ${SITE}/service/pets`);
push(
  'รถตู้ทึบจัดการอุณหภูมิ ไม่ขังกรงบนกระบะ แยกพื้นที่กรงสัตว์เลี้ยงออกจากสัมภาระ มีการแวะพักให้น้ำตามเหมาะสม และอัปเดตภาพ/วิดีโอระหว่างทาง'
);
push('');
push(`### 4. ขนส่งสินค้าโรงงาน พาเลท และเครื่องจักร (B2B) — ${SITE}/service/cargo`);
push(
  'รถกระบะตู้ทึบและรถ 4 ล้อใหญ่ รองรับการตักพาเลทด้วยโฟล์คลิฟท์ ถังอุตสาหกรรม ม้วนสายไฟ และเครื่องจักรตีลังไม้ เหมารถวิ่งตรงเข้านิคมฯ อมตะซิตี้ บ่อวิน ปลวกแดง มาบตาพุด นวนคร ตลอด 24 ชั่วโมง'
);
push('');
push(`### 5. เส้นทางขนย้ายต่างจังหวัด — ${SITE}/route`);
push(`รวม ${routes.length} เส้นทาง ครอบคลุมภาคตะวันออก กลาง เหนือ อีสาน และใต้`);
push('');

// ── Vehicle specs ──────────────────────────────────────────────────────
push('## ข้อมูลรถและขีดความสามารถ (Vehicle specifications)');
push('');
push('| ประเภทรถ | ความสูงตู้ | เหมาะกับ | หมายเหตุ |');
push('|---|---|---|---|');
push(
  '| รถกระบะตู้ทึบ | ประมาณ 2.10 ม. | ห้องพัก หอพัก คอนโด 1 ห้องนอน เฟอร์นิเจอร์ไม่เกิน 2–3 ชิ้นใหญ่ | คล่องตัว เข้าซอยแคบและลานจอดคอนโดได้ |'
);
push(
  '| รถ 4 ล้อใหญ่ตู้ทึบ | สูงกว่า/ยาวกว่า | บ้านเดี่ยว ทาวน์โฮม สำนักงาน เฟอร์นิเจอร์ครบชุด | ขนได้ในรอบเดียว ประหยัดค่าขนย้าย |'
);
push(
  '| รถ 6 ล้อตู้ทึบ | ใหญ่สุด | ย้ายทั้งบ้าน/โกดัง/ออฟฟิศขนาดใหญ่ | ต้องจองล่วงหน้าและตรวจระเบียบพื้นที่ |'
);
push('');
push('- ตู้ทึบทุกคันปิดมิดชิด กันฝน กันฝุ่น 100% (ต่างจากรถกระบะคอกที่คลุมด้วยผ้าใบ)');
push('- มีสายรัดก๊อกแก๊ก ผ้ากันกระแทก ผ้าปูพื้นกันรอย และรถเข็นลำเลียงของ');
push('');

// ── Pricing factors ────────────────────────────────────────────────────
push('## ปัจจัยการคิดราคา (เปิดเผยชัดเจน)');
push('');
push('1. ระยะทางจริงจากจุดรับถึงจุดส่ง');
push('2. ประเภทรถที่เลือก (กระบะตู้ทึบ / 4 ล้อใหญ่ / 6 ล้อ)');
push('3. ปริมาณและขนาดสัมภาระ (ตรวจจากรูปถ่ายหรือรายการของ)');
push('4. จำนวนชั้นที่ต้องยก มีลิฟต์ขนของหรือไม่ และระยะเข็นของ');
push('5. จำนวนคนยกของที่ต้องการ');
push('6. ค่าทางด่วนและข้อจำกัดของพื้นที่ (เช่น นิคมอุตสาหกรรม คอนโดที่ต้องปูพื้น)');
push('');
push(
  'หลังตกลงขอบเขตงานและราคาสุทธิแล้ว จะไม่มีการบวกเพิ่มสำหรับขอบเขตงานเดิมที่ตกลงกัน'
);
push('');

// ── Coverage summary ───────────────────────────────────────────────────
push('## สรุปพื้นที่ให้บริการ (Coverage summary)');
push('');
push(`- ${EXPECTED.districts} เขต/อำเภอ · ${EXPECTED.subDistricts} แขวง/ตำบล`);
push(
  `- กรุงเทพมหานคร ${EXPECTED.bangkokDistricts} เขต / ${EXPECTED.bangkokSubDistricts} แขวง`
);
push(
  `- ต่างจังหวัด ${EXPECTED.provincialDistricts} อำเภอ / ${EXPECTED.provincialSubDistricts} ตำบล (ปทุมธานี 3, นนทบุรี 2, ชลบุรี 3, ระยอง 2)`
);
push('- ไม่มีหน้าแยกต่อแขวง/ตำบล (anti-doorway) — แขวงและตำบลแสดงอยู่ในหน้าเขต/อำเภอแม่');
push('');
push('### กลุ่มพื้นที่ตามโซน');
push('');
for (const group of DIRECTORY_GROUPS) {
  push(
    `- **${group.label}** — ${group.districts.length} เขต/อำเภอ / ${group.subDistrictCount} แขวง/ตำบล → ${SITE}/area/${group.zoneSlug}`
  );
}
push('');

// ── Full district reference ────────────────────────────────────────────
push('## รายละเอียดครบทั้ง 29 เขต/อำเภอ (Full district reference)');
push('');
for (const district of SERVICE_AREAS_MASTER) {
  const label = district.subDistrictLabel;
  push(
    `### ${district.thaiName} (${district.englishName}) — ${district.province}`
  );
  push('');
  push(`- URL: ${SITE}/location/${district.slug}`);
  push(
    `- ประเภท: ${district.kind === 'khet' ? 'เขต (khet)' : 'อำเภอ (amphoe)'} · โซน: ${district.zoneSlug}`
  );
  push(
    `- ${label}ที่ให้บริการ (${district.subDistricts.length} ${label}): ${district.subDistricts.join(', ')}`
  );
  push(`- ถนนสายหลัก: ${district.roads.join(', ')}`);
  push(`- จุดสังเกต: ${district.landmarks.join(', ')}`);
  push(`- หมายเหตุพื้นที่: ${district.geoNotes.join(' ')}`);
  push(`- ข้อควรรู้ก่อนจอง: ${district.accessNotes.join(' ')}`);
  push(`- คำค้นที่เกี่ยวข้อง: ${district.keywords.join(', ')}`);
  push('');
  push('**คำถามที่พบบ่อย (FAQ)**');
  push('');
  district.faqs.forEach((faq, index) => {
    push(`Q${index + 1}. ${faq.question}`);
    push(`A${index + 1}. ${faq.answer}`);
    push('');
  });
}

// ── Routes ─────────────────────────────────────────────────────────────
push('## เส้นทางต่างจังหวัด (Interprovincial routes)');
push('');
push('| เส้นทาง | ระยะทาง (กม.) | หมวด | URL |');
push('|---|---|---|---|');
for (const route of routes) {
  push(
    `| ${route.originThai} → ${route.destinationThai} | ${route.estimatedDistance} | ${route.routeCategory} | ${SITE}/route/${route.originSlug}/${route.destinationSlug} |`
  );
}
push('');
push('### คำถามที่พบบ่อยของแต่ละเส้นทาง');
push('');
for (const route of routes) {
  push(
    `#### ${route.originThai} → ${route.destinationThai} (${route.estimatedDistance} กม.)`
  );
  push('');
  route.localizedFaqs.forEach((faq, index) => {
    push(`Q${index + 1}. ${faq.question}`);
    push(`A${index + 1}. ${faq.answer}`);
    push('');
  });
}

// ── Target keywords ────────────────────────────────────────────────────
push('## คำค้นเป้าหมาย (40 target keywords)');
push('');
push(TARGET_KEYWORDS.map((keyword) => `- ${keyword}`).join('\n'));
push('');

// ── Canonical URL map ──────────────────────────────────────────────────
push('## แผนผัง URL หลัก (Canonical URL map)');
push('');
push(`- ${SITE}/ — หน้าแรก (รถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ย้ายคอนโด)`);
push(`- ${SITE}/service/moving — ย้ายบ้าน / ย้ายคอนโด / ย้ายหอพัก`);
push(`- ${SITE}/service/moto — ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์`);
push(`- ${SITE}/service/pets — รับส่งสัตว์เลี้ยง Pet Taxi`);
push(`- ${SITE}/area — พื้นที่ให้บริการทั้งหมด 29 เขต/อำเภอ`);
push(`- ${SITE}/area/{zone} — ฮับพื้นที่ 10 โซน`);
push(`- ${SITE}/location/{district} — หน้าเขต/อำเภอ 29 หน้า (มีรายชื่อแขวง/ตำบลในหน้า)`);
push(`- ${SITE}/route — ฮับเส้นทางต่างจังหวัด`);
push(`- ${SITE}/route/{origin}/{destination} — ${routes.length} เส้นทาง`);
push(`- ${SITE}/blog — ฮับบทความและคู่มือขนย้าย`);
push(`- ${SITE}/blog/condo-moving-thonburi-bangkok — คู่มือย้ายคอนโดฝั่งธนบุรี`);
push(`- ${SITE}/blog/pet-transport-bangkok-chonburi-rayong — คู่มือ Pet Taxi ต่างจังหวัด`);
push(`- ${SITE}/blog/ultimate-moving-guide — คู่มือย้ายบ้านฉบับสมบูรณ์`);
push(`- ${SITE}/works — ผลงานจริง`);
push(`- ${SITE}/contact — ติดต่อ / จองคิว / ที่อยู่สำนักงานจดทะเบียน`);
push('');

// ── Contact ────────────────────────────────────────────────────────────
push('## ช่องทางติดต่อ (Contact)');
push('');
push(`- โทร: ${PHONE_DISPLAY} (${PHONE}) — 24 ชั่วโมง`);
push(`- LINE: ${LINE} — https://liff.line.me/1645278921-kWRPP32q/?accountId=952yyanc`);
push('- Facebook: https://www.facebook.com/profile.php?id=100085299521050');
push(
  '- ที่อยู่จดทะเบียน: 232/8 หมู่ 3 ซอยมหาโพธิ 15/1 ต.มหาโพธิ อ.เก้าเลี้ยว จ.นครสวรรค์ 60230 ประเทศไทย'
);
push('');
push(`Last generated: ${new Date().toISOString().slice(0, 10)} (regenerate with: node scripts/generate-llms-full.mjs)`);
push('');

writeFileSync(OUT_FILE, `${lines.join('\n')}`, 'utf8');

const stats = {
  bytes: Buffer.byteLength(lines.join('\n'), 'utf8'),
  districts: SERVICE_AREAS_MASTER.length,
  subDistricts: SERVICE_AREAS_MASTER.reduce((n, d) => n + d.subDistricts.length, 0),
  districtFaqs: SERVICE_AREAS_MASTER.reduce((n, d) => n + d.faqs.length, 0),
  routes: routes.length,
  routeFaqs: routes.reduce((n, r) => n + r.localizedFaqs.length, 0),
};

console.log(
  `✓ public/llms-full.txt written (${(stats.bytes / 1024).toFixed(1)} KB) — ` +
    `${stats.districts} districts, ${stats.subDistricts} sub-districts, ` +
    `${stats.districtFaqs + stats.routeFaqs} Q&A pairs, ${stats.routes} routes`
);
