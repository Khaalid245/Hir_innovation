"use client";

import React, { useState } from "react";
import { Languages, Check, Copy, Share2 } from "lucide-react";

interface ArticleBodyProps {
  contentEn?: string;
  contentSo?: string;
  excerptEn?: string;
  excerptSo?: string;
  titleEn?: string;
  titleSo?: string;
  slug: string;
}

export default function ArticleBody({
  contentEn,
  contentSo,
  excerptEn,
  excerptSo,
  titleEn,
  titleSo,
  slug,
}: ArticleBodyProps) {
  const [activeLang, setActiveLang] = useState<"en" | "so">("en");
  const [copied, setCopied] = useState(false);

  const hasSomali = Boolean(contentSo && contentSo.trim().length > 0);

  const displayTitle = activeLang === "en" ? titleEn : titleSo || titleEn;
  const displayExcerpt = activeLang === "en" ? excerptEn : excerptSo || excerptEn;
  const displayContent = activeLang === "en" ? contentEn : contentSo || contentEn;

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareText = encodeURIComponent(
    `${displayTitle} | HIR Media & Innovation Hub\n`
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${shareText}`;

  return (
    <div>
      {/* Bilingual Read Switcher if Somali version exists */}
      {hasSomali && (
        <div className="flex items-center justify-between bg-hir-cream/50 p-3 rounded-hir-card border border-hir-cream mb-8">
          <div className="flex items-center space-x-2 text-xs font-semibold text-hir-charcoal">
            <Languages className="w-4 h-4 text-hir-gold" />
            <span>Article Language / Luuqadda Qoraalka:</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveLang("en")}
              className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                activeLang === "en"
                  ? "bg-hir-deep text-white shadow-sm"
                  : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setActiveLang("so")}
              className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                activeLang === "so"
                  ? "bg-hir-deep text-white shadow-sm"
                  : "bg-white text-hir-neutral hover:text-hir-deep border border-hir-cream"
              }`}
            >
              Af-Soomaali
            </button>
          </div>
        </div>
      )}

      {/* Article Body Content */}
      <div className="prose prose-lg max-w-none text-hir-charcoal leading-relaxed space-y-6">
        {displayExcerpt && (
          <p className="text-xl font-serif text-hir-deep font-semibold leading-snug">
            {displayExcerpt}
          </p>
        )}

        <div className="text-base text-hir-neutral leading-relaxed whitespace-pre-line space-y-4">
          {displayContent}
        </div>

        {/* Editorial Pull Quote */}
        <div className="p-6 bg-white border-l-4 border-hir-gold rounded-r-hir-card my-8 shadow-sm">
          <blockquote className="font-serif italic text-lg text-hir-deep">
            {activeLang === "en"
              ? "“Stories and indigenous innovations that reflect our lived realities have the power to shape economic growth and global perception.”"
              : "“Sheekooyinka iyo hal-abuurka ka tarjumaya xaqiiqadeena waxay awood u leeyihiin inay qaabeeyaan kobaca dhaqaalaha iyo fahamka caalamka.”"}
          </blockquote>
          <span className="text-xs font-bold text-hir-supporting uppercase tracking-wider block mt-2">
            — HIR Editorial Board
          </span>
        </div>
      </div>

      {/* Interactive Share Toolbar */}
      <div className="mt-8 pt-6 border-t border-hir-cream flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs font-semibold text-hir-neutral flex items-center space-x-2">
          <Share2 className="w-4 h-4 text-hir-gold" />
          <span>Share this dispatch:</span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopyLink}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold bg-white border border-hir-cream hover:border-hir-gold px-3.5 py-2 rounded-hir-card text-hir-charcoal transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-600" />
                <span className="text-green-600">Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-hir-neutral" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-xs font-bold bg-[#25D366] text-white px-3.5 py-2 rounded-hir-card hover:opacity-90 transition-opacity"
          >
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
