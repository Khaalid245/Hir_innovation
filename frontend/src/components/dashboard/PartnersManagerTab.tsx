'use client';

import React, { useState } from 'react';
import { API_BASE_URL, getMediaUrl } from '@/lib/api';
import { PartnerItem } from '@/lib/types';

interface PartnersManagerTabProps {
  partners: PartnerItem[];
  onRefresh: () => void;
  token: string | null;
}

export default function PartnersManagerTab({
  partners,
  onRefresh,
  token,
}: PartnersManagerTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<PartnerItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [categoryEn, setCategoryEn] = useState('Strategic Partner');
  const [categorySo, setCategorySo] = useState('Bahwadaagta Istiraatiijiga ah');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const openCreateModal = () => {
    setEditingPartner(null);
    setName('');
    setCategoryEn('Strategic Partner');
    setCategorySo('Bahwadaagta Istiraatiijiga ah');
    setWebsiteUrl('');
    setDescriptionEn('');
    setIsFeatured(true);
    setDisplayOrder(partners.length + 1);
    setLogoFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (p: PartnerItem) => {
    setEditingPartner(p);
    setName(p.name);
    setCategoryEn(p.category_en || 'Strategic Partner');
    setCategorySo(p.category_so || '');
    setWebsiteUrl(p.website_url || '');
    setDescriptionEn(p.description_en || p.description || '');
    setIsFeatured(Boolean(p.is_featured));
    setDisplayOrder(p.display_order ?? 1);
    setLogoFile(null);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('category_en', categoryEn);
    if (categorySo) formData.append('category_so', categorySo);
    if (websiteUrl) formData.append('website_url', websiteUrl);
    if (descriptionEn) formData.append('description_en', descriptionEn);
    formData.append('is_featured', isFeatured ? 'true' : 'false');
    formData.append('display_order', String(displayOrder));

    if (logoFile) {
      formData.append('logo', logoFile);
    }

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const isEdit = Boolean(editingPartner);
      const url = isEdit
        ? `${API_BASE_URL}/partners/${editingPartner?.id}/`
        : `${API_BASE_URL}/partners/`;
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
      setErrorMsg(err.message || 'Failed to save partner.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: PartnerItem) => {
    if (!confirm(`Are you sure you want to remove partner "${p.name}"?`)) {
      return;
    }

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/partners/${p.id}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        onRefresh();
      }
    } catch {
      alert('Failed to delete partner.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Strategic Partners & Institutional Collaborators
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Manage partner logos, sector categories, and control the interactive partner strip on Homepage & About page.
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
          <span>Add New Partner</span>
        </button>
      </div>

      {/* Partners Grid / Table */}
      <div className="bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-canvas border-b border-hir-sand/50 text-hir-slate font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-5 py-3">Partner Logo & Name</th>
                <th className="px-4 py-3">Category / Sector</th>
                <th className="px-4 py-3">Website Link</th>
                <th className="px-4 py-3">Homepage Strip</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-sand/30">
              {partners.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-slate">
                    No partners registered yet.
                  </td>
                </tr>
              ) : (
                partners.map((p) => {
                  const logoUrl = getMediaUrl(p.logo);
                  const isFeat = Boolean(p.is_featured);
                  return (
                    <tr key={p.id} className="hover:bg-hir-sand/10 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-8 bg-white border border-hir-sand/60 rounded p-1 flex items-center justify-center">
                            <img src={logoUrl} alt="" className="max-h-full max-w-full object-contain" />
                          </div>
                          <span className="font-bold text-hir-charcoal block">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-hir-slate font-medium">
                        {p.category_en || 'Partner'}
                      </td>
                      <td className="px-4 py-3 text-hir-blue font-mono text-[11px]">
                        {p.website_url ? (
                          <a href={p.website_url} target="_blank" rel="noreferrer" className="hover:underline">
                            {p.website_url.replace(/^https?:\/\//, '')}
                          </a>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3">
                        {isFeat ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            ✓ In Strip
                          </span>
                        ) : (
                          <span className="text-hir-slate">Hidden</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-semibold text-hir-slate">
                        {p.display_order ?? 0}
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-hir-sand my-8">
            <div className="flex items-center justify-between pb-4 border-b border-hir-sand/40">
              <h2 className="text-lg font-bold text-hir-charcoal">
                {editingPartner ? 'Edit Partner' : 'Add Strategic Partner'}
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
                  Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="e.g. Telesom Somaliland"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Sector / Category (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="e.g. Telecommunications & Infrastructure"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Sector (Somali)
                  </label>
                  <input
                    type="text"
                    value={categorySo}
                    onChange={(e) => setCategorySo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-hir-charcoal mb-1">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                    placeholder="https://telesom.net"
                  />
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
                  Description / Collaboration Scope
                </label>
                <textarea
                  rows={2}
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Collaborating on youth tech enablement and connectivity..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Logo Image File {editingPartner ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-slate file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-hir-canvas file:font-semibold"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="featured_partner"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-hir-blue focus:ring-hir-blue"
                />
                <label htmlFor="featured_partner" className="text-xs font-medium text-hir-charcoal">
                  Show in the animated Partner Strip on Homepage & About page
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
                  {saving ? 'Saving...' : editingPartner ? 'Update Partner' : 'Save Partner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
