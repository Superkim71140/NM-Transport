import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';

export interface AreaVisualServicesProps {
  areaName: string;
  province?: string;
  showPetTaxi?: boolean;
}

export function AreaVisualServices({
  areaName,
  province,
  showPetTaxi = true,
}: AreaVisualServicesProps) {
  const areaLabel = province && !areaName.includes(province) ? `${areaName} (${province})` : areaName;

  const cards = [
    {
      title: 'รถรับจ้างย้ายบ้านและย้ายหอพัก',
      description: `บริการย้ายบ้าน ทาวน์โฮม และหอพักใน${areaName} ขนเฟอร์นิเจอร์ ตู้เย็น เตียง และกล่องสัมภาระด้วยรถกระบะตู้ทึบกันฝน พร้อมคนยกของตามงานจริง`,
      href: '/service/moving',
      imageSrc: '/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp',
      imageAlt: `รถกระบะตู้ทึบรับจ้างย้ายบ้านและย้ายหอพักในพื้นที่${areaLabel}`,
    },
    {
      title: 'รถรับจ้างย้ายคอนโดพร้อมคนยกของ',
      description: `เข้าลานจอดคอนโดและจุด Loading Bay ใน${areaName} ได้คล่องตัว มีรถเข็นลำเลียง ผ้าปูพื้นกันรอย และทีมช่วยยกขึ้นลิฟต์ครบชุด`,
      href: '/service/moving',
      imageSrc: '/images/portfolio/nm18-team-trolley-house-moving-loading.webp',
      imageAlt: `ทีมงานรถรับจ้างย้ายคอนโดพร้อมรถเข็นลำเลียงของในพื้นที่${areaLabel}`,
    },
    {
      title: 'ส่งรถมอเตอร์ไซค์ บิ๊กไบค์ และรถพ่วงข้าง',
      description: `รับส่งมอเตอร์ไซค์ เวสป้า บิ๊กไบค์ และรถพ่วงข้างถึงหน้าบ้านใน${areaName} เข้าซอยแคบได้ มีทางลาดและสายรัด 4 จุดส่งทั่วไทย`,
      href: '/service/moto',
      imageSrc: '/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp',
      imageAlt: `รถกระบะตู้ทึบเข้าซอยแคบรับส่งมอเตอร์ไซค์ถึงหน้าบ้านในพื้นที่${areaLabel}`,
    },
    {
      title: showPetTaxi
        ? 'ขนสินค้าชิ้นใหญ่ เหมาคัน และรับส่งสัตว์เลี้ยง'
        : 'ขนสินค้าชิ้นใหญ่ และเหมาคันต่างจังหวัด',
      description: showPetTaxi
        ? `รับเหมาขนส่งสินค้าพาเลท เครื่องใช้สำนักงาน และบริการ Pet Taxi รับส่งสุนัข-แมวจาก${areaName} ไปชลบุรี ระยอง และทั่วไทย`
        : `รับเหมาขนส่งสินค้าพาเลท เครื่องมือช่าง และสัมภาระชิ้นใหญ่จาก${areaName} วิ่งตรงถึงปลายทางด้วยตู้ทึบกันแดดกันฝน`,
      href: showPetTaxi ? '/service/pets' : '/route',
      imageSrc: '/images/portfolio/nm18-pallet-industrial-cargo-enclosed-pickup.webp',
      imageAlt: `รถกระบะตู้ทึบรับเหมาขนส่งสินค้าชิ้นใหญ่และ Pet Taxi จาก${areaLabel}`,
    },
  ];

  return (
    <section className="mb-10" aria-labelledby="area-visual-services-heading">
      <div className="mb-5">
        <p className="mb-1.5 text-xs font-bold tracking-wide text-orange-lava">
          — เลือกบริการให้ตรงกับงาน
        </p>
        <h2
          id="area-visual-services-heading"
          className="text-xl font-extrabold leading-snug text-white sm:text-2xl"
        >
          บริการที่เหมาะกับงานย้ายใน{areaName}
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          งานย้ายภายในพื้นที่และขนส่งข้ามจังหวัดใช้ข้อมูลต่างกัน เลือกบริการเพื่อดูรายละเอียดและสิ่งที่ควรเตรียม
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0B1528]/90 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-lava/50 hover:bg-[#0E1A32] sm:p-5"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-slate-900 sm:h-28 sm:w-28">
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                fill
                loading="lazy"
                sizes="112px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <h3 className="mb-1.5 text-base font-bold leading-snug text-white transition-colors group-hover:text-orange-lava sm:text-lg">
                  {card.title}
                </h3>
                <p className="line-clamp-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {card.description}
                </p>
              </div>
              <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-lava sm:text-sm">
                <span>ดูบริการนี้</span>
                <FaArrowRight
                  aria-hidden="true"
                  className="text-[11px] transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default AreaVisualServices;
