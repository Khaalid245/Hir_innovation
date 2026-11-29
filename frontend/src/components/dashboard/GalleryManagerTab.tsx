'use client';

import React, { useState, useEffect } from 'react';
import { API_BASE_URL, getMediaUrl } from '@/lib/api';
import { GalleryCategoryType, GalleryItemType } from '@/lib/types';

interface GalleryManagerTabProps {
  albums: GalleryCategoryType[];
  onRefresh: () => void;
  token: string | null;
}

export default function GalleryManagerTab({
  albums,
  onRefresh,
  token,
}: GalleryManagerTabProps) {
  const [selectedAlbumId, setSelectedAlbumId] = useState<number | null>(
    albums.length > 0 ? albums[0].id : null
  );
  const [albumItems, setAlbumItems] = useState<GalleryItemType[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);

  // New Album Modal
  const [isAlbumModalOpen, setIsAlbumModalOpen] = useState(false);
  const [albumNameEn, setAlbumNameEn] = useState('');
  const [albumNameSo, setAlbumNameSo] = useState('');
  const [albumSlug, setAlbumSlug] = useState('');
  const [albumDescEn, setAlbumDescEn] = useState('');
  const [albumCoverFile, setAlbumCoverFile] = useState<File | null>(null);
  const [savingAlbum, setSavingAlbum] = useState(false);
  const [albumError, setAlbumError] = useState<string | null>(null);

  // Batch Upload State
  const [batchFiles, setBatchFiles] = useState<FileList | null>(null);
  const [uploadingBatch, setUploadingBatch] = useState(false);
  const [batchSuccessMsg, setBatchSuccessMsg] = useState<string | null>(null);
  const [batchErrorMsg, setBatchErrorMsg] = useState<string | null>(null);

  const activeAlbum = albums.find((a) => a.id === selectedAlbumId) || albums[0] || null;

  // Fetch photos for the selected album
  const fetchAlbumPhotos = async (albumId: number) => {
    setLoadingItems(true);
    try {
      const res = await fetch(`${API_BASE_URL}/gallery/items/?category_id=${albumId}&manage=1`);
      if (res.ok) {
        const data = await res.json();
        setAlbumItems(data.results || data);
      }
    } catch {
      // silently handle
    } finally {
      setLoadingItems(false);
    }
  };

  useEffect(() => {
    if (activeAlbum) {
      fetchAlbumPhotos(activeAlbum.id);
    }
  }, [activeAlbum?.id]);

  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAlbum(true);
    setAlbumError(null);

    const formData = new FormData();
    formData.append('name_en', albumNameEn);
    if (albumNameSo) formData.append('name_so', albumNameSo);
    if (albumSlug) formData.append('slug', albumSlug);
    if (albumDescEn) formData.append('description_en', albumDescEn);
    if (albumCoverFile) formData.append('cover_image', albumCoverFile);

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/gallery/categories/`, {
        method: 'POST',
        headers,
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(JSON.stringify(err));
      }

      const created = await res.json();
      setIsAlbumModalOpen(false);
      onRefresh();
      setSelectedAlbumId(created.id);
    } catch (err: any) {
      setAlbumError(err.message || 'Failed to create album.');
    } finally {
      setSavingAlbum(false);
    }
  };

  const handleBatchUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAlbum) return;
    if (!batchFiles || batchFiles.length === 0) {
      setBatchErrorMsg('Please select at least one image file.');
      return;
    }

    setUploadingBatch(true);
    setBatchErrorMsg(null);
    setBatchSuccessMsg(null);

    const formData = new FormData();
    formData.append('category_id', String(activeAlbum.id));
    formData.append('title_prefix', activeAlbum.name_en);

    for (let i = 0; i < batchFiles.length; i++) {
      formData.append('images', batchFiles[i]);
    }

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/gallery/batch-upload/`, {
        method: 'POST',
        headers,
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to upload images.');
      }

      const result = await res.json();
      setBatchSuccessMsg(`Successfully uploaded ${result.uploaded_count} photos to "${activeAlbum.name_en}"!`);
      setBatchFiles(null);
      // Reset input element
      const fileInput = document.getElementById('batch_images_input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      // Refresh photo grid and parent
      fetchAlbumPhotos(activeAlbum.id);
      onRefresh();
    } catch (err: any) {
      setBatchErrorMsg(err.message || 'Batch upload failed.');
    } finally {
      setUploadingBatch(false);
    }
  };

  const handleDeletePhoto = async (item: GalleryItemType) => {
    if (!confirm(`Are you sure you want to delete photo "${item.title_en || item.title}"?`)) {
      return;
    }

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/gallery/items/${item.id}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok && activeAlbum) {
        fetchAlbumPhotos(activeAlbum.id);
        onRefresh();
      }
    } catch {
      alert('Failed to delete item.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Photo Albums & Event Galleries
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Organize photo albums by category or event, and batch upload 10+ photos at once.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setAlbumNameEn('');
            setAlbumNameSo('');
            setAlbumSlug('');
            setAlbumDescEn('');
            setAlbumCoverFile(null);
            setAlbumError(null);
            setIsAlbumModalOpen(true);
          }}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Album</span>
        </button>
      </div>

      {/* Album Selector Tabs */}
      <div className="bg-white p-4 rounded-xl border border-hir-sand/60">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-hir-charcoal uppercase tracking-wider">
            Select Active Album / Category:
          </span>
          <span className="text-xs text-hir-slate">
            Total {albums.length} Albums
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {albums.map((album) => {
            const isSelected = activeAlbum?.id === album.id;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => setSelectedAlbumId(album.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 ${
                  isSelected
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40 border border-hir-sand/40'
                }`}
              >
                <span>{album.name_en}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-hir-sand/50 text-hir-slate'
                }`}>
                  {album.item_count ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeAlbum && (
        <div className="space-y-6">
          {/* Batch Upload Box */}
          <div className="bg-gradient-to-r from-rose-50/70 to-amber-50/70 p-6 rounded-2xl border border-rose-200 shadow-sm">
            <div className="max-w-xl">
              <h2 className="text-sm font-extrabold text-hir-charcoal flex items-center space-x-2">
                <svg className="w-5 h-5 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <span>Batch Upload Photos to &quot;{activeAlbum.name_en}&quot;</span>
              </h2>
              <p className="text-xs text-hir-slate mt-1">
                Select multiple photos (e.g. 10 event pictures) from your computer to upload directly to this album.
              </p>

              <form onSubmit={handleBatchUpload} className="mt-4 space-y-3">
                {batchErrorMsg && (
                  <div className="p-2.5 rounded-lg bg-rose-100 text-rose-700 text-xs">
                    {batchErrorMsg}
                  </div>
                )}
                {batchSuccessMsg && (
                  <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold">
                    ✓ {batchSuccessMsg}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <input
                    id="batch_images_input"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setBatchFiles(e.target.files)}
                    className="text-xs text-hir-slate file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-white file:shadow-sm file:font-semibold file:text-rose-700 hover:file:bg-rose-50"
                  />
                  <button
                    type="submit"
                    disabled={uploadingBatch || !batchFiles || batchFiles.length === 0}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white shadow hover:bg-rose-700 disabled:opacity-50 transition-all flex items-center space-x-1.5"
                  >
                    <span>{uploadingBatch ? 'Uploading Images...' : 'Upload Photos'}</span>
                  </button>
                </div>
                {batchFiles && batchFiles.length > 0 && (
                  <p className="text-[11px] font-semibold text-rose-700">
                    {batchFiles.length} photo(s) selected for upload.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Photo Gallery Grid */}
          <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-hir-sand/40 pb-3">
              <div>
                <h3 className="text-sm font-bold text-hir-charcoal">
                  Photos in &quot;{activeAlbum.name_en}&quot; ({albumItems.length})
                </h3>
                {activeAlbum.event_title_en && (
                  <p className="text-xs text-hir-blue font-semibold">
                    Linked Event: {activeAlbum.event_title_en}
                  </p>
                )}
              </div>
            </div>

            {loadingItems ? (
              <div className="py-12 text-center text-xs text-hir-slate">
                Loading album photos...
              </div>
            ) : albumItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-hir-slate">
                No photos in this album yet. Use the batch uploader above to add pictures.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {albumItems.map((item) => {
                  const imgUrl = getMediaUrl(item.image);
                  return (
                    <div
                      key={item.id}
                      className="group relative bg-hir-canvas rounded-xl overflow-hidden border border-hir-sand/60 shadow-sm"
                    >
                      <div className="aspect-square bg-hir-sand/20 overflow-hidden">
                        <img
                          src={imgUrl}
                          alt={item.title_en || 'Gallery photo'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-2 bg-white">
                        <span className="text-[11px] font-bold text-hir-charcoal truncate block">
                          {item.title_en || `Photo #${item.id}`}
                        </span>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-[10px] text-hir-slate">
                            Order: {item.display_order ?? 0}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeletePhoto(item)}
                            className="text-[10px] font-bold text-rose-600 hover:text-rose-800"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Album Modal */}
      {isAlbumModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-hir-sand my-8">
            <div className="flex items-center justify-between pb-4 border-b border-hir-sand/40">
              <h2 className="text-lg font-bold text-hir-charcoal">
                Create New Photo Album
              </h2>
              <button
                type="button"
                onClick={() => setIsAlbumModalOpen(false)}
                className="text-hir-slate hover:text-hir-charcoal font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAlbum} className="mt-4 space-y-4">
              {albumError && (
                <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs">
                  {albumError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Album Name (English) *
                </label>
                <input
                  type="text"
                  required
                  value={albumNameEn}
                  onChange={(e) => setAlbumNameEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="e.g. Somaliland Governance Summit Album"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Album Name (Somali)
                </label>
                <input
                  type="text"
                  value={albumNameSo}
                  onChange={(e) => setAlbumNameSo(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="e.g. Sawirada Shirka Maamul-wanaagga"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Album URL Slug (Optional)
                </label>
                <input
                  type="text"
                  value={albumSlug}
                  onChange={(e) => setAlbumSlug(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand font-mono"
                  placeholder="auto-generated"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Album Description (English)
                </label>
                <textarea
                  rows={2}
                  value={albumDescEn}
                  onChange={(e) => setAlbumDescEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
                  placeholder="Brief description of the event or photo set..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-hir-charcoal mb-1">
                  Cover Photo File (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAlbumCoverFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-slate file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-hir-canvas file:font-semibold"
                />
              </div>

              <div className="pt-4 border-t border-hir-sand/40 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAlbumModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-hir-canvas hover:bg-hir-sand/40 text-hir-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingAlbum}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white shadow hover:bg-rose-700 disabled:opacity-50"
                >
                  {savingAlbum ? 'Creating...' : 'Create Album'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
