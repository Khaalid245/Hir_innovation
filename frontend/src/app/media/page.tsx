"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, ArrowRight, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";

export default function MediaPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const services = [
    { id: "01", name: lang === "en" ? "Media Production" : "Wax-soo-saarka Warbaahinta", desc: "Comprehensive broadcast and digital video production." },
    { id: "02", name: lang === "en" ? "Video Production & Filmmaking" : "Sameynta Filimada & Muuqaallada", desc: "Cinematic 4K acquisition with high-end optics." },
    { id: "03", name: lang === "en" ? "Professional Photography" : "Sawir-qaadista Xirfadeed", desc: "Studio, commercial portraiture, and field photography." },
    { id: "04", name: lang === "en" ? "Documentary Production" : "Soo Saarka Dukumiintiyada", desc: "Research-driven humanitarian and cultural films." },
    { id: "05", name: lang === "en" ? "Commercial Advertisements" : "Xayeysiisyada Ganacsiga", desc: "High-impact promotional spots for regional enterprises." },
    { id: "06", name: lang === "en" ? "Event & Conference Coverage" : "Tabinta Shirarka & Munaasabadaha", desc: "Multi-camera live recording and same-day recaps." },
    { id: "07", name: lang === "en" ? "Multi-Cam Live Streaming" : "Tabinta Tooska ah ee Baraha", desc: "Fiber and cellular bonding high-definition broadcast." },
    { id: "08", name: lang === "en" ? "Graphic Design & Branding" : "Naqshadaynta & Sumadda", desc: "Visual identities, style guidelines, and campaign collateral." },
    { id: "09", name: lang === "en" ? "Digital Media Management" : "Maamulka Warbaahinta Dhijitaalka ah", desc: "Social content calendars, syndication, and analytics." },
    { id: "10", name: lang === "en" ? "Editing & Post-Production" : "Isku-dubbaridka & Dhammaystirka", desc: "Color grading, sound engineering, and motion typography." },
  ];

  const steps = [
    {
      num: "01",
      title: lang === "en" ? "Discover & Shape" : "Baadh & Qaabeey",
      desc: lang === "en" ? "Audience research, narrative treatment, scriptwriting, and production logistics." : "Falanqaynta daawadayaasha, qorista qoraalka, iyo qorsheynta farsamada.",
    },
    {
      num: "02",
      title: lang === "en" ? "Create & Capture" : "Abuur & Qabo",
      desc: lang === "en" ? "Multi-camera cinematography, sound engineering, field direction, and aerial capture." : "Sawir-qaadista shaleemada, duubista codka, iyo duulinta diyaaradaha yar-yar.",
    },
    {
      num: "03",
      title: lang === "en" ? "Edit & Deliver" : "Dhammaystir & Gaadhsii",
      desc: lang === "en" ? "DaVinci color mastering, audio mixing, subtitle localization, and multi-format export." : "Dheeha midabada, isku-darka codadka, tarjumaadda afafka, iyo faafinta.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        {/* Cinematic Hero (Figma Node 47:25) */}
        <section className="relative w-full pt-12 sm:pt-16 pb-16 sm:pb-24 bg-hir-deep text-white border-b border-hir-cream overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block mb-3">
              {lang === "en" ? "HIR MEDIA · CREATIVE SERVICES & PRODUCTION" : "HIR MEDIA · WAX-SOO-SAARKA HAL-ABUURKA"}
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  {lang === "en" ? "The Power of Stories. The Impact of Media." : "Awoodda Sheekooyinka. Saamaynta Warbaahinta."}
                </h1>
              </div>
              <div className="lg:col-span-4 text-[15px] text-hir-cream/80 leading-relaxed">
                <p>
                  {lang === "en"
                    ? "Producing cinema-grade commercial productions, documentaries, and creative communications across East Africa."
                    : "Soo saarista filimaan ganacsi oo heer sare ah, dukumiintiyo, iyo xidhiidh hal-abuur leh oo Geeska Afrika oo dhan ah."}
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="bg-hir-gold hover:bg-[#A88450] text-[#1A1716] font-semibold text-xs px-5 py-2.5 rounded-hir-card flex items-center space-x-2 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Showreel</span>
                  </button>
                  <Link
                    href="/projects"
                    className="border border-white/30 hover:border-white text-white font-semibold text-xs px-5 py-2.5 rounded-hir-card transition-colors"
                  >
                    Explore Selected Work →
                  </Link>
                </div>
              </div>
            </div>

            {/* Showreel Poster with Play Trigger (Figma Node 47:53) */}
            <div className="relative aspect-[21/9] rounded-hir-panel overflow-hidden bg-gradient-to-tr from-[#24211F] to-[#70452F] shadow-2xl flex items-center justify-center border border-white/10 group">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <button
                onClick={() => setIsPlayingVideo(true)}
                className="relative z-10 w-20 h-20 rounded-full bg-hir-gold text-[#1A1716] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"
                aria-label="Play showreel"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>
              <div className="absolute bottom-6 left-6 z-10">
                <span className="text-[10px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block">
                  SHOWREEL 2026
                </span>
                <p className="font-serif text-lg font-bold text-white">
                  HIR Media Production Benchmark Reel
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Media Introduction (Figma Node 47:26) */}
        <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] rounded-hir-panel overflow-hidden bg-gradient-to-br from-[#70452F] to-[#512117] p-8 text-white shadow-lg flex flex-col justify-end">
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="relative z-10">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block mb-1">
                      CINEMATOGRAPHY UNIT · HARGEISA
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      Field Cinematography & Storytelling
                    </h3>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block">
                  {lang === "en" ? "AUTHENTIC VOICE" : "CODKA DHABTA AH"}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep leading-snug">
                  {lang === "en"
                    ? "We produce visual media that moves people and shifts perspectives."
                    : "Waxaan soo saarnaa warbaahin muuqaal ah oo dadka dhaqaajisa aragtidana wax ka beddesha."}
                </h2>
                <p className="text-[15px] sm:text-[16px] text-hir-neutral leading-relaxed">
                  {lang === "en"
                    ? "Our production crew combines local cultural intimacy with international filmmaking standards. From script development to field cinematography, color grading, and broadcast delivery, we handle the complete creative pipeline in-house."
                    : "Kooxdayada wax-soo-saarku waxay isku daraan aqoonta qotada dheer ee dhaqanka maxalliga ah iyo heerarka filim-sameynta caalamiga ah. Laga bilaabo qorista sheekada ilaa sawir-qaadista goobta, dheeha midabada, iyo tabinta, waxaan gacanta ku haynaa dhammaan dhuumaha hal-abuurka."}
                </p>
                <div className="pt-2 text-xs font-semibold text-hir-supporting">
                  Hargeisa Headquarters · Operations across East Africa
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work Showcase: 4 Formats (Figma Node 47:27) */}
        <section className="w-full py-16 sm:py-24 bg-hir-canvas border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
                  PORTFOLIO SECTORS
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep">
                  Selected Work by Category
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-bold text-hir-deep hover:text-hir-supporting transition-colors flex items-center space-x-1"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 text-hir-gold" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Documentary Films", tag: "Humanitarian & Cultural", count: "18 Productions" },
                { title: "Commercial Campaigns", tag: "Corporate & Enterprise", count: "32 Spots" },
                { title: "Event Coverage", tag: "Conferences & Summits", count: "45 Events" },
                { title: "Digital Media Series", tag: "Social & Narrative Shorts", count: "60+ Videos" },
              ].map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-hir-cream rounded-hir-card p-6 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-hir-supporting uppercase block mb-2">
                      {cat.tag}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors mb-2">
                      {cat.title}
                    </h3>
                  </div>
                  <div className="mt-6 pt-4 border-t border-hir-cream flex justify-between items-center text-xs text-hir-neutral">
                    <span>{cat.count}</span>
                    <ArrowRight className="w-4 h-4 text-hir-gold group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10 Creative Services Grid (Figma Node 47:28) */}
        <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              SERVICE SCOPE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep mb-12">
              Creative Production Services
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-6">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="py-4 border-b border-hir-cream flex items-start space-x-4 group"
                >
                  <span className="font-mono text-sm font-bold text-hir-gold shrink-0 mt-0.5">
                    {s.id}
                  </span>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors mb-1">
                      {s.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-hir-neutral">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Production Approach Pipeline (Figma Node 47:29) */}
        <section className="w-full py-16 sm:py-24 bg-hir-canvas border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              METHODOLOGY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep mb-12">
              Our Production Approach
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((st) => (
                <div
                  key={st.num}
                  className="bg-white border-2 border-hir-cream rounded-hir-card p-8 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-2xl font-bold text-hir-gold block mb-3">
                      {st.num}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-hir-charcoal mb-2">
                      {st.title}
                    </h3>
                    <p className="text-sm text-hir-neutral leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct CTA */}
            <div className="mt-16 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-hir-deep hover:bg-hir-supporting text-white text-sm font-semibold px-8 py-4 rounded-hir-card shadow-sm hover:shadow transition-all"
              >
                <span>Start a Media Project with Us</span>
                <ArrowRight className="w-4 h-4 text-hir-gold-light" />
              </Link>
            </div>
          </div>
        </section>
      </main>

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
                title="HIR Media Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <Footer lang={lang} />
      <WhatsAppButton />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
