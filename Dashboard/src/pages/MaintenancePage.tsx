import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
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
import {
  WorkOrderPriority,
  WorkOrderRecord,
  WorkOrderStatus,
  WorkOrderType,
} from '../types';

const TYPE_OPTIONS: WorkOrderType[] = ['Preventive', 'Corrective', 'Predictive', 'Calibration'];
const PRIORITY_OPTIONS: WorkOrderPriority[] = ['Critical', 'High', 'Medium', 'Low'];
const STATUS_OPTIONS: WorkOrderStatus[] = ['Scheduled', 'In Progress', 'Completed', 'Overdue'];

const emptyForm = {
  ticketNo: '',
  title: '',
  assetId: '',
  assetName: '',
  type: 'Preventive' as WorkOrderType,
  priority: 'Medium' as WorkOrderPriority,
  status: 'Scheduled' as WorkOrderStatus,
  assignedTo: '',
  dueDate: new Date().toISOString().split('T')[0],
  estimatedHours: 2,
  description: '',
};

export const MaintenancePage: React.FC = () => {
  const { workOrders, assets, team, addWorkOrder, updateWorkOrder, deleteWorkOrder } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<WorkOrderRecord | null>(null);
  const [deleting, setDeleting] = useState<WorkOrderRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workOrders.filter((w) => {
      const matchesQ =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.ticketNo.toLowerCase().includes(q) ||
        w.assetName.toLowerCase().includes(q) ||
        w.assignedTo.toLowerCase().includes(q);
      const matchesS = statusFilter === 'All' || w.status === statusFilter;
      return matchesQ && matchesS;
    });
  }, [workOrders, search, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    const firstAsset = assets[0];
    setForm({
      ...emptyForm,
      ticketNo: `WO-2026-${Math.floor(100 + Math.random() * 899)}`,
      assetId: firstAsset?.id || '',
      assetName: firstAsset?.name || '',
      assignedTo: team[0]?.name || '',
    });
    setModalOpen(true);
  };

  const openEdit = (wo: WorkOrderRecord) => {
    setEditing(wo);
    setForm({
      ticketNo: wo.ticketNo,
      title: wo.title,
      assetId: wo.assetId,
      assetName: wo.assetName,
      type: wo.type,
      priority: wo.priority,
      status: wo.status,
      assignedTo: wo.assignedTo,
      dueDate: wo.dueDate,
      estimatedHours: wo.estimatedHours,
      description: wo.description,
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
        estimatedHours: Number(form.estimatedHours) || 1,
      };
      if (editing) {
        await updateWorkOrder(editing.id, payload);
        showToast('Work order updated', 'success', `${payload.ticketNo} saved.`);
      } else {
        await addWorkOrder(payload);
        showToast('Work order created', 'success', `${payload.ticketNo} scheduled.`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const markComplete = async (wo: WorkOrderRecord) => {
    await updateWorkOrder(wo.id, { status: 'Completed' });
    showToast('Work order completed', 'success', `${wo.ticketNo} marked complete.`);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    await deleteWorkOrder(deleting.id);
    showToast('Work order deleted', 'warning', `${deleting.ticketNo} removed.`);
    setDeleting(null);
  };

  return (
    <div className="space-y-5">
      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {['All', ...STATUS_OPTIONS].map((tab) => {
          const count =
            tab === 'All'
              ? workOrders.length
              : workOrders.filter((w) => w.status === tab).length;
          const active = statusFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition border ${
                active
                  ? 'bg-ink-900 text-limevolt-300 border-ink-900'
                  : 'bg-white text-ink-600 border-alabaster-300 hover:bg-alabaster-50'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                  active ? 'bg-white/15 text-white' : 'bg-alabaster-100 text-ink-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="v-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ticket, title, asset, technician..."
            className="v-input pl-10"
          />
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => exportToCsv('vantira-work-orders.csv', filtered)}
            disabled={filtered.length === 0}
            className="v-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button onClick={openCreate} className="v-btn-primary">
            <Plus className="h-4 w-4" />
            New Work Order
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="v-card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={CalendarClock}
            title="No maintenance work orders"
            description="Schedule a preventive, corrective, or predictive maintenance task."
            actionLabel="Create Work Order"
            onAction={openCreate}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-alabaster-50 text-[11px] uppercase tracking-wider text-ink-500 border-b border-alabaster-200">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Work Order</th>
                  <th className="px-4 py-3.5 font-semibold">Type</th>
                  <th className="px-4 py-3.5 font-semibold">Priority</th>
                  <th className="px-4 py-3.5 font-semibold">Assigned To</th>
                  <th className="px-4 py-3.5 font-semibold">Due Date</th>
                  <th className="px-4 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-alabaster-100">
                {filtered.map((wo) => (
                  <tr key={wo.id} className="hover:bg-alabaster-50/70 transition">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink-900">{wo.title}</p>
                      <p className="text-[11px] font-mono text-ink-500 mt-0.5">
                        {wo.ticketNo} · {wo.assetName} · {wo.estimatedHours}h est.
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone="slate">{wo.type}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={getStatusTone(wo.priority)}>{wo.priority}</Badge>
                    </td>
                    <td className="px-4 py-4 text-xs text-ink-700 font-medium">{wo.assignedTo}</td>
                    <td className="px-4 py-4 text-xs text-ink-600 whitespace-nowrap">
                      {formatDate(wo.dueDate)}
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={getStatusTone(wo.status)} dot>{wo.status}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {wo.status !== 'Completed' && (
                          <button
                            onClick={() => markComplete(wo)}
                            className="rounded-lg p-2 text-ink-500 hover:bg-emerald-50 hover:text-emerald-700 transition"
                            title="Mark Completed"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => openEdit(wo)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-limevolt-400/25 hover:text-sage-700 transition"
                          title="Edit Work Order"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleting(wo)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-red-50 hover:text-red-600 transition"
                          title="Delete Work Order"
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

      {/* Create/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Work Order · ${editing.ticketNo}` : 'Schedule New Work Order'}
        subtitle="Assign maintenance tasks to equipment and track execution status."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Ticket No. *</label>
              <input
                required
                value={form.ticketNo}
                onChange={(e) => setForm({ ...form, ticketNo: e.target.value })}
                className="v-input font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="v-label">Task Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Replace intake filter & calibrate sensor"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Linked Asset</label>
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
                <option value="">Select equipment...</option>
                {assets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code} · {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Assigned To *</label>
              <input
                required
                list="team-members-list"
                value={form.assignedTo}
                onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                placeholder="Technician name"
                className="v-input"
              />
              <datalist id="team-members-list">
                {team.map((m) => (
                  <option key={m.id} value={m.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as WorkOrderType })}
                className="v-input"
              >
                {TYPE_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as WorkOrderPriority })}
                className="v-input"
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as WorkOrderStatus })}
                className="v-input"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Due Date *</label>
              <input
                type="date"
                required
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Estimated Hours</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={form.estimatedHours}
                onChange={(e) => setForm({ ...form, estimatedHours: Number(e.target.value) })}
                className="v-input"
              />
            </div>
          </div>

          <div>
            <label className="v-label">Scope & Instructions</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="List required spare parts, lock-out steps, or checklists..."
              className="v-input resize-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-alabaster-200">
            <button type="button" onClick={() => setModalOpen(false)} className="v-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="v-btn-primary">
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Work Order'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Work Order"
        description={`Delete work order "${deleting?.ticketNo}: ${deleting?.title}"?`}
      />
    </div>
  );
};
