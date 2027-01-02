import React, { useMemo, useState } from 'react';
import {
  Download,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { Badge, getStatusTone } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { ConfirmDialog, Modal } from '../components/Modal';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { exportToCsv, formatDate, getInitials } from '../lib/utils';
import { TeamMemberRecord, TeamMemberStatus } from '../types';

const ROLE_OPTIONS: TeamMemberRecord['role'][] = [
  'Admin',
  'Maintenance Manager',
  'Reliability Engineer',
  'Plant Operator',
  'Inspector',
];
const STATUS_OPTIONS: TeamMemberStatus[] = ['Active', 'On Leave', 'Inactive'];

const emptyForm = {
  name: '',
  email: '',
  role: 'Plant Operator' as TeamMemberRecord['role'],
  department: 'Plant Operations',
  site: 'Colombo HQ · One Galle Face Tower',
  phone: '+94 77 608 3621',
  status: 'Active' as TeamMemberStatus,
  joinedDate: new Date().toISOString().split('T')[0],
};

export const TeamPage: React.FC = () => {
  const { team, addTeamMember, updateTeamMember, deleteTeamMember } = useData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TeamMemberRecord | null>(null);
  const [deleting, setDeleting] = useState<TeamMemberRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return team.filter((m) => {
      const matchesQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.site.toLowerCase().includes(q);
      const matchesR = roleFilter === 'All' || m.role === roleFilter;
      return matchesQ && matchesR;
    });
  }, [team, search, roleFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (member: TeamMemberRecord) => {
    setEditing(member);
    setForm({
      name: member.name,
      email: member.email,
      role: member.role,
      department: member.department,
      site: member.site,
      phone: member.phone,
      status: member.status,
      joinedDate: member.joinedDate,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateTeamMember(editing.id, form);
        showToast('Member updated', 'success', `${form.name} details saved.`);
      } else {
        await addTeamMember(form);
        showToast('Member added', 'success', `${form.name} joined the roster.`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    await deleteTeamMember(deleting.id);
    showToast('Member removed', 'warning', `${deleting.name} was removed.`);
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
              placeholder="Search name, email, department, site..."
              className="v-input pl-10"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="v-input sm:w-48"
          >
            <option value="All">All Roles</option>
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => exportToCsv('vantira-team.csv', filtered)}
            disabled={filtered.length === 0}
            className="v-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button onClick={openCreate} className="v-btn-primary">
            <Plus className="h-4 w-4" />
            Add Member
          </button>
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="v-card">
          <EmptyState
            icon={Users}
            title="No team members found"
            description="Add engineers, technicians, inspectors, and administrators."
            actionLabel="Add First Member"
            onAction={openCreate}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((member) => (
            <div
              key={member.id}
              className="v-card p-5 flex flex-col justify-between gap-4 hover:border-limevolt-500/50 transition"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${
                        member.role === 'Admin'
                          ? 'bg-ink-900 text-limevolt-400'
                          : 'bg-sage-100 text-sage-700'
                      }`}
                    >
                      {getInitials(member.name)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-ink-900 truncate">{member.name}</h4>
                      <p className="text-xs text-ink-500 truncate">{member.department}</p>
                    </div>
                  </div>
                  <Badge tone={getStatusTone(member.status)} dot>
                    {member.status}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge tone={member.role === 'Admin' ? 'dark' : 'lime'}>
                    {member.role}
                  </Badge>
                  <Badge tone="slate">Joined {formatDate(member.joinedDate)}</Badge>
                </div>

                <div className="space-y-1.5 text-xs text-ink-600 pt-1">
                  <p className="flex items-center gap-2 truncate">
                    <Mail className="h-3.5 w-3.5 text-ink-500 shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </p>
                  <p className="flex items-center gap-2 truncate">
                    <Phone className="h-3.5 w-3.5 text-ink-500 shrink-0" />
                    <span>{member.phone || 'Not provided'}</span>
                  </p>
                  <p className="flex items-center gap-2 truncate">
                    <MapPin className="h-3.5 w-3.5 text-ink-500 shrink-0" />
                    <span>{member.site}</span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-alabaster-200 flex items-center justify-end gap-1.5">
                <button
                  onClick={() => openEdit(member)}
                  className="v-btn-secondary py-1.5 px-3 text-xs"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  onClick={() => setDeleting(member)}
                  className="rounded-xl p-2 text-ink-500 hover:bg-red-50 hover:text-red-600 transition"
                  title="Remove Member"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Team Member` : 'Add New Team Member'}
        subtitle="Configure role permissions, site assignments, and contact details."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Full Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Arun Perera"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="arun@vantira.net"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Role</label>
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value as TeamMemberRecord['role'] })
                }
                className="v-input"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="v-label">Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as TeamMemberStatus })
                }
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
              <label className="v-label">Department</label>
              <input
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="Asset Reliability"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Assigned Site</label>
              <input
                value={form.site}
                onChange={(e) => setForm({ ...form, site: e.target.value })}
                placeholder="Plant 1 · Colombo"
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Phone</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+94 77 452 8810"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Joined Date</label>
              <input
                type="date"
                value={form.joinedDate}
                onChange={(e) => setForm({ ...form, joinedDate: e.target.value })}
                className="v-input"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-alabaster-200">
            <button type="button" onClick={() => setModalOpen(false)} className="v-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="v-btn-primary">
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Member'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Remove Team Member"
        description={`Remove "${deleting?.name}" (${deleting?.role}) from the Vantira roster?`}
      />
    </div>
  );
};
