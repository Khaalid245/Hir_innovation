"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Film, Cpu, Loader2, Search, Briefcase, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";
import { getProjects, getMediaUrl } from "@/lib/api";
import { ProjectItem } from "@/lib/types";

export default function ProjectsPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "media" | "hub">("all");
  const [allProjects, setAllProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadProjects() {
      setLoading(true);
      try {
        const data = await getProjects();
        setAllProjects(data);
      } catch (err) {
        console.error("Failed to load projects", err);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  // Filter projects by division & search
  const filteredProjects = allProjects.filter((p) => {
    const matchesDivision =
      filter === "all"
        ? true
        : filter === "media"
        ? p.division === "media" || p.division === "both"
        : p.division === "hub" || p.division === "both";

    if (!matchesDivision) return false;

    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase();
    const title = (p.title_en || p.title || "").toLowerCase();
    const summary = (p.summary_en || p.summary || "").toLowerCase();
    const client = (p.client_en || p.client || "").toLowerCase();
    const category = (p.category_en || p.category || "").toLowerCase();

    return (
      title.includes(q) ||
      summary.includes(q) ||
      client.includes(q) ||
      category.includes(q)
    );
  });

  const mediaCount = allProjects.filter(
    (p) => p.division === "media" || p.division === "both"
  ).length;
  const hubCount = allProjects.filter(
    (p) => p.division === "hub" || p.division === "both"
  ).length;

  // Identify featured project for lead spotlight
  const featuredProject =
    filter === "all" && !searchQuery.trim()
      ? allProjects.find((p) => p.is_featured) || allProjects[0]
      : null;

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        <section className="w-full pt-12 sm:pt-16 pb-16 sm:pb-24 border-b border-hir-cream">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
              {lang === "en" ? "PORTFOLIO & INITIATIVES" : "SHAQOOBINKA & BURAAMIJTA"}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-6">
              {lang === "en" ? "Our Projects & Productions" : "Mashaariicda & Wax-soo-saarka"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed mb-10">
              {lang === "en"
                ? "From feature documentaries to technology incubation cohorts, discover how HIR projects generate sustainable cultural and economic impact."
                : "Laga bilaabo filimada dukumiintiga ah ilaa barnaamijyada kobcinta farsamada, daawo sida mashaariicda HIR ay u abuuraan saameyn waarta."}
            </p>

            {/* Division Filter Buttons & Live Search */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-hir-cream">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setFilter("all")}
                  className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                    filter === "all"
                      ? "bg-hir-deep text-white shadow-sm"
                      : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                  }`}
                >
                  {lang === "en" ? "All Initiatives" : "Dhammaan"} ({allProjects.length})
                </button>
                <button
                  onClick={() => setFilter("media")}
                  className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors flex items-center space-x-1.5 ${
                    filter === "media"
                      ? "bg-hir-deep text-white shadow-sm"
                      : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>HIR Media ({mediaCount})</span>
                </button>
                <button
                  onClick={() => setFilter("hub")}
                  className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors flex items-center space-x-1.5 ${
                    filter === "hub"
                      ? "bg-hir-deep text-white shadow-sm"
                      : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Innovation Hub ({hubCount})</span>
                </button>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-hir-neutral absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "en" ? "Search projects..." : "Raadi mashaariicda..."}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-hir-cream rounded-hir-card text-hir-charcoal focus:outline-none focus:border-hir-gold"
                />
              </div>
            </div>

            {/* Projects Content Area */}
            {loading ? (
              <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
                <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                <span>Loading projects from CMS...</span>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="py-16 text-center text-hir-neutral bg-white rounded-hir-panel border border-hir-cream">
                <Briefcase className="w-10 h-10 text-hir-gold mx-auto mb-3 opacity-60" />
                <p className="text-base font-serif font-bold text-hir-charcoal mb-1">
                  {searchQuery ? "No matching projects found" : "No Projects Published in this Division Yet"}
                </p>
                <p className="text-xs text-hir-neutral">
                  {searchQuery
                    ? "Try adjusting your search terms or filter selection."
                    : "Add projects in the Django Admin CMS to showcase them here."}
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {/* Lead Featured Project Spotlight */}
                {featuredProject && (
                  <div className="bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden shadow-sm hover:border-hir-gold transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                      <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto w-full bg-hir-charcoal overflow-hidden min-h-[320px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={getMediaUrl(featuredProject.cover_image || featuredProject.coverImage)}
                          alt={featuredProject.title_en || featuredProject.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 flex items-center space-x-2">
                          <span className="bg-hir-gold text-[#1A1716] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded shadow-sm flex items-center space-x-1">
                            <Sparkles className="w-3 h-3" />
                            <span>Featured Case Study</span>
                          </span>
                          <span className="bg-hir-deep/90 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded">
                            {featuredProject.division_display ||
                              (featuredProject.division === "media"
                                ? "HIR Media Production"
                                : "Innovation Hub Cohort")}
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-xs text-hir-neutral">
                            <span className="font-bold text-hir-supporting uppercase tracking-wider">
                              {lang === "en"
                                ? featuredProject.category_en || featuredProject.category
                                : featuredProject.category_so || featuredProject.category_en || featuredProject.category}
                            </span>
                            <span className="font-semibold text-hir-charcoal">
                              {featuredProject.completion_date || featuredProject.completionDate || "2026"}
                            </span>
                          </div>

                          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-hir-charcoal hover:text-hir-deep transition-colors leading-snug">
                            <Link href={`/projects/${featuredProject.slug}`}>
                              {lang === "en"
                                ? featuredProject.title_en || featuredProject.title
                                : featuredProject.title_so || featuredProject.title_en || featuredProject.title}
                            </Link>
                          </h2>

                          <p className="text-sm text-hir-neutral leading-relaxed">
                            {lang === "en"
                              ? featuredProject.summary_en || featuredProject.summary
                              : featuredProject.summary_so || featuredProject.summary_en || featuredProject.summary}
                          </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-hir-cream flex items-center justify-between">
                          <div className="text-xs text-hir-neutral">
                            <span className="text-hir-neutral/70 block">Client / Partner</span>
                            <span className="font-bold text-hir-charcoal block">
                              {featuredProject.client_en || featuredProject.client || "Institutional Partner"}
                            </span>
                          </div>

                          <Link
                            href={`/projects/${featuredProject.slug}`}
                            className="inline-flex items-center space-x-2 bg-hir-deep text-white px-5 py-2.5 rounded-hir-card font-bold text-xs hover:bg-hir-supporting transition-colors"
                          >
                            <span>{lang === "en" ? "Explore Case Study" : "Eeg Faahfaahinta"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Grid of Remaining Projects */}
                {gridProjects.length > 0 && (
                  <div>
                    {featuredProject && (
                      <h3 className="font-serif text-xl font-bold text-hir-deep mb-6">
                        {lang === "en" ? "Recent Portfolio Initiatives" : "Mashaariicdii Ugu Dambeeyey"}
                      </h3>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {gridProjects.map((p) => {
                        const title =
                          lang === "en"
                            ? p.title_en || p.title
                            : p.title_so || p.title_en || p.title;
                        const summary =
                          lang === "en"
                            ? p.summary_en || p.summary
                            : p.summary_so || p.summary_en || p.summary;
                        const category =
                          lang === "en"
                            ? p.category_en || p.category
                            : p.category_so || p.category_en || p.category;
                        const year = p.completionDate || p.completion_date || "2026";
                        const imageUrl = getMediaUrl(p.cover_image || p.coverImage);

                        return (
                          <div
                            key={p.id}
                            className="bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden flex flex-col justify-between hover:border-hir-gold transition-colors group shadow-sm hover:shadow-md"
                          >
                            {/* Project Cover Image */}
                            <div className="relative aspect-[16/9] w-full bg-hir-charcoal overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imageUrl}
                                alt={title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3">
                                <span className="bg-hir-deep/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                                  {p.division_display ||
                                    (p.division === "media"
                                      ? "HIR Media Production"
                                      : "Innovation Hub Cohort")}
                                </span>
                              </div>
                            </div>

                            <div className="p-6 sm:p-8 space-y-4 flex-grow flex flex-col justify-between">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-xs text-hir-gold font-semibold uppercase tracking-wider block">
                                    {category}
                                  </span>
                                  <span className="text-hir-neutral font-medium">{year}</span>
                                </div>

                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors line-clamp-2">
                                  <Link href={`/projects/${p.slug}`}>{title}</Link>
                                </h3>

                                <p className="text-sm text-hir-neutral leading-relaxed line-clamp-3">
                                  {summary}
                                </p>
                              </div>

                              <div className="mt-6 pt-4 border-t border-hir-cream flex items-center justify-between text-xs">
                                <span className="text-hir-neutral font-medium">
                                  {p.client_en || p.client
                                    ? `Client: ${p.client_en || p.client}`
                                    : "Hargeisa, Somaliland"}
                                </span>
                                <Link
                                  href={`/projects/${p.slug}`}
                                  className="inline-flex items-center space-x-1.5 font-bold text-hir-deep group-hover:text-hir-supporting transition-colors"
                                >
                                  <span>{lang === "en" ? "Explore Case Study" : "Eeg Faahfaahinta"}</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer lang={lang} />
      <WhatsAppButton />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
