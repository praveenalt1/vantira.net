import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import aboutFacilityImg from '../assets/about-facility.jpg';
import { Card } from '../components/Card';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { USE_CASES_DATA } from '../data/platformData';

export const UseCasesSection: React.FC = () => {
  return (
    <section id="use-cases" className="py-20 lg:py-28 bg-alabaster-50 border-y border-stone-200/80">
      <Container>
        <SectionHeading
          eyebrow="Industry Use Cases"
          title="Powering Smarter Maintenance Across Industrial Operations"
          description="Vantira supports different industrial environments by addressing equipment management challenges, improving maintenance visibility, and helping teams make informed decisions through structured asset intelligence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {USE_CASES_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Card className="h-full flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-signal-600">
                      {item.metricsLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-500" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink-900 mb-4">
                    {item.industry}
                  </h3>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-alabaster-100 border border-stone-200 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-signal-600 mb-1">
                        Challenges
                      </p>
                      <p className="text-ink-600 text-xs leading-relaxed">
                        {item.challenge}
                      </p>
                    </div>

                    <div className="rounded-xl bg-ink-900 text-white p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-signal-400 mb-1.5">
                        Benefits from Vantira
                      </p>
                      {Array.isArray(item.benefit) ? (
                        <ul className="space-y-1 text-stone-200 text-xs leading-relaxed">
                          {item.benefit.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-signal-400 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-stone-200 text-xs leading-relaxed">
                          {item.benefit}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* 6th Slot: Visual Industrial Facility Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            <div className="group relative h-full min-h-[320px] rounded-2xl overflow-hidden border border-stone-200/90 shadow-glass bg-ink-900">
              <img
                src={aboutFacilityImg}
                alt="Industrial facility maintenance operations"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/35 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                <span className="self-start rounded-full bg-ink-900/80 backdrop-blur-sm border border-limevolt-400/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-limevolt-400">
                  Across Every Facility
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    One Platform for Multi-Site Uptime
                  </h3>
                  <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                    Unify inspections, preventive schedules, and reliability reporting across all your plants.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
