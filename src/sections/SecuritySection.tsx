import React from 'react';
import { motion } from 'framer-motion';
import { Check, FileCheck2, History, Lock, ShieldCheck } from 'lucide-react';
import { Card } from '../components/Card';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { SECURITY_PILLARS } from '../data/enterpriseData';

const pillarIcons = [Lock, ShieldCheck, History, FileCheck2];

export const SecuritySection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-alabaster-50 border-y border-stone-200/80">
      <Container>
        <SectionHeading
          eyebrow="Governance & Readiness"
          title="Security, Governance & Enterprise Readiness."
          description="Built so industrial organizations can trust their maintenance records—from role-scoped access to audit-friendly operational history."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECURITY_PILLARS.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Card className="h-full bg-white">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-signal-400 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                        {pillar.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {pillar.controls.map((control) => (
                          <li
                            key={control}
                            className="flex items-start gap-2 text-xs text-ink-600"
                          >
                            <Check className="h-3.5 w-3.5 text-signal-500 shrink-0 mt-0.5" />
                            <span>{control}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
