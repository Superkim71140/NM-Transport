import { FaTruck, FaCircleCheck, FaHouse, FaPaw } from 'react-icons/fa6';
import { FaPhone, FaLine } from 'react-icons/fa6';
import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { DirectAnswerBox } from '@/components/seo/DirectAnswerBox';
import { QuickQuoteBuilder } from '@/components/conversion/QuickQuoteBuilder';
import { JsonLd } from '@/components/seo/JsonLd';
import { ORGANIZATION_ID, SITE, absoluteUrl } from '@/data/site-config';
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildPriceOffer,
  buildServiceNode,
  buildWebPageNode,
} from '@/lib/schema';
import routes from '@/data/long-haul-routes.json';

interface RouteGeo {
  latitude: number;
  longitude: number;
}

interface LocalizedFaq {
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
  originEnglish: string;
  destinationEnglish: string;
  destinationProvinceThai: string;
  destinationProvinceEnglish: string;
  originGeo: RouteGeo;
  destinationGeo: RouteGeo;
  serviceRadiusMeters: number;
  priority: number;
  isTopRoute: boolean;
  routeCategory: string;
  routeHighlights: string[];
  recommendedVehicles: string[];
  nearbyAreas: string[];
  keywords: string[];
  localizedFaqs: LocalizedFaq[];
}

type Props = {
  params: {
    origin: string;
    destination: string;
  };
};

// Next.js static parameters pre-generation
export async function generateStaticParams() {
  return routes.map((r) => ({
    origin: r.originSlug,
    destination: r.destinationSlug,
  }));
}

// Guarantee static build only for existing dataset routes
export const dynamicParams = false;

// Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = (routes as LongHaulRoute[]).find(
    (r) => r.originSlug === params.origin && r.destinationSlug === params.destination
  );

  if (!route) return {};

  // No duplicated brand: layout.tsx template appends "| N&M18 TRANSPORT"
  const title = `รถรับจ้างย้ายบ้าน ${route.originThai} ไป ${route.destinationThai} ราคาถูก`;
  const description = `บริการรถรับจ้างย้ายบ้านและขนของจาก${route.originThai} ไป${route.destinationThai} ระยะทางประมาณ ${route.estimatedDistance} กม. มีรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ และรถ 6 ล้อ พร้อมทีมยกของและบริการ Pet Taxi ติดต่อ N&M18 เพื่อสอบถามคิวรถและประเมินราคา`;

  const canonicalPath = `/route/${route.originSlug}/${route.destinationSlug}`;

  return {
    title,
    description,
    keywords: route.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(canonicalPath),
      siteName: SITE.name,
      images: [
        {
          url: absoluteUrl(SITE.ogImage),
          width: SITE.ogImageWidth,
          height: SITE.ogImageHeight,
          alt: `รถรับจ้างย้ายบ้าน ${route.originThai} ไป ${route.destinationThai}`,
        },
      ],
      type: 'website',
      locale: SITE.locale,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteUrl(SITE.ogImage)],
    },
  };
}

const CATEGORY_THAI_LABEL: Record<string, string> = {
  Eastern: 'ภาคตะวันออก',
  Central: 'ภาคกลาง',
  Northern: 'ภาคเหนือ',
  Northeastern: 'ภาคอีสาน',
  Southern: 'ภาคใต้',
};

function routePickupPriceLabel(distanceKm: number): string {
  if (distanceKm <= 220) return 'เริ่ม 1,500–2,500.-';
  if (distanceKm <= 500) return 'เริ่ม 3,500.-';
  return `ประเมินตามระยะทางจริง (${distanceKm} กม.)`;
}

export default function LongHaulRoutePage({ params }: Props) {
  const allRoutes = routes as LongHaulRoute[];
  const currentIndex = allRoutes.findIndex(
    (r) => r.originSlug === params.origin && r.destinationSlug === params.destination
  );
  const route = currentIndex >= 0 ? allRoutes[currentIndex] : undefined;

  if (!route) {
    notFound();
  }

  const canonicalPath = `/route/${route.originSlug}/${route.destinationSlug}`;
  const categoryThai = CATEGORY_THAI_LABEL[route.routeCategory] ?? route.routeCategory;
  const isLongHaulOver500 = route.estimatedDistance > 500;
  const startingRateThb = route.estimatedDistance <= 220 ? 1500 : 3500;
  const startingRateLabel = routePickupPriceLabel(route.estimatedDistance);
  const serviceName = `บริการรถรับจ้างย้ายบ้าน ${route.originThai} ไป ${route.destinationThai}`;
  const serviceDescription = `บริการรถรับจ้างย้ายบ้านและขนของจาก${route.originThai} ไป${route.destinationThai} ระยะทางประมาณ ${route.estimatedDistance} กิโลเมตร พร้อมรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ รถ 6 ล้อ และบริการ Pet Taxi`;

  const originGeoCircle = {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: route.originGeo.latitude,
      longitude: route.originGeo.longitude,
    },
    geoRadius: route.serviceRadiusMeters,
  };

  const destinationGeoCircle = {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: route.destinationGeo.latitude,
      longitude: route.destinationGeo.longitude,
    },
    geoRadius: route.serviceRadiusMeters,
  };

  const offerNode = isLongHaulOver500
    ? {
        '@type': 'Offer',
        '@id': `${absoluteUrl(canonicalPath)}#offer`,
        url: absoluteUrl(canonicalPath),
        priceCurrency: SITE.currency,
        availability: 'https://schema.org/InStock',
        seller: { '@id': ORGANIZATION_ID },
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 4500,
          priceCurrency: SITE.currency,
        },
      }
    : buildPriceOffer({
        path: canonicalPath,
        price: startingRateThb,
        name: serviceName,
      });

  const serviceNode = {
    ...buildServiceNode({
      path: canonicalPath,
      name: serviceName,
      serviceType: `รถรับจ้างย้ายบ้านและขนของ ${route.originThai} ไป ${route.destinationThai}`,
      description: serviceDescription,
      offer: offerNode,
    }),
    areaServed: [originGeoCircle, destinationGeoCircle],
  };

  const schemaGraph = buildGraph([
    buildWebPageNode({
      path: canonicalPath,
      name: `รถรับจ้างย้ายบ้าน ${route.originThai} ไป ${route.destinationThai}`,
      description: serviceDescription,
    }),
    serviceNode,
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'เส้นทางขนส่งต่างจังหวัด', item: '/route' },
      { name: `${route.originThai} ไป ${route.destinationThai}`, item: canonicalPath },
    ]),
    buildFaqPage(route.localizedFaqs, canonicalPath),
  ]);

  // Deterministically pick 4 related routes prioritizing the same routeCategory + rotating by index
  const rotatedRoutes = [
    ...allRoutes.slice(currentIndex + 1),
    ...allRoutes.slice(0, currentIndex),
  ];
  const sameCategoryRoutes = rotatedRoutes.filter((r) => r.routeCategory === route.routeCategory);
  const otherCategoryRoutes = rotatedRoutes.filter((r) => r.routeCategory !== route.routeCategory);
  const relatedRoutes = [...sameCategoryRoutes, ...otherCategoryRoutes].slice(0, 4);

  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden text-[#e2e8f0] pb-[80px]">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id={`route-${route.originSlug}-${route.destinationSlug}-jsonld`} data={schemaGraph} />

      <Container className="pt-10 max-w-[900px] mx-auto px-5 relative z-10">
        {/* Breadcrumb Navigation UI */}
        <nav className="text-sm text-text-gray mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-orange-lava transition-colors">หน้าแรก</Link>
          <span className="text-white/20">/</span>
          <Link href="/route" className="hover:text-orange-lava transition-colors">เส้นทางขนส่งต่างจังหวัด</Link>
          <span className="text-white/20">/</span>
          <span className="text-white/80 font-medium">{route.originThai} ไป {route.destinationThai}</span>
        </nav>

        <article>
          <header className="mb-8 border-b border-white/10 pb-6">
            <span className="bg-orange-lava/10 text-orange-lava px-3 py-1 rounded-full font-semibold text-sm">
              สาย: {categoryThai} (ขนส่งต่างจังหวัด)
            </span>
            <h1 className="text-[2rem] md:text-[2.8rem] font-extrabold text-white leading-tight mt-3 mb-4">
              รถรับจ้างย้ายบ้าน {route.originThai} ไป {route.destinationThai}
            </h1>
            <p className="text-text-gray text-base leading-relaxed">
              บริการรถรับจ้างขนของจากต้นทาง {route.originThai} มุ่งหน้าสู่ปลายทาง {route.destinationThai} (รวมถึงจังหวัด {route.destinationProvinceThai}) ระยะทางวิ่งถนนโดยประมาณ {route.estimatedDistance} กิโลเมตร สะดวก รวดเร็ว ด้วยทีมงานขับรถขนย้ายมืออาชีพที่มีความคุ้นเคยกับเส้นทางขนส่งทางไกลเป็นอย่างดี
            </p>
          </header>

          {/* AEO / GEO direct answer */}
          <section className="mb-8">
            <DirectAnswerBox
              headingId="route-direct-answer"
              question={`รถรับจ้างย้ายบ้านจาก${route.originThai} ไป${route.destinationThai} ราคาเท่าไหร่ ใช้เวลากี่ชั่วโมง?`}
              answer={`N&M18 TRANSPORT ให้บริการรถรับจ้างย้ายบ้านและขนของจาก${route.originThai} ไป${route.destinationThai} ระยะทางประมาณ ${route.estimatedDistance} กิโลเมตร ใช้รถกระบะตู้ทึบ รถ 4 ล้อใหญ่ หรือรถ 6 ล้อ พร้อมทีมยกของและบริการ Pet Taxi ในเที่ยวเดียว ค่าบริการ${startingRateLabel} ประเมินตามระยะทางจริงและปริมาณสัมภาระ จองคิวได้ตลอด 24 ชั่วโมงที่ ${SITE.phoneDisplay} หรือ LINE ${SITE.lineId}`}
              facts={[
                {
                  label: 'ต้นทางและพื้นที่รับ',
                  value: `${route.originThai} (ฝั่งธนบุรี กรุงเทพฯ และปริมณฑล)`,
                },
                {
                  label: 'ปลายทางและระยะทาง',
                  value: `${route.destinationThai} (จ.${route.destinationProvinceThai}) · ประมาณ ${route.estimatedDistance} กม.`,
                },
                { label: 'รถแนะนำ', value: route.recommendedVehicles.slice(0, 3).join(' · ') },
                {
                  label: 'บริการเสริม',
                  value: 'ทีมยกของ · ขนส่งมอเตอร์ไซค์ · Pet Taxi',
                },
              ]}
              priceRows={[
                {
                  service: `ขนย้าย ${route.originThai} → ${route.destinationThai} (กระบะตู้ทึบ)`,
                  startingPrice: startingRateLabel,
                  note: `ระยะทาง ${route.estimatedDistance} กม. · เหมารถวิ่งตรง`,
                },
                {
                  service: `ขนย้าย ${route.originThai} → ${route.destinationThai} (4 ล้อใหญ่/6 ล้อ)`,
                  startingPrice: 'ประเมินตามปริมาณของ',
                  note: 'เหมาะกับบ้านทั้งหลังหรือสำนักงาน',
                },
                {
                  service: `Pet Taxi ${route.originThai} → ${route.destinationThai}`,
                  startingPrice: startingRateLabel,
                  note: 'แยกพื้นที่กรงสัตว์เลี้ยง + อัปเดตภาพระหว่างทาง',
                },
                {
                  service: 'ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์',
                  startingPrice: route.estimatedDistance <= 220 ? 'เริ่ม 1,500.-' : 'ประเมินตามรุ่นรถและระยะทาง',
                  note: 'ทางลาดขึ้น-ลง + ล็อคล้อหน้า + สายรัด 4 จุด',
                },
              ]}
            />
          </section>

          {/* Service Summary Section */}
          <section className="mb-8 bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h2 className="text-[1.5rem] font-bold text-white mb-4">ข้อมูลการเดินทางและบริการขนย้าย</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#ccc]">
              <div>
                <p className="mb-2"><strong>📍 ต้นทาง:</strong> {route.originThai} (ครอบคลุมกรุงเทพฯ และปริมณฑล)</p>
                <p className="mb-2"><strong>🏁 ปลายทาง:</strong> {route.destinationThai} (เขตพื้นที่ให้บริการครอบคลุมจังหวัด {route.destinationProvinceThai})</p>
              </div>
              <div>
                <p className="mb-2"><strong>🛣️ ระยะทางประมาณ:</strong> {route.estimatedDistance} กิโลเมตร</p>
                <p className="mb-2"><strong>⏱️ ระยะเวลาจัดส่งขนส่ง:</strong> รวดเร็วทันใจ ได้รับของภายในวันเดียวกันหรือตามเวลาตกลง</p>
              </div>
            </div>
          </section>

          {/* Recommended Vehicles Section */}
          <section className="mb-8">
            <h2 className="text-[1.5rem] font-bold text-white mb-4">ประเภทรถรับจ้างแนะนำสำหรับเส้นทางนี้</h2>
            <p className="text-[#ccc] mb-4">เราแนะนำขนาดรถขนส่งที่เหมาะสมสำหรับการขนย้ายระยะไกลจาก {route.originThai} ไปยัง {route.destinationThai} ดังนี้:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {route.recommendedVehicles.map((vehicle, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <h3 className="text-orange-lava font-bold mb-1">
                    <FaTruck aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 -moving mr-2" /> {vehicle}
                  </h3>
                  <p className="text-sm text-text-gray">
                    บริการขนย้ายบ้าน คอนโด ยานพาหนะ หรือขนส่งกระจายสินค้าเหมาคันข้ามจังหวัด พร้อมตู้อะลูมิเนียมมิดชิด ปลอดภัยจากน้ำฝนและฝุ่น 100%
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Route Highlights Section */}
          <section className="mb-8">
            <h2 className="text-[1.5rem] font-bold text-white mb-4">จุดเด่นบริการขนส่งเส้นทาง {route.originThai} - {route.destinationThai}</h2>
            <ul className="list-none space-y-3">
              {route.routeHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#ccc]">
                  <FaCircleCheck aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-line-green text-lg mt-1 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Nearby Areas Section */}
          {route.nearbyAreas.length > 0 && (
            <section className="mb-8">
              <h2 className="text-[1.5rem] font-bold text-white mb-4">พื้นที่ใกล้เคียงที่ให้บริการในจังหวัดปลายทาง</h2>
              <p className="text-[#ccc] mb-3">นอกเหนือจากเขตอำเภอเมืองแล้ว เรายังมีบริการรถรับจ้างวิ่งครอบคลุมอำเภอและพื้นที่ใกล้เคียง ดังนี้:</p>
              <div className="flex gap-2 flex-wrap">
                {route.nearbyAreas.map((area, idx) => (
                  <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-[#ccc]">
                    {area}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Pet Taxi cross-link */}
          <section className="mb-8 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5">
            <h2 className="mb-2 flex items-center gap-2 text-[1.15rem] font-bold text-white">
              <FaPaw aria-hidden="true" className="text-amber-300" />
              รับส่งสัตว์เลี้ยงเส้นทาง {route.originThai} - {route.destinationThai}
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-[#ccc]">
              หากท่านย้ายที่พักพร้อมสุนัขหรือแมว เราสามารถขนสัมภาระและกรงสัตว์เลี้ยงไปในเที่ยวเดียวกัน
              โดยแยกพื้นที่กรงออกจากของใช้ จัดการอุณหภูมิในตู้ทึบ และอัปเดตภาพหรือวิดีโอระหว่างทางให้เจ้าของทราบ
            </p>
            <Link
              href="/service/pets"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:underline"
            >
              ดูรายละเอียดบริการ Pet Taxi <span aria-hidden="true">→</span>
            </Link>
          </section>

          {/* Visible FAQs Section */}
          <section className="mb-10 border-t border-white/10 pt-8">
            <h2 className="text-[1.5rem] font-bold text-white mb-6">คำถามที่พบบ่อย (FAQs) เส้นทาง {route.destinationThai}</h2>
            <div className="space-y-6">
              {route.localizedFaqs.map((faq, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                  <h3 className="text-white text-lg font-bold mb-2 flex items-start gap-2.5">
                    <span className="text-orange-lava font-extrabold">Q:</span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-[#ccc] leading-relaxed flex items-start gap-2.5 pl-6">
                    <span className="text-line-green font-extrabold">A:</span>
                    <span>{faq.answer}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Pre-filled Route Quick Quote Builder */}
          <section className="mb-10" id="quick-quote">
            <QuickQuoteBuilder
              defaultService="ย้ายบ้าน"
              defaultOrigin={route.originThai}
              defaultDestination={`${route.destinationThai} (จ.${route.destinationProvinceThai})`}
              title={`เช็คราคาเหมาคัน ${route.originThai} → ${route.destinationThai}`}
              intro={`ระบบกำหนดเส้นทาง ${route.originThai} ไป ${route.destinationThai} ให้อัตโนมัติ เลือกบริการและรายละเอียดเพิ่มเติมเพื่อส่งประเมินราคาทาง LINE`}
            />
          </section>

          {/* CTA Footer Panel */}
          <footer className="bg-gradient-to-br from-[#0f1c38] to-navy-dark border border-orange-lava/30 p-6 md:p-8 rounded-2xl text-center shadow-lg relative overflow-hidden mb-12">
            <p className="text-white text-[1.1rem] mb-2">เช็คคิวรถรับจ้างย้ายบ้านเส้นทาง {route.originThai} ไป {route.destinationThai} วันนี้!</p>
            <p className="text-[#ccc] text-sm mb-6">บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด ยินดีประเมินราคาตามรายละเอียดงาน ไม่มีค่าใช้จ่ายแฝง</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a 
                href={SITE.phoneHref}
                aria-label={`โทรจองรถเส้นทาง ${route.originThai} ไป ${route.destinationThai} ${SITE.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold bg-orange-lava text-white hover:bg-orange-glow transition-all shadow-neon-orange"
              >
                <FaPhone aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" /> โทร {SITE.phoneDisplay}
              </a>
              <a 
                href={SITE.lineUrl}
                target="_blank" 
                rel="noopener noreferrer"
                aria-label={`แชท LINE ${SITE.lineId} สอบถามเส้นทาง ${route.originThai} ไป ${route.destinationThai}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold bg-[#06C755] text-white hover:bg-[#05a84a] transition-all"
              >
                <FaLine aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" /> แชท LINE ประเมินราคาฟรี
              </a>
            </div>
          </footer>

          {/* Related Long-Haul Routes & Backlink Matrix */}
          <div className="border-t border-white/10 pt-8">
            <h4 className="text-white font-bold text-lg mb-4">เส้นทางขนส่งต่างจังหวัดอื่นๆ ที่น่าสนใจ:</h4>
            <div className="flex gap-4 flex-wrap">
              {relatedRoutes.map((r, idx) => (
                <Link 
                  key={idx}
                  href={`/route/${r.originSlug}/${r.destinationSlug}`}
                  className="px-5 py-2.5 rounded-lg bg-navy-primary border border-white/10 hover:border-orange-lava hover:text-orange-lava transition-all text-sm font-semibold"
                >
                  รถรับจ้าง {r.originThai} ไป {r.destinationThai}
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/" className="inline-flex items-center gap-2 text-orange-lava hover:underline text-sm font-semibold">
                <FaHouse aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" /> กลับสู่หน้าแรก N&M18 TRANSPORT
              </Link>
            </div>
          </div>
        </article>
      </Container>
    </main>
  );
}
