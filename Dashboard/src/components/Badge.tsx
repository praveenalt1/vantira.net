import React from 'react';

type BadgeTone = 'lime' | 'green' | 'amber' | 'red' | 'slate' | 'dark' | 'blue';

const toneClasses: Record<BadgeTone, string> = {
  lime: 'bg-limevolt-400/20 text-sage-700 border-limevolt-500/40',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  red: 'bg-red-50 text-red-700 border-red-200',
  slate: 'bg-alabaster-100 text-ink-600 border-alabaster-300',
  dark: 'bg-ink-900 text-limevolt-300 border-ink-800',
  blue: 'bg-sky-50 text-sky-700 border-sky-200',
};

const dotClasses: Record<BadgeTone, string> = {
  lime: 'bg-limevolt-600',
  green: 'bg-emerald-500',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
  slate: 'bg-ink-500',
  dark: 'bg-limevolt-400',
  blue: 'bg-sky-500',
};

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  tone = 'slate',
  dot = false,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${toneClasses[tone]} ${className}`}
  >
    {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotClasses[tone]}`} />}
    {children}
  </span>
);

export function getStatusTone(status: string): BadgeTone {
  switch (status) {
    case 'Operational':
    case 'Completed':
    case 'Passed':
    case 'Resolved':
    case 'Active':
    case 'Good':
      return 'lime';
    case 'In Progress':
    case 'Investigating':
    case 'Scheduled':
    case 'Blue':
      return 'blue';
    case 'Warning':
    case 'Under Maintenance':
    case 'Attention Required':
    case 'Action Needed':
    case 'Fair':
    case 'On Leave':
    case 'High':
      return 'amber';
    case 'Offline':
    case 'Overdue':
    case 'Critical':
    case 'Open':
      return 'red';
    case 'Admin':
      return 'dark';
    default:
      return 'slate';
  }
}
