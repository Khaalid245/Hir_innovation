"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Language } from "@/lib/dictionary";

interface TimelineProps {
  lang?: Language;
}

interface Milestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  status: "confirmed" | "milestone";
}

export default function InstitutionalTimeline({ lang = "en" }: TimelineProps) {
  const [activeMilestone, setActiveMilestone] = useState(0);

  const milestones: Milestone[] = [
    {
      year: "2015",
      title: lang === "en" ? "Confirmed Founding in Hargeisa" : "Aasaaskii Rasmiga ahaa ee Hargeysa",
      subtitle: lang === "en" ? "FOUNDING MILESTONE" : "DHACDADI KOOBAAD",
      description:
        lang === "en"
          ? "Established as a dedicated media production company in Hargeisa, Somaliland, committed to professional storytelling, cultural documentation, and visual media."
          : "Waxaa loo aasaasay sidii shirkad wax-soo-saar warbaahineed oo gaar ah oo ku taal Hargeysa, Somaliland, oo u heellan sheeko-sheegidda xirfadeed iyo diiwaangelinta dhaqanka.",
      status: "confirmed",
    },
    {
      year: "2019",
      title: lang === "en" ? "Launch of HIR Innovation Hub" : "Daah-furka HIR Innovation Hub",
      subtitle: lang === "en" ? "DUAL-DIVISION EXPANSION" : "BALLAADHINTA HAY’ADDA",
      description:
        lang === "en"
          ? "Expanded into a dual-division corporate institution by adding the Innovation Hub to deliver digital skills training, coding bootcamps, and co-working facilities."
          : "Waxay isu beddeshay hay'ad laba qaybood leh iyada oo lagu daray Innovation Hub si loo bixiyo tababarka xirfadaha dhijitaalka ah iyo xarumaha wada-shaqeynta.",
      status: "milestone",
    },
    {
      year: "2023–Present",
      title: lang === "en" ? "Cross-Border Partnerships & Digital Maturity" : "Iskaashiga Gobolka & Biseylka Dhijitaalka ah",
      subtitle: lang === "en" ? "REGIONAL LEADERSHIP" : "HOGGAANKA GOBOLKA",
      description:
        lang === "en"
          ? "Producing large-scale documentary campaigns for international agencies while graduating multi-cohort tech fellows from the incubation programs."
          : "Soo saarista ololeyaal dukumiinti oo baaxad weyn oo loogu talagalay hay'adaha caalamiga ah iyada oo la qalin-jabiyey dhowr kooxood oo farsamo ah.",
      status: "milestone",
    },
  ];

  return (
    <div className="w-full my-8">
      {/* Timeline Navigation Bar (Figma Node 31:2) */}
      <div className="relative mb-8">
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-hir-cream -translate-y-1/2 z-0" />
        <div className="relative z-10 flex justify-between">
          {milestones.map((item, idx) => {
            const isSelected = activeMilestone === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveMilestone(idx)}
                className="flex flex-col items-center group focus:outline-none"
              >
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 border-2 ${
                    isSelected
                      ? "bg-hir-deep border-hir-gold text-white scale-110 shadow-md"
                      : "bg-white border-hir-cream text-hir-charcoal hover:border-hir-supporting"
                  }`}
                >
                  {item.year.split("–")[0]}
                </div>
                <span
                  className={`mt-2 text-[11px] font-bold tracking-wider uppercase transition-colors hidden sm:block ${
                    isSelected ? "text-hir-deep" : "text-hir-neutral"
                  }`}
                >
                  {item.year}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Card (Figma Node 31:33 Default/Hover) */}
      <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-6 sm:p-10 shadow-sm transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-hir-cream mb-4 gap-2">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-hir-gold shrink-0" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase">
              {milestones[activeMilestone].subtitle}
            </span>
          </div>
          <span className="text-sm font-bold text-hir-deep font-mono">
            {milestones[activeMilestone].year}
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-hir-charcoal mb-3">
          {milestones[activeMilestone].title}
        </h3>

        <p className="text-[15px] sm:text-[16px] text-hir-neutral leading-relaxed max-w-2xl">
          {milestones[activeMilestone].description}
        </p>

        <div className="mt-6 pt-4 border-t border-hir-cream/50 flex justify-end">
          <button
            onClick={() => setActiveMilestone((prev) => (prev + 1) % milestones.length)}
            className="text-xs font-bold text-hir-deep hover:text-hir-supporting transition-colors flex items-center space-x-1"
          >
            <span>Next Milestone</span>
            <ChevronRight className="w-4 h-4 text-hir-gold" />
          </button>
        </div>
      </div>
    </div>
  );
}
