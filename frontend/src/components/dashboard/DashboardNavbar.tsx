'use client';

import React from 'react';
import Link from 'next/link';
import { AuthUser } from '@/lib/types';

interface DashboardNavbarProps {
  user: AuthUser | null;
  onLogout: () => void;
  activeTab?: string;
}

export default function DashboardNavbar({ user, onLogout }: DashboardNavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-hir-canvas/95 backdrop-blur-sm border-b border-hir-cream shadow-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Lockup & Context */}
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex flex-col group focus:outline-none">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-hir-deep transition-colors group-hover:text-hir-supporting leading-none">
              HIR
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-hir-neutral uppercase mt-0.5">
              Media &amp; Innovation Hub
            </span>
          </Link>

          <div className="hidden sm:flex items-center space-x-2 border-l border-hir-cream pl-4">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-hir-gold/15 text-hir-supporting border border-hir-gold/30">
              Executive CMS
            </span>
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live API</span>
            </span>
          </div>
        </div>

        {/* Action Controls & User Profile */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-hir-card text-hir-charcoal hover:text-hir-deep bg-white hover:bg-hir-cream/40 border border-hir-cream transition-all shadow-2xs"
          >
            <span>Public Site</span>
            <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>

          {user && (
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block border-l border-hir-cream pl-3">
                <span className="text-xs font-bold text-hir-deep block leading-tight">
                  {user.username}
                </span>
                <span className="text-[10px] text-hir-neutral block font-medium">
                  {user.is_superuser ? 'Super Administrator' : 'Staff Editor'}
                </span>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="px-3.5 py-2 rounded-hir-card text-xs font-semibold bg-white hover:bg-hir-deep hover:text-white text-hir-supporting border border-hir-cream transition-all flex items-center space-x-1.5 shadow-2xs"
                title="Log out of CMS"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
