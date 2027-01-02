import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Layers } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { PROBLEM_POINTS, SOLUTION_POINTS } from '../data/platformData';

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-alabaster-100" aria-label="Problem and Solution">
      <Container>
        <SectionHeading
          eyebrow="Why Vantira"
          title="Transforming Equipment Management Through Intelligent Technology"
          description="Vantira brings equipment management, maintenance planning, and asset intelligence together in one platform, helping industrial organizations improve visibility, streamline workflows, and make informed operational decisions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Card (Light with Signal Orange indicators) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl bg-[#FAF9F6] border border-stone-200/90 p-7 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-500/10 text-signal-600 border border-signal-500/20">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal-600">
                  Asset Intelligence
                </span>
                <h3 className="font-display text-xl font-bold text-ink-900">
                  Intelligent Asset Management
                </h3>
              </div>
            </div>
            <ul className="space-y-3.5">
              {PROBLEM_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink-600">
                  <CheckCircle2 className="h-4 w-4 text-signal-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solution Card (Ink Charcoal Contrast Card) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl bg-ink-900 text-white p-7 sm:p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-500 text-white">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal-400">
                  The Vantira Approach
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Operational Excellence
                </h3>
              </div>
            </div>
            <ul className="space-y-3.5">
              {SOLUTION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-stone-200">
                  <CheckCircle2 className="h-4 w-4 text-signal-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
