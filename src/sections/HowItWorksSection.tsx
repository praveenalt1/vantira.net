import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import analyzePerformanceIcon from '../assets/Analyze & Improve Performance.png';
import monitorInspectIcon from '../assets/Monitor & Inspect Equipment.png';
import planMaintenanceIcon from '../assets/Plan & Manage Maintenance.png';
import registerAssetsIcon from '../assets/Register & Organize Assets.png';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { WORKFLOW_STEPS } from '../data/platformData';

gsap.registerPlugin(ScrollTrigger);

const stepIcons = [
  registerAssetsIcon,
  monitorInspectIcon,
  planMaintenanceIcon,
  analyzePerformanceIcon,
];

export const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    if (sectionRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.workflow-step-card',
          { opacity: 0, y: 28, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );

        gsap.to('.workflow-arc-path', {
          strokeDashoffset: -40,
          duration: 1.8,
          repeat: -1,
          ease: 'none',
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="py-20 lg:py-28 bg-white border-y border-stone-200/80 overflow-hidden"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="How We Bring Intelligence to Industrial Operations"
          description="Vantira follows a structured approach to equipment and maintenance management, helping industrial teams organize asset information, monitor conditions, track maintenance activities, and improve operational visibility."
        />

        {/* Animated Horizontal Circular Medallions + Flowing Curved Dashed Arcs */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 pt-4">
          {WORKFLOW_STEPS.map((item, idx) => {
            const iconSrc = stepIcons[idx % stepIcons.length];
            const isActive = idx === activeStep;
            const isLast = idx === WORKFLOW_STEPS.length - 1;
            const curveDown = idx % 2 === 0;

            return (
              <div
                key={item.step}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className="workflow-step-card relative flex flex-col items-center text-center px-2 cursor-pointer"
              >
                {/* Flowing Curved Dashed Connector to Next Step (Desktop) */}
                {!isLast && (
                  <svg
                    viewBox="0 0 120 44"
                    className="hidden lg:block absolute top-11 -right-12 w-24 h-10 pointer-events-none z-0"
                    aria-hidden="true"
                  >
                    <path
                      d={
                        curveDown
                          ? 'M 6 10 Q 60 44 114 10'
                          : 'M 6 34 Q 60 0 114 34'
                      }
                      fill="none"
                      stroke={idx === activeStep ? '#9ED428' : '#A8A29E'}
                      strokeWidth="1.8"
                      strokeDasharray="5 5"
                      className="workflow-arc-path transition-colors duration-300"
                    />
                  </svg>
                )}

                {/* Circular Medallion */}
                <motion.div
                  animate={{
                    y: isActive ? -6 : 0,
                    scale: isActive ? 1.05 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="relative z-10 mb-6"
                >
                  {/* Subtle Pulse Ring on Active Step */}
                  {isActive && (
                    <motion.span
                      layoutId="workflow-active-ring"
                      className="absolute -inset-2 rounded-full border-2 border-limevolt-500/45"
                      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                    />
                  )}

                  {/* Small Number Badge at Top-Left */}
                  <span
                    className={`absolute -top-1 -left-1 z-20 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold shadow-sm transition-colors duration-300 ${isActive
                      ? 'bg-ink-900 text-limevolt-400'
                      : 'bg-white border border-stone-200 text-ink-900'
                      }`}
                  >
                    {idx + 1}
                  </span>

                  <div
                    className={`flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full transition-all duration-300 ${isActive
                      ? 'bg-white shadow-glow border border-limevolt-500/50'
                      : 'bg-alabaster-50/70 border border-dashed border-stone-300'
                      }`}
                  >
                    <motion.div
                      animate={{ rotate: isActive ? [0, -6, 6, 0] : 0 }}
                      transition={{ duration: 0.6 }}
                      className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors duration-300 ${isActive
                        ? 'bg-limevolt-400 text-ink-900'
                        : 'bg-sage-100/80 text-sage-700'
                        }`}
                    >
                      <img
                        src={iconSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-7 w-7 object-contain"
                      />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Title, Concise Copy & Outcome */}
                <h3
                  className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 ${isActive ? 'text-limevolt-600' : 'text-ink-900'
                    }`}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-ink-600 leading-relaxed max-w-[260px]">
                  {item.description}
                </p>
                <span
                  className={`mt-4 inline-block rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors duration-300 ${isActive
                    ? 'bg-ink-900 text-limevolt-400 border border-ink-900'
                    : 'bg-alabaster-100 border border-stone-200 text-ink-600'
                    }`}
                >
                  {item.outcome}
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
