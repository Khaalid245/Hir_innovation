"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, FileText, Video, Calendar, Sparkles } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  id: string;
  title: string;
  type: "Project" | "Insight" | "Event" | "Page";
  href: string;
  snippet: string;
}

const mockSearchIndex: SearchResult[] = [
  {
    id: "1",
    title: "Somaliland Heritage & Visual Storytelling",
    type: "Project",
    href: "/projects",
    snippet: "A documentary film capturing the rich oral and visual heritage of Somaliland.",
  },
  {
    id: "2",
    title: "Digital Media Bootcamp & Tech Incubation",
    type: "Project",
    href: "/projects",
    snippet: "Empowering youth innovators in Hargeisa with modern filmmaking and coding.",
  },
  {
    id: "3",
    title: "HIR Media: Production & Creative Services",
    type: "Page",
    href: "/media",
    snippet: "Cinematic commercial productions, documentary storytelling, and live streaming.",
  },
  {
    id: "4",
    title: "HIR Innovation Hub: Skills & Incubation",
    type: "Page",
    href: "/hub",
    snippet: "Community co-working, tech incubation, and creative youth empowerment.",
  },
  {
    id: "5",
    title: "Annual East Africa Filmmaking Masterclass",
    type: "Event",
    href: "/events",
    snippet: "Intensive 3-day workshop with international cinematographers in Hargeisa.",
  },
  {
    id: "6",
    title: "The Growing Impact of Creative Storytelling",
    type: "Insight",
    href: "/news",
    snippet: "How visual media is driving economic and cultural storytelling in the Horn of Africa.",
  },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const results = query.trim()
    ? mockSearchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.snippet.toLowerCase().includes(query.toLowerCase()) ||
          item.type.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Project":
        return <Video className="w-4 h-4 text-hir-gold" />;
      case "Event":
        return <Calendar className="w-4 h-4 text-hir-supporting" />;
      case "Insight":
        return <FileText className="w-4 h-4 text-hir-deep" />;
      default:
        return <Sparkles className="w-4 h-4 text-hir-neutral" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white rounded-hir-card shadow-2xl border border-hir-cream max-w-2xl w-full overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-hir-cream">
          <Search className="w-5 h-5 text-hir-neutral shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, insights, events, or pages..."
            className="w-full text-hir-charcoal placeholder:text-hir-neutral/60 text-base focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 text-hir-neutral hover:text-hir-deep rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
          {query.trim() === "" ? (
            <div className="py-8 text-center text-sm text-hir-neutral">
              Type to search across published HIR Media & Innovation Hub content.
            </div>
          ) : results.length > 0 ? (
            results.map((result) => (
              <Link
                key={result.id}
                href={result.href}
                onClick={onClose}
                className="flex items-start p-3.5 rounded-hir-card hover:bg-hir-canvas transition-colors border border-transparent hover:border-hir-cream group"
              >
                <div className="p-2 bg-hir-cream/50 rounded mr-3 shrink-0 mt-0.5">
                  {getTypeIcon(result.type)}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-hir-supporting">
                      {result.type}
                    </span>
                  </div>
                  <h4 className="text-[15px] font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors truncate">
                    {result.title}
                  </h4>
                  <p className="text-[13px] text-hir-neutral line-clamp-1 mt-0.5">
                    {result.snippet}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-hir-neutral group-hover:text-hir-gold transition-colors shrink-0 ml-3 self-center" />
              </Link>
            ))
          ) : (
            <div className="py-8 text-center text-sm text-hir-neutral">
              No results found matching &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-hir-canvas/70 border-t border-hir-cream text-right text-[11px] text-hir-neutral">
          Press <kbd className="px-1.5 py-0.5 bg-white border border-hir-cream rounded text-[10px]">ESC</kbd> to close
        </div>
      </div>
    </div>
  );
}

