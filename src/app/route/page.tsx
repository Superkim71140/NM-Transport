import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FaArrowRight,
  FaRoute,
  FaPhone,
  FaLine,
  FaPaw,
  FaTruckFast,
  FaCircleCheck,
  FaMapLocationDot,
} from 'react-icons/fa6';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { DirectAnswerBox } from '@/components/seo/DirectAnswerBox';
import { SITE, absoluteUrl } from '@/data/site-config';
import { buildBreadcrumbList, buildGraph, buildWebPageNode } from '@/lib/schema';
import routesData from '@/data/long-haul-routes.json';

interface RouteFaq {
  question: string;
  answer: string;
}

interface LongHaulRoute {
  originSlug: string;
  destinationSlug: string;
  originThai: string;
  destinationThai: string;
  searchTheme: string;
  estimatedDistance: number;
  destinationProvinceThai: string;
  destinationProvinceEnglish: string;
  priority: number;
  isTopRoute: boolean;
  routeCategory: string;
  routeHighlights: string[];
  recommendedVehicles: string[];
  nearbyAreas: string[];
  keywords: string[];
  localizedFaqs: RouteFaq[];
}

const ROUTES = routesData as LongHaulRoute[];

const PAGE_PATH = '/route';
const PAGE_TITLE = 'เส้นทางขนย้ายต่างจังหวัด & Pet Taxi ทั่วไทย';
const PAGE_DESCRIPTION = `เส้นทางขนย้ายและรับส่งสัตว์เลี้ยงต่างจังหวัดของ N&M18 TRANSPORT รวม ${ROUTES.length} เส้นทาง ครอบคลุมภาคตะวันออก กลาง เหนือ อีสาน และใต้ พร้อมรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ และ 6 ล้อ โทร ${SITE.phoneDisplay}`;

export const metadata: Metadata = {
  title: 'เส้นทางขนย้ายต่างจังหวัด & Pet Taxi ทั่วไทย',
  description: PAGE_DESCRIPTION,
  keywords: [
    'รถรับจ้างต่างจังหวัด',
    'ขนย้ายบ้านข้ามจังหวัด',
    'ขนส่งมอเตอร์ไซค์ต่างจังหวัด',
    'รถรับส่งสัตว์เลี้ยงต่างจังหวัด',
    'Pet Taxi กรุงเทพ ชลบุรี ระยอง',
    'รถรับจ้าง กรุงเทพ ไป ชลบุรี',
  ],
  alternates: {
    canonical: absoluteUrl(PAGE_PATH),
  },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE.name}`,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.name,
    locale: SITE.locale,
    type: 'website',
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: 'เส้นทางขนย้ายต่างจังหวัด N&M18 TRANSPORT',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | ${SITE.name}`,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(SITE.ogImage)],
  },
};

/** Pet-taxi-friendly route keys (origin->destination). */
const PET_ROUTE_KEYS = new Set(['thonburi->chonburi', 'thonburi->rayong']);

const CATEGORY_ORDER = ['Eastern', 'Central', 'Northern', 'Northeastern', 'Southern'];

const CATEGORY_LABEL: Record<string, string> = {
  Eastern: 'ภาคตะวันออก (ชลบุรี ระยอง และเขตอุตสาหกรรม)',
  Central: 'ภาคกลาง (ปริมณฑลและจังหวัดใกล้กรุง)',
  Northern: 'ภาคเหนือ (เชียงใหม่ เชียงราย พิษณุโลก นครสวรรค์)',
  Northeastern: 'ภาคอีสาน (ขอนแก่น นครราชสีมา อุดรธานี)',
  Southern: 'ภาคใต้ (หัวหิน ภูเก็ต สุราษฎร์ธานี กระบี่ หาดใหญ่)',
};

function routeKey(route: LongHaulRoute): string {
  return `${route.originSlug}->${route.destinationSlug}`;
}

export default function RouteHubPage() {
  const topRoutes = ROUTES.filter((route) => route.isTopRoute);
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    label: CATEGORY_LABEL[category] ?? category,
    routes: ROUTES.filter((route) => route.routeCategory === category),
  })).filter((group) => group.routes.length > 0);

  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      type: 'CollectionPage',
    }),
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'เส้นทางขนส่งต่างจังหวัด', item: PAGE_PATH },
    ]),
    {
      '@type': 'ItemList',
      '@id': `${absoluteUrl(PAGE_PATH)}#route-list`,
      name: 'เส้นทางขนย้ายต่างจังหวัด N&M18 TRANSPORT',
      numberOfItems: ROUTES.length,
      itemListElement: ROUTES.map((route, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `รถรับจ้างย้ายบ้าน ${route.originThai} ไป ${route.destinationThai}`,
        url: absoluteUrl(`/route/${route.originSlug}/${route.destinationSlug}`),
      })),
    },
  ]);

  return (
    <main className="min-h-screen bg-[#050a14] pb-24 text-slate-200">
      <JsonLd id="route-hub-jsonld" data={graph} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-orange-lava/15 blur-3xl"
        />
        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li aria-current="page" className="font-medium text-orange-lava">
                เส้นทางขนส่งต่างจังหวัด
              </li>
            </ol>
          </nav>

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-lava/25 bg-orange-lava/10 px-4 py-1.5 text-xs font-semibold text-orange-lava sm:text-sm">
            <FaRoute aria-hidden="true" />
            <span>{ROUTES.length} เส้นทาง · ขนย้าย & Pet Taxi</span>
          </span>

          <h1 className="mb-5 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
            เส้นทางขนย้ายต่างจังหวัด{' '}
            <span className="text-orange-lava">และรับส่งสัตว์เลี้ยง</span> ทั่วไทย
          </h1>

          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            รวมเส้นทางขนย้ายข้ามจังหวัดที่ N&amp;M18 TRANSPORT วิ่งประจำ ตั้งแต่ออกฝั่งธนบุรี
            กรุงเทพฯ ไปชลบุรี ระยอง ปลวกแดง บ่อวิน พัทยา ไปจนถึงเชียงใหม่ เชียงราย ขอนแก่น
            ภูเก็ต และหัวหิน — พร้อมตัวเลือกรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ และ 6 ล้อ
            รวมถึงบริการ Pet Taxi สำหรับผู้ย้ายถิ่นฐานพร้อมสัตว์เลี้ยง
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              aria-label={`โทรจองรถเส้นทางต่างจังหวัด ${SITE.phoneDisplay}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-7 py-3.5 text-sm font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02]"
            >
              <FaPhone aria-hidden="true" />
              <span>โทร {SITE.phoneDisplay}</span>
            </a>
            <a
              href={SITE.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`แชท LINE ${SITE.lineId} เช็คคิวรถต่างจังหวัด`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-green/40 bg-line-green/15 px-7 py-3.5 text-sm font-bold text-line-green transition-colors hover:bg-line-green hover:text-white"
            >
              <FaLine aria-hidden="true" className="text-lg" />
              <span>แชท LINE {SITE.lineId}</span>
            </a>
          </div>
        </Container>
      </section>

      {/* AEO DIRECT ANSWER */}
      <section className="border-b border-white/5 py-12">
        <Container>
          <DirectAnswerBox
            headingId="route-direct-answer"
            question="รถรับจ้างขนย้ายต่างจังหวัดและรับส่งสัตว์เลี้ยงของ N&M18 TRANSPORT ครอบคลุมเส้นทางไหนบ้าง?"
            answer={`N&M18 TRANSPORT วิ่งเส้นทางขนย้ายต่างจังหวัดจากฝั่งธนบุรีและกรุงเทพฯ รวม ${ROUTES.length} เส้นทางหลัก ครอบคลุมภาคตะวันออก (ชลบุรี ระยอง พัทยา ปลวกแดง บ่อวิน) ภาคกลาง ภาคเหนือ ภาคอีสาน และภาคใต้ ใช้รถกระบะตู้ทึบ รถ 4 ล้อใหญ่ และรถ 6 ล้อ พร้อมบริการ Pet Taxi รับส่งสุนัขและแมวไปชลบุรีและระยองได้ในเที่ยวเดียว เริ่มต้น 1,000 บาท จองคิว 24 ชั่วโมงที่ 095-801-0958 หรือ LINE @952yyanc`}
            facts={[
              { label: 'เส้นทางที่วิ่งประจำ', value: `${ROUTES.length} เส้นทาง ครอบคลุม 5 ภาคทั่วไทย` },
              { label: 'จุดออกเดินทางหลัก', value: 'ฝั่งธนบุรี · กรุงเทพฯ · ปริมณฑล' },
              {
                label: 'ประเภทรถที่ให้บริการ',
                value: 'กระบะตู้ทึบ · 4 ล้อใหญ่ตู้ทึบ · 6 ล้อตู้ทึบ',
              },
              {
                label: 'บริการเสริมและจองคิว',
                value: `ทีมยกของ · ส่งมอเตอร์ไซค์ · Pet Taxi · โทร 24 ชม. หรือ LINE ${SITE.lineId}`,
              },
            ]}
            priceRows={[
              {
                service: 'ขนย้ายเส้นทางตะวันออก (ชลบุรี/ระยอง)',
                startingPrice: 'เริ่ม 1,500.-',
                note: 'ขึ้นกับระยะทางจริงและปริมาณสัมภาระ',
              },
              {
                service: 'Pet Taxi ฝั่งธนบุรี → ชลบุรี / ระยอง',
                startingPrice: 'เริ่ม 1,500.-',
                note: 'รวมการแยกพื้นที่กรงและอัปเดตภาพระหว่างทาง',
              },
              {
                service: 'ขนย้ายสายเหนือ/อีสาน/ใต้',
                startingPrice: 'ประเมินตามระยะทาง',
                note: 'เหมารถวิ่งตรง ไม่แวะถ่ายของ',
              },
              {
                service: 'ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์',
                startingPrice: 'เริ่ม 1,000.-',
                note: 'พร้อมทางลาด ล็อคล้อหน้า และสายรัด 4 จุด',
              },
            ]}
          />
        </Container>
      </section>

      {/* TOP ROUTES */}
      <section className="border-b border-white/5 py-14">
        <Container>
          <h2 className="mb-3 flex items-center gap-2 text-2xl font-extrabold text-white sm:text-3xl">
            <FaTruckFast aria-hidden="true" className="text-orange-lava" />
            เส้นทางยอดนิยม ({topRoutes.length} เส้นทาง)
          </h2>
          <p className="mb-8 max-w-3xl text-sm text-slate-400">
            เส้นทางที่มีความต้องการสูงและมีรถวิ่งประจำ เลือกเส้นทางเพื่อดูระยะทาง รถแนะนำ
            พื้นที่ใกล้เคียง และคำถามที่พบบ่อยของเส้นทางนั้น
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topRoutes.map((route) => {
              const isPet = PET_ROUTE_KEYS.has(routeKey(route));
              return (
                <Link
                  key={routeKey(route)}
                  href={`/route/${route.originSlug}/${route.destinationSlug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0f1c38]/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-lava/50 hover:bg-[#101d36]"
                >
                  <div>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold leading-snug text-white group-hover:text-orange-lava">
                        {route.originThai} → {route.destinationThai}
                      </h3>
                      {isPet ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                          <FaPaw aria-hidden="true" className="text-[9px]" /> Pet
                        </span>
                      ) : null}
                    </div>
                    <p className="mb-3 text-xs leading-relaxed text-slate-400">
                      ระยะทางประมาณ {route.estimatedDistance} กม. ·{' '}
                      {route.destinationProvinceThai}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      รถแนะนำ: {route.recommendedVehicles.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-lava">
                    ดูรายละเอียดเส้นทาง
                    <FaArrowRight
                      aria-hidden="true"
                      className="text-[10px] transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ALL ROUTES BY CATEGORY */}
      <section className="border-b border-white/5 py-14">
        <Container>
          <h2 className="mb-3 text-2xl font-extrabold text-white sm:text-3xl">
            เส้นทางทั้งหมด ({ROUTES.length} เส้นทาง)
          </h2>
          <p className="mb-10 max-w-3xl text-sm text-slate-400">
            จัดกลุ่มตามภูมิภาค เพื่อให้เลือกเส้นทางที่ตรงกับจุดหมายได้ง่าย
          </p>

          <div className="space-y-10">
            {grouped.map((group) => (
              <div key={group.category}>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="text-lg font-bold text-white">{group.label}</h3>
                  <p className="text-xs text-slate-500">{group.routes.length} เส้นทาง</p>
                </div>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {group.routes.map((route) => (
                    <li key={routeKey(route)}>
                      <Link
                        href={`/route/${route.originSlug}/${route.destinationSlug}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition-colors hover:border-orange-lava/50 hover:text-orange-lava"
                      >
                        <span className="font-medium text-white">
                          {route.originThai} → {route.destinationThai}
                        </span>
                        <span className="shrink-0 text-[11px] text-slate-400">
                          {route.estimatedDistance} กม.
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PET TAXI + SERVICE CROSS-LINKS */}
      <section className="py-14">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-white">
                <FaPaw aria-hidden="true" className="text-amber-300" />
                Pet Taxi ต่างจังหวัด
              </h2>
              <p className="mb-4 text-sm leading-relaxed text-slate-300">
                รับส่งสุนัขและแมวระหว่างฝั่งธนบุรี กรุงเทพฯ ไปชลบุรีและระยอง
                ด้วยรถตู้ทึบที่จัดการอุณหภูมิ แยกพื้นที่กรงออกจากสัมภาระ
                และอัปเดตภาพระหว่างทาง
              </p>
              <Link
                href="/service/pets"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:underline"
              >
                ดูบริการรับส่งสัตว์เลี้ยง <FaArrowRight aria-hidden="true" className="text-[11px]" />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0f1c38]/60 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-white">
                <FaTruckFast aria-hidden="true" className="text-orange-lava" />
                บริการขนย้าย
              </h2>
              <ul className="mb-4 space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                  ย้ายบ้าน ย้ายคอนโด ย้ายหอพัก
                </li>
                <li className="flex items-start gap-2">
                  <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                  ขนส่งมอเตอร์ไซค์และบิ๊กไบค์
                </li>
                <li className="flex items-start gap-2">
                  <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                  ทีมยกของและแพ็คกันกระแทก
                </li>
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/service/moving"
                  className="text-sm font-semibold text-orange-lava hover:underline"
                >
                  ย้ายบ้าน/คอนโด
                </Link>
                <Link
                  href="/service/moto"
                  className="text-sm font-semibold text-orange-lava hover:underline"
                >
                  ขนส่งมอเตอร์ไซค์
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0f1c38]/60 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-white">
                <FaMapLocationDot aria-hidden="true" className="text-orange-lava" />
                พื้นที่ต้นทาง
              </h2>
              <p className="mb-4 text-sm leading-relaxed text-slate-300">
                ต้นทางหลักของเราคือฝั่งธนบุรีและกรุงเทพฯ พร้อมปริมณฑล ปทุมธานี นนทบุรี
                ชลบุรี และระยอง
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/area/thonburi"
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-orange-lava hover:text-orange-lava"
                >
                  ฝั่งธนบุรี (15 เขต)
                </Link>
                <Link
                  href="/area/bangkok-north"
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-orange-lava hover:text-orange-lava"
                >
                  กรุงเทพฯ ตอนเหนือ
                </Link>
                <Link
                  href="/area"
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-orange-lava hover:text-orange-lava"
                >
                  ทุกพื้นที่ (29 เขต/อำเภอ)
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
