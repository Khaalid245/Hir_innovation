'use client';

import React, { useState } from 'react';
import { API_BASE_URL, getMediaUrl } from '@/lib/api';
import { TeamMemberItem } from '@/lib/types';

interface TeamManagerTabProps {
  team: TeamMemberItem[];
  onRefresh: () => void;
  token: string | null;
}

export default function TeamManagerTab({
  team,
  onRefresh,
  token,
}: TeamManagerTabProps) {
  const [filterDivision, setFilterDivision] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'hierarchy' | 'name_asc' | 'division'>('hierarchy');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMemberItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [positionEn, setPositionEn] = useState('');
  const [positionSo, setPositionSo] = useState('');
  const [division, setDivision] = useState<'media' | 'hub' | 'both'>('both');
  const [bioEn, setBioEn] = useState('');
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const openCreateModal = () => {
    setEditingMember(null);
    setName('');
    setPositionEn('');
    setPositionSo('');
    setDivision('both');
    setBioEn('');
    setDisplayOrder(team.length + 1);
    setPhotoFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (m: TeamMemberItem) => {
    setEditingMember(m);
    setName(m.name);
    setPositionEn(m.position_en || m.position || '');
    setPositionSo(m.position_so || '');
    setDivision(m.division || 'both');
    setBioEn(m.bio_en || m.bio || '');
    setDisplayOrder(m.display_order ?? 1);
    setPhotoFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('position_en', positionEn);
    if (positionSo) formData.append('position_so', positionSo);
    formData.append('division', division);
    if (bioEn) formData.append('bio_en', bioEn);
    formData.append('display_order', String(displayOrder));

    if (photoFile) {
      formData.append('photo', photoFile);
    }

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const isEdit = Boolean(editingMember);
      const url = isEdit
        ? `${API_BASE_URL}/team/${editingMember?.id}/`
        : `${API_BASE_URL}/team/`;
      const method = isEdit ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers,
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(JSON.stringify(err));
      }

      setIsModalOpen(false);
      onRefresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save member.';
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (m: TeamMemberItem) => {
    if (!confirm(`Are you sure you want to remove team profile "${m.name}"?`)) {
      return;
    }

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/team/${m.id}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        onRefresh();
      }
    } catch {
      alert('Failed to delete member.');
    }
  };

  const filteredTeam = team
    .filter((m) => {
      const matchesDiv = filterDivision === 'all' || m.division === filterDivision;
      const q = searchQuery.toLowerCase();
      const nameMatch = (m.name || '').toLowerCase();
      const posMatch = (m.position_en || m.position || '').toLowerCase();
      const matchesSearch = !q || nameMatch.includes(q) || posMatch.includes(q);
      return matchesDiv && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'hierarchy') {
        const orderA = a.display_order ?? 99;
        const orderB = b.display_order ?? 99;
        if (orderA !== orderB) return orderA - orderB;
        return (a.name || '').localeCompare(b.name || '');
      }
      if (sortBy === 'name_asc') {
        return (a.name || '').localeCompare(b.name || '');
      }
      if (sortBy === 'division') {
        return (a.division || '').localeCompare(b.division || '');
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
              Leadership &amp; Team
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-hir-cream/70 text-hir-neutral-dark border border-hir-cream">
              {team.length} Profiles
            </span>
          </div>
          <p className="text-xs text-hir-neutral mt-0.5">
            Manage directors, lead storytellers, media technicians, and innovation mentors.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold shadow-xs transition-all"
        >
          <span className="text-hir-gold-light text-base leading-none font-bold">+</span>
          <span>Add Member</span>
        </button>
      </div>

      {/* Integrated Filter, Sort & Search */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-hir-cream flex flex-col md:flex-row md:items-center md:justify-between gap-3 shadow-2xs">
        {/* Division Filter Pills */}
        <div className="flex items-center space-x-1 p-0.5 rounded-xl bg-hir-canvas border border-hir-cream">
          <button
            type="button"
            onClick={() => setFilterDivision('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterDivision === 'all'
                ? 'bg-hir-deep text-white shadow-xs'
                : 'text-hir-charcoal hover:text-hir-deep'
            }`}
          >
            All Members ({team.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterDivision('media')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterDivision === 'media'
                ? 'bg-hir-deep text-white shadow-xs'
                : 'text-hir-charcoal hover:text-hir-deep'
            }`}
          >
            HIR Media
          </button>
          <button
            type="button"
            onClick={() => setFilterDivision('hub')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterDivision === 'hub'
                ? 'bg-hir-deep text-white shadow-xs'
                : 'text-hir-charcoal hover:text-hir-deep'
            }`}
          >
            Innovation Hub
          </button>
        </div>

        {/* Sort & Search Controls */}
        <div className="flex items-center space-x-2 w-full md:w-auto">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 text-xs rounded-xl border border-hir-cream bg-hir-canvas/70 text-hir-charcoal font-semibold focus:outline-none focus:ring-1 focus:ring-hir-gold"
            aria-label="Sort team members"
          >
            <option value="hierarchy">Sort: Executive Hierarchy</option>
            <option value="name_asc">Sort: Name (A-Z)</option>
            <option value="division">Sort: Division</option>
          </select>

          {/* Search Box */}
          <div className="relative flex-1 md:w-56">
            <input
              type="text"
              placeholder="Search name, position..."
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

      {/* Team Table */}
      <div className="bg-white rounded-2xl border border-hir-cream shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-cream/40 border-b border-hir-cream text-hir-neutral-dark font-bold uppercase tracking-[0.1em] text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Leader / Specialist</th>
                <th className="px-4 py-3.5">Position</th>
                <th className="px-4 py-3.5">Division</th>
                <th className="px-4 py-3.5">Order</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-cream/60">
              {filteredTeam.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-hir-neutral">
                    No team members found.
                  </td>
                </tr>
              ) : (
                filteredTeam.map((m) => {
                  const photoUrl = getMediaUrl(m.photo);
                  return (
                    <tr key={m.id} className="hover:bg-hir-cream/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center space-x-3">
                          <img
                            src={photoUrl}
                            alt=""
                            className="w-10 h-10 object-cover rounded-full border border-hir-cream"
                          />
                          <span className="font-bold text-hir-charcoal block">
                            {m.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-hir-neutral">
                        {m.position_en || m.position}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-hir-gold/15 text-hir-supporting border border-hir-gold/30">
                          {m.division}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-hir-neutral">
                        {m.display_order ?? 0}
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(m)}
                          className="px-2.5 py-1 rounded-hir-card bg-hir-cream/50 hover:bg-hir-deep hover:text-white text-hir-deep border border-hir-cream font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m)}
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
          <div className="bg-white rounded-hir-card max-w-lg w-full p-4 sm:p-8 shadow-xl border border-hir-cream my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-hir-cream">
              <h2 className="text-lg font-serif font-bold text-hir-deep">
                {editingMember ? 'Edit Leadership Profile' : 'Add Team Member Profile'}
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

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Position (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={positionEn}
                    onChange={(e) => setPositionEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                    placeholder="e.g. Lead Producer"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Position (Somali)
                  </label>
                  <input
                    type="text"
                    value={positionSo}
                    onChange={(e) => setPositionSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Division Focus
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value as 'media' | 'hub' | 'both')}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  >
                    <option value="both">Both / Leadership</option>
                    <option value="media">HIR Media</option>
                    <option value="hub">Innovation Hub</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Professional Biography (English)
                </label>
                <textarea
                  rows={3}
                  value={bioEn}
                  onChange={(e) => setBioEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  placeholder="Key background, accomplishments, and domain focus..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Profile Photo {editingMember ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-neutral file:mr-2 file:py-1.5 file:px-3 file:rounded-hir-card file:border-0 file:bg-hir-canvas file:font-semibold file:text-hir-charcoal"
                />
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
                  {saving ? 'Saving...' : editingMember ? 'Update Profile' : 'Save Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
