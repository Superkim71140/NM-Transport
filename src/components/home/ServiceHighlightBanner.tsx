import React from 'react';
import Image from 'next/image';
import { FaCheck, FaPhoneVolume, FaLine } from 'react-icons/fa6';
import { SITE } from '../../data/site-config';

export interface ServiceHighlightBannerProps {
  areaName?: string;
  locationText?: string;
  compact?: boolean;
}

export const ServiceHighlightBanner: React.FC<ServiceHighlightBannerProps> = ({
  areaName,
  locationText,
  compact = false,
}) => {
  const thirdBullet = areaName
    ? `ครอบคลุมพื้นที่${areaName} และเส้นทางเชื่อมต่อทั่วไทย บริการด่วน 24 ชม.`
    : locationText ??
      'พิกัดหลัก บางแค เพชรเกษม ฝั่งธนบุรี และพื้นที่ใกล้เคียง บริการวิ่งทั่วไทย 24 ชม.';

  const checklistItems = [
    'รถกระบะ 4 ล้อตู้ทึบหลังคาสูง กันแดด กันฝน ปลอดภัย 100%',
    'ทีมงานมืออาชีพพร้อมยกของ ดูแลสินค้าทุกชิ้นอย่างระมัดระวัง',
    thirdBullet,
    'ประเมินราคาฟรีตามจริง แจ้งราคาก่อนเริ่มงาน ไม่มีบวกเพิ่ม',
  ];

  return (
    <section
      className={
        compact
          ? 'relative w-full overflow-hidden bg-transparent border-0 shadow-none rounded-none my-8 md:my-10'
          : 'relative w-full bg-gradient-to-b from-[#0A1B38] via-[#071326] to-[#050A14] pt-12 md:pt-16 pb-16 md:pb-20 mt-12 md:mt-16'
      }
    >
      {/* 1. Convex Upward SVG Wave Divider on Top (full-bleed homepage mode) */}
      {!compact && (
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none -translate-y-[98%] pointer-events-none">
          <svg
            className="relative block w-full h-[60px] md:h-[100px] text-[#0A1B38] fill-current"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <path d="M0,100 C480,10 960,10 1440,100 L1440,100 L0,100 Z"></path>
          </svg>
        </div>
      )}

      {/* 2. Dark-Blended Bangkok Skyline Ambient Backdrop */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-full z-0 overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src="/images/backgrounds/nm18-bangkok-skyline-dark-backdrop.webp"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-bottom opacity-30 sm:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-transparent to-[#050a14]" />
      </div>

      {/* 3. Ambient Glow Effects (homepage full-bleed mode only) */}
      {!compact && (
        <>
          <div
            className="absolute -top-24 left-1/4 w-72 sm:w-96 h-72 sm:h-96 max-w-[80vw] bg-blue-600/15 rounded-full blur-3xl pointer-events-none z-0"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-10 right-1/4 w-64 sm:w-80 h-64 sm:h-80 max-w-[70vw] bg-orange-500/10 rounded-full blur-3xl pointer-events-none z-0"
            aria-hidden="true"
          />
        </>
      )}

      {/* 4. Single Elevated Content Card */}
      <div className={compact ? 'relative z-10' : 'relative z-10 max-w-6xl mx-auto px-4 sm:px-6'}>
        <div className="bg-[#0b1528]/88 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end">
            {/* Left Column — Worker Visual (lg:col-span-5) */}
            <div className="lg:col-span-5 relative w-full flex items-end justify-center self-end pt-6 lg:pt-10 px-4 sm:px-6 -mb-1">
              <div
                className={`relative w-full ${
                  compact ? 'max-w-[260px] sm:max-w-[300px] lg:max-w-none' : 'max-w-[340px] sm:max-w-[400px] lg:max-w-none'
                } aspect-[4/5] sm:aspect-[3/4]`}
              >
                <Image
                  alt="เจ้าหน้าที่ขนส่ง N&M18 TRANSPORT"
                  className="object-contain object-bottom"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src="/nm18box.webp"
                />
              </div>
            </div>

            {/* Right Column — Content (lg:col-span-7) */}
            <div className={`lg:col-span-7 self-center ${compact ? 'p-5 sm:p-8 lg:p-10 lg:pl-4' : 'p-6 sm:p-10 lg:p-12 lg:pl-4'}`}>
              <h2
                className={`font-extrabold text-white leading-tight mb-6 ${
                  compact ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-2xl sm:text-3xl lg:text-[34px] mb-7'
                }`}
              >
                สัมผัสบริการขนย้ายที่เหนือกว่า <span className="text-orange-lava">ดูแลทุกชิ้นถึงปลายทาง</span>
              </h2>

              <div className="space-y-3.5 mb-7">
                {checklistItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-[#05B84E] text-white flex items-center justify-center shrink-0 shadow-sm text-xs">
                      <FaCheck aria-hidden="true" />
                    </div>
                    <span className="text-slate-100 text-sm sm:text-base font-medium leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                <a
                  href={SITE.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="แอดไลน์ขอประเมินราคาขนส่งฟรี"
                  className="w-full sm:w-auto justify-center bg-[#F59E0B] hover:bg-[#d97706] text-black font-bold px-5 sm:px-7 py-3.5 rounded-full text-sm sm:text-base inline-flex items-center gap-2.5 transition-all shadow-md hover:scale-105"
                >
                  <FaLine className="text-xl" aria-hidden="true" />
                  <span>ขอประเมินราคาฟรี</span>
                </a>

                <a
                  href={SITE.phoneHref}
                  aria-label={`โทรติดต่อ N&M18 TRANSPORT เบอร์ ${SITE.phoneDisplay}`}
                  className="w-full sm:w-auto justify-center bg-[#132238] hover:bg-[#1a2d48] text-white border border-slate-700/80 font-bold px-5 sm:px-7 py-3.5 rounded-full text-sm sm:text-base inline-flex items-center gap-2.5 transition-all hover:scale-105"
                >
                  <FaPhoneVolume className="text-sm text-[#F59E0B]" aria-hidden="true" />
                  <span>โทรเลย {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
