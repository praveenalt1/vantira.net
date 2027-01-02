import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { AuthShell, GoogleIcon } from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { mapFirebaseError } from '../lib/utils';

export const LoginPage: React.FC = () => {
  const { loginWithEmail, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/overview';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
      showToast('Welcome back, Admin', 'success', 'Signed in with full CRUD privileges.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      showToast('Signed in with Google', 'success', 'Admin access granted.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthShell
      title="Sign in to Vantira"
      subtitle="Access your Admin Dashboard to manage equipment, maintenance & teams."
    >
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={googleLoading || submitting}
        className="w-full v-btn-secondary py-2.5 font-semibold"
      >
        <GoogleIcon />
        <span>{googleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
      </button>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-alabaster-200" />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
          Or sign in with email
        </span>
        <div className="h-px flex-1 bg-alabaster-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="v-label">
            Email Address
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@vantira.net"
              className="v-input pl-10"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-password" className="v-label mb-0">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-limevolt-600 hover:text-sage-700 transition"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="v-input pl-10 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-900"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || googleLoading}
          className="w-full v-btn-dark py-3 mt-2"
        >
          <span>{submitting ? 'Signing in...' : 'Sign In as Admin'}</span>
          {!submitting && <ArrowRight className="h-4 w-4 text-limevolt-400" />}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-ink-600">
        Don&apos;t have an admin account?{' '}
        <Link to="/signup" className="font-bold text-ink-900 underline decoration-limevolt-500 underline-offset-4 hover:text-sage-700">
          Create account
        </Link>
      </p>
    </AuthShell>
  );
};
