"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { Language } from "@/lib/dictionary";
import { getPartners, getMediaUrl, fallbackPartners } from "@/lib/api";
import { PartnerItem } from "@/lib/types";

interface PartnerStripProps {
  lang?: Language;
}

export default function PartnerStrip({ lang = "en" }: PartnerStripProps) {
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartners() {
      try {
        const data = await getPartners();
        const list = data && data.length > 0 ? data : fallbackPartners;
        // Display featured or up to 6 partners on homepage
        const featured = list.filter((p) => p.is_featured !== false).slice(0, 6);
        setPartners(featured.length > 0 ? featured : list.slice(0, 6));
      } catch (err) {
        console.error("Failed to load partner strip", err);
        setPartners(fallbackPartners);
      } finally {
        setLoading(false);
      }
    }
    loadPartners();
  }, []);

  if (!loading && partners.length === 0) return null;

  return (
    <section className="w-full py-12 sm:py-16 bg-[#FDFBF7] border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-1">
              {lang === "en" ? "INSTITUTIONAL TRUST" : "AAMMINNIMADA HAY'ADAHA"}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-hir-deep">
              {lang === "en"
                ? "Collaborating with Leading Ecosystem Partners"
                : "Iskaashiga Bahwadaagta Muhiimka ah"}
            </h3>
          </div>

          <Link
            href="/partners"
            className="text-xs font-semibold text-hir-gold hover:text-hir-deep inline-flex items-center space-x-1"
          >
            <span>{lang === "en" ? "View all partners" : "Eeg dhammaan"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-6 flex items-center justify-center text-hir-neutral space-x-2">
            <Loader2 className="w-4 h-4 animate-spin text-hir-gold" />
            <span className="text-xs">Loading ecosystem partners...</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((partner) => {
              const logoUrl = partner.logo ? getMediaUrl(partner.logo) : null;
              return (
                <div
                  key={partner.id}
                  className="bg-white border border-hir-cream hover:border-hir-gold rounded-hir-card p-4 h-24 flex items-center justify-center transition-all duration-300 hover:shadow-sm group"
                  title={partner.name}
                >
                  {logoUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={logoUrl}
                      alt={partner.alt_text_en || partner.name}
                      className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <span className="text-xs font-bold text-hir-charcoal text-center group-hover:text-hir-deep">
                      {partner.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
