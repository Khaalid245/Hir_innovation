"use client";

import React from "react";
import Link from "next/link";
import { Language, dictionaries } from "@/lib/dictionary";

interface AboutSectionProps {
  lang?: Language;
}

export default function AboutSection({ lang = "en" }: AboutSectionProps) {
  const dict = dictionaries[lang];

  return (
    <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Eyebrow & Headline Column (Figma Node 7:33, 7:34) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block">
              {lang === "en" ? "ABOUT THE INSTITUTION" : "KU SAABSAN HAY’ADDA"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep leading-snug">
              {lang === "en"
                ? "Bringing creative media production and technology together under one institutional identity."
                : "Isku keenidda wax-soo-saarka warbaahinta hal-abuurka leh iyo tiknoolajiyada hal hayad dhexdeeda."}
            </h2>
          </div>

          {/* Description & Narrative Column (Figma Node 7:35, 7:36) */}
          <div className="lg:col-span-7 space-y-6 text-hir-neutral text-[15px] sm:text-[16px] leading-relaxed">
            <p>
              {lang === "en"
                ? "Founded in 2015 in Hargeisa, Somaliland, HIR Media & Innovation Hub operates as a hybrid corporate and community platform. We believe high-fidelity storytelling and digital skills are foundational catalysts for social and economic progress across the Horn of Africa."
                : "La aasaasay 2015 magaalada Hargeysa, Somaliland, HIR Media & Innovation Hub waxay u shaqaysaa sidii madal isku dhaf ah oo ganacsi iyo bulsho. Waxaan aaminsanahay in sheeko-sheegidda tayo sare leh iyo xirfadaha dhijitaalka ahi ay yihiin horseedka aasaasiga ah ee horumarka bulshada iyo dhaqaalaha Geeska Afrika."}
            </p>
            <p>
              {lang === "en"
                ? "Through HIR Media, we produce authentic documentaries, commercials, and visual communications. Through the HIR Innovation Hub, we equip innovators with co-working spaces, coding bootcamps, and technical incubation."
                : "Iyada oo loo marayo HIR Media, waxaan soo saarnaa dukumiintiyo dhab ah, xayeysiisyada ganacsiga, iyo xidhiidhka muuqaalka ah. Iyada oo loo marayo HIR Innovation Hub, waxaan ku qalabeynaa hal-abuurayaasha xarumo shaqo, tababarro borogaraamiyeynta ah, iyo kobcinta farsamada."}
            </p>

            <div className="pt-2 flex items-center justify-between border-t border-hir-cream pt-4">
              <span className="text-xs font-semibold text-hir-charcoal tracking-wide">
                Hargeisa, Somaliland · Operational Hub
              </span>
              <Link
                href="/about"
                className="text-xs font-bold text-hir-supporting hover:text-hir-deep transition-colors"
              >
                {dict.common.learnMore} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
