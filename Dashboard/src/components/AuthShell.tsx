import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Logo } from './Logo';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const HIGHLIGHTS = [
  'Asset Management by Facility, Line & Owner',
  'Inspection Records with Measurements & Severity',
  'Preventive Schedules & Corrective Work Orders',
  'Failure Tracking, Reports & Role Administration',
];

export const AuthShell: React.FC<AuthShellProps> = ({ title, subtitle, children }) => (
  <div className="min-h-screen bg-alabaster-100 grid grid-cols-1 lg:grid-cols-12">
    {/* Left Dark Vantira Brand Panel */}
    <div className="hidden lg:flex lg:col-span-5 xl:col-span-5 flex-col justify-between bg-ink-900 text-white p-10 xl:p-14 relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-70 pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-limevolt-400/15 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <Logo subtitle="Admin Console" />
      </div>

      <div className="relative z-10 space-y-6 my-auto py-12">
        <h1 className="text-3xl xl:text-4xl font-bold tracking-tight leading-[1.12]">
          Centralized equipment reliability &amp; maintenance intelligence.
        </h1>

        <p className="text-sm text-alabaster-300 leading-relaxed max-w-md">
          Vantira helps maintenance managers, reliability engineers, and plant operators organize
          equipment records, inspections, preventive maintenance, and failure histories in one place.
        </p>

        <ul className="space-y-3 pt-2">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-alabaster-100">
              <CheckCircle2 className="h-4 w-4 text-limevolt-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-ink-500 border-t border-white/10 pt-5">
        <span>Vantira Technologies · Founded 19 Sep 2023</span>
        <span className="font-mono text-limevolt-400/80">vantira.net</span>
      </div>
    </div>

    {/* Right Form Panel */}
    <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-10 lg:p-12">
      <div className="w-full max-w-md">
        <div className="lg:hidden mb-8 flex justify-center">
          <Logo darkText subtitle="Admin Console" />
        </div>

        <div className="rounded-3xl bg-white border border-alabaster-300/90 shadow-glass p-7 sm:p-9">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-ink-900 tracking-tight">{title}</h2>
            <p className="mt-1.5 text-sm text-ink-500">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  </div>
);

export const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);
