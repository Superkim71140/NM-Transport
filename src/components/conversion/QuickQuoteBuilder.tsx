'use client';

import React, { useMemo, useState } from 'react';
import {
  FaLine,
  FaPhoneVolume,
  FaCopy,
  FaCircleCheck,
  FaWandMagicSparkles,
} from 'react-icons/fa6';
import { SERVICE_AREAS_MASTER } from '../../data/service-areas-master';
import { SITE } from '../../data/site-config';

export interface QuickQuoteBuilderProps {
  /** Preselected service type (value must match SERVICE_OPTIONS). */
  defaultService?: string;
  /** Preselected origin area label or district value (e.g. "บางแค (กรุงเทพมหานคร)"). */
  defaultOrigin?: string;
  /** Preselected destination area label or province/district value. */
  defaultDestination?: string;
  /** Shown above the builder to give context on the host page. */
  title?: string;
  intro?: string;
  className?: string;
}

const SERVICE_OPTIONS = [
  'ย้ายบ้าน',
  'ย้ายคอนโด',
  'ย้ายหอพัก',
  'ขนเฟอร์นิเจอร์ชิ้นใหญ่',
  'ส่งมอเตอร์ไซค์ / บิ๊กไบค์',
  'รับส่งสัตว์เลี้ยง (Pet Taxi)',
  'ขนส่งสินค้าโรงงาน / พาเลท / เหมาคัน',
] as const;

/** Grouped origin/destination options derived from the master dataset. */
const AREA_OPTIONS = [...SERVICE_AREAS_MASTER]
  .sort((a, b) => a.province.localeCompare(b.province, 'th') || a.thaiName.localeCompare(b.thaiName, 'th'))
  .map((district) => ({
    value: `${district.thaiName} (${district.province})`,
    label: `${district.thaiName} — ${district.province}`,
    group: district.province,
  }));

const AREA_GROUPS = Array.from(new Set(AREA_OPTIONS.map((option) => option.group)));

const OTHER = 'อื่น ๆ (พิมพ์ระบุด้านล่าง)';

function resolveInitialArea(initialValue?: string): { select: string; other: string } {
  if (!initialValue) return { select: '', other: '' };
  const exact = AREA_OPTIONS.find((opt) => opt.value === initialValue || opt.label === initialValue);
  if (exact) return { select: exact.value, other: '' };
  return { select: OTHER, other: initialValue };
}

/**
 * QuickQuoteBuilder
 *
 * SXO component: turns a vague "how much?" visit into a structured, copy-ready
 * quote request in three taps, without a server round-trip and without storing
 * any personal data.
 *
 * Why this shape:
 *  - A short progressive flow (service → route → extras) beats a long form on
 *    mobile, where most of this traffic lands.
 *  - The generated message is plain Thai prose the owner can read at a glance,
 *    and it can be copied or sent via LINE/tel — no lead is lost to a broken form.
 *  - Every option comes from service-areas-master.ts, so the customer can only
 *    pick areas the business actually serves.
 */
export function QuickQuoteBuilder({
  defaultService = 'ย้ายคอนโด',
  defaultOrigin,
  defaultDestination,
  title = 'เช็คราคาไวใน 3 ขั้นตอน',
  intro = 'เลือกประเภทบริการและพื้นที่ ทีมงานจะสร้างข้อความสรุปให้คัดลอกส่งทาง LINE ได้ทันที',
  className = '',
}: QuickQuoteBuilderProps) {
  const initialOrigin = resolveInitialArea(defaultOrigin);
  const initialDestination = resolveInitialArea(defaultDestination);

  const [service, setService] = useState<string>(
    SERVICE_OPTIONS.includes(defaultService as (typeof SERVICE_OPTIONS)[number])
      ? defaultService
      : SERVICE_OPTIONS[0]
  );
  const [origin, setOrigin] = useState<string>(initialOrigin.select);
  const [destination, setDestination] = useState<string>(initialDestination.select);
  const [originOther, setOriginOther] = useState<string>(initialOrigin.other);
  const [destinationOther, setDestinationOther] = useState<string>(initialDestination.other);
  const [movers, setMovers] = useState<'yes' | 'no' | 'unsure'>('unsure');
  const [floors, setFloors] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const originValue = origin === OTHER ? originOther.trim() : origin;
  const destinationValue = destination === OTHER ? destinationOther.trim() : destination;
  const isPet = service.includes('สัตว์เลี้ยง');
  const isMoto = service.includes('มอเตอร์ไซค์');
  const isCargo = service.includes('โรงงาน') || service.includes('พาเลท');

  const message = useMemo(() => {
    const moversLabel =
      movers === 'yes' ? 'ต้องการคนยกของ' : movers === 'no' ? 'ไม่ต้องการคนยกของ (มีคนยกเอง)' : 'ยังไม่แน่ใจเรื่องคนยกของ';

    const lines = [
      `สนใจเช็คราคาค่าบริการ ${SITE.name}`,
      `• บริการ: ${service}`,
      `• ต้นทาง: ${originValue || '(ยังไม่ระบุ)'}`,
      `• ปลายทาง: ${destinationValue || '(ยังไม่ระบุ)'}`,
      `• ${moversLabel}`,
    ];

    if (floors.trim()) lines.push(`• ชั้น / ลิฟต์: ${floors.trim()}`);
    if (date.trim()) lines.push(`• วันที่สะดวก: ${date.trim()}`);
    if (isMoto) lines.push('• รุ่นรถมอเตอร์ไซค์: (จะส่งรูปให้ทางแชท)');
    if (isPet) lines.push('• ชนิด/ขนาดสัตว์เลี้ยง และกรงเดินทาง: (จะส่งรายละเอียดให้ทางแชท)');
    if (isCargo) lines.push('• ประเภทสินค้า / จำนวนพาเลท / น้ำหนัก: (จะส่งรูปให้ทางแชท)');
    lines.push('• ต้องการให้ประเมินราคาและแนะนำรถที่เหมาะกับงานนี้');

    return lines.join('\n');
  }, [service, originValue, destinationValue, movers, floors, date, isMoto, isPet, isCargo]);

  const canGenerate = Boolean(originValue && destinationValue);
  const lineHref = canGenerate
    ? `https://line.me/R/oaMessage/@952yyanc/?${encodeURIComponent(message)}`
    : SITE.lineUrl;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleLineOpen() {
    if (!canGenerate || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(message)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {});
  }

  const selectClass =
    'w-full rounded-xl border border-white/15 bg-[#0a1428] px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-orange-lava/70 focus:ring-2 focus:ring-orange-lava/30';

  return (
    <section
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f1c38]/90 via-[#0a1428]/95 to-[#050a14]/95 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-orange-lava/15 blur-3xl"
      />

      <div className="relative z-10">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-orange-lava/30 bg-orange-lava/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-lava">
          <FaWandMagicSparkles aria-hidden="true" />
          <span>Quick Quote</span>
        </span>

        <h2 className="mb-2 text-xl font-extrabold text-white sm:text-2xl">{title}</h2>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-slate-300">{intro}</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Service */}
          <div>
            <label htmlFor="qq-service" className="mb-1.5 block text-xs font-semibold text-slate-300">
              1. ประเภทบริการ
            </label>
            <select
              id="qq-service"
              className={selectClass}
              value={service}
              onChange={(event) => setService(event.target.value)}
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Movers */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-300">
              2. คนยกของ
            </span>
            <div className="flex gap-2" role="group" aria-label="ต้องการคนยกของหรือไม่">
              {[
                { value: 'yes', label: 'ต้องการ' },
                { value: 'no', label: 'ไม่ต้องการ' },
                { value: 'unsure', label: 'ยังไม่แน่ใจ' },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setMovers(option.value as 'yes' | 'no' | 'unsure')}
                  aria-pressed={movers === option.value}
                  className={`flex-1 rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors ${
                    movers === option.value
                      ? 'border-orange-lava bg-orange-lava text-white'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-orange-lava/50 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Origin */}
          <div>
            <label htmlFor="qq-origin" className="mb-1.5 block text-xs font-semibold text-slate-300">
              3. ต้นทาง
            </label>
            <select
              id="qq-origin"
              className={selectClass}
              value={origin}
              onChange={(event) => setOrigin(event.target.value)}
            >
              <option value="">เลือกเขต/อำเภอต้นทาง</option>
              {AREA_GROUPS.map((group) => (
                <optgroup key={group} label={group}>
                  {AREA_OPTIONS.filter((option) => option.group === group).map((option) => (
                    <option key={`origin-${option.value}`} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={OTHER}>{OTHER}</option>
            </select>
            {origin === OTHER && (
              <input
                type="text"
                value={originOther}
                onChange={(event) => setOriginOther(event.target.value)}
                placeholder="เช่น อ.บ้านโป่ง จ.ราชบุรี"
                className={`${selectClass} mt-2`}
                aria-label="ระบุต้นทางอื่น ๆ"
              />
            )}
          </div>

          {/* Destination */}
          <div>
            <label
              htmlFor="qq-destination"
              className="mb-1.5 block text-xs font-semibold text-slate-300"
            >
              4. ปลายทาง
            </label>
            <select
              id="qq-destination"
              className={selectClass}
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            >
              <option value="">เลือกเขต/อำเภอปลายทาง</option>
              {AREA_GROUPS.map((group) => (
                <optgroup key={group} label={group}>
                  {AREA_OPTIONS.filter((option) => option.group === group).map((option) => (
                    <option key={`dest-${option.value}`} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={OTHER}>{OTHER}</option>
            </select>
            {destination === OTHER && (
              <input
                type="text"
                value={destinationOther}
                onChange={(event) => setDestinationOther(event.target.value)}
                placeholder="เช่น เมืองพัทยา จ.ชลบุรี"
                className={`${selectClass} mt-2`}
                aria-label="ระบุปลายทางอื่น ๆ"
              />
            )}
          </div>

          {/* Floors */}
          <div>
            <label htmlFor="qq-floors" className="mb-1.5 block text-xs font-semibold text-slate-300">
              5. ชั้น / ลิฟต์ (ไม่บังคับ)
            </label>
            <input
              id="qq-floors"
              type="text"
              value={floors}
              onChange={(event) => setFloors(event.target.value)}
              placeholder="เช่น ชั้น 4 มีลิฟต์ / ชั้น 2 ไม่มีลิฟต์"
              className={selectClass}
            />
          </div>

          {/* Date */}
          <div>
            <label htmlFor="qq-date" className="mb-1.5 block text-xs font-semibold text-slate-300">
              6. วันที่สะดวก (ไม่บังคับ)
            </label>
            <input
              id="qq-date"
              type="text"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              placeholder="เช่น เสาร์นี้ / 30 พ.ย."
              className={selectClass}
            />
          </div>
        </div>

        {/* Generated message */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              ข้อความสรุปสำหรับส่งให้ทีมงาน
            </p>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!canGenerate}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors enabled:hover:border-orange-lava/60 enabled:hover:text-orange-lava disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copied ? (
                <>
                  <FaCircleCheck aria-hidden="true" className="text-line-green" />
                  คัดลอกแล้ว
                </>
              ) : (
                <>
                  <FaCopy aria-hidden="true" />
                  คัดลอกข้อความ
                </>
              )}
            </button>
          </div>
          <pre
            aria-live="polite"
            className="max-h-52 overflow-auto whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-200"
          >
            {message}
          </pre>
          {!canGenerate && (
            <p className="mt-2 text-xs text-amber-300">
              เลือกต้นทางและปลายทางก่อน เพื่อให้ข้อความสรุปครบถ้วน
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={lineHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLineOpen}
            aria-label={`ส่งข้อมูลเช็คราคาทาง LINE ${SITE.lineId}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-line-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#05a84a]"
          >
            <FaLine aria-hidden="true" className="text-lg" />
            <span>{copied && canGenerate ? 'คัดลอกแล้ว · เปิด LINE' : 'ส่งข้อมูลเช็คราคาทาง LINE'}</span>
          </a>
          <a
            href={SITE.phoneHref}
            aria-label={`โทร ${SITE.phoneDisplay} เพื่อเช็คราคา`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-lava to-orange-glow px-6 py-3 text-sm font-bold text-white shadow-neon-orange transition-transform hover:scale-[1.02]"
          >
            <FaPhoneVolume aria-hidden="true" />
            <span>โทร {SITE.phoneDisplay}</span>
          </a>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
          * ข้อมูลนี้ใช้สร้างข้อความสำหรับสอบถามราคาเท่านั้น ไม่มีการบันทึกหรือส่งข้อมูลจากหน้านี้โดยอัตโนมัติ
        </p>
      </div>
    </section>
  );
}

export default QuickQuoteBuilder;
