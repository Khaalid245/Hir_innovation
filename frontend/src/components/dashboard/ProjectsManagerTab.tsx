'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { API_BASE_URL, getMediaUrl } from '@/lib/api';
import { ProjectItem } from '@/lib/types';

interface ProjectsManagerTabProps {
  projects: ProjectItem[];
  onRefresh: () => void;
  token: string | null;
}

export default function ProjectsManagerTab({
  projects,
  onRefresh,
  token,
}: ProjectsManagerTabProps) {
  const [filterDivision, setFilterDivision] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'oldest' | 'title_asc' | 'title_desc'>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [titleEn, setTitleEn] = useState('');
  const [titleSo, setTitleSo] = useState('');
  const [slug, setSlug] = useState('');
  const [division, setDivision] = useState<'media' | 'hub' | 'both'>('media');
  const [clientEn, setClientEn] = useState('');
  const [categoryEn, setCategoryEn] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [summarySo, setSummarySo] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [descriptionSo, setDescriptionSo] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);

  const openCreateModal = () => {
    setEditingProject(null);
    setTitleEn('');
    setTitleSo('');
    setSlug('');
    setDivision('media');
    setClientEn('');
    setCategoryEn('');
    setSummaryEn('');
    setSummarySo('');
    setDescriptionEn('');
    setDescriptionSo('');
    setVideoUrl('');
    setIsFeatured(false);
    setStatus('published');
    setCoverImageFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (p: ProjectItem) => {
    setEditingProject(p);
    setTitleEn(p.title_en || p.title || '');
    setTitleSo(p.title_so || '');
    setSlug(p.slug || '');
    setDivision(p.division || 'media');
    setClientEn(p.client_en || p.client || '');
    setCategoryEn(p.category_en || p.category || '');
    setSummaryEn(p.summary_en || p.summary || '');
    setSummarySo(p.summary_so || '');
    setDescriptionEn(p.description_en || '');
    setDescriptionSo(p.description_so || '');
    setVideoUrl(p.video_url || p.videoUrl || '');
    setIsFeatured(Boolean(p.is_featured ?? p.isFeatured));
    setStatus(p.status === 'draft' ? 'draft' : 'published');
    setCoverImageFile(null);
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
    if (clientEn) formData.append('client_en', clientEn);
    if (categoryEn) formData.append('category_en', categoryEn);
    formData.append('summary_en', summaryEn);
    if (summarySo) formData.append('summary_so', summarySo);
    if (descriptionEn) formData.append('description_en', descriptionEn);
    if (descriptionSo) formData.append('description_so', descriptionSo);
    if (videoUrl) formData.append('video_url', videoUrl);
    formData.append('is_featured', isFeatured ? 'true' : 'false');
    formData.append('status', status);

    if (coverImageFile) {
      formData.append('cover_image', coverImageFile);
    }

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const isEdit = Boolean(editingProject);
      const url = isEdit
        ? `${API_BASE_URL}/projects/${editingProject?.slug}/`
        : `${API_BASE_URL}/projects/`;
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
      const msg = err instanceof Error ? err.message : 'Failed to save project.';
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: ProjectItem) => {
    if (!confirm(`Are you sure you want to delete project "${p.title_en || p.title}"?`)) {
      return;
    }

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/projects/${p.slug}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        onRefresh();
      } else {
        alert('Could not delete project.');
      }
    } catch {
      alert('Error connecting to backend.');
    }
  };

  const filteredProjects = projects
    .filter((p) => {
      const matchesDiv = filterDivision === 'all' || p.division === filterDivision;
      const matchesStatus =
        filterStatus === 'all' ||
        (filterStatus === 'published' && (p.status === 'published' || !p.status)) ||
        (filterStatus === 'draft' && p.status === 'draft');
      const q = searchQuery.toLowerCase();
      const title = (p.title_en || p.title || '').toLowerCase();
      const client = (p.client_en || p.client || '').toLowerCase();
      const matchesSearch = !q || title.includes(q) || client.includes(q);
      return matchesDiv && matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'featured') {
        const featA = a.is_featured ?? a.isFeatured ? 1 : 0;
        const featB = b.is_featured ?? b.isFeatured ? 1 : 0;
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
              Projects &amp; Case Studies
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-hir-cream/70 text-hir-neutral-dark border border-hir-cream">
              {projects.length} Total
            </span>
          </div>
          <p className="text-xs text-hir-neutral mt-0.5">
            Documentaries, digital campaigns, agritech telemetry platforms, and showreel videos.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold shadow-xs transition-all"
        >
          <span className="text-hir-gold-light text-base leading-none font-bold">+</span>
          <span>New Case Study</span>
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
              All ({projects.length})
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
            aria-label="Sort projects"
          >
            <option value="featured">Sort: Featured First</option>
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="title_asc">Sort: Title (A-Z)</option>
            <option value="title_desc">Sort: Title (Z-A)</option>
          </select>

          {/* Search Box */}
          <div className="relative flex-1 md:w-56">
            <input
              type="text"
              placeholder="Search title, client..."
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

      {/* Projects Table */}
      <div className="bg-white rounded-2xl border border-hir-cream shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-cream/40 border-b border-hir-cream text-hir-neutral-dark font-bold uppercase tracking-[0.1em] text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Case Study Title</th>
                <th className="px-4 py-3.5">Division</th>
                <th className="px-4 py-3.5">Client / Partner</th>
                <th className="px-4 py-3.5">Strip</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-cream/60">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-neutral">
                    No projects found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p) => {
                  const cover = getMediaUrl(p.cover_image || p.coverImage);
                  const isFeat = Boolean(p.is_featured ?? p.isFeatured);
                  return (
                    <tr key={p.id} className="hover:bg-hir-cream/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center space-x-3">
                          <img
                            src={cover}
                            alt=""
                            className="w-12 h-10 object-cover rounded-hir-card border border-hir-cream"
                          />
                          <div>
                            <span className="font-bold text-hir-charcoal block leading-tight">
                              {p.title_en || p.title}
                            </span>
                            <span className="text-[10px] text-hir-neutral font-mono">
                              /{p.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          p.division === 'media'
                            ? 'bg-hir-gold/15 text-hir-supporting border border-hir-gold/30'
                            : 'bg-hir-deep/10 text-hir-deep border border-hir-deep/20'
                        }`}>
                          {p.division}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-hir-neutral">
                        {p.client_en || p.client || '—'}
                      </td>
                      <td className="px-4 py-3.5">
                        {isFeat ? (
                          <span className="text-hir-gold font-bold">★ Featured</span>
                        ) : (
                          <span className="text-hir-neutral/60">Standard</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.status === 'draft'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {p.status || 'published'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
                        <Link
                          href={`/projects/${p.slug}`}
                          target="_blank"
                          className="px-2.5 py-1 rounded-hir-card bg-white hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream font-medium"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="px-2.5 py-1 rounded-hir-card bg-hir-cream/50 hover:bg-hir-deep hover:text-white text-hir-deep border border-hir-cream font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-hir-card max-w-2xl w-full p-4 sm:p-8 shadow-xl border border-hir-cream my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-hir-cream">
              <h2 className="text-lg font-serif font-bold text-hir-deep">
                {editingProject ? 'Edit Project Case Study' : 'Create New Project Case Study'}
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
                    Project Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                    placeholder="e.g. Somaliland Tech Documentary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Project Title (Somali)
                  </label>
                  <input
                    type="text"
                    value={titleSo}
                    onChange={(e) => setTitleSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                    placeholder="e.g. Filimka Hal-abuurka Somaliland"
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
                    <option value="media">HIR Media</option>
                    <option value="hub">Innovation Hub</option>
                    <option value="both">Both / Institutional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Publishing Status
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Client / Partner (English)
                  </label>
                  <input
                    type="text"
                    value={clientEn}
                    onChange={(e) => setClientEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                    placeholder="e.g. UNDP Somaliland"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Category (English)
                  </label>
                  <input
                    type="text"
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                    placeholder="e.g. Documentary Production"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Short Summary (English) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  placeholder="Key summary for catalog cards..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Full Description / Narrative (English)
                </label>
                <textarea
                  rows={3}
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  placeholder="Detailed case study background, objectives, and impact..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Video URL (YouTube / Vimeo)
                  </label>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold font-mono"
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Cover Image {editingProject ? '(leave blank to keep current)' : '*'}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCoverImageFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-hir-neutral file:mr-2 file:py-1.5 file:px-3 file:rounded-hir-card file:border-0 file:bg-hir-canvas file:font-semibold file:text-hir-charcoal"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-hir-deep focus:ring-hir-gold"
                />
                <label htmlFor="is_featured" className="text-xs font-medium text-hir-charcoal">
                  Feature this project on the Homepage showcase strip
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
                  {saving ? 'Saving...' : editingProject ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
