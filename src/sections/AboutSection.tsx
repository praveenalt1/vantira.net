import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Eye, Target } from 'lucide-react';
import aboutFacilityImg from '../assets/about-facility.jpg';
import aboutOperatorImg from '../assets/about-operator.jpg';
import { Container } from '../components/Container';
import { COMPANY_INFO } from '../data/enterpriseData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-gradient-to-b from-alabaster-50 via-alabaster-100 to-sage-100/60 border-y border-stone-200/80"
    >
      <Container>
        {/* Top Split Showcase (Mirrors Hecta "Put Smart Farming in Your Hands") */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="grid grid-cols-2 gap-0.5 p-1 rounded bg-ink-900">
                <span className="h-1.5 w-1.5 bg-limevolt-400" />
                <span className="h-1.5 w-1.5 bg-limevolt-400/50" />
                <span className="h-1.5 w-1.5 bg-limevolt-400/50" />
                <span className="h-1.5 w-1.5 bg-limevolt-400" />
              </span>
              <span className="font-display text-sm font-semibold text-ink-900 lowercase">
                vantira
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-ink-900 leading-[1.06]">
              Intelligent Maintenance for a More Reliable Industrial Future
            </h2>

            <p className="mt-4 text-sm text-ink-600 leading-relaxed">
              Vantira is an AI-powered asset intelligence platform designed to help industrial
              organizations monitor equipment, organize maintenance operations, and improve
              equipment reliability through structured data and actionable insights.
            </p>
          </motion.div>

          {/* Center Operator Image with Floating Stat Pills (Mirrors Hecta Center Portrait) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 relative flex items-center justify-center py-4"
          >
            <div className="w-full max-w-xs relative">
              <img
                src={aboutOperatorImg}
                alt="Reliability engineer reviewing asset records on site"
                className="w-full h-[360px] object-cover object-top rounded-3xl shadow-glass border border-stone-200/80"
              />

              {/* Floating Callout Pills (Mirrors Hecta "98% Spray Accuracy" & "12 ha") */}
              <div className="hidden sm:block absolute top-6 -right-6 rounded-2xl bg-white border border-stone-200 px-4 py-2.5 shadow-lg">
                <p className="font-display text-xl font-semibold text-ink-900">94.2%</p>
                <p className="text-[10px] text-ink-500">PM Compliance</p>
              </div>
              <div className="hidden sm:block absolute bottom-12 -left-6 rounded-2xl bg-white border border-stone-200 px-4 py-2.5 shadow-lg">
                <p className="font-display text-xl font-semibold text-ink-900">7 Days</p>
                <p className="text-[10px] text-ink-500">MVP Scope</p>
              </div>
            </div>
          </motion.div>

          {/* Right Summary Card with Facility Image (Mirrors Hecta Right Card) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-3xl bg-white border border-stone-200 p-5 shadow-glass">
              <img
                src={aboutFacilityImg}
                alt="Modern industrial facility monitored with Vantira"
                className="w-full h-32 object-cover rounded-2xl mb-4"
              />
              <p className="text-xs font-medium text-ink-500 mb-1">
                {COMPANY_INFO.slEntity} · {COMPANY_INFO.usaEntity}
              </p>
              <p className="font-display text-lg font-medium text-ink-900 leading-snug">
                Next-gen asset intelligence—structured,{' '}
                <span className="font-semibold">audit-ready</span>, and built for real
                industrial teams.
              </p>
            </div>
          </div>
        </div>

        {/* Mission / Vision / Core Values Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-white border border-stone-200 p-6">
            <div className="flex items-center gap-2.5 text-ink-900 mb-2">
              <Target className="h-4 w-4 text-limevolt-600" />
              <h3 className="font-display font-semibold text-base">Our Mission</h3>
            </div>
            <p className="text-sm text-ink-600 leading-relaxed">
              To simplify industrial equipment management through intelligent maintenance solutions
              that help organizations improve asset visibility, manage maintenance activities, and
              reduce unexpected equipment disruptions.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-stone-200 p-6">
            <div className="flex items-center gap-2.5 text-ink-900 mb-2">
              <Eye className="h-4 w-4 text-limevolt-600" />
              <h3 className="font-display font-semibold text-base">Our Vision</h3>
            </div>
            <p className="text-sm text-ink-600 leading-relaxed">
              To build a smarter industrial future where organizations can make informed
              maintenance decisions, improve equipment performance, and achieve greater operational
              reliability through connected asset intelligence.
            </p>
          </div>

          <div className="rounded-3xl bg-ink-900 text-white p-6">
            <div className="flex items-center gap-2.5 text-limevolt-400 mb-2">
              <Compass className="h-4 w-4" />
              <h3 className="font-display font-semibold text-base">Our Core Value</h3>
            </div>
            <p className="text-sm text-stone-300 leading-relaxed">
              We are committed to innovation, reliability, operational excellence, and customer
              success. Through intelligent technology and data-driven insights, we aim to simplify
              industrial maintenance, improve equipment management, and support smarter operational
              decisions.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
