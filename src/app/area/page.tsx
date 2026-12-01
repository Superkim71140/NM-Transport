import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { ServiceHighlightBanner } from '@/components/home/ServiceHighlightBanner';
import {
  FaMapLocationDot,
  FaArrowRight,
  FaLocationDot,
  FaPhone,
  FaLine,
  FaCircleCheck,
} from 'react-icons/fa6';
import { AREA_ZONES } from '@/data/zones';
import { DIRECTORY_GROUPS, EXPECTED, SERVICE_AREAS_MASTER } from '@/data/service-areas-master';
import { SITE, absoluteUrl } from '@/data/site-config';
import { buildBreadcrumbList, buildGraph, buildWebPageNode } from '@/lib/schema';

const PAGE_PATH = '/area';
const PAGE_TITLE =
  'พื้นที่ให้บริการ 29 เขต/อำเภอ 159 แขวง/ตำบล ฝั่งธนบุรี กรุงเทพฯ ปริมณฑล ตะวันออก';
const PAGE_DESCRIPTION = `N&M18 TRANSPORT ให้บริการรถกระบะตู้ทึบรับจ้าง ครอบคลุม ${EXPECTED.districts} เขต/อำเภอ และ ${EXPECTED.subDistricts} แขวง/ตำบล ทั้งฝั่งธนบุรี กรุงเทพฯ ตอนเหนือ ปทุมธานี นนทบุรี ชลบุรี และระยอง เริ่มต้น ${SITE.startingPriceThb.toLocaleString('th-TH')} บาท โทร ${SITE.phoneDisplay}`;

export const metadata: Metadata = {
  title: 'พื้นที่ให้บริการ 29 เขต/อำเภอ ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี ชลบุรี ระยอง',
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
    type: 'website',
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: 'พื้นที่ให้บริการ N&M18 TRANSPORT',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(SITE.ogImage)],
  },
};

export default function AreaHubPage() {
  const zoneEntries = Object.entries(AREA_ZONES);

  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      type: 'CollectionPage',
    }),
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'พื้นที่ให้บริการ', item: PAGE_PATH },
    ]),
    {
      '@type': 'ItemList',
      '@id': `${absoluteUrl(PAGE_PATH)}#district-list`,
      name: 'รายชื่อเขตและอำเภอที่ให้บริการ',
      numberOfItems: SERVICE_AREAS_MASTER.length,
      itemListElement: SERVICE_AREAS_MASTER.map((district, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${district.thaiName} (${district.province})`,
        url: absoluteUrl(`/location/${district.slug}`),
      })),
    },
  ]);

  return (
    <main className="min-h-screen bg-[#050a14] pb-24 text-slate-200">
      <JsonLd id="area-hub-jsonld" data={graph} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-orange-lava/15 blur-3xl"
        />
        <Container className="relative z-10 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-lava/25 bg-orange-lava/10 px-4 py-1.5 text-xs font-semibold text-orange-lava sm:text-sm">
            <FaMapLocationDot aria-hidden="true" />
            <span>Service Areas · {EXPECTED.districts} เขต/อำเภอ · {EXPECTED.subDistricts} แขวง/ตำบล</span>
          </span>

          <h1 className="mx-auto mb-5 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
            พื้นที่ให้บริการรถรับจ้าง{' '}
            <span className="text-orange-lava">N&amp;M18 TRANSPORT</span>
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            เราให้บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก และรับส่งสัตว์เลี้ยง
            ครอบคลุม {EXPECTED.districts} เขต/อำเภอ รวม {EXPECTED.subDistricts} แขวง/ตำบล
            ในพื้นที่ฝั่งธนบุรี กรุงเทพฯ ตอนเหนือ ปทุมธานี นนทบุรี ชลบุรี และระยอง
            พร้อมเส้นทางต่างจังหวัดทั่วประเทศ เริ่มต้น {SITE.startingPriceThb.toLocaleString('th-TH')} บาท
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              aria-label={`โทรจองรถ N&M18 TRANSPORT ${SITE.phoneDisplay}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-7 py-3.5 text-sm font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <FaPhone aria-hidden="true" />
              <span>โทร {SITE.phoneDisplay}</span>
            </a>
            <a
              href={SITE.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`แชท LINE ${SITE.lineId} ประเมินราคาฟรี`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-line-green px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#05a84a] sm:w-auto"
            >
              <FaLine aria-hidden="true" className="text-lg" />
              <span>แชท LINE {SITE.lineId}</span>
            </a>
          </div>
        </Container>
      </section>

      {/* ZONE HUBS */}
      <section className="border-b border-white/5 py-14">
        <Container>
          <h2 className="mb-3 text-2xl font-extrabold text-white sm:text-3xl">
            เลือกฮับพื้นที่ให้บริการ ({zoneEntries.length} ฮับ)
          </h2>
          <p className="mb-8 max-w-3xl text-sm text-slate-400">
            แต่ละฮับรวมเขต/อำเภอที่อยู่ใกล้กัน พร้อมข้อมูลเส้นทาง จุดจอด และคำถามที่พบบ่อยของโซนนั้น
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {zoneEntries.map(([slug, zone]) => (
              <Link
                key={slug}
                href={`/area/${slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0f1c38]/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-lava/50 hover:bg-[#101d36]"
              >
                <div>
                  <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-white group-hover:text-orange-lava">
                    <FaLocationDot aria-hidden="true" className="text-orange-lava" />
                    {zone.displayName}
                  </h3>
                  <p className="mb-3 text-xs leading-relaxed text-slate-400">
                    {zone.heroTagline}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    ครอบคลุม: {zone.supportedDistrictsSummary.slice(0, 5).join(' · ')}
                    {zone.supportedDistrictsSummary.length > 5 ? ' …' : ''}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-lava">
                  ดูรายละเอียดฮับนี้
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-[10px] transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* DISTRICT DIRECTORY — 29 spokes, grouped */}
      <section className="py-14">
        <Container>
          <h2 className="mb-3 text-2xl font-extrabold text-white sm:text-3xl">
            เขต/อำเภอที่ให้บริการทั้งหมด ({EXPECTED.districts} พื้นที่)
          </h2>
          <p className="mb-10 max-w-3xl text-sm text-slate-400">
            เลือกเขตหรืออำเภอเพื่อดูรายชื่อแขวง/ตำบลที่ให้บริการ ถนนสายหลัก จุดสังเกต
            และคำถามที่พบบ่อยของพื้นที่นั้น — ไม่มีหน้าซ้ำหรือหน้าเฉพาะแขวง
          </p>

          <div className="space-y-10">
            {DIRECTORY_GROUPS.map((group) => (
              <div key={group.key}>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="text-lg font-bold text-white">{group.label}</h3>
                  <p className="text-xs text-slate-500">
                    {group.districts.length} เขต/อำเภอ · {group.subDistrictCount} แขวง/ตำบล
                  </p>
                </div>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {group.districts.map((district) => (
                    <li key={district.slug}>
                      <Link
                        href={`/location/${district.slug}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition-colors hover:border-orange-lava/50 hover:text-orange-lava"
                      >
                        <span className="font-medium text-white">
                          {district.thaiName}
                          <span className="ml-2 text-[11px] font-normal text-slate-500">
                            {district.province}
                          </span>
                        </span>
                        <span className="shrink-0 text-[11px] text-slate-400">
                          {district.subDistricts.length} {district.subDistrictLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* HIGHLIGHT BANNER */}
      <section className="pb-6">
        <Container>
          <ServiceHighlightBanner
            compact
            locationText="ครอบคลุม 29 เขต/อำเภอ 159 แขวง/ตำบล ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และทั่วไทย 24 ชม."
          />
        </Container>
      </section>

      {/* TRUST / CTA */}
      <section className="pb-8">
        <Container>
          <div className="rounded-3xl border border-orange-lava/25 bg-gradient-to-br from-[#0f1c38] to-[#050a14] p-6 text-center sm:p-10">
            <h2 className="mb-4 text-xl font-extrabold text-white sm:text-2xl">
              ไม่พบพื้นที่ของคุณ? เราวิ่งทั่วไทย
            </h2>
            <ul className="mx-auto mb-6 grid max-w-2xl grid-cols-1 gap-2 text-left text-sm text-slate-300 sm:grid-cols-2">
              <li className="flex items-start gap-2">
                <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                เส้นทางต่างจังหวัดทั่วประเทศ (เหนือ อีสาน ใต้ ตะวันออก)
              </li>
              <li className="flex items-start gap-2">
                <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                เชียงใหม่ เชียงราย ขอนแก่น ภูเก็ต หัวหิน และอื่น ๆ
              </li>
              <li className="flex items-start gap-2">
                <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                สมุทรปราการ สมุทรสาคร และปริมณฑลรอบกรุง
              </li>
              <li className="flex items-start gap-2">
                <FaCircleCheck aria-hidden="true" className="mt-1 text-[12px] text-line-green" />
                บริการ 24 ชั่วโมง ประเมินราคาฟรีก่อนตัดสินใจ
              </li>
            </ul>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/route"
                className="inline-flex items-center gap-2 rounded-full border border-orange-lava/40 bg-orange-lava/10 px-6 py-3 text-sm font-bold text-orange-lava transition-colors hover:bg-orange-lava hover:text-white"
              >
                <FaArrowRight aria-hidden="true" className="text-xs" />
                ดูเส้นทางต่างจังหวัดทั้งหมด
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-orange-lava px-6 py-3 text-sm font-bold text-white shadow-neon-orange"
              >
                <FaPhone aria-hidden="true" />
                โทร {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
