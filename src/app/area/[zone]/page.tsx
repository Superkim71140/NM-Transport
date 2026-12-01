import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { ServiceHighlightBanner } from '@/components/home/ServiceHighlightBanner';
import { JsonLd } from '@/components/seo/JsonLd';
import { AREA_ZONES, AreaZone } from '@/data/zones';
import { SITE, absoluteUrl } from '@/data/site-config';
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildGraph,
  buildPriceOffer,
  buildServiceNode,
  buildWebPageNode,
} from '@/lib/schema';
import {
  FaPhoneVolume,
  FaLine,
  FaLocationDot,
  FaRoute,
  FaTruckFast,
  FaShieldHalved,
  FaCalculator,
  FaArrowRight,
  FaBoxOpen,
  FaMotorcycle,
  FaCircleCheck,
  FaMapLocationDot,
  FaBuilding,
  FaIndustry,
  FaPaw,
  FaCalendarDays,
  FaChevronDown,
  FaCircleQuestion,
} from 'react-icons/fa6';

interface Props {
  params: {
    zone: string;
  };
}

// 1. Static pre-rendering for all 5 official zone slugs
export async function generateStaticParams() {
  return Object.keys(AREA_ZONES).map((slug) => ({
    zone: slug,
  }));
}

// 2. Strict dynamicParams policy - unknown slugs return a genuine 404
export const dynamicParams = false;

// 3. Dynamic metadata generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const zone = AREA_ZONES[params.zone];
  if (!zone) {
    return {};
  }

  const canonicalPath = `/area/${zone.slug}`;
  const ogImageUrl = absoluteUrl('/images/og/nm18-moving-og-1200x630.jpg');

  return {
    title: {
      // Legacy zone metaTitles already contain the brand; the new operational
      // hubs do not. Append it once so no hub title is ever brand-less or doubled.
      absolute: zone.metaTitle.includes('N&M18')
        ? zone.metaTitle
        : `${zone.metaTitle} | ${SITE.name}`,
    },
    description: zone.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: zone.metaTitle,
      description: zone.ogDescription,
      url: absoluteUrl(canonicalPath),
      siteName: SITE.name,
      images: [
        {
          url: ogImageUrl,
          width: SITE.ogImageWidth,
          height: SITE.ogImageHeight,
          alt: zone.heroHeading,
        },
      ],
      locale: SITE.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: zone.metaTitle,
      description: zone.ogDescription,
      images: [ogImageUrl],
    },
  };
}

// Icon helper for trust cards
function renderTrustIcon(name: string) {
  switch (name) {
    case 'route':
      return <FaRoute className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    case 'truck':
      return <FaTruckFast className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    case 'shield':
      return <FaShieldHalved className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    case 'calculator':
    default:
      return <FaCalculator className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
  }
}

// Icon helper for quote checklist
function renderChecklistIcon(name: string) {
  switch (name) {
    case 'pin':
      return <FaLocationDot className="w-5 h-5 text-[#FF6B35]" aria-hidden="true" />;
    case 'boxes':
      return <FaBoxOpen className="w-5 h-5 text-[#FF6B35]" aria-hidden="true" />;
    case 'building':
      return <FaBuilding className="w-5 h-5 text-[#FF6B35]" aria-hidden="true" />;
    case 'calendar':
    default:
      return <FaCalendarDays className="w-5 h-5 text-[#FF6B35]" aria-hidden="true" />;
  }
}

// Verified Phase 11 WebP photos for each job card category
const JOB_CARD_PHOTOS: Record<AreaZone['jobCards'][number]['iconName'], { src: string; altLabel: string }> = {
  dorm: {
    src: '/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp',
    altLabel: 'บริการย้ายหอพักและคอนโดด้วยรถกระบะตู้ทึบ',
  },
  furniture: {
    src: '/images/portfolio/nm18-team-trolley-house-moving-loading.webp',
    altLabel: 'บริการขนย้ายเฟอร์นิเจอร์และของชิ้นใหญ่พร้อมทีมยก',
  },
  moto: {
    src: '/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp',
    altLabel: 'บริการขนส่งรถมอเตอร์ไซค์ สินค้า และสัตว์เลี้ยง',
  },
};

// Verified portfolio items depicting enclosed pickup truck operations only
interface PortfolioItem {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

const VERIFIED_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    src: '/images/portfolio/nm18-team-trolley-house-moving-loading.webp',
    alt: 'ทีมงาน N&M18 TRANSPORT ใช้รถเข็นลำเลียงเครื่องใช้ไฟฟ้าและกล่องขึ้นรถกระบะตู้ทึบ',
    caption: 'ทีมยกของและรถเข็นลำเลียงมาตรฐาน ช่วยย้ายเครื่องใช้ไฟฟ้าและกล่องสัมภาระเข้าคอนโดและบ้านพัก',
    tag: 'ย้ายบ้านและคอนโด',
  },
  {
    src: '/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp',
    alt: 'รถกระบะตู้ทึบ N&M18 เข้าซอยแคบหน้าบ้านลูกค้าในกรุงเทพฯ และฝั่งธนบุรี',
    caption: 'รถกระบะตู้ทึบคล่องตัว เข้าซอยแคบหน้าบ้านและจุด Loading Bay คอนโดได้สะดวก',
    tag: 'เข้าซอยแคบได้จริง',
  },
  {
    src: '/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp',
    alt: 'ขบวนรถกระบะตู้ทึบ 2 คันพร้อมสายรัดแน่นหนา สำหรับงานเหมาขนส่งและย้ายบ้านใหญ่',
    caption: 'รองรับขบวนรถหลายคันพร้อมกันสำหรับงานย้ายบ้านหลังใหญ่หรืองานเหมาต่างจังหวัด',
    tag: 'ขบวนรถงานเหมา',
  },
  {
    src: '/images/portfolio/nm18-night-service-24h-moving-truck.webp',
    alt: 'ทีมงาน N&M18 ให้บริการขนย้ายด่วนช่วงกลางคืนตลอด 24 ชั่วโมง',
    caption: 'บริการขนย้ายด่วน 24 ชั่วโมง พร้อมออกงานช่วงกลางคืนสำหรับลูกค้าที่ติดเวลาทำงาน',
    tag: 'บริการ 24 ชม.',
  },
];

export default function AreaZonePage({ params }: Props) {
  const zone: AreaZone | undefined = AREA_ZONES[params.zone];

  if (!zone) {
    notFound();
  }

  const canonicalPath = `/area/${zone.slug}`;
  const serviceName = `บริการรถกระบะตู้ทึบรับจ้างขนของ ${zone.displayName} - ${SITE.name}`;

  const graph = buildGraph([
    buildWebPageNode({
      path: canonicalPath,
      name: zone.heroHeading,
      description: zone.heroDescription,
      image: zone.coverImage,
    }),
    buildBreadcrumbList([
      { name: 'หน้าแรก', item: '/' },
      { name: 'พื้นที่ให้บริการ', item: '/area' },
      { name: zone.displayName, item: canonicalPath },
    ]),
    buildServiceNode({
      path: canonicalPath,
      name: serviceName,
      serviceType: 'บริการขนย้ายและขนส่งสินค้าด้วยรถกระบะตู้ทึบ',
      description: zone.heroDescription,
      areaServedNames: zone.schemaAreas,
      offer: buildPriceOffer({
        path: canonicalPath,
        price: SITE.startingPriceThb,
        name: `ค่าบริการเริ่มต้นรถกระบะตู้ทึบพื้นที่${zone.displayName}`,
      }),
    }),
    buildFaqPage(zone.faqs, canonicalPath),
  ]);

  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden text-slate-200 selection:bg-[#FF4500] selection:text-white">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id={`area-${zone.slug}-jsonld`} data={graph} />

      {/* SECTION 1: HERO */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 overflow-hidden">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Semantic Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B35] rounded"
                >
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li>
                <Link
                  href="/area"
                  className="hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B35] rounded"
                >
                  พื้นที่ให้บริการ
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li aria-current="page" className="text-[#FF6B35] font-medium">
                {zone.displayName}
              </li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left Column: Heading, Supporting Content, CTAs */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/30 text-[#FF6B35] text-xs sm:text-sm font-semibold mb-5">
                <FaMapLocationDot aria-hidden="true" />
                <span>พื้นที่ให้บริการหลัก: {zone.displayName}</span>
              </div>

              {/* Exactly ONE visible H1 following the pattern รถรับจ้างพื้นที่[ชื่อโซน] */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
                {zone.heroHeading}
              </h1>

              <p className="text-base sm:text-lg text-[#FF6B35] font-medium mb-4">
                {zone.heroTagline}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-xl">
                {zone.heroDescription}
              </p>

              {/* Action Buttons Row */}
              <div className="flex flex-col sm:flex-row gap-3.5 max-w-md sm:max-w-none">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-6 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-[#FF4500] to-[#FF6B35] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_0_20px_rgba(255,69,0,0.4)] hover:shadow-[0_0_25px_rgba(255,69,0,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white text-sm sm:text-base"
                  aria-label={`โทรด่วนติดต่อ N&M18 TRANSPORT เบอร์ ${SITE.phoneDisplay}`}
                >
                  <FaPhoneVolume className="text-base shrink-0" aria-hidden="true" />
                  <span>โทรด่วน: {SITE.phoneDisplay}</span>
                </a>

                <a
                  href={SITE.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-6 py-3.5 rounded-full font-bold text-white bg-[#06C755] hover:bg-[#05a84a] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_0_15px_rgba(6,199,85,0.4)] hover:shadow-[0_0_25px_rgba(6,199,85,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white text-sm sm:text-base"
                  aria-label="แชท LINE เพื่อประเมินราคาฟรีกับ N&M18 TRANSPORT"
                >
                  <FaLine className="text-xl shrink-0" aria-hidden="true" />
                  <span>แชท LINE ประเมินราคาฟรี</span>
                </a>
              </div>

              {/* Verified Features Pills */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <FaCircleCheck className="text-[#FF6B35]" aria-hidden="true" />
                  รถกระบะตู้ทึบสะอาด ปิดมิดชิด
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaCircleCheck className="text-[#FF6B35]" aria-hidden="true" />
                  ประเมินราคาตามจริง ไม่มีบวกเพิ่ม
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaCircleCheck className="text-[#FF6B35]" aria-hidden="true" />
                  พร้อมทีมงานช่วยยกของมืออาชีพ
                </span>
              </div>
            </div>

            {/* Right Column: Real Work Photo Showcase Card */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0B1528] shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={zone.coverImage ?? '/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp'}
                    alt={`ผลงานรถกระบะตู้ทึบรับจ้าง N&M18 TRANSPORT พื้นที่${zone.displayName}`}
                    fill
                    priority
                    fetchPriority="high"
                    quality={78}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#050A14]/95 via-[#050A14]/45 to-transparent"
                  />

                  {/* Top-Right Live Status Pill */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#050A14]/75 backdrop-blur-md border border-emerald-400/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                      พร้อมให้บริการ 24 ชม.
                    </span>
                  </div>

                  {/* Compact Bottom Caption Bar */}
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                      <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                        <FaLocationDot className="text-[#FF6B35] shrink-0 text-xs" aria-hidden="true" />
                        <span>พื้นที่ให้บริการหลัก: {zone.displayName}</span>
                      </p>
                      <span className="inline-flex items-center rounded-full bg-[#FF4500]/25 border border-[#FF6B35]/40 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-orange-200">
                        เริ่ม 1,000.-
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {zone.supportedDistrictsSummary.slice(0, 4).map((district, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-white/10 backdrop-blur-sm border border-white/10 px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-slate-100"
                        >
                          {district}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 1.5: VISUAL SERVICE HIGHLIGHT BANNER */}
      <div className="nm-divider-glow" aria-hidden="true" />
      <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ServiceHighlightBanner areaName={zone.displayName} compact />
      </Container>

      {/* SECTION 2: LOCAL TRUST SIGNALS */}
      <section className="py-12 md:py-16 border-b border-white/5 relative">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2.5">
              จุดเด่นบริการ N&amp;M18 ในพื้นที่{zone.displayName}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              มาตรฐานขนย้ายจริงใจ ตรงเวลา และเชี่ยวชาญเส้นทางเฉพาะพื้นที่
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {zone.trustSignals.map((signal, idx) => (
              <div
                key={idx}
                className="bg-[#0B1528]/90 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-[#FF6B35]/40"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FF4500]/10 border border-[#FF4500]/20 flex items-center justify-center shrink-0">
                    {renderTrustIcon(signal.iconName)}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                    {signal.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {signal.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TASK 2 SECTION B: THREE LOCALIZED JOB-USE CARDS */}
      <section className="py-12 md:py-16 border-b border-white/5 relative">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 text-[#FF6B35] text-xs font-semibold mb-3">
              <FaBoxOpen aria-hidden="true" />
              <span>บริการขนย้ายเฉพาะทางด้วยรถกระบะตู้ทึบ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2.5">
              รูปแบบงานขนย้ายยอดนิยมในพื้นที่{zone.displayName}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              เลือกประเภทงานที่ตรงกับความต้องการของคุณ ประเมินราคาตามขอบเขตจริงก่อนเริ่มงาน
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {zone.jobCards.map((card, idx) => {
              const photo = JOB_CARD_PHOTOS[card.iconName] ?? JOB_CARD_PHOTOS.dorm;
              return (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-[#0B1528]/90 border border-white/10 hover:border-[#FF6B35]/50 transition-all duration-300 flex flex-col shadow-xl"
                >
                  {/* Top Real Work Photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={photo.src}
                      alt={`${photo.altLabel} ในพื้นที่${zone.displayName}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1528] via-transparent to-transparent"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-[#050A14]/80 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#FF6B35]">
                      {card.tagText}
                    </span>
                  </div>

                  {/* Punchy Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                        {card.title}
                      </h3>

                      <ul className="space-y-2.5 mb-5 text-xs sm:text-sm text-slate-300">
                        <li className="flex items-start gap-2">
                          <FaCircleCheck className="text-[#FF6B35] mt-1 shrink-0 text-xs" aria-hidden="true" />
                          <span className="leading-relaxed line-clamp-2">{card.situation}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FaCircleCheck className="text-[#FF6B35] mt-1 shrink-0 text-xs" aria-hidden="true" />
                          <span className="leading-relaxed line-clamp-2">{card.pickupBenefit}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FaCircleCheck className="text-emerald-400 mt-1 shrink-0 text-xs" aria-hidden="true" />
                          <span className="leading-relaxed text-slate-300 line-clamp-2">
                            เตรียมข้อมูล: {card.detailsNeeded}
                          </span>
                        </li>
                      </ul>
                    </div>

                    <a
                      href={SITE.lineUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-[#06C755] text-slate-200 hover:text-white border border-white/10 hover:border-[#06C755] text-xs sm:text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <FaLine className="text-base" aria-hidden="true" />
                      <span>ประเมินราคางานนี้ผ่าน LINE</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* TASK 2 SECTION A: GENUINE LOCAL PORTFOLIO */}
      <section className="py-16 md:py-20 border-b border-white/5 relative">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 text-[#FF6B35] text-xs font-semibold mb-3">
              <FaTruckFast aria-hidden="true" />
              <span>ภาพผลงานจากสถานที่จริง</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3">
              ภาพผลงานจริงของ N&M18 TRANSPORT
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              รวมภาพถ่ายจริงจากการปฏิบัติงานขนย้ายด้วยรถกระบะตู้ทึบของทีมงาน N&M18 TRANSPORT จัดวางเรียบร้อย รัดตรึงแน่นหนา ปลอดภัยตลอดการเดินทาง
            </p>
            <div className="mt-3 inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-400">
              * ภาพถ่ายจริงจากการปฏิบัติงานของ N&M18 TRANSPORT ด้วยรถกระบะตู้ทึบ (ภาพรวมผลงานจริง ไม่ได้ระบุเจาะจงเฉพาะจุดใดจุดหนึ่ง)
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_PORTFOLIO_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1528] group transition-all duration-300 hover:border-[#FF6B35]/40 flex flex-col justify-between shadow-xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#050A14]/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-200">
                    {item.tag}
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-b from-[#0B1528] to-[#070F1E] flex-grow flex items-center">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CONVERSION FEATURE 1: QUOTE-PREPARATION CHECKLIST */}
      <section className="py-14 md:py-18 border-b border-white/5 relative bg-[#070F1E]/60">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1528]/80 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-md">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2">
                เตรียมข้อมูลเพื่อประเมินราคา
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm">
                ช่วยให้ทีมงานประเมินราคาได้รวดเร็วและตรงตามความเป็นจริง เพียงเตรียมข้อมูล 4 ข้อนี้ก่อนทักแชท LINE
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {zone.quoteChecklist.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FF4500]/10 border border-[#FF4500]/20 flex items-center justify-center mb-3">
                      {renderChecklistIcon(item.iconName)}
                    </div>
                    <h3 className="text-white font-bold text-sm sm:text-base mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-bold text-white bg-[#06C755] hover:bg-[#05a84a] hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(6,199,85,0.4)] text-sm sm:text-base"
              >
                <FaLine className="text-xl" aria-hidden="true" />
                <span>ส่งข้อมูลประเมินราคาผ่าน LINE (ฟรี)</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* CONVERSION FEATURE 2: CLEAR BOOKING & HANDLING PROCESS */}
      <section className="py-16 md:py-20 border-b border-white/5 relative">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 text-[#FF6B35] text-xs font-semibold mb-3">
              <FaRoute aria-hidden="true" />
              <span>ขั้นตอนการให้บริการ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
              ขั้นตอนการจองรถและการขนย้าย 4 ขั้นตอน
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              สรุปขอบเขตงานและตกลงราคาก่อนเริ่มงานเสมอ ปฏิบัติงานเป็นขั้นตอนอย่างโปร่งใส
            </p>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {zone.processSteps.map((step, idx) => (
              <li
                key={idx}
                className="relative rounded-2xl bg-[#0B1528]/80 border border-white/10 p-6 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-black text-[#FF6B35]">
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/5 text-slate-400">
                      Step {idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* SECTION 3: INTERACTIVE LOCATION-CARD SEO HUB */}
      <section className="py-16 md:py-24 border-b border-white/5 relative bg-gradient-to-b from-[#050A14] via-[#081224] to-[#050A14]">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 text-[#FF6B35] text-xs font-semibold mb-3">
                <FaRoute aria-hidden="true" />
                <span>Locality & Corridor Directory</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3">
                {zone.locationCardsTitle}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {zone.locationCardsIntro}
              </p>
            </div>

            {/* Link to Main Area Hub */}
            <div className="shrink-0">
              <Link
                href="/area"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1528] border border-white/10 text-sm font-semibold text-slate-300 hover:text-white hover:border-[#FF6B35]/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B35]"
              >
                <FaMapLocationDot className="text-[#FF6B35]" aria-hidden="true" />
                <span>ดูพื้นที่ทั้งหมดในระบบ</span>
              </Link>
            </div>
          </div>

          {/* Location Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {zone.locationCards.map((card) => (
              <Link
                key={card.slug}
                href={card.href}
                className="group relative rounded-2xl border border-white/10 bg-[#0B1528]/80 p-6 transition-all duration-300 hover:border-[#FF6B35]/60 hover:bg-[#0E1A32] focus-within:ring-2 focus-within:ring-[#FF6B35] flex flex-col justify-between min-h-[190px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-[#FF4500]/10 border border-[#FF4500]/20 flex items-center justify-center text-[#FF6B35] group-hover:bg-[#FF4500] group-hover:text-white transition-colors duration-300">
                        <FaLocationDot className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-[#FF6B35] transition-colors">
                        {card.name}
                      </h3>
                    </div>
                    {card.highlightTag && (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FF4500]/15 text-[#FF6B35] border border-[#FF4500]/30">
                        {card.highlightTag}
                      </span>
                    )}
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {card.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-[#FF6B35] group-hover:text-white transition-colors">
                  <span>{card.isLongHaul ? 'ดูเส้นทางขนส่งนี้' : 'ดูรายละเอียดจุดบริการนี้'}</span>
                  <FaArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Pillar Links */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
            <span className="text-slate-400">บริการขนย้ายเฉพาะทางที่เกี่ยวข้อง:</span>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/service/moving"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1528] border border-white/10 text-slate-300 hover:text-white hover:border-[#FF6B35]/50 transition-colors"
              >
                <FaBoxOpen className="text-[#FF6B35]" aria-hidden="true" />
                ย้ายบ้าน/คอนโด
              </Link>
              <Link
                href="/service/moto"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1528] border border-white/10 text-slate-300 hover:text-white hover:border-[#FF6B35]/50 transition-colors"
              >
                <FaMotorcycle className="text-[#FF6B35]" aria-hidden="true" />
                ขนส่งมอเตอร์ไซค์
              </Link>
              <Link
                href="/service/pets"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1528] border border-white/10 text-slate-300 hover:text-white hover:border-[#FF6B35]/50 transition-colors"
              >
                <FaBoxOpen className="text-[#FF6B35]" aria-hidden="true" />
                รับส่งสัตว์เลี้ยง
              </Link>
              <Link
                href="/service/cargo"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1528] border border-white/10 text-slate-300 hover:text-white hover:border-[#FF6B35]/50 transition-colors"
              >
                <FaIndustry className="text-[#FF6B35]" aria-hidden="true" />
                ขนส่งสินค้าโรงงาน
              </Link>
              {zone.slug === 'thonburi' && (
                <Link
                  href="/blog/condo-moving-thonburi-bangkok"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF4500]/10 border border-[#FF4500]/30 text-[#FF6B35] hover:text-white hover:border-[#FF6B35] transition-colors font-medium"
                >
                  <FaBuilding className="text-[#FF6B35]" aria-hidden="true" />
                  คู่มือย้ายคอนโดฝั่งธนบุรี
                </Link>
              )}
              {(zone.slug === 'chonburi' || zone.slug === 'rayong') && (
                <Link
                  href="/blog/pet-transport-bangkok-chonburi-rayong"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-300 hover:text-white hover:border-amber-400 transition-colors font-medium"
                >
                  <FaPaw className="text-amber-300" aria-hidden="true" />
                  คู่มือ Pet Taxi กรุงเทพฯ–ชลบุรี–ระยอง
                </Link>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* TASK 2 SECTION C: ENCLOSED-PICKUP ADVANTAGE & TRANSPARENT PRICING */}
      <section className="py-16 md:py-24 border-b border-white/5 relative">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#FF4500]/30 bg-gradient-to-br from-[#0B1528] to-[#101D36] p-6 sm:p-10 lg:p-12 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mb-10">
              {/* Left Column: Enclosed Pickup Advantages */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/15 text-[#FF6B35] text-xs font-semibold mb-4">
                  <FaTruckFast aria-hidden="true" />
                  <span>จุดเด่นของรถกระบะตู้ทึบ N&M18</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
                  ทำไมรถกระบะตู้ทึบจึงตอบโจทย์การขนย้ายในพื้นที่{zone.displayName}
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-300">
                  <div className="flex items-start gap-3">
                    <FaCircleCheck className="text-[#FF6B35] w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white">ตู้บรรทุกมิดชิด ปกป้องสัมภาระ:</strong> ตู้ทึบอลูมิเนียมมาตรฐาน ช่วยป้องกันแดด ฝุ่นละอองถนน และละอองฝนระหว่างทาง ขนย้ายได้อย่างมั่นใจ
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaCircleCheck className="text-[#FF6B35] w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white">คล่องตัวในซอยแคบและอาคาร:</strong> เข้าถึงตรอกซอยแคบ ถนนสายรอง และพื้นที่จำกัดความสูงของคอนโดมิเนียมได้สะดวกกว่ารถบรรทุกขนาดใหญ่
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaCircleCheck className="text-[#FF6B35] w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white">อุปกรณ์รัดตรึงครบครัน:</strong> ภายในตู้มีสายรัดก๊อกแก๊กและผ้ารองสัมภาระ ช่วยตรึงกล่อง เฟอร์นิเจอร์ หรือมอเตอร์ไซค์ให้มั่นคง ไม่เลื่อนไถลขณะเดินทาง
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Transparent Quotation Factors */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4 border border-emerald-500/20">
                  <FaCalculator aria-hidden="true" />
                  <span>หลักเกณฑ์การประเมินราคาที่โปร่งใส</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
                  ปัจจัยที่ใช้ในการคำนวณราคาขนย้าย
                </h2>
                <div className="space-y-3 text-sm text-slate-300 bg-[#070F1E]/80 p-5 rounded-2xl border border-white/5">
                  <p className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                    <strong className="text-white">ระยะทางจริง:</strong> คำนวณจากจุดรับของถึงจุดส่งของตามเส้นทางเดินรถ
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                    <strong className="text-white">ปริมาณและขนาดสิ่งของ:</strong> ตรวจสอบว่าบรรจุในตู้กระบะได้อย่างปลอดภัยในรอบเดียว
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                    <strong className="text-white">บริการช่วยยกของ:</strong> ระบุว่าต้องการเฉพาะคนขับช่วยยก หรือต้องการทีมงานยกเพิ่ม
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                    <strong className="text-white">ลักษณะหน้างาน:</strong> ชั้นที่ต้องขนย้าย มีลิฟต์ขนของหรือบันได และระยะทางเดินยก
                  </p>
                  <div className="pt-3 border-t border-white/10 text-xs text-slate-400">
                    * เมื่อสรุปขอบเขตงานและตกลงราคาก่อนเริ่มงานแล้ว จะไม่มีการบวกเพิ่มสำหรับขอบเขตงานเดิมที่ตกลงกัน
                  </div>
                </div>
              </div>
            </div>

            {/* Conversion CTA Footer */}
            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-lg sm:text-xl font-bold text-white mb-1">
                  สอบถามค่าบริการขนย้ายในพื้นที่{zone.displayName}
                </p>
                <p className="text-slate-400 text-xs sm:text-sm">
                  ส่งรูปสิ่งของและจุดรับ-ส่ง เพื่อให้ทีมงานประเมินราคาตามจริงได้ทันที
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <a
                  href={SITE.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-white bg-[#06C755] hover:bg-[#05a84a] hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(6,199,85,0.4)] text-sm sm:text-base text-center"
                >
                  <FaLine className="text-xl shrink-0" aria-hidden="true" />
                  <span>ประเมินราคาฟรีผ่าน LINE</span>
                </a>

                <a
                  href={SITE.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm sm:text-base text-center"
                >
                  <FaPhoneVolume className="text-sm shrink-0" aria-hidden="true" />
                  <span>โทร {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* TASK 3 SEO 1: ZONE-SPECIFIC FAQ (ACCESSIBLE NATIVE DETAILS/SUMMARY) */}
      <section className="py-16 md:py-20 border-b border-white/5 relative">
        <Container className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 text-[#FF6B35] text-xs font-semibold mb-3">
              <FaCircleQuestion aria-hidden="true" />
              <span>คำถามที่พบบ่อย</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
              คำถามที่พบบ่อยเกี่ยวกับการขนย้ายในพื้นที่{zone.displayName}
            </h2>
            <p className="text-slate-400 text-sm">
              ข้อสงสัยยอดนิยมเกี่ยวกับการใช้บริการรถกระบะตู้ทึบ การคำนวณราคา และการเตรียมตัวก่อนขนย้าย
            </p>
          </div>

          <div className="space-y-4">
            {zone.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-2xl border border-white/10 bg-[#0B1528]/80 p-5 transition-all duration-300 open:border-[#FF6B35]/50 open:bg-[#0D1A33]"
              >
                <summary className="flex cursor-pointer items-center justify-between text-base sm:text-lg font-bold text-white list-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6B35] rounded-lg">
                  <span>{faq.question}</span>
                  <span className="ml-4 shrink-0 transition-transform duration-300 group-open:rotate-180 text-[#FF6B35]">
                    <FaChevronDown className="w-4 h-4" aria-hidden="true" />
                  </span>
                </summary>
                <div className="mt-4 pt-3 border-t border-white/5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 4: LOCAL GEOGRAPHY & ROAD GUIDANCE */}
      <section className="py-16 md:py-24">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1528]/70 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl backdrop-blur-md">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-6 pb-4 border-b border-white/10">
              {zone.localGuideTitle}
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              {zone.localGuideParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Contact Conversion Anchor within Local Guide */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/5 p-6 rounded-2xl">
              <div>
                <p className="text-white font-bold text-base sm:text-lg">
                  ต้องการจองคิวรถหรือสอบถามค่าบริการในพื้นที่{zone.displayName}?
                </p>
                <p className="text-slate-400 text-xs sm:text-sm">
                  ทีมงาน N&M18 ยินดีให้คำปรึกษาและประเมินราคาล่วงหน้าฟรี ไม่มีข้อผูกมัด
                </p>
              </div>
              <div className="flex gap-3 shrink-0">
                <a
                  href={SITE.phoneHref}
                  className="px-5 py-2.5 rounded-full font-bold text-white bg-gradient-to-r from-[#FF4500] to-[#FF6B35] hover:scale-105 transition-all text-xs sm:text-sm inline-flex items-center gap-2 shadow-[0_0_15px_rgba(255,69,0,0.4)]"
                >
                  <FaPhoneVolume aria-hidden="true" />
                  <span>โทร {SITE.phoneDisplay}</span>
                </a>
                <a
                  href={SITE.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full font-bold text-white bg-[#06C755] hover:bg-[#05a84a] hover:scale-105 transition-all text-xs sm:text-sm inline-flex items-center gap-2"
                >
                  <FaLine className="text-base" aria-hidden="true" />
                  <span>แชท LINE</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
