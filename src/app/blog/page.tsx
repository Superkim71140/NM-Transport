import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaArrowRight,
  FaBookOpen,
  FaBoxOpen,
  FaBuilding,
  FaLine,
  FaPaw,
  FaPhoneVolume,
  FaShieldHalved,
} from 'react-icons/fa6';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { ORGANIZATION_ID, SITE, WEBSITE_ID, absoluteUrl } from '@/data/site-config';
import { buildBreadcrumbList, buildGraph, buildWebPageNode } from '@/lib/schema';

const PAGE_PATH = '/blog';
const OG_IMAGE = '/images/og/nm18-moving-og-1200x630.jpg';
const PAGE_TITLE = 'บทความและคู่มือขนย้าย ย้ายบ้าน ย้ายคอนโด และ Pet Taxi';
const PAGE_DESCRIPTION = `รวมคู่มือวางแผนย้ายบ้าน ย้ายคอนโดฝั่งธนบุรี-กรุงเทพฯ วิธีแพ็คของแตกง่าย และคู่มือรถรับส่งสัตว์เลี้ยง Pet Taxi ต่างจังหวัด โดยทีมงาน ${SITE.name} โทร ${SITE.phoneDisplay}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'คู่มือย้ายบ้าน',
    'คู่มือย้ายคอนโดฝั่งธนบุรี',
    'วิธีแพ็คของแตกง่าย',
    'คู่มือ Pet Taxi ต่างจังหวัด',
    'รถกระบะตู้ทึบรับจ้างย้ายบ้าน',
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
        url: absoluteUrl(OG_IMAGE),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: `บทความและคู่มือขนย้าย ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | ${SITE.name}`,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
};

const ARTICLES = [
  {
    href: '/blog/condo-moving-thonburi-bangkok',
    title: 'ย้ายคอนโดฝั่งธนบุรี กรุงเทพฯ พร้อมคนยกของ: คู่มือครบจบในที่เดียว',
    description:
      'เช็กลิสต์จองลิฟต์ขนของกับนิติบุคคล วิธีตรวจความสูงเพดานลานจอด (2.10 ม.) การประเมินราคาจริง และข้อมูลจุดจอดในภาษีเจริญ คลองสาน บางพลัด และบางแค',
    category: 'คู่มือย้ายคอนโด',
    dateLabel: '30 พฤศจิกายน 2569',
    dateTime: '2026-11-30',
    readTime: 'อ่านประมาณ 8 นาที',
    icon: FaBuilding,
    imageSrc: '/images/portfolio/nm18-team-trolley-house-moving-loading.webp',
    imageAlt: 'ทีมงาน N&M18 TRANSPORT ใช้รถเข็นลำเลียงของย้ายคอนโดฝั่งธนบุรี-กรุงเทพฯ',
  },
  {
    href: '/blog/pet-transport-bangkok-chonburi-rayong',
    title: 'รถรับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi กรุงเทพ–ชลบุรี–ระยอง ปลอดภัยทุกเที่ยว',
    description:
      'มาตรฐานรถตู้ทึบจัดการอุณหภูมิ ไม่ขังกรงบนกระบะ การเตรียมกรงสุนัข-แมวก่อนเดินทาง จุดแวะพักให้น้ำ อัปเดตภาพระหว่างทาง และตารางราคาเริ่มต้น',
    category: 'คู่มือ Pet Taxi ต่างจังหวัด',
    dateLabel: '30 พฤศจิกายน 2569',
    dateTime: '2026-11-30',
    readTime: 'อ่านประมาณ 7 นาที',
    icon: FaPaw,
    imageSrc: '/images/services/nm18-pet-taxi-service.webp',
    imageAlt: 'บริการรถรับส่งสัตว์เลี้ยง Pet Taxi กรุงเทพ ชลบุรี ระยอง',
  },
  {
    href: '/blog/ultimate-moving-guide',
    title: 'คู่มือย้ายบ้าน ย้ายคอนโด และย้ายหอพัก ฉบับครบถ้วน วางแผนขนย้ายปลอดภัย',
    description:
      'ขั้นตอนวางแผนล่วงหน้า Moving Checklist วิธีประเมินปริมาณของ การเลือกขนาดรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ หรือรถ 6 ล้อ และข้อควรรู้เรื่องนิติบุคคล',
    category: 'คู่มือขนย้าย',
    dateLabel: '12 มิถุนายน 2569',
    dateTime: '2026-06-12',
    readTime: 'อ่านประมาณ 6 นาที',
    icon: FaBoxOpen,
    imageSrc: '/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp',
    imageAlt: 'จัดเรียงกล่องและเฟอร์นิเจอร์ในรถกระบะตู้ทึบกันฝน N&M18 TRANSPORT',
  },
  {
    href: '/blog/packing-fragile-items',
    title: 'วิธีแพ็คของแตกง่ายก่อนขนย้าย ให้ปลอดภัยและลดความเสียหาย',
    description:
      'เทคนิคเลือกกล่องลูกฟูก 5 ชั้น วิธีห่อแก้วน้ำ จานชามเซรามิก ทีวีจอแบน การติดป้ายเตือน และการจัดวางกล่องบนรถตู้ทึบอย่างถูกวิธี',
    category: 'เทคนิคการแพ็ค',
    dateLabel: '12 มิถุนายน 2569',
    dateTime: '2026-06-12',
    readTime: 'อ่านประมาณ 5 นาที',
    icon: FaShieldHalved,
    imageSrc: '/images/portfolio/S__2531422.webp',
    imageAlt: 'การห่อฟิล์มกันรอยและผ้าห่มกันกระแทกสำหรับเฟอร์นิเจอร์และเครื่องใช้ไฟฟ้า',
  },
] as const;

export default function BlogHubPage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      type: 'CollectionPage',
      image: OG_IMAGE,
    }),
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'บทความและคู่มือขนย้าย', item: PAGE_PATH },
    ]),
    {
      '@type': 'ItemList',
      '@id': `${absoluteUrl(PAGE_PATH)}#article-list`,
      name: 'บทความและคู่มือขนย้ายของ N&M18 TRANSPORT',
      numberOfItems: ARTICLES.length,
      itemListElement: ARTICLES.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'BlogPosting',
          url: absoluteUrl(article.href),
          headline: article.title,
          datePublished: article.dateTime,
          author: { '@id': ORGANIZATION_ID },
          publisher: { '@id': ORGANIZATION_ID },
          isPartOf: { '@id': WEBSITE_ID },
        },
      })),
    },
  ]);

  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden pb-24 text-slate-200">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id="blog-hub-jsonld" data={graph} />

      {/* HERO */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li aria-current="page" className="font-medium text-orange-lava">
                บทความและคู่มือขนย้าย
              </li>
            </ol>
          </nav>

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-lava/25 bg-orange-lava/10 px-4 py-1.5 text-xs font-semibold text-orange-lava sm:text-sm">
            <FaBookOpen aria-hidden="true" />
            <span>บทความและคู่มือจากทีมงานจริง · {ARTICLES.length} คู่มือ</span>
          </span>

          <h1 className="mb-5 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
            บทความและคู่มือ{' '}
            <span className="text-orange-lava">วางแผนขนย้าย &amp; Pet Taxi</span>
          </h1>

          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            รวมแนวทางเตรียมตัวก่อนวันขนย้ายจริง ทั้งการจองลิฟต์คอนโด วิธีแพ็คของแตกง่าย
            การเลือกขนาดรถกระบะตู้ทึบ ไปจนถึงการพาสัตว์เลี้ยงเดินทางข้ามจังหวัดอย่างปลอดภัย
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              aria-label={`โทรสอบถามคิวรถ ${SITE.phoneDisplay}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-7 py-3.5 text-sm font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02]"
            >
              <FaPhoneVolume aria-hidden="true" />
              <span>โทร {SITE.phoneDisplay} ({SITE.contactName})</span>
            </a>
            <a
              href={SITE.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`แชท LINE ${SITE.lineId} ประเมินราคาฟรี`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-line-green px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#05a84a]"
            >
              <FaLine aria-hidden="true" className="text-lg" />
              <span>แชท LINE {SITE.lineId}</span>
            </a>
          </div>
        </Container>
      </section>
      <div className="nm-divider-glow" aria-hidden="true" />

      {/* ARTICLE LIST */}
      <section className="py-14">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ARTICLES.map((article) => {
              const Icon = article.icon;
              return (
                <Link
                  key={article.href}
                  href={article.href}
                  className="nm-editorial-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-lava/50"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900 border-b border-white/10">
                      <Image
                        src={article.imageSrc}
                        alt={article.imageAlt}
                        fill
                        loading="lazy"
                        quality={75}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 pb-0">
                      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-lava/25 bg-orange-lava/10 px-3 py-1 text-xs font-semibold text-orange-lava">
                          <Icon aria-hidden="true" className="text-xs" />
                          {article.category}
                        </span>
                        <span className="text-xs text-slate-400">
                          <time dateTime={article.dateTime}>{article.dateLabel}</time> · {article.readTime}
                        </span>
                      </div>

                      <h2 className="mb-2.5 text-lg font-bold leading-snug text-white transition-colors group-hover:text-orange-lava sm:text-xl">
                        {article.title}
                      </h2>

                      <p className="text-sm leading-relaxed text-slate-300">
                        {article.description}
                      </p>
                    </div>
                  </div>

                  <span className="mt-5 px-6 pb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-lava">
                    อ่านคู่มือฉบับเต็ม
                    <FaArrowRight
                      aria-hidden="true"
                      className="text-xs transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div>
              <p className="text-base font-bold text-white">พร้อมเช็คราคาหรือจองคิวรถแล้วหรือยัง?</p>
              <p className="text-sm text-slate-400">
                ดูบริการหลักหรือพื้นที่ให้บริการทั้งหมดทั้ง 29 เขต/อำเภอ และ 21 เส้นทางต่างจังหวัด
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-sm">
              <Link
                href="/service/moving"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
              >
                ย้ายบ้าน/คอนโด
              </Link>
              <Link
                href="/service/pets"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
              >
                Pet Taxi
              </Link>
              <Link
                href="/area"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
              >
                พื้นที่ให้บริการ
              </Link>
              <Link
                href="/route"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
              >
                เส้นทางต่างจังหวัด
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
