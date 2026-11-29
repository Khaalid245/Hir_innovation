"use client";

import React, { useState } from "react";
import { Play, X } from "lucide-react";
import { Language } from "@/lib/dictionary";

interface VideoShowcaseProps {
  lang?: Language;
}

interface VideoCardItem {
  id: number;
  title: string;
  category: string;
  duration: string;
  note: string;
  videoUrl: string;
}

export default function VideoShowcaseSection({ lang = "en" }: VideoShowcaseProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos: VideoCardItem[] = [
    {
      id: 1,
      title: lang === "en" ? "Stories From Our Communities" : "Sheekooyin Ka Socda Bulshooyinkeena",
      category: lang === "en" ? "DOCUMENTARY SERIES" : "TAXANAHA DUKUMIINTIGA",
      duration: "12:45",
      note: lang === "en" ? "Cinematic storytelling capturing community resilience." : "Sheeko-sheegid shaleemo ah oo qabanaysa adkeysiga bulshada.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: lang === "en" ? "Behind the Production" : "Dhabarka Wax-soo-saarka",
      category: lang === "en" ? "CINEMATOGRAPHY" : "SAWIR-QAADISTA SHALEEMADA",
      duration: "04:30",
      note: lang === "en" ? "On location with the HIR technical cinematography team." : "Goobta shaqada oo ay la socoto kooxda farsamada HIR.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 3,
      title: lang === "en" ? "Ideas in Motion: Youth Hub" : "Fikradaha Dhaqdhaqaaqa: Xarunta Dhallinyarada",
      category: lang === "en" ? "INNOVATION SPOTLIGHT" : "HAL-ABUURKA DHALLINYARADA",
      duration: "06:15",
      note: lang === "en" ? "Technology mentorship and young developer incubations." : "Hagidda tiknoolajiyada iyo kobcinta horumariyeyaasha da'da yar.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Header (Figma Node 11:5, 11:6) */}
        <div className="mb-12">
          <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
            {lang === "en" ? "CINEMATIC MEDIA SHOWCASE" : "BANDHIGGA MUUQAALKA SHALEEMADA"}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep">
            {lang === "en"
              ? "Stories that move communities and inspire change."
              : "Sheekooyin dhaqaajiya bulshada una horseeda isbeddel."}
          </h2>
        </div>

        {/* 3 Video Cards Grid (Figma Node 11:8, 11:21, 11:34) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Large Card (Node 11:8) */}
          <div className="md:col-span-6 bg-hir-canvas border border-hir-cream rounded-hir-panel overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative aspect-[16/9] bg-gradient-to-tr from-[#512117] to-[#70452F] flex items-center justify-center p-6 text-white overflow-hidden">
              <div className="absolute inset-0 bg-black/20" />
              <button
                onClick={() => setActiveVideo(videos[0].videoUrl)}
                className="relative z-10 w-14 h-14 rounded-full bg-hir-gold text-[#1A1716] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform"
                aria-label="Play video"
              >
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </button>
              <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-[11px] font-mono px-2 py-0.5 rounded text-white">
                {videos[0].duration}
              </span>
            </div>
            <div className="p-6">
              <span className="text-[11px] font-bold tracking-[0.15em] text-hir-supporting uppercase block mb-1">
                {videos[0].category}
              </span>
              <h3 className="font-serif text-xl font-bold text-hir-charcoal mb-2">
                {videos[0].title}
              </h3>
              <p className="text-[13px] text-hir-neutral">{videos[0].note}</p>
            </div>
          </div>

          {/* Secondary Card (Node 11:21) */}
          <div className="md:col-span-3 bg-hir-canvas border border-hir-cream rounded-hir-panel overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative aspect-[16/9] bg-gradient-to-tr from-[#70452F] to-[#24211F] flex items-center justify-center p-4 text-white overflow-hidden">
              <div className="absolute inset-0 bg-black/20" />
              <button
                onClick={() => setActiveVideo(videos[1].videoUrl)}
                className="relative z-10 w-12 h-12 rounded-full bg-hir-gold text-[#1A1716] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform"
                aria-label="Play video"
              >
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </button>
              <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-[11px] font-mono px-2 py-0.5 rounded text-white">
                {videos[1].duration}
              </span>
            </div>
            <div className="p-5">
              <span className="text-[10px] font-bold tracking-[0.15em] text-hir-supporting uppercase block mb-1">
                {videos[1].category}
              </span>
              <h3 className="font-serif text-base font-bold text-hir-charcoal mb-1">
                {videos[1].title}
              </h3>
              <p className="text-[12px] text-hir-neutral">{videos[1].note}</p>
            </div>
          </div>

          {/* Tertiary Card (Node 11:34) */}
          <div className="md:col-span-3 bg-hir-canvas border border-hir-cream rounded-hir-panel overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative aspect-[16/9] bg-gradient-to-tr from-[#24211F] to-[#512117] flex items-center justify-center p-4 text-white overflow-hidden">
              <div className="absolute inset-0 bg-black/20" />
              <button
                onClick={() => setActiveVideo(videos[2].videoUrl)}
                className="relative z-10 w-12 h-12 rounded-full bg-hir-gold text-[#1A1716] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform"
                aria-label="Play video"
              >
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </button>
              <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-[11px] font-mono px-2 py-0.5 rounded text-white">
                {videos[2].duration}
              </span>
            </div>
            <div className="p-5">
              <span className="text-[10px] font-bold tracking-[0.15em] text-hir-supporting uppercase block mb-1">
                {videos[2].category}
              </span>
              <h3 className="font-serif text-base font-bold text-hir-charcoal mb-1">
                {videos[2].title}
              </h3>
              <p className="text-[12px] text-hir-neutral">{videos[2].note}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-10 text-white/80 hover:text-white bg-black/60 p-2 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src={`${activeVideo}?autoplay=1`}
                title="HIR Video Showcase"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
