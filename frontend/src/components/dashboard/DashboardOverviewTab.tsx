'use client';

import React from 'react';
import { DashboardMetrics } from '@/lib/types';
import { DashboardTab } from './DashboardSidebar';

interface DashboardOverviewTabProps {
  metrics: DashboardMetrics | null;
  recentMessages: any[];
  recentProjects: any[];
  recentArticles: any[];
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
      {/* Top Banner & Quick Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-hir-charcoal tracking-tight">
            Executive Content Overview
          </h1>
          <p className="text-xs sm:text-sm text-hir-slate mt-0.5">
            Real-time content metrics, active projects, media publications, and stakeholder inquiries.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-hir-canvas hover:bg-hir-sand/40 text-hir-charcoal border border-hir-sand transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh Stats</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Projects KPI */}
        <div
          onClick={() => onNavigateTab('projects')}
          className="bg-white p-5 rounded-2xl border border-hir-sand/60 shadow-sm hover:border-hir-blue/40 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-slate uppercase tracking-wider">
              Projects & Work
            </span>
            <span className="p-2 rounded-xl bg-blue-50 text-hir-blue group-hover:bg-hir-blue group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-hir-charcoal">
              {metrics?.projects.total ?? 0}
            </span>
            <span className="text-xs font-semibold text-emerald-600">
              {metrics?.projects.published ?? 0} published
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-sand/30 flex justify-between text-[11px] text-hir-slate">
            <span>Media: {metrics?.projects.media ?? 0}</span>
            <span>Hub: {metrics?.projects.hub ?? 0}</span>
            <span>Drafts: {metrics?.projects.draft ?? 0}</span>
          </div>
        </div>

        {/* News KPI */}
        <div
          onClick={() => onNavigateTab('news')}
          className="bg-white p-5 rounded-2xl border border-hir-sand/60 shadow-sm hover:border-hir-blue/40 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-slate uppercase tracking-wider">
              News & Insights
            </span>
            <span className="p-2 rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-hir-charcoal">
              {metrics?.news.total ?? 0}
            </span>
            <span className="text-xs font-semibold text-emerald-600">
              {metrics?.news.published ?? 0} published
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-sand/30 flex justify-between text-[11px] text-hir-slate">
            <span>Featured: {metrics?.news.featured ?? 0}</span>
            <span>Drafts: {metrics?.news.draft ?? 0}</span>
          </div>
        </div>

        {/* Events KPI */}
        <div
          onClick={() => onNavigateTab('events')}
          className="bg-white p-5 rounded-2xl border border-hir-sand/60 shadow-sm hover:border-hir-blue/40 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-slate uppercase tracking-wider">
              Events
            </span>
            <span className="p-2 rounded-xl bg-purple-50 text-purple-700 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-hir-charcoal">
              {metrics?.events.total ?? 0}
            </span>
            <span className="text-xs font-semibold text-purple-600">
              {metrics?.events.upcoming ?? 0} upcoming
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-sand/30 flex justify-between text-[11px] text-hir-slate">
            <span>Completed: {metrics?.events.completed ?? 0}</span>
            <span>Scheduled: {metrics?.events.upcoming ?? 0}</span>
          </div>
        </div>

        {/* Gallery KPI */}
        <div
          onClick={() => onNavigateTab('gallery')}
          className="bg-white p-5 rounded-2xl border border-hir-sand/60 shadow-sm hover:border-hir-blue/40 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-hir-slate uppercase tracking-wider">
              Photo Albums
            </span>
            <span className="p-2 rounded-xl bg-rose-50 text-rose-700 group-hover:bg-rose-600 group-hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-hir-charcoal">
              {metrics?.gallery.albums ?? 0}
            </span>
            <span className="text-xs font-semibold text-rose-600">
              {metrics?.gallery.photos ?? 0} photos
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-hir-sand/30 flex justify-between text-[11px] text-hir-slate">
            <span>Total assets: {metrics?.gallery.total_items ?? 0}</span>
            <span>Videos: {metrics?.gallery.videos ?? 0}</span>
          </div>
        </div>
      </div>

      {/* Secondary Metrics & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Partners Strip Metric */}
        <div
          onClick={() => onNavigateTab('partners')}
          className="bg-white p-4 rounded-xl border border-hir-sand/60 flex items-center justify-between cursor-pointer hover:bg-hir-sand/10 transition-colors"
        >
          <div>
            <span className="text-xs text-hir-slate font-medium">Strategic Partners</span>
            <p className="text-lg font-bold text-hir-charcoal">{metrics?.partners.total ?? 0} Partners</p>
          </div>
          <span className="text-xs font-semibold text-emerald-600 px-2 py-1 rounded bg-emerald-50">
            {metrics?.partners.featured ?? 0} in Strip
          </span>
        </div>

        {/* Team Metric */}
        <div
          onClick={() => onNavigateTab('team')}
          className="bg-white p-4 rounded-xl border border-hir-sand/60 flex items-center justify-between cursor-pointer hover:bg-hir-sand/10 transition-colors"
        >
          <div>
            <span className="text-xs text-hir-slate font-medium">Leadership & Team</span>
            <p className="text-lg font-bold text-hir-charcoal">{metrics?.team.total ?? 0} Profiles</p>
          </div>
          <span className="text-xs font-semibold text-hir-blue px-2 py-1 rounded bg-blue-50">
            Active
          </span>
        </div>

        {/* Inquiries Metric */}
        <div
          onClick={() => onNavigateTab('messages')}
          className="bg-white p-4 rounded-xl border border-hir-sand/60 flex items-center justify-between cursor-pointer hover:bg-hir-sand/10 transition-colors"
        >
          <div>
            <span className="text-xs text-hir-slate font-medium">Inquiries Inbox</span>
            <p className="text-lg font-bold text-hir-charcoal">{metrics?.messages.total ?? 0} Total Messages</p>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            (metrics?.messages.new ?? 0) > 0 ? 'bg-rose-500 text-white' : 'bg-hir-sand/40 text-hir-slate'
          }`}>
            {metrics?.messages.new ?? 0} New
          </span>
        </div>
      </div>

      {/* Recent Contact Inquiries */}
      <div className="bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-hir-sand/40 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-hir-charcoal">Recent Inquiries Received</h2>
            <p className="text-xs text-hir-slate">Submissions via the public Contact Us form.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('messages')}
            className="text-xs font-semibold text-hir-blue hover:text-hir-gold transition-colors"
          >
            View All Inquiries →
          </button>
        </div>

        <div className="divide-y divide-hir-sand/30">
          {recentMessages.length === 0 ? (
            <div className="p-8 text-center text-xs text-hir-slate">
              No incoming messages yet.
            </div>
          ) : (
            recentMessages.map((msg) => (
              <div key={msg.id} className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-hir-sand/10 transition-colors">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-hir-charcoal">{msg.name}</span>
                    <span className="text-xs text-hir-slate">&lt;{msg.email}&gt;</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      msg.status === 'new' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {msg.status}
                    </span>
                  </div>
                  <p className="text-xs text-hir-slate font-medium">{msg.subject}</p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-hir-slate block">{msg.created_at}</span>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('messages')}
                    className="text-xs font-semibold text-hir-blue hover:underline mt-1 inline-block"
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
        <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-hir-charcoal uppercase tracking-wider">
              Recent Case Studies
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-semibold text-hir-blue hover:underline"
            >
              Manage Projects →
            </button>
          </div>
          <div className="divide-y divide-hir-sand/30">
            {recentProjects.map((p) => (
              <div key={p.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-hir-charcoal block">{p.title}</span>
                  <span className="text-[11px] text-hir-slate">
                    Division: {p.division.toUpperCase()} • {p.created_at}
                  </span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                  p.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-hir-charcoal uppercase tracking-wider">
              Recent Articles
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('news')}
              className="text-xs font-semibold text-hir-blue hover:underline"
            >
              Manage News →
            </button>
          </div>
          <div className="divide-y divide-hir-sand/30">
            {recentArticles.map((a) => (
              <div key={a.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-hir-charcoal block">{a.title}</span>
                  <span className="text-[11px] text-hir-slate">
                    {a.created_at}
                  </span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                  a.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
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
