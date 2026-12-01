import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaPhoneVolume,
  FaLine,
  FaIndustry,
  FaBoxesStacked,
  FaShieldHalved,
  FaTruckFast,
  FaCircleCheck,
  FaMapLocationDot,
} from 'react-icons/fa6';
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
import ServiceFAQ from '../../../components/sections/ServiceFAQ';
import ServiceLocalSEO from '../../../components/sections/ServiceLocalSEO';

const PAGE_PATH = '/service/cargo';
const HERO_IMAGE = '/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp';
const OG_IMAGE = '/images/og/nm18-cargo-og-1200x630.jpg';
const PAGE_TITLE = 'รถกระบะตู้ทึบรับส่งสินค้าโรงงาน พาเลท เครื่องจักร';
const PAGE_DESCRIPTION =
  'บริการรถกระบะตู้ทึบรับจ้างและรถ 4 ล้อใหญ่ รับส่งสินค้าโรงงาน พาเลท เครื่องจักร อะไหล่อุตสาหกรรม เหมารถวิ่งตรงเข้านิคมอุตสาหกรรม อมตะซิตี้ บ่อวิน ปลวกแดง มาบตาพุด นวนคร 24 ชม. โทร 095-801-0958';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'รถกระบะตู้ทึบรับส่งสินค้าโรงงาน',
    'ขนส่งสินค้าพาเลท',
    'ขนส่งเครื่องจักร',
    'เหมารถส่งนิคมอุตสาหกรรม',
    'รถรับจ้างนิคมอมตะซิตี้ บ่อวิน',
    'รถรับจ้างปลวกแดง มาบตาพุด',
    'ขนส่งสินค้าโรงงานและนิคมอุตสาหกรรม',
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
        alt: 'บริการรถกระบะตู้ทึบรับส่งสินค้าโรงงาน พาเลท และเครื่องจักร N&M18 TRANSPORT',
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

const INDUSTRIAL_GALLERY = [
  {
    src: '/images/portfolio/nm18-forklift-drum-loading-enclosed-pickup.webp',
    alt: 'โฟล์คลิฟท์ยกถังบรรจุภัณฑ์อุตสาหกรรมขึ้นรถกระบะตู้ทึบ N&M18 TRANSPORT',
    caption: 'รองรับการขึ้น-ลงสินค้าด้วยโฟล์คลิฟท์และแฮนด์ลิฟท์หน้าคลังโรงงาน',
    tag: 'งานโฟล์คลิฟท์/ถังเคมี',
  },
  {
    src: '/images/portfolio/nm18-forklift-cable-reel-factory-cargo.webp',
    alt: 'ขนส่งม้วนสายไฟและอุปกรณ์โรงงานขนาดใหญ่ด้วยรถกระบะตู้ทึบ',
    caption: 'ขนย้ายม้วนสายไฟ อุปกรณ์ก่อสร้าง และอะไหล่เครื่องจักรแบบปิดมิดชิด',
    tag: 'ม้วนสายไฟ/อุปกรณ์หนัก',
  },
  {
    src: '/images/portfolio/nm18-pallet-industrial-cargo-enclosed-pickup.webp',
    alt: 'ขนส่งสินค้าพาเลทและกล่องล็อตใหญ่ในตู้ทึบกันน้ำ 100%',
    caption: 'จัดเรียงสินค้าบนพาเลทอย่างเป็นระเบียบ รัดสายตรึงแน่นไม่ล้มเอียง',
    tag: 'ขนส่งสินค้าพาเลท',
  },
  {
    src: '/images/portfolio/nm18-wooden-crate-machinery-enclosed-pickup.webp',
    alt: 'ขนส่งเครื่องจักรตีลังไม้ด้วยรถกระบะตู้ทึบเข้านิคมอุตสาหกรรม',
    caption: 'รับส่งเครื่องจักรตีลังไม้ (Wooden Crate) ส่งตรงถึงไลน์ผลิตอย่างปลอดภัย',
    tag: 'เครื่องจักรตีลังไม้',
  },
  {
    src: '/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp',
    alt: 'ขบวนรถกระบะตู้ทึบ 2 คันพร้อมสายรัดแน่นหนา สำหรับงานเหมาส่งโรงงาน',
    caption: 'จัดขบวนรถหลายคันพร้อมกันสำหรับงานเหมาล็อตใหญ่และส่งด่วนข้ามจังหวัด',
    tag: 'ขบวนรถเหมาส่งโรงงาน',
  },
  {
    src: '/images/portfolio/nm18-night-service-24h-moving-truck.webp',
    alt: 'รถกระบะตู้ทึบ N&M18 ออกงานขนส่งสินค้าโรงงานด่วนช่วงกลางคืนตลอด 24 ชั่วโมง',
    caption: 'รองรับปล่อยรถวิ่งด่วนกะกลางคืนและนอกเวลาทำการตลอด 24 ชั่วโมงถึงหน้าคลัง',
    tag: 'ปล่อยรถด่วน 24 ชม.',
  },
];

const INDUSTRIAL_HUBS = [
  { name: 'นิคมฯ อมตะซิตี้ บ่อวิน / ศรีราชา (ชลบุรี)', href: '/location/bowin-sriracha' },
  { name: 'นิคมฯ อมตะซิตี้ ชลบุรี / พานทอง', href: '/location/mueang-chonburi' },
  { name: 'นิคมฯ อีสเทิร์นซีบอร์ด / ปลวกแดง (ระยอง)', href: '/location/pluak-daeng' },
  { name: 'นิคมฯ มาบตาพุด / บ้านค่าย (ระยอง)', href: '/location/mueang-rayong' },
  { name: 'นิคมฯ นวนคร / บางกะดี (ปทุมธานี)', href: '/location/khlong-luang' },
  { name: 'เส้นทางเหมา กรุงเทพฯ → บ่อวิน/ศรีราชา', href: '/route/bangkok/bowin-sriracha' },
  { name: 'เส้นทางเหมา กรุงเทพฯ → ปลวกแดง/อีสเทิร์นซีบอร์ด', href: '/route/bangkok/pluak-daeng' },
];

export default function ServiceCargoPage() {
  const cargoFaqs = [
    {
      question: 'รถกระบะตู้ทึบรับน้ำหนักสินค้าโรงงานหรือพาเลทได้ประมาณเท่าไหร่?',
      answer:
        'รถกระบะตู้ทึบเสริมแหนบมาตรฐานรองรับน้ำหนักบรรทุกประมาณ 1–1.5 ตัน เหมาะกับสินค้าพาเลทขนาดมาตรฐาน 1–2 พาเลท กล่องสินค้าโรงงาน และอะไหล่เครื่องจักร หากเป็นสินค้าปริมาณมากสามารถจัดรถ 4 ล้อใหญ่ตู้ทึบหรือขบวนรถ 2 คันพร้อมกันได้ครับ',
    },
    {
      question: 'สามารถนำรถโฟล์คลิฟท์เข้ามาตักพาเลทหรือถังขึ้นรถได้เลยไหม?',
      answer:
        'ได้ครับ ประตูท้ายและหลังคาตู้ทึบเปิดรับการตักพาเลทหรือถังบรรจุภัณฑ์ด้วยโฟล์คลิฟท์จากลานโหลดหน้าโรงงานได้สะดวก พร้อมมีสายรัด Cargo Strap ยึดตรึงป้องกันการเลื่อนไถลตลอดเส้นทาง',
    },
    {
      question: 'มีบริการวิ่งด่วนเข้าเขตนิคมอุตสาหกรรมชลบุรี ระยอง และปทุมธานี 24 ชม. หรือไม่?',
      answer:
        'มีครับ ทีมงานพร้อมปล่อยรถเหมาคันวิ่งตรง (Direct Trip) ไม่แวะถ่ายของ ตลอด 24 ชั่วโมง เข้าสู่นิคมฯ อมตะซิตี้ บ่อวิน ปลวกแดง มาบตาพุด นวนคร และพื้นที่กรุงเทพฯ–ปริมณฑล',
    },
    {
      question: 'บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด ออกใบเสนอราคาหรือหลักฐานรับ-ส่งสินค้าได้ไหม?',
      answer:
        'สามารถจัดเตรียมใบเสนอราคาและเอกสารยืนยันการรับ-ส่งมอบสินค้าพร้อมถ่ายภาพหน้าคลังต้นทาง-ปลายทางให้ฝ่ายจัดซื้อและฝ่ายโลจิสติกส์ตรวจสอบได้ครบถ้วนครับ',
    },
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
      { name: 'ขนส่งสินค้าโรงงาน / พาเลท', item: PAGE_PATH },
    ]),
    buildServiceNode({
      path: PAGE_PATH,
      name: 'บริการรถกระบะตู้ทึบรับส่งสินค้าโรงงาน พาเลท และเครื่องจักร',
      serviceType: 'Industrial Cargo and Freight Transport Service',
      description: PAGE_DESCRIPTION,
      offer: buildPriceOffer({
        path: PAGE_PATH,
        price: 1500,
        name: 'ค่าบริการเริ่มต้นรถกระบะตู้ทึบรับส่งสินค้าโรงงานและพาเลท',
      }),
    }),
    buildFaqPage(cargoFaqs, PAGE_PATH),
  ]);

  return (
    <main className="bg-[#02040a] min-h-screen text-[#e2e8f0] pb-24 md:pb-0">
      <JsonLd id="service-cargo-jsonld" data={graph} />

      {/* HERO SECTION */}
      <section className="relative w-full min-h-[540px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-slate-900">
          <Image
            src={HERO_IMAGE}
            alt="บริการรถกระบะตู้ทึบรับส่งสินค้าโรงงาน พาเลท และเครื่องจักร N&M18 TRANSPORT"
            fill
            priority={true}
            fetchPriority="high"
            quality={78}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#070b14]/88 via-[#070b14]/80 to-[#070b14]/96 backdrop-blur-[1px]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(5,10,20,0.45)_0%,rgba(5,10,20,0.88)_100%)]"
        />

        <div className="relative z-20 container mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-orange-300 bg-orange-500/15 border border-orange-400/35 backdrop-blur-sm mb-6">
            <FaIndustry className="text-xs shrink-0" aria-hidden="true" />
            <span>บริการขนส่งสินค้าโรงงาน &amp; นิคมอุตสาหกรรม 24 ชม.</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-5 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            รถกระบะตู้ทึบรับส่งสินค้าโรงงาน
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-orange-400 to-orange-500">
              ขนส่งพาเลท เครื่องจักร เข้านิคมฯ ทั่วไทย
            </span>
          </h1>

          <p className="text-slate-200 text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            เหมารถตู้ทึบวิ่งตรงส่งสินค้าอุตสาหกรรม อะไหล่ ลังไม้ และพาเลท เข้าพื้นที่นิคมฯ อมตะซิตี้ บ่อวิน
            ปลวกแดง มาบตาพุด นวนคร และคลังสินค้ากรุงเทพฯ–ปริมณฑล กันแดดกันฝน 100%
          </p>

          <div className="hidden md:flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
            <a
              href={SITE.phoneHref}
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-gradient-to-r from-orange-lava to-orange-glow shadow-neon-orange transition-all duration-300 hover:scale-105"
            >
              <FaPhoneVolume className="shrink-0" aria-hidden="true" />
              <span>โทรด่วน {SITE.phoneDisplay}</span>
            </a>

            <a
              href={SITE.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 whitespace-nowrap py-3.5 px-8 rounded-full font-bold text-base text-white bg-[#06C755] shadow-neon-green transition-all duration-300 hover:scale-105 hover:bg-[#05b84e]"
            >
              <FaLine className="text-xl shrink-0" aria-hidden="true" />
              <span>ขอใบเสนอราคาผ่าน LINE</span>
            </a>
          </div>
        </div>
      </section>

      <ServiceTrustBadges />
      <ServiceWorkflow />

      {/* AEO DIRECT ANSWER */}
      <Container className="pt-12 pb-2">
        <DirectAnswerBox
          headingId="cargo-direct-answer"
          question="เหมารถกระบะตู้ทึบรับส่งสินค้าโรงงาน พาเลท และเครื่องจักร มีบริการอะไรบ้าง ราคาเท่าไหร่?"
          answer={`${SITE.legalName} (${SITE.name}) ให้บริการรถกระบะตู้ทึบและรถ 4 ล้อใหญ่สำหรับงานขนส่งสินค้าโรงงานและนิคมอุตสาหกรรม รับส่งสินค้าพาเลท ถังอุตสาหกรรม ม้วนสายไฟ และเครื่องจักรตีลังไม้ วิ่งตรงไม่แวะถ่ายของเข้านิคมอุตสาหกรรมชลบุรี ระยอง ปทุมธานี และกรุงเทพฯ–ปริมณฑล ตลอด 24 ชั่วโมง จองคิวได้ที่ ${SITE.phoneDisplay} (${SITE.contactName}) หรือ LINE ${SITE.lineId}`}
          facts={[
            { label: 'ประเภทสินค้าที่รองรับ', value: 'สินค้าพาเลท · ถัง/เคมีภัณฑ์ปิดฝา · ลังไม้เครื่องจักร · อะไหล่' },
            { label: 'การขึ้น-ลงสินค้า', value: 'รองรับโฟล์คลิฟท์/แฮนด์ลิฟท์ พร้อมสายรัด Cargo Strap' },
            { label: 'นิคมอุตสาหกรรมหลัก', value: 'อมตะซิตี้ บ่อวิน · ปลวกแดง · มาบตาพุด · นวนคร' },
            { label: 'รูปแบบการวิ่งงาน', value: 'เหมาคันวิ่งตรง 24 ชม. ถ่ายภาพอัปเดตหน้าคลังต้นทาง-ปลายทาง' },
          ]}
          priceRows={[
            {
              service: 'ส่งสินค้าโรงงาน/พาเลท (กรุงเทพฯ–ปริมณฑล)',
              startingPrice: 'เริ่ม 1,500.-',
              note: 'ตู้ทึบกันฝน 100% + สายรัดตรึงพาเลท',
            },
            {
              service: 'เหมาส่งนิคมฯ ชลบุรี / อมตะซิตี้ / บ่อวิน',
              startingPrice: 'เริ่ม 2,500.-',
              note: 'วิ่งตรงจากกรุงเทพฯ–ปริมณฑล ไม่แวะถ่ายสินค้า',
            },
            {
              service: 'เหมาส่งนิคมฯ ระยอง / ปลวกแดง / มาบตาพุด',
              startingPrice: 'เริ่ม 3,000.-',
              note: 'แจ้งราคาก่อนปล่อยรถ พร้อมรูปยืนยันส่งมอบ',
            },
            {
              service: 'ขบวนรถหลายคัน / 4 ล้อใหญ่ / เครื่องจักรหนัก',
              startingPrice: 'ประเมินตามขนาดและน้ำหนัก',
              note: 'แจ้งขนาดลังไม้ (กxยxส) และน้ำหนักเพื่อเลือกขนาดรถ',
            },
          ]}
        />
      </Container>

      {/* B2B QUICK QUOTE BUILDER */}
      <Container className="py-12">
        <QuickQuoteBuilder
          defaultService="ขนส่งสินค้าโรงงาน / พาเลท / เหมาคัน"
          title="ขอราคาเหมารถส่งสินค้าโรงงาน / พาเลท ไวใน 3 ขั้นตอน"
          intro="เลือกพื้นที่รับสินค้า ต้นทาง-ปลายทาง ระบบจะสร้างข้อความสรุปส่งให้ฝ่ายจัดคิวและประเมินราคาผ่าน LINE ได้ทันที"
        />
      </Container>

      {/* INDUSTRIAL FEATURE BENTO + REAL GALLERY */}
      <Container className="py-10">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-400 text-xl mb-4">
              <FaBoxesStacked aria-hidden="true" />
            </div>
            <h2 className="text-white font-bold text-lg mb-2">รองรับโฟล์คลิฟท์ &amp; สินค้าพาเลท</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              ตักสินค้าขึ้นท้ายตู้ทึบได้สะดวก จัดวางเป็นระเบียบ รัดสายตรึงแน่นหนาป้องกันการเอียงหรือกระแทก
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-400 text-xl mb-4">
              <FaShieldHalved aria-hidden="true" />
            </div>
            <h2 className="text-white font-bold text-lg mb-2">ตู้ทึบปิดมิดชิด กันแดดฝน 100%</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              ปกป้องลังกระดาษ อะไหล่ไฟฟ้า และเครื่องจักรตีลังไม้จากฝนและฝุ่นตลอดเส้นทางวิ่งข้ามจังหวัด
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-400 text-xl mb-4">
              <FaTruckFast aria-hidden="true" />
            </div>
            <h2 className="text-white font-bold text-lg mb-2">ปล่อยรถด่วน 24 ชม. วิ่งตรงถึงไลน์ผลิต</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              รองรับงานเร่งด่วนนอกเวลาและส่งรอบกะกลางคืน พร้อมส่งภาพเช็คอินหน้าคลังให้ทีมจัดซื้อทันที
            </p>
          </div>
        </section>

        {/* REAL INDUSTRIAL WORK GALLERY */}
        <section className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              ภาพผลงานจริง งานขนส่งโรงงานและสินค้าอุตสาหกรรม
            </h2>
            <p className="text-slate-400 text-sm">
              ตัวอย่างการจัดเรียงพาเลท ถังอุตสาหกรรม ม้วนสายไฟ และเครื่องจักรตีลังไม้บนรถตู้ทึบ N&amp;M18
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDUSTRIAL_GALLERY.map((item) => (
              <div
                key={item.src}
                className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b1528] flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#050A14]/80 border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-orange-300">
                    {item.tag}
                  </span>
                </div>
                <p className="p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* INDUSTRIAL PARK ROUTES & CORRIDORS */}
        <section className="rounded-2xl border border-white/10 bg-[#0b1528]/80 p-6 sm:p-8 mb-8">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 mb-4">
            <FaMapLocationDot className="text-orange-lava" aria-hidden="true" />
            <span>เขตนิคมอุตสาหกรรมและเส้นทางวิ่งประจำ (ชลบุรี · ระยอง · ปทุมธานี)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {INDUSTRIAL_HUBS.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 hover:border-orange-lava/50 hover:text-orange-lava transition-colors"
              >
                <FaCircleCheck className="text-orange-lava shrink-0 text-xs" aria-hidden="true" />
                <span>{hub.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </Container>

      <ServiceFAQ faqs={cargoFaqs} />
      <ServiceLocalSEO />
    </main>
  );
}
