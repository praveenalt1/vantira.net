import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileBarChart,
  Lock,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { DEMO_TABS } from '../data/platformData';
import { DemoTabId } from '../types';

const tabIcons: Record<DemoTabId, React.ElementType> = {
  assets: Database,
  inspections: ClipboardCheck,
  calendar: Calendar,
  failures: AlertTriangle,
  reports: FileBarChart,
};

export const DemoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DemoTabId>('assets');
  const activeMeta = DEMO_TABS.find((t) => t.id === activeTab)!;

  return (
    <section id="demo" className="py-20 lg:py-28 bg-alabaster-100">
      <Container>
        <SectionHeading
          eyebrow="Interactive Walkthrough"
          title="Explore the Vantira Dashboard."
          description="Preview the centralized PHP/Laravel + SQL workspace inside an interactive application frame—switch modules to inspect assets, condition logs, PM schedules, failures, and reports."
        />

        {/* Mobile/Tablet Quick Tab Bar */}
        <div
          role="tablist"
          aria-label="Vantira product walkthrough modules"
          className="flex lg:hidden flex-wrap items-center gap-2 mb-5"
        >
          {DEMO_TABS.map((tab) => {
            const Icon = tabIcons[tab.id];
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-ink-900 text-white shadow-sm'
                    : 'bg-white border border-stone-300/90 text-ink-600'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-limevolt-400' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Realistic Browser / Device Frame */}
        <div className="rounded-[28px] bg-ink-900 p-2 sm:p-3 shadow-[0_32px_80px_-20px_rgba(20,20,20,0.35)] border border-stone-700/60">
          {/* Browser Chrome Top Bar */}
          <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-ink-950 rounded-t-[20px] border-b border-stone-800">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/90" />
              <span className="h-3 w-3 rounded-full bg-amber-400/90" />
              <span className="h-3 w-3 rounded-full bg-limevolt-400/90" />
            </div>

            <div className="hidden sm:flex items-center gap-2 rounded-full bg-ink-800 border border-stone-700/80 px-4 py-1 text-[11px] font-mono text-stone-300">
              <Lock className="h-3 w-3 text-limevolt-400" />
              <span>app.vantira.net / plant-operations / {activeTab}</span>
            </div>

            <span className="rounded-full bg-limevolt-400/15 border border-limevolt-400/30 px-2.5 py-0.5 font-mono text-[10px] text-limevolt-400 uppercase">
              Interactive Preview
            </span>
          </div>

          {/* Inner Application Shell (Sidebar + Main Dashboard) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-b-[20px] overflow-hidden min-h-[460px]">
            {/* Left App Sidebar */}
            <aside className="hidden lg:flex lg:col-span-3 flex-col justify-between bg-ink-950 text-stone-300 p-5 border-r border-stone-800">
              <div>
                <div className="flex items-center gap-2.5 pb-5 mb-5 border-b border-stone-800">
                  <span className="grid grid-cols-2 gap-0.5 p-1 rounded bg-white/10">
                    <span className="h-1.5 w-1.5 bg-limevolt-400" />
                    <span className="h-1.5 w-1.5 bg-limevolt-400/50" />
                    <span className="h-1.5 w-1.5 bg-limevolt-400/50" />
                    <span className="h-1.5 w-1.5 bg-limevolt-400" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white lowercase leading-none">
                      vantira
                    </p>
                    <p className="font-mono text-[9px] text-stone-400 mt-0.5">
                      PLANT A · OPERATIONS
                    </p>
                  </div>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-3 px-2">
                  Core Modules
                </p>

                <nav className="space-y-1.5" aria-label="Dashboard modules">
                  {DEMO_TABS.map((tab) => {
                    const Icon = tabIcons[tab.id];
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition-all text-left ${
                          isActive
                            ? 'bg-limevolt-400 text-ink-900 font-semibold shadow-glow'
                            : 'text-stone-300 hover:bg-ink-800 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="rounded-xl bg-ink-900 border border-stone-800 p-3.5 text-xs space-y-1">
                <p className="font-mono text-[10px] text-limevolt-400 uppercase">
                  Site Summary
                </p>
                <p className="text-white font-semibold">428 Registered Assets</p>
                <p className="text-[11px] text-stone-400">94.2% PM Compliance</p>
              </div>
            </aside>

            {/* Right Main Dashboard Viewport */}
            <div className="lg:col-span-9 p-5 sm:p-7 bg-alabaster-50 flex flex-col justify-between">
              <div>
                {/* Dashboard Top Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4 mb-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-limevolt-600 font-semibold">
                      Module — {activeMeta.label}
                    </span>
                    <p className="text-xs sm:text-sm text-ink-600 mt-1">
                      {activeMeta.summary}
                    </p>
                  </div>
                  <Button href="#contact" size="sm" variant="primary">
                    Request a Demo
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Quick KPI Strip inside Dashboard */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="rounded-xl bg-white border border-stone-200/90 p-3">
                    <p className="font-mono text-[10px] text-ink-500 uppercase">Assets</p>
                    <p className="font-display text-xl font-bold text-ink-900 mt-0.5">428</p>
                  </div>
                  <div className="rounded-xl bg-white border border-stone-200/90 p-3">
                    <p className="font-mono text-[10px] text-ink-500 uppercase">PMs Due (7d)</p>
                    <p className="font-display text-xl font-bold text-ink-900 mt-0.5">19</p>
                  </div>
                  <div className="rounded-xl bg-ink-900 text-white p-3">
                    <p className="font-mono text-[10px] text-limevolt-400 uppercase">Open Failures</p>
                    <p className="font-display text-xl font-bold text-white mt-0.5">4</p>
                  </div>
                </div>

                {/* Module Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl bg-white border border-stone-200/90 p-4"
                  >
                    {activeTab === 'assets' && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-stone-200 text-ink-500 font-mono text-[11px] uppercase">
                              <th className="py-2.5 px-3">Asset ID</th>
                              <th className="py-2.5 px-3">Equipment Name</th>
                              <th className="py-2.5 px-3">Site / Line</th>
                              <th className="py-2.5 px-3">Criticality</th>
                              <th className="py-2.5 px-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-100">
                            {[
                              ['AST-1042', 'Centrifugal Chiller Pump #4', 'Plant A — Cooling', 'Critical', 'Operational'],
                              ['AST-1089', 'Rotary Screw Compressor B', 'Plant A — Utilities', 'High', 'PM Scheduled'],
                              ['AST-2014', 'Main Crusher Drive Motor', 'Site B — Extraction', 'Critical', 'Needs Inspection'],
                              ['AST-2108', 'Overhead Conveyor Belt #12', 'Logistics Hub 1', 'Medium', 'Operational'],
                            ].map(([id, name, site, crit, status]) => (
                              <tr key={id} className="hover:bg-alabaster-50">
                                <td className="py-2.5 px-3 font-mono text-ink-900 font-semibold">{id}</td>
                                <td className="py-2.5 px-3 font-medium text-ink-900">{name}</td>
                                <td className="py-2.5 px-3 text-ink-600">{site}</td>
                                <td className="py-2.5 px-3">
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                                      crit === 'Critical'
                                        ? 'bg-amber-500/15 text-amber-700'
                                        : 'bg-stone-100 text-ink-600'
                                    }`}
                                  >
                                    {crit}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-emerald-700 font-medium">{status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {activeTab === 'inspections' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                        {[
                          {
                            code: 'INSP-884',
                            asset: 'Centrifugal Chiller Pump #4',
                            inspector: 'J. Miller (Operator)',
                            result: 'Passed — Minor Seal Wear Noted',
                            amber: true,
                          },
                          {
                            code: 'INSP-885',
                            asset: 'Substation Transformer T2',
                            inspector: 'R. Patel (Reliability Eng.)',
                            result: 'Passed — All Checks Nominal',
                            amber: false,
                          },
                          {
                            code: 'INSP-886',
                            asset: 'Packaging Line Conveyor #3',
                            inspector: 'K. Diaz (Technician)',
                            result: 'Action Required — Belt Alignment',
                            amber: true,
                          },
                        ].map((card) => (
                          <div
                            key={card.code}
                            className="rounded-xl bg-alabaster-50 border border-stone-200 p-4 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-ink-900 font-semibold">{card.code}</span>
                              <CheckCircle2
                                className={`h-4 w-4 ${
                                  card.amber ? 'text-amber-500' : 'text-emerald-600'
                                }`}
                              />
                            </div>
                            <p className="font-semibold text-sm text-ink-900">{card.asset}</p>
                            <p className="text-xs text-ink-500">{card.inspector}</p>
                            <p
                              className={`text-xs font-medium pt-2 border-t border-stone-200 ${
                                card.amber ? 'text-amber-700' : 'text-emerald-700'
                              }`}
                            >
                              {card.result}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'calendar' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          { day: 'MON — OCT 14', title: 'Hydraulic Press Lubrication', owner: 'Team Alpha', due: 'Completed' },
                          { day: 'TUE — OCT 15', title: 'Compressor Filter Replacement', owner: 'M. Torres', due: 'Scheduled' },
                          { day: 'THU — OCT 17', title: 'Boiler Valve Safety Check', owner: 'R. Patel', due: 'Due Soon' },
                          { day: 'FRI — OCT 18', title: 'Conveyor Gearbox Oil Sample', owner: 'Team Beta', due: 'Scheduled' },
                        ].map((item) => (
                          <div
                            key={item.title}
                            className="rounded-xl bg-alabaster-50 border border-stone-200 p-3.5 flex items-center justify-between gap-2"
                          >
                            <div>
                              <span className="font-mono text-[10px] text-ink-500">{item.day}</span>
                              <p className="font-semibold text-sm text-ink-900">{item.title}</p>
                              <p className="text-xs text-ink-500">Assigned: {item.owner}</p>
                            </div>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono shrink-0 ${
                                item.due === 'Due Soon'
                                  ? 'bg-amber-500/15 text-amber-700'
                                  : item.due === 'Completed'
                                  ? 'bg-limevolt-400/30 text-ink-900'
                                  : 'bg-stone-200 text-ink-600'
                              }`}
                            >
                              {item.due}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'failures' && (
                      <div className="space-y-2.5">
                        {[
                          {
                            id: 'FAIL-312',
                            asset: 'Main Crusher Drive Motor',
                            mode: 'Bearing Overheating / Seizure',
                            downtime: '4.5 hrs',
                            wo: 'WO-1904 (In Progress)',
                          },
                          {
                            id: 'FAIL-309',
                            asset: 'Cooling Loop Pump #2',
                            mode: 'Mechanical Seal Leak',
                            downtime: '2.0 hrs',
                            wo: 'WO-1898 (Closed)',
                          },
                          {
                            id: 'FAIL-305',
                            asset: 'Sortation Diverter Gate #7',
                            mode: 'Pneumatic Actuator Jam',
                            downtime: '1.2 hrs',
                            wo: 'WO-1891 (Closed)',
                          },
                        ].map((f) => (
                          <div
                            key={f.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-alabaster-50 border border-stone-200 p-3.5"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs text-amber-700 font-semibold">{f.id}</span>
                                <span className="font-semibold text-sm text-ink-900">{f.asset}</span>
                              </div>
                              <p className="text-xs text-ink-600 mt-0.5">Failure Mode: {f.mode}</p>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono">
                              <span className="text-ink-600">Downtime: {f.downtime}</span>
                              <span className="text-ink-900 font-semibold">{f.wo}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'reports' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                        <div className="rounded-xl bg-alabaster-50 border border-stone-200 p-4">
                          <p className="text-xs text-ink-500">PM Schedule Compliance</p>
                          <p className="mt-1 font-display text-3xl font-bold text-ink-900">94.2%</p>
                          <div className="mt-3 h-2 rounded-full bg-stone-200 overflow-hidden">
                            <div className="h-full w-[94%] bg-limevolt-500 rounded-full" />
                          </div>
                        </div>
                        <div className="rounded-xl bg-ink-900 text-white p-4">
                          <p className="text-xs text-stone-400">Corrective Work Orders Closed</p>
                          <p className="mt-1 font-display text-3xl font-bold text-white">128</p>
                          <p className="mt-2 text-xs text-stone-400">Last 90 days across 3 sites</p>
                        </div>
                        <div className="rounded-xl bg-limevolt-400 text-ink-900 p-4">
                          <p className="text-xs text-ink-700 font-medium">Top Recurring Failure</p>
                          <p className="mt-1 font-display text-xl font-bold">
                            Seal &amp; Bearing Wear
                          </p>
                          <p className="mt-2 text-xs text-ink-700">31% of logged incidents</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between text-[11px] font-mono text-ink-500">
                <span>Role: Maintenance Manager</span>
                <span>Illustrative UI Preview · PHP/Laravel + SQL Core</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
