import React from 'react';
import Image from 'next/image';
import { FaQuoteLeft, FaStar, FaFacebookF } from 'react-icons/fa6';

/**
 * Server-rendered customer reviews.
 *
 * WHY THIS REPLACED THE CLIENT-ONLY CAROUSEL
 * The previous implementation was `dynamic(..., { ssr: false })` behind an
 * IntersectionObserver, so Googlebot and AI crawlers received a skeleton
 * placeholder instead of a single review word. Every review below now ships in
 * the initial HTML response: crawlable, translatable, quotable by AI answer
 * engines, and with zero layout shift (fixed aspect ratio cards).
 *
 * The reviews are the client's own verified Facebook review excerpts. There is
 * no review schema here on purpose — Google's policy forbids self-serving
 * `AggregateRating`/`Review` rich results for a business's own LocalBusiness
 * entity, and mismatched markup would be worse than none.
 */

interface Review {
  text: string;
  author: string;
  img: string;
  link: string;
  rating: number;
}

const REVIEWS: Review[] = [
  {
    text: 'บริการดี ราคาเป็นกันเองแนะนำครับ จากผู้ใช้บริการจริงมาแล้ว',
    author: 'ลูกค้าผู้ใช้บริการจริง',
    img: '/images/reviews/nm18-customer-review-1.webp',
    link: 'https://www.facebook.com/share/p/1GAruLkniU/',
    rating: 5,
  },
  {
    text: 'บริการดี บริการเด่น เน้นบริการ เอาเป็นว่าถูกใจครับ',
    author: 'ลูกค้าผู้ใช้บริการจริง',
    img: '/images/reviews/nm18-customer-review-2.webp',
    link: 'https://www.facebook.com/share/p/1BzQhAJer8/',
    rating: 5,
  },
  {
    text: 'บริการดี ปลอดภัย รวดเร็ว ราคาไม่แพง แนะนำเลยค่ะ วันนี้ส่งชุดโต๊ะทานข้าวหินอ่อน จากขอนแก่น ไป อ.บ้านผือ จ.อุดรธานี จัดแพ็คห่อกันกระแทก กันรอยดีมาก เข้ามารับสินค้า 10 โมง แพ็คเสร็จเกือบเที่ยง ส่งสินค้าเสร็จเรียบร้อยบ่ายสามโมง คือแนะนำเลยค่าา',
    author: 'ลูกค้าผู้ใช้บริการจริง',
    img: '/images/reviews/nm18-customer-review-3.webp',
    link: 'https://www.facebook.com/share/p/1CnXgdzM2d/',
    rating: 5,
  },
  {
    text: 'บริการดีส่งใวค่ะ..สินค้าเรียบร้อยดีค่ะใว้ใช้บริการใหม่นะค่ะ',
    author: 'ลูกค้าผู้ใช้บริการจริง',
    img: '/images/reviews/nm18-customer-review-4.webp',
    link: 'https://www.facebook.com/share/p/1DJNwEFe4m/',
    rating: 5,
  },
];

export function ReviewsSection(): React.ReactElement {
  return (
    <div className="mx-auto w-full max-w-[1100px]">
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {REVIEWS.map((review, index) => (
          <li key={review.link} className="h-full">
            <a
              href={review.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`อ่านรีวิวลูกค้าคนที่ ${index + 1} บน Facebook (เปิดในแท็บใหม่)`}
              className="group relative flex h-full flex-col rounded-[20px] border border-orange-lava/20 bg-gradient-to-br from-[#0f1c38]/95 to-white/[0.04] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-lava/50 sm:p-8"
            >
              <FaQuoteLeft
                aria-hidden="true"
                className="absolute right-5 top-5 text-2xl text-orange-lava/15"
              />

              <div className="mb-4 flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-orange-lava bg-slate-900 sm:h-16 sm:w-16">
                  <Image
                    src={review.img}
                    alt={`รูปโปรไฟล์ลูกค้าผู้ใช้บริการรีวิวที่ ${index + 1}`}
                    fill
                    loading="lazy"
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white">{review.author}</h3>
                  <div
                    className="mt-1 flex items-center gap-0.5 text-gold"
                    aria-label={`ให้คะแนน ${review.rating} จาก 5 ดาว`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIndex) => (
                      <FaStar key={starIndex} aria-hidden="true" className="text-[13px]" />
                    ))}
                  </div>
                </div>
              </div>

              <blockquote className="mb-5 flex-1 text-sm italic leading-relaxed text-[#e2e8f0] sm:text-[0.98rem]">
                “{review.text}”
              </blockquote>

              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#1877F2] transition-colors group-hover:text-white">
                <FaFacebookF aria-hidden="true" />
                ดูโพสต์รีวิวจริงบน Facebook
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * @deprecated Use `ReviewsSection`. Kept as an alias so older imports keep
 * working — the component is now fully server-rendered and no longer lazy.
 */
export const LazyReviewsSection = ReviewsSection;

export default ReviewsSection;
