'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { API_BASE_URL } from '@/lib/api';
import {
  AuthUser,
  DashboardMetrics,
  SitePage,
  ProjectItem,
  NewsItem,
  EventItem,
  GalleryCategoryType,
  PartnerItem,
  TeamMemberItem,
  ContactMessageItem,
  SiteSettingsType,
} from '@/lib/types';

import DashboardNavbar from '@/components/dashboard/DashboardNavbar';
import DashboardSidebar, { DashboardTab } from '@/components/dashboard/DashboardSidebar';
import DashboardLoginModal from '@/components/dashboard/DashboardLoginModal';
import DashboardOverviewTab from '@/components/dashboard/DashboardOverviewTab';
import PagesManagerTab from '@/components/dashboard/PagesManagerTab';
import ProjectsManagerTab from '@/components/dashboard/ProjectsManagerTab';
import NewsManagerTab from '@/components/dashboard/NewsManagerTab';
import EventsManagerTab from '@/components/dashboard/EventsManagerTab';
import GalleryManagerTab from '@/components/dashboard/GalleryManagerTab';
import PartnersManagerTab from '@/components/dashboard/PartnersManagerTab';
import TeamManagerTab from '@/components/dashboard/TeamManagerTab';
import MessagesInboxTab from '@/components/dashboard/MessagesInboxTab';
import SiteSettingsTab from '@/components/dashboard/SiteSettingsTab';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [initialAuthChecked, setInitialAuthChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  // Live Data Stores
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [recentArticles, setRecentArticles] = useState<any[]>([]);

  const [pages, setPages] = useState<SitePage[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [albums, setAlbums] = useState<GalleryCategoryType[]>([]);
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [team, setTeam] = useState<TeamMemberItem[]>([]);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [settings, setSettings] = useState<SiteSettingsType | null>(null);

  // 1. Initial Auth Check from LocalStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('hir_cms_token');
      const storedUser = localStorage.getItem('hir_cms_user');

      if (storedToken && storedUser) {
        try {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem('hir_cms_token');
          localStorage.removeItem('hir_cms_user');
        }
      }
      setInitialAuthChecked(true);
    }
  }, []);

  // 2. Fetch Data from Backend
  const refreshAllData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch Stats
      const statsRes = await fetch(`${API_BASE_URL}/dashboard/stats/`);
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setMetrics(statsData.metrics);
        setRecentMessages(statsData.recent_messages || []);
        setRecentProjects(statsData.recent_projects || []);
        setRecentArticles(statsData.recent_articles || []);
      }

      // Fetch Website Pages
      const pagesRes = await fetch(`${API_BASE_URL}/pages/?manage=1`);
      if (pagesRes.ok) {
        const pagesData = await pagesRes.json();
        setPages(pagesData.results || pagesData);
      }

      // Fetch Projects
      const projRes = await fetch(`${API_BASE_URL}/projects/?manage=1`);
      if (projRes.ok) {
        const projData = await projRes.json();
        setProjects(projData.results || projData);
      }

      // Fetch News
      const newsRes = await fetch(`${API_BASE_URL}/news/?manage=1`);
      if (newsRes.ok) {
        const newsData = await newsRes.json();
        setArticles(newsData.results || newsData);
      }

      // Fetch Events
      const evRes = await fetch(`${API_BASE_URL}/events/?manage=1`);
      if (evRes.ok) {
        const evData = await evRes.json();
        setEvents(evData.results || evData);
      }

      // Fetch Gallery Categories
      const galRes = await fetch(`${API_BASE_URL}/gallery/categories/`);
      if (galRes.ok) {
        const galData = await galRes.json();
        setAlbums(galData.results || galData);
      }

      // Fetch Partners
      const partRes = await fetch(`${API_BASE_URL}/partners/?manage=1`);
      if (partRes.ok) {
        const partData = await partRes.json();
        setPartners(partData.results || partData);
      }

      // Fetch Team
      const teamRes = await fetch(`${API_BASE_URL}/team/?manage=1`);
      if (teamRes.ok) {
        const teamData = await teamRes.json();
        setTeam(teamData.results || teamData);
      }

      // Fetch Messages
      const msgRes = await fetch(`${API_BASE_URL}/dashboard/messages/`);
      if (msgRes.ok) {
        const msgData = await msgRes.json();
        setMessages(msgData.results || msgData);
      }

      // Fetch Settings
      const setRes = await fetch(`${API_BASE_URL}/settings/`);
      if (setRes.ok) {
        const setData = await setRes.json();
        setSettings(setData);
      }
    } catch (err) {
      console.error('Error refreshing dashboard data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      refreshAllData();
    }
  }, [user, refreshAllData]);

  const handleLoginSuccess = (authenticatedUser: AuthUser, authToken: string) => {
    setUser(authenticatedUser);
    setToken(authToken);
    refreshAllData();
  };

  const handleLogout = async () => {
    if (token) {
      try {
        await fetch(`${API_BASE_URL}/auth/logout/`, {
          method: 'POST',
          headers: {
            Authorization: `Token ${token}`,
          },
        });
      } catch {
        // silently ignore network failure on logout
      }
    }
    if (typeof window !== 'undefined') {
      localStorage.removeItem('hir_cms_token');
      localStorage.removeItem('hir_cms_user');
    }
    setUser(null);
    setToken(null);
  };

  if (!initialAuthChecked) {
    return (
      <div className="min-h-screen bg-hir-canvas flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-hir-blue border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-hir-slate">Loading HIR Management Portal...</p>
        </div>
      </div>
    );
  }

  // If not logged in, show Executive Login Modal
  if (!user) {
    return <DashboardLoginModal onLoginSuccess={handleLoginSuccess} />;
  }

  const unreadMessagesCount = messages.filter((m) => m.status === 'new').length;

  return (
    <div className="min-h-screen bg-hir-canvas text-hir-charcoal flex flex-col">
      {/* Top Navigation */}
      <DashboardNavbar
        user={user}
        onLogout={handleLogout}
        activeTab={activeTab}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        unreadCount={unreadMessagesCount}
      />

      {/* Mobile Horizontal Navigation Pills */}
      <div className="md:hidden bg-hir-canvas/95 backdrop-blur-md border-b border-hir-cream px-3 py-2 overflow-x-auto flex items-center space-x-1.5 sticky top-14 z-30 shadow-2xs no-scrollbar">
        {(
          [
            {
              id: 'overview',
              label: 'Overview',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              ),
            },
            {
              id: 'pages',
              label: 'Pages',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              ),
            },
            {
              id: 'pages',
              label: 'Pages',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              ),
            },
            {
              id: 'projects',
              label: 'Projects',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              ),
            },
            {
              id: 'news',
              label: 'News',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              ),
            },
            {
              id: 'events',
              label: 'Events',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              id: 'gallery',
              label: 'Albums',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              id: 'partners',
              label: 'Partners',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              ),
            },
            {
              id: 'team',
              label: 'Team',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ),
            },
            {
              id: 'messages',
              label: 'Inbox',
              badge: unreadMessagesCount,
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              id: 'settings',
              label: 'Settings',
              icon: (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ),
            },
          ] as Array<{ id: DashboardTab; label: string; badge?: number; icon: React.ReactNode }>
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all whitespace-nowrap shadow-2xs ${
                isActive
                  ? 'bg-hir-deep text-white ring-2 ring-hir-deep/20 shadow-xs'
                  : 'bg-white/90 text-hir-charcoal/80 border border-hir-cream hover:bg-white hover:text-hir-deep hover:border-hir-gold/50'
              }`}
            >
              <span className={isActive ? 'text-hir-gold-light' : 'text-hir-neutral'}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full font-bold bg-hir-gold text-[#1A1716]">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {/* Left Sidebar Navigation (Desktop Persistent + Mobile Drawer) */}
        <DashboardSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          unreadMessagesCount={unreadMessagesCount}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          user={user}
          onLogout={handleLogout}
        />

        {/* Tab Content Workspace */}
        <main className="flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'overview' && (
            <DashboardOverviewTab
              metrics={metrics}
              recentMessages={recentMessages}
              recentProjects={recentProjects}
              recentArticles={recentArticles}
              onNavigateTab={setActiveTab}
              onRefresh={refreshAllData}
            />
          )}

          {activeTab === 'pages' && (
            <PagesManagerTab
              pages={pages}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsManagerTab
              projects={projects}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'news' && (
            <NewsManagerTab
              articles={articles}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'events' && (
            <EventsManagerTab
              events={events}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'gallery' && (
            <GalleryManagerTab
              albums={albums}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'partners' && (
            <PartnersManagerTab
              partners={partners}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'team' && (
            <TeamManagerTab
              team={team}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesInboxTab
              messages={messages}
              onRefresh={refreshAllData}
              token={token}
            />
          )}

          {activeTab === 'settings' && (
            <SiteSettingsTab
              settings={settings}
              onRefresh={refreshAllData}
              token={token}
            />
          )}
        </main>
      </div>
    </div>
  );
}
