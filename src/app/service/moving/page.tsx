import { 
  FaPeopleCarryBox, 
  FaBox, 
  FaLayerGroup, 
  FaHeart, 
  FaFileInvoiceDollar, 
  FaDolly,
  FaPhoneVolume, 
  FaLine, 
  FaTruckFront, 
  FaBoxOpen, 
  FaTruckFast, 
  FaShieldHalved, 
  FaMapLocationDot, 
  FaCheck,
  FaLock
} from 'react-icons/fa6';
import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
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

const PAGE_PATH = '/service/moving';
const HERO_IMAGE = '/images/portfolio/S__2531437.webp';
const OG_IMAGE = '/images/og/nm18-moving-og-1200x630.jpg';
const PAGE_TITLE = 'รถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโดพร้อมคนยกของ';
const PAGE_DESCRIPTION =
  'บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก พร้อมคนยกของ ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และต่างจังหวัด เริ่มต้น 1,000 บาท ประเมินราคาฟรี โทร 095-801-0958';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'รถกระบะตู้ทึบรับจ้างย้ายบ้าน',
    'รถรับจ้างย้ายคอนโด',
    'ย้ายคอนโดพร้อมคนยกของ',
    'รถรับจ้างย้ายหอพัก',
    'รถ 4 ล้อใหญ่ย้ายบ้าน',
    'รถรับจ้างย้ายบ้านฝั่งธนบุรี',
    'บริการขนย้ายกรุงเทพ ปริมณฑล',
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
        alt: 'บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด N&M18 TRANSPORT',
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

export default function ServiceMovingPage() {
  const movingFaqs = [
    { question: "คิดราคาค่าขนย้ายยังไงครับ?", answer: "ราคาขึ้นอยู่กับ 3 ปัจจัยหลักครับ: <strong>1. ระยะทาง (ต้นทาง-ปลายทาง)</strong> <strong>2. ประเภทรถที่ใช้ (กระบะตู้ทึบ/4 ล้อใหญ่)</strong> และ <strong>3. จำนวนคนช่วยยกของ</strong> แนะนำให้ทักแชทแจ้งรายการของและสถานที่เพื่อรับราคาเหมาจ่ายที่คุ้มค่าที่สุดได้ฟรีครับ" },
    { question: "ต้องเก็บของลงกล่องเองไหม?", answer: "สำหรับของใช้ส่วนตัว เสื้อผ้า หนังสือ แนะนำให้ลูกค้าใส่กล่องหรือถุงไว้ล่วงหน้าเพื่อความรวดเร็วครับ ส่วน <strong>เฟอร์นิเจอร์ชิ้นใหญ่</strong> เช่น ตู้ เตียง ฟูกที่นอน ทีวี ตู้เย็น ทางทีมงานจะช่วยห่อฟิล์มกันกระแทกและยกขนย้ายให้อย่างปลอดภัยครับ" },
    { question: "ไปช่วยขนด้วยได้ไหม นั่งไปกับรถได้ไหม?", answer: "ได้ครับ! ลูกค้าสามารถนั่งติดรถไปกับคนขับได้ 1 ท่าน (สำหรับรถกระบะ) และหากลูกค้ามีคนช่วยยกอยู่แล้ว สามารถจ้างเฉพาะรถพร้อมคนขับได้ ราคาจะประหยัดลงครับ" }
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
      { name: 'ย้ายบ้าน / ย้ายคอนโด', item: PAGE_PATH },
    ]),
    buildServiceNode({
      path: PAGE_PATH,
      name: 'บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก',
      serviceType: 'Moving and Relocation Service',
      description:
        'บริการรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ด้วยรถกระบะตู้ทึบและรถ 4 ล้อใหญ่ พร้อมทีมยกของและแพ็คกันกระแทก ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และต่างจังหวัด',
      offer: buildPriceOffer({
        path: PAGE_PATH,
        price: SITE.startingPriceThb,
        name: 'ค่าบริการเริ่มต้นรถกระบะตู้ทึบรับจ้างย้ายบ้าน',
      }),
    }),
    buildFaqPage(movingFaqs, PAGE_PATH),
  ]);

  return (
    <main className="bg-[#02040a] min-h-screen text-[#e2e8f0] pb-24 md:pb-0">
      <JsonLd id="service-moving-jsonld" data={graph} />
      
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[550px] md:min-h-[620px] flex items-center justify-center overflow-hidden">
        {/* 1. Background Image Layer */}
        <div className="absolute inset-0 z-0 bg-slate-900">
          <Image 
            src="/images/portfolio/S__2531437.webp" 
            alt="บริการรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ด้วยรถกระบะตู้ทึบ ปลอดภัย กันฝน 100%" 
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 mb-6">
            <FaBoxOpen className="text-xs shrink-0" />
            <span>บริการขนย้ายครบวงจร 24 ชั่วโมง</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 text-white">
            รับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-orange-400 to-orange-500">
              รถกระบะตู้ทึบพร้อมคนยกของ กันฝน 100%
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            เรื่องย้ายให้เป็นหน้าที่เรา แพ็ค-ยก-ขน-ส่ง ถึงที่หมายปลอดภัย 100%<br className="hidden sm:inline" />
            ด้วยรถกระบะตู้ทึบพร้อมทีมงานผู้เชี่ยวชาญ ประเมินราคาฟรี
          </p>
          
          <div className="hidden md:flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
            <a 
              href={SITE.phoneHref} 
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-gradient-to-r from-orange-500 to-orange-600 shadow-neon-orange transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,69,0,0.9)]"
            >
              <FaPhoneVolume className="shrink-0 animate-pulse" /> 
              <span>ประเมินราคาฟรี</span>
            </a>

            <a 
              href={SITE.lineUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-[#06C755] shadow-neon-green transition-all duration-300 hover:scale-105 hover:bg-[#05b84e]"
            >
              <FaLine className="text-xl shrink-0" /> 
              <span>ทักไลน์จองคิว</span>
            </a>
          </div>
        </div>
      </section>

      <ServiceTrustBadges />
      <ServiceWorkflow />
      <ServiceChatReviews />

      <Container className="pt-12 pb-2">
        <DirectAnswerBox
          headingId="moving-direct-answer"
          question="รถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ราคาเท่าไหร่ และมีคนยกของให้ไหม?"
          answer={`N&M18 TRANSPORT ให้บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด และย้ายหอพัก พร้อมทีมยกของและแพ็คกันกระแทก ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และขนย้ายต่างจังหวัด ราคาเริ่มต้น 1,000 บาท ประเมินจากระยะทางจริงและปริมาณสัมภาระ จองคิวได้ตลอด 24 ชั่วโมงที่ 095-801-0958 หรือ LINE @952yyanc`}
          facts={[
            { label: 'ประเภทรถ', value: 'กระบะตู้ทึบ (สูง ~2.10 ม.) และ 4 ล้อใหญ่ตู้ทึบ' },
            { label: 'บริการยกของ', value: 'มีทีมยกของ เพิ่มได้ตามจำนวนชั้นและปริมาณของ' },
            { label: 'พื้นที่ให้บริการ', value: '29 เขต/อำเภอ 159 แขวง/ตำบล + ต่างจังหวัดทั่วไทย' },
            { label: 'เวลาให้บริการ', value: '24 ชั่วโมง ทุกวัน (แนะนำจองล่วงหน้า 1–3 วัน)' },
          ]}
          priceRows={[
            {
              service: 'ย้ายหอพัก / คอนโด 1 ห้องนอน',
              startingPrice: 'เริ่ม 1,000.-',
              note: 'รถกระบะตู้ทึบ + คนขับช่วยยก 1 ท่าน',
            },
            {
              service: 'ย้ายคอนโดพร้อมคนยกของ',
              startingPrice: 'เริ่ม 1,500.-',
              note: 'เพิ่มทีมยกตามจำนวนชั้น/ปริมาณของ',
            },
            {
              service: 'ย้ายบ้าน / ทาวน์โฮม (4 ล้อใหญ่)',
              startingPrice: 'เริ่ม 2,500.-',
              note: 'เหมาะกับเฟอร์นิเจอร์ครบชุด',
            },
            {
              service: 'ขนย้ายต่างจังหวัด',
              startingPrice: 'ประเมินตามระยะทาง',
              note: 'เหมารถวิ่งตรง พร้อมค่าทางด่วน',
            },
          ]}
        />
      </Container>

      <Container className="py-12">
        <QuickQuoteBuilder
          defaultService="ย้ายคอนโด"
          title="เช็คราคาย้ายบ้าน/คอนโด ไวใน 3 ขั้นตอน"
          intro="เลือกประเภทงาน ต้นทาง และปลายทาง ระบบจะสร้างข้อความสรุปให้คัดลอกส่งให้ทีมงานประเมินราคาได้ทันที"
        />
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-orange-lava/25 bg-orange-lava/[0.06] p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-white sm:text-base">
              กำลังวางแผนย้ายคอนโดฝั่งธนบุรีหรือในกรุงเทพฯ?
            </p>
            <p className="text-xs text-slate-300 sm:text-sm">
              อ่านเช็กลิสต์จองลิฟต์นิติบุคคล ความสูงเพดานลานจอด (2.10 ม.) และวิธีเตรียมของก่อนวันย้าย
            </p>
          </div>
          <Link
            href="/blog/condo-moving-thonburi-bangkok"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-orange-lava/40 bg-orange-lava/15 px-5 py-2.5 text-xs font-bold text-orange-lava transition-colors hover:bg-orange-lava hover:text-white sm:text-sm"
          >
            <span>อ่านคู่มือย้ายคอนโดฝั่งธนบุรี</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>

      <Container className="py-16">
        
        {/* FEATURE CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="bg-slate-900/50 backdrop-blur-md p-6 sm:p-8 rounded-2xl text-left border border-white/10 hover:border-orange-500/40 transition-all">
            <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center text-2xl text-orange-400 mb-5">
              <FaPeopleCarryBox className="shrink-0" />
            </div>
            <h3 className="text-white mb-2 text-xl font-bold">ทีมงานช่วยยกของ</h3>
            <p className="text-slate-400 text-sm leading-relaxed">มีพนักงานช่วยยกของขึ้น-ลงรถ และจัดวางเข้าที่เรียบร้อย ไม่ต้องเหนื่อยทำเอง</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md p-6 sm:p-8 rounded-2xl text-left border border-white/10 hover:border-orange-500/40 transition-all">
            <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center text-2xl text-orange-400 mb-5">
              <FaBox className="shrink-0" />
            </div>
            <h3 className="text-white mb-2 text-xl font-bold">บริการแพ็คกิ้งกันกระแทก</h3>
            <p className="text-slate-400 text-sm leading-relaxed">ห่อหุ้มเฟอร์นิเจอร์ ตู้ เตียง ทีวี เครื่องซักผ้า ด้วยฟิล์มและวัสดุกันกระแทกอย่างดี</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md p-6 sm:p-8 rounded-2xl text-left border border-white/10 hover:border-orange-500/40 transition-all">
            <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center text-2xl text-orange-400 mb-5">
              <FaTruckFront className="shrink-0" />
            </div>
            <h3 className="text-white mb-2 text-xl font-bold">รถตู้ทึบกันฝน 100%</h3>
            <p className="text-slate-400 text-sm leading-relaxed">รถกระบะและ 4 ล้อตู้ทึบ ปิดมิดชิด กันแดด กันฝน สิ่งของปลอดภัยตลอดทาง</p>
          </div>
        </section>

        {/* WHY CHOOSE US GRID */}
        <section className="bg-slate-900/40 rounded-3xl p-6 sm:p-10 mb-20 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-white">
                ทำไมต้องเลือกขนย้ายกับ <span className="text-orange-400">N&M18</span>?
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 text-xl shrink-0">
                    <FaFileInvoiceDollar />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">ประเมินราคาชัดเจน</h4>
                    <p className="text-slate-300 text-xs sm:text-sm">ไม่มีบวกเพิ่มหน้างาน จบที่ราคาตกลง เป็นธรรมและโปร่งใส</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 text-xl shrink-0">
                    <FaShieldHalved />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">รับประกันสินค้า 100%</h4>
                    <p className="text-slate-300 text-xs sm:text-sm">หากเกิดความเสียหายจากการขนส่งยินดีรับผิดชอบตามตกลง</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 text-xl shrink-0">
                    <FaDolly />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">อุปกรณ์ครบครัน</h4>
                    <p className="text-slate-300 text-xs sm:text-sm">มีรถเข็น สายรัด ผ้าใบ พลาสติกซีน พร้อมลุยงานหนักทุกรูปแบบ</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 text-xl shrink-0">
                    <FaMapLocationDot />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">ชำนาญเส้นทางทั่วไทย</h4>
                    <p className="text-slate-300 text-xs sm:text-sm">วิ่งงานตรงเวลา คนขับสุภาพ มีประสบการณ์ขนย้ายสูง</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3] bg-slate-900">
              <Image 
                src="/images/portfolio/S__2531423.webp" 
                alt="อุปกรณ์แพ็คกิ้งครบครัน N&M18" 
                fill 
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover" 
              />
            </div>
          </div>
        </section>

        {/* REAL WORK VISUAL PROOF (PHASE 11) */}
        <section className="mb-12">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              ภาพหน้างานจริง <span className="text-orange-lava">เข้าซอยแคบ · พร้อมทีมยก · บริการ 24 ชม.</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              รถกระบะตู้ทึบคล่องตัว เข้าซอยหมู่บ้านและคอนโดได้จริง พร้อมรถเข็นและทีมงานช่วยยก
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure className="m-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50">
              <div className="relative aspect-[4/3] w-full bg-slate-900">
                <Image
                  src="/images/portfolio/nm18-team-trolley-house-moving-loading.webp"
                  alt="ทีมงาน N&M18 ใช้รถเข็นลำเลียงตู้เย็นและกล่องขึ้นรถกระบะตู้ทึบ"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                ทีมยกของและรถเข็นลำเลียงมาตรฐาน ช่วยย้ายเครื่องใช้ไฟฟ้าและกล่องจากหน้าบ้านขึ้นตู้ทึบ
              </figcaption>
            </figure>
            <figure className="m-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50">
              <div className="relative aspect-[4/3] w-full bg-slate-900">
                <Image
                  src="/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp"
                  alt="รถกระบะตู้ทึบเข้าซอยแคบหน้าบ้านลูกค้าในกรุงเทพฯ"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                รถกระบะตู้ทึบคล่องตัว เข้าซอยแคบและหน้าบ้านในหมู่บ้านจัดสรรได้สะดวก
              </figcaption>
            </figure>
            <figure className="m-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50">
              <div className="relative aspect-[4/3] w-full bg-slate-900">
                <Image
                  src="/images/portfolio/nm18-night-service-24h-moving-truck.webp"
                  alt="ทีมงาน N&M18 ขนย้ายของช่วงกลางคืน บริการตลอด 24 ชั่วโมง"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                ให้บริการขนย้ายด่วนช่วงกลางคืนตลอด 24 ชั่วโมง สำหรับงานที่ต้องเลี่ยงเวลารถติด
              </figcaption>
            </figure>
          </div>
        </section>

      </Container>

      <ServiceFAQ faqs={movingFaqs} />
      <ServiceLocalSEO />

      {/*
        NOTE: no page-level sticky CTA bar here.
        The single global <MobileStickyBar /> lives in src/app/layout.tsx so the
        same three actions (call / LINE / Facebook) never stack on top of each other.
      */}
    </main>
  );
}
