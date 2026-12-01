import { 
  FaMoneyBillWave, 
  FaMapLocationDot, 
  FaUserShield, 
  FaImages, 
  FaFacebookF, 
  FaTag, 
  FaCheck, 
  FaXmark, 
  FaShieldCat, 
  FaQuestion, 
  FaTruckRampBox, 
  FaUmbrella, 
  FaHeadset, 
  FaCertificate, 
  FaCalculator, 
  FaLine, 
  FaPhoneVolume, 
  FaRoute, 
  FaHouseCircleCheck, 
  FaMotorcycle, 
  FaBoxOpen, 
  FaPaw 
} from 'react-icons/fa6';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { ServiceHighlightBanner } from '../components/home/ServiceHighlightBanner';
import { CTASection } from '../components/sections/CTASection';
import { ServiceCard } from '../components/cards/ServiceCard';
import { Container } from '../components/ui/Container';
import { FleetAuthoritySection } from '../components/home/FleetAuthoritySection';
import { ReviewsSection } from '../components/performance/LazyBelowFoldSections';
import { DirectAnswerBox } from '../components/seo/DirectAnswerBox';
import { QuickQuoteBuilder } from '../components/conversion/QuickQuoteBuilder';
import { JsonLd } from '../components/seo/JsonLd';
import { SITE, SITE_URL, absoluteUrl } from '../data/site-config';
import { homeFaqs } from '../data/home-faq';
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildPriceOffer,
  buildServiceNode,
} from '../lib/schema';
import dynamic from 'next/dynamic';
import { ProgrammaticHub } from '../components/seo/ProgrammaticHub';

const IndexFAQ = dynamic(() => import('./IndexFAQ').then(m => m.IndexFAQ), { ssr: true });

const HOME_TITLE =
  "รถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด กรุงเทพฯ ฝั่งธนบุรี เริ่ม 1,000.-";
const HOME_DESCRIPTION =
  "รถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก พร้อมคนยกของ ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และขนย้ายต่างจังหวัด เริ่มต้น 1,000 บาท โทร 095-801-0958 LINE @952yyanc";

export const metadata: Metadata = {
  // `absolute` prevents the layout template from producing
  // "... | N&M18 TRANSPORT | N&M18 TRANSPORT"
  title: {
    absolute: `${HOME_TITLE} | N&M18 TRANSPORT`,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE.name,
    locale: SITE.locale,
    type: 'website',
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: "N&M18 TRANSPORT บริการรถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ย้ายคอนโด ฝั่งธนบุรี กรุงเทพฯ ปริมณฑล",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [absoluteUrl(SITE.ogImage)],
  },
};

export default function Home() {
  // FAQPage is generated from the SAME array IndexFAQ renders, so the structured
  // data can never drift from the visible Q&A (a Google/AI-citation hard rule).
  const graph = buildGraph([
    buildBreadcrumbList([{ name: 'หน้าแรก', item: '/' }]),
    buildServiceNode({
      path: '/',
      name: 'บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด',
      serviceType: 'Moving and Transport Service',
      description:
        'บริการรถกระบะตู้ทึบและรถ 4 ล้อใหญ่สำหรับย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ขนส่งมอเตอร์ไซค์-บิ๊กไบค์ และรับส่งสัตว์เลี้ยง ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และเส้นทางต่างจังหวัดทั่วไทย',
      offer: buildPriceOffer({
        path: '/',
        price: SITE.startingPriceThb,
        name: 'ค่าบริการเริ่มต้นรถกระบะตู้ทึบรับจ้าง',
      }),
    }),
    buildFaqPage(
      homeFaqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
      '/'
    ),
  ]);

  return (
    <main className="w-full bg-[#050a14] min-h-screen overflow-x-hidden">
      <JsonLd id="homepage-jsonld" data={graph} />
      
      {/* 1. Auto-Sliding Hero Carousel */}
      <HeroCarousel />

      {/*
        2. PRIMARY H1 + AEO SUMMARY
        The carousel is image-only, so the page's single H1 lives in this static,
        server-rendered block directly beneath it. It is plain text (no image, no
        web font dependency beyond the body font) so it introduces zero CLS and
        keeps the hero's visual rhythm — the old "-mt-10" overlap was replaced by
        normal flow spacing because the H1 now occupies that space.
      */}
      <section
        aria-labelledby="home-h1"
        className="relative z-10 w-full pt-8 sm:pt-10"
      >
        <Container>
          <h1
            id="home-h1"
            className="mx-auto max-w-4xl text-center text-[1.65rem] font-black leading-snug tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
          >
            รถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด{' '}
            <span className="bg-gradient-to-r from-orange-lava via-orange-glow to-amber-400 bg-clip-text text-transparent">
              ฝั่งธนบุรี-กรุงเทพฯ-ปริมณฑล
            </span>{' '}
            และต่างจังหวัด
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-slate-300 sm:text-base">
            N&amp;M18 TRANSPORT ให้บริการรถกระบะตู้ทึบและรถ 4 ล้อใหญ่สำหรับย้ายบ้าน ย้ายคอนโด
            และย้ายหอพัก พร้อมทีมยกของและแพ็คกันกระแทก ราคาเริ่มต้น 1,000 บาท
            ประเมินจากระยะทางจริงและปริมาณสัมภาระ โดยแจ้งราคาสุทธิชัดเจนก่อนเริ่มงาน
            จองคิวได้ตลอด 24 ชั่วโมงที่ 095-801-0958 หรือ LINE @952yyanc
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              aria-label={`โทรจองรถ N&M18 TRANSPORT ${SITE.phoneDisplay}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-7 py-3.5 text-sm font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <FaPhoneVolume aria-hidden="true" />
              <span>โทร {SITE.phoneDisplay}</span>
            </a>
            <a
              href={SITE.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`แชท LINE ${SITE.lineId} ประเมินราคาฟรี`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line-green/40 bg-line-green/15 px-7 py-3.5 text-sm font-bold text-line-green transition-colors hover:bg-line-green hover:text-white sm:w-auto"
            >
              <FaLine aria-hidden="true" className="text-lg" />
              <span>แชท LINE {SITE.lineId}</span>
            </a>
          </div>
        </Container>
      </section>

      {/* 3. Value Props / Feature Highlights Grid */}
      <section className="relative z-10 pb-12 pt-10 sm:pt-12 w-full overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            <div className="glass-card glass-card-hover p-6 rounded-2xl flex items-start gap-4">
              <div className="w-14 h-14 bg-orange-lava/10 rounded-2xl flex items-center justify-center text-2xl text-orange-lava border border-orange-lava/30 shrink-0">
                <FaMoneyBillWave aria-hidden="true" focusable="false" className="shrink-0" />
              </div>
              <div>
                <h2 className="text-white text-lg font-bold mb-1.5">ราคาจริงใจ ไม่มีบวกเพิ่ม</h2>
                <p className="text-text-gray text-sm leading-relaxed">ตกลงราคาก่อนเริ่มงาน จบที่เท่าไหร่จ่ายเท่านั้น ไม่มีการเรียกเก็บค่าใช้จ่ายแฝงหน้างาน สบายใจ 100%</p>
              </div>
            </div>
            
            <div className="glass-card glass-card-hover p-6 rounded-2xl flex items-start gap-4">
              <div className="w-14 h-14 bg-orange-lava/10 rounded-2xl flex items-center justify-center text-2xl text-orange-lava border border-orange-lava/30 shrink-0">
                <FaMapLocationDot aria-hidden="true" focusable="false" className="shrink-0" />
              </div>
              <div>
                <h2 className="text-white text-lg font-bold mb-1.5">ติดตามสถานะได้ตลอด</h2>
                <p className="text-text-gray text-sm leading-relaxed">รู้ความเคลื่อนไหวตลอดเส้นทาง แจ้งพิกัดชัดเจน สินค้าถึงมือผู้รับตรงเวลา ปลอดภัย ไร้กังวล</p>
              </div>
            </div>
            
            <div className="glass-card glass-card-hover p-6 rounded-2xl flex items-start gap-4">
              <div className="w-14 h-14 bg-orange-lava/10 rounded-2xl flex items-center justify-center text-2xl text-orange-lava border border-orange-lava/30 shrink-0">
                <FaUserShield aria-hidden="true" focusable="false" className="shrink-0" />
              </div>
              <div>
                <h2 className="text-white text-lg font-bold mb-1.5">ทีมงานมืออาชีพ</h2>
                <p className="text-text-gray text-sm leading-relaxed">พนักงานสุภาพ ผ่านการฝึกอบรมการแพ็คและยกของ ดูแลสินค้าของคุณอย่างทะนุถนอมเหมือนของตัวเอง</p>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 2.5 Service Highlight Banner */}
      <ServiceHighlightBanner />

      {/* 3. Core Services Section */}
      <section className="relative py-24 bg-[#050A14] overflow-hidden w-full" id="services">
        {/* Ambient Color Lighting (Depth & Brand Glow) */}
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[800px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none z-0" 
          aria-hidden="true" 
        />
        <div 
          className="absolute bottom-10 right-0 w-[85vw] max-w-[600px] h-[300px] bg-[#FF4500]/10 rounded-full blur-[130px] pointer-events-none z-0" 
          aria-hidden="true" 
        />

        {/* Background Decorative Graphic */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <div className="relative w-full max-w-[1400px] h-full min-h-[550px] opacity-25 lg:opacity-30">
            <Image
              src="/nm18backg.webp"
              alt="แผนที่เส้นทางโลจิสติกส์ N&M18 TRANSPORT ขนส่งทั่วไทย"
              fill
              loading="lazy"
              sizes="(max-width: 1280px) 100vw, 1400px"
              className="object-contain object-center scale-100 lg:scale-105"
            />
          </div>
        </div>

        <Container className="relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
              บริการรถกระบะรับจ้าง <span className="bg-gradient-to-r from-orange-lava via-orange-glow to-amber-400 bg-clip-text text-transparent">ยอดนิยม</span>
            </h2>
            <p className="text-text-gray max-w-2xl mx-auto text-base md:text-lg">
              ตอบโจทย์ทุกการขนย้าย ด้วยรถกระบะตู้ทึบมาตรฐานสูง กันน้ำ 100% พร้อมบริการทั่วไทย
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            <ServiceCard
              title="ขนย้ายบ้าน / ย้ายหอพัก"
              description="ขนย้ายเฟอร์นิเจอร์ ตู้เย็น เครื่องซักผ้า รถตู้ทึบกันฝน 100% มีทีมงานช่วยยกของ จัดเรียงเข้าที่เรียบร้อย"
              icon={FaBoxOpen}
              href="/service/moving"
              imageSrc="/NM18-house-condo-moving-service.webp"
              imageAlt="บริการย้ายบ้าน ย้ายหอ และย้ายคอนโดด้วยรถกระบะตู้ทึบ N&M18 TRANSPORT"
              priceBadge="เริ่มต้น 1,000.-"
            />

            <ServiceCard
              title="รับส่งมอเตอร์ไซค์ / บิ๊กไบค์"
              description="มีทางลาดขึ้น-ลง อุปกรณ์ล็อคล้อ Wheel Chock สายรัด Soft Strap มัดแน่นหนา ไม่ล้ม ไม่เป็นรอย ส่งถึงหน้าบ้าน"
              icon={FaMotorcycle}
              href="/service/moto"
              imageSrc="/NM18-motorcycle-bigbike-transport.webp"
              imageAlt="บริการรับส่งมอเตอร์ไซค์และบิ๊กไบค์ด้วยรถกระบะตู้ทึบ N&M18 TRANSPORT"
              priceBadge="ดูแลพิเศษ 100%"
            />

            <ServiceCard
              title="รับส่งสัตว์เลี้ยง Pet Transport"
              description="เดินทางปลอดภัยด้วยรถกระบะตู้ทึบดูแลอุณหภูมิ ถ่ายรูปและคลิปวิดีโออัปเดตตลอดทาง ดูแลอย่างทะนุถนอม"
              icon={FaPaw}
              href="/service/pets"
              imageSrc="/images/services/nm18-pet-taxi-service.webp"
              imageAlt="บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถกระบะตู้ทึบควบคุมอุณหภูมิ N&M18 TRANSPORT"
              priceBadge="VIP Service"
            />

          </div>
        </Container>
      </section>

      {/* 4. Portfolio Works Showcase */}
      <section className="py-20 bg-[#0f1c38]/30 border-y border-white/5 w-full overflow-hidden" id="gallery">
        <Container>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              ภาพผลงาน <span className="text-orange-lava underline decoration-orange-lava/40 decoration-4 underline-offset-8">การขนส่งจริง</span>
            </h2>
            <p className="text-text-gray max-w-xl mx-auto">ตัวอย่างงานจริงกว่า 1,500+ เที่ยว มั่นใจได้ทุกการขนส่ง</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
            
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-slate-900 group hover:border-orange-lava hover:shadow-[0_0_20px_rgba(255,69,0,0.3)] transition-all duration-300">
              <Image src="/images/portfolio/nm18-team-trolley-house-moving-loading.webp" alt="ทีมงาน N&M18 TRANSPORT ใช้รถเข็นลำเลียงเครื่องใช้ไฟฟ้าและกล่องขึ้นรถกระบะตู้ทึบ" fill loading="lazy" sizes="(max-width: 768px) 50vw, 33vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-slate-900 group hover:border-orange-lava hover:shadow-[0_0_20px_rgba(255,69,0,0.3)] transition-all duration-300">
              <Image src="/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp" alt="รถกระบะตู้ทึบเข้าซอยแคบหน้าบ้านลูกค้า รับส่งมอเตอร์ไซค์ถึงหน้าประตู" fill loading="lazy" sizes="(max-width: 768px) 50vw, 33vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-slate-900 group hover:border-orange-lava hover:shadow-[0_0_20px_rgba(255,69,0,0.3)] transition-all duration-300">
              <Image src="/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp" alt="ขบวนรถกระบะตู้ทึบ 2 คันพร้อมสายรัดแน่นหนา สำหรับงานเหมาขนส่งโรงงานและย้ายบ้านใหญ่" fill loading="lazy" sizes="(max-width: 768px) 50vw, 33vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-slate-900 group hover:border-orange-lava hover:shadow-[0_0_20px_rgba(255,69,0,0.3)] transition-all duration-300">
              <Image src="/images/portfolio/nm18-multi-truck-wrapped-scooter-fleet.webp" alt="ห่อฟิล์มกันรอยรอบคัน เตรียมขนส่งรถมอเตอร์ไซค์หลายคันพร้อมกันแบบเหมาเที่ยว" fill loading="lazy" sizes="(max-width: 768px) 50vw, 33vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-slate-900 group hover:border-orange-lava hover:shadow-[0_0_20px_rgba(255,69,0,0.3)] transition-all duration-300">
              <Image src="/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp" alt="บริการขนส่งรถมอเตอร์ไซค์พ่วงข้างและซาเล้งถึงหน้าบ้านทั่วไทย" fill loading="lazy" sizes="(max-width: 768px) 50vw, 33vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-slate-900 group hover:border-orange-lava hover:shadow-[0_0_20px_rgba(255,69,0,0.3)] transition-all duration-300">
              <Image src="/images/portfolio/nm18-night-service-24h-moving-truck.webp" alt="ทีมงาน N&M18 ให้บริการขนย้ายด่วนช่วงกลางคืนตลอด 24 ชั่วโมง" fill loading="lazy" sizes="(max-width: 768px) 50vw, 33vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

          </div>
            
          <div className="text-center mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link 
              href="/works" 
              aria-label="ดูผลงานทั้งหมดของ N&M18 TRANSPORT" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full font-bold text-sm sm:text-base border-2 border-orange-lava bg-orange-lava text-white shadow-neon-orange transition-all duration-300 hover:bg-orange-glow hover:shadow-[0_0_30px_rgba(255,69,0,0.9)] hover:-translate-y-0.5"
            >
              <FaImages className="shrink-0" />
              <span>ดูผลงานทั้งหมด</span>
            </Link>
            <a 
              href={SITE.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="ดูรีวิวเพิ่มเติมของ N&M18 TRANSPORT บน Facebook" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full font-bold text-sm sm:text-base border-2 border-[#1877F2] bg-[#1877F2] text-white shadow-[0_0_15px_rgba(24,119,242,0.6)] transition-all duration-300 hover:bg-[#1464c4] hover:shadow-[0_0_25px_rgba(24,119,242,0.8)] hover:-translate-y-0.5"
            >
              <FaFacebookF className="shrink-0" />
              <span>ดูรีวิวบน Facebook</span>
            </a>
          </div>
        </Container>
      </section>

      {/* 4.5 Fleet & Authority Section */}
      <FleetAuthoritySection />

      {/* 5. Feature Comparison Table */}
      <section className="relative py-24 bg-[#050A14] overflow-hidden w-full">
        {/* Ambient Color Lighting (Depth & Glow) */}
        <div 
          className="absolute top-1/6 left-10 w-[85vw] max-w-[450px] h-[350px] bg-[#FF4500]/10 rounded-full blur-[140px] pointer-events-none z-0" 
          aria-hidden="true" 
        />
        <div 
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[85vw] max-w-[650px] h-[400px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none z-0" 
          aria-hidden="true" 
        />

        {/* Background Decorative Graphic */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <div className="relative w-full max-w-[1400px] h-full min-h-[600px] opacity-25 lg:opacity-30">
            <Image
              src="/nm18backg1.webp"
              alt="จุดเด่นและข้อได้เปรียบของบริการขนส่ง N&M18 TRANSPORT"
              fill
              loading="lazy"
              sizes="(max-width: 1280px) 100vw, 1400px"
              className="object-contain object-center scale-100 lg:scale-110"
            />
          </div>
        </div>

        <Container className="relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              ทำไมต้องเลือก <span className="text-orange-lava drop-shadow-[0_0_12px_rgba(255,69,0,0.4)]">N&M18 TRANSPORT?</span>
            </h2>
            <p className="text-text-gray max-w-xl mx-auto">เปรียบเทียบความแตกต่างเพื่อความคุ้มค่าและปลอดภัยสูงสุดของคุณ</p>
          </div>
          
          <div className="bg-navy-primary rounded-3xl border border-white/10 overflow-hidden shadow-2xl max-w-4xl mx-auto w-full">
            
            <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1.2fr_1fr] p-3.5 sm:p-5 md:p-6 bg-black/40 border-b border-white/10 text-center font-bold text-white text-xs sm:text-sm md:text-base">
              <div className="text-left">หัวข้อบริการ</div>
              <div className="text-orange-lava drop-shadow-[0_0_8px_rgba(255,69,0,0.4)]">N&M18 TRANSPORT</div>
              <div className="hidden md:block text-slate-400">รถรับจ้างทั่วไป</div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1.2fr_1fr] p-3.5 sm:p-5 md:p-6 border-b border-white/5 items-center transition-colors hover:bg-white/5 text-xs sm:text-sm md:text-base">
              <div className="text-text-gray font-medium flex items-center gap-2 sm:gap-2.5">
                <FaTag className="text-orange-lava shrink-0 text-sm sm:text-base" />
                <span>ราคาค่าบริการ</span>
              </div>
              <div className="text-orange-lava font-bold text-center flex items-center justify-center gap-1.5 sm:gap-2">
                <FaCheck className="text-line-green shrink-0 text-base sm:text-lg" />
                <span>ราคาชัดเจน จบที่ตกลง</span>
              </div>
              <div className="hidden md:flex items-center justify-center gap-2 text-slate-500 line-through opacity-70">
                <FaXmark className="text-red-500 shrink-0 text-lg" />
                <span>มักมีบวกเพิ่มหน้างาน</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1.2fr_1fr] p-3.5 sm:p-5 md:p-6 border-b border-white/5 items-center transition-colors hover:bg-white/5 text-xs sm:text-sm md:text-base">
              <div className="text-text-gray font-medium flex items-center gap-2 sm:gap-2.5">
                <FaShieldCat className="text-orange-lava shrink-0 text-sm sm:text-base" />
                <span>การรับประกันสินค้า</span>
              </div>
              <div className="text-orange-lava font-bold text-center flex items-center justify-center gap-1.5 sm:gap-2">
                <FaCheck className="text-line-green shrink-0 text-base sm:text-lg" />
                <span>รับผิดชอบ 100% ตามจริง</span>
              </div>
              <div className="hidden md:flex items-center justify-center gap-2 text-slate-500 line-through opacity-70">
                <FaQuestion className="text-amber-500 shrink-0 text-lg" />
                <span>ไม่มีรับประกัน</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1.2fr_1fr] p-3.5 sm:p-5 md:p-6 border-b border-white/5 items-center transition-colors hover:bg-white/5 text-xs sm:text-sm md:text-base">
              <div className="text-text-gray font-medium flex items-center gap-2 sm:gap-2.5">
                <FaTruckRampBox className="text-orange-lava shrink-0 text-sm sm:text-base" />
                <span>บริการช่วยยกของ</span>
              </div>
              <div className="text-orange-lava font-bold text-center flex items-center justify-center gap-1.5 sm:gap-2">
                <FaCheck className="text-line-green shrink-0 text-base sm:text-lg" />
                <span>ทีมงานมืออาชีพช่วยยก</span>
              </div>
              <div className="hidden md:flex items-center justify-center gap-2 text-slate-500 line-through opacity-70">
                <FaXmark className="text-red-500 shrink-0 text-lg" />
                <span>คนขับไม่ช่วย / ทำเอง</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1.2fr_1fr] p-3.5 sm:p-5 md:p-6 border-b border-white/5 items-center transition-colors hover:bg-white/5 text-xs sm:text-sm md:text-base">
              <div className="text-text-gray font-medium flex items-center gap-2 sm:gap-2.5">
                <FaUmbrella className="text-orange-lava shrink-0 text-sm sm:text-base" />
                <span>สภาพตู้และตัวรถ</span>
              </div>
              <div className="text-orange-lava font-bold text-center flex items-center justify-center gap-1.5 sm:gap-2">
                <FaCheck className="text-line-green shrink-0 text-base sm:text-lg" />
                <span>ตู้ทึบกันฝน 100% สะอาด</span>
              </div>
              <div className="hidden md:flex items-center justify-center gap-2 text-slate-500 line-through opacity-70">
                <FaXmark className="text-red-500 shrink-0 text-lg" />
                <span>ผ้าใบคลุมเสี่ยงรั่วซึม</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1.2fr_1fr] p-3.5 sm:p-5 md:p-6 items-center transition-colors hover:bg-white/5 text-xs sm:text-sm md:text-base">
              <div className="text-text-gray font-medium flex items-center gap-2 sm:gap-2.5">
                <FaHeadset className="text-orange-lava shrink-0 text-sm sm:text-base" />
                <span>การประสานงาน</span>
              </div>
              <div className="text-orange-lava font-bold text-center flex items-center justify-center gap-1.5 sm:gap-2">
                <FaCheck className="text-line-green shrink-0 text-base sm:text-lg" />
                <span>แอดมินดูแล 24 ชั่วโมง</span>
              </div>
              <div className="hidden md:flex items-center justify-center gap-2 text-slate-500 line-through opacity-70">
                <FaXmark className="text-red-500 shrink-0 text-lg" />
                <span>ติดต่อยาก เสี่ยงทิ้งงาน</span>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 6. Legal Registration & Trust Badge */}
      <section className="py-12 w-full overflow-hidden">
        <Container>
          <div className="glass-card p-5 sm:p-8 md:p-12 rounded-3xl border-2 border-orange-lava/30 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl w-full">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-gold bg-gold/10 border border-gold/30 mb-4">
              <FaCertificate className="text-gold text-sm shrink-0" />
              <span>จดทะเบียนถูกต้องตามกฎหมาย</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
              บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด
            </h2>
            <p className="text-slate-300 text-sm md:text-base mb-6 max-w-xl mx-auto">
              มั่นใจได้ในความปลอดภัยและการบริการที่ได้มาตรฐาน มีตัวตนชัดเจน ตรวจสอบได้
            </p>
            
            <div className="max-w-md w-full mx-auto rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl relative aspect-[1.4/1] bg-slate-900">
              <Image 
                src="/images/portfolio/S__17556166.webp" 
                alt="ใบอนุญาตประกอบการขนส่ง N&M 18 TRANSPORT" 
                fill 
                loading="lazy" 
                sizes="(max-width: 768px) 100vw, 450px" 
                className="object-contain bg-navy-dark" 
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Real Customer Reviews */}
      <section className="py-20 bg-gradient-to-b from-[#050a14] via-[#0f1c38]/40 to-[#050a14] w-full overflow-hidden">
        <Container>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              รีวิวจากลูกค้าที่ไว้วางใจ
            </h2>
            <p className="text-text-gray max-w-xl mx-auto">ความประทับใจจากการบริการขนย้ายของ N&M18 TRANSPORT</p>
          </div>
          
          <ReviewsSection />
        </Container>
      </section>

      {/* 9. Special Pricing Promotion Banner */}
      <section className="py-16 w-full overflow-hidden">
        <Container>
          <div className="glass-card text-center py-10 md:py-16 px-4 sm:px-6 md:px-12 rounded-3xl max-w-4xl mx-auto border-2 border-orange-lava/40 shadow-2xl relative overflow-hidden w-full">
            <div className="absolute top-4 -right-10 bg-orange-lava text-white text-xs font-black py-1.5 px-12 rotate-45 shadow-lg">
              PROMOTION
            </div>
            
            <p className="text-orange-200 text-sm md:text-base font-semibold mb-2">โปรโมชั่นพิเศษ จองคิวล่วงหน้าราคาพิเศษสุดคุ้ม</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">ค่าบริการรถกระบะรับจ้างเริ่มต้นเพียง</h2>
            
            <div className="text-5xl md:text-7xl font-black text-orange-lava my-4 animate-[neonPulse_3s_infinite_alternate]">
              1,000.-
            </div>
            
            <p className="text-slate-300 text-sm md:text-base mb-8">ราคาประเมินตามระยะทางจริงและประเภทของ ปรึกษาและเช็คราคาฟรี</p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <a 
                href={SITE.phoneHref} 
                aria-label={`โทรเช็คราคากับเจ้าหน้าที่ ${SITE.phoneDisplay}`} 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-orange-lava to-orange-glow shadow-neon-orange transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,69,0,0.9)]"
              >
                <FaCalculator className="shrink-0" />
                <span>โทรเช็คราคาด่วน</span>
              </a>

              <a 
                href={SITE.lineUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="เช็คราคาผ่าน LINE ตลอด 24 ชม." 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-line-green shadow-neon-green transition-all duration-300 hover:scale-105 hover:bg-[#05b84e]"
              >
                <FaLine className="text-xl shrink-0" />
                <span>เช็คราคาผ่าน LINE (24 ชม.)</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. 4-Step Easy Booking Workflow */}
      <section className="py-20 bg-[#0f1c38]/40 border-t border-white/5 w-full overflow-hidden" id="how-it-works">
        <Container>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              4 ขั้นตอนง่ายๆ <span className="text-orange-glow">ในการใช้บริการ</span>
            </h2>
            <p className="text-text-gray max-w-xl mx-auto">สะดวก รวดเร็ว พร้อมให้บริการตลอด 24 ชั่วโมง</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="glass-card p-6 rounded-2xl text-center relative group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow text-white font-extrabold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 shadow-neon-orange">
                1
              </div>
              <div className="w-16 h-16 rounded-2xl bg-orange-lava/10 border border-orange-lava/30 text-orange-lava text-2xl flex items-center justify-center mx-auto my-4 transition-transform group-hover:scale-110">
                <FaPhoneVolume />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">โทร / ไลน์จองคิว</h3>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed">แจ้งต้นทาง-ปลายทาง และรายการของเพื่อประเมินราคาฟรี</p>
            </div>

            <div className="glass-card p-6 rounded-2xl text-center relative group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow text-white font-extrabold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 shadow-neon-orange">
                2
              </div>
              <div className="w-16 h-16 rounded-2xl bg-orange-lava/10 border border-orange-lava/30 text-orange-lava text-2xl flex items-center justify-center mx-auto my-4 transition-transform group-hover:scale-110">
                <FaTruckRampBox />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">รถเข้ารับของตรงเวลา</h3>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed">ทีมงานเข้าช่วยยกของ และแพ็คกันกระแทกอย่างดีตามนัดหมาย</p>
            </div>

            <div className="glass-card p-6 rounded-2xl text-center relative group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow text-white font-extrabold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 shadow-neon-orange">
                3
              </div>
              <div className="w-16 h-16 rounded-2xl bg-orange-lava/10 border border-orange-lava/30 text-orange-lava text-2xl flex items-center justify-center mx-auto my-4 transition-transform group-hover:scale-110">
                <FaRoute />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">ขนส่งปลอดภัย</h3>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed">ตู้ทึบกันฝน 100% ล็อคแน่นหนา ขับขี่ระมัดระวัง เช็คสถานะได้</p>
            </div>

            <div className="glass-card p-6 rounded-2xl text-center relative group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow text-white font-extrabold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 shadow-neon-orange">
                4
              </div>
              <div className="w-16 h-16 rounded-2xl bg-orange-lava/10 border border-orange-lava/30 text-orange-lava text-2xl flex items-center justify-center mx-auto my-4 transition-transform group-hover:scale-110">
                <FaHouseCircleCheck />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">ส่งมอบถึงที่หมาย</h3>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed">ส่งมอบและยกของจัดวางเข้าที่เรียบร้อย ปลอดภัย 100%</p>
            </div>

          </div>
        </Container>
      </section>

      {/* 10.5 AEO / GEO Direct-Answer Summary */}
      <section className="py-12 w-full">
        <Container>
          <DirectAnswerBox
            headingId="home-direct-answer"
            question="รถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ที่ไหนดี ราคาเท่าไหร่ และให้บริการพื้นที่ไหนบ้าง?"
            answer={`N&M18 TRANSPORT คือบริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก และรับส่งสัตว์เลี้ยง พร้อมทีมยกของมืออาชีพ ให้บริการ 29 เขต/อำเภอ ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และขนย้ายต่างจังหวัด ราคาเริ่มต้น 1,000 บาท ประเมินตามระยะทางจริงและปริมาณสัมภาระ จองคิว 24 ชั่วโมงที่ ${SITE.phoneDisplay} หรือ LINE ${SITE.lineId}`}
            facts={[
              {
                label: 'พื้นที่ให้บริการหลัก',
                value: 'ฝั่งธนบุรี 15 เขต · กรุงเทพฯ เหนือ 4 เขต · ปทุมธานี · นนทบุรี · ชลบุรี · ระยอง',
              },
              {
                label: 'ประเภทรถ',
                value: 'รถกระบะตู้ทึบ (สูง ~2.10 ม.) และรถ 4 ล้อใหญ่ตู้ทึบ',
              },
              {
                label: 'บริการเสริม',
                value: 'ทีมยกของ · แพ็คกันกระแทก · ขนส่งมอเตอร์ไซค์/บิ๊กไบค์ · Pet Taxi',
              },
              {
                label: 'เวลาให้บริการและเงื่อนไขราคา',
                value: '24 ชั่วโมงทุกวัน · แจ้งราคาสุทธิชัดเจนก่อนเริ่มงาน',
              },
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
                note: 'เพิ่มทีมยกตามจำนวนชั้นและปริมาณของ',
              },
              {
                service: 'ย้ายบ้าน / ทาวน์โฮม (4 ล้อใหญ่)',
                startingPrice: 'เริ่ม 2,500.-',
                note: 'เหมาะกับเฟอร์นิเจอร์ครบชุด',
              },
              {
                service: 'รับส่งสัตว์เลี้ยง / ขนส่งมอเตอร์ไซค์',
                startingPrice: 'เริ่ม 1,000.-',
                note: 'แจ้งชนิดสัตว์เลี้ยงหรือรุ่นรถเพื่อประเมิน',
              },
            ]}
          />
        </Container>
      </section>

      {/* 11. FAQ Section */}
      <section className="py-20 w-full overflow-hidden" id="faq">
        <Container>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              คำถามที่พบบ่อย <span className="text-orange-lava">(FAQ)</span>
            </h2>
            <p className="text-text-gray max-w-xl mx-auto">ข้อสงสัยยอดนิยมเกี่ยวกับการใช้บริการรถกระบะรับจ้าง</p>
          </div>
          
          <IndexFAQ />
        </Container>
      </section>

      {/* 11.5 Quick Quote Builder (SXO: 3-tap quote request) */}
      <section className="w-full py-14 sm:py-16" id="quick-quote">
        <Container>
          <QuickQuoteBuilder
            defaultService="ย้ายคอนโด"
            title="เช็คราคาค่าขนย้าย ไวใน 3 ขั้นตอน"
            intro="เลือกประเภทบริการ ต้นทาง และปลายทาง ระบบจะสร้างข้อความสรุปให้คัดลอกส่งให้ทีมงานประเมินราคาผ่าน LINE ได้ทันที — ไม่ต้องกรอกฟอร์มยาว"
          />
        </Container>
      </section>

      {/* 11.8 Editorial Guides Showcase (Internal Link Equity → Pillar Articles) */}
      <section className="py-14 border-t border-white/5 w-full" id="guides">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                บทความและคู่มือ <span className="text-orange-lava">เตรียมตัวก่อนย้าย</span>
              </h2>
              <p className="text-text-gray text-sm sm:text-base">
                เช็กลิสต์การย้ายบ้าน ย้ายคอนโด วิธีแพ็คของแตกง่าย และคู่มือ Pet Taxi ต่างจังหวัด
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-lava hover:text-orange-glow transition-colors shrink-0"
            >
              <span>ดูบทความทั้งหมด</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                href: '/blog/condo-moving-thonburi-bangkok',
                badge: 'คู่มือย้ายคอนโด',
                title: 'ย้ายคอนโดฝั่งธนบุรี-กรุงเทพฯ พร้อมคนยกของ',
                desc: 'เช็กลิสต์จองลิฟต์ ความสูงลานจอด 2.10 ม. และวิธีเตรียมตัวก่อนย้าย',
              },
              {
                href: '/blog/pet-transport-bangkok-chonburi-rayong',
                badge: 'Pet Taxi ต่างจังหวัด',
                title: 'รับส่งสัตว์เลี้ยง กรุงเทพฯ–ชลบุรี–ระยอง',
                desc: 'มาตรฐานตู้ทึบจัดการอุณหภูมิ การเตรียมกรง และจุดแวะพักให้น้ำ',
              },
              {
                href: '/blog/ultimate-moving-guide',
                badge: 'คู่มือย้ายบ้าน',
                title: 'วางแผนย้ายบ้าน-หอพัก เลือกขนาดรถไม่พลาด',
                desc: 'เปรียบเทียบกระบะตู้ทึบ 4 ล้อใหญ่ 6 ล้อ และ Moving Checklist ฉบับเต็ม',
              },
              {
                href: '/blog/packing-fragile-items',
                badge: 'เทคนิคแพ็คของ',
                title: 'วิธีแพ็คของแตกง่าย ทีวี ตู้เย็น กระจก',
                desc: 'ขั้นตอนห่อบับเบิ้ล ซีลฟิล์มยืด และจัดเรียงบนรถไม่ให้ล้มกระแทก',
              },
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group rounded-2xl border border-white/10 bg-[#0b1528]/80 p-5 flex flex-col justify-between hover:border-orange-lava/50 transition-all duration-300"
              >
                <div>
                  <span className="inline-block rounded-full bg-orange-lava/10 border border-orange-lava/25 px-2.5 py-0.5 text-[11px] font-semibold text-orange-lava mb-3">
                    {guide.badge}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-lava transition-colors mb-2 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {guide.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 group-hover:text-orange-lava">
                  <span>อ่านคู่มือ</span>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 12. Programmatic Hub */}
      <ProgrammaticHub />

      {/* 13. High-Conversion Bottom CTA Section */}
      <CTASection />

    </main>
  );
}
