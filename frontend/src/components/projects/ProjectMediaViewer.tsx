"use client";

import React, { useState } from "react";
import { Play, Image as ImageIcon, X, Languages, Film, ChevronLeft, ChevronRight } from "lucide-react";
import { getMediaUrl } from "@/lib/api";

interface MediaItem {
  id: number;
  media_type: "image" | "video";
  image?: string;
  video_url?: string;
  caption_en?: string;
  caption_so?: string;
  display_order?: number;
}

interface ProjectMediaViewerProps {
  titleEn: string;
  titleSo?: string;
  summaryEn: string;
  summarySo?: string;
  descriptionEn: string;
  descriptionSo?: string;
  coverImage: string;
  videoUrl?: string;
  mediaItems: MediaItem[];
}

export default function ProjectMediaViewer({
  titleEn,
  titleSo,
  summaryEn,
  summarySo,
  descriptionEn,
  descriptionSo,
  coverImage,
  videoUrl,
  mediaItems,
}: ProjectMediaViewerProps) {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeLang, setActiveLang] = useState<"en" | "so">("en");

  const hasSomali = Boolean(descriptionSo && descriptionSo.trim().length > 0);
  const displaySummary = activeLang === "en" ? summaryEn : summarySo || summaryEn;
  const displayDescription = activeLang === "en" ? descriptionEn : descriptionSo || descriptionEn;

  // Extract YouTube embed ID if applicable
  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
    }
    // Vimeo match
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    return url;
  };

  const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null;

  return (
    <div className="space-y-12">
      {/* Video / Hero Media Reel Showcase */}
      <section className="w-full bg-hir-charcoal text-white rounded-hir-panel overflow-hidden border border-hir-cream shadow-xl">
        <div className="relative aspect-[16/9] w-full bg-black">
          {isPlayingVideo && embedUrl ? (
            <div className="relative w-full h-full">
              <iframe
                src={embedUrl}
                title={titleEn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
              <button
                onClick={() => setIsPlayingVideo(false)}
                className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-2 rounded-full transition-colors z-20 flex items-center space-x-1 text-xs"
              >
                <X className="w-4 h-4" />
                <span className="pr-1">Close Reel</span>
              </button>
            </div>
          ) : (
            <div className="relative w-full h-full group cursor-pointer" onClick={() => embedUrl && setIsPlayingVideo(true)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImage}
                alt={titleEn}
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20 flex flex-col justify-between p-6 sm:p-10">
                <div className="flex justify-between items-start">
                  <span className="bg-hir-deep/90 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded text-hir-gold-light border border-hir-gold/30">
                    Production Showcase
                  </span>
                  {videoUrl && (
                    <span className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded text-white font-medium flex items-center space-x-1">
                      <Film className="w-3.5 h-3.5 text-hir-gold" />
                      <span>HD Reel Available</span>
                    </span>
                  )}
                </div>

                <div className="flex items-end justify-between gap-4">
                  <div className="max-w-2xl space-y-2">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {activeLang === "en" ? titleEn : titleSo || titleEn}
                    </h2>
                    {displaySummary && (
                      <p className="text-xs sm:text-sm text-hir-cream/80 line-clamp-2 leading-relaxed">
                        {displaySummary}
                      </p>
                    )}
                  </div>

                  {embedUrl && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPlayingVideo(true);
                      }}
                      className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-hir-gold text-[#1A1716] flex items-center justify-center hover:scale-110 transition-transform shadow-lg group-hover:bg-white"
                      aria-label="Play showreel"
                    >
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Narrative & Case Study Body */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-8 space-y-8">
          {/* Bilingual Switcher if Somali content is available */}
          {hasSomali && (
            <div className="flex items-center justify-between bg-hir-cream/50 p-3 rounded-hir-card border border-hir-cream">
              <div className="flex items-center space-x-2 text-xs font-semibold text-hir-charcoal">
                <Languages className="w-4 h-4 text-hir-gold" />
                <span>Case Study Language / Luuqadda Qoraalka:</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveLang("en")}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                    activeLang === "en"
                      ? "bg-hir-deep text-white shadow-sm"
                      : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setActiveLang("so")}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                    activeLang === "so"
                  ? "bg-hir-deep text-white shadow-sm"
                  : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                  }`}
                >
                  Af-Soomaali
                </button>
              </div>
            </div>
          )}

          <div>
            <h2 className="font-serif text-2xl font-bold text-hir-deep mb-4">
              {activeLang === "en" ? "Context & Strategic Execution" : "Xaaladda & Fulinta Mashruuca"}
            </h2>
            <div className="text-hir-neutral leading-relaxed text-base whitespace-pre-line space-y-4">
              {displayDescription}
            </div>
          </div>

          {/* Key Execution Highlights Box */}
          <div className="p-8 bg-white border border-hir-cream rounded-hir-panel space-y-4 shadow-sm">
            <h3 className="font-serif text-xl font-bold text-hir-charcoal">
              {activeLang === "en" ? "Key Project Highlights & Standards" : "Qodobada Muhiimka ah ee Mashruuca"}
            </h3>
            <ul className="space-y-3 text-sm text-hir-neutral">
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-hir-gold mt-2 shrink-0" />
                <span>Cinema-grade broadcast cameras, field telemetry rigs, and drone optics deployed on location.</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-hir-gold mt-2 shrink-0" />
                <span>Direct youth capability development and local engineering mentorship integrated throughout delivery.</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-hir-gold mt-2 shrink-0" />
                <span>Multilingual documentation archived for regional academic, governmental, and international access.</span>
              </li>
            </ul>
          </div>

          {/* Production & Behind-The-Scenes Media Gallery */}
          {mediaItems && mediaItems.length > 0 && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between pb-2 border-b border-hir-cream">
                <div className="flex items-center space-x-2">
                  <ImageIcon className="w-4 h-4 text-hir-gold" />
                  <h3 className="font-serif text-xl font-bold text-hir-deep">
                    Production &amp; Field Gallery ({mediaItems.length})
                  </h3>
                </div>
                <span className="text-xs text-hir-neutral">Click photo to expand</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mediaItems.map((item, idx) => {
                  const imgUrl = getMediaUrl(item.image);
                  const caption = activeLang === "en" ? item.caption_en : item.caption_so || item.caption_en;

                  return (
                    <div
                      key={item.id}
                      onClick={() => setLightboxIndex(idx)}
                      className="group cursor-pointer bg-white border border-hir-cream rounded-hir-card overflow-hidden hover:border-hir-gold transition-colors shadow-sm"
                    >
                      <div className="relative aspect-[4/3] bg-hir-charcoal overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imgUrl}
                          alt={caption || `Production photo ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      {caption && (
                        <div className="p-3">
                          <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed">
                            {caption}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Callout */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-6 sm:p-8 space-y-4 shadow-sm sticky top-28">
            <span className="text-[10px] font-bold tracking-[0.2em] text-hir-supporting uppercase block">
              PARTNERSHIP &amp; COMMISSIONS
            </span>
            <h3 className="font-serif text-xl font-bold text-hir-deep">
              Commission a Project with HIR
            </h3>
            <p className="text-xs text-hir-neutral leading-relaxed">
              Have a documentary concept, commercial film campaign, or technology incubation requirement? Contact our team in Hargeisa to request a project proposal.
            </p>
            <div className="space-y-2.5 pt-2">
              <a
                href="/contact"
                className="block text-center bg-hir-deep hover:bg-hir-supporting text-white font-semibold text-xs py-3 rounded-hir-card transition-all"
              >
                Start Project Inquiry
              </a>
              <a
                href="/projects"
                className="block text-center bg-white border border-hir-cream hover:border-hir-gold text-hir-charcoal font-semibold text-xs py-2.5 rounded-hir-card transition-all"
              >
                Browse All Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Images */}
      {lightboxIndex !== null && mediaItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {mediaItems.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + mediaItems.length) % mediaItems.length);
                }}
                className="absolute left-4 sm:left-8 text-white p-3 rounded-full bg-black/60 hover:bg-black/90 transition-colors z-50"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % mediaItems.length);
                }}
                className="absolute right-4 sm:right-8 text-white p-3 rounded-full bg-black/60 hover:bg-black/90 transition-colors z-50"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getMediaUrl(mediaItems[lightboxIndex].image)}
              alt="Expanded view"
              className="max-w-full max-h-[75vh] object-contain rounded-hir-card"
            />
            {mediaItems[lightboxIndex].caption_en && (
              <p className="mt-3 text-xs sm:text-sm text-hir-cream text-center max-w-xl">
                {activeLang === "en"
                  ? mediaItems[lightboxIndex].caption_en
                  : mediaItems[lightboxIndex].caption_so || mediaItems[lightboxIndex].caption_en}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
