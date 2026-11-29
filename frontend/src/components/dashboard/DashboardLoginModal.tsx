'use client';

import React, { useState } from 'react';
import { API_BASE_URL } from '@/lib/api';
import { AuthUser } from '@/lib/types';

interface DashboardLoginModalProps {
  onLoginSuccess: (user: AuthUser, token: string) => void;
}

export default function DashboardLoginModal({ onLoginSuccess }: DashboardLoginModalProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Authentication failed. Please verify credentials.');
        setLoading(false);
        return;
      }

      // Persist auth token and user
      if (typeof window !== 'undefined') {
        localStorage.setItem('hir_cms_token', data.token);
        localStorage.setItem('hir_cms_user', JSON.stringify(data.user));
      }

      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      setError('Connection error: could not connect to API server.');
    } finally {
      setLoading(false);
    }
  };

  const autofillCredentials = () => {
    setUsername('admin');
    setPassword('Admin@12345');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-hir-sand/20 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-2xl bg-hir-blue text-white flex items-center justify-center font-extrabold text-2xl shadow-xl border-2 border-hir-gold">
            HIR
          </div>
        </div>
        <h2 className="mt-4 text-center text-2xl font-extrabold text-hir-charcoal tracking-tight">
          HIR Management Dashboard
        </h2>
        <p className="mt-1 text-center text-xs text-hir-slate">
          Authorized staff & editorial CMS authentication portal
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl sm:px-10 border border-hir-sand/60">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center space-x-2">
                <svg className="w-4 h-4 text-rose-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-hir-charcoal uppercase tracking-wider mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full px-3.5 py-2.5 rounded-xl border border-hir-sand text-sm focus:outline-none focus:ring-2 focus:ring-hir-blue/20 focus:border-hir-blue transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-hir-charcoal uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-hir-sand text-sm focus:outline-none focus:ring-2 focus:ring-hir-blue/20 focus:border-hir-blue transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2.5 px-4 rounded-xl shadow-md text-sm font-bold text-white bg-hir-blue hover:bg-hir-blue/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-hir-blue transition-all disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>

            {/* Quick Demo Autofill Helper */}
            <div className="pt-2 border-t border-hir-sand/40">
              <button
                type="button"
                onClick={autofillCredentials}
                className="w-full py-2 px-3 rounded-lg border border-dashed border-hir-sand hover:border-hir-gold text-xs font-medium text-hir-slate hover:text-hir-charcoal hover:bg-amber-50/50 transition-colors"
              >
                Autofill Staff Superuser (<span className="font-semibold text-hir-blue">admin</span> / <span className="font-semibold text-hir-blue">Admin@12345</span>)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
