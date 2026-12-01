import { FaAngleRight, FaLocationDot, FaPhone, FaLine, FaFacebookF } from 'react-icons/fa6';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { SITE, REGISTERED_ADDRESS } from '../../data/site-config';

const SERVICE_LINKS = [
  { href: '/service/moving', label: 'ขนย้ายของ / ย้ายบ้าน' },
  { href: '/service/pets', label: 'รับส่งสัตว์เลี้ยง (Pet Taxi)' },
  { href: '/service/moto', label: 'ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์' },
  { href: '/service/cargo', label: 'ส่งสินค้าโรงงาน / พาเลท (B2B)' },
  { href: '/route', label: 'เส้นทางขนส่งต่างจังหวัด' },
];

const MAIN_LINKS = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/works', label: 'ผลงานขนส่ง' },
  { href: '/area', label: 'พื้นที่ให้บริการ (29 เขต/อำเภอ)' },
  { href: '/blog', label: 'บทความและคู่มือขนย้าย' },
  { href: '/blog/ultimate-moving-guide', label: 'คู่มือย้ายบ้านฉบับสมบูรณ์' },
  { href: '/contact', label: 'ติดต่อเรา' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#02060d] pt-15 pb-[76px] md:pb-8 text-[#B0B8C4] border-t border-white/5 mt-15">
      {/* pb-[76px] on mobile clears the single global <MobileStickyBar />
          (46px button + 8px padding + safe area) so the developer credit and
          copyright line are never covered by the fixed CTA bar. */}
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10 text-center md:text-left">
          <div className="footer-col">
            <Image
              src={SITE.logoImage}
              alt="N&M18 TRANSPORT รถกระบะตู้ทึบรับจ้าง"
              width={200}
              height={80}
              loading="lazy"
              className="h-[80px] w-auto mx-auto md:mx-0 mb-5 drop-shadow-[0_0_1px_white]"
            />
            <p className="mb-4">
              {SITE.legalName} — บริการรถกระบะตู้ทึบ รถ 4 ล้อใหญ่ ขนของ ย้ายบ้าน
              ย้ายคอนโด ย้ายหอพัก พร้อมทีมยกของ ราคาคุ้มค่า ปลอดภัย ทั่วประเทศไทย
            </p>
          </div>

          <div className="footer-col relative pb-2.5">
            <h4 className="text-white text-lg mb-5 relative pb-2.5 after:content-[''] after:absolute after:bottom-0 after:left-1/2 md:after:left-0 after:-translate-x-1/2 md:after:translate-x-0 after:w-10 after:h-[3px] after:bg-orange-lava after:rounded-[3px]">
              บริการของเรา
            </h4>
            <ul className="list-none space-y-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B0B8C4] hover:text-orange-lava transition-all duration-300 flex items-center justify-center md:justify-start gap-2 hover:translate-x-1"
                  >
                    <FaAngleRight aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" />{' '}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col relative pb-2.5">
            <h4 className="text-white text-lg mb-5 relative pb-2.5 after:content-[''] after:absolute after:bottom-0 after:left-1/2 md:after:left-0 after:-translate-x-1/2 md:after:translate-x-0 after:w-10 after:h-[3px] after:bg-orange-lava after:rounded-[3px]">
              เมนูหลัก
            </h4>
            <ul className="list-none space-y-3">
              {MAIN_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B0B8C4] hover:text-orange-lava transition-all duration-300 flex items-center justify-center md:justify-start gap-2 hover:translate-x-1"
                  >
                    <FaAngleRight aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0" />{' '}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col relative pb-2.5">
            <h4 className="text-white text-lg mb-5 relative pb-2.5 after:content-[''] after:absolute after:bottom-0 after:left-1/2 md:after:left-0 after:-translate-x-1/2 md:after:translate-x-0 after:w-10 after:h-[3px] after:bg-orange-lava after:rounded-[3px]">
              ติดต่อเรา
            </h4>

            <div className="flex justify-center md:justify-start items-start gap-4 mb-4">
              <FaLocationDot aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava mt-1" />
              <span>
                พื้นที่บริการหลัก: ฝั่งธนบุรี, กรุงเทพฯ, ปทุมธานี, นนทบุรี, ชลบุรี, ระยอง
                และวิ่งทั่วไทย
                <br />
                <span className="text-slate-400 text-sm">
                  สำนักงานจดทะเบียน: {REGISTERED_ADDRESS.lines.join(' ')}
                </span>
              </span>
            </div>

            <div className="flex justify-center md:justify-start items-start gap-4 mb-4">
              <FaPhone aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava mt-1" />
              <span>
                <a
                  href={SITE.phoneHref}
                  aria-label={`โทรติดต่อ N&M18 TRANSPORT ${SITE.phoneDisplay}`}
                  className="font-semibold text-white hover:text-orange-lava transition-colors"
                >
                  {SITE.phoneDisplay}
                </a>{' '}
                ({SITE.contactName})
                <br />
                บริการ 24 ชั่วโมง
              </span>
            </div>

            <div className="flex justify-center md:justify-start items-start gap-4 mb-4">
              <FaLine aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava mt-1" />
              <span>
                LINE ID:{' '}
                <a
                  href={SITE.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`แชท LINE ${SITE.lineId} กับ N&M18 TRANSPORT`}
                  className="font-semibold text-line-green hover:text-white transition-colors"
                >
                  {SITE.lineId}
                </a>
              </span>
            </div>

            <div className="flex justify-center md:justify-start items-start gap-4 mb-4">
              <FaFacebookF aria-hidden="true" focusable="false" className="h-[1em] w-[1em] shrink-0 text-orange-lava mt-1" />
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="เยี่ยมชมเพจ Facebook ของ N&M18 TRANSPORT"
                className="hover:text-orange-lava transition-colors"
              >
                {SITE.facebookLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <div>© 2026 N&amp;M18 TRANSPORT. All Rights Reserved.</div>
          <div className="dev-credit">
            Developed by{' '}
            <a
              href={SITE.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-blue font-semibold hover:text-white hover:shadow-neon-blue transition-all"
            >
              {SITE.developerName}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};
