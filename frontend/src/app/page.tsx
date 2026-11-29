"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import DivisionsSection from "@/components/home/DivisionsSection";
import VideoShowcaseSection from "@/components/home/VideoShowcaseSection";
import FeaturedProjectsSection from "@/components/home/FeaturedProjectsSection";
import PartnerStrip from "@/components/home/PartnerStrip";
import NewsEventsSection from "@/components/home/NewsEventsSection";
import { Language } from "@/lib/dictionary";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      {/* Global Navigation Header (Figma Node 7:3) */}
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        {/* 1. Hero with Showreel Player (Figma Node 7:17, 7:26) */}
        <HeroSection lang={lang} />

        {/* 2. Institutional Introduction (Figma Node 7:32) */}
        <AboutSection lang={lang} />

        {/* 3. Organizational Divisions (Figma Node 7:37) */}
        <DivisionsSection lang={lang} />

        {/* 4. Strategic & Institutional Partners */}
        <PartnerStrip lang={lang} />

        {/* 5. Selected Media Productions (Figma Node 11:4) */}
        <VideoShowcaseSection lang={lang} />

        {/* 6. Featured Projects & Case Studies (Figma Node 7:56) */}
        <FeaturedProjectsSection lang={lang} />

        {/* 7. Dispatches & Gatherings: News and Events (Figma Node 7:67) */}
        <NewsEventsSection lang={lang} />
      </main>

      {/* Global Institutional Footer with Integrated Newsletter (Figma Node 7:89) */}
      <Footer lang={lang} />

      {/* Interactive Global Utilities */}
      <WhatsAppButton />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
