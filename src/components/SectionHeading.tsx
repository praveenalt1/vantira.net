import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  badgeVariant?: 'electric' | 'amber' | 'teal';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  if (align === 'left') {
    return (
      <div className="mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 mb-3">
            {eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-ink-900 leading-[1.03]">
            {title}
          </h2>
        </div>
        {description && (
          <p className="max-w-md text-sm sm:text-base text-ink-600 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mb-12 md:mb-14 text-center mx-auto">
      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-signal-600 mb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-signal-500" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-ink-900 leading-[1.03]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm sm:text-base text-ink-600 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
