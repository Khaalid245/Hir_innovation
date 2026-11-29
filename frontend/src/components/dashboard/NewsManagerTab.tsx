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
    setStatus((a as any).status || 'published');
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
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save article.');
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

  const filteredArticles = articles.filter((a) => {
    const matchesDiv = filterDivision === 'all' || a.division === filterDivision;
    const q = searchQuery.toLowerCase();
    const title = (a.title_en || a.title || '').toLowerCase();
    const cat = (a.category_en || a.category || '').toLowerCase();
    const matchesSearch = !q || title.includes(q) || cat.includes(q);
    return matchesDiv && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            News & Editorial Dispatches
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Publish press announcements, industry insights, and highlight lead featured stories.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Write New Article</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-hir-sand/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setFilterDivision('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterDivision === 'all'
                ? 'bg-amber-600 text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            All Articles ({articles.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterDivision('media')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterDivision === 'media'
                ? 'bg-amber-600 text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            HIR Media
          </button>
          <button
            type="button"
            onClick={() => setFilterDivision('hub')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterDivision === 'hub'
                ? 'bg-amber-600 text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            Innovation Hub
          </button>
        </div>

        <div className="w-full sm:w-64">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 text-xs rounded-lg border border-hir-sand focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-canvas border-b border-hir-sand/50 text-hir-slate font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-5 py-3">Article Title</th>
                <th className="px-4 py-3">Division</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Lead Story</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-sand/30">
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-slate">
                    No articles found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredArticles.map((a) => {
                  const cover = getMediaUrl(a.featured_image || a.featuredImage);
                  const isLead = Boolean(a.is_featured);
                  return (
                    <tr key={a.id} className="hover:bg-hir-sand/10 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center space-x-3">
                          <img
                            src={cover}
                            alt=""
                            className="w-10 h-10 object-cover rounded-lg border border-hir-sand/60"
                          />
                          <div>
                            <span className="font-bold text-hir-charcoal block leading-tight">
                              {a.title_en || a.title}
                            </span>
                            <span className="text-[10px] text-hir-slate font-mono">
                              /{a.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-800">
                          {a.division}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-hir-slate">
                        {a.category_en || a.category || 'Insights'}
                      </td>
                      <td className="px-4 py-3">
                        {isLead ? (
                          <span className="text-amber-600 font-bold">★ Lead Story</span>
                        ) : (
                          <span className="text-hir-slate">Standard</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          (a as any).status === 'draft'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {(a as any).status || 'published'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <Link
                          href={`/news/${a.slug}`}
                          target="_blank"
                          className="px-2 py-1 rounded bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40 font-semibold"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(a)}
                          className="px-2 py-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-100 font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(a)}
                          className="px-2 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 font-semibold"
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
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-hir-sand my-8">
            <div className="flex items-center justify-between pb-4 border-b border-hir-sand/40">
              <h2 className="text-lg font-bold text-hir-charcoal">
                {editingArticle ? 'Edit Article' : 'Write New Article'}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-hir-slate hover:text-hir-charcoal font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Article Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. HIR Launches Tech Incubation Cohort 2026"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Article Title (Somali)
                  </label>
                  <input
                    type="text"
                    value={titleSo}
                    onChange={(e) => setTitleSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. HIR Oo Daahfurtay Dufcadda Cusub..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    URL Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand font-mono"
                    placeholder="auto-generated"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Division Focus
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  >
                    <option value="both">Shared / Institutional</option>
                    <option value="media">HIR Media</option>
                    <option value="hub">Innovation Hub</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Category (English)
                  </label>
                  <input
                    type="text"
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Author Name
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Read Time (mins)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={readingTime}
                    onChange={(e) => setReadingTime(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Excerpt / Lead Paragraph (English) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={excerptEn}
                  onChange={(e) => setExcerptEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Short teaser summary..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Full Article Body (English) *
                </label>
                <textarea
                  required
                  rows={4}
                  value={contentEn}
                  onChange={(e) => setContentEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand font-mono"
                  placeholder="Full article content narrative..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Featured Cover Image {editingArticle ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFeaturedImageFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-slate file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-hir-canvas file:font-semibold"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="lead_story"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <label htmlFor="lead_story" className="text-xs font-medium text-hir-charcoal">
                  Set as Featured Lead Story on the News section & Homepage
                </label>
              </div>

              <div className="pt-4 border-t border-hir-sand/40 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-hir-canvas hover:bg-hir-sand/40 text-hir-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white shadow hover:bg-amber-700 disabled:opacity-50"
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
