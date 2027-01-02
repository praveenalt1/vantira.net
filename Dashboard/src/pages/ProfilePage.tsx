import React, { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Copy,
  KeyRound,
  LogOut,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { formatDateTime, getInitials } from '../lib/utils';

export const ProfilePage: React.FC = () => {
  const { profile, user, updateUserProfile, resetPassword, logout } = useAuth();
  const { logActivity } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [company, setCompany] = useState('');
  const [department, setDepartment] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');

  const [saving, setSaving] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const [copiedUid, setCopiedUid] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setDisplayName(profile.displayName || '');
    setPhotoURL(profile.photoURL || '');
    setCompany(profile.company || '');
    setDepartment(profile.department || '');
    setJobTitle(profile.jobTitle || '');
    setPhone(profile.phone || '');
    setLocation(profile.location || '');
    setBio(profile.bio || '');
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUserProfile({
        displayName: displayName.trim() || 'Vantira Admin',
        photoURL: photoURL.trim(),
        company: company.trim(),
        department: department.trim(),
        jobTitle: jobTitle.trim(),
        phone: phone.trim(),
        location: location.trim(),
        bio: bio.trim(),
      });
      await logActivity('Profile', 'Updated', `Updated admin profile for ${displayName.trim()}`);
      showToast('Profile saved', 'success', 'Your admin profile details have been updated.');
    } catch {
      showToast('Update failed', 'error', 'Could not save profile changes. Please retry.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetEmail = async () => {
    if (!profile?.email) return;
    setSendingReset(true);
    try {
      await resetPassword(profile.email);
      showToast('Reset link sent', 'success', `Check ${profile.email} for reset instructions.`);
    } catch {
      showToast('Could not send email', 'error', 'Please try again shortly.');
    } finally {
      setSendingReset(false);
    }
  };

  const handleCopyUid = () => {
    if (!user?.uid) return;
    navigator.clipboard.writeText(user.uid);
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 1800);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Top Profile Banner */}
      <div className="v-card overflow-hidden">
        <div className="h-28 sm:h-32 bg-ink-900 blueprint-grid relative">
          <div className="absolute -right-10 -bottom-16 h-48 w-48 rounded-full bg-limevolt-400/20 blur-3xl" />
        </div>
        <div className="px-6 pb-6 -mt-12 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            {photoURL ? (
              <img
                src={photoURL}
                alt={displayName}
                className="h-24 w-24 rounded-3xl object-cover border-4 border-white shadow-lg bg-white"
              />
            ) : (
              <div className="h-24 w-24 rounded-3xl bg-limevolt-400 text-ink-950 border-4 border-white shadow-lg flex items-center justify-center text-2xl font-extrabold">
                {getInitials(displayName || 'Admin')}
              </div>
            )}
            <div className="pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-ink-900">
                  {profile?.displayName || 'Vantira Admin'}
                </h2>
                <Badge tone="dark">
                  <ShieldCheck className="h-3 w-3" /> ADMIN
                </Badge>
              </div>
              <p className="text-sm text-ink-500 mt-0.5">{profile?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge tone="lime" dot>
              {profile?.provider === 'google' ? 'Google Auth' : 'Email Auth'}
            </Badge>
            <button onClick={handleLogout} className="v-btn-secondary py-2 text-xs text-red-600 hover:bg-red-50 hover:border-red-200">
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Edit Form */}
        <form onSubmit={handleSave} className="v-card p-6 lg:col-span-8 space-y-5">
          <div>
            <h3 className="text-base font-bold text-ink-900">Personal &amp; Organization Details</h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Changes update your Firebase Auth profile and dashboard audit identity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Full Name</label>
              <input
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Job Title</label>
              <input
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Platform Administrator"
                className="v-input"
              />
            </div>
          </div>

          <div>
            <label className="v-label">Avatar Photo URL</label>
            <div className="relative">
              <Camera className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                placeholder="https://..."
                className="v-input pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Company / Organization</label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Department</label>
              <input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="v-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="v-label">Phone Number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94 77 608 3621"
                className="v-input"
              />
            </div>
            <div>
              <label className="v-label">Primary Site / Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Colombo, Sri Lanka · San Francisco, USA"
                className="v-input"
              />
            </div>
          </div>

          <div>
            <label className="v-label">Short Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="v-input resize-none"
            />
          </div>

          <div className="flex justify-end pt-3 border-t border-alabaster-200">
            <button type="submit" disabled={saving} className="v-btn-primary px-6">
              <Save className="h-4 w-4" />
              {saving ? 'Saving Profile...' : 'Save Changes'}
            </button>
          </div>
        </form>

        {/* Account & Security Column */}
        <div className="lg:col-span-4 space-y-5">
          <div className="v-card p-6 space-y-4">
            <h3 className="text-base font-bold text-ink-900">Account Metadata</h3>

            <div className="space-y-3 text-xs">
              <div>
                <p className="text-ink-500 font-semibold uppercase tracking-wider">Firebase UID</p>
                <div className="mt-1 flex items-center gap-2 rounded-xl bg-alabaster-50 border border-alabaster-200 px-3 py-2">
                  <span className="font-mono text-ink-900 truncate flex-1">{user?.uid || '—'}</span>
                  <button
                    type="button"
                    onClick={handleCopyUid}
                    className="text-ink-500 hover:text-ink-900"
                    title="Copy UID"
                  >
                    {copiedUid ? (
                      <Check className="h-3.5 w-3.5 text-limevolt-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-ink-500 font-semibold uppercase tracking-wider">Role &amp; Permissions</p>
                <p className="mt-1 font-semibold text-ink-900">
                  Administrator (Full Read / Write / Delete)
                </p>
              </div>

              <div>
                <p className="text-ink-500 font-semibold uppercase tracking-wider">Last Updated</p>
                <p className="mt-1 text-ink-700">
                  {profile?.updatedAt ? formatDateTime(profile.updatedAt) : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="v-card p-6 space-y-4 bg-ink-900 text-white border-ink-800">
            <div className="flex items-center gap-2.5 text-limevolt-400">
              <KeyRound className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">Security &amp; Password</h3>
            </div>
            <p className="text-xs text-alabaster-300 leading-relaxed">
              Need to change your password? Send a secure Firebase password reset link directly to{' '}
              <span className="text-white font-semibold">{profile?.email}</span>.
            </p>
            <button
              type="button"
              onClick={handleResetEmail}
              disabled={sendingReset}
              className="w-full v-btn-primary py-2.5 text-xs"
            >
              {sendingReset ? 'Sending...' : 'Send Password Reset Email'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
