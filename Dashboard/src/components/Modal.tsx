import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const sizeClasses = {
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className={`animate-slide-up w-full ${sizeClasses[size]} rounded-3xl bg-white border border-alabaster-300 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-alabaster-200 bg-alabaster-50/70">
          <div>
            <h3 className="text-lg font-bold text-ink-900 tracking-tight">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-ink-500">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-ink-500 hover:bg-alabaster-200 hover:text-ink-900 transition"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5 flex-1">{children}</div>
      </div>
    </div>
  );
};

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  loading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Delete Record',
  loading = false,
}) => (
  <Modal open={open} onClose={onClose} title={title} size="md">
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 border border-red-200">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm text-ink-600 leading-relaxed">{description}</p>
        <p className="mt-2 text-xs font-medium text-ink-500">
          This action cannot be undone and will be logged in the Admin Audit Trail.
        </p>
      </div>
    </div>
    <div className="mt-6 flex items-center justify-end gap-2.5">
      <button type="button" onClick={onClose} className="v-btn-secondary">
        Cancel
      </button>
      <button
        type="button"
        onClick={onConfirm}
        disabled={loading}
        className="v-btn-danger"
      >
        {loading ? 'Deleting...' : confirmLabel}
      </button>
    </div>
  </Modal>
);
