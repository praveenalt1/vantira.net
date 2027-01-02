import React, { useMemo, useState } from 'react';
import {
  Activity,
  Download,
  Printer,
  Search,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '../components/Badge';
import { useData } from '../context/DataContext';
import { COMPANY_INFO } from '../lib/companyInfo';
import { exportToCsv, formatDateTime } from '../lib/utils';

export const ReportsPage: React.FC = () => {
  const { assets, workOrders, inspections, failures, activities } = useData();
  const [logSearch, setLogSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');
  const [assetFilter, setAssetFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const scopedInspections = useMemo(
    () =>
      inspections.filter((i) => {
        const matchAsset = assetFilter === 'All' || i.assetId === assetFilter;
        const matchFrom = !dateFrom || i.inspectionDate >= dateFrom;
        const matchTo = !dateTo || i.inspectionDate <= dateTo;
        return matchAsset && matchFrom && matchTo;
      }),
    [inspections, assetFilter, dateFrom, dateTo]
  );

  const scopedWorkOrders = useMemo(
    () =>
      workOrders.filter((w) => {
        const matchAsset = assetFilter === 'All' || w.assetId === assetFilter;
        const matchFrom = !dateFrom || w.dueDate >= dateFrom;
        const matchTo = !dateTo || w.dueDate <= dateTo;
        return matchAsset && matchFrom && matchTo;
      }),
    [workOrders, assetFilter, dateFrom, dateTo]
  );

  const scopedFailures = useMemo(
    () =>
      failures.filter((f) => {
        const matchAsset = assetFilter === 'All' || f.assetId === assetFilter;
        const matchFrom = !dateFrom || f.reportedDate >= dateFrom;
        const matchTo = !dateTo || f.reportedDate <= dateTo;
        return matchAsset && matchFrom && matchTo;
      }),
    [failures, assetFilter, dateFrom, dateTo]
  );

  const severityData = useMemo(
    () => [
      { name: 'Critical', count: scopedFailures.filter((f) => f.severity === 'Critical').length, color: '#EF4444' },
      { name: 'High', count: scopedFailures.filter((f) => f.severity === 'High').length, color: '#F59E0B' },
      { name: 'Medium', count: scopedFailures.filter((f) => f.severity === 'Medium').length, color: '#38BDF8' },
      { name: 'Low', count: scopedFailures.filter((f) => f.severity === 'Low').length, color: '#9ED428' },
    ],
    [scopedFailures]
  );

  const inspectionScoreData = useMemo(
    () =>
      scopedInspections.slice(0, 8).map((i) => ({
        name: i.refNo.replace('INS-2026-', '#'),
        score: i.score,
      })),
    [scopedInspections]
  );

  const filteredLogs = useMemo(() => {
    const q = logSearch.trim().toLowerCase();
    return activities.filter((a) => {
      const matchesQ =
        !q ||
        a.summary.toLowerCase().includes(q) ||
        a.actor.toLowerCase().includes(q) ||
        a.module.toLowerCase().includes(q);
      const matchesM = moduleFilter === 'All' || a.module === moduleFilter;
      return matchesQ && matchesM;
    });
  }, [activities, logSearch, moduleFilter]);

  const totalDowntime = scopedFailures.reduce((s, f) => s + Number(f.downtimeHours || 0), 0).toFixed(1);
  const completedCount = scopedWorkOrders.filter((w) => w.status === 'Completed').length;
  const avgScore = scopedInspections.length
    ? Math.round(scopedInspections.reduce((s, i) => s + i.score, 0) / scopedInspections.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Asset-Level & Date-Based Report Filter Bar (BA Section 3.4) */}
      <div className="v-card p-4 flex flex-col xl:flex-row xl:items-end justify-between gap-4 no-print">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
          <div>
            <label className="v-label">Asset-Level Filter</label>
            <select
              value={assetFilter}
              onChange={(e) => setAssetFilter(e.target.value)}
              className="v-input"
            >
              <option value="All">All Equipment Assets ({assets.length})</option>
              {assets.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.code} · {a.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="v-label">From Date</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="v-input"
            />
          </div>
          <div>
            <label className="v-label">To Date</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="v-input"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {(assetFilter !== 'All' || dateFrom || dateTo) && (
            <button
              onClick={() => {
                setAssetFilter('All');
                setDateFrom('');
                setDateTo('');
              }}
              className="v-btn-secondary"
            >
              Clear Filters
            </button>
          )}
          <button
            onClick={() => exportToCsv('vantira-audit-logs.csv', filteredLogs)}
            className="v-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export Logs
          </button>
          <button onClick={() => window.print()} className="v-btn-dark">
            <Printer className="h-4 w-4 text-limevolt-400" />
            Print Report
          </button>
        </div>
      </div>

      {/* Print-Only Legal Header */}
      <div className="hidden print:block border-b border-ink-900 pb-4 mb-4">
        <h2 className="text-xl font-bold text-ink-900">{COMPANY_INFO.brandName} — Equipment Reliability Report</h2>
        <p className="text-xs text-ink-600 mt-1">
          {COMPANY_INFO.slEntity} ({COMPANY_INFO.slPhone}) · {COMPANY_INFO.usaEntity} ({COMPANY_INFO.usaPhone})
        </p>
      </div>

      {/* Executive Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="v-card p-5">
          <p className="text-xs font-semibold text-ink-500">Operational Assets</p>
          <p className="mt-2 text-2xl font-bold text-ink-900">
            {assets.filter((a) => a.status === 'Operational').length} / {assets.length}
          </p>
        </div>
        <div className="v-card p-5">
          <p className="text-xs font-semibold text-ink-500">Work Orders Closed</p>
          <p className="mt-2 text-2xl font-bold text-ink-900">
            {completedCount} / {scopedWorkOrders.length}
          </p>
        </div>
        <div className="v-card p-5">
          <p className="text-xs font-semibold text-ink-500">Avg Inspection Score</p>
          <p className="mt-2 text-2xl font-bold text-sage-700">{avgScore}%</p>
        </div>
        <div className="v-card p-5">
          <p className="text-xs font-semibold text-ink-500">Logged Downtime</p>
          <p className="mt-2 text-2xl font-bold text-red-600">{totalDowntime}h</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="v-card p-6">
          <h3 className="text-base font-bold text-ink-900 mb-1">Failure Incidents by Severity</h3>
          <p className="text-xs text-ink-500 mb-5">Distribution of logged equipment breakdowns</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E1" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#5C5E58', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: '#5C5E58', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1C1D1B',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[10, 10, 0, 0]} maxBarSize={52}>
                  {severityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="v-card p-6">
          <h3 className="text-base font-bold text-ink-900 mb-1">Recent Inspection Scores (%)</h3>
          <p className="text-xs text-ink-500 mb-5">Health scores across recent equipment audits</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inspectionScoreData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E1" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#5C5E58', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#5C5E58', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1C1D1B',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" radius={[10, 10, 0, 0]} maxBarSize={44}>
                  {inspectionScoreData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.score >= 85 ? '#9ED428' : entry.score >= 65 ? '#F59E0B' : '#EF4444'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="v-card overflow-hidden">
        <div className="px-6 py-4 border-b border-alabaster-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-limevolt-600" />
            <h3 className="text-base font-bold text-ink-900">Complete CRUD Audit Trail</h3>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 no-print">
            <div className="relative">
              <Search className="h-4 w-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                placeholder="Filter activity..."
                className="v-input pl-9 py-2 text-xs sm:w-56"
              />
            </div>
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="v-input py-2 text-xs sm:w-40"
            >
              <option value="All">All Modules</option>
              <option value="Assets">Assets</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Inspections">Inspections</option>
              <option value="Failures">Failures</option>
              <option value="Team">Team</option>
              <option value="Profile">Profile</option>
              <option value="System">System</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-alabaster-50 text-[11px] uppercase tracking-wider text-ink-500 border-b border-alabaster-200">
              <tr>
                <th className="px-6 py-3 font-semibold">Timestamp</th>
                <th className="px-4 py-3 font-semibold">Module</th>
                <th className="px-4 py-3 font-semibold">Action</th>
                <th className="px-4 py-3 font-semibold">Summary</th>
                <th className="px-6 py-3 font-semibold text-right">Actor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-alabaster-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-alabaster-50/70 transition">
                  <td className="px-6 py-3 text-xs font-mono text-ink-500 whitespace-nowrap">
                    {formatDateTime(log.timestamp)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone="slate">{log.module}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      tone={
                        log.action === 'Deleted'
                          ? 'red'
                          : log.action === 'Created'
                          ? 'lime'
                          : 'blue'
                      }
                    >
                      {log.action}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-700">{log.summary}</td>
                  <td className="px-6 py-3 text-xs font-semibold text-ink-900 text-right whitespace-nowrap">
                    {log.actor}
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-xs text-ink-500">
                    No activity logs match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
