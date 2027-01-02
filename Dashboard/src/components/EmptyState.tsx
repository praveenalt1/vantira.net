import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center text-center py-14 px-6">
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-100 text-sage-700 border border-sage-200 mb-4">
      <Icon className="h-6 w-6" />
    </div>
    <h4 className="text-base font-bold text-ink-900">{title}</h4>
    <p className="mt-1.5 text-sm text-ink-500 max-w-sm">{description}</p>
    {actionLabel && onAction && (
      <button type="button" onClick={onAction} className="v-btn-primary mt-5">
        {actionLabel}
      </button>
    )}
  </div>
);
