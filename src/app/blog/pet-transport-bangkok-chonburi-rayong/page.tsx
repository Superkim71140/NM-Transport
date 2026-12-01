import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBoxOpen,
  FaCircleCheck,
  FaClipboardList,
  FaHouse,
  FaLine,
  FaPaw,
  FaPhone,
  FaRoute,
  FaShieldCat,
  FaTemperatureArrowDown,
  FaVideo,
} from 'react-icons/fa6';

import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialPhotoSplit } from '@/components/blog/EditorialPhotoSplit';
import { buildGraph, buildBreadcrumbList, buildFaqPage, buildWebPageNode } from '@/lib/schema';
import { ORGANIZATION_ID, WEBSITE_ID, SITE, absoluteUrl } from '@/data/site-config';

const PAGE_PATH = '/blog/pet-transport-bangkok-chonburi-rayong';
const OG_IMAGE = '/images/og/nm18-pet-taxi-og-1200x630.jpg';
const PAGE_TITLE = 'รถรับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi กรุงเทพ ชลบุรี ระยอง';
const PAGE_DESCRIPTION =
  'รถรับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi กรุงเทพ ฝั่งธนบุรี ปทุมธานี ไปชลบุรี ระยอง ด้วยรถกระบะตู้ทึบที่จัดการอุณหภูมิ เริ่มต้น 1,000 บาท โทร 095-801-0958';
const HEADLINE = 'รถรับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi กรุงเทพ–ชลบุรี–ระยอง ปลอดภัยทุกเที่ยว';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'รถรับส่งสัตว์เลี้ยงต่างจังหวัด',
    'Pet Taxi กรุงเทพ ปทุมธานี',
    'รถรับส่งสุนัข กรุงเทพ ไปชลบุรี',
    'บริการส่งแมว กรุงเทพ ไประยอง',
    'Pet Taxi ฝั่งธนบุรี',
    'แท็กซี่สัตว์เลี้ยง',
  ],
  alternates: {
    canonical: absoluteUrl(PAGE_PATH),
  },
  openGraph: {
    type: 'article',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      {
        url: absoluteUrl(OG_IMAGE),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: 'รถรับส่งสัตว์เลี้ยงต่างจังหวัด Pet Taxi กรุงเทพ–ชลบุรี–ระยอง N&M18 TRANSPORT',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
};

const faqs: { question: string; answer: string }[] = [
  {
    question: 'รถรับส่งสัตว์เลี้ยงต่างจังหวัดราคาเริ่มต้นเท่าไหร่?',
    answer:
      'เริ่มต้น 1,000 บาทสำหรับเส้นทางในกรุงเทพฯ และปริมณฑล ฝั่งธนบุรีไปชลบุรีหรือระยองเริ่ม 1,500 บาท และย้ายที่พักพร้อมสัตว์เลี้ยง (ขนของและกรง) เริ่ม 2,000 บาท ตัวเลขทั้งหมดเป็นราคาเริ่มต้น ทีมงานจะยืนยันราคาจริงตามระยะทาง จำนวนสัตว์ และจุดแวะพักก่อนเริ่มงานทุกครั้ง',
  },
  {
    question: 'Pet Taxi N&M18 รับสัตว์เลี้ยงชนิดไหนบ้าง?',
    answer:
      'รับสุนัข แมว และสัตว์เลี้ยงขนาดเล็กที่เดินทางในกรงได้ โดยแจ้งชนิด ขนาด น้ำหนัก และขนาดกรงตอนจอง เพื่อให้ทีมงานจัดพื้นที่ในตู้และวางแผนจุดพักให้เหมาะกับสัตว์แต่ละตัว',
  },
  {
    question: 'ระหว่างทางแวะพักให้น้ำและส่งอัปเดตให้เจ้าของไหม?',
    answer:
      'มีจุดแวะพักให้น้ำตามความเหมาะสมของระยะทางและสภาพสัตว์ระหว่างเดินทาง และคนขับจะส่งภาพหรือวิดีโออัปเดตระหว่างทางให้เจ้าของเห็นสภาพจริงของสัตว์ในกรง',
  },
  {
    question: 'ฝั่งธนบุรีไปชลบุรีหรือระยองใช้เวลานานเท่าไหร่?',
    answer:
      'ฝั่งธนบุรีไปชลบุรีระยะทางประมาณ 130 กิโลเมตร ใช้เวลาราว 2–2.5 ชั่วโมง ส่วนฝั่งธนบุรีไประยองประมาณ 190 กิโลเมตร ใช้เวลาราว 3–3.5 ชั่วโมง เวลาขึ้นกับสภาพจราจร จำนวนจุดพัก และจำนวนจุดรับส่ง',
  },
  {
    question: 'จองคิว Pet Taxi ต้องติดต่อช่องทางไหน?',
    answer:
      'โทร 095-801-0958 หรือทัก LINE @952yyanc ได้ตลอด 24 ชั่วโมง แจ้งวันเวลา ต้นทาง ปลายทาง และข้อมูลสัตว์เลี้ยง ทีมงานจะยืนยันคิวและราคาก่อนเริ่มงาน',
  },
];

const articleId = `${absoluteUrl(PAGE_PATH)}#article`;
const webpageId = `${absoluteUrl(PAGE_PATH)}#webpage`;

const graph = buildGraph([
  {
    '@type': 'BlogPosting',
    '@id': articleId,
    headline: HEADLINE,
    description: PAGE_DESCRIPTION,
    inLanguage: 'th-TH',
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    mainEntityOfPage: { '@id': webpageId },
    image: absoluteUrl(OG_IMAGE),
    isPartOf: { '@id': WEBSITE_ID },
  },
  buildWebPageNode({
    path: PAGE_PATH,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    image: OG_IMAGE,
  }),
  buildBreadcrumbList([
    { name: 'หน้าแรก', item: '/' },
    { name: 'บทความและคู่มือขนย้าย', item: '/blog' },
    { name: 'คู่มือ Pet Taxi ต่างจังหวัด', item: PAGE_PATH },
  ]),
  buildFaqPage(faqs, PAGE_PATH),
]);

export default function PetTransportBlogPage() {
  return (
    <main className="min-h-screen nm-ambient-page relative overflow-hidden pb-24 text-slate-200">
      <div aria-hidden="true" className="nm-ambient-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <JsonLd id="blog-pets-jsonld" data={graph} />

      <Container className="max-w-[860px] px-5 pt-10 relative z-10">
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
              <Link href="/blog" className="transition-colors hover:text-white">
                บทความ
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-600">
              /
            </li>
            <li aria-current="page" className="font-medium text-amber-300">
              คู่มือ Pet Taxi ต่างจังหวัด
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-8">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-slate-400 sm:text-sm">
              <span className="rounded-full bg-amber-400/10 px-3 py-1 font-semibold text-amber-300">
                คู่มือ Pet Taxi ต่างจังหวัด
              </span>
              <time dateTime="2026-11-30">30 พฤศจิกายน 2569</time>
              <span aria-hidden="true" className="text-slate-600">
                •
              </span>
              <span>อ่านประมาณ 7 นาที</span>
            </div>

            <h1 className="text-[1.8rem] md:text-[2.6rem] font-extrabold leading-tight text-white mb-4">
              {HEADLINE}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              N&amp;M18 TRANSPORT ให้บริการรถรับส่งสัตว์เลี้ยงต่างจังหวัดและ Pet Taxi กรุงเทพ
              ปทุมธานี ฝั่งธนบุรี ไปชลบุรี ระยอง ด้วยรถกระบะตู้ทึบที่จัดการอุณหภูมิ ไม่ขังกรงบนกระบะ
              และแยกพื้นที่กรงสัตว์เลี้ยงออกจากสัมภาระ ราคาเริ่มต้น 1,000 บาท (ฝั่งธนบุรีไปชลบุรีหรือระยองเริ่ม
              1,500 บาท) และยืนยันราคาก่อนเริ่มงานทุกครั้ง จองคิวได้ตลอด 24 ชั่วโมงที่ 095-801-0958
              หรือ LINE @952yyanc
            </p>
          </header>

          <figure className="mb-10">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-slate-900">
              <Image
                src="/images/services/nm18-pet-taxi-service.webp"
                alt="Pet Taxi N&M18 TRANSPORT รถกระบะตู้ทึบรับส่งสุนัขและแมวจากกรุงเทพและฝั่งธนบุรีไปชลบุรี ระยอง"
                fill
                priority
                fetchPriority="high"
                quality={78}
                sizes="(max-width: 860px) 100vw, 860px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-slate-500">
              กรงสัตว์เลี้ยงเดินทางในตู้ทึบที่จัดการอุณหภูมิ แยกจากพื้นที่สัมภาระและยึดกับพื้นตู้
            </figcaption>
          </figure>

          <section className="mt-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>ทำไมการเดินทางไกลจึงต้องวางแผนสำหรับสัตว์เลี้ยง</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              เส้นทางฝั่งธนบุรีไปชลบุรีอยู่ที่ประมาณ 130 กิโลเมตร และฝั่งธนบุรีไประยองประมาณ 190
              กิโลเมตร เมื่อรวมเวลารับส่งกับจุดพักแล้ว สุนัขหรือแมวจะอยู่ในกรงบนรถราว 2–4 ชั่วโมง
              ซึ่งนานพอให้ความร้อน ความเครียด และแรงสั่นสะเทือนสะสมจนสัตว์เลี้ยงเริ่มหอบ หายใจแรง
              หรือไม่ยอมนอน
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              การวางแผนจึงไม่ได้มีไว้เพื่อความสบายใจของเจ้าของเพียงอย่างเดียว แต่เพื่อให้ทุกช่วงของเที่ยวมีจุดตรวจที่ชัดเจน
              ตั้งแต่การเลือกเวลาออกรถ การจัดกรง ไปจนถึงจุดแวะพักที่ปลอดภัยสำหรับสัตว์
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-2 flex items-start gap-2 text-sm font-semibold text-white sm:text-base">
                  <FaTemperatureArrowDown aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
                  <span>ความร้อนสะสมในตู้ทึบ</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  ตู้ทึบที่จอดนิ่งกลางแดดหรือติดอยู่บนทางด่วนนาน ๆ จะร้อนขึ้นเร็วกว่าที่คนนั่งด้านหน้ารู้ตัว
                  การจัดการอุณหภูมิและช่องระบายอากาศจึงสำคัญกว่าการเปิดกระจกเพียงอย่างเดียว
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-2 flex items-start gap-2 text-sm font-semibold text-white sm:text-base">
                  <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
                  <span>ความเครียดจากสภาพแวดล้อมแปลกใหม่</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  เสียงเครื่องยนต์ กลิ่นน้ำมัน ทางโค้ง และคนแปลกหน้า ทำให้สัตว์บางตัวหอบ น้ำลายไหล
                  หรือร้องตลอดทาง การมีของที่มีกลิ่นคุ้นเคยอยู่ในกรงช่วยให้ผ่อนคลายขึ้น
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-2 flex items-start gap-2 text-sm font-semibold text-white sm:text-base">
                  <FaRoute aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
                  <span>อาการเมารถ</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  ช่วงล่างของรถกระบะแข็งและโคลงตัวมากกว่ารถนั่งส่วนบุคคล สัตว์ที่เพิ่งกินอิ่มแล้วนั่งในกรงที่เลื่อนไปมา
                  จึงเมารถได้ง่ายขึ้น
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-2 flex items-start gap-2 text-sm font-semibold text-white sm:text-base">
                  <FaBoxOpen aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
                  <span>กรงที่ไม่คุ้นเคย</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  กรงใหม่ที่ยังไม่มีกลิ่นเดิมทำให้สัตว์ยืนเกร็งหรือข่วนกรงตลอดทาง แนะนำให้วางกรงไว้ในบ้าน
                  ให้สัตว์ได้นอนก่อนวันเดินทางอย่างน้อยหนึ่งคืน
                </p>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaShieldCat aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>มาตรฐานความปลอดภัยของ Pet Taxi N&amp;M18</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              บริการแท็กซี่สัตว์เลี้ยงของ N&amp;M18 TRANSPORT ใช้รถกระบะตู้ทึบและยึดหลักความปลอดภัย 6 ข้อนี้กับทุกเที่ยว
              ทั้งเที่ยวในกรุงเทพฯ ปทุมธานี และเที่ยวต่างจังหวัดอย่างชลบุรีหรือระยอง
              รายละเอียดบริการอยู่ในหน้า{' '}
              <Link href="/service/pets" className="font-semibold text-amber-300 hover:underline">
                บริการรับส่งสัตว์เลี้ยง Pet Taxi
              </Link>
            </p>

            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3">
                <FaCircleCheck aria-hidden="true" className="mt-1 shrink-0 text-line-green" />
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    รถกระบะตู้ทึบที่จัดการอุณหภูมิ
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    ตู้ทึบกันแดดและฝนได้ทั้งคัน ช่วยลดความร้อนสะสมในวันแดดจัด และยังเปิดช่องระบายอากาศให้อากาศถ่ายเทได้ตลอดทาง
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FaCircleCheck aria-hidden="true" className="mt-1 shrink-0 text-line-green" />
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">ไม่ขังกรงบนกระบะ</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    กรงอยู่ในพื้นที่ตู้ทึบ ไม่ใช่กระบะเปิดโล่งที่รับแดด ฝน ฝุ่น และลมกระแทกโดยตรง
                    สัตว์จึงไม่ต้องเผชิญสภาพอากาศโดยตรงตลอดเที่ยว
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FaCircleCheck aria-hidden="true" className="mt-1 shrink-0 text-line-green" />
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    แยกพื้นที่กรงสัตว์เลี้ยงออกจากสัมภาระ
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    ของหนักที่วางชิดกรงอาจเลื่อนมาทับเมื่อเบรก การกั้นพื้นที่ให้ชัดเจนยังลดเสียงและกลิ่นจากสัมภาระที่รบกวนสัตว์
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FaCircleCheck aria-hidden="true" className="mt-1 shrink-0 text-line-green" />
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    ยึดกรงกับพื้นตู้ไม่ให้ขยับ
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    กรงที่เลื่อนได้จะกระแทกผนังตู้ทุกครั้งที่เบรกหรือเลี้ยว การยึดกับพื้นจึงลดแรงกระแทกที่ส่งถึงตัวสัตว์โดยตรง
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FaCircleCheck aria-hidden="true" className="mt-1 shrink-0 text-line-green" />
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    แวะพักให้น้ำตามความเหมาะสม
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    เที่ยวฝั่งธนบุรีไประยองใช้เวลาราว 3–3.5 ชั่วโมง จุดพักช่วยให้สัตว์ได้ยืดตัวและจิบน้ำก่อนไปต่อ
                    โดยกำหนดจำนวนจุดพักร่วมกันตั้งแต่ตอนจอง
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FaCircleCheck aria-hidden="true" className="mt-1 shrink-0 text-line-green" />
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    ส่งภาพ/วิดีโออัปเดตระหว่างทาง
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    เจ้าของเห็นสภาพจริงของสัตว์ในกรง ไม่ต้องเดาจากข้อความหรือสอบถามซ้ำ
                    และบอกทีมงานได้ทันทีหากสัตว์ดูเครียดกว่าปกติ
                  </p>
                </div>
              </li>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaBoxOpen aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>เตรียมกรงเดินทาง (crate) อย่างไรให้ปลอดภัย</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              กรงคือพื้นที่ปลอดภัยหลักของสัตว์เลี้ยงตลอดการเดินทางไกล รายการตรวจสอบด้านล่างทำได้เองที่บ้านก่อนวันนัด
            </p>

            <div className="mt-5 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5">
              <ul className="space-y-4">
                <li>
                  <p className="text-sm font-semibold text-amber-300 sm:text-base">ขนาดกรงที่เหมาะ</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    สัตว์ควรยืน หันตัว และนอนได้เต็มตัวในกรง แต่ไม่ใหญ่จนตัวเลื่อนไปมาเมื่อรถเบรก
                    วัดความยาวลำตัวและความสูงช่วงไหล่ก่อนเลือกกรง
                  </p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-amber-300 sm:text-base">ยึดกรงอย่างไร</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    ใช้สายรัดหรือเชือกผูกกรงกับจุดยึดบนพื้นตู้ ไม่วางของหนักซ้อนทับกรง
                    และตรวจสายรัดอีกครั้งก่อนออกรถ
                  </p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-amber-300 sm:text-base">ผ้ารองซับ</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    ปูผ้ารองซับหรือแผ่นซับฉี่ที่ก้นกรงเผื่อกรณีสัตว์ขับถ่ายระหว่างทาง
                    และเตรียมผ้าสำรองไว้เปลี่ยนที่จุดพัก
                  </p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-amber-300 sm:text-base">น้ำ</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    ใช้ขวดน้ำแบบหยดหรือชามที่ยึดติดกรงได้เพื่อไม่ให้หกเลอะทั้งกรง
                    แล้วให้จิบน้ำที่จุดพักตามความเหมาะสมของแต่ละตัว
                  </p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-amber-300 sm:text-base">
                    ของที่มีกลิ่นคุ้นเคย
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    ใส่ผ้าห่มหรือของเล่นชิ้นโปรดที่ยังมีกลิ่นเดิมไว้ในกรง ช่วยให้สัตว์มีจุดยึดทางใจเมื่อสภาพรอบตัวเปลี่ยนไป
                  </p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-amber-300 sm:text-base">
                    อาหารมื้อหนักก่อนเดินทาง
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    แนะนำให้หลีกเลี่ยงการให้อาหารมื้อหนักก่อนเดินทาง 2–3 ชั่วโมง และเปลี่ยนเป็นมื้อเบาแทน
                    หากสัตว์เลี้ยงมีโรคประจำตัวหรือมีรอบให้ยาตามเวลา ควรปรึกษาสัตวแพทย์ก่อนกำหนดเวลาออกเดินทาง
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <div className="nm-divider-glow my-10" aria-hidden="true" />
          <div className="mt-8">
            <EditorialPhotoSplit
              imageSrc="/images/portfolio/S__2531423.webp"
              imageAlt="การจัดเรียงพื้นที่ภายในรถกระบะตู้ทึบ N&M18 แยกโซนปลอดภัยระหว่างกรงและสัมภาระ"
              caption="จัดวางกรงและอุปกรณ์สัตว์เลี้ยงแยกพื้นที่ชัดเจนในตู้ทึบ ป้องกันการเลื่อนกระแทก"
              badge="มาตรฐานความปลอดภัย Pet Taxi"
              title="แยกโซนกรงชัดเจน ยึดตรึงแน่นหนา ไม่ขังกรงบนกระบะเปิด"
              summary="กรงเดินทางทุกใบถูกจัดวางในตู้ทึบปิดมิดชิด แยกห่างจากสัมภาระหนักและยึดสายตรึงกับพื้นตู้"
              bullets={[
                'กั้นโซนแยกกรงสัตว์เลี้ยงออกจากกล่องและเฟอร์นิเจอร์ป้องกันของเลื่อนทับ',
                'ปูแผ่นรองซับและจัดตำแหน่งกรงให้ระบายอากาศดี ไม่อับชื้น',
                'คนขับอัปเดตภาพถ่ายและวิดีโอน้องให้เจ้าของดูทุกจุดพักรถ',
              ]}
              imagePosition="left"
            />
          </div>

          <section className="mt-12">
            <div className="nm-divider-glow my-10" aria-hidden="true" />
            <div className="mb-10">
              <EditorialPhotoSplit
                imageSrc="/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp"
                imageAlt="รถกระบะตู้ทึบ N&M18 ให้บริการเหมารถวิ่งตรงเส้นทางกรุงเทพ ชลบุรี ระยอง"
                caption="เหมารถย้ายที่พักพร้อมกรงสัตว์เลี้ยงวิ่งตรง กทม.–ชลบุรี–ระยอง ไม่แวะถ่ายของ"
                badge="วิ่งตรงสายตะวันออก"
                title="เหมารถย้ายที่พักพร้อมกรงสัตว์เลี้ยงในเที่ยวเดียว"
                summary="รองรับลูกค้าที่ย้ายงานหรือย้ายคอนโดไปชลบุรี พัทยา ปลวกแดง บ่อวิน และระยอง พร้อมน้องหมา-น้องแมว"
                bullets={[
                  'เหมารถวิ่งตรงถึงปลายทางภายใน 2–3.5 ชั่วโมง ไม่แวะรับงานซ้อน',
                  'แยกพื้นที่กรงและสัมภาระในตู้ทึบ หรือจัดรถแยก 2 คันสำหรับงานย้ายบ้านใหญ่',
                  'มีจุดแวะพักให้น้ำและตรวจความเรียบร้อยของกรงตามเวลาที่ตกลง',
                ]}
                imagePosition="right"
              />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaRoute aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>เวลาเดินทางและเส้นทางที่ให้บริการ</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              เที่ยว Pet Taxi ฝั่งธนบุรีและกรุงเทพฯ ไปชลบุรี ระยอง พัทยา ปลวกแดง และบ่อวิน คือเส้นทางที่วิ่งประจำ
              ระยะเวลาในตารางเป็นการประมาณจากสภาพจราจรปกติ ไม่รวมเวลารับสัตว์ที่ต้นทางและส่งถึงที่พักปลายทาง
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  ตารางเส้นทาง ระยะทาง และเวลาเดินทางโดยประมาณของบริการ Pet Taxi N&amp;M18 TRANSPORT
                </caption>
                <thead>
                  <tr className="bg-white/[0.07] text-[11px] uppercase tracking-wider text-slate-300">
                    <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">
                      เส้นทาง
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">
                      ระยะทาง
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">
                      เวลาเดินทาง
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">
                      หน้าเส้นทาง
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-white/[0.08] align-top transition-colors hover:bg-white/[0.04]">
                    <th scope="row" className="px-3 py-3 font-semibold text-white sm:px-4">
                      ฝั่งธนบุรี → ชลบุรี
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">~130 กม.</td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">
                      ~2–2.5 ชม.
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href="/route/thonburi/chonburi"
                        aria-label="เส้นทางฝั่งธนบุรีไปชลบุรี"
                        className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
                      >
                        ดูเส้นทาง
                        <FaArrowRight aria-hidden="true" className="text-[11px]" />
                      </Link>
                    </td>
                  </tr>

                  <tr className="border-t border-white/[0.08] align-top transition-colors hover:bg-white/[0.04]">
                    <th scope="row" className="px-3 py-3 font-semibold text-white sm:px-4">
                      ฝั่งธนบุรี → ระยอง
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">~190 กม.</td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">
                      ~3–3.5 ชม.
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href="/route/thonburi/rayong"
                        aria-label="เส้นทางฝั่งธนบุรีไประยอง"
                        className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
                      >
                        ดูเส้นทาง
                        <FaArrowRight aria-hidden="true" className="text-[11px]" />
                      </Link>
                    </td>
                  </tr>

                  <tr className="border-t border-white/[0.08] align-top transition-colors hover:bg-white/[0.04]">
                    <th scope="row" className="px-3 py-3 font-semibold text-white sm:px-4">
                      กรุงเทพฯ → พัทยา
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">~150 กม.</td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">
                      ~2–3 ชม.
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href="/route/bangkok/pattaya-bang-lamung"
                        aria-label="เส้นทางกรุงเทพฯ ไปพัทยา"
                        className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
                      >
                        ดูเส้นทาง
                        <FaArrowRight aria-hidden="true" className="text-[11px]" />
                      </Link>
                    </td>
                  </tr>

                  <tr className="border-t border-white/[0.08] align-top transition-colors hover:bg-white/[0.04]">
                    <th scope="row" className="px-3 py-3 font-semibold text-white sm:px-4">
                      กรุงเทพฯ → ปลวกแดง
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">~160 กม.</td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">
                      ~2.5–3 ชม.
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href="/route/bangkok/pluak-daeng"
                        aria-label="เส้นทางกรุงเทพฯ ไปปลวกแดง"
                        className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
                      >
                        ดูเส้นทาง
                        <FaArrowRight aria-hidden="true" className="text-[11px]" />
                      </Link>
                    </td>
                  </tr>

                  <tr className="border-t border-white/[0.08] align-top transition-colors hover:bg-white/[0.04]">
                    <th scope="row" className="px-3 py-3 font-semibold text-white sm:px-4">
                      กรุงเทพฯ → บ่อวิน
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">~140 กม.</td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-300 sm:px-4">
                      ~2–2.5 ชม.
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link
                        href="/route/bangkok/bowin-sriracha"
                        aria-label="เส้นทางกรุงเทพฯ ไปบ่อวิน"
                        className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
                      >
                        ดูเส้นทาง
                        <FaArrowRight aria-hidden="true" className="text-[11px]" />
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              ดูเส้นทางขนส่งต่างจังหวัดทั้งหมดได้ที่หน้า{' '}
              <Link href="/route" className="font-semibold text-amber-300 hover:underline">
                เส้นทางขนส่งต่างจังหวัด
              </Link>{' '}
              และดูพื้นที่ให้บริการฝั่งธนบุรีได้ที่หน้า{' '}
              <Link href="/area/thonburi" className="font-semibold text-amber-300 hover:underline">
                พื้นที่ให้บริการฝั่งธนบุรี
              </Link>
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="mb-3 text-sm font-bold text-white sm:text-base">
                ราคาเริ่มต้น (ยืนยันก่อนเริ่มงาน)
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start justify-between gap-4">
                  <span>รับส่งในกรุงเทพฯ / ปริมณฑล</span>
                  <span className="shrink-0 font-bold text-orange-lava">เริ่ม 1,000 บาท</span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <span>ฝั่งธนบุรี → ชลบุรี / ระยอง</span>
                  <span className="shrink-0 font-bold text-orange-lava">เริ่ม 1,500 บาท</span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <span>ย้ายที่พักพร้อมสัตว์เลี้ยง (ขนของ + กรง)</span>
                  <span className="shrink-0 font-bold text-orange-lava">เริ่ม 2,000 บาท</span>
                </li>
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                ตัวเลขทั้งหมดเป็นราคาเริ่มต้น ทีมงานจะยืนยันราคาจริงตามระยะทาง จำนวนสัตว์ และจุดแวะพักก่อนเริ่มงานทุกครั้ง
              </p>
            </div>
          </section>

          <div className="nm-divider-glow my-10" aria-hidden="true" />
          <div className="mt-8">
            <EditorialPhotoSplit
              imageSrc="/images/portfolio/S__2531423.webp"
              imageAlt="การจัดเรียงพื้นที่ภายในรถกระบะตู้ทึบ N&M18 แยกโซนปลอดภัยระหว่างกรงและสัมภาระ"
              caption="จัดวางกรงและอุปกรณ์สัตว์เลี้ยงแยกพื้นที่ชัดเจนในตู้ทึบ ป้องกันการเลื่อนกระแทก"
              badge="มาตรฐานความปลอดภัย Pet Taxi"
              title="แยกโซนกรงชัดเจน ยึดตรึงแน่นหนา ไม่ขังกรงบนกระบะเปิด"
              summary="กรงเดินทางทุกใบถูกจัดวางในตู้ทึบปิดมิดชิด แยกห่างจากสัมภาระหนักและยึดสายตรึงกับพื้นตู้"
              bullets={[
                'กั้นโซนแยกกรงสัตว์เลี้ยงออกจากกล่องและเฟอร์นิเจอร์ป้องกันของเลื่อนทับ',
                'ปูแผ่นรองซับและจัดตำแหน่งกรงให้ระบายอากาศดี ไม่อับชื้น',
                'คนขับอัปเดตภาพถ่ายและวิดีโอน้องให้เจ้าของดูทุกจุดพักรถ',
              ]}
              imagePosition="left"
            />
          </div>

          <section className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaClipboardList aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>สุนัข แมว และสัตว์เลี้ยงชนิดอื่น: สิ่งที่ต้องแจ้งก่อนจอง</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              บริการรับส่งสัตว์เลี้ยง ชลบุรีและระยอง รองรับสุนัข แมว และสัตว์เลี้ยงขนาดเล็กที่เดินทางในกรงได้
              ข้อมูลที่แจ้งตอนจองช่วยให้ทีมงานจัดพื้นที่ในตู้และวางแผนจุดพักได้ตรงกับสัตว์แต่ละตัว
              ไม่ว่าจะเป็นรถรับส่งสุนัข กรุงเทพ/ฝั่งธนบุรี ไปชลบุรี หรือบริการส่งแมว กรุงเทพ/ฝั่งธนบุรี ไประยอง
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-1 text-sm font-semibold text-white sm:text-base">ชนิดของสัตว์</h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  สุนัข แมว หรือสัตว์เลี้ยงขนาดเล็ก ระบุให้ชัดเพื่อจัดกรงและระยะห่างจากสัตว์ตัวอื่นบนรถ
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-1 text-sm font-semibold text-white sm:text-base">
                  ขนาดและน้ำหนัก
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  แจ้งน้ำหนักตัวและความสูงช่วงไหล่ ช่วยกำหนดขนาดกรงและตำแหน่งยึดกรงบนพื้นตู้
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-1 text-sm font-semibold text-white sm:text-base">กรงเดินทาง</h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  แจ้งขนาดและน้ำหนักกรงที่ใช้ เพื่อให้ทีมงานเผื่อพื้นที่ยึดกรงในตู้ได้ถูกต้อง
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-1 text-sm font-semibold text-white sm:text-base">
                  นิสัยและอารมณ์
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  สัตว์ที่ตื่นคน ทะเลาะกับสัตว์อื่น หรือกลัวเสียงดัง ควรแจ้งล่วงหน้าเพื่อจัดลำดับการรับส่งในเที่ยว
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-1 text-sm font-semibold text-white sm:text-base">
                  จุดพักที่ต้องการ
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  สัตว์สูงอายุหรือสัตว์ที่ต้องการจุดพักบ่อยกว่าปกติ แจ้งจำนวนจุดพักที่ต้องการตอนจอง
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="mb-1 text-sm font-semibold text-white sm:text-base">
                  กฎของปลายทาง
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  คอนโด หมู่บ้าน หรือโรงแรมรับฝากสัตว์อาจมีข้อกำหนดเรื่องการแจ้งล่วงหน้าหรือเอกสารสุขภาพสัตว์
                  ควรสอบถามปลายทางก่อนวันเดินทาง
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              ส่งข้อมูลเหล่านี้ล่วงหน้าได้ที่หน้า{' '}
              <Link href="/contact" className="font-semibold text-amber-300 hover:underline">
                ติดต่อเรา
              </Link>{' '}
              หรือทัก LINE @952yyanc แล้วทีมงานจะตอบกลับพร้อมยืนยันคิวและราคาก่อนเริ่มงาน
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaHouse aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>ย้ายที่พักพร้อมสัตว์เลี้ยงในเที่ยวเดียว</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              การย้ายคอนโดหรือย้ายบ้านพร้อมสัตว์เลี้ยงมักเจอปัญหาเดียวกัน คือของเต็มคันจนไม่มีที่ให้กรง
              หรือต้องวิ่งสองรอบเพราะแยกขนของกับรับสัตว์เลี้ยงออกจากกัน N&amp;M18 TRANSPORT จึงจัดเที่ยวเดียวที่ขนสัมภาระและกรงสัตว์เลี้ยงไปพร้อมกัน
              โดยแยกพื้นที่กรงออกจากกองของและยึดกรงกับพื้นตู้
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              บริการนี้เหมาะกับผู้ที่ย้ายจากฝั่งธนบุรีหรือกรุงเทพฯ ไปชลบุรี ระยอง รวมถึงผู้ที่ย้ายเข้าคอนโดใหม่และยังต้องขนของชิ้นใหญ่
              ราคาเริ่มต้น 2,000 บาท (ขนของและกรง) โดยยืนยันราคาก่อนเริ่มงานทุกครั้ง
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/service/moving"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-navy-primary px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-orange-lava hover:text-orange-lava"
              >
                บริการย้ายบ้านและย้ายคอนโด
                <FaArrowRight aria-hidden="true" className="text-[11px]" />
              </Link>
              <Link
                href="/service/pets"
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/[0.06] px-5 py-2.5 text-sm font-semibold text-amber-300 transition-colors hover:border-amber-300"
              >
                บริการรับส่งสัตว์เลี้ยง Pet Taxi
                <FaArrowRight aria-hidden="true" className="text-[11px]" />
              </Link>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              ถ้ายังไม่ได้วางแผนขนของ อ่านคู่มือ{' '}
              <Link
                href="/blog/condo-moving-thonburi-bangkok"
                className="font-semibold text-amber-300 hover:underline"
              >
                ย้ายคอนโดฝั่งธนบุรีและกรุงเทพฯ
              </Link>{' '}
              ก่อนจองรถ เพื่อคำนวณปริมาณสัมภาระและเวลาขนของให้พอดีกับเที่ยวเดียว
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-start gap-2.5">
              <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-orange-lava" />
              <span>คำถามที่พบบ่อย</span>
            </h2>

            <div className="space-y-3">
              <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <summary className="flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-white marker:text-orange-lava sm:text-base">
                  <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{faqs[0].question}</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{faqs[0].answer}</p>
              </details>

              <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <summary className="flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-white marker:text-orange-lava sm:text-base">
                  <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{faqs[1].question}</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{faqs[1].answer}</p>
              </details>

              <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <summary className="flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-white marker:text-orange-lava sm:text-base">
                  <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{faqs[2].question}</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{faqs[2].answer}</p>
              </details>

              <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <summary className="flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-white marker:text-orange-lava sm:text-base">
                  <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{faqs[3].question}</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{faqs[3].answer}</p>
              </details>

              <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <summary className="flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-white marker:text-orange-lava sm:text-base">
                  <FaPaw aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{faqs[4].question}</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{faqs[4].answer}</p>
              </details>
            </div>
          </section>

          <section className="mt-12 rounded-2xl border border-orange-lava/30 bg-gradient-to-br from-[#0f1c38] to-[#050a14] p-6 text-center sm:p-8">
            <p className="mb-2 text-lg font-bold text-white sm:text-xl">
              จองคิว Pet Taxi กรุงเทพ–ชลบุรี–ระยอง ได้ตลอด 24 ชั่วโมง
            </p>
            <p className="mb-6 text-sm leading-relaxed text-slate-300">
              แจ้งวันเดินทาง ต้นทาง ปลายทาง และข้อมูลสัตว์เลี้ยง ทีมงานจะยืนยันราคาและคิวว่างก่อนเริ่มงานทุกครั้ง
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={SITE.phoneHref}
                aria-label={`โทรจอง Pet Taxi ${SITE.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-lava px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-glow"
              >
                <FaPhone aria-hidden="true" />
                <span>โทร {SITE.phoneDisplay}</span>
              </a>
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`แชท LINE ${SITE.lineId} จองคิว Pet Taxi`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-green/40 bg-line-green/15 px-6 py-3 text-sm font-bold text-line-green transition-colors hover:bg-line-green hover:text-white"
              >
                <FaLine aria-hidden="true" />
                <span>แชท LINE {SITE.lineId}</span>
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-400">
              บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด · สำนักงานจดทะเบียน 232/8 หมู่ 3 ซอยมหาโพธิ 15/1
              ต.มหาโพธิ อ.เก้าเลี้ยว จ.นครสวรรค์ 60230 (ไม่มีสาขากรุงเทพฯ) · ให้บริการรับส่งถึงที่ในฝั่งธนบุรี
              กรุงเทพฯ ปทุมธานี ชลบุรี และระยอง
            </p>
          </section>
        </article>
      </Container>
    </main>
  );
}
