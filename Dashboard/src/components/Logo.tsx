import React from 'react';
import faviconImg from '../assets/Favicon .png';
import vantiraLogoImg from '../assets/Vantira Logo .png';

interface LogoMarkProps {
  className?: string;
}

export const LogoMark: React.FC<LogoMarkProps> = ({ className = 'h-9 w-9' }) => (
  <img
    src={faviconImg}
    alt="Vantira"
    className={`object-contain ${className}`}
  />
);

interface LogoProps {
  darkText?: boolean;
  subtitle?: string;
}

export const Logo: React.FC<LogoProps> = ({ darkText = false }) => {
  if (darkText) {
    return (
      <div className="inline-flex items-center rounded-2xl bg-ink-900 px-5 py-2.5 shadow-sm select-none">
        <img
          src={vantiraLogoImg}
          alt="Vantira"
          className="h-14 w-auto max-w-[200px] object-contain"
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center shrink-0 select-none">
      <img
        src={vantiraLogoImg}
        alt="Vantira"
        className="h-14 sm:h-16 w-auto max-w-[210px] object-contain"
      />
    </div>
  );
};
