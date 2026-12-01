import React from 'react';
import Link from 'next/link';
import { FaArrowRight, FaRoute } from 'react-icons/fa6';
import { DIRECTORY_GROUPS, EXPECTED } from '../../data/service-areas-master';
import routesData from '../../data/long-haul-routes.json';

interface LongHaulRoute {
  originSlug: string;
  destinationSlug: string;
  originThai: string;
  destinationThai: string;
  priority: number;
  isTopRoute: boolean;
}

/**
 * ProgrammaticHub
 *
 * Homepage crawl-depth hub. Two problems were fixed here:
 *
 * 1. DEAD LINKS — the old hard-coded list pointed at /location/salaya,
 *    /route/bangkok/songkhla, /route/bangkok/surat-thani and
 *    /route/bangkok/ubon-ratchathani, none of which exist. Every one of them
 *    returned a 404 and burned crawl budget.
 * 2. THIN DUPLICATION — it re-typed district names by hand, so it could never
 *    stay in sync with the verified dataset.
 *
 * Both lists are now derived: districts from service-areas-master.ts, routes
 * from long-haul-routes.json. A link can only render if the target exists.
 */
export function ProgrammaticHub() {
  const routes = (routesData as LongHaulRoute[])
    .slice()
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 12);

  return (
    <section
      aria-labelledby="programmatic-hub-heading"
      className="mx-auto mt-10 mb-10 w-[calc(100%-2rem)] max-w-[1200px] overflow-hidden rounded-2xl border border-white/5 bg-[#0f1c38]/60 p-4 sm:p-8"
    >
      <h2
        id="programmatic-hub-heading"
        className="mb-2 text-center text-xl font-bold text-white sm:text-2xl"
      >
        บริการรถกระบะตู้ทึบรับจ้าง แยกตามพื้นที่และเส้นทาง
      </h2>
      <p className="mb-8 text-center text-xs text-slate-400 sm:text-sm">
        {EXPECTED.districts} เขต/อำเภอ · {EXPECTED.subDistricts} แขวง/ตำบล ·{' '}
        {routesData.length} เส้นทางต่างจังหวัด
      </p>

      <div className="grid grid-cols-1 gap-8 text-left text-[#d0d7e1] lg:grid-cols-2">
        {/* Districts grouped by commercial zone */}
        <div>
          <h3 className="mb-4 text-base font-bold text-neon-blue sm:text-lg">
            พื้นที่ให้บริการ (ตามโซน)
          </h3>
          <div className="space-y-4">
            {DIRECTORY_GROUPS.map((group) => (
              <div key={group.key}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {group.label} · {group.districts.length} เขต/อำเภอ
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.districts.map((district) => (
                    <Link
                      key={district.slug}
                      href={`/location/${district.slug}`}
                      className="whitespace-nowrap rounded-full border border-white/5 bg-black/20 px-3 py-1.5 text-xs transition-colors hover:bg-orange-lava hover:text-white sm:text-[0.85rem]"
                      title={`รถรับจ้าง${district.thaiName}`}
                    >
                      รถรับจ้าง{district.thaiName}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/area"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-lava hover:underline"
          >
            ดูพื้นที่ให้บริการทั้งหมด
            <FaArrowRight aria-hidden="true" className="text-[10px]" />
          </Link>
        </div>

        {/* Routes + Pet Taxi */}
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-neon-blue sm:text-lg">
            <FaRoute aria-hidden="true" className="text-orange-lava" />
            เส้นทางขนส่งต่างจังหวัดยอดนิยม
          </h3>
          <div className="flex flex-wrap gap-2">
            {routes.map((route) => (
              <Link
                key={`${route.originSlug}-${route.destinationSlug}`}
                href={`/route/${route.originSlug}/${route.destinationSlug}`}
                className="whitespace-nowrap rounded-full border border-white/5 bg-black/20 px-3 py-1.5 text-xs transition-colors hover:bg-orange-lava hover:text-white sm:text-[0.85rem]"
                title={`รถรับจ้าง${route.originThai} ไป ${route.destinationThai}`}
              >
                {route.originThai}–{route.destinationThai}
              </Link>
            ))}
          </div>

          <Link
            href="/route"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-lava hover:underline"
          >
            ดูเส้นทางทั้งหมด {routesData.length} เส้นทาง
            <FaArrowRight aria-hidden="true" className="text-[10px]" />
          </Link>

          <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
            <h4 className="mb-1 text-sm font-bold text-white">
              รับส่งสัตว์เลี้ยง (Pet Taxi)
            </h4>
            <p className="mb-3 text-xs leading-relaxed text-slate-300">
              ส่งสุนัขและแมวจากฝั่งธนบุรี/กรุงเทพฯ ไปชลบุรีและระยอง
              พร้อมแยกพื้นที่กรงและอัปเดตภาพระหว่างทาง
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/service/pets"
                className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-400 hover:text-[#050a14]"
              >
                บริการ Pet Taxi
              </Link>
              <Link
                href="/route/thonburi/chonburi"
                className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-slate-200 transition-colors hover:bg-orange-lava hover:text-white"
              >
                ฝั่งธนบุรี–ชลบุรี
              </Link>
              <Link
                href="/route/thonburi/rayong"
                className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-slate-200 transition-colors hover:bg-orange-lava hover:text-white"
              >
                ฝั่งธนบุรี–ระยอง
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
