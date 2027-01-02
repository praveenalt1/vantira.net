import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';
import { mapFirebaseError } from '../lib/utils';

export const ForgotPasswordPage: React.FC = () => {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your registered email and we'll send a password reset link."
    >
      {sent ? (
        <div className="space-y-5 text-center py-2">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-limevolt-400/20 text-sage-700 border border-limevolt-500/40">
            <CheckCircle2 className="h-7 w-7 text-limevolt-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-ink-900">Reset email sent!</h3>
            <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
              We sent a password reset link to{' '}
              <span className="font-semibold text-ink-900">{email}</span>. Check your inbox and
              spam folder.
            </p>
          </div>
          <Link to="/login" className="v-btn-dark w-full py-3">
            <ArrowLeft className="h-4 w-4 text-limevolt-400" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      ) : (
        <>
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="v-label">
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@vantira.net"
                  className="v-input pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full v-btn-dark py-3"
            >
              <Send className="h-4 w-4 text-limevolt-400" />
              <span>{submitting ? 'Sending reset link...' : 'Send Reset Link'}</span>
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-ink-600">
            Remembered your password?{' '}
            <Link to="/login" className="font-bold text-ink-900 underline decoration-limevolt-500 underline-offset-4 hover:text-sage-700">
              Back to Sign In
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
};
