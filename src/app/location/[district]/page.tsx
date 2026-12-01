import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import {
  FaTruckPickup,
  FaTruckFront,
  FaPhone,
  FaLine,
  FaLocationDot,
  FaRoad,
  FaBoxOpen,
  FaPaw,
  FaCircleCheck,
  FaArrowRight,
  FaMapLocationDot,
  FaRoute,
  FaCircleQuestion,
} from 'react-icons/fa6';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { AreaVisualServices } from '@/components/sections/AreaVisualServices';
import { ServiceHighlightBanner } from '@/components/home/ServiceHighlightBanner';
import { QuickQuoteBuilder } from '@/components/conversion/QuickQuoteBuilder';
import {
  LOCATIONS,
  QUOTE_CHECKLIST,
  getCoreDistrict,
  getLocationRecord,
  isAlias,
  zoneSlugForLocation,
} from '@/data/locations';
import { getSiblingDistricts, type DistrictArea } from '@/data/service-areas-master';
import { SITE, absoluteUrl } from '@/data/site-config';
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildPriceOffer,
  buildServiceNode,
  buildWebPageNode,
} from '@/lib/schema';

type Props = {
  params: {
    district: string;
  };
};

const ZONE_HUB_LABEL: Record<string, string> = {
  thonburi: 'ฝั่งธนบุรี (15 เขต)',
  'bangkok-north': 'กรุงเทพฯ ตอนเหนือ (4 เขต)',
  'bangkok-inner': 'กรุงเทพฯ ชั้นใน',
  perimeter: 'ปริมณฑล',
  chiangmai: 'เชียงใหม่',
  chiangrai: 'เชียงราย',
  'pathum-thani': 'ปทุมธานี (3 อำเภอ)',
  nonthaburi: 'นนทบุรี (2 อำเภอ)',
  chonburi: 'ชลบุรี (3 อำเภอ)',
  rayong: 'ระยอง (2 อำเภอ)',
};

// 1. Static pre-rendering for every registered slug (legacy + core + aliases)
export async function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ district: loc.slug }));
}

// 2. Metadata — no duplicated brand (layout.tsx appends "| N&M18 TRANSPORT")
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = getLocationRecord(params.district);
  if (!location) return {};

  const core = getCoreDistrict(location.slug);
  const hasCoreOrMaster = Boolean(core) || Boolean(location.masterSlug);
  const isAliasPage = isAlias(location);
  const isDraft = location.status === 'pending_verification';
  const canonicalPath = isAliasPage
    ? `/location/${location.canonicalSlug}`
    : `/location/${location.slug}`;

  const title = core
    ? core.slug === 'ramintra'
      ? 'รถรับจ้างขนของ รามอินทรา ย้ายบ้าน ย้ายคอนโด เริ่ม 1,000.-'
      : `รถรับจ้างขนของ ${core.thaiName} ย้ายบ้าน ย้ายคอนโด เริ่ม 1,000.-`
    : `รถรับจ้างขนของ ${location.thaiName} ย้ายบ้าน ย้ายหอพัก ${location.zone}`;

  const description = core
    ? `บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ใน${core.thaiName} (${core.province}) พร้อมคนยกของ ครอบคลุม ${core.subDistricts.length} ${core.subDistrictLabel} ราคาเริ่มต้น 1,000 บาท ประเมินฟรี โทร ${SITE.phoneDisplay}`
    : `บริการรถรับจ้างขนของ ${location.thaiName} รถกระบะตู้ทึบ รถ 4 ล้อใหญ่ ย้ายบ้าน ย้ายคอนโด ย้ายหอพัก พร้อมคนยกของ ราคาชัดเจน ประเมินฟรี โทร ${SITE.phoneDisplay}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots:
      isAliasPage || isDraft || !hasCoreOrMaster
        ? {
            index: false,
            follow: true,
          }
        : undefined,
    openGraph: {
      title,
      description,
      url: absoluteUrl(canonicalPath),
      siteName: SITE.name,
      locale: SITE.locale,
      type: 'website',
      images: [
        {
          url: absoluteUrl(SITE.ogImage),
          width: SITE.ogImageWidth,
          height: SITE.ogImageHeight,
          alt: `บริการรถรับจ้างขนของ ${location.thaiName} N&M18 TRANSPORT`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteUrl(SITE.ogImage)],
    },
  };
}

/** Section heading shared by core + legacy layouts. */
function SectionHeading({
  id,
  children,
  icon,
}: {
  id?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="mb-4 flex items-start gap-2.5 text-xl font-bold leading-snug text-white sm:text-2xl"
    >
      {icon ? <span className="mt-1 shrink-0 text-orange-lava">{icon}</span> : null}
      <span>{children}</span>
    </h2>
  );
}

function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-orange-lava/25 bg-orange-lava/[0.08] px-3 py-1.5 text-sm text-slate-200"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
          <FaCircleCheck
            aria-hidden="true"
            className="mt-1 shrink-0 text-[13px] text-line-green"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Renders the deep, verified content for the 29 core districts. */
function CoreDistrictContent({ district }: { district: DistrictArea }) {
  const zoneSlug = district.zoneSlug;
  const siblings = getSiblingDistricts(district.slug, 4);
  const subDistrictLabel = district.subDistrictLabel;

  return (
    <>
      {/* Exact sub-district coverage */}
      <section className="mb-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <SectionHeading icon={<FaLocationDot aria-hidden="true" />}>
          {subDistrictLabel}ที่ให้บริการใน{district.thaiName} ({district.subDistricts.length} {subDistrictLabel})
        </SectionHeading>
        <ChipList items={district.subDistricts.map((name) => `${subDistrictLabel}${name}`)} />
        <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
          {district.geoNotes.map((note) => (
            <p key={note} className="text-sm leading-relaxed text-slate-400">
              {note}
            </p>
          ))}
        </div>
      </section>

      {/* Roads + landmarks */}
      <section className="mb-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <SectionHeading icon={<FaRoad aria-hidden="true" />}>เส้นทางและถนนหลัก</SectionHeading>
          <BulletList items={district.roads} />
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <SectionHeading icon={<FaMapLocationDot aria-hidden="true" />}>จุดสังเกตและย่านสำคัญ</SectionHeading>
          <BulletList items={district.landmarks} />
        </div>
      </section>

      {/* Scenarios */}
      <section className="mb-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <SectionHeading icon={<FaBoxOpen aria-hidden="true" />}>งานขนย้ายที่พบบ่อย</SectionHeading>
          <BulletList items={district.movingScenarios} />
          <Link
            href="/service/moving"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-lava hover:underline"
          >
            ดูบริการย้ายบ้าน/คอนโด <FaArrowRight aria-hidden="true" className="text-[11px]" />
          </Link>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <SectionHeading icon={<FaPaw aria-hidden="true" />}>งานรับส่งสัตว์เลี้ยง</SectionHeading>
          <BulletList items={district.petScenarios} />
          <Link
            href="/service/pets"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-lava hover:underline"
          >
            ดูบริการ Pet Taxi <FaArrowRight aria-hidden="true" className="text-[11px]" />
          </Link>
        </div>
      </section>

      {/* Access constraints — the honesty section that prevents bad reviews */}
      <section className="mb-10 rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-5 sm:p-6">
        <SectionHeading icon={<FaTruckPickup aria-hidden="true" />}>
          ข้อควรรู้ก่อนจองรถในพื้นที่{district.thaiName}
        </SectionHeading>
        <BulletList items={district.accessNotes} />
      </section>

      {/* Quote checklist */}
      <section className="mb-10">
        <SectionHeading icon={<FaCircleCheck aria-hidden="true" />}>
          ข้อมูลที่ต้องเตรียมเพื่อประเมินราคา
        </SectionHeading>
        <ol className="grid gap-3 sm:grid-cols-2">
          {QUOTE_CHECKLIST.map((item, index) => (
            <li
              key={item.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className="mb-1 flex items-center gap-2 text-sm font-bold text-white">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-lava text-[11px] font-black text-white">
                  {index + 1}
                </span>
                {item.title}
              </p>
              <p className="text-xs leading-relaxed text-slate-400">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Visual Trust & Conversion Banner */}
      <ServiceHighlightBanner areaName={district.thaiName} compact />

      {/* Pre-filled Quick Quote Builder */}
      <section className="mb-10" id="quick-quote">
        <QuickQuoteBuilder
          defaultService="ย้ายบ้าน"
          defaultOrigin={`${district.thaiName} (${district.province})`}
          title={`เช็คราคารถรับจ้าง ${district.thaiName} ไวใน 3 ขั้นตอน`}
          intro={`เลือกประเภทงานและปลายทาง ระบบจะใส่ต้นทาง ${district.thaiName} (${district.province}) ให้อัตโนมัติ พร้อมส่ง LINE ประเมินราคาทันที`}
        />
      </section>

      {/* Localised FAQ */}
      <section className="mb-10" id="faq">
        <SectionHeading icon={<FaCircleQuestion aria-hidden="true" />}>
          คำถามที่พบบ่อย — รถรับจ้าง{district.thaiName}
        </SectionHeading>
        <div className="space-y-3">
          {district.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-white/10 bg-white/[0.03] open:border-orange-lava/30"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 text-sm font-semibold text-white">
                <span>{faq.question}</span>
                <span className="mt-0.5 shrink-0 text-orange-lava transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="border-t border-white/10 px-4 py-3 text-sm leading-relaxed text-slate-300">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Internal link hub */}
      <section className="mb-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <SectionHeading icon={<FaRoute aria-hidden="true" />}>พื้นที่และบริการที่เกี่ยวข้อง</SectionHeading>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          ฮับพื้นที่แม่
        </p>
        <div className="mb-5 flex flex-wrap gap-2">
          <Link
            href={`/area/${zoneSlug}`}
            className="rounded-lg border border-orange-lava/30 bg-orange-lava/10 px-3.5 py-2 text-sm font-semibold text-orange-lava transition-colors hover:bg-orange-lava hover:text-white"
          >
            พื้นที่ให้บริการ{ZONE_HUB_LABEL[zoneSlug] ?? district.province}
          </Link>
          <Link
            href="/area"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            พื้นที่ให้บริการทั้งหมด (29 เขต/อำเภอ)
          </Link>
        </div>

        {siblings.length > 0 && (
          <>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              เขต/อำเภอใกล้เคียงในโซนเดียวกัน
            </p>
            <div className="mb-5 flex flex-wrap gap-2">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.slug}
                  href={`/location/${sibling.slug}`}
                  className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
                >
                  รถรับจ้าง {sibling.thaiName}
                </Link>
              ))}
            </div>
          </>
        )}

        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          บริการที่เกี่ยวข้อง
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/service/moving"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            บริการย้ายบ้าน/คอนโด
          </Link>
          <Link
            href="/service/pets"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            รับส่งสัตว์เลี้ยง Pet Taxi
          </Link>
          <Link
            href="/service/moto"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            ขนส่งมอเตอร์ไซค์
          </Link>
          <Link
            href="/route"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            เส้นทางต่างจังหวัด
          </Link>
        </div>
      </section>
    </>
  );
}

/** Lighter page for legacy corridor slugs — enriched with parent masterSlug data when available. */
function LegacyLocationContent({
  thaiName,
  zone,
  zoneSlug,
  keywords,
  parentDistrict,
}: {
  thaiName: string;
  zone: string;
  zoneSlug: string;
  keywords: string[];
  parentDistrict?: DistrictArea;
}) {
  return (
    <>
      {parentDistrict && (
        <section className="mb-10 rounded-2xl border border-orange-lava/30 bg-gradient-to-br from-orange-lava/15 via-[#0f1c38] to-[#050a14] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-lava">
                เขตหลักที่รับผิดชอบพื้นที่{thaiName}
              </p>
              <h2 className="text-lg font-bold text-white sm:text-xl">
                รถรับจ้าง{parentDistrict.thaiName} ({parentDistrict.subDistricts.length} {parentDistrict.subDistrictLabel})
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                ดูรายชื่อ{parentDistrict.subDistrictLabel}ทั้งหมด จุดสังเกต และข้อมูลการขนย้ายใน{parentDistrict.thaiName}
              </p>
            </div>
            <Link
              href={`/location/${parentDistrict.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-lava px-5 py-2.5 text-sm font-bold text-white shadow-neon-orange transition-colors hover:bg-orange-glow"
            >
              <span>ดูหน้าเขต{parentDistrict.thaiName}</span>
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </div>
        </section>
      )}

      <section className="mb-10">
        <SectionHeading icon={<FaBoxOpen aria-hidden="true" />}>
          บริการรถรับจ้างขนของในพื้นที่{thaiName}
        </SectionHeading>
        <p className="mb-4 text-sm leading-relaxed text-slate-300">
          เรารับงานย้ายบ้าน ย้ายคอนโด ย้ายหอพัก และขนส่งของในพื้นที่{thaiName} ({zone})
          ด้วยรถกระบะตู้ทึบและรถ 4 ล้อใหญ่ พร้อมทีมยกของที่คุ้นเคยกับเส้นทางในพื้นที่
          ประเมินราคาตามระยะทางจริงและแจ้งยอดสุทธิก่อนเริ่มงาน
        </p>
        <BulletList items={keywords.map((keyword) => `${keyword} — ดูแลโดยทีมงานมืออาชีพ`)} />
      </section>

      {parentDistrict && (
        <>
          <section className="mb-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <SectionHeading icon={<FaRoad aria-hidden="true" />}>
                เส้นทางและถนนหลัก ({parentDistrict.thaiName})
              </SectionHeading>
              <BulletList items={parentDistrict.roads} />
            </div>
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-5">
              <SectionHeading icon={<FaTruckPickup aria-hidden="true" />}>
                ข้อควรรู้ก่อนจองรถในพื้นที่{thaiName}
              </SectionHeading>
              <BulletList items={parentDistrict.accessNotes} />
            </div>
          </section>

          <ServiceHighlightBanner areaName={thaiName} compact />

          <section className="mb-10" id="faq">
            <SectionHeading icon={<FaCircleQuestion aria-hidden="true" />}>
              คำถามที่พบบ่อย — รถรับจ้าง{thaiName} ({parentDistrict.thaiName})
            </SectionHeading>
            <div className="space-y-3">
              {parentDistrict.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-white/10 bg-white/[0.03] open:border-orange-lava/30"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 text-sm font-semibold text-white">
                    <span>{faq.question}</span>
                    <span className="mt-0.5 shrink-0 text-orange-lava transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="border-t border-white/10 px-4 py-3 text-sm leading-relaxed text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </>
      )}

      {!parentDistrict && <ServiceHighlightBanner areaName={thaiName} compact />}

      <section className="mb-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <SectionHeading icon={<FaLocationDot aria-hidden="true" />}>
          พื้นที่ให้บริการที่เกี่ยวข้อง
        </SectionHeading>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/area/${zoneSlug}`}
            className="rounded-lg border border-orange-lava/30 bg-orange-lava/10 px-3.5 py-2 text-sm font-semibold text-orange-lava transition-colors hover:bg-orange-lava hover:text-white"
          >
            ฮับพื้นที่{ZONE_HUB_LABEL[zoneSlug] ?? zone}
          </Link>
          <Link
            href="/area"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            พื้นที่ให้บริการทั้งหมด
          </Link>
          <Link
            href="/service/moving"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            บริการย้ายบ้าน/คอนโด
          </Link>
          <Link
            href="/service/pets"
            className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            รับส่งสัตว์เลี้ยง
          </Link>
        </div>
      </section>
    </>
  );
}

export default function LocationPage({ params }: Props) {
  const location = getLocationRecord(params.district);
  if (!location) {
    notFound();
  }

  // Alias handling — 308 permanent redirect so any legacy equity consolidates on
  // the canonical slug instead of being treated as a temporary hop.
  if (isAlias(location)) {
    permanentRedirect(`/location/${location.canonicalSlug}`);
  }

  const core = getCoreDistrict(location.slug);
  const parentDistrict = !core && location.masterSlug ? getCoreDistrict(location.masterSlug) : undefined;
  const pageFaqs = core?.faqs ?? parentDistrict?.faqs;
  const zoneSlug = zoneSlugForLocation(location);
  const pagePath = `/location/${location.slug}`;
  const h1 = core
    ? `รถรับจ้างขนของ ${core.thaiName} ย้ายบ้าน ย้ายคอนโด พร้อมคนยกของ`
    : `รถรับจ้างขนของ ${location.thaiName} บริการตลอด 24 ชั่วโมง`;

  const aeoSummary = core
    ? `N&M18 TRANSPORT ให้บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด และขนส่งของใน${core.thaiName} ${core.province} ครอบคลุม ${core.subDistricts.length} ${core.subDistrictLabel} ตามแนว${core.roads[0]} พร้อมทีมยกของ ราคาเริ่มต้น ${SITE.startingPriceThb.toLocaleString('th-TH')} บาท จองคิวได้ตลอด 24 ชั่วโมงที่ ${SITE.phoneDisplay} หรือ LINE ${SITE.lineId}`
    : `N&M18 TRANSPORT ให้บริการรถกระบะตู้ทึบรับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ในพื้นที่${location.thaiName} และเส้นทางเชื่อมต่อ ประเมินราคาตามระยะทางจริง เริ่มต้น ${SITE.startingPriceThb.toLocaleString('th-TH')} บาท โทร ${SITE.phoneDisplay}`;

  const graph = buildGraph([
    buildWebPageNode({
      path: pagePath,
      name: h1,
      description: aeoSummary,
    }),
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'พื้นที่ให้บริการ', item: '/area' },
      { name: ZONE_HUB_LABEL[zoneSlug] ?? core?.province ?? location.zone, item: `/area/${zoneSlug}` },
      { name: core?.thaiName ?? location.thaiName, item: pagePath },
    ]),
    buildServiceNode({
      path: pagePath,
      name: `บริการรถรับจ้างขนของ ${core?.thaiName ?? location.thaiName} - N&M18 TRANSPORT`,
      serviceType: 'Moving and Transport Service',
      description: aeoSummary,
      areaServedNames: core
        ? [core.thaiName, ...core.subDistricts.map((name) => `${core.subDistrictLabel}${name}`)]
        : [location.thaiName, location.zone],
      offer: buildPriceOffer({
        path: pagePath,
        price: location.startingPrice,
        name: `ค่าบริการเริ่มต้นรถรับจ้าง ${core?.thaiName ?? location.thaiName}`,
      }),
    }),
    pageFaqs ? buildFaqPage(pageFaqs, pagePath) : null,
  ]);

  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden pb-24 text-slate-200">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id={`location-${location.slug}-jsonld`} data={graph} />

      <Container className="max-w-[1040px] px-5 pt-10 relative z-10">
        {/* Breadcrumbs */}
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
            <li>
              <Link href="/area" className="transition-colors hover:text-white">
                พื้นที่ให้บริการ
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-600">
              /
            </li>
            <li>
              <Link
                href={`/area/${zoneSlug}`}
                className="transition-colors hover:text-white"
              >
                {ZONE_HUB_LABEL[zoneSlug] ?? location.zone}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-600">
              /
            </li>
            <li aria-current="page" className="font-medium text-orange-lava">
              {core?.thaiName ?? location.thaiName}
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-8 border-b border-white/10 pb-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-orange-lava/30 bg-orange-lava/10 px-3 py-1 text-xs font-semibold text-orange-lava">
                {core ? `${core.kind === 'khet' ? 'เขต' : 'อำเภอ'} · ${core.province}` : location.zone}
              </span>
              {core ? (
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                  {core.subDistricts.length} {core.subDistrictLabel}
                </span>
              ) : null}
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                เริ่มต้น {location.startingPrice.toLocaleString('th-TH')}.-
              </span>
            </div>

            <h1 className="mb-4 text-[1.8rem] font-extrabold leading-tight text-white md:text-[2.4rem]">
              {h1}
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{aeoSummary}</p>
          </header>

          <AreaVisualServices
            areaName={core?.thaiName ?? location.thaiName}
            province={core?.province}
          />

          {core ? (
            <CoreDistrictContent district={core} />
          ) : (
            <LegacyLocationContent
              thaiName={location.thaiName}
              zone={location.zone}
              zoneSlug={zoneSlug}
              keywords={location.keywords}
              parentDistrict={parentDistrict}
            />
          )}

          {/* Vehicle options — same honest framing on every page */}
          <section className="mb-10">
            <SectionHeading icon={<FaTruckFront aria-hidden="true" />}>
              ประเภทรถที่ให้บริการ
            </SectionHeading>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h3 className="mb-1 flex items-center gap-2 font-bold text-orange-lava">
                  <FaTruckPickup aria-hidden="true" /> รถกระบะตู้ทึบ
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  ตู้ทึบสูงประมาณ 2.10 เมตร ปิดมิดชิด กันฝน กันฝุ่น เหมาะกับห้องพัก คอนโด 1 ห้องนอน
                  และของใช้ทั่วไป
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h3 className="mb-1 flex items-center gap-2 font-bold text-orange-lava">
                  <FaTruckFront aria-hidden="true" /> รถ 4 ล้อใหญ่ตู้ทึบ
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  พื้นที่บรรทุกมากกว่า เหมาะกับบ้านเดี่ยว ทาวน์โฮม สำนักงาน และงานที่ต้องขนในรอบเดียว
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <footer className="rounded-2xl border border-orange-lava/30 bg-gradient-to-br from-[#0f1c38] to-[#050a14] p-6 text-center sm:p-8">
            <p className="mb-2 text-lg font-bold text-white">
              ประเมินราคารถรับจ้าง{core?.thaiName ?? location.thaiName} ฟรี
            </p>
            <p className="mb-6 text-sm text-slate-400">
              {SITE.legalName} — แจ้งพิกัดและรูปสิ่งของ ทีมงานตอบกลับพร้อมราคาสุทธิ ไม่มีค่าใช้จ่ายแฝง
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={SITE.phoneHref}
                aria-label={`โทรจองรถรับจ้าง ${core?.thaiName ?? location.thaiName} ${SITE.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-lava px-6 py-3 font-semibold text-white shadow-neon-orange transition-colors hover:bg-orange-glow"
              >
                <FaPhone aria-hidden="true" /> โทร {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`แชท LINE ${SITE.lineId} ประเมินราคารถรับจ้าง ${core?.thaiName ?? location.thaiName}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-line-green px-6 py-3 font-semibold text-white transition-colors hover:bg-[#05a84a]"
              >
                <FaLine aria-hidden="true" /> แชท LINE {SITE.lineId}
              </a>
            </div>
          </footer>
        </article>
      </Container>
    </main>
  );
}
