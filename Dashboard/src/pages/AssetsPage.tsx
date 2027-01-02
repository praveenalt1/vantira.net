import React, { useMemo, useState } from 'react';
import {
  Database,
  Download,
  Eye,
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
import { AssetCriticality, AssetRecord, AssetStatus } from '../types';

const STATUS_OPTIONS: AssetStatus[] = ['Operational', 'Warning', 'Under Maintenance', 'Offline'];
const CRITICALITY_OPTIONS: AssetCriticality[] = ['Critical', 'High', 'Medium', 'Low'];
const CATEGORY_OPTIONS = [
  'Pumps & Hydraulics',
  'Compressors',
  'Production Machinery',
  'Power & Electrical',
  'Material Handling',
  'HVAC & Thermal',
  'Robotics & Automation',
];

const emptyForm = {
  code: '',
  name: '',
  category: CATEGORY_OPTIONS[0],
  location: '',
  productionLine: '',
  owner: '',
  manufacturer: '',
  model: '',
  serialNumber: '',
  status: 'Operational' as AssetStatus,
  criticality: 'High' as AssetCriticality,
  installDate: new Date().toISOString().split('T')[0],
  lastServiced: new Date().toISOString().split('T')[0],
  nextServiceDue: '',
  notes: '',
};

export const AssetsPage: React.FC = () => {
  const { assets, addAsset, updateAsset, deleteAsset } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [criticalityFilter, setCriticalityFilter] = useState<string>('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AssetRecord | null>(null);
  const [viewing, setViewing] = useState<AssetRecord | null>(null);
  const [deleting, setDeleting] = useState<AssetRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((a) => {
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        (a.productionLine || '').toLowerCase().includes(q) ||
        (a.owner || '').toLowerCase().includes(q) ||
        a.manufacturer.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
      const matchesCrit = criticalityFilter === 'All' || a.criticality === criticalityFilter;
      return matchesQuery && matchesStatus && matchesCrit;
    });
  }, [assets, search, statusFilter, criticalityFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...emptyForm,
      code: `VNT-AST-${Math.floor(100 + Math.random() * 899)}`,
    });
    setModalOpen(true);
  };

  const openEdit = (asset: AssetRecord) => {
    setEditing(asset);
    setForm({
      code: asset.code,
      name: asset.name,
      category: asset.category,
      location: asset.location,
      productionLine: asset.productionLine || '',
      owner: asset.owner || '',
      manufacturer: asset.manufacturer,
      model: asset.model,
      serialNumber: asset.serialNumber,
      status: asset.status,
      criticality: asset.criticality,
      installDate: asset.installDate,
      lastServiced: asset.lastServiced,
      nextServiceDue: asset.nextServiceDue,
      notes: asset.notes,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateAsset(editing.id, form);
        showToast('Asset updated', 'success', `${form.name} has been saved.`);
      } else {
        await addAsset(form);
        showToast('Asset created', 'success', `${form.name} added to registry.`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    await deleteAsset(deleting.id);
    showToast('Asset deleted', 'warning', `${deleting.name} was removed.`);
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
              placeholder="Search assets by name, code, site..."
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
          <select
            value={criticalityFilter}
            onChange={(e) => setCriticalityFilter(e.target.value)}
            className="v-input sm:w-40"
          >
            <option value="All">All Criticality</option>
            {CRITICALITY_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => exportToCsv('vantira-assets.csv', filtered)}
            disabled={filtered.length === 0}
            className="v-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button type="button" onClick={openCreate} className="v-btn-primary">
            <Plus className="h-4 w-4" />
            Add Asset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="v-card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Database}
            title="No equipment assets found"
            description="Try clearing your filters or register a new equipment asset record."
            actionLabel="Add First Asset"
            onAction={openCreate}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-alabaster-50 text-[11px] uppercase tracking-wider text-ink-500 border-b border-alabaster-200">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Asset</th>
                  <th className="px-4 py-3.5 font-semibold">Category</th>
                  <th className="px-4 py-3.5 font-semibold">Facility &amp; Line</th>
                  <th className="px-4 py-3.5 font-semibold">Owner</th>
                  <th className="px-4 py-3.5 font-semibold">Criticality</th>
                  <th className="px-4 py-3.5 font-semibold">Status</th>
                  <th className="px-4 py-3.5 font-semibold">Next Service</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-alabaster-100">
                {filtered.map((asset) => (
                  <tr key={asset.id} className="hover:bg-alabaster-50/70 transition">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink-900">{asset.name}</p>
                      <p className="text-[11px] font-mono text-ink-500 mt-0.5">
                        {asset.code} · {asset.manufacturer} {asset.model}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-ink-600">{asset.category}</td>
                    <td className="px-4 py-4 text-xs text-ink-600">
                      <p className="font-medium text-ink-800">{asset.location}</p>
                      <p className="text-[11px] text-ink-500 mt-0.5">{asset.productionLine || '—'}</p>
                    </td>
                    <td className="px-4 py-4 text-xs text-ink-700 font-medium">{asset.owner || '—'}</td>
                    <td className="px-4 py-4">
                      <Badge tone={getStatusTone(asset.criticality)}>{asset.criticality}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={getStatusTone(asset.status)} dot>{asset.status}</Badge>
                    </td>
                    <td className="px-4 py-4 text-xs text-ink-600 whitespace-nowrap">
                      {formatDate(asset.nextServiceDue)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setViewing(asset)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-alabaster-200 hover:text-ink-900 transition"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => openEdit(asset)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-limevolt-400/25 hover:text-sage-700 transition"
                          title="Edit Asset"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleting(asset)}
                          className="rounded-lg p-2 text-ink-500 hover:bg-red-50 hover:text-red-600 transition"
                          title="Delete Asset"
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

      {/* Create / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Asset · ${editing.code}` : 'Register New Equipment Asset'}
        subtitle="All changes sync automatically and are recorded in the Audit Log."
        size="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Asset Code *</label>
              <input
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="VNT-PMP-001"
                className="v-input font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="v-label">Equipment Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Centrifugal Feed Pump A1"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="v-label">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="v-input"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Facility / Location *</label>
              <input
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Colombo Facility · Cooling Bay"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Production Line</label>
              <input
                value={form.productionLine}
                onChange={(e) => setForm({ ...form, productionLine: e.target.value })}
                placeholder="Line A · Utility Loop"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Asset Owner</label>
              <input
                value={form.owner}
                onChange={(e) => setForm({ ...form, owner: e.target.value })}
                placeholder="Arun Perera"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="v-label">Manufacturer</label>
              <input
                value={form.manufacturer}
                onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
                placeholder="Grundfos"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Model</label>
              <input
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                placeholder="CR 95-4"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Serial Number</label>
              <input
                value={form.serialNumber}
                onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
                placeholder="GF-99482-SL"
                className="v-input font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="v-label">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as AssetStatus })}
                className="v-input"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Criticality</label>
              <select
                value={form.criticality}
                onChange={(e) => setForm({ ...form, criticality: e.target.value as AssetCriticality })}
                className="v-input"
              >
                {CRITICALITY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Install Date</label>
              <input
                type="date"
                value={form.installDate}
                onChange={(e) => setForm({ ...form, installDate: e.target.value })}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Last Serviced</label>
              <input
                type="date"
                value={form.lastServiced}
                onChange={(e) => setForm({ ...form, lastServiced: e.target.value })}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Next Service Due</label>
              <input
                type="date"
                value={form.nextServiceDue}
                onChange={(e) => setForm({ ...form, nextServiceDue: e.target.value })}
                className="v-input"
              />
            </div>
          </div>

          <div>
            <label className="v-label">Operational Notes</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Document thresholds, maintenance tips, or warranty notes..."
              className="v-input resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-alabaster-200">
            <button type="button" onClick={() => setModalOpen(false)} className="v-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="v-btn-primary">
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Asset'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Details Modal */}
      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={viewing?.name || 'Asset Details'}
        subtitle={viewing?.code}
        size="lg"
      >
        {viewing && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge tone={getStatusTone(viewing.status)} dot>{viewing.status}</Badge>
              <Badge tone={getStatusTone(viewing.criticality)}>Criticality: {viewing.criticality}</Badge>
              <Badge tone="slate">{viewing.category}</Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-2xl bg-alabaster-50 border border-alabaster-200 p-4 text-xs">
              <div>
                <p className="text-ink-500 font-semibold uppercase">Facility</p>
                <p className="mt-1 font-semibold text-ink-900">{viewing.location}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Production Line</p>
                <p className="mt-1 font-semibold text-ink-900">{viewing.productionLine || '—'}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Asset Owner</p>
                <p className="mt-1 font-semibold text-ink-900">{viewing.owner || '—'}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Manufacturer</p>
                <p className="mt-1 font-semibold text-ink-900">{viewing.manufacturer || '—'}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Model</p>
                <p className="mt-1 font-semibold text-ink-900">{viewing.model || '—'}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Serial No.</p>
                <p className="mt-1 font-mono font-semibold text-ink-900">{viewing.serialNumber || '—'}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Last Serviced</p>
                <p className="mt-1 font-semibold text-ink-900">{formatDate(viewing.lastServiced)}</p>
              </div>
              <div>
                <p className="text-ink-500 font-semibold uppercase">Next Service</p>
                <p className="mt-1 font-semibold text-ink-900">{formatDate(viewing.nextServiceDue)}</p>
              </div>
            </div>
            <div>
              <p className="v-label">Notes</p>
              <p className="text-sm text-ink-600 leading-relaxed bg-white border border-alabaster-200 rounded-xl p-3.5">
                {viewing.notes || 'No operational notes recorded.'}
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  const target = viewing;
                  setViewing(null);
                  openEdit(target);
                }}
                className="v-btn-primary"
              >
                <Pencil className="h-4 w-4" /> Edit Asset
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Equipment Asset"
        description={`Are you sure you want to permanently delete "${deleting?.name}" (${deleting?.code})?`}
      />
    </div>
  );
};
