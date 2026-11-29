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
        setError(data.error || 'Authentication failed. Please check credentials.');
        setLoading(false);
        return;
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('hir_cms_token', data.token);
        localStorage.setItem('hir_cms_user', JSON.stringify(data.user));
      }

      onLoginSuccess(data.user, data.token);
    } catch {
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
    <div className="min-h-screen bg-hir-canvas flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        <div className="flex flex-col items-center">
          <span className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-hir-deep">
            HIR
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-hir-neutral uppercase mt-1">
            Media &amp; Innovation Hub
          </span>
          <div className="w-12 h-0.5 bg-hir-gold mt-2 rounded-full" />
        </div>
        <h2 className="mt-5 text-center text-lg sm:text-xl font-serif font-bold text-hir-charcoal tracking-tight">
          Executive Content Management Portal
        </h2>
        <p className="mt-1 text-center text-xs text-hir-neutral">
          Authorized staff &amp; editorial authentication
        </p>
      </div>

      <div className="mt-6 w-full max-w-md mx-auto">
        <div className="bg-white py-6 sm:py-8 px-5 sm:px-10 shadow-sm rounded-hir-card border border-hir-cream">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-hir-card bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center space-x-2">
                <svg className="w-4 h-4 text-rose-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full px-3.5 py-2.5 rounded-hir-card border border-hir-cream text-xs text-hir-charcoal focus:outline-none focus:border-hir-gold focus:ring-1 focus:ring-hir-gold transition-all"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-hir-card border border-hir-cream text-xs text-hir-charcoal focus:outline-none focus:border-hir-gold focus:ring-1 focus:ring-hir-gold transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2.5 px-4 rounded-hir-card shadow-sm text-xs font-semibold text-white bg-hir-deep hover:bg-hir-supporting focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-hir-gold transition-all disabled:opacity-50 mt-2"
            >
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>

            {/* Quick Autofill Helper */}
            <div className="pt-3 border-t border-hir-cream">
              <button
                type="button"
                onClick={autofillCredentials}
                className="w-full py-2 px-3 rounded-hir-card border border-dashed border-hir-cream hover:border-hir-gold text-[11px] font-medium text-hir-neutral hover:text-hir-deep bg-hir-canvas/60 hover:bg-hir-cream/30 transition-colors"
              >
                Autofill Staff Superuser (<span className="font-semibold text-hir-deep">admin</span> / <span className="font-semibold text-hir-deep">Admin@12345</span>)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
