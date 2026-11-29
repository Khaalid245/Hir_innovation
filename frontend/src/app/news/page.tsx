"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Loader2, Sparkles, Search, Newspaper } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";
import { getNews, getMediaUrl } from "@/lib/api";
import { NewsItem } from "@/lib/types";

type DivisionTab = "all" | "media" | "hub";

export default function NewsPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DivisionTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadNews() {
      setLoading(true);
      try {
        const data = await getNews();
        setArticles(data);
      } catch (err) {
        console.error("Failed to load news", err);
      } finally {
        setLoading(false);
      }
    }
    loadNews();
  }, []);

  // Filter articles by tab and search
  const filteredArticles = articles.filter((item) => {
    const matchesTab =
      activeTab === "all"
        ? true
        : activeTab === "media"
        ? item.division === "media" || item.division === "both"
        : item.division === "hub" || item.division === "both";

    if (!matchesTab) return false;

    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase();
    const title = (item.title_en || item.title || "").toLowerCase();
    const excerpt = (item.excerpt_en || item.excerpt || "").toLowerCase();
    const category = (item.category_en || item.category || "").toLowerCase();
    const author = (item.author_name || item.author || "").toLowerCase();

    return (
      title.includes(q) ||
      excerpt.includes(q) ||
      category.includes(q) ||
      author.includes(q)
    );
  });

  const mediaCount = articles.filter(
    (a) => a.division === "media" || a.division === "both"
  ).length;
  const hubCount = articles.filter(
    (a) => a.division === "hub" || a.division === "both"
  ).length;

  // Identify featured article for lead hero banner
  const featuredArticle =
    activeTab === "all" && !searchQuery.trim()
      ? articles.find((a) => a.is_featured) || articles[0]
      : null;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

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
              {lang === "en" ? "DISPATCHES & EDITORIAL" : "WARARKA & QORAALLADA"}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-6">
              {lang === "en" ? "News, Reports & Ecosystem Insights" : "Wararka & Xogaha Hal-abuurka"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed mb-10">
              {lang === "en"
                ? "Documenting production milestones, innovation cohort launches, and creative economy research across Somaliland."
                : "Diiwaangelinta guulaha wax-soo-saarka, bilowga kooxaha hal-abuurka, iyo cilmi-baadhista dhaqaalaha hal-abuurka."}
            </p>

            {/* Filter Tabs & Search Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-hir-cream">
              {/* Tab Pills */}
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                    activeTab === "all"
                      ? "bg-hir-deep text-white"
                      : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                  }`}
                >
                  {lang === "en" ? "All Insights" : "Dhammaan"} ({articles.length})
                </button>
                <button
                  onClick={() => setActiveTab("media")}
                  className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                    activeTab === "media"
                      ? "bg-hir-deep text-white"
                      : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                  }`}
                >
                  HIR Media ({mediaCount})
                </button>
                <button
                  onClick={() => setActiveTab("hub")}
                  className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                    activeTab === "hub"
                      ? "bg-hir-deep text-white"
                      : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                  }`}
                >
                  Innovation Hub ({hubCount})
                </button>
              </div>

              {/* Live Search Input */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-hir-neutral absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "en" ? "Search articles..." : "Raadi wararka..."}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-hir-cream rounded-hir-card text-hir-charcoal focus:outline-none focus:border-hir-gold"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
                <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                <span>Loading insights from CMS...</span>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="py-16 text-center text-hir-neutral bg-white rounded-hir-panel border border-hir-cream">
                <Newspaper className="w-10 h-10 text-hir-gold mx-auto mb-3 opacity-60" />
                <p className="text-base font-serif font-bold text-hir-charcoal mb-1">
                  {searchQuery ? "No matching articles found" : "No News Articles Published Yet"}
                </p>
                <p className="text-xs text-hir-neutral">
                  {searchQuery
                    ? "Try adjusting your search keywords or filter tab."
                    : "Publish an article in the Django Admin CMS to see it appear here."}
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {/* Lead Featured Article Spotlight (when on All tab without search) */}
                {featuredArticle && (
                  <div className="bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden shadow-sm hover:border-hir-gold transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                      <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto w-full bg-hir-charcoal overflow-hidden min-h-[300px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={getMediaUrl(featuredArticle.featured_image || featuredArticle.featuredImage)}
                          alt={featuredArticle.title_en || featuredArticle.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 flex items-center space-x-2">
                          <span className="bg-hir-gold text-hir-deep text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded shadow-sm flex items-center space-x-1">
                            <Sparkles className="w-3 h-3" />
                            <span>Lead Story</span>
                          </span>
                          <span className="bg-hir-deep/90 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded">
                            {featuredArticle.division_display ||
                              (featuredArticle.division === "media" ? "HIR Media" : "Innovation Hub")}
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-xs text-hir-neutral">
                            <span className="font-bold text-hir-supporting uppercase tracking-wider">
                              {lang === "en"
                                ? (featuredArticle.category_en || featuredArticle.category)
                                : (featuredArticle.category_so || featuredArticle.category_en || featuredArticle.category)}
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3.5 h-3.5 text-hir-gold" />
                              <span>{featuredArticle.reading_time_minutes || featuredArticle.readTime || 4} min read</span>
                            </span>
                          </div>

                          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-hir-charcoal hover:text-hir-deep transition-colors leading-snug">
                            <Link href={`/news/${featuredArticle.slug}`}>
                              {lang === "en"
                                ? (featuredArticle.title_en || featuredArticle.title)
                                : (featuredArticle.title_so || featuredArticle.title_en || featuredArticle.title)}
                            </Link>
                          </h2>

                          <p className="text-sm text-hir-neutral leading-relaxed">
                            {lang === "en"
                              ? (featuredArticle.excerpt_en || featuredArticle.excerpt)
                              : (featuredArticle.excerpt_so || featuredArticle.excerpt_en || featuredArticle.excerpt)}
                          </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-hir-cream flex items-center justify-between">
                          <div className="text-xs text-hir-neutral">
                            <span className="font-semibold text-hir-charcoal block">
                              {featuredArticle.author_name || featuredArticle.author || "HIR Editorial Team"}
                            </span>
                            <span>
                              {featuredArticle.published_at || featuredArticle.publishedAt
                                ? new Date(featuredArticle.published_at || featuredArticle.publishedAt).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })
                                : ""}
                            </span>
                          </div>

                          <Link
                            href={`/news/${featuredArticle.slug}`}
                            className="inline-flex items-center space-x-2 bg-hir-deep text-white px-5 py-2.5 rounded-hir-card font-bold text-xs hover:bg-hir-supporting transition-colors"
                          >
                            <span>{lang === "en" ? "Read Full Story" : "Akhriso Qoraalka"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Grid of Remaining Articles */}
                {gridArticles.length > 0 && (
                  <div>
                    {featuredArticle && (
                      <h3 className="font-serif text-xl font-bold text-hir-deep mb-6">
                        {lang === "en" ? "Recent Dispatches" : "Qoraalladii Ugu Dambeeyey"}
                      </h3>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {gridArticles.map((item) => {
                        const title =
                          lang === "en"
                            ? item.title_en || item.title
                            : item.title_so || item.title_en || item.title;
                        const excerpt =
                          lang === "en"
                            ? item.excerpt_en || item.excerpt
                            : item.excerpt_so || item.excerpt_en || item.excerpt;
                        const category =
                          lang === "en"
                            ? item.category_en || item.category
                            : item.category_so || item.category_en || item.category;
                        const readTime =
                          item.reading_time_minutes || item.readTime || 3;
                        const dateStr = item.published_at || item.publishedAt;
                        const formattedDate = dateStr
                          ? new Date(dateStr).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "";
                        const imageUrl = getMediaUrl(
                          item.featured_image || item.featuredImage
                        );

                        return (
                          <article
                            key={item.id}
                            className="bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden flex flex-col justify-between hover:border-hir-gold transition-colors group shadow-sm hover:shadow-md"
                          >
                            {/* Featured Image */}
                            <div className="relative aspect-[16/10] w-full bg-hir-charcoal overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imageUrl}
                                alt={title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3">
                                <span className="bg-hir-deep/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                                  {item.division_display ||
                                    (item.division === "media"
                                      ? "HIR Media"
                                      : "Innovation Hub")}
                                </span>
                              </div>
                            </div>

                            <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-xs text-hir-neutral">
                                  <span className="font-bold text-hir-supporting uppercase tracking-wider">
                                    {category}
                                  </span>
                                  <span className="flex items-center space-x-1">
                                    <Clock className="w-3.5 h-3.5 text-hir-gold" />
                                    <span>{readTime} min read</span>
                                  </span>
                                </div>

                                <h3 className="font-serif text-xl font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors line-clamp-2">
                                  <Link href={`/news/${item.slug}`}>{title}</Link>
                                </h3>

                                <p className="text-sm text-hir-neutral leading-relaxed line-clamp-3">
                                  {excerpt}
                                </p>
                              </div>

                              <div className="mt-6 pt-4 border-t border-hir-cream flex items-center justify-between text-xs">
                                <span className="text-hir-neutral font-medium">
                                  {formattedDate}
                                </span>
                                <Link
                                  href={`/news/${item.slug}`}
                                  className="inline-flex items-center space-x-1.5 font-bold text-hir-deep group-hover:text-hir-supporting transition-colors"
                                >
                                  <span>
                                    {lang === "en" ? "Read Full Story" : "Akhriso Qoraalka"}
                                  </span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </article>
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
