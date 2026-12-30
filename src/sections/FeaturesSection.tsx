import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  CalendarClock,
  ClipboardCheck,
  Database,
  History,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Card } from '../components/Card';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { FEATURES_DATA } from '../data/platformData';

const iconRegistry = {
  Database,
  ClipboardCheck,
  CalendarClock,
  Wrench,
  AlertTriangle,
  BarChart3,
  ShieldCheck,
  History,
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-alabaster-50 border-y border-stone-200/80">
      <Container>
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Intelligent Capabilities for Smarter Equipment Management"
          description="Vantira combines asset intelligence, predictive maintenance, and equipment monitoring capabilities to help industrial teams improve reliability, streamline maintenance workflows, and make informed operational decisions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES_DATA.map((feature, idx) => {
            const Icon = iconRegistry[feature.iconName];
            const isOrange = feature.accent === 'amber';
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <Card className="h-full flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-ink-500">
                        0{idx + 1}
                      </span>
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${isOrange
                            ? 'bg-signal-500/10 text-signal-600 border-signal-500/20'
                            : 'bg-alabaster-100 text-ink-900 border-stone-200'
                          }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink-900 tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-stone-200/80 space-y-1.5">
                    {feature.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-ink-600"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-signal-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
