"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Film, Cpu, Users, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";
import { getTeam, getMediaUrl, fallbackTeam } from "@/lib/api";
import { TeamMemberItem } from "@/lib/types";

export default function TeamPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [team, setTeam] = useState<TeamMemberItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDivision, setSelectedDivision] = useState<"all" | "media" | "hub">("all");

  useEffect(() => {
    async function loadTeam() {
      setLoading(true);
      try {
        const data = await getTeam();
        setTeam(data && data.length > 0 ? data : fallbackTeam);
      } catch (err) {
        console.error("Failed to load team", err);
        setTeam(fallbackTeam);
      } finally {
        setLoading(false);
      }
    }
    loadTeam();
  }, []);

  const filteredTeam = team.filter((m) => {
    if (selectedDivision === "all") return true;
    if (selectedDivision === "media") return m.division === "media" || m.division === "both";
    if (selectedDivision === "hub") return m.division === "hub" || m.division === "both";
    return true;
  });

  const mediaCount = team.filter((m) => m.division === "media" || m.division === "both").length;
  const hubCount = team.filter((m) => m.division === "hub" || m.division === "both").length;

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="w-full pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
              {lang === "en" ? "LEADERSHIP & EXPERTISE" : "HOGGAANKA & KHUBARADA"}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-4">
              {lang === "en" ? "Our Leadership Team" : "Kooxda Hoggaanka HIR"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed mb-8">
              {lang === "en"
                ? "A multidisciplinary cohort of filmmakers, technologists, researchers, and ecosystem builders committed to amplifying Somali innovation."
                : "Khubaro isugu jirta filimsameeyayaal, injineero, iyo tababarayaal u heellan kobcinta hal-abuurka Soomaalida."}
            </p>

            {/* Division Filter */}
            <div className="flex flex-wrap gap-2.5 border-b border-hir-cream pb-4">
              <button
                onClick={() => setSelectedDivision("all")}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                  selectedDivision === "all"
                    ? "bg-hir-deep text-white shadow-sm"
                    : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                }`}
              >
                {lang === "en" ? "All Divisions" : "Dhammaan"} ({team.length})
              </button>
              <button
                onClick={() => setSelectedDivision("media")}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors flex items-center space-x-1.5 ${
                  selectedDivision === "media"
                    ? "bg-hir-deep text-white shadow-sm"
                    : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>HIR Media ({mediaCount})</span>
              </button>
              <button
                onClick={() => setSelectedDivision("hub")}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors flex items-center space-x-1.5 ${
                  selectedDivision === "hub"
                    ? "bg-hir-deep text-white shadow-sm"
                    : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Innovation Hub ({hubCount})</span>
              </button>
            </div>
          </div>
        </section>

        {/* Team Grid */}
        <section className="w-full py-16 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            {loading ? (
              <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
                <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                <span>Loading team directory from CMS...</span>
              </div>
            ) : filteredTeam.length === 0 ? (
              <div className="py-16 text-center text-hir-neutral bg-white rounded-hir-panel border border-hir-cream">
                <Users className="w-10 h-10 text-hir-gold mx-auto mb-3 opacity-60" />
                <p className="text-base font-serif font-bold text-hir-charcoal mb-1">
                  No Team Members Published Yet
                </p>
                <p className="text-xs text-hir-neutral">
                  Add team member profiles in the Django Admin CMS.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTeam.map((member) => {
                  const position =
                    lang === "en"
                      ? member.position_en || member.position
                      : member.position_so || member.position_en || member.position;

                  const bio =
                    lang === "en"
                      ? member.bio_en || member.bio
                      : member.bio_so || member.bio_en || member.bio;

                  const photoUrl = getMediaUrl(member.photo);

                  const divisionLabel =
                    member.division === "media"
                      ? "HIR Media"
                      : member.division === "hub"
                      ? "Innovation Hub"
                      : "Executive Leadership";

                  return (
                    <div
                      key={member.id}
                      className="bg-white border-2 border-hir-cream hover:border-hir-gold rounded-hir-panel overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative aspect-[4/3] bg-hir-charcoal overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photoUrl}
                            alt={member.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-[#1A1716]/80 backdrop-blur-sm text-hir-gold-light text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded border border-hir-gold/20">
                            {divisionLabel}
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="font-serif text-xl font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-hir-gold uppercase tracking-wider mt-1 mb-3">
                            {position}
                          </p>
                          <p className="text-xs text-hir-neutral line-clamp-3 leading-relaxed">
                            {bio}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-4 border-t border-hir-cream flex items-center justify-between text-xs text-hir-neutral">
                        <span className="font-medium text-hir-charcoal">Hargeisa, Somaliland</span>
                        <a
                          href={`mailto:info@hir.so?subject=Inquiry for ${encodeURIComponent(member.name)}`}
                          className="inline-flex items-center space-x-1 text-hir-gold hover:text-hir-deep font-semibold transition-colors"
                          title={`Send email inquiry to ${member.name}`}
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Contact</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Career / Join Us Banner */}
        <section className="w-full bg-[#1A1716] text-white py-16">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 text-center space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {lang === "en" ? "Build with HIR in Hargeisa" : "Kala Shaqee HIR Hargeysa"}
            </h2>
            <p className="text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
              {lang === "en"
                ? "We are continually looking for exceptional cinematographers, sound designers, software developers, and research mentors."
                : "Waxaan mar walba raadineynaa filimsameeyayaal, farsamo-yaqaanno dhawaaqa, horumariyeyaal kombiyuutar, iyo tababarayaal aqoon leh."}
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-hir-gold hover:bg-[#A88450] text-[#1A1716] font-semibold text-xs px-6 py-3 rounded-hir-card transition-all"
              >
                <span>{lang === "en" ? "Send General Application" : "Soo Gudbi Codsi"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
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
