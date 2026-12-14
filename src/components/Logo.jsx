'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white H on a flat teal tile with a coral play notch (same drawing as public/brand/hoxytv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="12" fill="#0f6b66" />
      <path d="M20 17v30M44 17v30M20 32h24" stroke="#ffffff" strokeWidth="7" strokeLinecap="square" fill="none" />
      <path d="M26 50h12l-6 8z" fill="#e8624a" />
    </svg>
  );
}

/** HoxyTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="HoxyTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">HoxyTV</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
