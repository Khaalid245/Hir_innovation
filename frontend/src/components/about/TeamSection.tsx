"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, Film, Cpu, Users, Loader2, ArrowRight } from "lucide-react";
import { Language } from "@/lib/dictionary";
import { getTeam, getMediaUrl, fallbackTeam } from "@/lib/api";
import { TeamMemberItem } from "@/lib/types";

interface TeamSectionProps {
  lang?: Language;
}

export default function TeamSection({ lang = "en" }: TeamSectionProps) {
  const [team, setTeam] = useState<TeamMemberItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDivision, setActiveDivision] = useState<"all" | "media" | "hub">("all");

  useEffect(() => {
    async function loadTeam() {
      setLoading(true);
      try {
        const data = await getTeam();
        setTeam(data && data.length > 0 ? data : fallbackTeam);
      } catch (err) {
        console.error("Failed to load team members", err);
        setTeam(fallbackTeam);
      } finally {
        setLoading(false);
      }
    }
    loadTeam();
  }, []);

  const filteredTeam = team.filter((m) => {
    if (activeDivision === "all") return true;
    if (activeDivision === "media") return m.division === "media" || m.division === "both";
    if (activeDivision === "hub") return m.division === "hub" || m.division === "both";
    return true;
  });

  const mediaCount = team.filter((m) => m.division === "media" || m.division === "both").length;
  const hubCount = team.filter((m) => m.division === "hub" || m.division === "both").length;

  return (
    <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              {lang === "en" ? "LEADERSHIP & EXPERTISE" : "HOGGAANKA & KHUBARADA"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep">
              {lang === "en" ? "The Minds Behind HIR" : "Khubarada Hormuudka u ah HIR"}
            </h2>
            <p className="text-[15px] text-hir-neutral max-w-xl leading-relaxed mt-2">
              {lang === "en"
                ? "A multidisciplinary leadership team of filmmakers, software architects, researchers, and ecosystem builders."
                : "Hoggaan isugu jira filimsameeyayaal, injineero, iyo tababarayaal u heellan kobcinta hal-abuurka Soomaalida."}
            </p>
          </div>

          {/* Division Filter Pills */}
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => setActiveDivision("all")}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                activeDivision === "all"
                  ? "bg-hir-deep text-white shadow-sm"
                  : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
              }`}
            >
              {lang === "en" ? "All Leaders" : "Dhammaan"} ({team.length})
            </button>
            <button
              onClick={() => setActiveDivision("media")}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors flex items-center space-x-1.5 ${
                activeDivision === "media"
                  ? "bg-hir-deep text-white shadow-sm"
                  : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
              }`}
            >
              <Film className="w-3 h-3" />
              <span>HIR Media ({mediaCount})</span>
            </button>
            <button
              onClick={() => setActiveDivision("hub")}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors flex items-center space-x-1.5 ${
                activeDivision === "hub"
                  ? "bg-hir-deep text-white shadow-sm"
                  : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
              }`}
            >
              <Cpu className="w-3 h-3" />
              <span>Innovation Hub ({hubCount})</span>
            </button>
          </div>
        </div>

        {/* Team Grid */}
        {loading ? (
          <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
            <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
            <span>Loading team profiles from CMS...</span>
          </div>
        ) : filteredTeam.length === 0 ? (
          <div className="py-16 text-center text-hir-neutral bg-hir-canvas/40 rounded-hir-panel border border-hir-cream">
            <Users className="w-10 h-10 text-hir-gold mx-auto mb-3 opacity-60" />
            <p className="text-base font-serif font-bold text-hir-charcoal mb-1">
              No Team Profiles Published in this Division
            </p>
            <p className="text-xs text-hir-neutral">
              Publish team member profiles in the Django Admin CMS.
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
                    {/* Portrait Photo Container */}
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

                    {/* Member Details */}
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-hir-gold uppercase tracking-wider mt-1 mb-3">
                        {position}
                      </p>
                      <p className="text-xs text-hir-neutral leading-relaxed line-clamp-3">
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

        {/* Bottom Banner */}
        <div className="mt-16 p-8 bg-[#FAF5EE] border border-hir-cream rounded-hir-panel flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-hir-deep">
              {lang === "en" ? "Interested in Collaborating with Our Team?" : "Ma xiisaynaysaa inaad kooxdayada la shaqeyso?"}
            </h4>
            <p className="text-xs text-hir-neutral">
              {lang === "en"
                ? "Reach out for executive briefings, production fellowships, or technical consulting."
                : "Nala soo xidhiidh wada-tashiyada gaarka ah, deeqaha tababarka, ama talooyinka farsamada."}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 bg-hir-deep hover:bg-hir-supporting text-white text-xs font-bold px-6 py-3 rounded-hir-card shadow-sm transition-all shrink-0"
          >
            <span>{lang === "en" ? "Get in Touch" : "Nala Soo Xidhiidh"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
