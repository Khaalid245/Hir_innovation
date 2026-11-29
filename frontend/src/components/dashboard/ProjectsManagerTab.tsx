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
    setStatus((p as any).status || 'published');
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
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save project.');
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

  const filteredProjects = projects.filter((p) => {
    const matchesDiv = filterDivision === 'all' || p.division === filterDivision;
    const q = searchQuery.toLowerCase();
    const title = (p.title_en || p.title || '').toLowerCase();
    const client = (p.client_en || p.client || '').toLowerCase();
    const matchesSearch = !q || title.includes(q) || client.includes(q);
    return matchesDiv && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Projects & Case Studies Manager
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Add, update, and manage productions, documentary reels, and technological solutions.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-hir-blue hover:bg-hir-blue/95 text-white text-xs font-bold shadow transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Project</span>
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
                ? 'bg-hir-blue text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            All Divisions ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterDivision('media')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterDivision === 'media'
                ? 'bg-hir-blue text-white'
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
                ? 'bg-hir-blue text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            Innovation Hub
          </button>
        </div>

        <div className="w-full sm:w-64">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 text-xs rounded-lg border border-hir-sand focus:outline-none focus:ring-1 focus:ring-hir-blue"
          />
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-canvas border-b border-hir-sand/50 text-hir-slate font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-5 py-3">Project Title</th>
                <th className="px-4 py-3">Division</th>
                <th className="px-4 py-3">Client / Partner</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-sand/30">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-slate">
                    No projects found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p) => {
                  const cover = getMediaUrl(p.cover_image || p.coverImage);
                  const isFeat = Boolean(p.is_featured ?? p.isFeatured);
                  return (
                    <tr key={p.id} className="hover:bg-hir-sand/10 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center space-x-3">
                          <img
                            src={cover}
                            alt=""
                            className="w-10 h-10 object-cover rounded-lg border border-hir-sand/60"
                          />
                          <div>
                            <span className="font-bold text-hir-charcoal block leading-tight">
                              {p.title_en || p.title}
                            </span>
                            <span className="text-[10px] text-hir-slate font-mono">
                              /{p.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          p.division === 'media'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {p.division}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-hir-slate">
                        {p.client_en || p.client || '—'}
                      </td>
                      <td className="px-4 py-3">
                        {isFeat ? (
                          <span className="text-amber-500 font-bold">★ Yes</span>
                        ) : (
                          <span className="text-hir-slate">No</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          (p as any).status === 'draft'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {(p as any).status || 'published'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <Link
                          href={`/projects/${p.slug}`}
                          target="_blank"
                          className="px-2 py-1 rounded bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40 font-semibold"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="px-2 py-1 rounded bg-blue-50 text-hir-blue hover:bg-blue-100 font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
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

      {/* Create / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-hir-sand my-8">
            <div className="flex items-center justify-between pb-4 border-b border-hir-sand/40">
              <h2 className="text-lg font-bold text-hir-charcoal">
                {editingProject ? 'Edit Project' : 'Create New Project'}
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
                    Project Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. Somaliland Tech Documentary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Project Title (Somali)
                  </label>
                  <input
                    type="text"
                    value={titleSo}
                    onChange={(e) => setTitleSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. Filimka Hal-abuurka Somaliland"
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
                    Division
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  >
                    <option value="media">HIR Media</option>
                    <option value="hub">Innovation Hub</option>
                    <option value="both">Both / Institutional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Publishing Status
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Client / Partner (English)
                  </label>
                  <input
                    type="text"
                    value={clientEn}
                    onChange={(e) => setClientEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. UNDP Somaliland"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Category (English)
                  </label>
                  <input
                    type="text"
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. Documentary Production"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Short Summary (English) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Key summary for catalog cards..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Full Narrative / Description (English)
                </label>
                <textarea
                  rows={3}
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Detailed case study narrative..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Video URL (YouTube/Vimeo)
                  </label>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Cover Image File {editingProject ? '(leave blank to keep current)' : '*'}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCoverImageFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-hir-slate file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-hir-canvas file:font-semibold"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-hir-blue focus:ring-hir-blue"
                />
                <label htmlFor="is_featured" className="text-xs font-medium text-hir-charcoal">
                  Feature this project on the Homepage showcase strip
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
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-hir-blue text-white shadow hover:bg-hir-blue/90 disabled:opacity-50"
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
