import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  amberGlow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  amberGlow = false,
}) => {
  return (
    <div
      className={`rounded-2xl p-6 bg-[#FAF9F6] border border-stone-200/90 ${
        hover
          ? amberGlow
            ? 'transition-all duration-300 hover:border-signal-500/60 hover:shadow-glow hover:-translate-y-0.5'
            : 'transition-all duration-300 hover:border-stone-400 hover:shadow-glass hover:-translate-y-0.5'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
