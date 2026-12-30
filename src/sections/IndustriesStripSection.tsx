import React from 'react';
import { Factory, Flame, Pickaxe, Truck, UtilityPole, Zap } from 'lucide-react';
import { Container } from '../components/Container';
import { INDUSTRIES_STRIP } from '../data/navigation';

const iconMap = {
  Manufacturing: Factory,
  Energy: Zap,
  'Oil & Gas': Flame,
  Utilities: UtilityPole,
  Mining: Pickaxe,
  Logistics: Truck,
};

export const IndustriesStripSection: React.FC = () => {
  return (
    <section
      aria-label="Industries served"
      className="border-y border-stone-300/80 bg-alabaster-50 py-7"
    >
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500 shrink-0">
            Built for Asset-Intensive Sectors
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5">
            {INDUSTRIES_STRIP.map((item) => {
              const Icon = iconMap[item.name as keyof typeof iconMap] ?? Factory;
              return (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300/90 bg-white px-3.5 py-1.5 text-xs font-medium text-ink-900 hover:border-signal-500 transition-colors"
                >
                  <Icon className="h-3.5 w-3.5 text-signal-500" />
                  <span>{item.name}</span>
                  <span className="font-mono text-[10px] text-ink-500">{item.code}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
