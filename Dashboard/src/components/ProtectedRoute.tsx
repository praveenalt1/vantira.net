import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogoMark } from './Logo';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-alabaster-100 flex flex-col items-center justify-center gap-4">
        <div className="relative">
          <LogoMark className="h-14 w-14 animate-pulse" />
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-ink-900 tracking-wide">Vantira Admin Console</p>
          <p className="mt-1 text-xs font-mono text-ink-500">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
