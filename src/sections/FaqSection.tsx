import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { FAQ_DATA } from '../data/enterpriseData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-alabaster-50 border-y border-stone-200/80">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Everything You Need to Know About Smarter Maintenance"
          description="Have questions about Vantira and how it supports your equipment management needs? Find answers to common questions about our platform, capabilities, and maintenance solutions."
          align="center"
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQ_DATA.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-stone-200/90 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-alabaster-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-500"
                >
                  <span className="font-display font-semibold text-sm sm:text-base text-ink-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-signal-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-2 text-sm text-ink-600 leading-relaxed border-t border-stone-100">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
