'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AcademicDocument } from '../types/store';

interface BookMockup3DProps {
  document: AcademicDocument;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BookMockup3D: React.FC<BookMockup3DProps> = ({
  document,
  size = 'md',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const dimensions = {
    sm: 'w-32 h-44',
    md: 'w-44 h-60',
    lg: 'w-56 h-76',
  }[size];

  return (
    <div className={`book-perspective inline-block select-none ${className}`}>
      <div
        className={`book-3d relative ${dimensions} rounded-r-md rounded-l-[3px] bg-slate-900 overflow-visible`}
      >
        {/* Right-side layered paper edge */}
        <div
          aria-hidden="true"
          className="book-pages-edge absolute top-[3px] bottom-[3px] -right-[7px] w-[7px] rounded-r-xs border-y border-r border-slate-300/70 dark:border-slate-600/60"
        />

        {/* Cover Surface */}
        <div
          className="relative w-full h-full rounded-r-md rounded-l-[3px] overflow-hidden border border-white/15 flex flex-col justify-between"
          style={{ backgroundColor: document.spineColor }}
        >
          {/* Background Cover Art with Resilient Fallback */}
          {!imgError ? (
            <Image
              src={document.coverImage}
              alt={`Bìa chuyên khảo ${document.title}`}
              fill
              sizes="(max-width: 768px) 160px, 224px"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="object-cover opacity-55 mix-blend-luminosity scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950 opacity-90"
            />
          )}

          {/* Measured Contrast Scrim for Cover Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/45 to-slate-950/90"
          />

          {/* Book Spine Crease Highlight */}
          <div
            aria-hidden="true"
            className="book-spine-crease absolute inset-y-0 left-0 w-4 z-20 pointer-events-none"
          />

          {/* Top Editorial Imprint Header */}
          <div className="relative z-10 pl-5 pr-3 pt-3 flex items-center justify-between gap-1 text-[10px] font-mono-tabular tracking-wider text-amber-300/90 border-b border-white/10 pb-2 whitespace-nowrap">
            <span>{size === 'sm' ? 'EULERIA' : 'EULERIA PRESS'}</span>
            <span>M.0{document.moduleOrder}</span>
          </div>

          {/* Center Geometric Foil Emblem & Title */}
          <div className="relative z-10 pl-5 pr-3.5 my-auto py-2">
            <div className="text-[10px] font-mono-tabular text-slate-300/90 mb-1">
              {document.category} · {document.level}
            </div>
            <h4
              className={`font-serif-academic font-semibold text-white leading-snug tracking-tight line-clamp-3 ${
                size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-lg' : 'text-sm'
              }`}
            >
              {document.title}
            </h4>
            {size !== 'sm' && (
              <p className="mt-1.5 text-[11px] text-slate-300/80 line-clamp-2 leading-relaxed">
                {document.authors.join(' · ')}
              </p>
            )}
          </div>

          {/* Bottom Technical Specs Footer on Cover */}
          <div className="relative z-10 pl-5 pr-3 pb-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-tabular text-slate-300/85">
            <span>{document.code}</span>
            <span>{document.pages} tr.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
