import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, X, Zap } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { PRICING_TIERS } from '../data/enterpriseData';

const EXCLUDED_FEATURES: Record<string, string[]> = {
  essential: [
    'Equipment Failure Tracking',
    'Reliability Trend Analysis',
    'Predictive Maintenance Insights',
  ],
  professional: [
    'Predictive Maintenance Insights',
    'Dedicated Implementation Support',
  ],
  enterprise: [],
};

export const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Subscription Plans"
          title="Invest in Reliability, Grow with Intelligence"
          description="Get the tools your teams need to organize assets, monitor equipment conditions, and manage maintenance activities through flexible subscription options."
        />

        {/* 3-Column Pricing Cards (Matches Reference Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {PRICING_TIERS.map((tier, idx) => {
            const price = tier.monthlyPrice;
            const isRec = Boolean(tier.recommended);
            const excluded = EXCLUDED_FEATURES[tier.id] ?? [];

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={isRec ? 'lg:-my-4' : ''}
              >
                <div
                  className={`rounded-3xl overflow-hidden transition-all ${isRec
                    ? 'border-2 border-limevolt-500 bg-white shadow-glow'
                    : 'bg-[#FAF9F6] border border-stone-200/80'
                    }`}
                >
                  {/* Top Limevolt Banner on Recommended Card */}
                  {isRec && (
                    <div className="bg-gradient-to-r from-limevolt-400 via-limevolt-500 to-limevolt-400 py-2.5 px-4 text-center flex items-center justify-center gap-1.5 text-ink-900 text-xs font-semibold">
                      <Zap className="h-3.5 w-3.5 fill-current" />
                      <span>Most Recommended</span>
                    </div>
                  )}

                  <div className="p-7 sm:p-8">
                    <p className="text-xs font-semibold text-ink-600">{tier.name}</p>

                    <div className="mt-4">
                      {price !== null ? (
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-4xl sm:text-[2.65rem] font-bold tracking-tight text-ink-900">
                            ${price.toLocaleString()}
                          </span>
                          <span className="text-xs text-ink-500">/month</span>
                        </div>
                      ) : (
                        <div className="font-display text-3xl sm:text-[2.25rem] font-bold tracking-tight text-ink-900">
                          Custom Pricing
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-ink-600 leading-relaxed min-h-[40px]">
                      {tier.tagline}
                    </p>

                    <p className="mt-2 font-mono text-[11px] text-ink-500">
                      {tier.assetLimit} &bull; {tier.userLimit}
                    </p>

                    {/* Full-Width Brand Pill CTA */}
                    <a
                      href="#contact"
                      className={`mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold transition-colors shadow-sm ${isRec
                        ? 'bg-limevolt-400 text-ink-900 hover:bg-limevolt-500 shadow-glow'
                        : 'bg-ink-900 text-white hover:bg-limevolt-400 hover:text-ink-900'
                        }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    {/* Included & Excluded Feature Comparison */}
                    <ul className="mt-7 space-y-2.5 text-xs sm:text-sm">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-ink-900">
                          <Check className="h-4 w-4 text-ink-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                      {excluded.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-stone-400">
                          <X className="h-4 w-4 text-stone-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
