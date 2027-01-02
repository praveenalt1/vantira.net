import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { Badge, getStatusTone } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { ConfirmDialog, Modal } from '../components/Modal';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { exportToCsv, formatDate } from '../lib/utils';
import { FailureRecord, FailureSeverity, FailureStatus } from '../types';

const SEVERITY_OPTIONS: FailureSeverity[] = ['Critical', 'High', 'Medium', 'Low'];
const STATUS_OPTIONS: FailureStatus[] = ['Open', 'Investigating', 'Resolved'];

const emptyForm = {
  incidentNo: '',
  title: '',
  assetId: '',
  assetName: '',
  failureMode: '',
  rootCause: '',
  severity: 'High' as FailureSeverity,
  status: 'Open' as FailureStatus,
  downtimeHours: 0,
  reportedDate: new Date().toISOString().split('T')[0],
  reportedBy: '',
  resolutionNotes: '',
};

export const FailuresPage: React.FC = () => {
  const { failures, assets, team, addFailure, updateFailure, deleteFailure } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FailureRecord | null>(null);
  const [deleting, setDeleting] = useState<FailureRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return failures.filter((f) => {
      const matchesQ =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.incidentNo.toLowerCase().includes(q) ||
        f.assetName.toLowerCase().includes(q) ||
        f.failureMode.toLowerCase().includes(q);
      const matchesS = statusFilter === 'All' || f.status === statusFilter;
      return matchesQ && matchesS;
    });
  }, [failures, search, statusFilter]);

  const totalDowntime = useMemo(
    () => filtered.reduce((sum, f) => sum + Number(f.downtimeHours || 0), 0).toFixed(1),
    [filtered]
  );

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...emptyForm,
      incidentNo: `FLR-2026-${Math.floor(100 + Math.random() * 899)}`,
      assetId: assets[0]?.id || '',
      assetName: assets[0]?.name || '',
      reportedBy: team[0]?.name || '',
    });
    setModalOpen(true);
  };

  const openEdit = (f: FailureRecord) => {
    setEditing(f);
    setForm({
      incidentNo: f.incidentNo,
      title: f.title,
      assetId: f.assetId,
      assetName: f.assetName,
      failureMode: f.failureMode,
      rootCause: f.rootCause,
      severity: f.severity,
      status: f.status,
      downtimeHours: f.downtimeHours,
      reportedDate: f.reportedDate,
      reportedBy: f.reportedBy,
      resolutionNotes: f.resolutionNotes,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const assetObj = assets.find((a) => a.id === form.assetId);
      const payload = {
        ...form,
        assetName: assetObj?.name || form.assetName || 'General Asset',
        downtimeHours: Number(form.downtimeHours) || 0,
      };
      if (editing) {
        await updateFailure(editing.id, payload);
        showToast('Failure record updated', 'success', `${payload.incidentNo} saved.`);
      } else {
        await addFailure(payload);
        showToast('Failure reported', 'success', `${payload.incidentNo} logged.`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const markResolved = async (f: FailureRecord) => {
    await updateFailure(f.id, { status: 'Resolved' });
    showToast('Incident resolved', 'success', `${f.incidentNo} marked as resolved.`);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    await deleteFailure(deleting.id);
    showToast('Failure record deleted', 'warning', `${deleting.incidentNo} removed.`);
    setDeleting(null);
  };

  return (
    <div className="space-y-5">
      {/* Quick Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="v-card p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-ink-500">Total Incidents Shown</p>
            <p className="mt-1 text-2xl font-bold text-ink-900">{filtered.length}</p>
          </div>
          <Badge tone="slate">Logged</Badge>
        </div>
        <div className="v-card p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-ink-500">Open / Investigating</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {filtered.filter((f) => f.status !== 'Resolved').length}
            </p>
          </div>
          <Badge tone="red" dot>Active</Badge>
        </div>
        <div className="v-card p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-ink-500">Cumulative Downtime</p>
            <p className="mt-1 text-2xl font-bold text-ink-900">{totalDowntime} hrs</p>
          </div>
          <Badge tone="amber">Impact</Badge>
        </div>
      </div>

      {/* Toolbar */}
      <div className="v-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search incident, mode, asset..."
              className="v-input pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="v-input sm:w-44"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => exportToCsv('vantira-failures.csv', filtered)}
            disabled={filtered.length === 0}
            className="v-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button onClick={openCreate} className="v-btn-primary">
            <Plus className="h-4 w-4" />
            Report Failure
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="v-card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={AlertTriangle}
            title="No failure incidents recorded"
            description="Log unexpected breakdowns, root cause notes, and equipment downtime."
            actionLabel="Report Failure"
            onAction={openCreate}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-alabaster-50 text-[11px] uppercase tracking-wider text-ink-500 border-b border-alabaster-200">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Incident</th>
                  <th className="px-4 py-3.5 font-semibold">Failure Mode</th>
                  <th className="px-4 py-3.5 font-semibold">Severity</th>
                  <th className="px-4 py-3.5 font-semibold">Downtime</th>
                  <th className="px-4 py-3.5 font-semibold">Reported</th>
                  <th className="px-4 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-alabaster-100">
                {filtered.map((f) => (
                  <tr key={f.id} className="hover:bg-alabaster-50/70 transition">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink-900">{f.title}</p>
                      <p className="text-[11px] font-mono text-ink-500 mt-0.5">
                        {f.incidentNo} · {f.assetName}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-ink-600">{f.failureMode || '—'}</td>
                    <td className="px-4 py-4">
                      <Badge tone={getStatusTone(f.severity)}>{f.severity}</Badge>
                    </td>
                    <td className="px-4 py-4 text-xs font-mono font-semibold text-ink-900">
                      {f.downtimeHours}h
                    </td>
                    <td className="px-4 py-4 text-xs text-ink-600 whitespace-nowrap">
                      {formatDate(f.reportedDate)}
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={getStatusTone(f.status)} dot>{f.status}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {f.status !== 'Resolved' && (
                          <button
                            onClick={() => markResolved(f)}
                            className="rounded-lg p-2 text-ink-500 hover:bg-emerald-50 hover:text-emerald-700 transition"
                            title="Mark Resolved"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => openEdit(f)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-limevolt-400/25 hover:text-sage-700 transition"
                          title="Edit Incident"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleting(f)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-red-50 hover:text-red-600 transition"
                          title="Delete Incident"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Failure · ${editing.incidentNo}` : 'Report Equipment Failure'}
        subtitle="Track failure modes, root causes, and downtime for reliability analysis."
        size="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Incident No. *</label>
              <input
                required
                value={form.incidentNo}
                onChange={(e) => setForm({ ...form, incidentNo: e.target.value })}
                className="v-input font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="v-label">Incident Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Motor bearing seizure on chiller unit"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Affected Asset</label>
              <select
                value={form.assetId}
                onChange={(e) => {
                  const found = assets.find((a) => a.id === e.target.value);
                  setForm({
                    ...form,
                    assetId: e.target.value,
                    assetName: found?.name || '',
                  });
                }}
                className="v-input"
              >
                <option value="">Select asset...</option>
                {assets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code} · {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Failure Mode</label>
              <input
                value={form.failureMode}
                onChange={(e) => setForm({ ...form, failureMode: e.target.value })}
                placeholder="Thermal Overload, Bearing Wear..."
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="v-label">Severity</label>
              <select
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value as FailureSeverity })}
                className="v-input"
              >
                {SEVERITY_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as FailureStatus })}
                className="v-input"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Downtime (hrs)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={form.downtimeHours}
                onChange={(e) => setForm({ ...form, downtimeHours: Number(e.target.value) })}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Reported Date</label>
              <input
                type="date"
                value={form.reportedDate}
                onChange={(e) => setForm({ ...form, reportedDate: e.target.value })}
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Reported By</label>
              <input
                value={form.reportedBy}
                onChange={(e) => setForm({ ...form, reportedBy: e.target.value })}
                placeholder="Engineer name"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Root Cause Analysis</label>
              <input
                value={form.rootCause}
                onChange={(e) => setForm({ ...form, rootCause: e.target.value })}
                placeholder="Clogged filter, lubrication loss..."
                className="v-input"
              />
            </div>
          </div>

          <div>
            <label className="v-label">Resolution / Action Notes</label>
            <textarea
              rows={3}
              value={form.resolutionNotes}
              onChange={(e) => setForm({ ...form, resolutionNotes: e.target.value })}
              placeholder="Document temporary fixes, replacement parts ordered, and preventive actions..."
              className="v-input resize-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-alabaster-200">
            <button type="button" onClick={() => setModalOpen(false)} className="v-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="v-btn-primary">
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Submit Incident'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Failure Incident"
        description={`Are you sure you want to delete incident "${deleting?.incidentNo}: ${deleting?.title}"?`}
      />
    </div>
  );
};
