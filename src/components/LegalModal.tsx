import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            className="bg-white border border-stone-200 max-w-lg w-full rounded-2xl p-6 sm:p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 rounded-full p-1.5 text-ink-500 hover:text-ink-900 hover:bg-stone-100"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 id="legal-modal-title" className="font-display text-xl font-bold text-ink-900">
              {type === 'privacy' ? 'Privacy Policy (Summary)' : 'Terms of Service (Summary)'}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-ink-600 leading-relaxed">
              {type === 'privacy' ? (
                <>
                  <p>
                    Vantira collects only the contact details voluntarily submitted through demo and
                    inquiry forms on this website to respond to product evaluation requests.
                  </p>
                  <p>
                    Within the Vantira platform, customer equipment registries, inspection records,
                    and maintenance logs remain under the strict governance of the subscribing
                    organization.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    This website provides an overview of Vantira’s equipment reliability and
                    maintenance management platform. Illustrative metrics and proposed roadmap
                    capabilities are clearly labeled.
                  </p>
                  <p>
                    Production platform usage is governed by a formal enterprise subscription
                    agreement, including defined asset tiers, user roles, and service levels.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-ink-900 text-white font-semibold text-xs hover:bg-signal-500 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
