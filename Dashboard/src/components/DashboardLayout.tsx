import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  Bell,
  CalendarClock,
  ChevronDown,
  ClipboardCheck,
  Cloud,
  Database,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { getInitials, timeAgo } from '../lib/utils';
import { Logo } from './Logo';

interface NavItem {
  to: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: number;
}

export const DashboardLayout: React.FC = () => {
  const { profile, logout } = useAuth();
  const { assets, workOrders, inspections, failures, team, activities, syncMode } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const openFailures = failures.filter((f) => f.status !== 'Resolved').length;
  const pendingOrders = workOrders.filter((w) => w.status !== 'Completed').length;

  const navItems: NavItem[] = [
    { to: '/overview', label: 'Overview', icon: LayoutDashboard },
    { to: '/assets', label: 'Assets Registry', icon: Database, badge: assets.length },
    { to: '/maintenance', label: 'Maintenance', icon: CalendarClock, badge: pendingOrders },
    { to: '/inspections', label: 'Inspections', icon: ClipboardCheck, badge: inspections.length },
    { to: '/failures', label: 'Failure Tracking', icon: AlertTriangle, badge: openFailures },
    { to: '/team', label: 'Team & Roles', icon: Users, badge: team.length },
    { to: '/reports', label: 'Reports & Logs', icon: BarChart3 },
    { to: '/profile', label: 'My Profile', icon: UserCircle },
  ];

  const pageTitleMap: Record<string, { title: string; subtitle: string }> = {
    '/overview': {
      title: 'Operational Dashboard',
      subtitle: 'Equipment counts, condition summaries, overdue maintenance & unresolved failures.',
    },
    '/assets': {
      title: 'Asset Management',
      subtitle: 'Register equipment with unique IDs, facilities, production lines, categories & owners.',
    },
    '/maintenance': {
      title: 'Maintenance Management',
      subtitle: 'Create preventive maintenance schedules and corrective work orders.',
    },
    '/inspections': {
      title: 'Inspection & Condition Records',
      subtitle: 'Maintain inspection dates, condition measurements, severity & observations.',
    },
    '/failures': {
      title: 'Failure Tracking',
      subtitle: 'Record equipment failures, severity, root causes, downtime & resolution statuses.',
    },
    '/team': {
      title: 'User Administration & Roles',
      subtitle: 'Manage maintenance managers, reliability engineers, plant operators & inspectors.',
    },
    '/reports': {
      title: 'Asset & Date-Based Reports',
      subtitle: 'Generate asset-level and date-range reports alongside complete activity histories.',
    },
    '/profile': {
      title: 'Admin Profile & Security',
      subtitle: 'Manage your Vantira account details, admin role settings & password.',
    },
  };

  const currentMeta = pageTitleMap[location.pathname] || pageTitleMap['/overview'];

  const handleLogout = async () => {
    await logout();
    showToast('Signed out', 'info', 'Your admin session has ended safely.');
    navigate('/login');
  };

  const renderSidebarContent = (onLinkClick?: () => void) => (
    <div className="flex flex-col h-full bg-ink-900 text-white">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 min-h-[84px] py-2 border-b border-white/10">
        <Logo subtitle="Reliability OS" />
        {onLinkClick && (
          <button
            onClick={onLinkClick}
            className="lg:hidden rounded-lg p-1.5 text-alabaster-300 hover:bg-white/10"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-limevolt-400 text-ink-950 font-semibold shadow-glow'
                    : 'text-alabaster-300 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-ink-950' : 'text-ink-500 group-hover:text-limevolt-400'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-ink-900/15 text-ink-950'
                          : item.to === '/failures' && item.badge > 0
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-white/10 text-alabaster-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom User Card */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 rounded-2xl bg-ink-800/70 p-3 border border-white/5">
          {profile?.photoURL ? (
            <img
              src={profile.photoURL}
              alt={profile.displayName}
              className="h-9 w-9 rounded-xl object-cover border border-limevolt-400/40 shrink-0"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-limevolt-400 text-ink-950 text-xs font-bold">
              {getInitials(profile?.displayName || 'Admin')}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">
              {profile?.displayName || 'Vantira Admin'}
            </p>
            <p className="text-[11px] text-ink-500 truncate">{profile?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg p-1.5 text-ink-500 hover:bg-red-500/15 hover:text-red-400 transition"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-alabaster-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 fixed inset-y-0 left-0 z-30 border-r border-ink-800">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-ink-950/60 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] h-full shadow-2xl">
            {renderSidebarContent(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 xl:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-20 bg-white/90 backdrop-blur-md border-b border-alabaster-300/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-xl border border-alabaster-300 bg-white p-2 text-ink-900 hover:bg-alabaster-50"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-ink-900 tracking-tight truncate">
                {currentMeta.title}
              </h1>
              <p className="hidden sm:block text-xs text-ink-500 truncate">
                {currentMeta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Sync Mode Indicator */}
            <div
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold border ${
                syncMode === 'cloud'
                  ? 'bg-limevolt-400/20 text-sage-700 border-limevolt-500/40'
                  : 'bg-alabaster-100 text-ink-600 border-alabaster-300'
              }`}
              title={
                syncMode === 'cloud'
                  ? 'Connected to Firebase Firestore real-time sync'
                  : 'Persisting CRUD records in browser local storage (Firestore rules pending or offline)'
              }
            >
              {syncMode === 'cloud' ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-limevolt-600" />
                  <span>Firestore Live</span>
                </>
              ) : (
                <>
                  <HardDrive className="h-3.5 w-3.5 text-ink-500" />
                  <span>Local Sync</span>
                </>
              )}
            </div>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setUserMenuOpen(false);
                }}
                className="relative rounded-xl border border-alabaster-300 bg-white p-2.5 text-ink-600 hover:text-ink-900 hover:bg-alabaster-50 transition"
                aria-label="Activity notifications"
              >
                <Bell className="h-4 w-4" />
                {openFailures > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-alabaster-300 shadow-xl z-20 overflow-hidden">
                    <div className="px-4 py-3 border-b border-alabaster-200 flex items-center justify-between bg-alabaster-50">
                      <span className="text-xs font-bold uppercase tracking-wider text-ink-900">
                        Recent Activity
                      </span>
                      <button
                        onClick={() => {
                          setNotifOpen(false);
                          navigate('/reports');
                        }}
                        className="text-[11px] font-semibold text-limevolt-600 hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-alabaster-100">
                      {activities.slice(0, 5).map((act) => (
                        <div key={act.id} className="px-4 py-3 hover:bg-alabaster-50 transition">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-sage-700">
                              {act.module} · {act.action}
                            </span>
                            <span className="text-[10px] font-mono text-ink-500">
                              {timeAgo(act.timestamp)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-ink-700 leading-snug">{act.summary}</p>
                        </div>
                      ))}
                      {activities.length === 0 && (
                        <p className="p-4 text-xs text-ink-500 text-center">No recent activity.</p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setUserMenuOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-xl border border-alabaster-300 bg-white pl-1.5 pr-3 py-1.5 hover:bg-alabaster-50 transition"
              >
                {profile?.photoURL ? (
                  <img
                    src={profile.photoURL}
                    alt={profile.displayName}
                    className="h-7 w-7 rounded-lg object-cover border border-alabaster-300"
                  />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink-900 text-limevolt-400 text-[11px] font-bold">
                    {getInitials(profile?.displayName || 'Admin')}
                  </div>
                )}
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-xs font-semibold text-ink-900 max-w-[120px] truncate">
                    {profile?.displayName || 'Admin'}
                  </p>
                  <p className="text-[10px] font-mono uppercase text-limevolt-600">Admin</p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-ink-500 hidden sm:block" />
              </button>

              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-alabaster-300 shadow-xl z-20 p-1.5">
                    <div className="px-3 py-2 border-b border-alabaster-100 mb-1">
                      <p className="text-xs font-bold text-ink-900 truncate">
                        {profile?.displayName}
                      </p>
                      <p className="text-[11px] text-ink-500 truncate">{profile?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        navigate('/profile');
                      }}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-ink-900 hover:bg-alabaster-100 transition"
                    >
                      <UserCircle className="h-4 w-4 text-ink-500" />
                      My Profile & Security
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
