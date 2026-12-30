import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../components/Container';

export const CtaBannerSection: React.FC = () => {
  return (
    <section className="py-12 lg:py-16 bg-alabaster-100" aria-label="Call to action">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-ink-900 p-8 sm:p-12 lg:p-14 text-white shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-limevolt-400/15 border border-limevolt-400/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-limevolt-400 mb-4">
                Ready for Reliability
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.05]">
                Take control of your equipment reliability.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-stone-300 max-w-xl leading-relaxed">
                Centralize asset registries, inspection logs, preventive maintenance schedules,
                and failure tracking in one structured platform.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full bg-limevolt-400 px-6 py-3.5 text-sm font-semibold text-ink-900 hover:bg-limevolt-300 transition-colors shadow-glow"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center rounded-full border border-stone-700 px-6 py-3.5 text-sm font-medium text-white hover:border-limevolt-400 transition-colors"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
