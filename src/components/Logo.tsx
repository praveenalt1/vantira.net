import React from 'react';

interface LogoMarkProps {
  className?: string;
}

/**
 * Custom Vantira industrial reliability emblem:
 * A precision hexagonal housing enclosing a twin-strut "V" and live telemetry node.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Precision Hexagonal Machinery Housing */}
    <path
      d="M18 2.5L31.4 10.25V25.75L18 33.5L4.6 25.75V10.25L18 2.5Z"
      fill="#1C1D1B"
      stroke="#B8E93E"
      strokeOpacity="0.45"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Inner Calibration Ring Segment */}
    <path
      d="M18 6.5L28 12.25V23.75L18 29.5L8 23.75V12.25L18 6.5Z"
      stroke="#9ED428"
      strokeOpacity="0.2"
      strokeWidth="1"
      strokeDasharray="2.5 2.5"
    />
    {/* Twin-Strut Geometric "V" */}
    <path
      d="M11 12.5L18 24.5L25 12.5"
      stroke="#B8E93E"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Precision Telemetry Crossbar / Node */}
    <path
      d="M14.5 12.5L18 18.2L21.5 12.5"
      stroke="#7FB314"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="11.5" r="2" fill="#D2F56B" />
  </svg>
);

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showSubtitle = false,
}) => {
  return (
    <a
      href="#hero"
      className={`inline-flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-limevolt-400 rounded-lg ${className}`}
      aria-label="Vantira Home"
    >
      <LogoMark className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
      <div className="flex flex-col leading-none">
        <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-white group-hover:text-limevolt-300 transition-colors">
          VANTIRA
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[9px] font-mono uppercase tracking-[0.18em] text-limevolt-400/90">
            Reliability OS
          </span>
        )}
      </div>
    </a>
  );
};
