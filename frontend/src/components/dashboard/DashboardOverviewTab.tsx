'use client';

import React from 'react';
import { DashboardMetrics } from '@/lib/types';
import { DashboardTab } from './DashboardSidebar';

interface DashboardOverviewTabProps {
  metrics: DashboardMetrics | null;
  recentMessages: Array<{
    id: number;
    name: string;
    email: string;
    phone?: string;
    subject: string;
    status: string;
    created_at: string;
  }>;
  recentProjects: Array<{
    id: number;
    title: string;
    slug: string;
    division: string;
    status: string;
    is_featured: boolean;
    created_at: string;
  }>;
  recentArticles: Array<{
    id: number;
    title: string;
    slug: string;
    division: string;
    status: string;
    is_featured: boolean;
    created_at: string;
  }>;
  onNavigateTab: (tab: DashboardTab) => void;
  onRefresh: () => void;
}

export default function DashboardOverviewTab({
  metrics,
  recentMessages,
  recentProjects,
  recentArticles,
  onNavigateTab,
  onRefresh,
}: DashboardOverviewTabProps) {
  return (
    <div className="space-y-6">
      {/* Friendly Welcome & Context Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 sm:p-7 rounded-2xl border border-hir-cream shadow-2xs">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-xs font-semibold text-hir-neutral-dark">Platform Dashboard</span>
            <span className="text-hir-neutral">•</span>
            <span className="text-xs text-hir-neutral">Hargeisa, Somaliland</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-hir-deep tracking-tight">
            Overview &amp; Telemetry
          </h1>
          <p className="text-xs sm:text-sm text-hir-neutral mt-1">
            Live pulse of media productions, innovation initiatives, editorial publications, and inquiries.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream transition-colors shadow-2xs"
          >
            <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh Data</span>
          </button>
        </div>
      </div>

      {/* Quick Actions Shortcuts Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-hir-cream shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-hir-deep uppercase tracking-wider">
            ⚡ Quick Shortcuts
          </span>
          <span className="text-[11px] text-hir-neutral">Direct access to frequent actions</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('pages')}
            className="flex items-center space-x-2.5 p-2.5 rounded-xl border border-hir-cream/80 hover:border-hir-gold hover:bg-hir-canvas text-left transition-all group"
          >
            <span className="w-8 h-8 rounded-lg bg-hir-cream/60 group-hover:bg-hir-deep group-hover:text-white text-hir-deep flex items-center justify-center font-bold text-sm transition-colors flex-shrink-0">
              📑
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold text-hir-charcoal block truncate">Website Pages</span>
              <span className="text-[10px] text-hir-neutral block truncate">11 Core sections</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('projects')}
            className="flex items-center space-x-2.5 p-2.5 rounded-xl border border-hir-cream/80 hover:border-hir-gold hover:bg-hir-canvas text-left transition-all group"
          >
            <span className="w-8 h-8 rounded-lg bg-hir-cream/60 group-hover:bg-hir-deep group-hover:text-white text-hir-deep flex items-center justify-center font-bold text-sm transition-colors flex-shrink-0">
              +
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold text-hir-charcoal block truncate">Add Project</span>
              <span className="text-[10px] text-hir-neutral block truncate">Case study or film</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('news')}
            className="flex items-center space-x-2.5 p-2.5 rounded-xl border border-hir-cream/80 hover:border-hir-gold hover:bg-hir-canvas text-left transition-all group"
          >
            <span className="w-8 h-8 rounded-lg bg-hir-cream/60 group-hover:bg-hir-deep group-hover:text-white text-hir-deep flex items-center justify-center font-bold text-sm transition-colors flex-shrink-0">
              ✎
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold text-hir-charcoal block truncate">New Story</span>
              <span className="text-[10px] text-hir-neutral block truncate">Insights &amp; dispatches</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('gallery')}
            className="flex items-center space-x-2.5 p-2.5 rounded-xl border border-hir-cream/80 hover:border-hir-gold hover:bg-hir-canvas text-left transition-all group"
          >
            <span className="w-8 h-8 rounded-lg bg-hir-cream/60 group-hover:bg-hir-deep group-hover:text-white text-hir-deep flex items-center justify-center font-bold text-sm transition-colors flex-shrink-0">
              📷
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold text-hir-charcoal block truncate">Upload Photos</span>
              <span className="text-[10px] text-hir-neutral block truncate">Batch event album</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('messages')}
            className="flex items-center space-x-2.5 p-2.5 rounded-xl border border-hir-cream/80 hover:border-hir-gold hover:bg-hir-canvas text-left transition-all group"
          >
            <span className="w-8 h-8 rounded-lg bg-hir-cream/60 group-hover:bg-hir-deep group-hover:text-white text-hir-deep flex items-center justify-center font-bold text-sm transition-colors flex-shrink-0">
              ✉
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold text-hir-charcoal block truncate">Inquiries Inbox</span>
              <span className="text-[10px] text-hir-neutral block truncate">
                {metrics?.messages.new ?? 0} unread submissions
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (5 Cards in Brand Aesthetic) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {/* Website Pages KPI */}
        <div
          onClick={() => onNavigateTab('pages')}
          className="bg-white p-5 rounded-2xl border border-hir-cream shadow-2xs hover:border-hir-gold hover:-translate-y-0.5 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-neutral-dark">
              Website Pages
            </span>
            <span className="p-2 rounded-xl bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.pages?.total ?? 11}
            </span>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              Canonical
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-cream/60 flex justify-between text-[11px] text-hir-neutral">
            <span>Core: <strong className="text-hir-charcoal">11 routes</strong></span>
            <span>SEO: <strong className="text-emerald-700">Live</strong></span>
          </div>
        </div>

        {/* Projects KPI */}
        <div
          onClick={() => onNavigateTab('projects')}
          className="bg-white p-5 rounded-2xl border border-hir-cream shadow-2xs hover:border-hir-gold hover:-translate-y-0.5 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-neutral-dark">
              Projects &amp; Films
            </span>
            <span className="p-2 rounded-xl bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.projects.total ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              {metrics?.projects.published ?? 0} live
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-cream/60 flex justify-between text-[11px] text-hir-neutral">
            <span>Media: <strong className="text-hir-charcoal">{metrics?.projects.media ?? 0}</strong></span>
            <span>Hub: <strong className="text-hir-charcoal">{metrics?.projects.hub ?? 0}</strong></span>
            <span>Drafts: <strong className="text-hir-charcoal">{metrics?.projects.draft ?? 0}</strong></span>
          </div>
        </div>

        {/* News KPI */}
        <div
          onClick={() => onNavigateTab('news')}
          className="bg-white p-5 rounded-2xl border border-hir-cream shadow-2xs hover:border-hir-gold hover:-translate-y-0.5 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-neutral-dark">
              News &amp; Editorial
            </span>
            <span className="p-2 rounded-xl bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.news.total ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              {metrics?.news.published ?? 0} published
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-cream/60 flex justify-between text-[11px] text-hir-neutral">
            <span>Lead Story: <strong className="text-hir-gold font-bold">★ {metrics?.news.featured ?? 0}</strong></span>
            <span>Drafts: <strong className="text-hir-charcoal">{metrics?.news.draft ?? 0}</strong></span>
          </div>
        </div>

        {/* Events KPI */}
        <div
          onClick={() => onNavigateTab('events')}
          className="bg-white p-5 rounded-2xl border border-hir-cream shadow-2xs hover:border-hir-gold hover:-translate-y-0.5 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-neutral-dark">
              Events &amp; Summits
            </span>
            <span className="p-2 rounded-xl bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.events.total ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-hir-supporting bg-hir-gold/15 border border-hir-gold/30 px-2 py-0.5 rounded-full">
              {metrics?.events.upcoming ?? 0} upcoming
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-cream/60 flex justify-between text-[11px] text-hir-neutral">
            <span>Completed: <strong className="text-hir-charcoal">{metrics?.events.completed ?? 0}</strong></span>
            <span>Active: <strong className="text-hir-charcoal">{metrics?.events.upcoming ?? 0}</strong></span>
          </div>
        </div>

        {/* Gallery KPI */}
        <div
          onClick={() => onNavigateTab('gallery')}
          className="bg-white p-5 rounded-2xl border border-hir-cream shadow-2xs hover:border-hir-gold hover:-translate-y-0.5 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-neutral-dark">
              Albums &amp; Photos
            </span>
            <span className="p-2 rounded-xl bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.gallery.albums ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-hir-supporting bg-hir-gold/15 border border-hir-gold/30 px-2 py-0.5 rounded-full">
              {metrics?.gallery.photos ?? 0} photos
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-cream/60 flex justify-between text-[11px] text-hir-neutral">
            <span>Total files: <strong className="text-hir-charcoal">{metrics?.gallery.total_items ?? 0}</strong></span>
            <span>Videos: <strong className="text-hir-charcoal">{metrics?.gallery.videos ?? 0}</strong></span>
          </div>
        </div>
      </div>

      {/* Secondary Row: Partners, Team, Messages summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Partners Strip Metric */}
        <div
          onClick={() => onNavigateTab('partners')}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-hir-cream flex items-center justify-between cursor-pointer hover:border-hir-gold hover:bg-hir-canvas/40 transition-all shadow-2xs group"
        >
          <div>
            <span className="text-xs text-hir-neutral-dark font-semibold">Strategic Partners</span>
            <p className="text-lg font-serif font-bold text-hir-deep mt-0.5">{metrics?.partners.total ?? 0} Institutions</p>
          </div>
          <span className="text-[11px] font-semibold text-hir-supporting px-2.5 py-1 rounded-full bg-hir-gold/15 border border-hir-gold/30">
            {metrics?.partners.featured ?? 0} in Strip
          </span>
        </div>

        {/* Team Metric */}
        <div
          onClick={() => onNavigateTab('team')}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-hir-cream flex items-center justify-between cursor-pointer hover:border-hir-gold hover:bg-hir-canvas/40 transition-all shadow-2xs group"
        >
          <div>
            <span className="text-xs text-hir-neutral-dark font-semibold">Leadership &amp; Staff</span>
            <p className="text-lg font-serif font-bold text-hir-deep mt-0.5">{metrics?.team.total ?? 0} Profiles</p>
          </div>
          <span className="text-[11px] font-semibold text-hir-deep px-2.5 py-1 rounded-full bg-hir-cream/60 border border-hir-cream">
            Active Roster
          </span>
        </div>

        {/* Inquiries Metric */}
        <div
          onClick={() => onNavigateTab('messages')}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-hir-cream flex items-center justify-between cursor-pointer hover:border-hir-gold hover:bg-hir-canvas/40 transition-all shadow-2xs group"
        >
          <div>
            <span className="text-xs text-hir-neutral-dark font-semibold">Inquiries Inbox</span>
            <p className="text-lg font-serif font-bold text-hir-deep mt-0.5">{metrics?.messages.total ?? 0} Total Messages</p>
          </div>
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
            (metrics?.messages.new ?? 0) > 0
              ? 'bg-hir-gold text-[#1A1716] shadow-2xs'
              : 'bg-hir-cream/50 text-hir-neutral'
          }`}>
            {metrics?.messages.new ?? 0} New
          </span>
        </div>
      </div>

      {/* Recent Inquiries Received */}
      <div className="bg-white rounded-2xl border border-hir-cream shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-hir-cream flex items-center justify-between bg-hir-canvas/40">
          <div>
            <h2 className="text-base font-serif font-bold text-hir-deep">Recent Inquiries Received</h2>
            <p className="text-xs text-hir-neutral">Direct public messages captured through the contact page.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('messages')}
            className="text-xs font-semibold text-hir-deep hover:text-hir-gold transition-colors"
          >
            Open Inbox →
          </button>
        </div>

        <div className="divide-y divide-hir-cream/60">
          {recentMessages.length === 0 ? (
            <div className="p-8 text-center text-xs text-hir-neutral">
              No incoming messages yet.
            </div>
          ) : (
            recentMessages.map((msg) => (
              <div key={msg.id} className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-hir-cream/20 transition-colors">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="font-bold text-sm text-hir-charcoal">{msg.name}</span>
                    <span className="text-xs text-hir-neutral font-mono break-all sm:break-normal">&lt;{msg.email}&gt;</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      msg.status === 'new'
                        ? 'bg-hir-gold/20 text-hir-deep border border-hir-gold/40'
                        : 'bg-hir-cream/60 text-hir-neutral'
                    }`}>
                      {msg.status}
                    </span>
                  </div>
                  <p className="text-xs text-hir-neutral font-medium">{msg.subject}</p>
                </div>
                <div className="text-right flex items-center sm:flex-col sm:items-end justify-between sm:justify-center gap-2">
                  <span className="text-[11px] text-hir-neutral font-mono">{msg.created_at}</span>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('messages')}
                    className="text-xs font-semibold text-hir-deep hover:text-hir-gold underline inline-block"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Grid: Recent Projects & News */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-hir-cream shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-hir-cream pb-3">
            <h2 className="text-xs font-bold text-hir-neutral-dark uppercase tracking-wider">
              Recent Case Studies
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-semibold text-hir-deep hover:text-hir-gold"
            >
              All Projects →
            </button>
          </div>
          <div className="divide-y divide-hir-cream/60">
            {recentProjects.length === 0 ? (
              <div className="py-6 text-center text-xs text-hir-neutral">No projects recorded yet.</div>
            ) : (
              recentProjects.map((p) => (
                <div key={p.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-hir-charcoal block truncate">{p.title}</span>
                    <span className="text-[11px] text-hir-neutral">
                      Division: <strong className="text-hir-deep uppercase">{p.division}</strong> · {p.created_at}
                    </span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${
                    p.status === 'published' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}>
                    {p.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-hir-cream shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-hir-cream pb-3">
            <h2 className="text-xs font-bold text-hir-neutral-dark uppercase tracking-wider">
              Recent Articles &amp; Insights
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('news')}
              className="text-xs font-semibold text-hir-deep hover:text-hir-gold"
            >
              All Articles →
            </button>
          </div>
          <div className="divide-y divide-hir-cream/60">
            {recentArticles.length === 0 ? (
              <div className="py-6 text-center text-xs text-hir-neutral">No articles published yet.</div>
            ) : (
              recentArticles.map((a) => (
                <div key={a.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-hir-charcoal block truncate">{a.title}</span>
                    <span className="text-[11px] text-hir-neutral">
                      {a.created_at}
                    </span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${
                    a.status === 'published' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}>
                    {a.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
