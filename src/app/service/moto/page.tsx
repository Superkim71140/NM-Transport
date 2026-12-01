import { 
  FaPhoneVolume, 
  FaLine, 
  FaTruckRampBox, 
  FaShieldCat, 
  FaLock, 
  FaClock, 
  FaCamera, 
  FaMapLocationDot, 
  FaCheck,
  FaMotorcycle,
  FaShieldHalved
} from 'react-icons/fa6';
import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '../../../components/ui/Container';
import { JsonLd } from '../../../components/seo/JsonLd';
import { DirectAnswerBox } from '../../../components/seo/DirectAnswerBox';
import { QuickQuoteBuilder } from '../../../components/conversion/QuickQuoteBuilder';
import { SITE, absoluteUrl } from '../../../data/site-config';
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildPriceOffer,
  buildServiceNode,
  buildWebPageNode,
} from '../../../lib/schema';
import ServiceTrustBadges from '../../../components/sections/ServiceTrustBadges';
import ServiceWorkflow from '../../../components/sections/ServiceWorkflow';
import ServiceChatReviews from '../../../components/sections/ServiceChatReviews';
import ServiceFAQ from '../../../components/sections/ServiceFAQ';
import ServiceLocalSEO from '../../../components/sections/ServiceLocalSEO';

const PAGE_PATH = '/service/moto';
const HERO_IMAGE = '/images/portfolio/S__17556169.webp';
const OG_IMAGE = '/images/og/nm18-moto-og-1200x630.jpg';
const PAGE_TITLE = 'ขนส่งมอเตอร์ไซค์ บิ๊กไบค์ เวสป้า รถพ่วงข้าง ทั่วไทย';
const PAGE_DESCRIPTION =
  'บริการขนส่งมอเตอร์ไซค์และบิ๊กไบค์ (Big Bike) ไปต่างจังหวัด ด้วยรถกระบะตู้ทึบ มีทางลาดขึ้น-ลง ล็อคล้อ Wheel Chock และสายรัด 4 จุด ส่งถึงหน้าบ้าน ไม่ล้ม ไม่เป็นรอย เริ่มต้น 1,000 บาท โทร 095-801-0958';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'ขนส่งมอเตอร์ไซค์',
    'ขนส่งบิ๊กไบค์',
    'ส่งมอเตอร์ไซค์ไปต่างจังหวัด',
    'รถกระบะตู้ทึบขนมอเตอร์ไซค์',
    'รับส่งบิ๊กไบค์',
    'ขนส่งรถมอเตอร์ไซค์ กรุงเทพ',
    'ขนส่งรถพ่วงข้าง',
    'ขนส่งซาเล้ง',
    'ขนส่งเวสป้า',
    'เหมารถขนมอเตอร์ไซค์หลายคัน',
  ],
  alternates: {
    canonical: absoluteUrl(PAGE_PATH),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      {
        url: absoluteUrl(OG_IMAGE),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: 'บริการขนส่งมอเตอร์ไซค์และบิ๊กไบค์ด้วยรถกระบะตู้ทึบ N&M18 TRANSPORT',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
};

export default function ServiceMotoPage() {
  const motoFaqs = [
    { question: "รับขนส่งมอเตอร์ไซค์รุ่นไหนบ้าง?", answer: "เรารับขนส่งมอเตอร์ไซค์ทุกรุ่น ตั้งแต่รถเล็ก รถแม่บ้าน เวสป้า (Vespa) สกู๊ตเตอร์ รถวิบาก ไปจนถึง Big Bike ขนาด 1000cc+ รวมถึงรถพ่วงข้างและซาเล้ง โดยมีอุปกรณ์ขึ้นลงและล็อคล้อครบชุด" },
    { question: "รับขนส่งรถพ่วงข้าง ซาเล้ง หรือเวสป้าไหม?", answer: "รับครับ เรามีรถกระบะตู้ทึบที่รองรับรถพ่วงข้างและสามล้อซาเล้งขนาดมาตรฐาน รวมถึงบริการขนส่งเวสป้าและรถคลาสสิกโดยห่อฟิล์มกันรอยและใช้สายรัด Soft Strap ไม่ให้สัมผัสตัวถัง" },
    { question: "เหมารถขนมอเตอร์ไซค์หลายคันพร้อมกันได้ไหม?", answer: "ได้ครับ สามารถเหมาขนส่งมอเตอร์ไซค์หลายคันในเที่ยวเดียวหรือจัดขบวนรถตู้ทึบ 2 คันพร้อมกันได้ เหมาะสำหรับร้านตัวแทนจำหน่าย ฟลีตรถเช่า หรือกลุ่มออกทริปต่างจังหวัด" },
    { question: "มีประกันความเสียหายระหว่างขนส่งไหม?", answer: "มีครับ เรารับประกันสินค้าและตัวรถตลอดการเดินทาง หากเกิดความเสียหายจากการขนส่ง ทางเรายินดีรับผิดชอบตามเงื่อนไขที่ตกลงไว้ครับ" },
    { question: "รถตู้ทึบมีสแลนหรือรอกดึงขึ้นไหม?", answer: "เรามีทางลาด (Ramp) อลูมิเนียมมาตรฐานและอุปกรณ์สายรัด (Tie-down) 4 จุด พร้อม Wheel Chock ล็อคล้อหน้าอย่างแน่นหนา ปลอดภัย 100% ครับ" }
  ];

  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      image: HERO_IMAGE,
    }),
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์', item: PAGE_PATH },
    ]),
    buildServiceNode({
      path: PAGE_PATH,
      name: 'บริการขนส่งมอเตอร์ไซค์และบิ๊กไบค์ด้วยรถกระบะตู้ทึบ',
      serviceType: 'Motorcycle Transport Service',
      description:
        'บริการขนส่งมอเตอร์ไซค์และบิ๊กไบค์ด้วยรถกระบะตู้ทึบ มีทางลาดขึ้น-ลง ล็อคล้อ Wheel Chock และสายรัด 4 จุด ส่งถึงหน้าบ้านทั่วไทย ปลอดภัยจากฝนและฝุ่น',
      // Valid numeric Offer via PriceSpecification — never a "Call for price" string.
      offer: buildPriceOffer({
        path: PAGE_PATH,
        price: SITE.startingPriceThb,
        name: 'ค่าบริการเริ่มต้นขนส่งมอเตอร์ไซค์',
      }),
    }),
    buildFaqPage(motoFaqs, PAGE_PATH),
  ]);

  return (
    <main className="bg-[#02040a] min-h-screen text-[#e2e8f0] pb-24 md:pb-0">
      <JsonLd id="service-moto-jsonld" data={graph} />
      
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[550px] md:min-h-[620px] flex items-center justify-center overflow-hidden">
        {/* 1. Background Image Layer */}
        <div className="absolute inset-0 z-0 bg-slate-900">
          <Image 
            src={HERO_IMAGE} 
            alt="บริการขนส่งบิ๊กไบค์ ขนส่งมอเตอร์ไซค์ ด้วยรถกระบะตู้ทึบ ล็อคล้อ 100%" 
            fill 
            priority={true}
            fetchPriority="high"
            quality={78}
            sizes="100vw"
            className="object-cover object-center" 
          />
        </div>

        {/* 2. Dark Overlay Layer (Crucial: keeps image visible while text stays sharp) */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#070b14]/85 via-[#070b14]/75 to-[#070b14]/95 backdrop-blur-[1px]" />

        {/* 3. Foreground Content Layer */}
        <div className="relative z-20 container mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-neon-blue bg-neon-blue/10 border border-neon-blue/20 mb-6">
            <FaMotorcycle className="text-xs shrink-0" />
            <span>บริการขนส่งบิ๊กไบค์ & มอเตอร์ไซค์ทั่วไทย</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 text-white">
            ขนส่งมอเตอร์ไซค์ บิ๊กไบค์<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-400 to-neon-blue">
              ด้วยรถตู้ทึบ ล็อคล้อ 100%
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            มั่นใจทุกการเดินทาง รถกระบะตู้ทึบกันฝน 100% มีทางลาดขึ้น-ลงสะดวก พร้อมอุปกรณ์ Wheel Chock ล็อคล้อหน้า ไม่ต้องขี่มาส่ง เราไปรับถึงหน้าบ้าน
          </p>
          
          <div className="hidden md:flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
            <a 
              href={SITE.phoneHref} 
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-navy-dark bg-neon-blue shadow-neon-blue transition-all duration-300 hover:scale-105 hover:bg-white hover:shadow-[0_0_30px_rgba(0,242,255,0.8)]"
            >
              <FaPhoneVolume className="shrink-0 animate-pulse" /> 
              <span>โทรประเมินราคา</span>
            </a>

            <a 
              href={SITE.lineUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-[#06C755] shadow-neon-green transition-all duration-300 hover:scale-105 hover:bg-[#05b84e]"
            >
              <FaLine className="text-xl shrink-0" /> 
              <span>ส่งรูปรถทาง LINE</span>
            </a>
          </div>
        </div>
      </section>

      <ServiceTrustBadges />
      <ServiceWorkflow />
      <ServiceChatReviews />

      <Container className="pt-12 pb-2">
        <DirectAnswerBox
          headingId="moto-direct-answer"
          question="ขนส่งมอเตอร์ไซค์และบิ๊กไบค์ไปต่างจังหวัด ราคาเท่าไหร่ ปลอดภัยแค่ไหน?"
          answer={`N&M18 TRANSPORT ขนส่งมอเตอร์ไซค์และบิ๊กไบค์ด้วยรถกระบะตู้ทึบ มีทางลาดอะลูมิเนียมสำหรับเข็นขึ้น-ลง ล็อคล้อหน้าด้วย Wheel Chock และรัดด้วยสายรัด 4 จุด ป้องกันรถล้มหรือเป็นรอย ส่งถึงหน้าบ้านทั่วไทย ราคาเริ่มต้น 1,000 บาท ประเมินตามรุ่นรถและระยะทาง จองคิว 24 ชั่วโมงที่ ${SITE.phoneDisplay} หรือ LINE ${SITE.lineId}`}
          facts={[
            { label: 'รถที่รับ', value: 'มอเตอร์ไซค์ทั่วไป · บิ๊กไบค์ · เวสป้า · รถพ่วงข้าง · ซาเล้ง' },
            { label: 'อุปกรณ์ยึดตรึง', value: 'Wheel Chock + สายรัด 4 จุด + ผ้ากันรอย + เหมารถหลายคัน' },
            { label: 'การบรรจุ', value: 'ตู้ทึบปิดมิดชิด กันฝน กันฝุ่น 100% พร้อมทางลาดขึ้น-ลง' },
            { label: 'พื้นที่ให้บริการ', value: 'ฝั่งธนบุรี กรุงเทพฯ ปริมณฑล และต่างจังหวัดทั่วไทย' },
          ]}
          priceRows={[
            {
              service: 'มอเตอร์ไซค์ทั่วไป / เวสป้า (กรุงเทพฯ/ปริมณฑล)',
              startingPrice: 'เริ่ม 1,000.-',
              note: 'รวมล็อคล้อและสายรัด Soft Strap',
            },
            {
              service: 'บิ๊กไบค์ / รถพ่วงข้าง / ซาเล้ง',
              startingPrice: 'เริ่ม 1,500.-',
              note: 'เพิ่มผ้ากันรอยและจุดยึดเฉพาะรุ่น',
            },
            {
              service: 'เหมารถขนมอเตอร์ไซค์หลายคัน (ตะวันออก/กลาง)',
              startingPrice: 'เริ่ม 2,000.-',
              note: 'รองรับฟลีตร้านค้าและออกทริปหลายคันพร้อมกัน',
            },
            {
              service: 'ส่งต่างจังหวัด (เหนือ/อีสาน/ใต้)',
              startingPrice: 'ประเมินตามระยะทาง',
              note: 'แจ้งราคาสุทธิเป็นเหมาจ่ายก่อนเริ่มงาน',
            },
          ]}
        />
      </Container>

      <Container className="py-12">
        <QuickQuoteBuilder
          defaultService="ส่งมอเตอร์ไซค์ / บิ๊กไบค์"
          title="เช็คราคาขนส่งมอเตอร์ไซค์ / บิ๊กไบค์ ไวใน 3 ขั้นตอน"
          intro="เลือกต้นทางและปลายทาง ระบบจะสร้างข้อความสรุปให้ส่งรูปและรุ่นรถทาง LINE เพื่อประเมินราคาได้ทันที"
        />
      </Container>

      <Container className="py-16">
        
        {/* TECH GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl text-left border border-white/10 hover:border-neon-blue/40 transition-all">
            <div className="text-3xl text-neon-blue mb-4 drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]">
              <FaTruckRampBox />
            </div>
            <h3 className="text-white mb-2 text-lg font-bold">ทางลาดขึ้น-ลงสะดวก</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">ทางลาดอลูมิเนียมยาวพิเศษ รถโหลดเตี้ยหรือทรงสปอร์ตขึ้นได้ง่าย ไม่ติดใต้ท้อง</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl text-left border border-white/10 hover:border-neon-blue/40 transition-all">
            <div className="text-3xl text-neon-blue mb-4 drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]">
              <FaShieldCat />
            </div>
            <h3 className="text-white mb-2 text-lg font-bold">แพ็คซีนกันรอย 100%</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">ห่อหุ้มจุดสัมผัสและตัวรถด้วยฟิล์มยืดอย่างดี ป้องกันรอยขีดข่วนระหว่างขนส่ง</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl text-left border border-white/10 hover:border-neon-blue/40 transition-all">
            <div className="text-3xl text-neon-blue mb-4 drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]">
              <FaLock />
            </div>
            <h3 className="text-white mb-2 text-lg font-bold">ล็อคล้อ 4 จุดมาตรฐาน</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">ใช้อุปกรณ์ Wheel Chock ล็อคล้อหน้า และสายรัด Soft Strap ไม่กดทับแฟริ่ง</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl text-left border border-white/10 hover:border-neon-blue/40 transition-all">
            <div className="text-3xl text-neon-blue mb-4 drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]">
              <FaClock />
            </div>
            <h3 className="text-white mb-2 text-lg font-bold">บริการด่วน 24 ชั่วโมง</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">วิ่งงานด่วน งานเหมา ทั่วไทย รับรถดึกแค่ไหนก็ไปรับได้ นัดหมายตรงเวลา</p>
          </div>
        </section>

        {/* GALLERY SHOWCASE */}
        <section className="bg-slate-900/40 rounded-3xl p-6 sm:p-10 mb-20 border border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium text-neon-blue bg-neon-blue/10 border border-neon-blue/20 mb-3">
              <FaCamera className="text-xs shrink-0" />
              <span>ภาพผลงานจริง</span>
            </div>
            <h2 className="text-2xl sm:text-3xl text-white mb-2 font-bold">ภาพผลงานการขนส่งมอเตอร์ไซค์</h2>
            <p className="text-slate-400 text-sm sm:text-base">รถเล็ก รถใหญ่ รถคลาสสิค รถวิบาก เรารับจบทุกคันด้วยความปลอดภัย</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] bg-slate-900 hover:border-neon-blue hover:shadow-neon-blue transition-all duration-300">
              <Image 
                src="/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp" 
                alt="ขนส่งรถมอเตอร์ไซค์พ่วงข้างและซาเล้งถึงหน้าบ้านทั่วไทย" 
                fill 
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] bg-slate-900 hover:border-neon-blue hover:shadow-neon-blue transition-all duration-300">
              <Image 
                src="/images/portfolio/nm18-vespa-scooter-door-to-door-delivery.webp" 
                alt="บริการขนส่งรถเวสป้า (Vespa) และสกู๊ตเตอร์ส่งตรงถึงหน้าบ้านลูกค้า" 
                fill 
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] bg-slate-900 hover:border-neon-blue hover:shadow-neon-blue transition-all duration-300">
              <Image 
                src="/images/portfolio/nm18-multi-truck-wrapped-scooter-fleet.webp" 
                alt="ห่อฟิล์มกันรอยรอบคัน เตรียมเหมารถขนมอเตอร์ไซค์หลายคันพร้อมกัน" 
                fill 
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] bg-slate-900 hover:border-neon-blue hover:shadow-neon-blue transition-all duration-300">
              <Image 
                src="/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp" 
                alt="รถกระบะตู้ทึบเข้าซอยแคบรับส่งมอเตอร์ไซค์ถึงหน้าประตูบ้าน" 
                fill 
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] bg-slate-900 hover:border-neon-blue hover:shadow-neon-blue transition-all duration-300">
              <Image 
                src="/images/portfolio/nm18-bikeshop-multi-motorcycle-charter.webp" 
                alt="เหมารถขนส่งมอเตอร์ไซค์จากหน้าร้านตัวแทนจำหน่ายหลายคันในรอบเดียว" 
                fill 
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] bg-slate-900 hover:border-neon-blue hover:shadow-neon-blue transition-all duration-300">
              <Image 
                src="/images/portfolio/S__17556169.webp" 
                alt="แพ็คกันรอยรถบิ๊กไบค์ GS Adventure ด้วยรถกระบะตู้ทึบ" 
                fill 
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
          </div>
        </section>

        {/* SERVICE AREA SECTION */}
        <section className="bg-slate-900/40 rounded-3xl p-6 sm:p-10 mb-20 border border-white/10">
          <h3 className="text-white text-center mb-8 text-2xl font-bold flex items-center justify-center gap-3">
            <FaMapLocationDot className="text-neon-blue" />
            <span>พื้นที่รับ-ส่งยอดนิยม (รับถึงหน้าบ้าน)</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
              <h4 className="text-orange-400 font-bold text-base mb-3">กรุงเทพ & ปริมณฑล</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> บางแค / ฝั่งธน / พระราม 2</li>
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> ลาดพร้าว / รังสิต / ดอนเมือง</li>
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> บางนา / สมุทรปราการ / นนทบุรี</li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
              <h4 className="text-orange-400 font-bold text-base mb-3">เส้นทางต่างจังหวัด</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> ภาคเหนือ (เชียงใหม่ / นครสวรรค์)</li>
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> ภาคอีสาน (โคราช / ขอนแก่น)</li>
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> ภาคใต้ (หัวหิน / ภูเก็ต / สุราษฎร์)</li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
              <h4 className="text-orange-400 font-bold text-base mb-3">ประเภทรถที่รับขนส่ง</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> Big Bike ทุกรุ่น (Harley, BMW, Ducati)</li>
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> มอเตอร์ไซค์ทั่วไป / Vespa / รถคลาสสิค / เหมารถหลายคัน</li>
                <li className="flex items-center gap-2"><FaCheck className="text-emerald-400 shrink-0" /> รถพ่วงข้าง / ซาเล้ง / รถวิบาก / ATV</li>
              </ul>
            </div>
          </div>
        </section>

      </Container>

      <ServiceFAQ faqs={motoFaqs} />
      <ServiceLocalSEO />

      {/*
        NOTE: no page-level sticky CTA bar here.
        The single global <MobileStickyBar /> lives in src/app/layout.tsx so the
        same three actions (call / LINE / Facebook) never stack on top of each other.
      */}
    </main>
  );
}
