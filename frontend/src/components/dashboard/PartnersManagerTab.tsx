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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save partner.';
      setErrorMsg(msg);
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 sm:p-8 rounded-hir-card border border-hir-cream shadow-2xs">
        <div>
          <span className="text-[10px] font-bold text-hir-neutral-dark uppercase tracking-[0.2em] block mb-1">
            Institutional Alliances &amp; Sector Partners
          </span>
          <h1 className="text-2xl font-serif font-bold text-hir-deep tracking-tight">
            Strategic Partners Manager
          </h1>
          <p className="text-xs text-hir-neutral mt-0.5">
            Manage partner logos, sector affiliations, and control visibility on the interactive homepage strip.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-hir-card bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold shadow-sm transition-all"
        >
          <svg className="w-4 h-4 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add New Partner</span>
        </button>
      </div>

      {/* Partners Table */}
      <div className="bg-white rounded-hir-card border border-hir-cream shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-hir-charcoal">
            <thead className="bg-hir-cream/40 border-b border-hir-cream text-hir-neutral-dark font-bold uppercase tracking-[0.1em] text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Partner Logo &amp; Name</th>
                <th className="px-4 py-3.5">Category / Sector</th>
                <th className="px-4 py-3.5">Website Link</th>
                <th className="px-4 py-3.5">Homepage Strip</th>
                <th className="px-4 py-3.5">Order</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hir-cream/60">
              {partners.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-hir-neutral">
                    No partners registered yet.
                  </td>
                </tr>
              ) : (
                partners.map((p) => {
                  const logoUrl = getMediaUrl(p.logo);
                  const isFeat = Boolean(p.is_featured);
                  return (
                    <tr key={p.id} className="hover:bg-hir-cream/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center space-x-3">
                          <div className="w-14 h-9 bg-white border border-hir-cream rounded-hir-card p-1.5 flex items-center justify-center">
                            <img src={logoUrl} alt="" className="max-h-full max-w-full object-contain" />
                          </div>
                          <span className="font-bold text-hir-charcoal block">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-hir-neutral font-medium">
                        {p.category_en || 'Partner'}
                      </td>
                      <td className="px-4 py-3.5 text-hir-deep font-mono text-[11px]">
                        {p.website_url ? (
                          <a href={p.website_url} target="_blank" rel="noreferrer" className="hover:underline">
                            {p.website_url.replace(/^https?:\/\//, '')}
                          </a>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3.5">
                        {isFeat ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-hir-gold/15 text-hir-supporting border border-hir-gold/30">
                            ✓ In Strip
                          </span>
                        ) : (
                          <span className="text-hir-neutral/60">Hidden</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-hir-neutral">
                        {p.display_order ?? 0}
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2">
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
          <div className="bg-white rounded-hir-card max-w-lg w-full p-4 sm:p-8 shadow-xl border border-hir-cream my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-hir-cream">
              <h2 className="text-lg font-serif font-bold text-hir-deep">
                {editingPartner ? 'Edit Strategic Partner' : 'Add Strategic Partner'}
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
                  Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  placeholder="e.g. Telesom Somaliland"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Sector / Category (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={categoryEn}
                    onChange={(e) => setCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                    placeholder="e.g. Telecommunications & Infrastructure"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Sector (Somali)
                  </label>
                  <input
                    type="text"
                    value={categorySo}
                    onChange={(e) => setCategorySo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold font-mono"
                    placeholder="https://telesom.net"
                  />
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
                  Description / Collaboration Scope
                </label>
                <textarea
                  rows={2}
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  placeholder="Collaborating on digital infrastructure and youth training..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Logo Image {editingPartner ? '(leave blank to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-neutral file:mr-2 file:py-1.5 file:px-3 file:rounded-hir-card file:border-0 file:bg-hir-canvas file:font-semibold file:text-hir-charcoal"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="featured_partner"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-hir-deep focus:ring-hir-gold"
                />
                <label htmlFor="featured_partner" className="text-xs font-medium text-hir-charcoal">
                  Show in the animated Partner Strip on Homepage &amp; About page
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
