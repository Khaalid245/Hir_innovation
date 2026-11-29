"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Users, Award, BookOpen, Rocket } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";

export default function HubPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);

  const pillars = [
    {
      icon: <Users className="w-6 h-6 text-hir-gold" />,
      title: lang === "en" ? "Co-Working & Community Hub" : "Xarunta Wada-shaqeynta & Bulshada",
      desc: lang === "en" ? "Modern open-plan co-working spaces, high-speed fiber internet, private meeting rooms, and collaborative event spaces in Hargeisa." : "Xarumo wada-shaqeyneyd oo casri ah, internet xawaare sare leh, qolal gaar ah oo shirarka ah, iyo meelo ballaadhan.",
    },
    {
      icon: <Rocket className="w-6 h-6 text-hir-supporting" />,
      title: lang === "en" ? "Startup Incubation & Mentorship" : "Kobcinta Shirkadaha & Hagidda",
      desc: lang === "en" ? "Structured 12-week incubation cohorts providing business development, legal advisory, financial modeling, and seed pitch readiness." : "Barnaamijyo kobcin oo 12 toddobaad ah oo bixiya horumarinta ganacsiga, la-talinta sharciga, iyo u diyaargarowga maalgelinta.",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-hir-deep" />,
      title: lang === "en" ? "Digital Skills & Coding Academies" : "Xirfadaha Dhijitaalka & Barnaamijyada",
      desc: lang === "en" ? "Full-stack software engineering, UI/UX product design, data analytics, and digital marketing bootcamps for ambitious Somali youth." : "Tababarrada injineernimada software-ka, naqshadaynta UI/UX, falanqaynta xogta, iyo suuq-geynta dhijitaalka ah.",
    },
    {
      icon: <Award className="w-6 h-6 text-hir-gold" />,
      title: lang === "en" ? "Tech Meetups & Hackathons" : "Kulamada Farsamada & Tartamada",
      desc: lang === "en" ? "Hosting monthly developer meetups, women-in-tech roundtables, demo days, and open-source civic hackathons in Somaliland." : "Martigelinta kulamada bilaha ah ee horumariyeyaasha, miisaska wada-hadalka haweenka ee farsamada, iyo tartamada hal-abuurka.",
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
        {/* Hub Hero */}
        <section className="w-full pt-12 sm:pt-16 pb-16 sm:pb-24 border-b border-hir-cream bg-white">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
              {lang === "en" ? "HIR INNOVATION HUB · TECHNOLOGY & COMMUNITY" : "HIR INNOVATION HUB · TIKNOOLAJIYADDA & BULSHADA"}
            </span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep leading-tight">
                  {lang === "en"
                    ? "Fostering the next generation of innovators, creators, and technology leaders in Somaliland."
                    : "Kobcinta jiilka xiga ee hal-abuurayaasha, farsamo-yaqaannada, iyo hoggaamiyeyaasha tiknoolajiyada ee Somaliland."}
                </h1>
              </div>
              <div className="lg:col-span-4 text-[15px] text-hir-neutral leading-relaxed">
                <p>
                  {lang === "en"
                    ? "We provide the infrastructure, technical training, and collaborative community needed to turn bold ideas into sustainable digital enterprises."
                    : "Waxaan bixinnaa kaabayaasha, tababarka farsamada, iyo bulshada iskaashiga ah ee loo baahan yahay si fikradaha loogu beddelo ganacsiyo dhijitaal ah oo waaraya."}
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 bg-hir-deep hover:bg-hir-supporting text-white text-xs font-semibold px-5 py-2.5 rounded-hir-card transition-colors"
                  >
                    <span>Join the Hub Community</span>
                    <ArrowRight className="w-3.5 h-3.5 text-hir-gold-light" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Visual Banner */}
            <div className="relative aspect-[21/9] rounded-hir-panel overflow-hidden bg-gradient-to-tr from-[#24211F] via-[#514840] to-[#70452F] p-8 text-white flex items-end shadow-xl">
              <div className="relative z-10 max-w-xl">
                <span className="text-[10px] font-bold tracking-wider text-hir-gold-light uppercase block mb-1">
                  COMMUNITY CO-WORKING & INCUBATION
                </span>
                <p className="font-serif text-lg sm:text-xl font-bold text-white">
                  Empowering over 500 young software developers and tech innovators annually.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="w-full py-16 sm:py-24 bg-hir-canvas border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              PROGRAM PILLARS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep mb-12">
              How the Innovation Hub Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pillars.map((p, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-hir-cream rounded-hir-card p-8 shadow-sm flex flex-col justify-between group hover:border-hir-gold transition-colors"
                >
                  <div>
                    <div className="p-3 bg-hir-canvas rounded-lg inline-block mb-4">
                      {p.icon}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-hir-charcoal mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm text-hir-neutral leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
      <WhatsAppButton />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
