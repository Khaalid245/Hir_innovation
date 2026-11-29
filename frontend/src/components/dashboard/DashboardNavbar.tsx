'use client';

import React from 'react';
import Link from 'next/link';
import { AuthUser } from '@/lib/types';

interface DashboardNavbarProps {
  user: AuthUser | null;
  onLogout: () => void;
  activeTab: string;
}

export default function DashboardNavbar({ user, onLogout, activeTab }: DashboardNavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-hir-sand/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Context */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="w-8 h-8 rounded-lg bg-hir-blue text-white flex items-center justify-center font-bold text-sm tracking-widest shadow">
              HIR
            </span>
            <div>
              <span className="font-extrabold text-hir-blue text-base tracking-tight block leading-none">
                Executive CMS
              </span>
              <span className="text-[10px] font-semibold text-hir-gold uppercase tracking-wider block">
                HIR Media & Innovation Hub
              </span>
            </div>
          </div>
          <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            ● Live API Connected
          </span>
        </div>

        {/* Action Controls & User Profile */}
        <div className="flex items-center space-x-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg text-hir-charcoal hover:text-hir-blue hover:bg-hir-sand/30 border border-hir-sand transition-colors"
          >
            <span>View Public Site</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>

          {user ? (
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-hir-charcoal block leading-tight">
                  {user.username}
                </span>
                <span className="text-[10px] text-hir-slate block">
                  {user.is_superuser ? 'Super Administrator' : 'Staff Editor'}
                </span>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-colors flex items-center space-x-1"
                title="Log out of CMS"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
