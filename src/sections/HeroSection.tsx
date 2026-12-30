import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import assetRegistryImg from '../assets/Asset registry.png';
import failureTrackingImg from '../assets/Failure Tracking.png';
import inspectionLogsImg from '../assets/Inspection logs.png';
import pmSchedulesImg from '../assets/PM Schedules.png';
import { Container } from '../components/Container';

interface HeroSlide {
  id: string;
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  description: string;
  cardSubtitle: string;
  cardTitle: string;
  image: string;
  href: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'assets',
    eyebrow: 'Vantira · Asset Intelligence',
    titleTop: 'Predict Equipment Failures',
    titleBottom: 'Before They Disrupt Operations',
    description:
      'Monitor equipment conditions, identify potential failures, streamline maintenance schedules, and improve asset reliability with intelligent predictive maintenance insights.',
    cardSubtitle: 'Module 01 · Core',
    cardTitle: 'ASSET REGISTRY',
    image: assetRegistryImg,
    href: '#features',
  },
  {
    id: 'inspections',
    eyebrow: 'Vantira · Field Visibility',
    titleTop: 'INSPECTION',
    titleBottom: 'RECORDS',
    description:
      'Standardize routine equipment walkdowns with structured condition observations, severity classifications, and complete audit trails.',
    cardSubtitle: 'Module 02 · Condition',
    cardTitle: 'INSPECTION LOGS',
    image: inspectionLogsImg,
    href: '#demo',
  },
  {
    id: 'schedules',
    eyebrow: 'Vantira · Preventive Discipline',
    titleTop: 'PREVENTIVE',
    titleBottom: 'SCHEDULES',
    description:
      'Organize recurring maintenance intervals, dispatch corrective work orders, and eliminate missed PM cycles across every facility.',
    cardSubtitle: 'Module 03 · Planning',
    cardTitle: 'PM SCHEDULES',
    image: pmSchedulesImg,
    href: '#demo',
  },
  {
    id: 'failures',
    eyebrow: 'Vantira · Root-Cause History',
    titleTop: 'FAILURE',
    titleBottom: 'TRACKING',
    description:
      'Document breakdowns, severity levels, and resolution statuses to uncover recurring bottlenecks and improve operational decisions.',
    cardSubtitle: 'Module 04 · Analytics',
    cardTitle: 'FAILURE TRACKING',
    image: failureTrackingImg,
    href: '#use-cases',
  },
];

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SLIDES[activeIndex];

  const prevSlide = () =>
    setActiveIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setActiveIndex((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-end overflow-hidden pt-28 pb-14 lg:pb-16 bg-ink-950"
      aria-label="Vantira Hero"
    >
      {/* Full-Bleed Real-World Industrial Background Photo */}
      <AnimatePresence mode="wait">
        <motion.img
          key={current.id}
          src={current.image}
          alt={current.cardTitle}
          initial={{ opacity: 0.35, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Atmospheric Dark-to-Warm Gradient Scrim for Text Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"
        aria-hidden="true"
      />

      <Container className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Column: Dash + Eyebrow + Condensed Uppercase Headline + Description + Action Row */}
          <div className="lg:col-span-5 pb-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="block w-5 h-0.5 bg-white mb-3" />
                <p className="text-xs sm:text-sm font-medium text-white/90 tracking-wide mb-2">
                  {current.eyebrow}
                </p>

                <h1
                  className={`font-condensed font-bold uppercase tracking-tight text-white ${
                    current.titleBottom.length > 16
                      ? 'text-[1.35rem] sm:text-3xl lg:text-[1.65rem] xl:text-[2.05rem] leading-[1.08] whitespace-nowrap'
                      : 'text-5xl sm:text-6xl lg:text-[4.5rem] leading-[0.94]'
                  }`}
                >
                  {current.titleTop}
                  <br />
                  {current.titleBottom}
                </h1>

                <p className="mt-4 text-xs sm:text-sm text-white/85 leading-relaxed max-w-md">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Action Row: Pill Outline CTA + Book a Demo Link */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={current.href}
                className="inline-flex items-center justify-center rounded-full border border-white/65 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-white hover:text-ink-900 transition-colors"
              >
                Explore Our Platform
              </a>

              <a
                href="#contact"
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-limevolt-400 hover:text-white transition-colors ml-1"
              >
                Get Started &rarr;
              </a>
            </div>
          </div>

          {/* Right Column: 4 Tall Vertical Showcase Cards with Real Photos + Carousel Controls */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative h-56 sm:h-64 rounded-2xl overflow-hidden text-left p-4 flex flex-col justify-end transition-all duration-300 ${
                      isActive
                        ? 'ring-2 ring-limevolt-400 shadow-2xl -translate-y-1.5'
                        : 'opacity-85 hover:opacity-100 hover:-translate-y-1'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.cardTitle}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <p className="text-[10px] font-medium text-white/80 tracking-wide">
                        {slide.cardSubtitle}
                      </p>
                      <p className="mt-1 font-condensed text-lg sm:text-xl font-bold uppercase tracking-tight text-white leading-tight">
                        {slide.cardTitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Carousel Controls + Progress Line + Slide Counter (01..04) */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/45 text-white hover:border-limevolt-400 hover:text-limevolt-400 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/45 text-white hover:border-limevolt-400 hover:text-limevolt-400 transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Horizontal Limevolt Progress Bar */}
              <div className="flex-1 h-[2px] bg-white/25 rounded-full overflow-hidden">
                <div
                  className="h-full bg-limevolt-400 transition-all duration-300"
                  style={{
                    width: `${((activeIndex + 1) / HERO_SLIDES.length) * 100}%`,
                  }}
                />
              </div>

              {/* Large Slide Number */}
              <span className="font-condensed text-3xl sm:text-4xl font-bold text-white tracking-tight shrink-0">
                0{activeIndex + 1}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
