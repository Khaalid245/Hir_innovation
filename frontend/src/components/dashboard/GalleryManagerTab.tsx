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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to create album.';
      setAlbumError(msg);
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
      const fileInput = document.getElementById('batch_images_input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      fetchAlbumPhotos(activeAlbum.id);
      onRefresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Batch upload failed.';
      setBatchErrorMsg(msg);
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 sm:p-8 rounded-hir-card border border-hir-cream shadow-2xs">
        <div>
          <span className="text-[10px] font-bold text-hir-neutral-dark uppercase tracking-[0.2em] block mb-1">
            Visual Heritage &amp; Media Documentation
          </span>
          <h1 className="text-2xl font-serif font-bold text-hir-deep tracking-tight">
            Photo Albums &amp; Galleries
          </h1>
          <p className="text-xs text-hir-neutral mt-0.5">
            Organize event picture collections, manage photo sets, and batch-upload 10+ photos at once into an album.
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
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-hir-card bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold shadow-sm transition-all"
        >
          <svg className="w-4 h-4 text-hir-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Album</span>
        </button>
      </div>

      {/* Album Selector Tabs */}
      <div className="bg-white p-5 rounded-hir-card border border-hir-cream shadow-2xs">
        <div className="flex items-center justify-between mb-3 border-b border-hir-cream pb-2.5">
          <span className="text-[10px] font-bold text-hir-neutral-dark uppercase tracking-wider">
            Select Active Album / Category:
          </span>
          <span className="text-[11px] text-hir-neutral font-medium">
            Total {albums.length} Albums Available
          </span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {albums.map((album) => {
            const isSelected = activeAlbum?.id === album.id;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => setSelectedAlbumId(album.id)}
                className={`px-3.5 py-2 rounded-hir-card text-xs font-semibold transition-all flex items-center space-x-2.5 ${
                  isSelected
                    ? 'bg-hir-deep text-white shadow-2xs'
                    : 'bg-white text-hir-charcoal hover:bg-hir-cream/40 border border-hir-cream'
                }`}
              >
                <span>{album.name_en}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isSelected ? 'bg-hir-gold text-[#1A1716]' : 'bg-hir-cream/60 text-hir-neutral'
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
          <div className="bg-white p-6 sm:p-8 rounded-hir-card border border-hir-cream border-l-4 border-l-hir-gold shadow-2xs">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold text-hir-neutral-dark uppercase tracking-wider block mb-1">
                Batch Media Uploader
              </span>
              <h2 className="text-base font-serif font-bold text-hir-deep flex items-center space-x-2">
                <span>Upload Photos directly into &quot;{activeAlbum.name_en}&quot;</span>
              </h2>
              <p className="text-xs text-hir-neutral mt-1 leading-relaxed">
                Choose multiple event images (e.g. 10 high-resolution photos) from your storage. They will be uploaded and linked automatically to this album ID.
              </p>

              <form onSubmit={handleBatchUpload} className="mt-4 space-y-3">
                {batchErrorMsg && (
                  <div className="p-3 rounded-hir-card bg-rose-50 text-rose-800 border border-rose-200 text-xs">
                    {batchErrorMsg}
                  </div>
                )}
                {batchSuccessMsg && (
                  <div className="p-3 rounded-hir-card bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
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
                    className="text-xs text-hir-neutral file:mr-3 file:py-2 file:px-4 file:rounded-hir-card file:border file:border-hir-cream file:bg-hir-canvas file:font-semibold file:text-hir-deep hover:file:bg-hir-cream/40 cursor-pointer"
                  />
                  <button
                    type="submit"
                    disabled={uploadingBatch || !batchFiles || batchFiles.length === 0}
                    className="px-5 py-2.5 rounded-hir-card text-xs font-semibold bg-hir-deep text-white shadow-sm hover:bg-hir-supporting disabled:opacity-50 transition-all flex items-center space-x-1.5"
                  >
                    <span>{uploadingBatch ? 'Uploading...' : 'Upload Photos'}</span>
                  </button>
                </div>
                {batchFiles && batchFiles.length > 0 && (
                  <p className="text-[11px] font-semibold text-hir-gold">
                    {batchFiles.length} photo file(s) selected for upload.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Photo Gallery Grid */}
          <div className="bg-white p-6 sm:p-8 rounded-hir-card border border-hir-cream shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-hir-cream pb-3">
              <div>
                <h3 className="text-base font-serif font-bold text-hir-deep">
                  Photos in &quot;{activeAlbum.name_en}&quot; ({albumItems.length})
                </h3>
                {activeAlbum.event_title_en && (
                  <p className="text-xs text-hir-neutral-dark font-medium mt-0.5">
                    Flagship Event Linked: <strong className="text-hir-deep">{activeAlbum.event_title_en}</strong>
                  </p>
                )}
              </div>
            </div>

            {loadingItems ? (
              <div className="py-12 text-center text-xs text-hir-neutral">
                Loading album photos...
              </div>
            ) : albumItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-hir-neutral">
                No photos in this album yet. Select multiple photos above to populate this album.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {albumItems.map((item) => {
                  const imgUrl = getMediaUrl(item.image);
                  return (
                    <div
                      key={item.id}
                      className="group relative bg-hir-canvas rounded-hir-card overflow-hidden border border-hir-cream shadow-2xs hover:border-hir-gold transition-colors"
                    >
                      <div className="aspect-square bg-hir-cream/20 overflow-hidden">
                        <img
                          src={imgUrl}
                          alt={item.title_en || 'Gallery photo'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-2.5 bg-white border-t border-hir-cream/60">
                        <span className="text-[11px] font-bold text-hir-charcoal truncate block">
                          {item.title_en || `Photo #${item.id}`}
                        </span>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-[10px] text-hir-neutral font-mono">
                            Order: {item.display_order ?? 0}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeletePhoto(item)}
                            className="text-[10px] font-bold text-rose-700 hover:underline"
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-hir-card max-w-lg w-full p-4 sm:p-8 shadow-xl border border-hir-cream my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-hir-cream">
              <h2 className="text-lg font-serif font-bold text-hir-deep">
                Create New Photo Album
              </h2>
              <button
                type="button"
                onClick={() => setIsAlbumModalOpen(false)}
                className="text-hir-neutral hover:text-hir-deep font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAlbum} className="mt-4 space-y-4">
              {albumError && (
                <div className="p-3 rounded-hir-card bg-rose-50 text-rose-800 border border-rose-200 text-xs">
                  {albumError}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Album Name (English) *
                </label>
                <input
                  type="text"
                  required
                  value={albumNameEn}
                  onChange={(e) => setAlbumNameEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  placeholder="e.g. Governance & Youth Media Summit"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Album Name (Somali)
                </label>
                <input
                  type="text"
                  value={albumNameSo}
                  onChange={(e) => setAlbumNameSo(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold focus:ring-1 focus:ring-hir-gold"
                  placeholder="e.g. Sawirada Shirka Maamul-wanaagga"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Album Slug (Optional)
                </label>
                <input
                  type="text"
                  value={albumSlug}
                  onChange={(e) => setAlbumSlug(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream font-mono"
                  placeholder="auto-generated"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Album Description (English)
                </label>
                <textarea
                  rows={2}
                  value={albumDescEn}
                  onChange={(e) => setAlbumDescEn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-hir-card border border-hir-cream focus:border-hir-gold"
                  placeholder="Brief description of the gathering or photo set..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-hir-neutral-dark uppercase tracking-wider mb-1">
                  Cover Photo File (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAlbumCoverFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-hir-neutral file:mr-2 file:py-1.5 file:px-3 file:rounded-hir-card file:border-0 file:bg-hir-canvas file:font-semibold file:text-hir-charcoal"
                />
              </div>

              <div className="pt-4 border-t border-hir-cream flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAlbumModalOpen(false)}
                  className="px-4 py-2 rounded-hir-card text-xs font-semibold bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingAlbum}
                  className="px-5 py-2 rounded-hir-card text-xs font-semibold bg-hir-deep text-white shadow-sm hover:bg-hir-supporting disabled:opacity-50 transition-all"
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
