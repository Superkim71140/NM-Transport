import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPhoneVolume, FaLine, FaImages, FaArrowRight } from 'react-icons/fa6';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  PORTFOLIO_CATEGORY_LABELS,
  portfolioItems,
  type PortfolioCategory,
} from '@/data/portfolio';
import { ORGANIZATION_ID, SITE, absoluteUrl } from '@/data/site-config';
import { buildBreadcrumbList, buildGraph, buildWebPageNode } from '@/lib/schema';

const PAGE_PATH = '/works';
const OG_IMAGE = '/images/portfolio/nm18-team-trolley-house-moving-loading.webp';
const PAGE_TITLE = 'ผลงานการขนย้ายจริง รถกระบะตู้ทึบรับจ้าง';
const PAGE_DESCRIPTION = `รวมภาพผลงานการขนย้ายจริง ${portfolioItems.length} งาน ย้ายบ้าน ย้ายคอนโด เข้าซอยแคบ ขนส่งมอเตอร์ไซค์ เวสป้า รถพ่วงข้าง สัตว์เลี้ยง และสินค้าโรงงาน โดย ${SITE.name} โทร ${SITE.phoneDisplay}`;

const CATEGORY_ORDER: PortfolioCategory[] = ['moving', 'moto', 'provincial', 'special'];

export const metadata: Metadata = {
  // No brand in the string — layout.tsx template appends "| N&M18 TRANSPORT".
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: absoluteUrl(PAGE_PATH),
  },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE.name}`,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      {
        url: absoluteUrl(OG_IMAGE),
        width: 1000,
        height: 750,
        alt: `ภาพผลงานการขนย้ายจริง ${SITE.name}`,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | ${SITE.name}`,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
};

export default function WorksPage() {
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    label: PORTFOLIO_CATEGORY_LABELS[category],
    items: portfolioItems.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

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
      { name: 'ผลงานที่ผ่านมา', item: PAGE_PATH },
    ]),
    {
      '@type': 'ImageGallery',
      '@id': `${absoluteUrl(PAGE_PATH)}#gallery`,
      name: `ผลงาน ${SITE.name}`,
      description: PAGE_DESCRIPTION,
      url: absoluteUrl(PAGE_PATH),
      provider: { '@id': ORGANIZATION_ID },
      hasPart: portfolioItems.map((item) => ({
        '@type': 'ImageObject',
        url: absoluteUrl(item.imgSrc),
        contentUrl: absoluteUrl(item.imgSrc),
        name: item.title,
        caption: item.imgAlt,
        description: item.desc,
        width: item.width,
        height: item.height,
        thumbnailUrl: absoluteUrl(item.imgSrc),
        creator: { '@id': ORGANIZATION_ID },
      })),
    },
  ]);

  return (
    <main className="min-h-screen bg-[#050a14] pb-24 text-slate-200">
      <JsonLd id="works-gallery-jsonld" data={graph} />

      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] w-full items-center justify-center overflow-hidden border-b border-orange-lava/20 md:min-h-[420px]">
        <div className="absolute inset-0 z-0 bg-slate-900">
          <Image
            src="/images/portfolio/nm18-team-trolley-house-moving-loading.webp"
            alt="ผลงานการขนย้ายจริง รถกระบะตู้ทึบ N&M18 TRANSPORT"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#070b14]/85 via-[#070b14]/75 to-[#070b14]/95 backdrop-blur-[1px]" />

        <Container className="relative z-20 py-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-lava/25 bg-orange-lava/10 px-4 py-1.5 text-xs font-semibold text-orange-lava sm:text-sm">
            <FaImages aria-hidden="true" />
            <span>คลังผลงานจริง {portfolioItems.length} รายการ</span>
          </span>
          <h1 className="mb-4 bg-gradient-to-r from-white to-[#FF4500] bg-clip-text text-[1.8rem] font-bold leading-[1.3] text-transparent md:text-[3rem]">
            ผลงานที่ผ่านมา
          </h1>
          <p className="mx-auto max-w-2xl text-base text-[#B0B8C4] md:text-lg">
            ภาพจริงจากหน้างาน ลูกค้าจริง ครอบคลุมงานย้ายบ้าน เข้าซอยแคบ ขนส่งมอเตอร์ไซค์ รถพ่วงข้าง
            เวสป้า และงานเหมาต่างจังหวัด
          </p>

          {/* Category anchor jump pills */}
          <nav
            aria-label="หมวดหมู่ผลงาน"
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            {grouped.map((group) => (
              <a
                key={group.category}
                href={`#${group.category}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava sm:text-sm"
              >
                {group.label} ({group.items.length})
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <section className="py-14">
        <Container className="max-w-[1200px]">
          <div className="space-y-16">
            {grouped.map((group) => (
              <section key={group.category} id={group.category} className="scroll-mt-24">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h2 className="text-xl font-bold text-white sm:text-2xl">{group.label}</h2>
                  <span className="text-xs font-semibold text-orange-lava sm:text-sm">
                    {group.items.length} ผลงาน
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <figure
                      key={item.id}
                      className="group relative m-0 flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[rgba(15,28,56,0.7)] shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-lava hover:shadow-[0_15px_40px_rgba(255,69,0,0.2)]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                        <Image
                          src={item.imgSrc}
                          alt={item.imgAlt}
                          title={item.imgTitle}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[45%] w-full bg-gradient-to-t from-[#0f1c38] to-transparent opacity-85" />
                      </div>
                      <figcaption className="relative z-20 -mt-6 flex flex-grow flex-col p-5 md:p-6">
                        <div className="mb-3">
                          <span className="inline-block rounded-full border border-orange-lava bg-black/60 px-3.5 py-1 text-xs font-semibold text-orange-lava shadow-[0_0_10px_rgba(255,69,0,0.2)] backdrop-blur-sm">
                            {item.tagText}
                          </span>
                        </div>
                        <h3 className="mb-2 text-lg font-bold leading-snug text-white md:text-xl">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-300">{item.desc}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-16 rounded-[20px] border border-white/10 bg-[rgba(15,28,56,0.4)] p-6 md:p-10">
            <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
              ผลงานรถรับจ้างคุณภาพจาก {SITE.name}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#B0B8C4]">
              <p>
                รวมภาพผลงานจริงจากบริการของเรา ไม่ว่าจะเป็น <strong>รถกระบะรับจ้าง 4 ล้อ</strong>{' '}
                <strong>ย้ายบ้าน ย้ายคอนโด</strong> <strong>ขนส่งมอเตอร์ไซค์ เวสป้า รถพ่วงข้าง</strong>{' '}
                หรือ <strong>ขนส่งสินค้าโรงงาน</strong> ข้ามจังหวัด เราใส่ใจทุกขั้นตอนตั้งแต่การแพ็คสินค้า
                การยกขึ้นรถ และการจัดเรียงภายในตู้ทึบอย่างเป็นระเบียบ
              </p>
              <p>
                นอกจากนี้เรายังมีบริการ{' '}
                <Link href="/service/moving" className="font-semibold text-orange-lava hover:underline">
                  ย้ายบ้านและคอนโด
                </Link>
                ,{' '}
                <Link href="/service/moto" className="font-semibold text-orange-lava hover:underline">
                  ขนส่งมอเตอร์ไซค์และรถพ่วงข้าง
                </Link>{' '}
                และ{' '}
                <Link href="/service/pets" className="font-semibold text-orange-lava hover:underline">
                  รับส่งสัตว์เลี้ยง Pet Taxi
                </Link>{' '}
                พร้อมให้บริการตลอด 24 ชั่วโมง
              </p>
            </div>
          </div>

          <div className="relative mt-12 flex flex-col items-center gap-6 overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[rgba(15,28,56,0.9)] to-[rgba(5,10,20,0.95)] p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] md:flex-row md:gap-12 md:p-12 md:text-left">
            <div className="pointer-events-none absolute -right-[10%] -top-[50%] h-[300px] w-[300px] bg-orange-lava opacity-20 blur-[150px]" />

            <div className="relative mx-auto h-[140px] w-[140px] flex-shrink-0 rounded-full border-4 border-[#0f1c38] bg-slate-900 shadow-[0_0_30px_rgba(255,69,0,0.4)] outline outline-[3px] outline-orange-lava md:mx-0 md:h-[180px] md:w-[180px]">
              <Image
                src="/images/portfolio/S__17556285.webp"
                alt={`ทีมงาน ${SITE.name}`}
                title={`ทีมงานคุณภาพ ${SITE.name}`}
                fill
                loading="lazy"
                sizes="180px"
                className="rounded-full object-cover"
              />
            </div>

            <div className="relative z-10 flex-grow">
              <h3 className="mb-3 text-2xl font-bold text-white md:text-3xl">
                บริการด้วยรอยยิ้ม เป็นกันเอง
              </h3>
              <p className="mb-6 text-base text-[#B0B8C4] md:text-lg">
                {SITE.name} เน้นบริการที่สุภาพ จริงใจ และราคาเป็นมิตร ประเมินตามจริงก่อนเริ่มงาน
                ดูแลสินค้าของท่านเหมือนเป็นของคนในครอบครัว
              </p>
              <div className="flex flex-wrap justify-center gap-4 md:justify-start">
                <a
                  href={SITE.phoneHref}
                  aria-label={`โทรปรึกษาฟรี ${SITE.phoneDisplay}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-lava px-7 py-3 text-base font-semibold text-white shadow-neon-orange transition-all hover:bg-orange-glow"
                >
                  <FaPhoneVolume aria-hidden="true" className="h-[1em] w-[1em] shrink-0" />
                  <span>โทรปรึกษาฟรี ({SITE.contactName})</span>
                </a>
                <a
                  href={SITE.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`แชท LINE ${SITE.lineId}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-line-green px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#05a84a]"
                >
                  <FaLine aria-hidden="true" className="text-lg" />
                  <span>แชท LINE {SITE.lineId}</span>
                </a>
                <Link
                  href="/route"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
                >
                  <span>ดูเส้นทางต่างจังหวัด</span>
                  <FaArrowRight aria-hidden="true" className="text-xs" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
