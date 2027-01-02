import React from 'react';
import { motion } from 'framer-motion';
import davidOkaforImg from '../assets/David Okafor.png';
import elenaRostovaImg from '../assets/Elena Rostova.png';
import sarahChenImg from '../assets/Sarah Chen.png';
import tharunikaSivapalanImg from '../assets/Tharunika Sivapalan.png';
import { Container } from '../components/Container';
import { TEAM_MEMBERS } from '../data/enterpriseData';

const TEAM_PORTRAITS: Record<string, string> = {
  'tharunika-sivapalan': tharunikaSivapalanImg,
  'elena-rostova': elenaRostovaImg,
  'david-okafor': davidOkaforImg,
  'sarah-chen': sarahChenImg,
};

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-20 lg:py-28 bg-alabaster-50 border-y border-stone-200/80">
      <Container>
        {/* Header matching MORPH AI "OUR TEAM" row */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 mb-3">
              Our Team
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-ink-900 leading-[1.03]">
              Built by operators, not spectators.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <p className="max-w-xs text-xs sm:text-sm text-ink-600 leading-relaxed">
              A senior team combining reliability engineering, product design, and industrial
              systems architecture.
            </p>
            <div className="flex items-center gap-6 border-l border-stone-300 pl-6">
              <div>
                <p className="font-display text-2xl font-bold text-ink-900">185+</p>
                <p className="font-mono text-[10px] uppercase text-ink-500">sites modeled</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink-900">6</p>
                <p className="font-mono text-[10px] uppercase text-ink-500">industries</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Portrait Cards (Matches Reference) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl bg-white border border-stone-200/90 overflow-hidden flex flex-col justify-between hover:border-signal-500/50 transition-colors"
            >
              {/* Portrait Image Frame */}
              <div className="aspect-[4/3.6] bg-alabaster-200 overflow-hidden relative">
                <img
                  src={TEAM_PORTRAITS[member.id]}
                  alt={`${member.name} — ${member.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink-900">
                      {member.name}
                    </h3>
                    <span className="h-2 w-2 rounded-full bg-signal-500 shrink-0" />
                  </div>
                  <p className="text-xs text-ink-500 mt-0.5">{member.role}</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-ink-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
