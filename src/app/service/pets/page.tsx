import { 
  FaTemperatureArrowDown, 
  FaPumpMedical, 
  FaVideo, 
  FaHandHoldingHeart, 
  FaClipboardList, 
  FaTruckFast, 
  FaPaw, 
  FaPhoneVolume, 
  FaLine, 
  FaShieldCat, 
  FaClock, 
  FaMapLocationDot, 
  FaCheck, 
  FaShieldHalved,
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

const PAGE_PATH = '/service/pets';
const HERO_IMAGE = '/images/services/nm18-pet-taxi-service.webp';
const OG_IMAGE = '/images/og/nm18-pet-taxi-og-1200x630.jpg';
const PAGE_TITLE =
  'รถรับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi กรุงเทพ ชลบุรี ระยอง';
const PAGE_DESCRIPTION =
  'บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถกระบะตู้ทึบแอร์เย็น ไม่ขังกรงกระบะ ไปต่างจังหวัดและในกรุงเทพฯ ฝั่งธนบุรี ปทุมธานี ชลบุรี ระยอง พร้อมอัปเดตภาพระหว่างทาง เริ่มต้น 1,000 บาท โทร 095-801-0958';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'รถรับส่งสัตว์เลี้ยงต่างจังหวัด',
    'Pet Taxi',
    'รถรับส่งสุนัข กรุงเทพ ไปชลบุรี',
    'บริการส่งแมว กรุงเทพ ไประยอง',
    'แท็กซี่สัตว์เลี้ยง',
    'รับส่งสัตว์เลี้ยง ฝั่งธนบุรี',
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
        alt: 'บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถกระบะตู้ทึบ N&M18 TRANSPORT',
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

export default function ServicePetsPage() {
  const petsFaqs = [
    { question: "เดินทางด้วยรถตู้ทึบ น้องจะร้อนหรืออึดอัดไหม?", answer: "เย็นสบายและปลอดภัยแน่นอนครับ! ทางเราให้บริการด้วยรถกระบะตู้ทึบที่มีการจัดการอากาศและอุณหภูมิที่เหมาะสม ป้องกันแดดและฝน 100% น้องหายใจสะดวก ผ่อนคลาย และปลอดภัยครับ" },
    { question: "ต้องเตรียมกรงหรือ Box เดินทางไหม?", answer: "เพื่อความปลอดภัยสูงสุดของน้อง แนะนำให้ใส่กรงหรือ Box เดินทางที่แข็งแรงครับ ทางเราจะทำการล็อค Box อย่างแน่นหนาภายในตู้ทึบ ไม่ให้ขยับระหว่างเดินทางครับ" },
    { question: "ต้องจองคิวรถล่วงหน้ากี่วัน?", answer: "แนะนำให้จองล่วงหน้า 1 - 3 วัน ครับ โดยเฉพาะช่วงวันหยุดสุดสัปดาห์หรือเทศกาลวันหยุดยาว คิวจะเต็มค่อนข้างเร็ว แต่หากเป็นเคสเร่งด่วนสามารถโทรเช็คคิวรถกับเจ้าหน้าที่ได้ตลอด 24 ชั่วโมงครับ" }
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
      { name: 'รับส่งสัตว์เลี้ยง Pet Taxi', item: PAGE_PATH },
    ]),
    buildServiceNode({
      path: PAGE_PATH,
      name: 'บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถตู้ทึบ',
      serviceType: 'Pet Transportation Service',
      description:
        'บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถกระบะตู้ทึบที่จัดการอุณหภูมิ ไม่ขังกรงบนกระบะ แยกพื้นที่กรงจากสัมภาระ พร้อมอัปเดตภาพระหว่างทาง ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปทุมธานี ชลบุรี ระยอง และต่างจังหวัด',
      offer: buildPriceOffer({
        path: PAGE_PATH,
        price: SITE.startingPriceThb,
        name: 'ค่าบริการเริ่มต้นรับส่งสัตว์เลี้ยง',
      }),
    }),
    buildFaqPage(petsFaqs, PAGE_PATH),
  ]);

  return (
    <main className="bg-[#02040a] min-h-screen text-[#e2e8f0] pb-24 md:pb-0">
      <JsonLd id="service-pets-jsonld" data={graph} />
      
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[550px] md:min-h-[620px] flex items-center justify-center overflow-hidden">
        {/* 1. Background Image Layer */}
        <div className="absolute inset-0 z-0 bg-slate-900">
          <Image 
            src={HERO_IMAGE} 
            alt="รับส่งสัตว์เลี้ยง Pet Taxi รถกระบะตู้ทึบ แอร์เย็น ปลอดภัย" 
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 mb-6">
            <FaPaw className="text-xs shrink-0" />
            <span>บริการรับส่งสัตว์เลี้ยง VIP ปลอดภัย ทั่วประเทศ</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 text-white">
            รับส่งสัตว์เลี้ยง Pet Taxi<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
              ด้วยรถตู้ทึบ ปลอดภัย 100%
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            เราเข้าใจว่าน้องๆ คือสมาชิกคนสำคัญของครอบครัว บริการขนส่งด้วยรถกระบะตู้ทึบ ป้องกันแดดฝนอย่างดี สะอาด ปลอดเชื้อ ถ่ายรูปและวิดีโออัปเดตสถานะแบบ Real-time
          </p>
          
          <div className="hidden md:flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
            <a 
              href={SITE.phoneHref} 
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-gradient-to-r from-amber-500 to-orange-500 shadow-neon-orange transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(245,158,11,0.9)]"
            >
              <FaPhoneVolume className="shrink-0 animate-pulse" /> 
              <span>โทรจองคิวรถ</span>
            </a>

            <a 
              href={SITE.lineUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-[#06C755] shadow-neon-green transition-all duration-300 hover:scale-105 hover:bg-[#05b84e]"
            >
              <FaLine className="text-xl shrink-0" /> 
              <span>ทักไลน์ (24 ชม.)</span>
            </a>
          </div>
        </div>
      </section>

      <ServiceTrustBadges />
      <ServiceWorkflow />
      <ServiceChatReviews />

      {/* Direct answer block for AI Overviews / Featured Snippets */}
      <Container className="pt-12 pb-2">
        <DirectAnswerBox
          headingId="pets-direct-answer"
          question="รับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi ราคาเท่าไหร่ ปลอดภัยกับน้องไหม?"
          answer={`N&M18 TRANSPORT ให้บริการ Pet Taxi รับส่งสุนัขและแมวด้วยรถกระบะตู้ทึบที่จัดการอุณหภูมิ ไม่ขังกรงบนกระบะ แยกพื้นที่กรงออกจากสัมภาระ และอัปเดตภาพหรือวิดีโอระหว่างทาง ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปทุมธานี ชลบุรี ระยอง และต่างจังหวัด ราคาเริ่มต้น 1,000 บาท จองคิว 24 ชั่วโมงที่ ${SITE.phoneDisplay} หรือ LINE ${SITE.lineId}`}
          facts={[
            { label: 'สัตว์ที่รับ', value: 'สุนัข แมว และสัตว์เลี้ยงขนาดเล็ก (แจ้งชนิด/ขนาดล่วงหน้า)' },
            { label: 'การจัดการในตู้', value: 'แยกพื้นที่กรง · ระบายอากาศ · ยึดกรงไม่ให้ขยับ' },
            { label: 'การอัปเดต', value: 'ส่งภาพ/วิดีโอระหว่างทาง แวะพักให้น้ำตามเหมาะสม' },
            { label: 'พื้นที่ให้บริการ', value: 'ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี ชลบุรี ระยอง และทั่วไทย' },
          ]}
          priceRows={[
            {
              service: 'รับส่งในกรุงเทพฯ / ปริมณฑล',
              startingPrice: 'เริ่ม 1,000.-',
              note: 'รวมการเตรียมพื้นที่กรงในตู้ทึบ',
            },
            {
              service: 'ฝั่งธนบุรี → ชลบุรี / ระยอง',
              startingPrice: 'เริ่ม 1,500.-',
              note: 'เส้นทาง Pet Taxi ประจำ พร้อมอัปเดตระหว่างทาง',
            },
            {
              service: 'ย้ายที่พักพร้อมสัตว์เลี้ยง (ขนของ+กรง)',
              startingPrice: 'เริ่ม 2,000.-',
              note: 'ขนสัมภาระและกรงในเที่ยวเดียว',
            },
            {
              service: 'ต่างจังหวัดระยะไกล (เหนือ/อีสาน/ใต้)',
              startingPrice: 'ประเมินตามระยะทาง',
              note: 'แจ้งราคาสุทธิเป็นเหมาจ่ายก่อนเริ่มงาน',
            },
          ]}
        />
      </Container>

      <Container className="py-12">
        <QuickQuoteBuilder
          defaultService="รับส่งสัตว์เลี้ยง (Pet Taxi)"
          title="เช็คราคารับส่งสัตว์เลี้ยง ไวใน 3 ขั้นตอน"
          intro="เลือกบริการ ต้นทาง และปลายทาง ระบบจะสร้างข้อความสรุปให้คัดลอกส่งให้ทีมงานประเมินราคาและแนะนำกรงเดินทางที่เหมาะสม"
        />
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-white sm:text-base">
              วางแผนพาหมา-แมวเดินทางเส้นทาง กรุงเทพฯ–ชลบุรี–ระยอง?
            </p>
            <p className="text-xs text-slate-300 sm:text-sm">
              อ่านคู่มือเตรียมกรง มาตรฐานความปลอดภัยในตู้ทึบ และวิธีเตรียมตัวก่อนเดินทางไกล
            </p>
          </div>
          <Link
            href="/blog/pet-transport-bangkok-chonburi-rayong"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-5 py-2.5 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-400 hover:text-slate-950 sm:text-sm"
          >
            <span>อ่านคู่มือ Pet Taxi ต่างจังหวัด</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>

      <Container className="py-16">
        
        {/* FEATURE BENTO CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          
          <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 text-left hover:border-amber-400/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-2xl mb-5">
              <FaTemperatureArrowDown className="shrink-0" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">
              ตู้ทึบคุมอุณหภูมิและระบายอากาศ
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              ตู้ทึบป้องกันแดด ฝน ลมแรง 100% ดูแลอุณหภูมิและการระบายอากาศอย่างเหมาะสม ป้องกันภาวะ Heat Stroke ปลอดภัยสูงสุด
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 text-left hover:border-amber-400/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-2xl mb-5">
              <FaPumpMedical className="shrink-0" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">
              พ่นฆ่าเชื้อมาตรฐานก่อนรับงาน
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              ฉีดพ่นน้ำยาฆ่าเชื้อเกรดปลอดภัยสำหรับสัตว์เลี้ยงทุกครั้งก่อนและหลังรับงาน สะอาด ปลอดเชื้อโรค ไม่เสี่ยงติดเชื้อ
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 text-left hover:border-amber-400/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-2xl mb-5">
              <FaVideo className="shrink-0" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">
              อัปเดตภาพและวิดีโอตลอดเส้นทาง
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              อุ่นใจได้ตลอดเส้นทาง คนขับถ่ายรูปและคลิปวิดีโอรายงานสถานะทุกจุดพักรถ เห็นสภาพน้องตลอดเวลา เดินทางไร้กังวล
            </p>
          </div>

        </section>

        {/* SYSTEM SAFETY & PREPARATION GRID */}
        <section className="bg-slate-900/40 rounded-3xl p-6 sm:p-10 mb-20 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl text-white font-extrabold tracking-tight mb-3">
                  ระบบความปลอดภัย <span className="text-emerald-400 font-bold">ระดับพรีเมียม</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
                  เราเตรียมความพร้อมในทุกมิติ ทั้งยานพาหนะตู้ทึบสะอาด คนขับ และระบบการดูแล เพื่อให้ทุกการเดินทางราบรื่นที่สุด
                </p>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg shrink-0 mt-0.5">
                    <FaShieldCat className="shrink-0" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">รับส่งถึงหน้าบ้าน (Door-to-Door)</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      บริการรับถึงหน้าบ้าน และส่งมอบถึงที่หมายอย่างทะนุถนอม ไม่ต้องนัดเจอจุดพักริมทาง
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg shrink-0 mt-0.5">
                    <FaClock className="shrink-0" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">วิ่งตรงไม่ดองงาน (Express Delivery)</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      เดินทางตรงตามกำหนด ไม่ดองงาน ไม่แวะรับส่งของอื่นปะปน ถึงปลายทางอย่างรวดเร็ว
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg shrink-0 mt-0.5">
                    <FaHandHoldingHeart className="shrink-0" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">คนขับรักสัตว์ แวะพักให้น้ำ</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      พนักงานขับรถรักสัตว์และเข้าใจพฤติกรรมสัตว์เลี้ยง มีการแวะพักให้น้ำตามความเหมาะสม
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[3/4] lg:aspect-auto bg-slate-900">
              <Image 
                src="/images/services/nm18-pet-taxi-service.webp" 
                alt="บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถกระบะตู้ทึบ N&M18 TRANSPORT" 
                fill 
                loading="lazy"
                quality={75}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover" 
              />
            </div>

          </div>
        </section>

      </Container>

      <ServiceFAQ faqs={petsFaqs} />
      <ServiceLocalSEO />

      {/*
        NOTE: no page-level sticky CTA bar here.
        The single global <MobileStickyBar /> lives in src/app/layout.tsx so the
        same three actions (call / LINE / Facebook) never stack on top of each other.
      */}
    </main>
  );
}
