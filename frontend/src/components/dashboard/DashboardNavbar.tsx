'use client';

import React from 'react';
import Link from 'next/link';
import { AuthUser } from '@/lib/types';

interface DashboardNavbarProps {
  user: AuthUser | null;
  onLogout: () => void;
  activeTab?: string;
  mobileMenuOpen?: boolean;
  onToggleMobileMenu?: () => void;
  unreadCount?: number;
}

export default function DashboardNavbar({
  user,
  onLogout,
  mobileMenuOpen,
  onToggleMobileMenu,
  unreadCount,
}: DashboardNavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-hir-canvas/95 backdrop-blur-md border-b border-hir-cream shadow-2xs">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-12 h-14 sm:h-20 flex items-center justify-between">
        {/* Brand Lockup & Mobile Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 -ml-1 rounded-xl text-hir-deep hover:bg-hir-cream/60 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-hir-gold/50 flex-shrink-0"
            aria-label="Toggle navigation menu"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <div className="relative">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                {unreadCount !== undefined && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-hir-gold border border-white" />
                )}
              </div>
            )}
          </button>

          {/* Brand Logo & Badges */}
          <Link href="/" className="flex items-center space-x-2 group focus:outline-none flex-shrink-0">
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-3xl font-bold tracking-tight text-hir-deep transition-colors group-hover:text-hir-supporting leading-none">
                HIR
              </span>
              <span className="hidden sm:block text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-hir-neutral uppercase mt-0.5">
                Media &amp; Innovation Hub
              </span>
            </div>
            {/* Mobile-only CMS Pill */}
            <span className="sm:hidden px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-hir-gold/15 text-hir-supporting border border-hir-gold/30 flex-shrink-0">
              CMS
            </span>
          </Link>

          {/* Desktop Status Badges */}
          <div className="hidden sm:flex items-center space-x-2 border-l border-hir-cream pl-4">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-hir-gold/15 text-hir-supporting border border-hir-gold/30">
              Executive CMS
            </span>
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live API</span>
            </span>
          </div>
        </div>

        {/* Action Controls & User Profile */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 flex-shrink-0">
          {/* Public Site Button - Icon only on mobile, Full Pill on Desktop */}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold rounded-full text-hir-charcoal hover:text-hir-deep bg-white hover:bg-hir-cream/50 border border-hir-cream hover:border-hir-gold/50 transition-all shadow-2xs whitespace-nowrap flex-shrink-0"
            title="View Live Public Website"
          >
            <span>Public Site</span>
            <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>

          {/* Mobile-only Public Site Icon Button */}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden w-8 h-8 rounded-full flex items-center justify-center text-hir-charcoal hover:text-hir-deep bg-white hover:bg-hir-cream/50 border border-hir-cream shadow-2xs transition-all flex-shrink-0"
            title="View Public Site"
            aria-label="View Public Site"
          >
            <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>

          {user && (
            <div className="flex items-center space-x-1.5 sm:space-x-3">
              {/* User Avatar + Details */}
              <div className="flex items-center space-x-2 sm:border-l sm:border-hir-cream sm:pl-3">
                <div
                  className="w-8 h-8 rounded-full bg-hir-deep text-hir-gold-light border border-hir-gold/40 flex items-center justify-center text-xs font-bold uppercase shadow-2xs flex-shrink-0 ring-2 ring-hir-gold/20"
                  title={`Logged in as ${user.username}`}
                >
                  {user.username.slice(0, 1)}
                </div>
                <div className="text-left hidden md:block">
                  <span className="text-xs font-bold text-hir-deep block leading-tight">
                    {user.username}
                  </span>
                  <span className="text-[10px] text-hir-neutral block font-medium">
                    {user.is_superuser ? 'Super Admin' : 'Editor'}
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                type="button"
                onClick={onLogout}
                className="w-8 h-8 sm:w-auto sm:px-3 sm:py-2 rounded-full sm:rounded-xl text-xs font-semibold bg-white hover:bg-red-50 hover:text-red-700 text-hir-supporting border border-hir-cream hover:border-red-200 transition-all flex items-center justify-center space-x-1 shadow-2xs flex-shrink-0"
                title="Log out of CMS"
                aria-label="Log out of CMS"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
