import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Info, Server } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { NVIDIA_CAPABILITIES } from '../data/platformData';

const ARCH_STAGES = [
  'Industrial Monitoring',
  'Computer Vision',
  'Edge Computing',
  'Inference',
  'Vantira Platform',
];

export const NvidiaShowcaseSection: React.FC = () => {
  return (
    <section
      id="technology"
      className="py-20 lg:py-28 bg-alabaster-100 relative overflow-hidden"
    >
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Proposed Technical Capabilities"
          title="NVIDIA Edge & Vision Showcase (Proposed Roadmap)."
          description="A proposed architectural exploration for future visual inspection and edge inference extensions. These capabilities are not part of the current core release."
        />

        {/* Explicit Core Architecture Clarification Banner */}
        <div className="mb-10 rounded-2xl border border-signal-500/30 bg-signal-500/10 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-500 text-white shrink-0">
            <Info className="h-5 w-5" />
          </div>
          <div className="text-sm text-ink-900 leading-relaxed">
            <span className="font-semibold text-signal-600">
              Proposed Showcase Notice:
            </span>{' '}
            The NVIDIA stack shown below represents proposed future technical capabilities.
            The production Vantira core application is a{' '}
            <span className="font-semibold">
              PHP / Laravel + SQL management system
            </span>{' '}
            focused on equipment registries, inspection records, preventive maintenance
            schedules, and failure tracking.
          </div>
        </div>

        {/* 5 NVIDIA Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {NVIDIA_CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl bg-white border border-stone-200/90 p-5 flex flex-col justify-between hover:border-signal-500/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Cpu className="h-4 w-4 text-signal-500 shrink-0" />
                  <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-alabaster-100 text-ink-600 border border-stone-200">
                    {cap.badge}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-ink-900">
                  {cap.name}
                </h3>
                <p className="text-[11px] font-mono text-signal-600 mt-0.5">
                  {cap.role}
                </p>
                <p className="mt-3 text-xs text-ink-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proposed Architecture Flow Diagram */}
        <div className="rounded-2xl bg-ink-900 text-white p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-signal-400">
                Proposed Integration Pipeline
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                End-to-End Proposed Architecture Flow
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-stone-300">
              <Server className="h-4 w-4 text-signal-400" />
              <span>Core Backend: PHP / Laravel + SQL</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {ARCH_STAGES.map((stage, index) => {
              const isLast = index === ARCH_STAGES.length - 1;
              return (
                <React.Fragment key={stage}>
                  <div
                    className={`flex-1 rounded-xl p-4 text-center border ${
                      isLast
                        ? 'bg-signal-500 border-signal-400 text-white shadow-glow'
                        : 'bg-ink-800 border-stone-700 text-white'
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-70 block mb-1">
                      0{index + 1}
                    </span>
                    <span className="font-display text-sm font-bold">{stage}</span>
                  </div>
                  {!isLast && (
                    <div className="flex items-center justify-center text-signal-400 shrink-0">
                      <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
