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
    setStatus((ev as any).status || 'published');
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
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save event.');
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

  const filteredEvents = events.filter((ev) => {
    const isComp = Boolean(ev.is_completed ?? ev.isCompleted);
    if (filterStatus === 'upcoming' && isComp) return false;
    if (filterStatus === 'completed' && !isComp) return false;

    const q = searchQuery.toLowerCase();
    const title = (ev.title_en || ev.title || '').toLowerCase();
    const loc = (ev.location_en || ev.location || '').toLowerCase();
    return !q || title.includes(q) || loc.includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Events & Hackathons Manager
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Organize summits, competitive hackathons, and connect albums to flagship gatherings.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shadow transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Schedule New Event</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-xl border border-hir-sand/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterStatus === 'all'
                ? 'bg-purple-700 text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            All Events ({events.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatus('upcoming')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterStatus === 'upcoming'
                ? 'bg-purple-700 text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            Upcoming
          </button>
          <button
            type="button"
            onClick={() => setFilterStatus('completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterStatus === 'completed'
                ? 'bg-purple-700 text-white'
                : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
            }`}
          >
            Completed
          </button>
        </div>

        <div className="w-full sm:w-64">
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 text-xs rounded-lg border border-hir-sand focus:outline-none focus:ring-1 focus:ring-purple-600"
          />
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-canvas border-b border-hir-sand/50 text-hir-slate font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-5 py-3">Event Title</th>
                <th className="px-4 py-3">Timing & Date</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Albums</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-sand/30">
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-slate">
                    No events found.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev) => {
                  const cover = getMediaUrl(ev.banner_image || ev.bannerImage);
                  const isComp = Boolean(ev.is_completed ?? ev.isCompleted);
                  const dateStr = ev.start_datetime || ev.startDatetime;
                  return (
                    <tr key={ev.id} className="hover:bg-hir-sand/10 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center space-x-3">
                          <img
                            src={cover}
                            alt=""
                            className="w-10 h-10 object-cover rounded-lg border border-hir-sand/60"
                          />
                          <div>
                            <span className="font-bold text-hir-charcoal block leading-tight">
                              {ev.title_en || ev.title}
                            </span>
                            <span className="text-[10px] text-hir-slate font-mono">
                              /{ev.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-hir-slate">
                        {dateStr ? new Date(dateStr).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-4 py-3 text-hir-slate">
                        {ev.location_en || ev.location || 'Hargeisa'}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isComp
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {isComp ? 'Completed' : 'Upcoming'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-hir-blue">
                        {ev.gallery_albums?.length ? `${ev.gallery_albums.length} Linked` : 'None'}
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <Link
                          href={`/events/${ev.slug}`}
                          target="_blank"
                          className="px-2 py-1 rounded bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40 font-semibold"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(ev)}
                          className="px-2 py-1 rounded bg-purple-50 text-purple-700 hover:bg-purple-100 font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(ev)}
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-hir-sand my-8">
            <div className="flex items-center justify-between pb-4 border-b border-hir-sand/40">
              <h2 className="text-lg font-bold text-hir-charcoal">
                {editingEvent ? 'Edit Event' : 'Schedule New Event'}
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
                    Event Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Event Title (Somali)
                  </label>
                  <input
                    type="text"
                    value={titleSo}
                    onChange={(e) => setTitleSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    URL Slug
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
                    Start Date & Time *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={startDatetime}
                    onChange={(e) => setStartDatetime(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    End Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={endDatetime}
                    onChange={(e) => setEndDatetime(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Location (English)
                  </label>
                  <input
                    type="text"
                    value={locationEn}
                    onChange={(e) => setLocationEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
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
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Event Summary (English) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Participation & Agenda Highlights (One item per line)
                </label>
                <textarea
                  rows={3}
                  value={agendaHighlightsEn}
                  onChange={(e) => setAgendaHighlightsEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Keynote Speech&#10;Panel Discussion with Leaders&#10;Hands-on Pitch Sprint"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Banner Image {editingEvent ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setBannerImageFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-slate file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-hir-canvas file:font-semibold"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="completed_override"
                  checked={isCompletedOverride}
                  onChange={(e) => setIsCompletedOverride(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="completed_override" className="text-xs font-medium text-hir-charcoal">
                  Mark as Completed (Manual override regardless of dates)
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
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-700 text-white shadow hover:bg-purple-800 disabled:opacity-50"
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
