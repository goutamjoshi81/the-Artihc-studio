import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ variant = 'dark', size = 'default', className = '' }) {
  const isLight = variant === 'light';

  const heightClass =
    size === 'large'
      ? 'h-11 sm:h-12'
      : size === 'small'
      ? 'h-8 sm:h-9'
      : 'h-9 sm:h-11';

  return (
    <Link
      to="/"
      className={`inline-flex items-center group select-none shrink-0 ${className}`}
      aria-label="THE ARTIHC STUDIO Homepage"
    >
      <img
        src="/studio-logo.png"
        alt="THE ARTIHC STUDIO — Interior, Architecture, Planning"
        className={`${heightClass} w-auto max-w-[185px] sm:max-w-[240px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
        style={isLight ? { filter: 'invert(1) brightness(1.05)' } : undefined}
      />
    </Link>
  );
}
