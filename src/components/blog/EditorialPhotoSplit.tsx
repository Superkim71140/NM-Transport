import React from 'react';
import Image from 'next/image';
import { FaCircleCheck } from 'react-icons/fa6';

export interface EditorialPhotoSplitProps {
  imageSrc: string;
  imageAlt: string;
  caption: string;
  badge?: string;
  title: string;
  summary?: string;
  bullets: string[];
  imagePosition?: 'left' | 'right';
}

export function EditorialPhotoSplit({
  imageSrc,
  imageAlt,
  caption,
  badge,
  title,
  summary,
  bullets,
  imagePosition = 'left',
}: EditorialPhotoSplitProps) {
  const isRight = imagePosition === 'right';

  return (
    <div className="nm-editorial-card rounded-2xl p-4 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center">
        <figure className={`md:col-span-5 ${isRight ? 'md:order-2' : ''}`}>
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              loading="lazy"
              quality={75}
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-slate-400 leading-relaxed">
            {caption}
          </figcaption>
        </figure>

        <div className={`md:col-span-7 ${isRight ? 'md:order-1' : ''}`}>
          {badge ? (
            <span className="inline-flex items-center rounded-full border border-orange-lava/30 bg-orange-lava/10 px-2.5 py-0.5 text-[11px] font-semibold text-orange-lava mb-2.5">
              {badge}
            </span>
          ) : null}
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
            {title}
          </h3>
          {summary ? (
            <p className="text-sm text-slate-300 leading-relaxed mb-3.5 line-clamp-2">
              {summary}
            </p>
          ) : null}
          <ul className="space-y-2 text-sm text-slate-200">
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <FaCircleCheck
                  aria-hidden="true"
                  className="text-orange-lava mt-1 shrink-0 text-xs"
                />
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
