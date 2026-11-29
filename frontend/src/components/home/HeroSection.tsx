"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, ArrowRight, X } from "lucide-react";
import { Language, dictionaries } from "@/lib/dictionary";

interface HeroSectionProps {
  lang?: Language;
}

export default function HeroSection({ lang = "en" }: HeroSectionProps) {
  const dict = dictionaries[lang];
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <section className="relative w-full pt-12 sm:pt-16 lg:pt-24 pb-16 sm:pb-24 border-b border-hir-cream overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[11px] sm:text-[12px] font-bold tracking-[0.2em] text-hir-supporting uppercase">
              <span>HIR MEDIA & INNOVATION HUB</span>
              <span className="text-hir-gold">·</span>
              <span>HARGEISA, SOMALILAND</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-hir-deep leading-[1.15]">
              {lang === "en" ? (
                <>
                  Ideas deserve to be seen. <br className="hidden sm:inline" />
                  <span className="text-hir-charcoal">Impact deserves to be built.</span>
                </>
              ) : (
                <>
                  Fikraduhu waxay mudan yihiin in la arko. <br className="hidden sm:inline" />
                  <span className="text-hir-charcoal">Saamayntuna waxay mudan tahay in la dhiso.</span>
                </>
              )}
            </h1>

            <p className="text-[16px] sm:text-[18px] text-hir-neutral leading-relaxed max-w-xl">
              {lang === "en"
                ? "A unified digital platform uniting world-class media production with technology incubation, youth training, and community development."
                : "Madal mideysan oo isku xidha wax-soo-saarka warbaahinta heer caalami ah iyo kobcinta tiknoolajiyada, tababarka dhallinyarada, iyo horumarinta bulshada."}
            </p>

            {/* Calls to Action (Figma Node 7:21) */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <Link
                href="/projects"
                className="bg-hir-deep hover:bg-hir-supporting text-white text-[14px] font-semibold px-6 py-3.5 rounded-hir-card transition-all duration-200 flex items-center space-x-2 shadow-sm hover:shadow"
              >
                <span>{dict.common.exploreWork}</span>
                <ArrowRight className="w-4 h-4 text-hir-gold-light" />
              </Link>

              <Link
                href="/hub"
                className="border border-hir-charcoal/30 hover:border-hir-deep text-hir-charcoal hover:text-hir-deep text-[14px] font-semibold px-6 py-3.5 rounded-hir-card transition-colors bg-white/50 backdrop-blur-sm"
              >
                {lang === "en" ? "Discover Innovation Hub" : "Baro Innovation Hub"}
              </Link>
            </div>

            <div className="pt-2 text-[12px] text-hir-neutral">
              <span>Established in 2015 · Serving East Africa and Global Partners</span>
            </div>
          </div>

          {/* Right Column: Showreel Video Player (Figma Node 7:26) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-hir-panel overflow-hidden bg-gradient-to-br from-[#512117] to-[#24211F] p-6 flex flex-col justify-between text-white shadow-xl group border border-white/10">
              {/* Background Aesthetic Artwork Texture */}
              <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 bg-[radial-gradient(#b99560_1px,transparent_1px)] [background-size:16px_16px]" />

              <div className="relative z-10 flex justify-between items-start">
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase bg-black/40 px-3 py-1 rounded backdrop-blur-sm">
                  OFFICIAL SHOWREEL
                </span>
                <span className="text-[12px] font-mono text-white/70 bg-black/40 px-2.5 py-1 rounded">
                  03:45
                </span>
              </div>

              {/* Center Play Button (Figma Node 7:29) */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <button
                  onClick={() => setIsPlayingVideo(true)}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-hir-gold hover:bg-[#A88450] text-[#1A1716] flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 focus:outline-none"
                  aria-label="Play HIR Showreel"
                >
                  <Play className="w-7 h-7 fill-current ml-1" />
                </button>
                <span className="text-xs font-semibold text-white/90 mt-3 tracking-wider uppercase">
                  {dict.common.watchShowreel}
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                  HIR Media & Innovation Showreel
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Documentary, commercial films, and technology incubation across Somaliland.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {isPlayingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden shadow-2xl">
            <button
              onClick={() => setIsPlayingVideo(false)}
              className="absolute top-4 right-4 z-10 text-white/80 hover:text-white bg-black/60 p-2 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="HIR Showreel Video"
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
