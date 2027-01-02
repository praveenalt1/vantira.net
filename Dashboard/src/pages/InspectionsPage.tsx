import React, { useMemo, useState } from 'react';
import {
  ClipboardCheck,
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
import {
  InspectionCondition,
  InspectionRecord,
  InspectionSeverity,
  InspectionStatus,
} from '../types';

const CONDITION_OPTIONS: InspectionCondition[] = ['Good', 'Fair', 'Attention Required', 'Critical'];
const SEVERITY_OPTIONS: InspectionSeverity[] = ['Normal', 'Low', 'Medium', 'High', 'Critical'];
const STATUS_OPTIONS: InspectionStatus[] = ['Scheduled', 'Passed', 'Action Needed', 'Completed'];

const emptyForm = {
  refNo: '',
  title: '',
  assetId: '',
  assetName: '',
  inspector: '',
  inspectionDate: new Date().toISOString().split('T')[0],
  measurementValue: '',
  severity: 'Normal' as InspectionSeverity,
  condition: 'Good' as InspectionCondition,
  status: 'Passed' as InspectionStatus,
  score: 90,
  findings: '',
};

export const InspectionsPage: React.FC = () => {
  const { inspections, assets, team, addInspection, updateInspection, deleteInspection } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [conditionFilter, setConditionFilter] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<InspectionRecord | null>(null);
  const [deleting, setDeleting] = useState<InspectionRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inspections.filter((i) => {
      const matchesQ =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.refNo.toLowerCase().includes(q) ||
        i.assetName.toLowerCase().includes(q) ||
        i.inspector.toLowerCase().includes(q);
      const matchesC = conditionFilter === 'All' || i.condition === conditionFilter;
      return matchesQ && matchesC;
    });
  }, [inspections, search, conditionFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...emptyForm,
      refNo: `INS-2026-${Math.floor(100 + Math.random() * 899)}`,
      assetId: assets[0]?.id || '',
      assetName: assets[0]?.name || '',
      inspector: team[0]?.name || '',
    });
    setModalOpen(true);
  };

  const openEdit = (insp: InspectionRecord) => {
    setEditing(insp);
    setForm({
      refNo: insp.refNo,
      title: insp.title,
      assetId: insp.assetId,
      assetName: insp.assetName,
      inspector: insp.inspector,
      inspectionDate: insp.inspectionDate,
      measurementValue: insp.measurementValue || '',
      severity: insp.severity || 'Normal',
      condition: insp.condition,
      status: insp.status,
      score: insp.score,
      findings: insp.findings,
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
        score: Math.max(0, Math.min(100, Number(form.score) || 0)),
      };
      if (editing) {
        await updateInspection(editing.id, payload);
        showToast('Inspection updated', 'success', `${payload.refNo} saved.`);
      } else {
        await addInspection(payload);
        showToast('Inspection logged', 'success', `${payload.refNo} recorded.`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    await deleteInspection(deleting.id);
    showToast('Inspection deleted', 'warning', `${deleting.refNo} removed.`);
    setDeleting(null);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="v-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref, title, asset, inspector..."
              className="v-input pl-10"
            />
          </div>
          <select
            value={conditionFilter}
            onChange={(e) => setConditionFilter(e.target.value)}
            className="v-input sm:w-48"
          >
            <option value="All">All Conditions</option>
            {CONDITION_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => exportToCsv('vantira-inspections.csv', filtered)}
            disabled={filtered.length === 0}
            className="v-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button onClick={openCreate} className="v-btn-primary">
            <Plus className="h-4 w-4" />
            Log Inspection
          </button>
        </div>
      </div>

      {/* Card Grid */}
      {filtered.length === 0 ? (
        <div className="v-card">
          <EmptyState
            icon={ClipboardCheck}
            title="No inspection records found"
            description="Record equipment inspections, condition scores, and field observations."
            actionLabel="Log First Inspection"
            onAction={openCreate}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((insp) => {
            const barColor =
              insp.score >= 85
                ? 'bg-limevolt-500'
                : insp.score >= 65
                ? 'bg-amber-500'
                : 'bg-red-500';
            return (
              <div
                key={insp.id}
                className="v-card p-5 flex flex-col justify-between gap-4 hover:border-limevolt-500/50 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-mono font-semibold text-ink-500">
                      {insp.refNo}
                    </span>
                    <Badge tone={getStatusTone(insp.status)} dot>
                      {insp.status}
                    </Badge>
                  </div>

                  <div>
                    <h4 className="font-bold text-ink-900 leading-snug">{insp.title}</h4>
                    <p className="mt-1 text-xs text-ink-500">
                      {insp.assetName} · {formatDate(insp.inspectionDate)}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {insp.measurementValue && (
                        <span className="inline-flex items-center rounded-md bg-alabaster-100 border border-alabaster-300 px-2 py-0.5 text-[10px] font-mono font-semibold text-ink-800">
                          {insp.measurementValue}
                        </span>
                      )}
                      {insp.severity && (
                        <Badge tone={getStatusTone(insp.severity === 'Normal' ? 'Good' : insp.severity)}>
                          Severity: {insp.severity}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-500 font-medium">Condition Score</span>
                      <span className="font-mono font-bold text-ink-900">{insp.score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-alabaster-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all`}
                        style={{ width: `${insp.score}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-ink-600 leading-relaxed line-clamp-3">
                    {insp.findings || 'No detailed findings documented.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-alabaster-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Badge tone={getStatusTone(insp.condition)}>{insp.condition}</Badge>
                    <span className="text-[11px] text-ink-500 truncate">{insp.inspector}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(insp)}
                      className="rounded-lg p-1.5 text-ink-500 hover:bg-limevolt-400/25 hover:text-sage-700 transition"
                      title="Edit Inspection"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setDeleting(insp)}
                      className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600 transition"
                      title="Delete Inspection"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Inspection · ${editing.refNo}` : 'Log New Equipment Inspection'}
        subtitle="Document condition score, inspector sign-off, and observed findings."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Condition Measurement</label>
              <input
                value={form.measurementValue}
                onChange={(e) => setForm({ ...form, measurementValue: e.target.value })}
                placeholder="e.g. 48°C · 1.8 mm/s · 7.4 bar"
                className="v-input font-mono"
              />
            </div>
            <div>
              <label className="v-label">Severity Classification</label>
              <select
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value as InspectionSeverity })}
                className="v-input"
              >
                {SEVERITY_OPTIONS.map((sev) => (
                  <option key={sev} value={sev}>{sev}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Reference No. *</label>
              <input
                required
                value={form.refNo}
                onChange={(e) => setForm({ ...form, refNo: e.target.value })}
                className="v-input font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="v-label">Inspection Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Monthly Thermal & Vibration Audit"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Equipment Asset</label>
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
              <label className="v-label">Inspector *</label>
              <input
                required
                list="inspectors-list"
                value={form.inspector}
                onChange={(e) => setForm({ ...form, inspector: e.target.value })}
                className="v-input"
              />
              <datalist id="inspectors-list">
                {team.map((m) => (
                  <option key={m.id} value={m.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Condition Measurement</label>
              <input
                value={form.measurementValue}
                onChange={(e) => setForm({ ...form, measurementValue: e.target.value })}
                placeholder="e.g. 48°C · 1.8 mm/s · 7.4 bar"
                className="v-input font-mono"
              />
            </div>
            <div>
              <label className="v-label">Severity Classification</label>
              <select
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value as InspectionSeverity })}
                className="v-input"
              >
                {SEVERITY_OPTIONS.map((sev) => (
                  <option key={sev} value={sev}>{sev}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Inspection Date *</label>
              <input
                type="date"
                required
                value={form.inspectionDate}
                onChange={(e) => setForm({ ...form, inspectionDate: e.target.value })}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Condition</label>
              <select
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value as InspectionCondition })}
                className="v-input"
              >
                {CONDITION_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as InspectionStatus })}
                className="v-input"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="v-label mb-0">Health Score (0 - 100%)</label>
              <span className="text-xs font-mono font-bold text-ink-900">{form.score}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={form.score}
              onChange={(e) => setForm({ ...form, score: Number(e.target.value) })}
              className="w-full accent-[#9ED428]"
            />
          </div>

          <div>
            <label className="v-label">Inspection Findings</label>
            <textarea
              rows={3}
              value={form.findings}
              onChange={(e) => setForm({ ...form, findings: e.target.value })}
              placeholder="Document temperature readings, leak checks, wear levels..."
              className="v-input resize-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-alabaster-200">
            <button type="button" onClick={() => setModalOpen(false)} className="v-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="v-btn-primary">
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Log Inspection'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Inspection Record"
        description={`Are you sure you want to delete inspection "${deleting?.refNo}"?`}
      />
    </div>
  );
};
