import React from 'react';
import { FaCircleCheck, FaPhoneVolume, FaLine, FaTruckFast } from 'react-icons/fa6';
import { SITE } from '../../data/site-config';

export interface DirectAnswerFact {
  label: string;
  value: string;
}

export interface DirectAnswerPriceRow {
  service: string;
  startingPrice: string;
  note: string;
}

export interface DirectAnswerBoxProps {
  /** The natural-language question the box answers (AEO query framing). */
  question: string;
  /** Concise 40–60 word direct answer. Must be a complete, citation-ready sentence. */
  answer: string;
  /** 3–5 scannable fact bullets (coverage, vehicle, hours, contact). */
  facts: DirectAnswerFact[];
  /** Transparent starting-price table rows. */
  priceRows: DirectAnswerPriceRow[];
  /** Optional heading id for anchor navigation. */
  headingId?: string;
  /** Layout density variant (defaults to 'compact' for sleek 2-column desktop split). */
  variant?: 'compact' | 'default';
  className?: string;
}

/**
 * DirectAnswerBox
 *
 * AEO / GEO surface for Google AI Overviews, ChatGPT, Perplexity and Gemini.
 * Preserves semantic <h2>, <p>, <dl>, and <table> (with <caption> & <th scope>)
 * in a compact, scannable 2-column executive layout. Zero JS, zero CLS.
 */
export function DirectAnswerBox({
  question,
  answer,
  facts,
  priceRows,
  headingId,
  variant = 'compact',
  className = '',
}: DirectAnswerBoxProps) {
  const isCompact = variant === 'compact';

  return (
    <section
      aria-labelledby={headingId ?? 'direct-answer-heading'}
      className={`relative w-full overflow-hidden rounded-2xl border border-orange-lava/25 bg-gradient-to-br from-[#0f1c38]/95 via-[#0a1428]/95 to-[#050a14]/95 shadow-[0_14px_40px_rgba(0,0,0,0.4)] ${className}`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-44 w-44 rounded-full bg-orange-lava/15 blur-3xl"
      />

      <div className={`relative z-10 ${isCompact ? 'p-5 sm:p-7 lg:p-8' : 'p-6 sm:p-8 lg:p-10'}`}>
        <div
          className={
            isCompact
              ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8'
              : 'space-y-6'
          }
        >
          {/* Left Column: Eyebrow + Question + Answer + Hairline <dl> */}
          <div className={isCompact ? 'lg:col-span-5' : undefined}>
            <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold tracking-wide text-orange-lava">
              <span className="h-3.5 w-1 rounded-full bg-orange-lava" aria-hidden="true" />
              <FaTruckFast aria-hidden="true" className="text-[13px]" />
              <span>สรุปบริการและราคาเบื้องต้น</span>
            </div>

            <h2
              id={headingId ?? 'direct-answer-heading'}
              className="mb-2.5 text-lg font-extrabold leading-snug text-white sm:text-xl lg:text-2xl"
            >
              {question}
            </h2>

            <p className="mb-4 text-sm leading-relaxed text-slate-300">{answer}</p>

            <dl className="grid grid-cols-1 gap-x-4 gap-y-3 border-t border-white/10 pt-4 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-start gap-2">
                  <FaCircleCheck
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[12px] text-line-green"
                  />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold tracking-wide text-slate-400">
                      {fact.label}
                    </dt>
                    <dd className="text-xs font-medium leading-snug text-white sm:text-[13px]">
                      {fact.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Compact Pricing Table + Disclaimer + Inline CTAs */}
          <div className={isCompact ? 'lg:col-span-7 flex flex-col justify-between' : undefined}>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  ตารางราคาเริ่มต้นค่าบริการของ N&amp;M18 TRANSPORT (ราคาประเมินตามระยะทางจริงและปริมาณสัมภาระ)
                </caption>
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.06] text-[11px] uppercase tracking-wider text-slate-300">
                    <th scope="col" className="px-3 py-2 font-bold">
                      บริการ
                    </th>
                    <th scope="col" className="px-3 py-2 font-bold">
                      ราคาเริ่มต้น
                    </th>
                    <th scope="col" className="hidden px-3 py-2 font-bold sm:table-cell">
                      หมายเหตุ
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {priceRows.map((row) => (
                    <tr
                      key={row.service}
                      className="align-top transition-colors hover:bg-white/[0.03]"
                    >
                      <th scope="row" className="px-3 py-2.5 font-semibold text-white">
                        {row.service}
                        <span className="mt-0.5 block text-xs font-normal text-slate-400 sm:hidden">
                          {row.note}
                        </span>
                      </th>
                      <td className="whitespace-nowrap px-3 py-2.5 font-bold text-orange-lava">
                        {row.startingPrice}
                      </td>
                      <td className="hidden px-3 py-2.5 text-xs text-slate-300 sm:table-cell sm:text-sm">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              * ราคาเริ่มต้นสำหรับระยะทางสั้นในกรุงเทพฯ-ปริมณฑล ราคาจริงประเมินตามระยะทางจริง
              ปริมาณของ จำนวนชั้น/ลิฟต์ และคนยกของ โดยแจ้งราคาสุทธิก่อนเริ่มงาน
            </p>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <a
                href={SITE.phoneHref}
                aria-label={`โทรจองรถกับ N&M18 TRANSPORT ${SITE.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-5 py-2.5 text-xs font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02] sm:text-sm"
              >
                <FaPhoneVolume aria-hidden="true" />
                <span>โทร {SITE.phoneDisplay}</span>
              </a>
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`แชท LINE ${SITE.lineId} เพื่อประเมินราคาฟรีกับ N&M18 TRANSPORT`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-green/40 bg-line-green/15 px-5 py-2.5 text-xs font-bold text-line-green transition-colors hover:bg-line-green hover:text-white sm:text-sm"
              >
                <FaLine aria-hidden="true" className="text-base" />
                <span>แชท LINE {SITE.lineId}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DirectAnswerBox;
