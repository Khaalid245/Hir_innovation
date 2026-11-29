"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import InstitutionalTimeline from "@/components/about/InstitutionalTimeline";
import TeamSection from "@/components/about/TeamSection";
import DivisionsSection from "@/components/home/DivisionsSection";
import PartnerStrip from "@/components/home/PartnerStrip";
import { Language } from "@/lib/dictionary";

export default function AboutPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);

  const principles = [
    {
      num: "01",
      title: lang === "en" ? "Authenticity Over Sensationalism" : "Runta oo Laga Doorto Buunbuuninta",
      desc:
        lang === "en"
          ? "We document real stories, cultural identity, and human resilience with dignity and unfiltered editorial truth."
          : "Waxaan diiwaangelinnaa sheekooyin dhab ah, aqoonsi dhaqan, iyo adkeysi aadanaha oo leh sharaf iyo run xaqiiqo ah.",
    },
    {
      num: "02",
      title: lang === "en" ? "Cinematic & Technical Rigor" : "Heerka Sare ee Shaleemada & Farsamada",
      desc:
        lang === "en"
          ? "Combining international cinematography standards with modern creative engineering to achieve lasting aesthetic impact."
          : "Isku darka heerarka sawir-qaadista caalamiga ah iyo injineernimada hal-abuurka casriga ah si loo gaadho saameyn waarta.",
    },
    {
      num: "03",
      title: lang === "en" ? "Knowledge Transfer & Empowerment" : "Wadaagga Aqoonta & Awood-siinta",
      desc:
        lang === "en"
          ? "Every project leaves behind local capacity through hands-on technical mentorship, youth bootcamps, and masterclasses."
          : "Mashruuc kasta wuxuu ka tagaa awood maxalli ah iyada oo loo marayo hagid farsamo, tababarrada dhallinyarada, iyo xiisadaha gaarka ah.",
    },
    {
      num: "04",
      title: lang === "en" ? "Long-Term Institutional Value" : "Qiimo Hay’adeed oo Waara",
      desc:
        lang === "en"
          ? "We build digital platforms and media productions designed for institutional longevity, not fleeting campaigns."
          : "Waxaan dhisnaa madallo dhijitaal ah iyo wax-soo-saar warbaahineed oo loogu talagalay cimri dheeri, ee ma aha ololeyaal ku-meel-gaadh ah.",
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
        {/* About Hero (Figma Node 14:4) */}
        <section className="w-full pt-12 sm:pt-16 pb-16 sm:pb-24 border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
              {lang === "en" ? "ABOUT HIR MEDIA & INNOVATION HUB" : "NAGU SAABSAN · HIR"}
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep leading-tight">
                  {lang === "en"
                    ? "Rooted in Somaliland. Reaching global audiences through narrative and technological excellence."
                    : "Ku xidhan Somaliland. Gaadhaya daawadayaasha caalamka iyada oo loo marayo sheeko-sheegid iyo tiknoolajiyad heer sare ah."}
                </h1>
              </div>
              <div className="lg:col-span-4 text-[15px] text-hir-neutral leading-relaxed">
                <p>
                  {lang === "en"
                    ? "Operating from Hargeisa since 2015, we bridge the gap between world-class creative production and community-driven technology incubation."
                    : "Ka shaqeynayay Hargeysa tan iyo 2015, waxaan dhiseynaa buundada u dhaxeysa wax-soo-saarka hal-abuurka heer caalami ah iyo kobcinta tiknoolajiyada bulshada."}
                </p>
              </div>
            </div>

            {/* Concept Hero Visual Still (Figma Node 14:29) */}
            <div className="relative aspect-[21/9] rounded-hir-panel overflow-hidden bg-gradient-to-r from-[#512117] via-[#70452F] to-[#24211F] shadow-xl flex items-end p-8 text-white">
              <div className="absolute inset-0 bg-black/30" />
              <div className="relative z-10 max-w-xl">
                <span className="text-[10px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block mb-1">
                  LOCATION STILL · HARGEISA
                </span>
                <p className="font-serif text-lg sm:text-xl font-bold text-white">
                  Documenting cultural heritage, economic innovation, and human ambition.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story & Interactive Founding Timeline (Figma Node 14:5, 31:2) */}
        <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              {lang === "en" ? "OUR STORY & EVOLUTION" : "TAARIIXDAYADA & HORUMARKA"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep mb-6">
              {lang === "en" ? "Building an institution from the ground up." : "Dhisidda hay'ad laga bilaabay salka."}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-[15px] sm:text-[16px] text-hir-neutral leading-relaxed mb-12">
              <p>
                {lang === "en"
                  ? "What began in 2015 as a focused documentary and creative photography team in Hargeisa quickly evolved into an indispensable institutional resource for civil society, government, and international agencies across Somaliland."
                  : "Wixii ku bilaabmay 2015 sidii koox dukumiinti iyo sawir-qaadis hal-abuur leh oo ku sugan Hargeysa ayaa si degdeg ah isu beddelay il muhiim u ah bulshada rayidka ah, dawladda, iyo hay’adaha caalamiga ah ee Somaliland oo dhan."}
              </p>
              <p>
                {lang === "en"
                  ? "Recognizing that media and technology are symbiotic, we established the HIR Innovation Hub to provide youth with co-working spaces, coding bootcamps, and early-stage startup incubation."
                  : "Annaga oo aqoonsan in warbaahinta iyo tiknoolajiyadu ay isku xidhan yihiin, waxaan aasaasnay HIR Innovation Hub si loo siiyo dhallinyarada xarumo shaqo, tababarro borogaraamiyeyn, iyo kobcin ganacsi."}
              </p>
            </div>

            {/* Interactive Timeline Component (Figma Node 31:33) */}
            <InstitutionalTimeline lang={lang} />
          </div>
        </section>

        {/* Mission & Vision Panels (Figma Node 14:6) */}
        <section className="w-full py-16 sm:py-24 bg-hir-canvas border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              {lang === "en" ? "PURPOSE & DIRECTION" : "UJEEDDADA & JIDKA"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep mb-12">
              {lang === "en" ? "Mission and Vision" : "Hadafka iyo Aragtiyada"}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Mission Panel */}
              <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-8 sm:p-12 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
                    01 · OUR MISSION
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-hir-charcoal mb-4">
                    {lang === "en" ? "Empowering through narrative & skills" : "Awood-siinta sheekada & xirfadaha"}
                  </h3>
                  <p className="text-[15px] text-hir-neutral leading-relaxed">
                    {lang === "en"
                      ? "To empower organizations, communities, and creators across the Horn of Africa through high-impact visual storytelling, digital education, and sustainable technology solutions."
                      : "Awood-siinta ururada, bulshooyinka, iyo hal-abuurayaasha Geeska Afrika oo dhan iyada oo loo marayo sheeko-sheegid muuqaal ah oo saameyn leh, waxbarashada dhijitaalka ah, iyo xalalka tiknoolajiyada ee waaraya."}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-hir-cream text-xs text-hir-supporting font-semibold">
                  Approved Institutional Mandate
                </div>
              </div>

              {/* Vision Panel */}
              <div className="bg-hir-deep text-white rounded-hir-panel p-8 sm:p-12 shadow-md flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-hir-gold/15 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block mb-3">
                    02 · OUR VISION
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4">
                    {lang === "en" ? "The regional benchmark for creative excellence" : "Heerka gobolka ee hal-abuurka sare"}
                  </h3>
                  <p className="text-[15px] text-hir-cream/85 leading-relaxed">
                    {lang === "en"
                      ? "To be recognized globally as the premier media institution and technology hub in the Horn of Africa, inspiring a self-sustaining ecosystem of digital leaders."
                      : "In la noqdo hay'adda warbaahinta iyo xarunta tiknoolajiyada ee ugu horreysa Geeska Afrika ee heer caalami laga aqoonsan yahay, dhiirrigelinaysa nidaam isku filan oo hoggaamiyeyaal dhijitaal ah."}
                  </p>
                </div>
                <div className="relative z-10 mt-8 pt-4 border-t border-white/15 text-xs text-hir-gold-light font-semibold">
                  2026–2030 Strategic Horizon
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Philosophy: 4 Principles (Figma Node 14:7) */}
        <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              {lang === "en" ? "CORE PRINCIPLES" : "MABAADIIDA ASALKA AH"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep mb-12">
              {lang === "en" ? "Our Operational Philosophy" : "Falsafadda Shaqadeena"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {principles.map((p) => (
                <div
                  key={p.num}
                  className="p-6 rounded-hir-card border border-hir-cream bg-hir-canvas/50 hover:bg-hir-canvas transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xl font-bold text-hir-gold block mb-3">
                      {p.num}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-hir-charcoal mb-2">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-hir-neutral leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Specialists Team Section */}
        <TeamSection lang={lang} />

        {/* Two Divisions Re-iteration (Figma Node 14:8) */}
        <DivisionsSection lang={lang} />

        {/* Institutional Strategic Partners */}
        <PartnerStrip lang={lang} />
      </main>

      <Footer lang={lang} />
      <WhatsAppButton />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
