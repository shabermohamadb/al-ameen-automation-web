import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Official AL AMEEN AUTOMATION brand logo.
 * Uses transparent dark-on-light and white+gold-on-navy exports.
 */
export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const src = variant === 'light' ? '/brand/logo-light.png' : '/brand/logo-dark.png';

  return (
    <Link
      to="/"
      className={`group inline-flex shrink-0 items-center focus:outline-none ${className}`}
      aria-label="Al Ameen Automation — Home"
    >
      <img
        src={src}
        alt="Al Ameen Automation — Smart Access • Strong Security"
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
          variant === 'light' ? 'h-11 sm:h-12' : 'h-11 sm:h-12'
        }`}
        width={192}
        height={60}
      />
    </Link>
  );
}
