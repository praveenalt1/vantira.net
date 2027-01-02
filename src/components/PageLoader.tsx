import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const PageLoader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-alabaster-100"
          aria-hidden="true"
        >
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-signal-500 animate-ping" />
            <span className="font-display text-xl font-bold tracking-tight text-ink-900">
              VANTIRA
            </span>
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-500">
            Loading Asset Intelligence
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
