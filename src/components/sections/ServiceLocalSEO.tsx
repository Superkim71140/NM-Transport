import React from 'react';
import Link from 'next/link';
import { FaMapLocationDot, FaLocationDot, FaRoute, FaPaw, FaArrowRight } from 'react-icons/fa6';
import { Container } from '../ui/Container';
import { DIRECTORY_GROUPS, EXPECTED } from '../../data/service-areas-master';

/**
 * ServiceLocalSEO
 *
 * Server-rendered local-SEO directory for the three service pages.
 *
 * Previously this component hard-coded 12 locations — four of which
 * (salaya, phutthamonthon, sam-phran, nakhon-pathom) did not exist as routes and
 * returned 404 to every crawler that followed them. It now renders the verified
 * 29 districts from service-areas-master.ts, grouped into the five commercial
 * groups the business actually sells into. Every link is guaranteed to resolve.
 */
export default function ServiceLocalSEO() {
  return (
    <section
      className="relative overflow-hidden border-t border-white/5 bg-[#02040a] py-16 md:py-24"
      aria-labelledby="service-local-seo-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-full bg-gradient-to-t from-orange-lava/5 to-transparent"
      />

      <Container className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
              <FaMapLocationDot aria-hidden="true" className="text-sm shrink-0" />
              <span>SERVICE AREAS · {EXPECTED.districts} เขต/อำเภอ · {EXPECTED.subDistricts} แขวง/ตำบล</span>
            </div>
            <h2
              id="service-local-seo-heading"
              className="mb-2 text-3xl font-extrabold text-white sm:text-4xl"
            >
              พื้นที่ให้บริการ<span className="text-orange-lava">ตามโซนที่วิ่งประจำ</span>
            </h2>
            <p className="text-slate-400">
              ฝั่งธนบุรี กรุงเทพฯ ตอนเหนือ ปทุมธานี นนทบุรี ชลบุรี และระยอง
              — เลือกเขต/อำเภอเพื่อดูแขวง ตำบล ถนนหลัก และคำถามที่พบบ่อย
            </p>
          </div>

          <Link
            href="/area"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:border-orange-lava hover:text-orange-lava"
          >
            ดูพื้นที่ให้บริการทั้งหมด
            <FaArrowRight aria-hidden="true" className="text-[11px]" />
          </Link>
        </div>

        <div className="space-y-8">
          {DIRECTORY_GROUPS.map((group) => (
            <div key={group.key}>
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                <h3 className="text-base font-bold text-white sm:text-lg">{group.label}</h3>
                <p className="text-[11px] text-slate-500">
                  {group.districts.length} เขต/อำเภอ · {group.subDistrictCount} แขวง/ตำบล
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {group.districts.map((district) => (
                  <li key={district.slug}>
                    <Link
                      href={`/location/${district.slug}`}
                      title={`รถรับจ้าง${district.thaiName} ${district.subDistricts.length} ${district.subDistrictLabel}`}
                      className="group flex h-full items-center gap-2.5 rounded-xl border border-white/5 bg-[#0a0f1a] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-lava hover:bg-orange-lava hover:shadow-[0_0_15px_rgba(255,100,0,0.5)]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-colors group-hover:bg-white/20 group-hover:text-white">
                        <FaLocationDot aria-hidden="true" className="text-[11px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-slate-300 transition-colors group-hover:text-white">
                          {district.thaiName}
                        </span>
                        <span className="block text-[10px] text-slate-500 transition-colors group-hover:text-white/80">
                          {district.subDistricts.length} {district.subDistrictLabel}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3">
                <Link
                  href={`/area/${group.zoneSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-lava hover:underline"
                >
                  ดูฮับพื้นที่{group.shortLabel}
                  <FaArrowRight aria-hidden="true" className="text-[10px]" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Interprovincial + Pet Taxi */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/route"
            className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0f1c38]/60 p-5 transition-colors hover:border-orange-lava/50"
          >
            <FaRoute aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
            <span>
              <span className="block font-bold text-white group-hover:text-orange-lava">
                เส้นทางขนส่งต่างจังหวัด
              </span>
              <span className="block text-xs text-slate-400">
                21 เส้นทาง ครอบคลุมตะวันออก กลาง เหนือ อีสาน และใต้
              </span>
            </span>
          </Link>

          <Link
            href="/service/pets"
            className="group flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5 transition-colors hover:border-amber-400/60"
          >
            <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
            <span>
              <span className="block font-bold text-white group-hover:text-amber-300">
                รับส่งสัตว์เลี้ยง (Pet Taxi)
              </span>
              <span className="block text-xs text-slate-400">
                ฝั่งธนบุรี → ชลบุรี / ระยอง พร้อมอัปเดตภาพระหว่างทาง
              </span>
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
