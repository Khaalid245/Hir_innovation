'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { API_BASE_URL, getMediaUrl } from '@/lib/api';
import { EventItem } from '@/lib/types';

interface EventsManagerTabProps {
  events: EventItem[];
  onRefresh: () => void;
  token: string | null;
}

export default function EventsManagerTab({
  events,
  onRefresh,
  token,
}: EventsManagerTabProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [filterDivision, setFilterDivision] = useState<'all' | 'media' | 'hub'>('all');
  const [sortBy, setSortBy] = useState<'chronological' | 'reverse_chrono' | 'title_asc'>('chronological');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [titleEn, setTitleEn] = useState('');
  const [titleSo, setTitleSo] = useState('');
  const [slug, setSlug] = useState('');
  const [division, setDivision] = useState<'media' | 'hub' | 'both'>('both');
  const [categoryEn, setCategoryEn] = useState('Community & Training');
  const [startDatetime, setStartDatetime] = useState('');
  const [endDatetime, setEndDatetime] = useState('');
  const [locationEn, setLocationEn] = useState('Hargeisa, Somaliland');
  const [summaryEn, setSummaryEn] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [agendaHighlightsEn, setAgendaHighlightsEn] = useState('');
  const [isCompletedOverride, setIsCompletedOverride] = useState(false);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [bannerImageFile, setBannerImageFile] = useState<File | null>(null);

  const openCreateModal = () => {
    setEditingEvent(null);
    setTitleEn('');
    setTitleSo('');
    setSlug('');
    setDivision('both');
    setCategoryEn('Community & Training');
    setStartDatetime(new Date().toISOString().slice(0, 16));
    setEndDatetime('');
    setLocationEn('Hargeisa, Somaliland');
    setSummaryEn('');
    setDescriptionEn('');
    setAgendaHighlightsEn('');
    setIsCompletedOverride(false);
    setStatus('published');
    setBannerImageFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (ev: EventItem) => {
    setEditingEvent(ev);
    setTitleEn(ev.title_en || ev.title || '');
    setTitleSo(ev.title_so || '');
    setSlug(ev.slug || '');
    setDivision(ev.division || 'both');
    setCategoryEn(ev.category_en || ev.category || 'Community & Training');
    const start = ev.start_datetime || ev.startDatetime;
    setStartDatetime(start ? new Date(start).toISOString().slice(0, 16) : '');
    const end = ev.end_datetime || ev.endDatetime;
    setEndDatetime(end ? new Date(end).toISOString().slice(0, 16) : '');
    setLocationEn(ev.location_en || ev.location || 'Hargeisa, Somaliland');
    setSummaryEn(ev.summary_en || ev.summary || '');
    setDescriptionEn(ev.description_en || '');
    setAgendaHighlightsEn(ev.agenda_highlights_en || '');
    setIsCompletedOverride(Boolean((ev as any).is_completed_override));
    setStatus((ev as any).status === 'draft' ? 'draft' : 'published');
    setBannerImageFile(null);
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
    if (startDatetime) formData.append('start_datetime', new Date(startDatetime).toISOString());
    if (endDatetime) formData.append('end_datetime', new Date(endDatetime).toISOString());
    formData.append('location_en', locationEn);
    formData.append('summary_en', summaryEn);
    if (descriptionEn) formData.append('description_en', descriptionEn);
    if (agendaHighlightsEn) formData.append('agenda_highlights_en', agendaHighlightsEn);
    formData.append('is_completed_override', isCompletedOverride ? 'true' : 'false');
    formData.append('status', status);

    if (bannerImageFile) {
      formData.append('banner_image', bannerImageFile);
    }

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const isEdit = Boolean(editingEvent);
      const url = isEdit
        ? `${API_BASE_URL}/events/${editingEvent?.slug}/`
        : `${API_BASE_URL}/events/`;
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
      const msg = err instanceof Error ? err.message : 'Failed to save event.';
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (ev: EventItem) => {
    if (!confirm(`Are you sure you want to delete event "${ev.title_en || ev.title}"?`)) {
      return;
    }

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/events/${ev.slug}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        onRefresh();
      } else {
        alert('Could not delete event.');
      }
    } catch {
      alert('Error connecting to backend.');
    }
  };

  const filteredEvents = events
    .filter((ev) => {
      const isComp = Boolean(ev.is_completed ?? ev.isCompleted);
      if (filterStatus === 'upcoming' && isComp) return false;
      if (filterStatus === 'completed' && !isComp) return false;

      const matchesDiv = filterDivision === 'all' || ev.division === filterDivision;

      const q = searchQuery.toLowerCase();
      const title = (ev.title_en || ev.title || '').toLowerCase();
      const loc = (ev.location_en || ev.location || '').toLowerCase();
      const matchesSearch = !q || title.includes(q) || loc.includes(q);
      return matchesDiv && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'chronological') {
        const dateA = new Date(a.start_datetime || a.startDatetime || 0).getTime();
        const dateB = new Date(b.start_datetime || b.startDatetime || 0).getTime();
        return dateA - dateB;
      }
      if (sortBy === 'reverse_chrono') {
        const dateA = new Date(a.start_datetime || a.startDatetime || 0).getTime();
        const dateB = new Date(b.start_datetime || b.startDatetime || 0).getTime();
        return dateB - dateA;
      }
      if (sortBy === 'title_asc') {
        return (a.title_en || a.title || '').localeCompare(b.title_en || b.title || '');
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
              Events &amp; Summits
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-hir-cream/70 text-hir-neutral-dark border border-hir-cream">
              {events.length} Total
            </span>
          </div>
          <p className="text-xs text-hir-neutral mt-0.5">
            Organize youth digital media summits, technology sprints, and link gallery albums.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold shadow-xs transition-all"
        >
          <span className="text-hir-gold-light text-base leading-none font-bold">+</span>
          <span>Schedule Event</span>
        </button>
      </div>

      {/* Integrated Filter, Sort & Search */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-hir-cream flex flex-col md:flex-row md:items-center md:justify-between gap-3 shadow-2xs">
        {/* Timing Status & Division Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Pills */}
          <div className="flex items-center space-x-1 p-0.5 rounded-xl bg-hir-canvas border border-hir-cream">
            <button
              type="button"
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                filterStatus === 'all'
                  ? 'bg-hir-deep text-white shadow-xs'
                  : 'text-hir-charcoal hover:text-hir-deep'
              }`}
            >
              All ({events.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus('upcoming')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                filterStatus === 'upcoming'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-hir-charcoal hover:text-hir-deep'
              }`}
            >
              Upcoming
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus('completed')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                filterStatus === 'completed'
                  ? 'bg-hir-charcoal text-white shadow-xs'
                  : 'text-hir-charcoal hover:text-hir-deep'
              }`}
            >
              Past
            </button>
          </div>

          {/* Division Pills */}
          <div className="flex items-center space-x-1 p-0.5 rounded-xl bg-hir-canvas border border-hir-cream">
            <button
              type="button"
              onClick={() => setFilterDivision('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterDivision === 'all'
                  ? 'bg-hir-deep text-white shadow-xs font-semibold'
                  : 'text-hir-neutral hover:text-hir-charcoal'
              }`}
            >
              All Div
            </button>
            <button
              type="button"
              onClick={() => setFilterDivision('media')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterDivision === 'media'
                  ? 'bg-hir-deep text-white shadow-xs font-semibold'
                  : 'text-hir-neutral hover:text-hir-charcoal'
              }`}
            >
              Media
            </button>
            <button
              type="button"
              onClick={() => setFilterDivision('hub')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterDivision === 'hub'
                  ? 'bg-hir-deep text-white shadow-xs font-semibold'
                  : 'text-hir-neutral hover:text-hir-charcoal'
              }`}
            >
              Hub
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
            aria-label="Sort events"
          >
            <option value="chronological">Date: Earliest First</option>
            <option value="reverse_chrono">Date: Latest First</option>
            <option value="title_asc">Title: (A-Z)</option>
          </select>

          {/* Search Box */}
          <div className="relative flex-1 md:w-56">
            <input
              type="text"
              placeholder="Search title, location..."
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

      {/* Events Table */}
      <div className="bg-white rounded-2xl border border-hir-cream shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-cream/40 border-b border-hir-cream text-hir-neutral-dark font-bold uppercase tracking-[0.1em] text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Event Title</th>
                <th className="px-4 py-3.5">Schedule Date</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Lifecycle</th>
                <th className="px-4 py-3.5">Linked Albums</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-cream/60">
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-neutral">
                    No events found.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev) => {
                  const cover = getMediaUrl(ev.banner_image || ev.bannerImage);
                  const isComp = Boolean(ev.is_completed ?? ev.isCompleted);
                  const dateStr = ev.start_datetime || ev.startDatetime;
                  return (
                    <tr key={ev.id} className="hover:bg-hir-cream/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center space-x-3">
                          <img
                            src={cover}
                            alt=""
                            className="w-12 h-10 object-cover rounded-hir-card border border-hir-cream"
                          />
                          <div>
                            <span className="font-bold text-hir-charcoal block leading-tight">
                              {ev.title_en || ev.title}
                            </span>
                            <span className="text-[10px] text-hir-neutral font-mono">
                              /{ev.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-hir-neutral">
                        {dateStr ? new Date(dateStr).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-4 py-3.5 text-hir-neutral">
                        {ev.location_en || ev.location || 'Hargeisa'}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${isComp
                            ? 'bg-hir-cream/60 text-hir-neutral border border-hir-cream'
                            : 'bg-hir-gold/15 text-hir-supporting border border-hir-gold/30'
                          }`}>
                          {isComp ? 'Completed' : 'Upcoming'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-hir-deep">
                        {ev.gallery_albums?.length ? `${ev.gallery_albums.length} Linked Album(s)` : 'None'}
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
                        <Link
                          href={`/events/${ev.slug}`}
                          target="_blank"
                          className="px-2.5 py-1 rounded-hir-card bg-white hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream font-medium"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(ev)}
                          className="px-2.5 py-1 rounded-hir-card bg-hir-cream/50 hover:bg-hir-deep hover:text-white text-hir-deep border border-hir-cream font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(ev)}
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
                {editingEvent ? 'Edit Event & Agenda' : 'Schedule New Event & Gathering'}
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
                    Event Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Event Title (Somali)
                  </label>
                  <input
                    type="text"
                    value={titleSo}
                    onChange={(e) => setTitleSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    URL Slug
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
                    Start Date &amp; Time *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={startDatetime}
                    onChange={(e) => setStartDatetime(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    End Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    value={endDatetime}
                    onChange={(e) => setEndDatetime(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Location (English)
                  </label>
                  <input
                    type="text"
                    value={locationEn}
                    onChange={(e) => setLocationEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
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
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Event Summary (English) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Participation &amp; Agenda Highlights (One item per line)
                </label>
                <textarea
                  rows={3}
                  value={agendaHighlightsEn}
                  onChange={(e) => setAgendaHighlightsEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold font-mono"
                  placeholder="Keynote Presentation&#10;Panel Discussion with Industry Leaders&#10;Competitive Pitching Round"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Banner Image {editingEvent ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setBannerImageFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-neutral file:mr-2 file:py-1.5 file:px-3 file:rounded-hir-card file:border-0 file:bg-hir-canvas file:font-semibold file:text-hir-charcoal"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="completed_override"
                  checked={isCompletedOverride}
                  onChange={(e) => setIsCompletedOverride(e.target.checked)}
                  className="rounded text-hir-deep focus:ring-hir-gold"
                />
                <label htmlFor="completed_override" className="text-xs font-medium text-hir-charcoal">
                  Force Mark as Completed (Manual override regardless of dates)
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
                  {saving ? 'Saving...' : editingEvent ? 'Update Event' : 'Schedule Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
