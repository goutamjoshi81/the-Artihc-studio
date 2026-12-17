import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ variant = 'dark', showText = true, size = 'default', className = '' }) {
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#F7F5F0' : '#0B0B0A';
  const textColor = isLight ? '#F7F5F0' : '#0B0B0A';
  const subColor = isLight ? 'rgba(247, 245, 240, 0.58)' : 'rgba(11, 11, 10, 0.58)';

  const monogramSize = size === 'large' ? 42 : size === 'small' ? 28 : 34;

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group select-none ${className}`}
      aria-label="THE ARTIHC STUDIO Homepage"
    >
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ width: monogramSize, height: monogramSize }}
      >
        <svg
          viewBox="0 0 100 100"
          width={monogramSize}
          height={monogramSize}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        >
          <rect x="14" y="24" width="8" height="52" fill={strokeColor} />
          <rect x="27" y="29" width="8" height="47" fill={strokeColor} />
          <rect x="40" y="29" width="8" height="47" fill={strokeColor} />
          <path
            d="M14 24 H56 C74 24 82 36 82 52 V76 H94 V79 H58 V76 H74 V52 C74 38 68 30 54 30 H14 V24 Z"
            fill={strokeColor}
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className="font-display font-semibold tracking-[0.14em] uppercase"
            style={{
              color: textColor,
              fontSize: size === 'large' ? '1.05rem' : size === 'small' ? '0.82rem' : '0.94rem'
            }}
          >
            THE ARTIHC STUDIO
          </span>
          <span
            className="font-sans tracking-[0.2em] uppercase mt-1"
            style={{
              color: subColor,
              fontSize: '0.6rem'
            }}
          >
            Architecture &middot; Interiors
          </span>
        </div>
      )}
    </Link>
  );
}
