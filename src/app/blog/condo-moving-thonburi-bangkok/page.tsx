import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaArrowRight,
  FaBuilding,
  FaCalendarDays,
  FaCircleCheck,
  FaCircleQuestion,
  FaClipboardCheck,
  FaLine,
  FaMapLocationDot,
  FaMoneyBillWave,
  FaPhone,
  FaTruck,
} from 'react-icons/fa6';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialPhotoSplit } from '@/components/blog/EditorialPhotoSplit';
import {
  ORGANIZATION_ID,
  POSTAL_ADDRESS_NODE,
  SITE,
  WEBSITE_ID,
  absoluteUrl,
} from '@/data/site-config';
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildWebPageNode,
} from '@/lib/schema';

const PAGE_PATH = '/blog/condo-moving-thonburi-bangkok';
const OG_IMAGE = '/images/og/nm18-moving-og-1200x630.jpg';
const PAGE_TITLE = 'ย้ายคอนโดฝั่งธนบุรี กรุงเทพฯ พร้อมคนยกของ คู่มือครบจบ';
const PAGE_DESCRIPTION =
  'รถรับจ้างย้ายคอนโดพร้อมคนยกของ ฝั่งธนบุรี กรุงเทพฯ เริ่มต้น 1,000 บาท ประเมินตามระยะทางจริงและปริมาณของ โทร 095-801-0958 บริการ 24 ชั่วโมง';

const H1 = 'ย้ายคอนโดฝั่งธนบุรี กรุงเทพฯ พร้อมคนยกของ: คู่มือครบจบในที่เดียว';

const body = 'text-sm sm:text-base leading-relaxed text-slate-300';
const h2 = 'text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5';
const card = 'rounded-2xl border border-white/10 bg-white/[0.03] p-5';
const inlineLink = 'font-medium text-orange-lava underline-offset-4 hover:underline';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: absoluteUrl(PAGE_PATH),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.name,
    locale: SITE.locale,
    type: 'article',
    publishedTime: '2026-11-30',
    modifiedTime: '2026-11-30',
    images: [
      {
        url: absoluteUrl(OG_IMAGE),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: 'รถรับจ้างย้ายคอนโดพร้อมคนยกของ N&M18 TRANSPORT ฝั่งธนบุรี กรุงเทพฯ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
};

const faqs: { question: string; answer: string }[] = [
  {
    question: 'รถรับจ้างย้ายคอนโดพร้อมคนยกของ เริ่มต้นกี่บาท',
    answer:
      'เริ่มต้น 1,000 บาทสำหรับรถกระบะตู้ทึบพร้อมคนขับและทีมยกของ ราคาจริงประเมินจากระยะทางจริง ปริมาณสัมภาระ จำนวนชั้นและลิฟต์ และจำนวนคนยกของ โดยแจ้งราคาสุทธิให้ยืนยันก่อนเริ่มงานทุกครั้ง',
  },
  {
    question: 'จองลิฟต์ขนของกับนิติบุคคลต้องทำล่วงหน้ากี่วัน',
    answer:
      'ควรยื่นคำขอจองลิฟต์ขนของล่วงหน้าหลายวันตามระเบียบของแต่ละอาคาร และยืนยันช่วงเวลาที่อนุญาตซึ่งโดยทั่วไปคือ 09.00–17.00 น. พร้อมถามเรื่องเงินมัดจำ การปูพื้นกันกระแทก และการลงทะเบียนรถเข้าอาคารให้ครบในครั้งเดียว',
  },
  {
    question: 'รถกระบะตู้ทึบสูง 2.10 เมตร เข้าลานจอดคอนโดได้ไหม',
    answer:
      'ขึ้นอยู่กับความสูงเพดานจริงของลานจอดและเส้นทางรถวิ่งภายในอาคาร ถ้าเพดานต่ำกว่าประมาณ 2.10 เมตร รถจะจอดที่ Loading Bay ด้านนอกแล้วใช้รถเข็นลำเลียงของเข้าลิฟต์แทน ควรให้นิติบุคคลยืนยันความสูงก่อนวันย้าย',
  },
  {
    question: 'ย้ายคอนโด บางแค หรือ ภาษีเจริญ ต้องใช้รถแบบไหน',
    answer:
      'ขึ้นอยู่กับปริมาณสัมภาระและจำนวนชั้น งาน 1 ห้องนอนมักใช้รถกระบะตู้ทึบ งาน 2 ห้องนอนหรือมีของชิ้นใหญ่อาจใช้รถ 4 ล้อใหญ่ตู้ทึบ ส่วนงานที่มีของจำนวนมากหรือต้องหลายเที่ยวจะใช้รถ 6 ล้อตู้ทึบ ทีมงานประเมินจากรูปและรายการของก่อนแจ้งราคา',
  },
  {
    question: 'วันย้ายต้องเตรียมเอกสารอะไรให้ทีมงานและนิติบุคคล',
    answer:
      'เตรียมบัตรประชาชนของผู้ว่าจ้าง สัญญาเช่าหรือหนังสือมอบอำนาจหากไม่ได้เป็นเจ้าของห้อง ใบจองลิฟต์หรือเอกสารอนุญาตจากนิติบุคคล ทะเบียนรถและรายชื่อทีมงานตามที่อาคารกำหนด รวมถึงเงินสำรองสำหรับเงินมัดจำลิฟต์หรือค่าธรรมเนียมส่วนกลางถ้ามี',
  },
];

export default function CondoMovingThonburiBangkokPage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      image: absoluteUrl(OG_IMAGE),
    }),
    {
      '@type': 'BlogPosting',
      '@id': `${absoluteUrl(PAGE_PATH)}#article`,
      headline: H1,
      description: PAGE_DESCRIPTION,
      inLanguage: 'th-TH',
      datePublished: '2026-11-30',
      dateModified: '2026-11-30',
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      mainEntityOfPage: { '@id': `${absoluteUrl(PAGE_PATH)}#webpage` },
      image: absoluteUrl(OG_IMAGE),
      isPartOf: { '@id': WEBSITE_ID },
    },
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'บทความและคู่มือขนย้าย', item: '/blog' },
      { name: 'คู่มือย้ายคอนโดฝั่งธนบุรี', item: PAGE_PATH },
    ]),
    buildFaqPage(faqs, PAGE_PATH),
  ]);

  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden pb-24 text-slate-200">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id="blog-condo-jsonld" data={graph} />

      <Container className="max-w-[860px] px-5 pt-10 relative z-10">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-orange-lava">
                หน้าแรก
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="transition-colors hover:text-orange-lava">
                บทความ
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-200">
              ย้ายคอนโดฝั่งธนบุรี
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:text-sm">
              <span className="rounded-full border border-orange-lava/25 bg-orange-lava/10 px-3 py-1 font-semibold text-orange-lava">
                คู่มือย้ายคอนโด
              </span>
              <time dateTime="2026-11-30">30 พฤศจิกายน 2569</time>
              <span aria-hidden="true">•</span>
              <span>ทีมงาน N&amp;M18 TRANSPORT</span>
            </div>

            <h1 className="mb-4 text-[1.8rem] font-extrabold leading-tight text-white md:text-[2.6rem]">
              {H1}
            </h1>

            <p className={body}>
              N&amp;M18 TRANSPORT ให้บริการรถรับจ้างย้ายคอนโดพร้อมคนยกของในฝั่งธนบุรี
              กรุงเทพฯ ด้วยรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ตู้ทึบ และรถ 6 ล้อตู้ทึบ เริ่มต้น
              1,000 บาท ราคาประเมินจากระยะทางจริง ปริมาณสัมภาระ จำนวนชั้น/ลิฟต์ และจำนวนคนยกของ
              จองคิวได้ทางโทร {SITE.phoneDisplay} หรือ LINE {SITE.lineId} บริการ 24 ชั่วโมง
            </p>

            <figure className="mt-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                <Image
                  src="/images/portfolio/nm18-team-trolley-house-moving-loading.webp"
                  alt="ทีมงาน N&M18 TRANSPORT ใช้รถเข็นลำเลียงเครื่องใช้ไฟฟ้าและกล่องขึ้นรถกระบะตู้ทึบ"
                  fill
                  priority
                  sizes="(max-width: 860px) 100vw, 860px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs text-slate-400">
                ทีมงาน N&amp;M18 พร้อมรถเข็นลำเลียงของจากจุด Loading Bay เข้าลิฟต์ขนของคอนโดฝั่งธนบุรี-กรุงเทพฯ
              </figcaption>
            </figure>
          </header>

          <section className="mb-12" aria-labelledby="prep">
            <h2 id="prep" className={h2}>
              <FaClipboardCheck
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>ย้ายคอนโดฝั่งธนบุรีต้องเตรียมอะไรบ้าง</span>
            </h2>
            <p className={`${body} mb-5`}>
              คอนโดฝั่งธนบุรีไม่ได้มีข้อจำกัดแค่เรื่องลิฟต์ แต่รวมถึงจุดจอดรถ ความสูงเพดาน
              และช่วงเวลาที่นิติบุคคลอนุญาตให้ขนของ สิ่งที่ควรเตรียมให้ครบมี 6 กลุ่มนี้
              รายละเอียดบริการและประเภทรถทั้งหมดดูได้ที่หน้า{' '}
              <Link href="/service/moving" className={inlineLink}>
                บริการย้ายคอนโด
              </Link>
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <li className="nm-editorial-card rounded-2xl p-4 sm:p-5">
                <strong className="text-white text-sm sm:text-base">1. ข้อกำหนดอาคารและลิฟต์ขนของ</strong>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                  เช็กช่วงเวลาขนของ เงินมัดจำลิฟต์ การปูพื้นกันกระแทก และจุดจอดรถที่นิติบุคคลอนุญาตล่วงหน้า
                </p>
              </li>
              <li className="nm-editorial-card rounded-2xl p-4 sm:p-5">
                <strong className="text-white text-sm sm:text-base">2. ขนาดและปริมาณของ</strong>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                  วัดขนาดเตียง ตู้เย็น โซฟา และถ่ายรูปส่งประเมิน — ห้อง 1 นอนส่วนมากจบในกระบะตู้ทึบ 1 เที่ยว
                </p>
              </li>
              <li className="nm-editorial-card rounded-2xl p-4 sm:p-5">
                <strong className="text-white text-sm sm:text-base">3. อุปกรณ์แพ็คและกันกระแทก</strong>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                  เตรียมกล่องหนาและเทปกาว ส่วนรถ N&amp;M18 มีผ้าห่มกันกระแทก ฟิล์มยืด และสายรัดประจำรถให้ครบ
                </p>
              </li>
              <li className="nm-editorial-card rounded-2xl p-4 sm:p-5">
                <strong className="text-white text-sm sm:text-base">4. เอกสารและสิทธิ์เข้าอาคาร</strong>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                  เตรียมบัตรประชาชน ใบจองลิฟต์ สัญญาเช่าหรือหนังสือมอบอำนาจ และทะเบียนรถตามระเบียบอาคาร
                </p>
              </li>
              <li className="nm-editorial-card rounded-2xl p-4 sm:p-5">
                <strong className="text-white text-sm sm:text-base">5. สัตว์เลี้ยงและของจำเป็น</strong>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                  แยกกรงสัตว์เลี้ยงออกจากรอบขนของเพื่อลดความเครียด หรือใช้{' '}
                  <Link href="/service/pets" className={inlineLink}>
                    บริการ Pet Taxi
                  </Link>{' '}
                  ควบคู่กันได้
                </p>
              </li>
              <li className="nm-editorial-card rounded-2xl p-4 sm:p-5">
                <strong className="text-white text-sm sm:text-base">6. เงินสำรองและผู้ประสานงาน</strong>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                  เตรียมเงินมัดจำลิฟต์และกำหนดผู้ประสานงาน 1 คนสำหรับเปิดห้อง ตรวจนับของ และเซ็นเอกสาร
                </p>
              </li>
            </ul>
          </section>

          <section className="mb-12" aria-labelledby="elevator">
            <h2 id="elevator" className={h2}>
              <FaBuilding
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>จองลิฟต์ขนของกับนิติบุคคล: checklist ที่ต้องทำก่อนวันย้าย</span>
            </h2>
            <p className={`${body} mb-5`}>
              อาคารส่วนใหญ่กำหนดให้จองลิฟต์ขนของ คอนโดบางแห่งต้องวางเงินมัดจำและปูพื้นกันกระแทกก่อนเริ่มงาน
              ใช้เช็คลิสต์นี้คุยกับนิติบุคคลให้จบในครั้งเดียว
            </p>

            <ul className={`${card} space-y-3`}>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  ยื่นคำขอจองลิฟต์ขนของล่วงหน้าตามระเบียบอาคาร และยืนยันช่วงเวลาที่อนุญาต
                  โดยทั่วไปคือ 09.00–17.00 น.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  ถามจำนวนเงินมัดจำ เงื่อนไขการคืนเงิน และค่าธรรมเนียมการใช้พื้นที่ส่วนกลาง
                  พร้อมขอใบเสร็จหรือหลักฐานการชำระ
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  วางแผนป้องกันพื้น ผนัง และประตูลิฟต์ ด้วยแผ่นกันกระแทกหรือผ้าคลุม
                  และถ่ายรูปสภาพก่อนเริ่มงานไว้เป็นหลักฐาน
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  ลงทะเบียนรถและทีมงานตามที่อาคารขอ เช่น ทะเบียนรถ ชื่อ-นามสกุล
                  จำนวนคน และบัตรประชาชน
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  ยืนยันตำแหน่ง Loading Bay จุดจอดรถ และความสูงเพดานของทางเข้า
                  รวมถึงเส้นทางเข็นของจากจุดจอดถึงลิฟต์
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  จองช่วงเวลาลิฟต์ให้ตรงกับรอบรถ และแจ้งเพื่อนบ้านหรือเจ้าหน้าที่
                  หากต้องใช้ลิฟต์ตัวเดียวกับผู้อยู่อาศัยคนอื่น
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-4 w-4 shrink-0 text-line-green"
                />
                <span className={body}>
                  เก็บเบอร์ติดต่อนิติบุคคลและเจ้าหน้าที่รักษาความปลอดภัยไว้กับผู้ประสานงาน
                  เพื่อแก้ปัญหาเฉพาะหน้าได้ทันที
                </span>
              </li>
            </ul>
          </section>

          <div className="nm-divider-glow my-10" aria-hidden="true" />
          <div className="mb-12">
            <EditorialPhotoSplit
              imageSrc="/images/portfolio/S__2531426.webp"
              imageAlt="รถกระบะตู้ทึบ N&M18 TRANSPORT จอดเทียบจุดขนย้ายคอนโด ตรวจความสูงเพดาน 2.10 ม."
              caption="ความสูงตู้ทึบ 2.10 ม. กับลานจอดคอนโดและจุด Loading Bay — เช็กก่อนเข้าลดปัญหารถติดคาน"
              badge="เช็กหน้างานก่อนเข้าตึก"
              title="เตรียมจุดจอดและทางเข้า Loading Bay ไม่ให้สะดุดวันย้าย"
              summary="การตรวจความสูงเพดานลานจอดและระยะเข็นจากจุดจอดถึงลิฟต์ช่วยคุมเวลาขนย้ายให้อยู่ในรอบที่นิติบุคคลกำหนด"
              bullets={[
                'รถกระบะตู้ทึบสูงประมาณ 2.10 ม. เข้าซอยและลานจอดคอนโดทั่วไปได้คล่องตัว',
                'กรณีเพดานชั้นใต้ดินต่ำกว่า 2.10 ม. ทีมงานจอดจุด Loading Bay ด้านนอกแล้วใช้รถเข็นลำเลียง',
                'แจ้งระยะเข็นของและรอบลิฟต์ล่วงหน้าเพื่อให้จัดคนยกพอดีกับเวลา',
              ]}
              imagePosition="left"
            />
          </div>

          <section className="mb-12" aria-labelledby="height">
            <h2 id="height" className={h2}>
              <FaTruck
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>ความสูงตู้รถกับลานจอดคอนโด: เรื่องที่คนมักพลาด</span>
            </h2>
            <p className={`${body} mb-4`}>
              รถกระบะตู้ทึบของ N&amp;M18 มีตู้สูงประมาณ 2.10 เมตร ซึ่งสูงกว่าความสูงของรถเก๋งทั่วไป
              ลานจอดคอนโดหลายแห่งโดยเฉพาะชั้นใต้ดินมีคาน ท่อ และป้ายไฟที่ลดความสูงสุทธิลง
              ทำให้รถที่ดูเหมือนเข้าได้กลับติดเพดานหรือเฉียดท่อจนเสี่ยงต่อตัวรถและทรัพย์สินส่วนกลาง
              รถทุกคันเป็นตู้ทึบปิดมิดชิด กันแดดกันฝน พร้อมผ้าห่มกันกระแทก ฟิล์มยืด
              และสายรัดประจำรถ
            </p>
            <p className={`${body} mb-5`}>
              รถ 4 ล้อใหญ่ตู้ทึบและรถ 6 ล้อตู้ทึบมีตัวรถใหญ่กว่ากระบะ จึงต้องแจ้งรุ่นรถ
              ให้อาคารตรวจความสูงและเส้นทางก่อนอนุญาตให้เข้า ถ้าลานจอดรับไม่ได้
              แผนสำรองคือจอดที่จุดโหลดด้านนอกแล้วลำเลียงของด้วยรถเข็นขึ้นลิฟต์
              ซึ่งต้องใช้คนยกและเวลาเพิ่มขึ้น
            </p>

            <div className={`${card} mb-5`}>
              <p className="mb-3 text-sm font-semibold text-white">
                สิ่งที่ต้องถามนิติบุคคลก่อนวันย้าย
              </p>
              <ul className={`${body} list-disc space-y-2 pl-5`}>
                <li>ความสูงเพดานใช้ได้จริงตลอดเส้นทางเข้า จุดจอด และทางออก</li>
                <li>ความลาดชันของทางลงลานจอดและรัศมีเลี้ยวของรถขนาดใหญ่</li>
                <li>ตำแหน่ง Loading Bay และระยะเข็นของจากจุดจอดถึงลิฟต์ขนของ</li>
                <li>ข้อจำกัดช่วงเวลาที่อนุญาตให้รถขนาดใหญ่เข้าอาคาร</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-lava/25 bg-orange-lava/[0.06] p-5">
              <p className="mb-2 text-sm font-semibold text-orange-lava">
                แผนสำรองเมื่อเพดานต่ำกว่า 2.10 เมตร
              </p>
              <p className={body}>
                จอดรถที่จุดโหลดด้านนอกอาคาร ลำเลียงของด้วยรถเข็นและทีมยกของขึ้นลิฟต์
                แล้วส่งของถึงหน้าห้อง แนะนำแจ้งจุดจอดและระยะทางเข็นให้ทีมงานล่วงหน้า
                เพื่อจัดจำนวนคนยกให้พอดีและเผื่อเวลาไว้ก่อนรถออก
              </p>
            </div>
          </section>

          <section className="mb-12" aria-labelledby="pricing">
            <h2 id="pricing" className={h2}>
              <FaMoneyBillWave
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>ค่าขนย้ายคอนโดคิดจากอะไร</span>
            </h2>
            <p className={`${body} mb-5`}>
              ค่าขนย้ายคอนโดไม่ได้คิดจากจำนวนชั่วโมงอย่างเดียว แต่คิดจากงานจริงที่ต้องทำ
              ทั้งระยะทางและแรงคนยกของ ปัจจัยที่ใช้ประเมินมีดังนี้
            </p>

            <ol className={`${card} mb-6 list-decimal space-y-2 pl-8 text-sm leading-relaxed text-slate-300 sm:text-base`}>
              <li>ระยะทางจริงจากจุดรับถึงจุดส่ง รวมเส้นทางเลี่ยงและสภาพการจราจร</li>
              <li>ปริมาณสัมภาระ ขนาดของชิ้นใหญ่ และจำนวนเที่ยวรถที่ต้องใช้</li>
              <li>จำนวนชั้นของห้องทั้งต้นทางและปลายทาง รวมถึงการมีหรือไม่มีลิฟต์</li>
              <li>จำนวนคนยกของที่ต้องใช้ตามน้ำหนักและขนาดของสิ่งของ</li>
              <li>ขนาดรถที่เหมาะสมกับปริมาณของและความสูงของจุดจอด</li>
              <li>วันและช่วงเวลาที่ย้าย รวมข้อจำกัดเวลาขนของของอาคาร</li>
            </ol>

            <div className="mb-5 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  ช่วงราคาเริ่มต้นโดยประมาณสำหรับงานย้ายคอนโด
                </caption>
                <thead>
                  <tr className="bg-white/[0.07]">
                    <th scope="col" className="px-4 py-3 font-semibold text-white">
                      ขนาดงาน
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-white">
                      ช่วงเริ่มต้น (บาท)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-white">
                      สิ่งที่รวมอยู่ในกรอบราคา
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-3 font-medium text-white">
                      1 ห้องนอน / หอพัก 1 ห้อง
                    </th>
                    <td className="px-4 py-3 text-slate-300">เริ่ม 1,000–2,500</td>
                    <td className="px-4 py-3 text-slate-300">
                      รถกระบะตู้ทึบพร้อมคนขับและทีมยกของ
                    </td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-3 font-medium text-white">
                      2 ห้องนอน
                    </th>
                    <td className="px-4 py-3 text-slate-300">เริ่ม 2,500–4,500</td>
                    <td className="px-4 py-3 text-slate-300">
                      รถ 4 ล้อใหญ่ตู้ทึบ หรือกระบะตู้ทึบหลายเที่ยว
                    </td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-3 font-medium text-white">
                      งานที่ต้องพร้อมทีมยกเพิ่ม
                    </th>
                    <td className="px-4 py-3 text-slate-300">
                      ประเมินเพิ่มจากช่วงข้างต้น
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      ไม่มีลิฟต์ ชั้นสูง ทางเข็นไกล หรือของชิ้นใหญ่หลายชิ้น
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className={`${body} text-slate-400`}>
              ตัวเลขในตารางเป็นช่วงเริ่มต้นเพื่อใช้วางงบประมาณ ไม่ใช่ราคาคงที่
              ราคาสุทธิขึ้นอยู่กับหน้างานจริง และจะถูกแจ้งให้ยืนยันก่อนเริ่มงานทุกครั้ง
            </p>
          </section>

          <section className="mb-12" aria-labelledby="timeline">
            <h2 id="timeline" className={h2}>
              <FaCalendarDays
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>ไทม์ไลน์ 7 วันก่อนย้ายคอนโด</span>
            </h2>
            <p className={`${body} mb-5`}>
              การแบ่งงานเป็นรายวันช่วยให้ไม่ต้องแบกทุกอย่างไว้ในวันเดียว
              ใช้ไทม์ไลน์นี้ปรับตามจำนวนของและข้อกำหนดของอาคาร
            </p>

            <ol className="space-y-3">
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-7</span>
                <span className={body}>
                  ยืนยันวันย้าย จองรถและทีมยกของ แจ้งนิติบุคคลเพื่อจองลิฟต์ขนของ
                  และถามเรื่องมัดจำกับเอกสารที่ต้องใช้
                </span>
              </li>
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-6</span>
                <span className={body}>
                  คัดของที่ไม่ใช้แล้วออก แยกบริจาคหรือทิ้ง และวัดขนาดของชิ้นใหญ่
                  ทุกชิ้นเพื่อส่งให้ทีมประเมินขนาดรถ
                </span>
              </li>
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-5</span>
                <span className={body}>
                  เตรียมกล่องและอุปกรณ์แพ็ค เริ่มแพ็คของที่ใช้ไม่บ่อย
                  และติดป้ายกล่องตามห้องปลายทางเพื่อให้จัดของได้เร็ว
                </span>
              </li>
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-4</span>
                <span className={body}>
                  แจ้งย้ายที่อยู่กับอินเทอร์เน็ต น้ำ ไฟฟ้า และบริการที่เกี่ยวข้อง
                  เก็บเอกสารสำคัญไว้กับตัว แยกสัตว์เลี้ยงออกจากรอบขนของ
                </span>
              </li>
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-3</span>
                <span className={body}>
                  แพ็คห้องครัวและของแตกง่ายด้วยผ้าห่มกันกระแทกหรือฟิล์มยืด
                  เตรียมกระเป๋าใส่ของใช้จำเป็นสำหรับคืนแรกและวันย้าย
                </span>
              </li>
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-2</span>
                <span className={body}>
                  ยืนยันเวลารถ จุดจอด ความสูงเพดาน จำนวนคนยก และช่วงเวลาลิฟต์อีกครั้ง
                  ถ้าปลายทางอยู่ต่างจังหวัด ตรวจเส้นทางที่เราวิ่งประจำได้ที่หน้า{' '}
                  <Link href="/route" className={inlineLink}>
                    เส้นทางขนย้าย
                  </Link>
                </span>
              </li>
              <li className={`${card} flex gap-4`}>
                <span className="w-12 shrink-0 text-sm font-bold text-orange-lava">D-1</span>
                <span className={body}>
                  ถ่ายรูปสภาพห้อง ลิฟต์ และพื้นที่ส่วนกลางก่อนย้าย เตรียมกุญแจ บัตรเข้าอาคาร
                  และชาร์จโทรศัพท์ให้พร้อม รวมถึงนัดหมายผู้รับของปลายทาง
                </span>
              </li>
              <li className={`${card} flex gap-4 border-orange-lava/30`}>
                <span className="w-16 shrink-0 text-sm font-bold text-orange-lava">วันย้าย</span>
                <span className={body}>
                  เปิดทางเดินและลิฟต์ให้โล่ง ตรวจรายการของก่อนรถออก ตรวจนับกล่อง
                  และถ่ายรูปความเสียหายหากมี ก่อนคืนบัตรและเก็บหลักฐานการชำระเงิน
                </span>
              </li>
            </ol>
          </section>

          <section className="mb-12" aria-labelledby="areas">
            <div className="nm-divider-glow mb-10" aria-hidden="true" />
            <div className="mb-8">
              <EditorialPhotoSplit
                imageSrc="/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp"
                imageAlt="รถกระบะตู้ทึบ N&M18 เข้าซอยแคบฝั่งธนบุรี-กรุงเทพฯ ให้บริการย้ายคอนโดและหอพัก"
                caption="เข้าซอยแคบฝั่งธนบุรี-กรุงเทพฯ ได้จริง พร้อมทีมรถเข็นและสายรัดตรึงครบชุด"
                badge="เชี่ยวชาญพื้นที่ฝั่งธนบุรี"
                title="เข้าซอยแคบและคอนโดแนวรถไฟฟ้าฝั่งธนบุรีได้จริง"
                summary="ทีมงานคุ้นเคยเส้นทางเพชรเกษม จรัญสนิทวงศ์ เจริญนคร พระราม 2 และจุดกลับรถหลักในฝั่งธนบุรี"
                bullets={[
                  'รถกระบะตู้ทึบคล่องตัว เข้าซอยย่านภาษีเจริญ คลองสาน บางแค และบางพลัดได้สะดวก',
                  'มีรถเข็นลำเลียงและผ้าปูพื้นกันรอยสำหรับทางเดินส่วนกลางและลิฟต์คอนโด',
                  'รองรับทั้งงานย้ายคอนโดในฝั่งธนบุรี-กรุงเทพฯ และขนย้ายข้ามจังหวัด',
                ]}
                imagePosition="right"
              />
            </div>
            <h2 id="areas" className={h2}>
              <FaMapLocationDot
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>พื้นที่ฝั่งธนบุรีที่เราวิ่งประจำ</span>
            </h2>
            <p className={`${body} mb-4`}>
              เราให้บริการย้ายคอนโด ฝั่งธนบุรีเป็นพื้นที่หลัก โดยเฉพาะแนวเพชรเกษม ราชพฤกษ์
              และริมแม่น้ำเจ้าพระยา ดูภาพรวมพื้นที่ได้ที่{' '}
              <Link href="/area/thonburi" className={inlineLink}>
                พื้นที่ให้บริการฝั่งธนบุรี
              </Link>{' '}
              และดูรายชื่อเขตที่ให้บริการทั้งหมดได้ที่{' '}
              <Link href="/area" className={inlineLink}>
                พื้นที่ให้บริการทั้งหมด
              </Link>
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className={card}>
                <Link href="/location/phasi-charoen" className={inlineLink}>
                  ย้ายคอนโด ภาษีเจริญ
                </Link>
                <p className={`${body} mt-2`}>
                  เขตภาษีเจริญมี 7 แขวง ครอบคลุมแนวถนนเพชรเกษมและราชพฤกษ์
                  โดยมี MRT บางหว้าและเพชรเกษม 48 เป็นจุดอ้างอิงการเดินทาง
                </p>
              </div>
              <div className={card}>
                <Link href="/location/khlong-san" className={inlineLink}>
                  ย้ายคอนโด คลองสาน
                </Link>
                <p className={`${body} mt-2`}>
                  เขตคลองสานมี 4 แขวง ติดแม่น้ำเจ้าพระยา เป็นที่ตั้งของไอคอนสยาม (แขวงคลองต้นไทร)
                  และมี BTS กรุงธนบุรีเป็นจุดเชื่อมการเดินทาง
                </p>
              </div>
              <div className={card}>
                <Link href="/location/bang-phlat" className={inlineLink}>
                  ย้ายคอนโด บางพลัด
                </Link>
                <p className={`${body} mt-2`}>
                  เขตบางพลัดมี 4 แขวง เชื่อมฝั่งพระนครด้วยสะพานพระราม 7 และพระราม 8
                  พร้อม MRT บางพลัดและบางอ้อ
                </p>
              </div>
              <div className={card}>
                <Link href="/location/bang-khae" className={inlineLink}>
                  ย้ายคอนโด บางแค
                </Link>
                <p className={`${body} mt-2`}>
                  เขตบางแคอยู่ในโซนฝั่งธนบุรีใต้ที่เราให้บริการต่อเนื่องจากภาษีเจริญ
                  เหมาะกับงานย้ายห้อง 1–2 ห้องนอนและคอนโดแนวถนนเพชรเกษม
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12" aria-labelledby="faq">
            <h2 id="faq" className={h2}>
              <FaCircleQuestion
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-lava"
              />
              <span>คำถามที่พบบ่อย</span>
            </h2>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  <summary className="cursor-pointer px-5 py-4 text-sm font-semibold text-white sm:text-base">
                    {faq.question}
                  </summary>
                  <p className={`${body} px-5 pb-4`}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-2xl border border-orange-lava/30 bg-gradient-to-br from-orange-lava/15 via-[#0f1c38] to-[#050a14] p-6 text-center sm:p-8">
            <p className="mb-2 text-lg font-bold text-white sm:text-xl">
              จองรถรับจ้างย้ายคอนโดพร้อมคนยกของ ฝั่งธนบุรี
            </p>
            <p className={`${body} mb-6`}>
              เริ่มต้น 1,000 บาท ประเมินหน้างานจริงและยืนยันราคาก่อนเริ่มงาน
              สอบถาม{SITE.contactName}หรือส่งรูปห้องเข้ามาให้ทีมงานประเมินได้ทางโทร {SITE.phoneDisplay}{' '}
              หรือ LINE {SITE.lineId} บริการ 24 ชั่วโมง
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE.phoneHref}
                aria-label={`โทรจองรถย้ายคอนโด ${SITE.phoneDisplay}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-6 py-3 text-sm font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02] sm:w-auto"
              >
                <FaPhone aria-hidden="true" focusable="false" />
                <span>โทร {SITE.phoneDisplay}</span>
              </a>
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`แชท LINE ${SITE.lineId} ประเมินราคาย้ายคอนโด`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-line-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#05a84a] sm:w-auto"
              >
                <FaLine aria-hidden="true" focusable="false" />
                <span>แชท LINE {SITE.lineId}</span>
              </a>
            </div>

            <p className="mt-5 text-sm text-slate-300">
              ยังไม่แน่ใจว่าต้องใช้รถขนาดไหน? ส่งรายละเอียดห้องมาที่{' '}
              <Link href="/contact" className={inlineLink}>
                หน้าติดต่อเรา
              </Link>{' '}
              เพื่อให้ทีมงานช่วยประเมิน
            </p>

            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              ให้บริการโดย {SITE.legalName} · ที่อยู่จดทะเบียน:{' '}
              {POSTAL_ADDRESS_NODE.streetAddress} {POSTAL_ADDRESS_NODE.addressLocality}{' '}
              จ.{POSTAL_ADDRESS_NODE.addressRegion} {POSTAL_ADDRESS_NODE.postalCode}
            </p>
          </section>
        </article>
      </Container>
    </main>
  );
}
