import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ClipboardCheck,
  Database,
  Gauge,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { FooterSection } from '../sections/FooterSection';
import { LegalModal } from '../components/LegalModal';
import { Navbar } from '../components/Navbar';

type PreviewTab = 'assets' | 'inspections' | 'schedules' | 'failures' | 'reports';

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: 'assets', label: 'Asset Registry' },
  { id: 'inspections', label: 'Inspection Logs' },
  { id: 'schedules', label: 'PM Schedules' },
  { id: 'failures', label: 'Failure Tracking' },
  { id: 'reports', label: 'Reports' },
];

const PREVIEW_RECORDS: Record<
  Exclude<PreviewTab, 'reports'>,
  { columns: string[]; rows: string[][] }
> = {
  assets: {
    columns: ['Asset', 'Asset ID', 'Site / Line', 'Criticality', 'Status'],
    rows: [
      ['Centrifugal Chiller Pump #4', 'PMP-CH-004', 'Plant A / Utilities', 'High', 'Operational'],
      ['Rotary Screw Compressor B', 'CMP-RS-012', 'Plant A / Line 2', 'Medium', 'Operational'],
      ['Main Crusher Drive Motor', 'MTR-CR-001', 'Plant B / Crushing', 'Critical', 'Under review'],
      ['Overhead Conveyor Belt #12', 'CV-OV-012', 'Plant B / Line 4', 'High', 'Operational'],
    ],
  },
  inspections: {
    columns: ['Asset', 'Inspection date', 'Observation', 'Severity', 'Inspector role'],
    rows: [
      ['Chiller Pump #4', '2027-01-08', 'Bearing temperature elevated', 'Moderate', 'Reliability Engineer'],
      ['Compressor B', '2027-01-07', 'Pressure within operating range', 'Low', 'Maintenance Technician'],
      ['Crusher Motor', '2027-01-06', 'Vibration noted at drive end', 'High', 'Shift Supervisor'],
    ],
  },
  schedules: {
    columns: ['Maintenance task', 'Due date', 'Assigned role', 'Frequency', 'Status'],
    rows: [
      ['Pump bearing lubrication', '2027-01-12', 'Maintenance Technician', 'Monthly', 'Upcoming'],
      ['Compressor filter service', '2027-01-14', 'Mechanical Technician', 'Quarterly', 'Upcoming'],
      ['Conveyor belt inspection', '2027-01-16', 'Shift Supervisor', 'Weekly', 'Scheduled'],
    ],
  },
  failures: {
    columns: ['Asset', 'Severity', 'Suspected cause', 'Assigned technician', 'Resolution'],
    rows: [
      ['Crusher Drive Motor', 'High', 'Drive-end bearing wear', 'Mechanical Technician', 'In review'],
      ['Chiller Pump #4', 'Moderate', 'Seal leakage', 'Maintenance Technician', 'Assigned'],
      ['Conveyor Belt #12', 'Low', 'Tracking misalignment', 'Line Technician', 'Resolved'],
    ],
  },
};

const MODULES = [
  {
    icon: Database,
    title: 'Asset Management',
    description:
      'Register equipment with unique identifiers and specifications; organize by facility, production line, and category; maintain operational status and ownership records.',
  },
  {
    icon: ClipboardCheck,
    title: 'Inspection & Condition Records',
    description:
      'Create dated inspection records, document condition observations, log measurements and severity classifications, and maintain full historical records.',
  },
  {
    icon: Wrench,
    title: 'Maintenance Management',
    description:
      'Schedule preventive maintenance cycles, issue corrective work orders, assign personnel, and track task completion statuses.',
  },
  {
    icon: Gauge,
    title: 'Failure Tracking',
    description:
      'Record equipment failures, severity levels, root-cause notes, assigned owners, and resolution histories for recurring-issue review.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard & User Administration',
    description:
      'Surface equipment counts, condition summaries, overdue maintenance, unresolved failures, date-based reports, role-based access control, and activity logs.',
  },
];

const WORKFLOW = [
  {
    title: 'Register & Organize Assets',
    description: 'Unique IDs, facilities, lines, categories, and specifications.',
  },
  {
    title: 'Inspect & Log Conditions',
    description: 'Dated records, measurements, observations, and severity tiers.',
  },
  {
    title: 'Schedule & Track Maintenance',
    description: 'Preventive cycles, corrective work orders, and failure assignments.',
  },
  {
    title: 'Review & Report Reliability',
    description: 'Condition summaries, overdue alerts, failure histories, and asset-level reports.',
  },
];

const ARCHITECTURE = [
  {
    layer: '01',
    title: 'Presentation Layer',
    tag: 'MVP',
    description:
      'Responsive web dashboard, equipment profiles, inspection forms, maintenance workflows, and operational reporting views.',
  },
  {
    layer: '02',
    title: 'Application & Auth Layer',
    tag: 'MVP',
    description:
      'PHP / Laravel backend handling business logic, request validation, workflow orchestration, authentication, and role-based access control.',
  },
  {
    layer: '03',
    title: 'Data Layer',
    tag: 'MVP',
    description:
      'Relational SQL database managing structured assets, inspections, maintenance schedules, failure histories, and user activity records.',
  },
  {
    layer: '04',
    title: 'Proposed Edge & Vision AI Layer',
    tag: 'PROPOSED',
    description:
      'Conceptual future flow: edge camera/video inputs through NVIDIA Jetson and DeepStream, TAO-trained models served via Triton, then structured condition alerts into the core platform.',
  },
];

const NVIDIA_TECH = [
  {
    title: 'NVIDIA Metropolis',
    description:
      'Vision AI application framework bringing together pre-trained computer vision models and analytics pipelines for industrial monitoring environments.',
  },
  {
    title: 'NVIDIA DeepStream',
    description:
      'GPU-accelerated streaming video and multi-sensor analytics toolkit designed for processing industrial video feeds across edge and server deployments.',
  },
  {
    title: 'NVIDIA TAO Toolkit',
    description:
      'Low-code AI model training, transfer learning, pruning, and optimization toolkit for adapting vision models to industrial datasets.',
  },
  {
    title: 'NVIDIA Triton Inference Server',
    description:
      'Multi-model inference serving platform delivering low-latency serving across GPU and CPU backends for scalable industrial AI workloads.',
  },
  {
    title: 'NVIDIA Jetson',
    description:
      'Compact edge computing platform suited for running connected vision AI and video analytics applications near plant-floor equipment.',
  },
];

const GOVERNANCE = [
  {
    title: 'Structured Asset & Record Integrity',
    description:
      'Consistent equipment identifiers, facility/line hierarchies, and standardized severity classifications across inspection and failure records.',
  },
  {
    title: 'Role-Based Access Control',
    description:
      'Authenticated access with user management and role-scoped permissions separating administrative, reliability, and operational workflows.',
  },
  {
    title: 'Traceable Activity Histories',
    description:
      'Historical inspection records, maintenance completion statuses, and user activity logs supporting operational review and accountability.',
  },
];

const ROADMAP = [
  {
    title: 'Core MVP Hardening & Multi-Site Asset Taxonomy',
    description:
      'Finalize relational SQL integrity, facility/line hierarchies, validation rules, and responsive QA across all core Laravel modules.',
  },
  {
    title: 'Expanded Inspection & Failure Analytics',
    description:
      'Introduce deeper date-range filtering, recurring-failure trend reporting, and exportable asset reliability summaries.',
  },
  {
    title: 'Role Governance & Audit Workflow Expansion',
    description:
      'Expand permission granularity, approval stages for corrective work orders, and traceable audit history reviews.',
  },
  {
    title: 'Industrial Sensor & Telemetry Feasibility Assessment',
    description:
      'Evaluate standardized ingestion patterns for future condition-monitoring inputs without disrupting the core SQL platform.',
  },
  {
    title: 'Edge Vision AI Evaluation (NVIDIA Stack)',
    description:
      'Assess architectural fit for NVIDIA Metropolis, DeepStream, TAO Toolkit, Triton Inference Server, and Jetson in controlled industrial inspection pilots.',
  },
  {
    title: 'Scalable Deployment & Enterprise Integration Blueprint',
    description:
      'Define containerization, monitoring, and API boundary guidelines to prepare the platform for larger multi-plant deployments.',
  },
];

const USE_CASES = [
  {
    title: 'Manufacturing & Production Facilities',
    description: 'Centralized production asset registries, coordinated PM schedules, and failure visibility.',
  },
  {
    title: 'Industrial Machinery Management',
    description: 'Accessible machinery inspection histories and consistent service tracking.',
  },
  {
    title: 'Energy & Utility Operations',
    description: 'Structured condition documentation and preventive maintenance coordination for critical assets.',
  },
  {
    title: 'Logistics & Warehouse Operations',
    description: 'Organized warehouse equipment records, scheduled inspections, and task accountability.',
  },
  {
    title: 'Infrastructure & Facility Management',
    description: 'Consolidated facility asset management and multi-site maintenance reporting.',
  },
];

const CoreBadge = () => (
  <span className="inline-flex rounded-full border border-limevolt-500/30 bg-limevolt-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-limevolt-600">
    CORE MVP
  </span>
);

const ProposedBadge = () => (
  <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-amber-200">
    PROPOSED
  </span>
);

export const ProductPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('assets');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isReportTab = activeTab === 'reports';
  const activeRecords = isReportTab ? null : PREVIEW_RECORDS[activeTab];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % PREVIEW_TABS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = PREVIEW_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = PREVIEW_TABS[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-alabaster-100 text-ink-900">
      <Navbar />
      <main>
        <section id="product-overview" className="relative isolate scroll-mt-24 overflow-hidden bg-ink-950 pb-16 pt-32 text-white sm:pb-20 sm:pt-36 lg:pb-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_15%,rgba(184,233,62,0.12),transparent_38%),linear-gradient(115deg,#111210_20%,#20221c_100%)]"
          />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-limevolt-400">
                <span className="h-px w-8 bg-limevolt-400" />
                VANTIRA · ASSET INTELLIGENCE PLATFORM
              </p>
              <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Centralized Equipment Reliability &amp; Maintenance Intelligence
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
                Vantira is a PHP/Laravel + SQL operational workspace for asset registration,
                inspection records, preventive maintenance scheduling, failure tracking, and
                reliability visibility—organized in one management system.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://app.vantira.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-limevolt-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink-900 transition-colors hover:bg-limevolt-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-limevolt-400 motion-reduce:transition-none"
                >
                  Launch Workspace
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#technical-architecture"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-600 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:border-limevolt-400 hover:text-limevolt-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-limevolt-400 motion-reduce:transition-none"
                >
                  Explore Architecture
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">Operational workspace</p>
                    <p className="mt-1 text-sm font-medium text-white">Core modules at a glance</p>
                  </div>
                  <span className="rounded-full border border-limevolt-400/30 bg-limevolt-400/10 px-3 py-1 font-mono text-[10px] text-limevolt-300">MVP</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    { icon: Database, label: 'Asset Registry', value: 'Structured inventory' },
                    { icon: ClipboardCheck, label: 'Inspection Logs', value: 'Dated condition records' },
                    { icon: Wrench, label: 'PM Schedules', value: 'Planned work cycles' },
                    { icon: Gauge, label: 'Failure Tracking', value: 'Resolution histories' },
                  ].map(({ icon: Icon, label, value }, index) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-ink-900/80 p-4">
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-limevolt-400" aria-hidden="true" />
                        <span className="font-mono text-[10px] text-stone-500">0{index + 1}</span>
                      </div>
                      <p className="mt-5 text-sm font-semibold text-white">{label}</p>
                      <p className="mt-1 text-xs text-stone-400">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workspace-preview" aria-labelledby="workspace-preview-title" className="scroll-mt-24 bg-alabaster-100 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">Illustrative application walkthrough</p>
                <h2 id="workspace-preview-title" className="font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
                  Explore the Vantira Operational Workspace
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-600">
                  Switch between representative modules in a frontend-only preview. No live API calls or backend changes are made.
                </p>
              </div>
              <p className="rounded-full border border-stone-300 bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-600">
                Illustrative UI Preview · PHP/Laravel + SQL Core
              </p>
            </div>

            <div className="overflow-hidden rounded-[26px] border border-stone-700/70 bg-ink-900 shadow-[0_32px_80px_-20px_rgba(20,20,20,0.3)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 bg-ink-950 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-limevolt-400/90" />
                </div>
                <span className="font-mono text-[10px] text-stone-400">WORKSPACE / OPERATIONS</span>
                <span className="rounded-full border border-limevolt-400/30 bg-limevolt-400/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-limevolt-300">Demo data</span>
              </div>

              <div className="bg-white">
                <div
                  role="tablist"
                  aria-label="Illustrative workspace modules"
                  className="flex gap-1 overflow-x-auto border-b border-stone-200 bg-alabaster-50 px-3 py-2 sm:px-5"
                >
                  {PREVIEW_TABS.map((tab, index) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        ref={(element) => { tabRefs.current[index] = element; }}
                        type="button"
                        role="tab"
                        id={`preview-tab-${tab.id}`}
                        aria-selected={selected}
                        aria-controls="preview-panel"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActiveTab(tab.id)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limevolt-600 motion-reduce:transition-none sm:px-4 ${
                          selected
                            ? 'bg-ink-900 text-white'
                            : 'text-ink-600 hover:bg-stone-200/70 hover:text-ink-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  id="preview-panel"
                  role="tabpanel"
                  aria-labelledby={`preview-tab-${activeTab}`}
                  tabIndex={0}
                  className="min-h-[270px] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-limevolt-600 sm:p-6"
                >
                  {isReportTab ? (
                    <div>
                      <div className="mb-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-limevolt-600">Summary view</p>
                        <h3 className="mt-1 text-lg font-semibold text-ink-900">Reliability reporting preview</h3>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                          ['Equipment Counts', '428', 'Registered assets'],
                          ['Overdue PMs', '12', 'Tasks for review'],
                          ['Unresolved Failures', '03', 'Open records'],
                          ['Asset-Level Reports', 'Date range', 'Filter by reporting period'],
                        ].map(([label, value, note]) => (
                          <div key={label} className="rounded-xl border border-stone-200 bg-alabaster-50 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">{label}</p>
                            <p className="mt-3 text-2xl font-bold text-ink-900">{value}</p>
                            <p className="mt-1 text-xs text-ink-600">{note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : activeRecords ? (
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-limevolt-600">Module / {PREVIEW_TABS.find((tab) => tab.id === activeTab)?.label}</p>
                          <h3 className="mt-1 text-lg font-semibold text-ink-900">Operational records</h3>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-xs text-ink-500">
                          <Search className="h-3.5 w-3.5" aria-hidden="true" />
                          Illustrative records
                        </div>
                      </div>
                      <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-stone-200">
                        <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                          <thead className="bg-alabaster-50 text-[10px] uppercase tracking-wider text-ink-500">
                            <tr>
                              {activeRecords.columns.map((column) => (
                                <th key={column} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{column}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-200">
                            {activeRecords.rows.map((row) => (
                              <tr key={row.join('-')} className="text-ink-700">
                                {row.map((cell, cellIndex) => (
                                  <td key={`${cell}-${cellIndex}`} className="whitespace-nowrap px-4 py-3">
                                    {cellIndex === row.length - 1 || cellIndex === 3 ? (
                                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium ${
                                        /critical|high|review/i.test(cell)
                                          ? 'bg-amber-100 text-amber-800'
                                          : /operational|resolved|low/i.test(cell)
                                            ? 'bg-limevolt-400/20 text-ink-900'
                                            : 'bg-stone-100 text-ink-600'
                                      }`}>{cell}</span>
                                    ) : cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
              <p className="border-t border-stone-800 px-4 py-3 text-center font-mono text-[10px] text-stone-400 sm:text-left sm:px-6">
                Sample data shown for demonstration purposes only.
              </p>
            </div>
          </div>
        </section>

        <section id="core-modules" aria-labelledby="modules-title" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">Built for the operational basics</p>
              <h2 id="modules-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Core Application Modules</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-stone-200 bg-alabaster-50 p-6 transition-colors hover:border-limevolt-500/50 motion-reduce:transition-none">
                  <div className="mb-6 flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-limevolt-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CoreBadge />
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="workflow-title" className="bg-alabaster-100 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">How it works</p>
              <h2 id="workflow-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Structured Maintenance Lifecycle</h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW.map((step, index) => (
                <li key={step.title} className="relative rounded-2xl border border-stone-200 bg-white p-6">
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] text-limevolt-600">STEP 0{index + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-600">{step.description}</p>
                  {index < WORKFLOW.length - 1 && <ArrowRight className="absolute -right-3 top-8 z-10 hidden h-5 w-5 text-limevolt-600 lg:block" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="technical-architecture" aria-labelledby="architecture-title" className="scroll-mt-24 bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-limevolt-400">System design / current + proposed</p>
              <h2 id="architecture-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Technical Architecture</h2>
              <p className="mt-5 text-sm leading-7 text-stone-300">
                A clearly separated management-system foundation and a conceptual future edge vision layer.
              </p>
              <div className="mt-7 rounded-2xl border border-amber-200/25 bg-amber-100/5 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-200">Current-state note</p>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  The current production MVP operates strictly as a PHP/Laravel + SQL management system, without live sensor ingestion or real-time equipment control.
                </p>
              </div>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {ARCHITECTURE.map((layer) => {
                const proposed = layer.tag === 'PROPOSED';
                return (
                  <article key={layer.layer} className={`rounded-2xl border p-5 sm:p-6 ${proposed ? 'border-amber-200/30 bg-amber-100/[0.04]' : 'border-stone-700 bg-ink-900/80'}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-stone-500">{layer.layer}</span>
                      <h3 className="text-base font-semibold sm:text-lg">{layer.title}</h3>
                      {proposed ? <ProposedBadge /> : <span className="rounded-full border border-limevolt-400/30 bg-limevolt-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-limevolt-300">{layer.tag}</span>}
                    </div>
                    <p className="mt-3 pl-8 text-sm leading-6 text-stone-300">{layer.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="technology-title" className="bg-ink-900 py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-limevolt-400">Future capability showcase</p>
              <h2 id="technology-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Proposed AI &amp; Edge Technology Foundation</h2>
              <p className="mt-4 text-sm leading-6 text-stone-300">
                Exploratory vision AI and edge inference technologies evaluated exclusively for future industrial monitoring capabilities.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {NVIDIA_TECH.map((technology) => (
                <article key={technology.title} className="rounded-2xl border border-stone-700 bg-ink-950/70 p-6">
                  <div className="mb-5"><ProposedBadge /></div>
                  <h3 className="text-lg font-semibold">{technology.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-300">{technology.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="governance-title" className="bg-alabaster-100 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">Built around clear operational records</p>
              <h2 id="governance-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Governance &amp; Operational Control</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {GOVERNANCE.map((item) => (
                <article key={item.title} className="rounded-2xl border border-stone-200 bg-white p-6">
                  <ShieldCheck className="h-6 w-6 text-limevolt-600" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-600">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="roadmap-title" className="bg-[#151714] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-limevolt-400">ROADMAP // Q3–Q4</p>
              <h2 id="roadmap-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Advanced Technology Roadmap — Q3–Q4 Plan</h2>
              <p className="mt-4 text-sm leading-6 text-stone-300">Planned Milestones &amp; Development Stages.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {ROADMAP.map((milestone, index) => (
                <article key={milestone.title} className="rounded-2xl border border-slate-600/60 bg-slate-900/40 p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="font-mono text-2xl font-semibold text-slate-400">{String(index + 1).padStart(2, '0')}</span>
                    <span className="rounded-full border border-blue-200/25 bg-blue-100/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-blue-100">PLANNED</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">{milestone.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{milestone.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="use-cases-title" className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">Industry applications</p>
              <h2 id="use-cases-title" className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Industrial Use Cases</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {USE_CASES.map((item, index) => (
                <article key={item.title} className="rounded-2xl border border-stone-200 bg-alabaster-50 p-6">
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] text-limevolt-600">0{index + 1} / USE CASE</span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-600">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-alabaster-100 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-7 rounded-[28px] bg-ink-900 p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
              <div className="max-w-2xl">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-limevolt-400">A clearer operating picture</p>
                <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">Bring Structure to Your Equipment Reliability Operations</h2>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <a
                  href="https://app.vantira.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-limevolt-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink-900 transition-colors hover:bg-limevolt-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-limevolt-400 motion-reduce:transition-none"
                >
                  Launch Workspace
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-600 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:border-limevolt-400 hover:text-limevolt-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-limevolt-400 motion-reduce:transition-none"
                >
                  Request a Walkthrough
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterSection onOpenLegal={setLegalModal} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
};

