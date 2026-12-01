import { FaBoxesPacking, FaWineGlass, FaTv, FaPenClip, FaShieldHalved, FaArrowRight, FaCircleQuestion } from 'react-icons/fa6';
import { FaTruckRampBox, FaPhone, FaLine } from 'react-icons/fa6';
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '../../../components/ui/Container';
import { EditorialPhotoSplit } from '../../../components/blog/EditorialPhotoSplit';
import { JsonLd } from '../../../components/seo/JsonLd';
import { ORGANIZATION_ID, SITE, WEBSITE_ID, absoluteUrl } from '../../../data/site-config';
import { buildBreadcrumbList, buildFaqPage, buildGraph, buildWebPageNode } from '../../../lib/schema';

const PAGE_PATH = '/blog/packing-fragile-items';
const OG_IMAGE = '/images/og/nm18-moving-og-1200x630.jpg';
const PAGE_TITLE = 'วิธีแพ็คของแตกง่ายก่อนขนย้าย ลดความเสียหายอย่างถูกวิธี';
const PAGE_DESCRIPTION =
  'คู่มือแนะนำเคล็ดลับขั้นตอนการเตรียมอุปกรณ์และการแพ็คสิ่งของเปราะบางแตกง่าย เช่น แก้วน้ำ จานชาม ถ้วยเซรามิก เครื่องใช้ไฟฟ้า ก่อนการขนย้าย เพื่อลดความเสียหาย';
const HEADLINE = 'วิธีแพ็คของแตกง่ายก่อนขนย้าย ให้ปลอดภัยและลดความเสียหาย';

const packingFaqs = [
  {
    question: 'จานชามเซรามิกควรวางแนวตั้งหรือแนวนอนในกล่องเวลาขนย้าย?',
    answer:
      'ควรวางจานในแนวตั้งที่ก้นกล่องและห่อแยกทีละใบด้วยกระดาษหรือบับเบิ้ลอย่างน้อย 2 รอบ เพราะขอบจานแนวตั้งรับแรงกระแทกและน้ำหนักกดทับได้ดีกว่าการวางซ้อนแบนราบ',
  },
  {
    question: 'ทีวีจอแบนหรือมอนิเตอร์ไม่มีกล่องเดิม ควรแพ็คอย่างไรให้ปลอดภัย?',
    answer:
      'ให้ใช้แผ่นโฟมหรือบับเบิ้ลหลายชั้นปิดด้านหน้าจอ พันทับด้วยฟิล์มยืดและห่อผ้าห่มกันกระแทกหน้างาน จากนั้นวางตั้งตรงและรัดสายตรึงข้างผนังตู้ทึบโดยไม่วางของหนักกดทับ',
  },
  {
    question: 'กล่องของแตกง่ายควรจัดวางตำแหน่งไหนบนรถกระบะตู้ทึบ?',
    answer:
      'ควรเขียนคำว่า ระวังแตก (FRAGILE) รอบด้านแล้ววางกล่องของแตกง่ายไว้แถวบนสุดของกองกล่อง พร้อมใช้สายรัดยึดไม่ให้ล้มหรือถูกกล่องหนักด้านบนกดทับระหว่างเดินทาง',
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: absoluteUrl(PAGE_PATH),
  },
  openGraph: {
    title: HEADLINE,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      {
        url: absoluteUrl(OG_IMAGE),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: HEADLINE,
      },
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: HEADLINE,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
};

export default function PackingFragileItemsPage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: HEADLINE,
      description: PAGE_DESCRIPTION,
      image: OG_IMAGE,
    }),
    {
      '@type': 'BlogPosting',
      '@id': `${absoluteUrl(PAGE_PATH)}#article`,
      isPartOf: { '@id': WEBSITE_ID },
      mainEntityOfPage: { '@id': `${absoluteUrl(PAGE_PATH)}#webpage` },
      headline: HEADLINE,
      description: PAGE_DESCRIPTION,
      inLanguage: SITE.inLanguage,
      datePublished: '2026-06-12T11:00:00+07:00',
      dateModified: '2026-12-02T00:00:00+07:00',
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      image: absoluteUrl(OG_IMAGE),
    },
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'บทความและคู่มือขนย้าย', item: '/blog' },
      { name: 'วิธีแพ็คของแตกง่าย', item: PAGE_PATH },
    ]),
    buildFaqPage(packingFaqs, PAGE_PATH),
  ]);

  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden text-[#e2e8f0] pb-[70px] md:pb-[40px]">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id="blog-supporting-jsonld" data={graph} />

      <Container className="max-w-[850px] px-5 pt-10 md:pt-14 relative z-10">
        <article>
        <header className="mb-8 border-b border-white/10 pb-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 text-sm text-text-gray mb-3">
            <span className="bg-orange-lava/10 text-orange-lava px-3 py-1 rounded-full font-semibold">เทคนิคการแพ็ค</span>
            <time dateTime="2026-06-12">12 มิถุนายน 2569</time>
            <span>•</span>
            <span>เขียนโดย N&M18 TRANSPORT</span>
          </div>
          <h1 className="text-[2rem] md:text-[2.8rem] font-extrabold text-white leading-tight mb-4">
            วิธีแพ็คของแตกง่ายก่อนขนย้าย ให้ปลอดภัยและลดความเสียหาย
          </h1>
          <p className="text-text-gray text-base md:text-lg leading-relaxed">
            จาน ชาม แก้วน้ำ โคมไฟระย้า และอุปกรณ์อิเล็กทรอนิกส์ คือสิ่งของที่มีอัตราการชำรุดเสียหายสูงสุดระหว่างการขนย้ายบ้าน บทความนี้สรุปเทคนิคระดับมืออาชีพที่สามารถทำตามได้ง่ายๆ เพื่อปกป้องสิ่งของเหล่านี้ให้ถึงปลายทางในสภาพสมบูรณ์ที่สุด
          </p>
        </header>

        {/* Section 1: Packing Materials */}
        <section className="mb-10">
          <h2 className="text-[1.5rem] md:text-[1.8rem] font-bold text-white mb-4 flex items-center gap-3">
            <FaBoxesPacking aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava" /> 1. การเตรียมวัสดุอุปกรณ์กันกระแทกที่เหมาะสม
          </h2>
          <p className="text-[#ccc] leading-relaxed mb-4">
            ห้ามใช้กล่องที่บางเกินไปหรือกล่องเก่าที่โครงสร้างยุบตัวง่าย ควรเลือกใช้:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[#ccc]">
            <li><strong>กล่องกระดาษลูกฟูก 5 ชั้น:</strong> มีความหนาพิเศษทนต่อแรงกดทับและความชื้นได้ดี</li>
            <li><strong>พลาสติกกันกระแทก (Bubble Wrap):</strong> แนะนำขนาดปุ่มมาตรฐานและมีความยืดหยุ่น</li>
            <li><strong>กระดาษห่อของสีขาวสะอาด:</strong> หรือกระดาษหนังสือพิมพ์เก่าสำหรับขยำอุดช่องว่าง</li>
            <li><strong>แรปพลาสติกยืด (Stretch Film):</strong> สำหรับรัดรวบสิ่งของชิ้นเล็กและกันฝุ่น</li>
          </ul>
        </section>

        {/* Section 2: Tableware & Glassware packing */}
        <section className="mb-10">
          <h2 className="text-[1.5rem] md:text-[1.8rem] font-bold text-white mb-4 flex items-center gap-3">
            <FaWineGlass aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava" /> 2. ขั้นตอนการแพ็คแก้วน้ำและจานชามเซรามิก
          </h2>
          <p className="text-[#ccc] leading-relaxed mb-4">
            แก้วน้ำและจานชามควรแพ็คห่อแยกชิ้น ห้ามวางแก้วซ้อนกันโดยไม่มีวัสดุกั้น:
          </p>
          <ol className="list-decimal pl-6 space-y-3 text-[#ccc]">
            <li><strong>ห่อแยกชิ้นเดี่ยว:</strong> ใช้กระดาษห่อหรือบับเบิ้ลพันรอบชิ้นงานอย่างน้อย 2 รอบ</li>
            <li><strong>จัดวางจานในแนวตั้ง:</strong> การจัดเรียงจานกระเบื้องในแนวตั้งที่ก้นกล่องจะรับแรงกระแทกจากด้านล่างได้ดีกว่าการวางซ้อนแนวนอนราบ</li>
            <li><strong>ยัดช่องว่างในกล่อง:</strong> ใช้กระดาษขยำอุดในแก้วน้ำหรือช่องว่างรอบๆ กล่อง เพื่อป้องกันไม่ให้เกิดการเคลื่อนที่และกระทบกันเอง</li>
          </ol>

          <div className="mt-6">
            <EditorialPhotoSplit
              imageSrc="/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp"
              imageAlt="กล่องติดเทประวังแตกจัดวางบนรถกระบะตู้ทึบ N&M18 TRANSPORT"
              caption="กล่องติดเทประวังแตกจัดวางบนตู้ทึบ — แยกออกจากกล่องหนักและติดป้ายเตือนชัดเจน"
              badge="แพ็คถูกวิธี ลดเสี่ยงแตก"
              title="กล่องติดเทประวังแตก จัดวางอย่างเป็นสัดส่วนบนตู้ทึบ"
              summary="ลดแรงกดทับและป้องกันกล่องบุบด้วยกล่องลูกฟูกหนา 5 ชั้นพร้อมป้าย FRAGILE รอบด้าน"
              bullets={[
                'อุดช่องว่างภายในกล่องด้วยกระดาษขยำเพื่อไม่ให้แก้วและจานขยับชนกัน',
                'ติดเทประวังแตกและลูกศรชี้ด้านบน (THIS SIDE UP) ให้ทีมยกสังเกตเห็นชัด',
              ]}
              imagePosition="left"
            />
          </div>
        </section>
        <div className="nm-divider-glow my-10" aria-hidden="true" />

        {/* Section 3: Electronics Packing */}
        <section className="mb-10">
          <h2 className="text-[1.5rem] md:text-[1.8rem] font-bold text-white mb-4 flex items-center gap-3">
            <FaTv aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava" /> 3. วิธีการแพ็คและป้องกันเครื่องใช้ไฟฟ้า
          </h2>
          <p className="text-[#ccc] leading-relaxed mb-4">
            สำหรับทีวีจอแบน มอนิเตอร์คอมพิวเตอร์ หรือไมโครเวฟ ควรห่อจอแสดงผลด้วยแผ่นโฟมบางหรือบับเบิ้ลหลายชั้น จากนั้นซีลทับด้วยเทปยึดสายไฟและอุปกรณ์เสริมให้ติดอยู่กับตัวเครื่องอย่างเป็นระเบียบ หากกล่องเดิมที่ซื้อมายังอยู่ ให้จัดวางเครื่องใช้ไฟฟ้ากลับเข้ากล่องเดิมพร้อมโฟมบล็อกมุม ซึ่งเป็นวิธีป้องกันการตกกระแทกที่มีประสิทธิภาพที่สุด
          </p>

          <div className="mt-6">
            <EditorialPhotoSplit
              imageSrc="/images/portfolio/S__2531422.webp"
              imageAlt="ห่อฟิล์มยืดและผ้าห่มกันกระแทกสำหรับเฟอร์นิเจอร์และเครื่องใช้ไฟฟ้า N&M18"
              caption="ห่อฟิล์มยืดและผ้าห่มกันกระแทกสำหรับเฟอร์นิเจอร์และเครื่องใช้ไฟฟ้าก่อนขึ้นรถ"
              badge="ปกป้องเครื่องใช้ไฟฟ้า"
              title="ห่อฟิล์มยืดและผ้าห่มกันกระแทกสำหรับทีวี ตู้เย็น และเฟอร์นิเจอร์"
              summary="ป้องกันรอยขีดข่วนที่หน้าจอ กระจก และมุมขอบเครื่องใช้ไฟฟ้าตลอดการขนย้าย"
              bullets={[
                'ห่อบับเบิ้ลและแผ่นโฟมกันกระแทกหนาพิเศษบริเวณหน้าจอทีวีและขอบมุม',
                'ใช้ฟิล์มยืด (Stretch Film) และผ้าห่มกันกระแทกคลุมทับก่อนรัดสายบนรถ',
              ]}
              imagePosition="right"
            />
          </div>
        </section>

        {/* Section 4: Box Labeling */}
        <section className="mb-10">
          <h2 className="text-[1.5rem] md:text-[1.8rem] font-bold text-white mb-4 flex items-center gap-3">
            <FaPenClip aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava" /> 4. เทคนิคการเขียนระบุหน้ากล่องและติดป้ายเตือน
          </h2>
          <p className="text-[#ccc] leading-relaxed mb-4">
            ใช้ปากกาเคมีหัวใหญ่เขียนคำว่า <strong>&ldquo;ระวังแตก&rdquo; (FRAGILE)</strong> หรือติดสติกเกอร์สีสะท้อนแสงที่เด่นชัดไว้ทุกด้านของกล่อง และเขียนลูกศรชี้ขึ้นแสดงทิศทางที่ต้องจัดตั้งกล่อง (THIS SIDE UP) เพื่อให้ทีมงานขนย้ายตระหนักและระมัดระวังในการจัดเรียงและยกขนกล่องใบนั้นเป็นพิเศษ
          </p>
        </section>

        {/* Section 5: Arrangement on Truck */}
        <section className="mb-10">
          <h2 className="text-[1.5rem] md:text-[1.8rem] font-bold text-white mb-4 flex items-center gap-3">
            <FaTruckRampBox aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava" /> 5. การจัดเรียงกล่องของแตกง่ายบนรถขนส่ง
          </h2>
          <p className="text-[#ccc] leading-relaxed mb-4">
            ในขั้นตอนการเรียงของขึ้นรถขนส่ง ห้ามนำกล่องที่บรรจุแก้วหรือของแตกง่ายไปไว้ด้านล่างสุดของกองกล่อง เนื่องจากน้ำหนักของกล่องอื่นๆ ด้านบนจะกดทับจนกล่องบุบและสร้างความเสียหายได้ ควรวางกล่องประเภทนี้ไว้แถวบนสุด และจัดยึดด้วยสายรัดเพื่อป้องกันกล่องล้มเอียงขณะเลี้ยวโค้ง
          </p>

          <div className="mt-6">
            <EditorialPhotoSplit
              imageSrc="/images/portfolio/S__2531424.webp"
              imageAlt="จัดเรียงกล่องและสัมภาระแน่นหนาภายในรถกระบะตู้ทึบ N&M18 TRANSPORT"
              caption="จัดเรียงกล่องและสัมภาระแน่นหนาไม่ล้มระหว่างทาง พร้อมสายรัดตรึงในตู้ทึบ"
              badge="การจัดเรียงบนรถ"
              title="จัดเรียงกล่องและสัมภาระแน่นหนา ไม่ล้มกระแทกระหว่างทาง"
              summary="วางกล่องเปราะบางไว้แถวบนสุดและรัดด้วย Cargo Strap ป้องกันการเลื่อนไถลขณะเบรกหรือเข้าโค้ง"
              bullets={[
                'แยกน้ำหนักกล่องเบา-กล่องแตกง่ายไว้บนสุด ไม่วางของหนักทับ',
                'รัดสายตรึงทุกแถวก่อนปิดประตูตู้ทึบกันฝน 100%',
              ]}
              imagePosition="left"
            />
          </div>
        </section>
        <div className="nm-divider-glow my-10" aria-hidden="true" />

        {/* Section 6: Damage Warranty */}
        <section className="mb-10">
          <h2 className="text-[1.5rem] md:text-[1.8rem] font-bold text-white mb-4 flex items-center gap-3">
            <FaShieldHalved aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava" /> 6. ประกันความเสียหายจากการขนย้าย
          </h2>
          <p className="text-[#ccc] leading-relaxed mb-4">
            เพื่อความสบายใจสูงสุด ควรเลือกใช้ผู้ให้บริการรถรับจ้างที่มีการรับประกันความชำรุดเสียหายจากการขนส่ง ที่ N&M18 TRANSPORT เรามีประกันความเสียหายและดูแลรับผิดชอบความปลอดภัยของทรัพย์สินตลอดการเดินทางให้แก่ลูกค้าทุกท่านตามข้อตกลงที่ตกลงกันไว้
          </p>
        </section>

        {/* Back Link to Pillar Page */}
        <section className="mb-10 p-6 bg-gradient-to-br from-orange-lava/10 to-transparent border border-orange-lava/20 rounded-2xl">
          <h4 className="text-white font-bold text-lg mb-2">บทความที่เกี่ยวข้องแนะนำ:</h4>
          <p className="text-[#ccc] text-sm mb-4">
            อ่านคู่มือวางแผนการขนย้ายที่ครอบคลุมทุกด้านเพื่อให้การย้ายบ้าน คอนโด หรือหอพักของคุณผ่านพ้นไปได้อย่างราบรื่นและเป็นระบบ:
          </p>
          <Link 
            href="/blog/ultimate-moving-guide" 
            className="text-orange-lava hover:text-orange-glow font-bold underline inline-flex items-center gap-1.5 transition-colors"
          >
            คู่มือย้ายบ้าน ย้ายคอนโด และย้ายหอพัก ฉบับครบถ้วน วางแผนขนย้ายปลอดภัย <FaArrowRight aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-sm" />
          </Link>
        </section>

        {/* Related Services Links */}
        <div className="border-t border-white/10 pt-8 mt-12 mb-10">
          <h4 className="text-white font-bold text-lg mb-3">บริการของเรา:</h4>
          <p className="text-[#ccc] mb-4">
            N&M18 TRANSPORT ยินดีให้บริการรถกระบะ รถ 4 ล้อใหญ่ ตู้ทึบ รับขนย้ายสิ่งของทั่วประเทศ ปลอดภัยหายห่วง:
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link 
              href="/service/moving" 
              className="px-5 py-2.5 rounded-lg bg-navy-primary border border-white/10 hover:border-orange-lava hover:text-orange-lava transition-all text-sm font-semibold"
            >
              บริการรถรับจ้างย้ายบ้าน/คอนโด
            </Link>
            <Link 
              href="/contact" 
              className="px-5 py-2.5 rounded-lg bg-navy-primary border border-white/10 hover:border-orange-lava hover:text-orange-lava transition-all text-sm font-semibold"
            >
              ติดต่อสอบถาม/จองคิวรถ
            </Link>
          </div>
        </div>

        {/* FAQ section synced with FAQPage schema */}
        <section className="mb-10" id="faq">
          <h2 className="text-[1.4rem] md:text-[1.6rem] font-bold text-white mb-5 flex items-center gap-2.5">
            <FaCircleQuestion aria-hidden="true" className="h-[1em] w-[1em] shrink-0 text-orange-lava" />
            <span>คำถามที่พบบ่อยเกี่ยวกับการแพ็คของแตกง่าย</span>
          </h2>
          <div className="space-y-3">
            {packingFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group nm-editorial-card rounded-2xl p-4 sm:p-5 open:border-orange-lava/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm sm:text-base font-bold text-white">
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-orange-lava transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA section */}
        <footer className="bg-gradient-to-br from-[#0f1c38] to-navy-dark border border-orange-lava/30 p-6 md:p-8 rounded-2xl text-center shadow-lg relative overflow-hidden">
          <p className="text-white text-[1.1rem] mb-2">สอบถามราคาบริการรถขนย้ายของแตกง่าย ปลอดภัย มั่นใจได้!</p>
          <p className="text-[#ccc] text-sm mb-6">บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด ยินดีให้บริการประเมินราคาก่อนเริ่มงานฟรี</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a 
              href={SITE.phoneHref} 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold bg-orange-lava text-white hover:bg-orange-glow transition-all shadow-neon-orange"
            >
              <FaPhone aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" /> โทร {SITE.phoneDisplay}
            </a>
            <a 
              href={SITE.lineUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold bg-[#06C755] text-white hover:bg-[#05a84a] transition-all"
            >
              <FaLine aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" /> แอดไลน์ประเมินราคา (LINE)
            </a>
          </div>
        </footer>
      </article>
      </Container>
    </main>
  );
}
