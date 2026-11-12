'use strict';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  withLink?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  withLink = true,
}) => {
  // Exact dimensions based on official brand proportions
  const sizeMap = {
    sm: { width: 110, height: 58, imgClass: 'h-9 w-auto' },
    md: { width: 140, height: 74, imgClass: 'h-12 w-auto' },
    lg: { width: 200, height: 105, imgClass: 'h-16 w-auto' },
  };

  const { imgClass } = sizeMap[size];

  const content = (
    <div
      className={`inline-flex items-center gap-2 group transition-transform duration-200 hover:scale-[1.02] ${className}`}
      title="DEQQA | دقّة — Write with precision"
    >
      <div className="relative rounded-lg overflow-hidden bg-brand-ivory p-0.5 shadow-sm border border-brand-lightGray dark:border-brand-purple-surface dark:bg-[#1f0331]/80">
        <Image
          src="/brand/deqqa-logo.jpg"
          alt="DEQQA — دقّة Official Brand Logo"
          width={180}
          height={95}
          priority
          className={`${imgClass} object-contain mix-blend-multiply dark:mix-blend-normal rounded`}
        />
      </div>
      <div className="flex flex-col">
        <span className="font-extrabold text-brand-purple-deep dark:text-brand-gold-soft tracking-wider text-base sm:text-lg leading-tight">
          DEQQA
        </span>
        <span className="text-[10px] sm:text-xs font-semibold text-brand-gold-dark dark:text-brand-gold-soft/80 font-arabic tracking-normal">
          اكتب بدقّة
        </span>
      </div>
    </div>
  );

  if (withLink) {
    return (
      <Link href="/" className="focus:outline-none focus:ring-2 focus:ring-brand-gold-elegant rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
};
