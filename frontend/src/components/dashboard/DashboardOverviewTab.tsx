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
      {/* Top Banner & Eyebrow */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 sm:p-8 rounded-hir-card border border-hir-cream shadow-2xs">
        <div>
          <span className="text-[10px] font-bold text-hir-neutral-dark uppercase tracking-[0.2em] block mb-1">
            HIR Platform Governance · Operational Analytics
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-hir-deep tracking-tight">
            Executive Content Overview
          </h1>
          <p className="text-xs sm:text-sm text-hir-neutral mt-1">
            Real-time status of productions, innovation programs, editorial insights, and stakeholder inquiries.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-hir-card bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream transition-colors shadow-2xs"
          >
            <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh Telemetry</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (4 Cards in Brand Aesthetic) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Projects KPI */}
        <div
          onClick={() => onNavigateTab('projects')}
          className="bg-white p-5 rounded-hir-card border border-hir-cream shadow-2xs hover:border-hir-gold cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider">
              Projects &amp; Case Studies
            </span>
            <span className="p-2 rounded-hir-card bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.projects.total ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              {metrics?.projects.published ?? 0} published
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
          className="bg-white p-5 rounded-hir-card border border-hir-cream shadow-2xs hover:border-hir-gold cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider">
              News &amp; Insights
            </span>
            <span className="p-2 rounded-hir-card bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.news.total ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              {metrics?.news.published ?? 0} live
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
          className="bg-white p-5 rounded-hir-card border border-hir-cream shadow-2xs hover:border-hir-gold cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider">
              Events &amp; Summits
            </span>
            <span className="p-2 rounded-hir-card bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.events.total ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-hir-supporting bg-hir-gold/15 border border-hir-gold/30 px-2 py-0.5 rounded">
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
          className="bg-white p-5 rounded-hir-card border border-hir-cream shadow-2xs hover:border-hir-gold cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider">
              Photo Albums &amp; Media
            </span>
            <span className="p-2 rounded-hir-card bg-hir-cream/40 text-hir-deep group-hover:bg-hir-deep group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-serif font-bold text-hir-deep">
              {metrics?.gallery.albums ?? 0}
            </span>
            <span className="text-[11px] font-semibold text-hir-supporting bg-hir-gold/15 border border-hir-gold/30 px-2 py-0.5 rounded">
              {metrics?.gallery.photos ?? 0} photos
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-cream/60 flex justify-between text-[11px] text-hir-neutral">
            <span>Total assets: <strong className="text-hir-charcoal">{metrics?.gallery.total_items ?? 0}</strong></span>
            <span>Videos: <strong className="text-hir-charcoal">{metrics?.gallery.videos ?? 0}</strong></span>
          </div>
        </div>
      </div>

      {/* Secondary Row: Partners, Team, Messages summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Partners Strip Metric */}
        <div
          onClick={() => onNavigateTab('partners')}
          className="bg-white p-4 rounded-hir-card border border-hir-cream flex items-center justify-between cursor-pointer hover:bg-hir-cream/20 transition-colors shadow-2xs"
        >
          <div>
            <span className="text-[11px] text-hir-neutral font-medium">Strategic Partners</span>
            <p className="text-base font-serif font-bold text-hir-deep">{metrics?.partners.total ?? 0} Institutions</p>
          </div>
          <span className="text-[11px] font-semibold text-hir-supporting px-2.5 py-1 rounded bg-hir-gold/15 border border-hir-gold/30">
            {metrics?.partners.featured ?? 0} in Strip
          </span>
        </div>

        {/* Team Metric */}
        <div
          onClick={() => onNavigateTab('team')}
          className="bg-white p-4 rounded-hir-card border border-hir-cream flex items-center justify-between cursor-pointer hover:bg-hir-cream/20 transition-colors shadow-2xs"
        >
          <div>
            <span className="text-[11px] text-hir-neutral font-medium">Leadership Profiles</span>
            <p className="text-base font-serif font-bold text-hir-deep">{metrics?.team.total ?? 0} Leaders &amp; Staff</p>
          </div>
          <span className="text-[11px] font-semibold text-hir-deep px-2.5 py-1 rounded bg-hir-cream/50 border border-hir-cream">
            Active
          </span>
        </div>

        {/* Inquiries Metric */}
        <div
          onClick={() => onNavigateTab('messages')}
          className="bg-white p-4 rounded-hir-card border border-hir-cream flex items-center justify-between cursor-pointer hover:bg-hir-cream/20 transition-colors shadow-2xs"
        >
          <div>
            <span className="text-[11px] text-hir-neutral font-medium">Inquiries Inbox</span>
            <p className="text-base font-serif font-bold text-hir-deep">{metrics?.messages.total ?? 0} Inquiries</p>
          </div>
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
            (metrics?.messages.new ?? 0) > 0
              ? 'bg-hir-gold text-[#1A1716] shadow-sm'
              : 'bg-hir-cream/50 text-hir-neutral'
          }`}>
            {metrics?.messages.new ?? 0} New
          </span>
        </div>
      </div>

      {/* Recent Inquiries Received */}
      <div className="bg-white rounded-hir-card border border-hir-cream shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-hir-cream flex items-center justify-between bg-hir-canvas/40">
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
                <div className="text-right">
                  <span className="text-[11px] text-hir-neutral block font-mono">{msg.created_at}</span>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('messages')}
                    className="text-xs font-semibold text-hir-deep hover:text-hir-gold underline mt-1 inline-block"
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
        <div className="bg-white p-6 rounded-hir-card border border-hir-cream shadow-2xs space-y-4">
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
            {recentProjects.map((p) => (
              <div key={p.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-hir-charcoal block">{p.title}</span>
                  <span className="text-[11px] text-hir-neutral">
                    Division: <strong className="text-hir-deep uppercase">{p.division}</strong> · {p.created_at}
                  </span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                  p.status === 'published' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="bg-white p-6 rounded-hir-card border border-hir-cream shadow-2xs space-y-4">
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
            {recentArticles.map((a) => (
              <div key={a.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-hir-charcoal block">{a.title}</span>
                  <span className="text-[11px] text-hir-neutral">
                    {a.created_at}
                  </span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                  a.status === 'published' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
