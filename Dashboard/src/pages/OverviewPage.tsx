import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge, getStatusTone } from '../components/Badge';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { COMPANY_INFO } from '../lib/companyInfo';
import { formatDate, timeAgo } from '../lib/utils';

export const OverviewPage: React.FC = () => {
  const { profile } = useAuth();
  const { assets, workOrders, inspections, failures, activities, seedSampleData } = useData();
  const { showToast } = useToast();

  const metrics = useMemo(() => {
    const operational = assets.filter((a) => a.status === 'Operational').length;
    const activeWO = workOrders.filter((w) => w.status !== 'Completed').length;
    const completedWO = workOrders.filter((w) => w.status === 'Completed').length;
    const overdueWO = workOrders.filter((w) => w.status === 'Overdue').length;
    const pmCompliance = workOrders.length
      ? Math.round(((workOrders.length - overdueWO) / workOrders.length) * 100)
      : 100;
    const passedInsp = inspections.filter((i) => i.status === 'Passed').length;
    const avgScore = inspections.length
      ? Math.round(inspections.reduce((s, i) => s + Number(i.score || 0), 0) / inspections.length)
      : 0;
    const openFailures = failures.filter((f) => f.status !== 'Resolved').length;
    const totalDowntime = failures.reduce((s, f) => s + Number(f.downtimeHours || 0), 0);

    return {
      operational,
      activeWO,
      completedWO,
      overdueWO,
      pmCompliance,
      passedInsp,
      avgScore,
      openFailures,
      totalDowntime: Number(totalDowntime.toFixed(1)),
    };
  }, [assets, workOrders, inspections, failures]);

  const assetStatusData = useMemo(
    () => [
      {
        name: 'Operational',
        count: assets.filter((a) => a.status === 'Operational').length,
        color: '#9ED428',
      },
      {
        name: 'Warning',
        count: assets.filter((a) => a.status === 'Warning').length,
        color: '#F59E0B',
      },
      {
        name: 'Maintenance',
        count: assets.filter((a) => a.status === 'Under Maintenance').length,
        color: '#38BDF8',
      },
      {
        name: 'Offline',
        count: assets.filter((a) => a.status === 'Offline').length,
        color: '#EF4444',
      },
    ],
    [assets]
  );

  const workOrderChartData = useMemo(
    () => [
      { name: 'Scheduled', value: workOrders.filter((w) => w.status === 'Scheduled').length },
      { name: 'In Progress', value: workOrders.filter((w) => w.status === 'In Progress').length },
      { name: 'Completed', value: workOrders.filter((w) => w.status === 'Completed').length },
      { name: 'Overdue', value: workOrders.filter((w) => w.status === 'Overdue').length },
    ],
    [workOrders]
  );

  const kpis = [
    {
      label: 'Total Equipment Assets',
      value: assets.length,
      meta: `${metrics.operational} operational`,
      icon: Database,
      tone: 'bg-ink-900 text-limevolt-400',
      to: '/assets',
    },
    {
      label: 'PM Compliance Rate',
      value: `${metrics.pmCompliance}%`,
      meta: `${metrics.overdueWO} overdue orders`,
      icon: CalendarClock,
      tone: 'bg-limevolt-400 text-ink-950',
      to: '/maintenance',
    },
    {
      label: 'Avg Inspection Score',
      value: `${metrics.avgScore}%`,
      meta: `${metrics.passedInsp}/${inspections.length} passed`,
      icon: ClipboardCheck,
      tone: 'bg-sage-100 text-sage-700',
      to: '/inspections',
    },
    {
      label: 'Open Failure Incidents',
      value: metrics.openFailures,
      meta: `${metrics.totalDowntime}h total downtime`,
      icon: AlertTriangle,
      tone: metrics.openFailures > 0 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700',
      to: '/failures',
    },
  ];

  const handleSeed = async () => {
    await seedSampleData();
    showToast('Sample data loaded', 'success', 'All dashboard modules populated.');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-ink-900 text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-55 pointer-events-none" />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-limevolt-400/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-limevolt-400">
              {COMPANY_INFO.brandName} · Asset Intelligence Platform
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back, {profile?.displayName?.split(' ')[0] || 'Admin'}
            </h2>
            <p className="mt-1.5 text-sm text-alabaster-300 max-w-xl">
              Centralized equipment asset records, inspection histories, preventive maintenance
              schedules, corrective work orders, and failure tracking — built for industrial teams.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button onClick={handleSeed} className="v-btn-secondary bg-white/10 border-white/15 text-white hover:bg-white/15 hover:text-white">
              <Sparkles className="h-4 w-4 text-limevolt-400" />
              Load Sample Data
            </button>
            <Link to="/assets" className="v-btn-primary">
              Manage Assets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              to={kpi.to}
              className="v-card p-5 hover:border-limevolt-500/60 hover:shadow-glow transition group"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-ink-500">{kpi.label}</p>
                  <p className="mt-2 text-3xl font-bold text-ink-900 tracking-tight">{kpi.value}</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl shrink-0 ${kpi.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-alabaster-200 flex items-center justify-between text-xs">
                <span className="text-ink-600 font-medium">{kpi.meta}</span>
                <span className="text-limevolt-600 font-semibold group-hover:translate-x-0.5 transition">
                  View →
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="v-card p-6 lg:col-span-7">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-ink-900">Work Orders by Status</h3>
              <p className="text-xs text-ink-500">Live distribution across maintenance workflows</p>
            </div>
            <Badge tone="lime" dot>
              <TrendingUp className="h-3 w-3" /> {metrics.activeWO} active
            </Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workOrderChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E1" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#5C5E58', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: '#5C5E58', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: '#F7F7F5' }}
                  contentStyle={{
                    backgroundColor: '#1C1D1B',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} maxBarSize={54}>
                  {workOrderChartData.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.name === 'Overdue'
                          ? '#EF4444'
                          : entry.name === 'Completed'
                          ? '#9ED428'
                          : idx === 1
                          ? '#1C1D1B'
                          : '#7FB314'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="v-card p-6 lg:col-span-5 flex flex-col">
          <div className="mb-4">
            <h3 className="text-base font-bold text-ink-900">Asset Health Breakdown</h3>
            <p className="text-xs text-ink-500">Current operational status across registered equipment</p>
          </div>
          <div className="h-52 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetStatusData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={4}
                >
                  {assetStatusData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1C1D1B',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-alabaster-200">
            {assetStatusData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs px-2">
                <span className="flex items-center gap-2 text-ink-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.name}
                </span>
                <span className="font-mono font-bold text-ink-900">{s.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Upcoming Maintenance + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="v-card lg:col-span-7 overflow-hidden">
          <div className="px-6 py-4 border-b border-alabaster-200 flex items-center justify-between">
            <h3 className="text-base font-bold text-ink-900">Upcoming & Priority Work Orders</h3>
            <Link to="/maintenance" className="text-xs font-semibold text-limevolt-600 hover:underline">
              Manage all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-alabaster-50 text-[11px] uppercase tracking-wider text-ink-500">
                <tr>
                  <th className="px-6 py-3 font-semibold">Work Order</th>
                  <th className="px-4 py-3 font-semibold">Assigned</th>
                  <th className="px-4 py-3 font-semibold">Due</th>
                  <th className="px-6 py-3 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-alabaster-100">
                {workOrders.slice(0, 5).map((wo) => (
                  <tr key={wo.id} className="hover:bg-alabaster-50/70 transition">
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-ink-900 text-xs sm:text-sm leading-tight">
                        {wo.title}
                      </p>
                      <p className="text-[11px] font-mono text-ink-500 mt-0.5">
                        {wo.ticketNo} · {wo.assetName}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-600 whitespace-nowrap">
                      {wo.assignedTo}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-600 whitespace-nowrap">
                      {formatDate(wo.dueDate)}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <Badge tone={getStatusTone(wo.status)} dot>
                        {wo.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="v-card p-6 lg:col-span-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-limevolt-600" />
              <h3 className="text-base font-bold text-ink-900">Recent Admin Activity</h3>
            </div>
            <Link to="/reports" className="text-xs font-semibold text-limevolt-600 hover:underline">
              Full log
            </Link>
          </div>
          <div className="space-y-3.5">
            {activities.slice(0, 5).map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3 pb-3 border-b border-alabaster-100 last:border-0 last:pb-0"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-sage-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-ink-900 leading-snug">{act.summary}</p>
                  <p className="mt-1 text-[11px] text-ink-500">
                    <span className="font-semibold text-ink-600">{act.actor}</span> ·{' '}
                    {act.module} · {timeAgo(act.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Official Company Information Strip (From BA Report) */}
      <div className="v-card p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div>
          <p className="font-mono uppercase tracking-wider text-limevolt-600 font-semibold">
            {COMPANY_INFO.brandName} Overview
          </p>
          <p className="mt-1.5 font-bold text-ink-900">Founder: {COMPANY_INFO.founder}</p>
          <p className="mt-0.5 text-ink-600">Founded: {COMPANY_INFO.foundedDate}</p>
          <a
            href={COMPANY_INFO.website}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-block font-semibold text-sage-700 underline decoration-limevolt-400 underline-offset-2"
          >
            {COMPANY_INFO.website}
          </a>
        </div>
        <div>
          <p className="font-mono uppercase tracking-wider text-ink-500 font-semibold">
            Sri Lanka Entity
          </p>
          <p className="mt-1.5 font-bold text-ink-900">{COMPANY_INFO.slEntity}</p>
          <p className="mt-0.5 text-ink-600 leading-relaxed">{COMPANY_INFO.slAddress}</p>
          <p className="mt-0.5 font-mono text-ink-700">{COMPANY_INFO.slPhone}</p>
        </div>
        <div>
          <p className="font-mono uppercase tracking-wider text-ink-500 font-semibold">
            USA Entity
          </p>
          <p className="mt-1.5 font-bold text-ink-900">{COMPANY_INFO.usaEntity}</p>
          <p className="mt-0.5 text-ink-600 leading-relaxed">{COMPANY_INFO.usaAddress}</p>
          <p className="mt-0.5 font-mono text-ink-700">{COMPANY_INFO.usaPhone}</p>
        </div>
      </div>
    </div>
  );
};
