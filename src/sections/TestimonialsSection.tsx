import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import danielRobertsImg from '../assets/Daniel Roberts.png';
import jamesMitchellImg from '../assets/James Mitchell.png';
import michaelAndersonImg from '../assets/Michael Anderson.png';
import oliviaThompsonImg from '../assets/Olivia Thompson.png';
import sophiaWilliamsImg from '../assets/Sophia Williams.png';
import { Container } from '../components/Container';
import { TESTIMONIALS_DATA } from '../data/enterpriseData';

const PORTRAITS = [
  michaelAndersonImg,
  sophiaWilliamsImg,
  danielRobertsImg,
  oliviaThompsonImg,
  jamesMitchellImg,
];

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS_DATA.length;
  const current = TESTIMONIALS_DATA[activeIndex];

  // 1 thumbnail on the left + 3 thumbnails on the right, matching the reference layout
  const leftIdx = (activeIndex - 1 + total) % total;
  const rightIndices = [
    (activeIndex + 1) % total,
    (activeIndex + 2) % total,
    (activeIndex + 3) % total,
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <Container>
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 mb-3">
            Customer Perspectives
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] text-ink-900 leading-[1.1]">
            Real Perspectives on
            <br />
            <span className="relative inline-block">
              Smarter Equipment Management
              <span
                className="absolute left-0 right-0 bottom-1 h-2.5 bg-limevolt-400/45 -z-10 rounded-sm"
                aria-hidden="true"
              />
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-600 leading-relaxed max-w-2xl mx-auto">
            Discover how industrial professionals value better asset visibility, organized
            maintenance workflows, and data-driven insights in their everyday operations.
          </p>
        </div>

        {/* Reference Asymmetric Grid: Left Thumb + Large Featured Portrait + Right Quote & 3 Thumbs */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-end">
          {/* Far-Left Small Portrait Thumbnail (Desktop) */}
          <div className="hidden lg:block lg:col-span-2">
            <button
              type="button"
              onClick={() => setActiveIndex(leftIdx)}
              aria-label={`View testimonial from ${TESTIMONIALS_DATA[leftIdx].name}`}
              className="group relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-alabaster-200 border border-stone-200/80 shadow-sm hover:ring-2 hover:ring-limevolt-400 transition-all duration-300"
            >
              <img
                src={PORTRAITS[leftIdx]}
                alt={TESTIMONIALS_DATA[leftIdx].name}
                className="h-full w-full object-cover object-top grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-ink-900/10 group-hover:bg-transparent transition-colors" />
            </button>
          </div>

          {/* Center-Left Large Featured Portrait */}
          <div className="lg:col-span-4">
            <div className="relative w-full aspect-[3/4] max-h-[420px] rounded-2xl overflow-hidden bg-alabaster-200 border border-stone-200/80 shadow-glass">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={PORTRAITS[activeIndex]}
                  alt={current.name}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover object-top"
                />
              </AnimatePresence>
              <span className="absolute top-3.5 left-3.5 rounded-full bg-ink-900/85 backdrop-blur-sm px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-limevolt-400">
                {current.industry}
              </span>
            </div>
          </div>

          {/* Right Column: Stars + Quote + Divider + Author + 3 Bottom Thumbnails */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 lg:pl-3">
            {/* Quote & Author Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="pt-2"
              >
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-limevolt-500 text-limevolt-500"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed max-w-lg">
                  &ldquo;{current.quote}&rdquo;
                </p>

                {/* Short Accent Divider */}
                <div className="w-8 h-[2px] bg-limevolt-500 my-5" aria-hidden="true" />

                {/* Author Name, Role & Carousel Controls */}
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-900">
                      {current.name}
                    </h3>
                    <p className="text-xs text-ink-500 mt-0.5">
                      {current.role} &bull; {current.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 text-ink-600 hover:border-ink-900 hover:bg-ink-900 hover:text-limevolt-400 transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 text-ink-600 hover:border-ink-900 hover:bg-ink-900 hover:text-limevolt-400 transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom 3 Portrait Thumbnails */}
            <div className="grid grid-cols-3 gap-3.5">
              {rightIndices.map((idx) => {
                const item = TESTIMONIALS_DATA[idx];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View testimonial from ${item.name}`}
                    className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-alabaster-200 border border-stone-200/80 shadow-sm hover:ring-2 hover:ring-limevolt-400 transition-all duration-300"
                  >
                    <img
                      src={PORTRAITS[idx]}
                      alt={item.name}
                      className="h-full w-full object-cover object-top grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/75 via-ink-900/20 to-transparent p-2.5 text-left opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[11px] font-semibold text-white truncate">
                        {item.name}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
