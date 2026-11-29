"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { Language } from "@/lib/dictionary";
import { getProjects, getMediaUrl } from "@/lib/api";
import { ProjectItem } from "@/lib/types";

interface FeaturedProjectsProps {
  lang?: Language;
}

export default function FeaturedProjectsSection({ lang = "en" }: FeaturedProjectsProps) {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getProjects();
        setProjects(data.slice(0, 3));
      } catch (err) {
        console.error("Failed to load featured projects", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <section className="w-full py-16 sm:py-24 bg-hir-canvas border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Header (Figma Node 7:57, 7:58) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
              {lang === "en" ? "FEATURED PROJECTS" : "MASHAARIICDA CAANKA AH"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-hir-deep">
              {lang === "en" ? "Selected work from both divisions." : "Shaqooyin xul ah oo labada qaybood ka socda."}
            </h2>
          </div>

          <Link
            href="/projects"
            className="text-[13px] font-bold text-hir-deep hover:text-hir-supporting transition-colors flex items-center space-x-1 shrink-0"
          >
            <span>{lang === "en" ? "View All Projects" : "Eeg Mashaariicda oo Dhan"}</span>
            <ArrowRight className="w-4 h-4 text-hir-gold" />
          </Link>
        </div>

        {/* Featured Projects Grid */}
        {loading ? (
          <div className="py-16 text-center flex items-center justify-center text-hir-neutral space-x-2">
            <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
            <span>Loading featured portfolio...</span>
          </div>
        ) : projects.length === 0 ? null : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Primary Featured Project Card (Large) */}
            {projects[0] && (
              <div className="lg:col-span-7 xl:col-span-8 bg-white border border-hir-cream rounded-hir-panel overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
                <div className="relative aspect-[16/9] bg-hir-charcoal overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrl(projects[0].cover_image || projects[0].coverImage)}
                    alt={projects[0].title_en || projects[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 p-6 sm:p-8 flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start">
                      <span className="bg-hir-deep/90 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded text-hir-gold-light border border-hir-gold/30">
                        {projects[0].division_display || (projects[0].division === "media" ? "HIR MEDIA" : "INNOVATION HUB")} · {projects[0].category_en || projects[0].category}
                      </span>
                      <span className="text-xs text-white/80 font-medium">
                        {projects[0].completion_date || projects[0].completionDate || "2026"}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2 group-hover:text-hir-gold-light transition-colors">
                        <Link href={`/projects/${projects[0].slug}`}>
                          {lang === "en" ? (projects[0].title_en || projects[0].title) : (projects[0].title_so || projects[0].title_en || projects[0].title)}
                        </Link>
                      </h3>
                      <p className="text-sm text-hir-cream/90 line-clamp-2 max-w-xl">
                        {lang === "en" ? (projects[0].summary_en || projects[0].summary) : (projects[0].summary_so || projects[0].summary_en || projects[0].summary)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6 flex items-center justify-between border-t border-hir-cream">
                  <span className="text-xs text-hir-neutral">
                    {projects[0].client_en || projects[0].client ? `Client: ${projects[0].client_en || projects[0].client}` : "Hargeisa, Somaliland"}
                  </span>
                  <Link
                    href={`/projects/${projects[0].slug}`}
                    className="text-xs font-bold text-hir-deep hover:text-hir-supporting transition-colors flex items-center space-x-1"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 text-hir-gold" />
                  </Link>
                </div>
              </div>
            )}

            {/* Secondary Project Cards Column */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
              {projects.slice(1, 3).map((item) => {
                const title = lang === "en" ? (item.title_en || item.title) : (item.title_so || item.title_en || item.title);
                const summary = lang === "en" ? (item.summary_en || item.summary) : (item.summary_so || item.summary_en || item.summary);
                const category = item.category_en || item.category;

                return (
                  <div
                    key={item.id}
                    className="bg-white border border-hir-cream rounded-hir-panel overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between flex-1"
                  >
                    <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/9] bg-hir-charcoal overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getMediaUrl(item.cover_image || item.coverImage)}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 flex flex-col justify-between text-white">
                        <span className="self-start bg-black/60 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded text-white/90">
                          {item.division_display || (item.division === "media" ? "HIR MEDIA" : "INNOVATION HUB")} · {category}
                        </span>
                        <div>
                          <h4 className="font-serif text-lg font-bold text-white mb-1 group-hover:text-hir-gold-light transition-colors line-clamp-1">
                            <Link href={`/projects/${item.slug}`}>{title}</Link>
                          </h4>
                          <p className="text-xs text-hir-cream/80 line-clamp-1">
                            {summary}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between border-t border-hir-cream">
                      <span className="text-xs text-hir-neutral">
                        {item.completion_date || item.completionDate || "2026"}
                      </span>
                      <Link
                        href={`/projects/${item.slug}`}
                        className="text-xs font-bold text-hir-deep hover:text-hir-supporting transition-colors flex items-center space-x-1"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5 text-hir-gold" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
