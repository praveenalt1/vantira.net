import React from 'react';
import { Container } from '../components/Container';
import { STATS_DATA } from '../data/platformData';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { StatItem } from '../types';

const StatCard: React.FC<{ item: StatItem }> = ({ item }) => {
  const { count, ref } = useAnimatedCounter(item.value);

  return (
    <div
      ref={ref}
      className="rounded-2xl bg-[#FAF9F6] p-6 border border-stone-200/90 hover:border-signal-500/50 transition-colors"
    >
      <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-900">
        {item.prefix}
        {count.toLocaleString()}
        <span className="text-signal-500">{item.suffix}</span>
      </div>
      <p className="mt-2 text-sm font-medium text-ink-900">{item.label}</p>
      <p className="mt-1 font-mono text-[10px] text-ink-500 uppercase tracking-[0.14em]">
        {item.note}
      </p>
    </div>
  );
};

export const StatsSection: React.FC = () => {
  return (
    <section className="py-14 bg-alabaster-100" aria-label="Platform scale indicators">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS_DATA.map((item) => (
            <StatCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};
