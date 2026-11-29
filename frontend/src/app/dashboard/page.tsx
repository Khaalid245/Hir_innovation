'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { API_BASE_URL } from '@/lib/api';
import {
  AuthUser,
  DashboardMetrics,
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
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [initialAuthChecked, setInitialAuthChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  // Live Data Stores
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [recentArticles, setRecentArticles] = useState<any[]>([]);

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
      <DashboardNavbar user={user} onLogout={handleLogout} activeTab={activeTab} />

      {/* Main Workspace */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Left Sidebar Navigation */}
        <DashboardSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          unreadMessagesCount={unreadMessagesCount}
        />

        {/* Tab Content Workspace */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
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
