import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { AuthShell, GoogleIcon } from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { mapFirebaseError } from '../lib/utils';

export const SignupPage: React.FC = () => {
  const { signupWithEmail, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      await signupWithEmail(name, email, password, company);
      showToast('Admin account created', 'success', 'Welcome to Vantira Admin Console.');
      navigate('/overview', { replace: true });
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      showToast('Account ready', 'success', 'Signed in with Google as Admin.');
      navigate('/overview', { replace: true });
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create Admin Account"
      subtitle="Get started with full CRUD access to Vantira Reliability OS."
    >
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={handleGoogleSignUp}
        disabled={googleLoading || submitting}
        className="w-full v-btn-secondary py-2.5 font-semibold"
      >
        <GoogleIcon />
        <span>{googleLoading ? 'Connecting to Google...' : 'Sign up with Google'}</span>
      </button>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-alabaster-200" />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
          Or register with email
        </span>
        <div className="h-px flex-1 bg-alabaster-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="signup-name" className="v-label">
              Full Name
            </label>
            <div className="relative">
              <User className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Arun Perera"
                className="v-input pl-10"
              />
            </div>
          </div>
          <div>
            <label htmlFor="signup-company" className="v-label">
              Organization
            </label>
            <div className="relative">
              <Building2 className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Vantira Industrial"
                className="v-input pl-10"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="v-label">
            Work Email
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="signup-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="v-input pl-10"
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-password" className="v-label">
            Password
          </label>
          <div className="relative">
            <Lock className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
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

        <div>
          <label htmlFor="signup-confirm" className="v-label">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="signup-confirm"
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="v-input pl-10"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || googleLoading}
          className="w-full v-btn-primary py-3 mt-2"
        >
          <span>{submitting ? 'Creating account...' : 'Create Admin Account'}</span>
          {!submitting && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-ink-600">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-ink-900 underline decoration-limevolt-500 underline-offset-4 hover:text-sage-700">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
};
