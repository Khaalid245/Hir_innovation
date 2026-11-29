"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Camera,
  Film,
  X,
  ZoomIn,
  Loader2,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Images,
  Calendar,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";
import { getGallery, getGalleryCategories, getMediaUrl } from "@/lib/api";
import { GalleryItemType, GalleryCategoryType } from "@/lib/types";

export default function GalleryPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mainTab, setMainTab] = useState<"albums" | "feed">("albums");
  const [filterType, setFilterType] = useState<"all" | "photo" | "video">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [categories, setCategories] = useState<GalleryCategoryType[]>([]);
  const [items, setItems] = useState<GalleryItemType[]>([]);
  const [loading, setLoading] = useState(false);

  // Active Selected Album view
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryCategoryType | null>(null);
  const [albumItems, setAlbumItems] = useState<GalleryItemType[]>([]);
  const [albumLoading, setAlbumLoading] = useState(false);

  // Modals for Photo Lightbox & Video Player
  const [activeVideo, setActiveVideo] = useState<GalleryItemType | null>(null);
  const [lightboxItems, setLightboxItems] = useState<GalleryItemType[]>([]);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Load Categories / Albums on mount
  useEffect(() => {
    async function loadCategories() {
      try {
        const cats = await getGalleryCategories();
        setCategories(cats);
      } catch (err) {
        console.error("Failed to load gallery categories", err);
      }
    }
    loadCategories();
  }, []);

  // Load Gallery Items when filters change
  useEffect(() => {
    async function loadItems() {
      setLoading(true);
      try {
        const data = await getGallery(filterType, categoryFilter);
        setItems(data);
      } catch (err) {
        console.error("Failed to load gallery items", err);
      } finally {
        setLoading(false);
      }
    }
    loadItems();
  }, [filterType, categoryFilter]);

  // Load items specifically for selected album
  useEffect(() => {
    async function loadAlbumData() {
      if (!selectedAlbum) return;
      setAlbumLoading(true);
      try {
        const data = await getGallery("all", selectedAlbum.slug);
        setAlbumItems(data);
      } catch (err) {
        console.error("Failed to load album photos", err);
      } finally {
        setAlbumLoading(false);
      }
    }
    if (selectedAlbum) {
      loadAlbumData();
    }
  }, [selectedAlbum]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : (lightboxItems.length - 1)
        );
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev !== null && prev < lightboxItems.length - 1 ? prev + 1 : 0
        );
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, lightboxItems]);

  const openLightbox = (itemsList: GalleryItemType[], index: number) => {
    setLightboxItems(itemsList);
    setActivePhotoIndex(index);
  };

  const activePhoto =
    activePhotoIndex !== null && lightboxItems[activePhotoIndex]
      ? lightboxItems[activePhotoIndex]
      : null;

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="w-full pt-12 sm:pt-16 pb-10 sm:pb-14 border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
              {lang === "en" ? "VISUAL PRODUCTION & ARCHIVE" : "WAAXDA SAWIRRADA & MUUQAALLADA"}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-4">
              {lang === "en" ? "Media & Production Gallery" : "Kaydka Muuqaallada & Sawirrada"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed mb-8">
              {lang === "en"
                ? "Browse curated event albums, high-definition broadcast captures, field photography, and technology incubation moments across HIR initiatives."
                : "Daawo sawirrada iyo muuqaallada tayada sare leh ee laga soo duubay barnaamijyada iyo tababarrada HIR."}
            </p>

            {/* Primary Mode Switcher: Event Albums vs Continuous Feed */}
            {!selectedAlbum && (
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-hir-cream">
                <div className="flex items-center space-x-2 bg-white p-1 rounded-hir-card border border-hir-cream">
                  <button
                    onClick={() => setMainTab("albums")}
                    className={`flex items-center space-x-2 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-all ${
                      mainTab === "albums"
                        ? "bg-hir-deep text-white shadow-sm"
                        : "text-hir-neutral hover:text-hir-deep"
                    }`}
                  >
                    <Images className="w-4 h-4" />
                    <span>{lang === "en" ? "Event Albums & Collections" : "Album-yada Munaasabadaha"}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20">
                      {categories.length}
                    </span>
                  </button>

                  <button
                    onClick={() => setMainTab("feed")}
                    className={`flex items-center space-x-2 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-all ${
                      mainTab === "feed"
                        ? "bg-hir-deep text-white shadow-sm"
                        : "text-hir-neutral hover:text-hir-deep"
                    }`}
                  >
                    <Camera className="w-4 h-4" />
                    <span>{lang === "en" ? "All Media Feed" : "Dhammaan Sawirrada"}</span>
                  </button>
                </div>

                {/* Media Type Sub-Filters (Feed Mode) */}
                {mainTab === "feed" && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setFilterType("all")}
                      className={`text-xs font-semibold px-3 py-1.5 rounded transition-all ${
                        filterType === "all"
                          ? "bg-hir-gold text-[#1A1716] font-bold"
                          : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setFilterType("photo")}
                      className={`text-xs font-semibold px-3 py-1.5 rounded transition-all flex items-center space-x-1 ${
                        filterType === "photo"
                          ? "bg-hir-gold text-[#1A1716] font-bold"
                          : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Photos</span>
                    </button>
                    <button
                      onClick={() => setFilterType("video")}
                      className={`text-xs font-semibold px-3 py-1.5 rounded transition-all flex items-center space-x-1 ${
                        filterType === "video"
                          ? "bg-hir-gold text-[#1A1716] font-bold"
                          : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                      }`}
                    >
                      <Film className="w-3.5 h-3.5" />
                      <span>Videos</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* VIEW 1: SINGLE ALBUM DETAIL VIEW (When an album is opened) */}
        {selectedAlbum ? (
          <section className="w-full py-12 sm:py-16">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
              {/* Breadcrumb Back Action */}
              <div className="mb-8">
                <button
                  onClick={() => setSelectedAlbum(null)}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-hir-deep hover:text-hir-supporting bg-white border border-hir-cream px-4 py-2 rounded-hir-card shadow-sm transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{lang === "en" ? "Back to All Albums" : "Ku Laabo Album-yada"}</span>
                </button>
              </div>

              {/* Album Header Banner Card */}
              <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-6 sm:p-10 mb-12 flex flex-col md:flex-row gap-8 items-start justify-between shadow-sm">
                <div className="space-y-4 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-hir-deep text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded">
                      Event Photo Album
                    </span>
                    {selectedAlbum.event_title_en && (
                      <Link
                        href={`/events/${selectedAlbum.event_slug}`}
                        className="text-xs text-hir-gold font-bold hover:underline"
                      >
                        Linked Event: {selectedAlbum.event_title_en} →
                      </Link>
                    )}
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-hir-deep">
                    {lang === "en" ? selectedAlbum.name_en : selectedAlbum.name_so || selectedAlbum.name_en}
                  </h2>

                  {selectedAlbum.description_en && (
                    <p className="text-sm text-hir-neutral leading-relaxed">
                      {lang === "en" ? selectedAlbum.description_en : selectedAlbum.description_so || selectedAlbum.description_en}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 text-xs text-hir-neutral pt-2">
                    <span className="flex items-center space-x-1.5 font-semibold text-hir-charcoal">
                      <Images className="w-4 h-4 text-hir-gold" />
                      <span>{albumItems.length} Photographs in Album</span>
                    </span>
                    {selectedAlbum.event_date && (
                      <span className="flex items-center space-x-1.5">
                        <Calendar className="w-4 h-4 text-hir-gold" />
                        <span>Date: {selectedAlbum.event_date}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="w-full md:w-56 h-36 shrink-0 rounded-hir-card overflow-hidden bg-hir-charcoal shadow">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrl(selectedAlbum.cover_image || albumItems[0]?.image)}
                    alt={selectedAlbum.name_en}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Album Photos Grid */}
              {albumLoading ? (
                <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
                  <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                  <span>Loading album photographs...</span>
                </div>
              ) : albumItems.length === 0 ? (
                <div className="py-16 text-center bg-white rounded-hir-panel border border-hir-cream p-8">
                  <Camera className="w-8 h-8 text-hir-gold mx-auto mb-2" />
                  <p className="text-sm font-bold text-hir-charcoal">No photos uploaded to this album yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {albumItems.map((item, idx) => {
                    const title = lang === "en" ? (item.title_en || item.title) : (item.title_so || item.title_en || item.title);
                    const imageUrl = getMediaUrl(item.image);

                    return (
                      <div
                        key={item.id}
                        onClick={() => openLightbox(albumItems, idx)}
                        className="group bg-white border border-hir-cream rounded-hir-card overflow-hidden shadow-sm hover:shadow-md hover:border-hir-gold transition-all cursor-pointer flex flex-col justify-between"
                      >
                        <div className="relative aspect-[4/3] bg-hir-charcoal overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={imageUrl}
                            alt={title || "Event Photo"}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full bg-white/90 text-hir-deep flex items-center justify-center shadow">
                              <ZoomIn className="w-5 h-5" />
                            </div>
                          </div>
                          <div className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                            Photo {idx + 1} of {albumItems.length}
                          </div>
                        </div>

                        <div className="p-3.5">
                          <h4 className="font-serif text-xs font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors line-clamp-1">
                            {title}
                          </h4>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        ) : mainTab === "albums" ? (
          /* VIEW 2: ALBUMS DIRECTORY (Album Cards with Cover, Photo Count & Previews) */
          <section className="w-full py-16 sm:py-20">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((album) => {
                  const title = lang === "en" ? album.name_en : album.name_so || album.name_en;
                  const description = lang === "en" ? album.description_en : album.description_so || album.description_en;
                  const count = album.item_count ?? 0;
                  const coverUrl = getMediaUrl(album.cover_image || album.preview_images?.[0]);

                  return (
                    <div
                      key={album.id}
                      onClick={() => setSelectedAlbum(album)}
                      className="group bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden shadow-sm hover:shadow-lg hover:border-hir-gold transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                      {/* Album Cover & Stack Preview */}
                      <div className="relative aspect-[16/10] bg-hir-charcoal overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={coverUrl}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Top Metadata Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <span className="bg-[#1A1716]/90 backdrop-blur-sm text-hir-gold-light text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-white/10">
                            {album.event_title_en ? `Event: ${album.event_title_en}` : "Photo Collection"}
                          </span>
                          <span className="bg-black/80 text-white text-[11px] font-bold px-2.5 py-1 rounded flex items-center space-x-1 shadow">
                            <Images className="w-3.5 h-3.5 text-hir-gold" />
                            <span>{count} Photos</span>
                          </span>
                        </div>

                        {/* Bottom Title on Image */}
                        <div className="absolute bottom-3 left-4 right-4">
                          <h3 className="font-serif text-xl font-bold text-white group-hover:text-hir-gold-light transition-colors line-clamp-1">
                            {title}
                          </h3>
                        </div>
                      </div>

                      {/* Album Description & Action */}
                      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                        <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed">
                          {description || "Curated photography collection documenting institutional activities and community gatherings."}
                        </p>

                        <div className="pt-3 border-t border-hir-cream flex items-center justify-between text-xs">
                          <span className="text-hir-neutral font-medium">
                            {album.event_date ? `Date: ${album.event_date}` : "Hargeisa, Somaliland"}
                          </span>
                          <span className="text-hir-deep font-bold group-hover:text-hir-supporting transition-colors flex items-center space-x-1">
                            <span>Open Album</span>
                            <span>→</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ) : (
          /* VIEW 3: CONTINUOUS MEDIA FEED (Photos & Videos) */
          <section className="w-full py-16 sm:py-20">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
              {loading ? (
                <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
                  <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                  <span>Loading media gallery from CMS...</span>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center bg-white rounded-hir-panel border border-hir-cream max-w-xl mx-auto p-8">
                  <Camera className="w-10 h-10 text-hir-gold/60 mx-auto mb-3" />
                  <h3 className="font-serif text-lg font-bold text-hir-charcoal mb-1">
                    No Media in this View Yet
                  </h3>
                  <p className="text-xs text-hir-neutral">
                    Upload photographs or videos in the Django Admin CMS under Gallery Items.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item, idx) => {
                    const title = lang === "en" ? (item.title_en || item.title) : (item.title_so || item.title_en || item.title);
                    const description = lang === "en" ? (item.description_en || item.description) : (item.description_so || item.description_en || item.description);
                    const categoryName = lang === "en" ? (item.category_name_en || "General") : (item.category_name_so || item.category_name_en || "Guud");
                    const imageUrl = getMediaUrl(item.image);

                    return (
                      <div
                        key={item.id}
                        className="group bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden shadow-sm hover:shadow-md hover:border-hir-gold transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="relative aspect-[16/10] bg-hir-charcoal overflow-hidden cursor-pointer">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={imageUrl}
                            alt={item.alt_text_en || title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                            onClick={() => {
                              if (item.media_type === "video") {
                                setActiveVideo(item);
                              } else {
                                openLightbox(items, idx);
                              }
                            }}
                          />

                          {item.media_type === "video" ? (
                            <button
                              onClick={() => setActiveVideo(item)}
                              className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors"
                              aria-label={`Play video: ${title}`}
                            >
                              <div className="w-14 h-14 rounded-full bg-hir-gold text-[#1A1716] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Play className="w-6 h-6 fill-current ml-1" />
                              </div>
                            </button>
                          ) : (
                            <button
                              onClick={() => openLightbox(items, idx)}
                              className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
                              aria-label={`View photo: ${title}`}
                            >
                              <div className="w-12 h-12 rounded-full bg-white/90 text-hir-deep flex items-center justify-center shadow-md">
                                <ZoomIn className="w-5 h-5" />
                              </div>
                            </button>
                          )}

                          <div className="absolute top-3 left-3 bg-[#1A1716]/85 backdrop-blur-sm text-hir-gold-light text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded">
                            {categoryName}
                          </div>

                          {item.media_type === "video" && item.video_duration && (
                            <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[11px] font-mono px-2 py-0.5 rounded">
                              {item.video_duration}
                            </div>
                          )}
                        </div>

                        <div className="p-6 flex-grow flex flex-col justify-between space-y-3">
                          <div>
                            <h3
                              onClick={() => item.media_type === "video" ? setActiveVideo(item) : openLightbox(items, idx)}
                              className="font-serif text-lg font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors cursor-pointer line-clamp-1"
                            >
                              {title}
                            </h3>
                            {description && (
                              <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed mt-1.5">
                                {description}
                              </p>
                            )}
                          </div>

                          <div className="pt-3 border-t border-hir-cream flex items-center justify-between text-xs text-hir-neutral">
                            <span className="capitalize font-semibold text-hir-supporting">
                              {item.media_type === "video" ? "Video Production" : "Photograph"}
                            </span>
                            <button
                              onClick={() => item.media_type === "video" ? setActiveVideo(item) : openLightbox(items, idx)}
                              className="text-hir-gold hover:text-hir-deep font-semibold"
                            >
                              {item.media_type === "video" ? "Watch Video →" : "Preview →"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Video Playback Modal */}
        {activeVideo && (
          <div
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm animate-in fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-black rounded-hir-panel overflow-hidden border border-white/20 shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 bg-[#1A1716] text-white border-b border-white/10">
                <div className="truncate pr-4">
                  <span className="text-[10px] uppercase tracking-wider text-hir-gold block font-semibold">
                    {activeVideo.category_name_en}
                  </span>
                  <span className="font-serif font-bold text-base truncate">
                    {activeVideo.title_en || activeVideo.title}
                  </span>
                </div>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="p-1.5 text-white/70 hover:text-white rounded-full transition-colors"
                  aria-label="Close video player"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={
                    activeVideo.video_url?.includes("watch?v=")
                      ? activeVideo.video_url.replace("watch?v=", "embed/")
                      : activeVideo.video_url || "https://www.youtube.com/embed/dQw4w9WgXcQ"
                  }
                  title={activeVideo.title_en || activeVideo.title || "HIR Video Player"}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* Interactive Photo Lightbox with Next & Prev Controls */}
        {activePhoto && activePhotoIndex !== null && (
          <div
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-md animate-in fade-in"
          >
            {/* Prev Button */}
            {lightboxItems.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoIndex((prev) =>
                    prev !== null && prev > 0 ? prev - 1 : lightboxItems.length - 1
                  );
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next Button */}
            {lightboxItems.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoIndex((prev) =>
                    prev !== null && prev < lightboxItems.length - 1 ? prev + 1 : 0
                  );
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Modal Card Content */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#1A1716] rounded-hir-panel overflow-hidden border border-white/20 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 text-white border-b border-white/10">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase tracking-wider text-hir-gold block font-semibold">
                      {activePhoto.category_name_en || "Photo"}
                    </span>
                    <span className="text-white/40">•</span>
                    <span className="text-[10px] text-white/60 font-mono">
                      {activePhotoIndex + 1} of {lightboxItems.length}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-white">
                    {activePhoto.title_en || activePhoto.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActivePhotoIndex(null)}
                  className="p-1.5 text-white/70 hover:text-white rounded-full transition-colors"
                  aria-label="Close photo preview"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative max-h-[70vh] flex items-center justify-center bg-black p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getMediaUrl(activePhoto.image)}
                  alt={activePhoto.alt_text_en || activePhoto.title_en || "Gallery Photograph"}
                  className="max-h-[65vh] w-auto max-w-full object-contain mx-auto rounded"
                />
              </div>

              {activePhoto.description_en && (
                <div className="p-4 text-xs text-white/80 border-t border-white/10 bg-[#1A1716]">
                  {activePhoto.description_en}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer lang={lang} />
      <WhatsAppButton />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
