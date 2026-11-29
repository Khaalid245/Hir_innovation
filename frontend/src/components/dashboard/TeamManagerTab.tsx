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
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save member.');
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

  const filteredTeam = team.filter((m) => {
    if (filterDivision === 'all') return true;
    return m.division === filterDivision;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Leadership & Team Profiles
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Manage executive leadership, creative directors, lab leads, and technical mentors.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-hir-blue hover:bg-hir-blue/90 text-white text-xs font-bold shadow transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white p-4 rounded-xl border border-hir-sand/60 flex items-center space-x-2">
        <button
          type="button"
          onClick={() => setFilterDivision('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filterDivision === 'all'
              ? 'bg-hir-blue text-white'
              : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
          }`}
        >
          All Members ({team.length})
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

      {/* Team Table */}
      <div className="bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-canvas border-b border-hir-sand/50 text-hir-slate font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-5 py-3">Member & Portrait</th>
                <th className="px-4 py-3">Position</th>
                <th className="px-4 py-3">Division</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-sand/30">
              {filteredTeam.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-hir-slate">
                    No team members found.
                  </td>
                </tr>
              ) : (
                filteredTeam.map((m) => {
                  const photoUrl = getMediaUrl(m.photo);
                  return (
                    <tr key={m.id} className="hover:bg-hir-sand/10 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center space-x-3">
                          <img
                            src={photoUrl}
                            alt=""
                            className="w-10 h-10 object-cover rounded-full border border-hir-sand/60"
                          />
                          <span className="font-bold text-hir-charcoal block">
                            {m.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-hir-slate">
                        {m.position_en || m.position}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-50 text-hir-blue">
                          {m.division}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-hir-slate">
                        {m.display_order ?? 0}
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(m)}
                          className="px-2 py-1 rounded bg-blue-50 text-hir-blue hover:bg-blue-100 font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m)}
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
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-hir-sand my-8">
            <div className="flex items-center justify-between pb-4 border-b border-hir-sand/40">
              <h2 className="text-lg font-bold text-hir-charcoal">
                {editingMember ? 'Edit Team Profile' : 'Add Team Member'}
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

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Position (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={positionEn}
                    onChange={(e) => setPositionEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. Lead Producer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Position (Somali)
                  </label>
                  <input
                    type="text"
                    value={positionSo}
                    onChange={(e) => setPositionSo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Division Focus
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  >
                    <option value="both">Both / Leadership</option>
                    <option value="media">HIR Media</option>
                    <option value="hub">Innovation Hub</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Professional Biography (English)
                </label>
                <textarea
                  rows={3}
                  value={bioEn}
                  onChange={(e) => setBioEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Key background, expertise, and focus..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Profile Photo {editingMember ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-slate file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-hir-canvas file:font-semibold"
                />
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
