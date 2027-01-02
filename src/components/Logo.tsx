import React from 'react';
import { useLocation } from 'react-router-dom';
import faviconImg from '../assets/Favicon.png';
import vantiraLogo from '../assets/Vantira Logo.png';

interface LogoMarkProps {
  className?: string;
}

/**
 * Vantira emblem mark using Favicon asset.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({ className = 'h-8 w-8' }) => (
  <img
    src={faviconImg}
    alt=""
    aria-hidden="true"
    className={`object-contain ${className}`}
  />
);

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showSubtitle = false,
}) => {
  const { pathname } = useLocation();
  const homeHref = pathname.replace(/\/+$/, '') === '/product' ? '/#hero' : '#hero';

  return (
    <a
      href={homeHref}
      className={`inline-flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-limevolt-400 rounded-lg ${className}`}
      aria-label="Vantira Home"
    >
      <img
        src={vantiraLogo}
        alt="Vantira"
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
          showSubtitle ? 'h-20 -my-4' : 'h-16 -my-3 sm:h-[72px] sm:-my-3.5'
        }`}
      />
    </a>
  );
};
