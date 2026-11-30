'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { API_BASE_URL, getMediaUrl } from '@/lib/api';
import { NewsItem } from '@/lib/types';

interface NewsManagerTabProps {
  articles: NewsItem[];
  onRefresh: () => void;
  token: string | null;
}

export default function NewsManagerTab({
  articles,
  onRefresh,
  token,
}: NewsManagerTabProps) {
  const [filterDivision, setFilterDivision] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'featured' | 'title_asc' | 'title_desc'>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [titleEn, setTitleEn] = useState('');
  const [titleSo, setTitleSo] = useState('');
  const [slug, setSlug] = useState('');
  const [division, setDivision] = useState<'media' | 'hub' | 'both'>('both');
  const [categoryEn, setCategoryEn] = useState('Insights');
  const [authorName, setAuthorName] = useState('HIR Editorial Team');
  const [readingTime, setReadingTime] = useState<number>(3);
  const [excerptEn, setExcerptEn] = useState('');
  const [excerptSo, setExcerptSo] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [contentSo, setContentSo] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [featuredImageFile, setFeaturedImageFile] = useState<File | null>(null);

  const openCreateModal = () => {
    setEditingArticle(null);
    setTitleEn('');
    setTitleSo('');
    setSlug('');
    setDivision('both');
    setCategoryEn('Insights');
    setAuthorName('HIR Editorial Team');
    setReadingTime(3);
    setExcerptEn('');
    setExcerptSo('');
    setContentEn('');
    setContentSo('');
    setIsFeatured(false);
    setStatus('published');
    setFeaturedImageFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (a: NewsItem) => {
    setEditingArticle(a);
    setTitleEn(a.title_en || a.title || '');
    setTitleSo(a.title_so || '');
    setSlug(a.slug || '');
    setDivision(a.division || 'both');
    setCategoryEn(a.category_en || a.category || 'Insights');
    setAuthorName(a.author_name || a.author || 'HIR Editorial Team');
    setReadingTime(a.reading_time_minutes || a.readTime || 3);
    setExcerptEn(a.excerpt_en || a.excerpt || '');
    setExcerptSo(a.excerpt_so || '');
    setContentEn(a.content_en || '');
    setContentSo(a.content_so || '');
    setIsFeatured(Boolean(a.is_featured));
    setStatus(a.status === 'draft' ? 'draft' : 'published');
    setFeaturedImageFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    const formData = new FormData();
    formData.append('title_en', titleEn);
    if (titleSo) formData.append('title_so', titleSo);
    if (slug) formData.append('slug', slug);
    formData.append('division', division);
    formData.append('category_en', categoryEn);
    formData.append('author_name', authorName);
    formData.append('reading_time_minutes', String(readingTime));
    formData.append('excerpt_en', excerptEn);
    if (excerptSo) formData.append('excerpt_so', excerptSo);
    formData.append('content_en', contentEn);
    if (contentSo) formData.append('content_so', contentSo);
    formData.append('is_featured', isFeatured ? 'true' : 'false');
    formData.append('status', status);

    if (featuredImageFile) {
      formData.append('featured_image', featuredImageFile);
    }

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const isEdit = Boolean(editingArticle);
      const url = isEdit
        ? `${API_BASE_URL}/news/${editingArticle?.slug}/`
        : `${API_BASE_URL}/news/`;
      const method = isEdit ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers,
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(JSON.stringify(errData));
      }

      setIsModalOpen(false);
      onRefresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save article.';
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (a: NewsItem) => {
    if (!confirm(`Are you sure you want to delete article "${a.title_en || a.title}"?`)) {
      return;
    }

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/news/${a.slug}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        onRefresh();
      } else {
        alert('Could not delete article.');
      }
    } catch {
      alert('Error connecting to backend.');
    }
  };

  const filteredArticles = articles
    .filter((a) => {
      const matchesDiv = filterDivision === 'all' || a.division === filterDivision;
      const matchesStatus =
        filterStatus === 'all' ||
        (filterStatus === 'published' && (a.status === 'published' || !a.status)) ||
        (filterStatus === 'draft' && a.status === 'draft');
      const q = searchQuery.toLowerCase();
      const title = (a.title_en || a.title || '').toLowerCase();
      const cat = (a.category_en || a.category || '').toLowerCase();
      const matchesSearch = !q || title.includes(q) || cat.includes(q);
      return matchesDiv && matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'featured') {
        const featA = a.is_featured ? 1 : 0;
        const featB = b.is_featured ? 1 : 0;
        if (featA !== featB) return featB - featA;
        return (b.id || 0) - (a.id || 0);
      }
      if (sortBy === 'newest') {
        return (b.id || 0) - (a.id || 0);
      }
      if (sortBy === 'oldest') {
        return (a.id || 0) - (b.id || 0);
      }
      if (sortBy === 'title_asc') {
        return (a.title_en || a.title || '').localeCompare(b.title_en || b.title || '');
      }
      if (sortBy === 'title_desc') {
        return (b.title_en || b.title || '').localeCompare(a.title_en || a.title || '');
      }
      return 0;
    });

  return (
    <div className="space-y-5">
      {/* Friendly Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-hir-deep tracking-tight">
              News &amp; Insights
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-hir-cream/70 text-hir-neutral-dark border border-hir-cream">
              {articles.length} Total
            </span>
          </div>
          <p className="text-xs text-hir-neutral mt-0.5">
            Publish institutional press releases, sector analyses, and select flagship lead stories.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold shadow-xs transition-all"
        >
          <span className="text-hir-gold-light text-base leading-none font-bold">+</span>
          <span>Write Story</span>
        </button>
      </div>

      {/* Integrated Filter, Sort & Search Bar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-hir-cream flex flex-col md:flex-row md:items-center md:justify-between gap-3 shadow-2xs">
        {/* Division & Status Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Division Pills */}
          <div className="flex items-center space-x-1 p-0.5 rounded-xl bg-hir-canvas border border-hir-cream">
            <button
              type="button"
              onClick={() => setFilterDivision('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                filterDivision === 'all'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'text-hir-charcoal hover:text-hir-deep'
              }`}
            >
              All ({articles.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterDivision('media')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                filterDivision === 'media'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'text-hir-charcoal hover:text-hir-deep'
              }`}
            >
              Media
            </button>
            <button
              type="button"
              onClick={() => setFilterDivision('hub')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                filterDivision === 'hub'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'text-hir-charcoal hover:text-hir-deep'
              }`}
            >
              Hub
            </button>
          </div>

          {/* Status Pills */}
          <div className="flex items-center space-x-1 p-0.5 rounded-xl bg-hir-canvas border border-hir-cream">
            <button
              type="button"
              onClick={() => setFilterStatus('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterStatus === 'all'
                  ? 'bg-hir-charcoal text-white shadow-xs font-semibold'
                  : 'text-hir-neutral hover:text-hir-charcoal'
              }`}
            >
              All Status
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus('published')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterStatus === 'published'
                  ? 'bg-emerald-700 text-white shadow-xs font-semibold'
                  : 'text-hir-neutral hover:text-hir-charcoal'
              }`}
            >
              Published
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus('draft')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterStatus === 'draft'
                  ? 'bg-amber-600 text-white shadow-xs font-semibold'
                  : 'text-hir-neutral hover:text-hir-charcoal'
              }`}
            >
              Draft
            </button>
          </div>
        </div>

        {/* Sort & Search Controls */}
        <div className="flex items-center space-x-2 w-full md:w-auto">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 text-xs rounded-xl border border-hir-cream bg-hir-canvas/70 text-hir-charcoal font-semibold focus:outline-none focus:ring-1 focus:ring-hir-gold"
            aria-label="Sort articles"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="featured">Sort: Featured First</option>
            <option value="title_asc">Sort: Title (A-Z)</option>
            <option value="title_desc">Sort: Title (Z-A)</option>
          </select>

          {/* Search Box */}
          <div className="relative flex-1 md:w-56">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-hir-cream text-hir-charcoal focus:outline-none focus:border-hir-gold focus:ring-1 focus:ring-hir-gold bg-hir-canvas/40"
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

      {/* Articles Table */}
      <div className="bg-white rounded-2xl border border-hir-cream shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-cream/40 border-b border-hir-cream text-hir-neutral-dark font-bold uppercase tracking-[0.1em] text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Article Title</th>
                <th className="px-4 py-3.5">Division</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Lead Story</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-cream/60">
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-neutral">
                    No articles found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredArticles.map((a) => {
                  const cover = getMediaUrl(a.featured_image || a.featuredImage);
                  const isLead = Boolean(a.is_featured);
                  return (
                    <tr key={a.id} className="hover:bg-hir-cream/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center space-x-3">
                          <img
                            src={cover}
                            alt=""
                            className="w-12 h-10 object-cover rounded-hir-card border border-hir-cream"
                          />
                          <div>
                            <span className="font-bold text-hir-charcoal block leading-tight">
                              {a.title_en || a.title}
                            </span>
                            <span className="text-[10px] text-hir-neutral font-mono">
                              /{a.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-hir-gold/15 text-hir-supporting border border-hir-gold/30">
                          {a.division}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-hir-neutral">
                        {a.category_en || a.category || 'Insights'}
                      </td>
                      <td className="px-4 py-3.5">
                        {isLead ? (
                          <span className="text-hir-gold font-bold">★ Lead Story</span>
                        ) : (
                          <span className="text-hir-neutral/60">Standard</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          a.status === 'draft'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {a.status || 'published'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
                        <Link
                          href={`/news/${a.slug}`}
                          target="_blank"
                          className="px-2.5 py-1 rounded-hir-card bg-white hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream font-medium"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(a)}
                          className="px-2.5 py-1 rounded-hir-card bg-hir-cream/50 hover:bg-hir-deep hover:text-white text-hir-deep border border-hir-cream font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(a)}
                          className="px-2.5 py-1 rounded-hir-card bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-hir-card max-w-2xl w-full p-4 sm:p-8 shadow-xl border border-hir-cream my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-hir-cream">
              <h2 className="text-lg font-serif font-bold text-hir-deep">
                {editingArticle ? 'Edit Article & Insight' : 'Write New Editorial Article'}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-hir-neutral hover:text-hir-deep font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-hir-card bg-rose-50 text-rose-800 border border-rose-200 text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Article Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                    placeholder="e.g. HIR Launches Tech Incubation Cohort 2026"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Article Title (Somali)
                  </label>
                  <input
                    type="text"
                    value={titleSo}
                    onChange={(e) => setTitleSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                    placeholder="e.g. HIR Oo Daahfurtay Dufcadda Cusub..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    URL Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream font-mono"
                    placeholder="auto-generated"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Division Focus
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value as 'media' | 'hub' | 'both')}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  >
                    <option value="both">Shared / Institutional</option>
                    <option value="media">HIR Media</option>
                    <option value="hub">Innovation Hub</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Category (English)
                  </label>
                  <input
                    type="text"
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Author Name
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Read Time (mins)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={readingTime}
                    onChange={(e) => setReadingTime(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Excerpt / Lead Paragraph (English) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={excerptEn}
                  onChange={(e) => setExcerptEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  placeholder="Short teaser summary for editorial cards..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Full Article Body (English) *
                </label>
                <textarea
                  required
                  rows={4}
                  value={contentEn}
                  onChange={(e) => setContentEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold font-mono"
                  placeholder="Full narrative article text..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Featured Cover Image {editingArticle ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFeaturedImageFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-neutral file:mr-2 file:py-1.5 file:px-3 file:rounded-hir-card file:border-0 file:bg-hir-canvas file:font-semibold file:text-hir-charcoal"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="lead_story"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-hir-deep focus:ring-hir-gold"
                />
                <label htmlFor="lead_story" className="text-xs font-medium text-hir-charcoal">
                  Set as Featured Lead Story on the News section &amp; Homepage
                </label>
              </div>

              <div className="pt-4 border-t border-hir-cream flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-hir-card text-xs font-semibold bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-hir-card text-xs font-semibold bg-hir-deep text-white shadow-sm hover:bg-hir-supporting disabled:opacity-50 transition-all"
                >
                  {saving ? 'Saving...' : editingArticle ? 'Update Article' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
