'use client';

import React from 'react';
import Link from 'next/link';
import { AuthUser } from '@/lib/types';

export type DashboardTab =
  | 'overview'
  | 'pages'
  | 'projects'
  | 'news'
  | 'events'
  | 'gallery'
  | 'partners'
  | 'team'
  | 'messages'
  | 'settings';

interface DashboardSidebarProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  unreadMessagesCount: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  user?: AuthUser | null;
  onLogout?: () => void;
}

interface NavItem {
  id: DashboardTab;
  label: string;
  badge?: number;
  icon: React.ReactNode;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export default function DashboardSidebar({
  activeTab,
  onTabChange,
  unreadMessagesCount,
  mobileOpen,
  onCloseMobile,
  user,
  onLogout,
}: DashboardSidebarProps) {
  const navGroups: NavGroup[] = [
    {
      title: 'Analytics & Hub',
      items: [
        {
          id: 'overview',
          label: 'Overview & Telemetry',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          ),
        },
      ],
    },
    {
      title: 'Editorial & Media',
      items: [
        {
          id: 'pages',
          label: 'Website Pages & Content',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          ),
        },
        {
          id: 'projects',
          label: 'Projects & Case Studies',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          ),
        },
        {
          id: 'news',
          label: 'News & Insights',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          ),
        },
        {
          id: 'events',
          label: 'Events & Agenda',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          ),
        },
        {
          id: 'gallery',
          label: 'Photo & Media Albums',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          ),
        },
      ],
    },
    {
      title: 'People & Network',
      items: [
        {
          id: 'partners',
          label: 'Strategic Partners',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          ),
        },
        {
          id: 'team',
          label: 'Leadership & Team',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ),
        },
      ],
    },
    {
      title: 'Communications & System',
      items: [
        {
          id: 'messages',
          label: 'Inquiries Inbox',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          ),
          badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
        },
        {
          id: 'settings',
          label: 'Global Settings',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          ),
        },
      ],
    },
  ];

  const handleSelectTab = (tab: DashboardTab) => {
    onTabChange(tab);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="p-3.5 flex-1 overflow-y-auto space-y-5">
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="px-3 text-[10px] font-bold text-hir-neutral-dark/80 uppercase tracking-widest">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-hir-card text-xs transition-all ${
                      isActive
                        ? 'bg-hir-deep text-white shadow-xs font-semibold'
                        : 'text-hir-charcoal hover:bg-hir-cream/50 hover:text-hir-deep font-medium'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className={`p-1 rounded ${isActive ? 'text-hir-gold-light bg-white/10' : 'text-hir-neutral'}`}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`text-[10px] px-2 py-0.2 rounded-full font-bold ${
                          isActive
                            ? 'bg-hir-gold text-[#1A1716]'
                            : 'bg-hir-gold/20 text-hir-deep border border-hir-gold/30'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Branding Info */}
      <div className="p-3.5 border-t border-hir-cream bg-hir-canvas/60 space-y-2">
        {onLogout && (
          <div className="md:hidden flex flex-col space-y-1.5 pt-1">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-white border border-hir-cream text-hir-charcoal hover:text-hir-deep flex items-center justify-between shadow-2xs"
            >
              <span>View Live Website</span>
              <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-white border border-hir-cream text-red-700 hover:bg-red-50 flex items-center justify-between shadow-2xs"
            >
              <span>Sign Out of CMS</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        )}
        <div className="flex items-center justify-between text-[11px] text-hir-neutral pt-1">
          <div>
            <p className="font-serif font-bold text-hir-deep">HIR Media &amp; Hub</p>
            <p className="text-[10px] text-hir-neutral-dark font-medium">Control Center</p>
          </div>
          <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-hir-cream/60 text-hir-supporting">
            v1.2
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Slide-Over */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-hir-deep/50 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <aside className="relative w-76 max-w-[85vw] bg-white border-r border-hir-cream flex flex-col h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {/* Drawer Header */}
            <div className="p-4 border-b border-hir-cream flex items-center justify-between bg-hir-canvas/80">
              {user ? (
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-hir-deep text-hir-gold-light border border-hir-gold/40 flex items-center justify-center text-xs font-bold uppercase shadow-2xs flex-shrink-0 ring-2 ring-hir-gold/20">
                    {user.username.slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-hir-deep block truncate">
                      {user.username}
                    </span>
                    <span className="text-[10px] text-hir-neutral-dark font-semibold uppercase tracking-wider block">
                      {user.is_superuser ? 'Super Admin' : 'Editor'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col">
                  <span className="font-serif text-lg font-bold text-hir-deep">HIR Management</span>
                  <span className="text-[9px] text-hir-neutral-dark uppercase tracking-widest font-semibold">CMS Navigation</span>
                </div>
              )}
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-xl text-hir-neutral hover:text-hir-deep hover:bg-hir-cream/50 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-hir-cream flex-shrink-0 flex-col min-h-[calc(100vh-5rem)]">
        {navContent}
      </aside>
    </>
  );
}
