"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Film, Cpu } from "lucide-react";
import { Language } from "@/lib/dictionary";

interface DivisionsSectionProps {
  lang?: Language;
}

export default function DivisionsSection({ lang = "en" }: DivisionsSectionProps) {
  return (
    <section className="w-full py-16 sm:py-24 bg-hir-canvas border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Section Header (Figma Node 7:38, 7:39) */}
        <div className="mb-12 sm:mb-16">
          <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
            {lang === "en" ? "ORGANIZATIONAL STRUCTURE" : "QAAB-DHISMEEDKA HAY’ADDA"}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep">
            {lang === "en"
              ? "Two distinct divisions. One institutional mission."
              : "Laba qaybood oo gaar ah. Hal hadaf oo hay’adeed."}
          </h2>
        </div>

        {/* Dual Division Panels (Figma Node 7:40, 7:48) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* HIR Media Division Card (Dark Panel) */}
          <div className="bg-hir-deep text-white rounded-hir-panel p-8 sm:p-12 flex flex-col justify-between shadow-lg relative overflow-hidden group">
            {/* Ambient Gold Accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-hir-gold/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-white/10 rounded-lg text-hir-gold-light">
                  <Film className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase">
                  DIVISION 01
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-white mb-2">
                HIR MEDIA
              </h3>
              <p className="text-[13px] font-semibold text-hir-gold-light tracking-wide mb-4">
                {lang === "en"
                  ? "Media Production, Creative Services & Visual Storytelling"
                  : "Wax-soo-saarka Warbaahinta, Adeegyada Hal-abuurka & Sheeko-sheegidda"}
              </p>
              <p className="text-[14px] text-hir-cream/80 leading-relaxed mb-6">
                {lang === "en"
                  ? "Crafting cinematic documentaries, high-impact commercial films, event coverage, and creative brand communications that tell authentic stories."
                  : "Sameynta dukumiintiyo shaleemo ah, filimaan xayeysiis ganacsi oo saameyn sare leh, tabinta munaasabadaha, iyo xidhiidhka sumadda hal-abuurka leh."}
              </p>

              <div className="pt-6 border-t border-white/15 mb-8">
                <span className="text-[11px] font-bold text-white/50 uppercase tracking-wider block mb-3">
                  {lang === "en" ? "CORE SERVICES" : "ADEEGYADA GUUD"}
                </span>
                <p className="text-[13px] text-hir-cream/90 font-medium leading-loose">
                  Documentary Production · Commercial Films · Photography · Live Streaming · Creative Campaigns
                </p>
              </div>
            </div>

            <Link
              href="/media"
              className="inline-flex items-center space-x-2 text-[14px] font-bold text-hir-gold-light hover:text-white transition-colors group-hover:translate-x-1 duration-200"
            >
              <span>{lang === "en" ? "Explore HIR Media" : "Baadh HIR Media"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* HIR Innovation Hub Division Card (Light Cream Panel) */}
          <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-8 sm:p-12 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            {/* Ambient Neutral Accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-hir-cream/40 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-hir-cream rounded-lg text-hir-supporting">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase">
                  DIVISION 02
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-hir-charcoal mb-2">
                HIR INNOVATION HUB
              </h3>
              <p className="text-[13px] font-semibold text-hir-supporting tracking-wide mb-4">
                {lang === "en"
                  ? "Innovation, Knowledge Sharing, Training & Community"
                  : "Hal-abuurka, Wadaagga Aqoonta, Tababarka & Bulshada"}
              </p>
              <p className="text-[14px] text-hir-neutral leading-relaxed mb-6">
                {lang === "en"
                  ? "Fostering entrepreneurial and technological talent in Hargeisa through incubation pipelines, co-working infrastructure, coding academies, and mentorship."
                  : "Kobcinta hibooyinka ganacsiga iyo tiknoolajiyada ee Hargeysa iyada oo loo marayo dhuumaha kobcinta, kaabayaasha wada-shaqeynta, iyo akadeemiyada barnaamijyada."}
              </p>

              <div className="pt-6 border-t border-hir-cream mb-8">
                <span className="text-[11px] font-bold text-hir-neutral/60 uppercase tracking-wider block mb-3">
                  {lang === "en" ? "CORE PILLARS" : "TIIRARKA MUHIIMKA AH"}
                </span>
                <p className="text-[13px] text-hir-charcoal font-medium leading-loose">
                  Co-working & Community Hub · Incubation & Mentorship · Digital Skills Training · Technology Bootcamps
                </p>
              </div>
            </div>

            <Link
              href="/hub"
              className="inline-flex items-center space-x-2 text-[14px] font-bold text-hir-deep hover:text-hir-supporting transition-colors group-hover:translate-x-1 duration-200"
            >
              <span>{lang === "en" ? "Explore Innovation Hub" : "Baadh Innovation Hub"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
