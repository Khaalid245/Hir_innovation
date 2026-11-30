'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SitePage } from '@/lib/types';
import { updatePage, getMediaUrl } from '@/lib/api';

interface PagesManagerTabProps {
  pages: SitePage[];
  onRefresh: () => void;
  token?: string | null;
}

export default function PagesManagerTab({
  pages,
  onRefresh,
  token,
}: PagesManagerTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'brand' | 'media' | 'network'>('all');
  const [sortBy, setSortBy] = useState<'hierarchy' | 'title_asc' | 'route'>('hierarchy');
  const [editingPage, setEditingPage] = useState<SitePage | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form State for Editing
  const [formData, setFormData] = useState<Partial<SitePage>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [activeTabSection, setActiveTabSection] = useState<'narrative' | 'hero' | 'seo'>('narrative');

  const openEditModal = (page: SitePage) => {
    setEditingPage(page);
    setFormData({
      title_en: page.title_en || '',
      title_so: page.title_so || '',
      subtitle_en: page.subtitle_en || '',
      subtitle_so: page.subtitle_so || '',
      headline_en: page.headline_en || '',
      headline_so: page.headline_so || '',
      description_en: page.description_en || '',
      description_so: page.description_so || '',
      content_en: page.content_en || '',
      content_so: page.content_so || '',
      hero_image: page.hero_image || '',
      seo_title_en: page.seo_title_en || '',
      seo_title_so: page.seo_title_so || '',
      seo_description_en: page.seo_description_en || '',
      seo_description_so: page.seo_description_so || '',
    });
    setSelectedFile(null);
    setActiveTabSection('narrative');
    setStatusMessage(null);
  };

  const closeEditModal = () => {
    setEditingPage(null);
    setFormData({});
    setSelectedFile(null);
    setStatusMessage(null);
  };

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;

    setIsSaving(true);
    setStatusMessage(null);

    try {
      let payload: Partial<SitePage> | FormData = formData;

      if (selectedFile) {
        const fd = new FormData();
        Object.entries(formData).forEach(([key, val]) => {
          if (val !== undefined && val !== null) {
            fd.append(key, String(val));
          }
        });
        fd.append('hero_image', selectedFile);
        payload = fd;
      }

      const res = await updatePage(editingPage.slug, payload, token);
      if (res.success) {
        setStatusMessage({ type: 'success', text: `Page "${editingPage.title_en}" updated successfully!` });
        onRefresh();
        setTimeout(() => {
          closeEditModal();
        }, 1200);
      } else {
        setStatusMessage({ type: 'error', text: res.error || 'Failed to save page changes.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Network error saving page content.' });
    } finally {
      setIsSaving(false);
    }
  };

  const CANONICAL_SLUGS = [
    'home', 'about', 'media', 'hub', 'projects',
    'news', 'events', 'gallery', 'team', 'partners', 'contact'
  ];

  // Filter and Sort Logic
  const filteredPages = pages
    .filter((page) => {
      const matchesSearch =
        page.title_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (page.title_so && page.title_so.toLowerCase().includes(searchTerm.toLowerCase())) ||
        page.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (page.headline_en && page.headline_en.toLowerCase().includes(searchTerm.toLowerCase()));

      if (!matchesSearch) return false;

      if (categoryFilter === 'brand') {
        return ['home', 'about', 'media', 'hub'].includes(page.slug);
      }
      if (categoryFilter === 'media') {
        return ['projects', 'news', 'events', 'gallery'].includes(page.slug);
      }
      if (categoryFilter === 'network') {
        return ['team', 'partners', 'contact'].includes(page.slug);
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'hierarchy') {
        const idxA = CANONICAL_SLUGS.indexOf(a.slug);
        const idxB = CANONICAL_SLUGS.indexOf(b.slug);
        return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
      }
      if (sortBy === 'title_asc') {
        return a.title_en.localeCompare(b.title_en);
      }
      if (sortBy === 'route') {
        return a.slug.localeCompare(b.slug);
      }
      return 0;
    });

  const getPageUrl = (slug: string) => {
    if (slug === 'home') return '/';
    return `/${slug}`;
  };

  return (
    <div className="space-y-6">
      {/* Friendly Header Bar */}
      <div className="bg-white p-5 sm:p-7 rounded-2xl border border-hir-cream shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-xs font-semibold text-hir-neutral-dark">CMS Site Architecture</span>
              <span className="text-hir-neutral">•</span>
              <span className="text-xs text-hir-neutral">11 Public Routes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-hir-deep tracking-tight">
              Website Pages &amp; Narrative
            </h1>
            <p className="text-xs sm:text-sm text-hir-neutral mt-1">
              Manage bilingual hero headlines, narrative copy, intro summaries, and SEO metadata across all public website sections.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-hir-gold/20 text-hir-deep border border-hir-gold/30 shadow-2xs">
              {pages.length} Pages Configured
            </span>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-6 pt-5 border-t border-hir-cream flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                categoryFilter === 'all'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
              }`}
            >
              All Pages ({pages.length})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('brand')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                categoryFilter === 'brand'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
              }`}
            >
              Brand &amp; Story (4)
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('media')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                categoryFilter === 'media'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
              }`}
            >
              Editorial &amp; Media (4)
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('network')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                categoryFilter === 'network'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
              }`}
            >
              Network &amp; Contact (3)
            </button>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 text-xs rounded-xl bg-hir-canvas/70 border border-hir-cream text-hir-charcoal font-semibold focus:outline-none focus:ring-1 focus:ring-hir-gold"
              aria-label="Sort pages"
            >
              <option value="hierarchy">Sort: Site Hierarchy</option>
              <option value="title_asc">Sort: Title (A-Z)</option>
              <option value="route">Sort: URL Route</option>
            </select>

            <div className="relative flex-1 sm:w-56">
              <input
                type="text"
                placeholder="Search page..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
              />
              <svg
                className="w-3.5 h-3.5 text-hir-neutral absolute left-2.5 top-2.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Pages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPages.map((page) => (
          <div
            key={page.slug}
            className="bg-white rounded-2xl border border-hir-cream shadow-2xs hover:border-hir-gold/60 transition-all flex flex-col justify-between overflow-hidden group"
          >
            {/* Top Card Info */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold bg-hir-canvas text-hir-supporting border border-hir-cream">
                  {getPageUrl(page.slug)}
                </span>
                <Link
                  href={getPageUrl(page.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-hir-neutral hover:text-hir-deep flex items-center space-x-1 group-hover:text-hir-gold transition-colors"
                  title="Preview live public route"
                >
                  <span>Live Page</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
              </div>

              <h2 className="text-lg font-serif font-bold text-hir-deep group-hover:text-hir-supporting transition-colors">
                {page.title_en}
              </h2>
              {page.title_so && (
                <p className="text-xs text-hir-neutral-dark font-medium mt-0.5">
                  SO: {page.title_so}
                </p>
              )}

              {page.subtitle_en && (
                <p className="text-[11px] font-semibold text-hir-gold uppercase tracking-wider mt-2 line-clamp-1">
                  {page.subtitle_en}
                </p>
              )}

              {page.headline_en ? (
                <p className="text-xs text-hir-charcoal mt-2 line-clamp-2 italic font-serif">
                  &ldquo;{page.headline_en}&rdquo;
                </p>
              ) : (
                <p className="text-xs text-hir-neutral/70 mt-2 italic">No headline set.</p>
              )}

              {/* Status Badges */}
              <div className="mt-4 pt-3 border-t border-hir-cream/60 flex items-center justify-between text-[11px] text-hir-neutral">
                <span className="inline-flex items-center space-x-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${page.seo_title_en ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                  <span>{page.seo_title_en ? 'SEO Ready' : 'SEO Needs Review'}</span>
                </span>
                <span>
                  {page.hero_image ? '📷 Hero Set' : 'Default Visual'}
                </span>
              </div>
            </div>

            {/* Card Footer Action */}
            <div className="p-3 bg-hir-canvas/60 border-t border-hir-cream flex items-center justify-between">
              <span className="text-[10px] text-hir-neutral">
                {page.updated_at ? `Updated: ${new Date(page.updated_at).toLocaleDateString()}` : 'Core Static Page'}
              </span>
              <button
                type="button"
                onClick={() => openEditModal(page)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-hir-deep hover:text-white text-hir-charcoal border border-hir-cream transition-all shadow-2xs flex items-center space-x-1"
              >
                <span>Edit Narrative</span>
                <svg className="w-3.5 h-3.5 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Full Edit Modal */}
      {editingPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl border border-hir-cream shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-hir-cream flex items-center justify-between bg-hir-canvas/60">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-hir-gold/20 text-hir-deep font-bold border border-hir-gold/30">
                  {getPageUrl(editingPage.slug)}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold text-hir-deep">
                    Edit {editingPage.title_en} Page
                  </h3>
                  <p className="text-xs text-hir-neutral">
                    Section slug: <code className="text-hir-charcoal font-bold">{editingPage.slug}</code>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                className="p-2 rounded-xl text-hir-neutral hover:text-hir-deep hover:bg-hir-cream/50 transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Subtabs */}
            <div className="px-6 pt-3 border-b border-hir-cream bg-white flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setActiveTabSection('narrative')}
                className={`py-2 px-3 text-xs font-semibold border-b-2 transition-all ${
                  activeTabSection === 'narrative'
                    ? 'border-hir-deep text-hir-deep'
                    : 'border-transparent text-hir-neutral hover:text-hir-charcoal'
                }`}
              >
                1. Bilingual Copy &amp; Narrative
              </button>
              <button
                type="button"
                onClick={() => setActiveTabSection('hero')}
                className={`py-2 px-3 text-xs font-semibold border-b-2 transition-all ${
                  activeTabSection === 'hero'
                    ? 'border-hir-deep text-hir-deep'
                    : 'border-transparent text-hir-neutral hover:text-hir-charcoal'
                }`}
              >
                2. Hero Image &amp; Visuals
              </button>
              <button
                type="button"
                onClick={() => setActiveTabSection('seo')}
                className={`py-2 px-3 text-xs font-semibold border-b-2 transition-all ${
                  activeTabSection === 'seo'
                    ? 'border-hir-deep text-hir-deep'
                    : 'border-transparent text-hir-neutral hover:text-hir-charcoal'
                }`}
              >
                3. SEO &amp; Social Meta
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSavePage} className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
              {statusMessage && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-semibold flex items-center justify-between ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  <span>{statusMessage.text}</span>
                  <button
                    type="button"
                    onClick={() => setStatusMessage(null)}
                    className="text-xs opacity-70 hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Tab 1: Bilingual Copy */}
              {activeTabSection === 'narrative' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Page Title (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title_en || ''}
                        onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Page Title (Somali)
                      </label>
                      <input
                        type="text"
                        value={formData.title_so || ''}
                        onChange={(e) => setFormData({ ...formData, title_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Eyebrow / Subtitle (English)
                      </label>
                      <input
                        type="text"
                        value={formData.subtitle_en || ''}
                        onChange={(e) => setFormData({ ...formData, subtitle_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Eyebrow / Subtitle (Somali)
                      </label>
                      <input
                        type="text"
                        value={formData.subtitle_so || ''}
                        onChange={(e) => setFormData({ ...formData, subtitle_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Hero Headline (English)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.headline_en || ''}
                        onChange={(e) => setFormData({ ...formData, headline_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Hero Headline (Somali)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.headline_so || ''}
                        onChange={(e) => setFormData({ ...formData, headline_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Section Description / Summary (English)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.description_en || ''}
                        onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Section Description / Summary (Somali)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.description_so || ''}
                        onChange={(e) => setFormData({ ...formData, description_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Full Body Narrative (English)
                      </label>
                      <textarea
                        rows={4}
                        value={formData.content_en || ''}
                        onChange={(e) => setFormData({ ...formData, content_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                        placeholder="Detailed narrative or pillar descriptions..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        Full Body Narrative (Somali)
                      </label>
                      <textarea
                        rows={4}
                        value={formData.content_so || ''}
                        onChange={(e) => setFormData({ ...formData, content_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                        placeholder="Qoraal faahfaahsan oo Af-Soomaali ah..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Hero Image */}
              {activeTabSection === 'hero' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-hir-charcoal mb-1">
                      Hero Banner Image
                    </label>
                    <div className="p-4 rounded-2xl border-2 border-dashed border-hir-cream bg-hir-canvas/50 flex flex-col items-center justify-center text-center">
                      {editingPage.hero_image && !selectedFile && (
                        <div className="mb-3 relative w-full max-w-sm h-36 rounded-xl overflow-hidden border border-hir-cream">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getMediaUrl(editingPage.hero_image)}
                            alt={editingPage.title_en}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      {selectedFile && (
                        <div className="mb-3 p-2 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-lg">
                          Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setSelectedFile(e.target.files[0]);
                          }
                        }}
                        className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-hir-deep file:text-white hover:file:bg-hir-supporting"
                      />
                      <p className="text-[11px] text-hir-neutral mt-2">
                        Recommended dimensions: 1920x800px (JPG or WebP, max 2MB).
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: SEO */}
              {activeTabSection === 'seo' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        SEO Meta Title (English)
                      </label>
                      <input
                        type="text"
                        value={formData.seo_title_en || ''}
                        onChange={(e) => setFormData({ ...formData, seo_title_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                        placeholder="e.g. About Us | HIR Media & Innovation Hub"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        SEO Meta Title (Somali)
                      </label>
                      <input
                        type="text"
                        value={formData.seo_title_so || ''}
                        onChange={(e) => setFormData({ ...formData, seo_title_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                        placeholder="e.g. Nagu Saabsan | HIR Media & Innovation Hub"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        SEO Meta Description (English)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.seo_description_en || ''}
                        onChange={(e) => setFormData({ ...formData, seo_description_en: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                        placeholder="Recommended 150-160 characters for Google search snippet..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-hir-charcoal mb-1">
                        SEO Meta Description (Somali)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.seo_description_so || ''}
                        onChange={(e) => setFormData({ ...formData, seo_description_so: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-hir-canvas border border-hir-cream focus:outline-none focus:ring-1 focus:ring-hir-gold"
                        placeholder="Faahfaahin kooban oo ku saabsan boggan..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="pt-4 border-t border-hir-cream flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-hir-deep hover:bg-hir-supporting text-white transition-all shadow-xs flex items-center space-x-1.5"
                >
                  {isSaving ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <span>Save Page Content</span>
                      <svg className="w-3.5 h-3.5 text-hir-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
