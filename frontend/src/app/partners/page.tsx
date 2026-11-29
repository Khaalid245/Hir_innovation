"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Users,
  Landmark,
  Award,
  Search,
  Loader2,
  Handshake,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";
import { getPartners, getMediaUrl, fallbackPartners } from "@/lib/api";
import { PartnerItem } from "@/lib/types";

export default function PartnersPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    async function loadPartners() {
      setLoading(true);
      try {
        const data = await getPartners();
        setPartners(data && data.length > 0 ? data : fallbackPartners);
      } catch (err) {
        console.error("Failed to load partners", err);
        setPartners(fallbackPartners);
      } finally {
        setLoading(false);
      }
    }
    loadPartners();
  }, []);

  // Compute available categories
  const categories = [
    "All",
    ...Array.from(
      new Set(
        partners
          .map((p) => p.category_en)
          .filter((c): c is string => Boolean(c && c.trim()))
      )
    ),
  ];

  // Filter partners
  const filteredPartners = partners.filter((partner) => {
    const matchesCategory =
      selectedCategory === "All" || partner.category_en === selectedCategory;

    if (!matchesCategory) return false;

    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase();
    const name = partner.name.toLowerCase();
    const descEn = (partner.description_en || partner.description || "").toLowerCase();
    const descSo = (partner.description_so || "").toLowerCase();
    const cat = (partner.category_en || "").toLowerCase();

    return (
      name.includes(q) ||
      descEn.includes(q) ||
      descSo.includes(q) ||
      cat.includes(q)
    );
  });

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
              {lang === "en" ? "INSTITUTIONAL ECOSYSTEM" : "ISKAASHIGA & WADA-SHAQAYNTA"}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-4">
              {lang === "en" ? "Strategic & Ecosystem Partners" : "Bahwadaagta Istiraatiijiga ah"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed">
              {lang === "en"
                ? "HIR collaborates with international development agencies, national government bodies, telecom leaders, and academic universities to accelerate impact."
                : "HIR waxay la shaqaysaa hayadaha caalamiga ah, dawladda, shirkadaha isgaadhsiinta, iyo jaamacadaha si loo ballaariyo saamaynta togan."}
            </p>

            {/* Filter Tabs & Search Bar */}
            <div className="mt-10 pt-6 border-t border-hir-cream flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-hir-card transition-colors ${
                      selectedCategory === cat
                        ? "bg-hir-deep text-white shadow-sm"
                        : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
                    }`}
                  >
                    {cat === "All"
                      ? lang === "en"
                        ? `All Partners (${partners.length})`
                        : `Dhammaan (${partners.length})`
                      : cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-hir-neutral absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "en" ? "Search partner..." : "Raadi bahwadaag..."}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-hir-cream rounded-hir-card text-hir-charcoal focus:outline-none focus:border-hir-gold"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Partners Grid */}
        <section className="w-full py-16 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            {loading ? (
              <div className="py-20 text-center text-hir-neutral flex items-center justify-center space-x-2">
                <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                <span>Loading partner organizations from CMS...</span>
              </div>
            ) : filteredPartners.length === 0 ? (
              <div className="py-16 text-center text-hir-neutral bg-white rounded-hir-panel border border-hir-cream">
                <Handshake className="w-10 h-10 text-hir-gold mx-auto mb-3 opacity-60" />
                <p className="text-base font-serif font-bold text-hir-charcoal mb-1">
                  {searchQuery ? "No matching partners found" : "No Partners Published Yet"}
                </p>
                <p className="text-xs text-hir-neutral">
                  {searchQuery
                    ? "Try adjusting your search terms or category selection."
                    : "Add partner organizations in Django Admin CMS."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredPartners.map((partner) => {
                  const desc =
                    lang === "en"
                      ? partner.description_en || partner.description
                      : partner.description_so || partner.description_en || partner.description;

                  const categoryLabel =
                    lang === "en"
                      ? partner.category_en || "Strategic Partner"
                      : partner.category_so || partner.category_en || "Bahwadaagta Istiraatiijiga ah";

                  const logoUrl = partner.logo ? getMediaUrl(partner.logo) : null;

                  return (
                    <div
                      key={partner.id}
                      className="bg-white border-2 border-hir-cream hover:border-hir-gold rounded-hir-panel p-6 sm:p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        {/* Partner Logo / Badge Container */}
                        <div className="w-full h-24 bg-hir-canvas/40 rounded-hir-card border border-hir-cream flex items-center justify-center p-3 mb-5 overflow-hidden group-hover:bg-white transition-colors">
                          {logoUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={logoUrl}
                              alt={partner.alt_text_en || partner.name}
                              className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <Landmark className="w-8 h-8 text-hir-gold" />
                          )}
                        </div>

                        <span className="text-[10px] font-bold text-hir-supporting uppercase tracking-wider block mb-1.5">
                          {categoryLabel}
                        </span>

                        <h3 className="font-serif text-lg font-bold text-hir-charcoal mb-2.5 group-hover:text-hir-deep transition-colors line-clamp-2">
                          {partner.name}
                        </h3>

                        <p className="text-xs text-hir-neutral leading-relaxed line-clamp-3">
                          {desc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-hir-cream flex items-center justify-between text-xs">
                        <span className="text-[10px] font-bold text-hir-gold uppercase tracking-wider">
                          Active Alliance
                        </span>
                        {partner.website_url ? (
                          <a
                            href={partner.website_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-hir-neutral hover:text-hir-deep font-semibold transition-colors"
                            aria-label={`Visit official website for ${partner.name}`}
                          >
                            <span>Visit Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-[10px] text-hir-neutral/60">Verified Partner</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Partnership Framework Pillars */}
        <section className="w-full bg-[#FAF5EE] border-t border-hir-cream py-16 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-2">
                HOW WE COLLABORATE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-hir-deep">
                Institutional Partnership Models
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-hir-panel border border-hir-cream space-y-4">
                <div className="w-10 h-10 bg-hir-deep/10 rounded-full flex items-center justify-center text-hir-deep">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-hir-charcoal">
                  Sponsored Incubations &amp; Fellowships
                </h3>
                <p className="text-xs text-hir-neutral leading-relaxed">
                  Direct funding grants and equipment sponsorships enabling vulnerable and youth cohorts to complete intensive production residencies.
                </p>
              </div>

              <div className="bg-white p-8 rounded-hir-panel border border-hir-cream space-y-4">
                <div className="w-10 h-10 bg-hir-gold/20 rounded-full flex items-center justify-center text-hir-gold">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-hir-charcoal">
                  Commissioned Media &amp; Research
                </h3>
                <p className="text-xs text-hir-neutral leading-relaxed">
                  Professional development advocacy documentaries, economic impact research, and national awareness campaigns produced to global broadcast standards.
                </p>
              </div>

              <div className="bg-white p-8 rounded-hir-panel border border-hir-cream space-y-4">
                <div className="w-10 h-10 bg-hir-supporting/15 rounded-full flex items-center justify-center text-hir-supporting">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-hir-charcoal">
                  Academic &amp; Talent Pipelines
                </h3>
                <p className="text-xs text-hir-neutral leading-relaxed">
                  Structured internships and cooperative technology labs providing university students with real-world client project exposure.
                </p>
              </div>
            </div>

            <div className="mt-16 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-hir-deep hover:bg-hir-supporting text-white font-semibold text-sm px-8 py-3.5 rounded-hir-card shadow-sm transition-all"
              >
                <span>Propose an Institutional Partnership</span>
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
