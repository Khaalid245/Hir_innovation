"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import { dictionaries, Language } from "@/lib/dictionary";

interface HeaderProps {
  lang?: Language;
  onLanguageChange?: (newLang: Language) => void;
  onOpenSearch?: () => void;
}

export default function Header({
  lang = "en",
  onLanguageChange,
  onOpenSearch,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dict = dictionaries[lang];

  const navLinks = [
    { label: dict.nav.about, href: "/about" },
    { label: dict.nav.media, href: "/media" },
    { label: dict.nav.hub, href: "/hub" },
    { label: dict.nav.projects, href: "/projects" },
    { label: dict.nav.insights, href: "/news" },
    { label: dict.nav.events, href: "/events" },
    { label: dict.nav.gallery, href: "/gallery" },
    { label: lang === "en" ? "Partners" : "Bahwadaagta", href: "/partners" },
  ];

  const toggleLanguage = () => {
    const nextLang = lang === "en" ? "so" : "en";
    if (onLanguageChange) {
      onLanguageChange(nextLang);
    }
  };

  return (
    <header className="w-full bg-hir-canvas/95 backdrop-blur-sm sticky top-0 z-50 border-b border-hir-cream transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 h-[92px] sm:h-[104px] flex items-center justify-between">
        {/* Brand Lockup (Figma Node 7:4) */}
        <Link href="/" className="flex flex-col group focus:outline-none">
          <span className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-hir-deep transition-colors group-hover:text-hir-supporting">
            HIR
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-hir-neutral -mt-1">
            {dict.header.descriptor}
          </span>
        </Link>

        {/* Primary Desktop Navigation (Figma Node 7:7) */}
        <nav className="hidden md:flex items-center space-x-5 lg:space-x-7 text-[13px] lg:text-[14px] font-medium text-hir-charcoal">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-hir-gold ${
                  isActive ? "text-hir-deep font-semibold" : "text-hir-charcoal"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-hir-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Header Actions (Figma Node 7:13) */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-hir-neutral hover:text-hir-deep transition-colors focus:outline-none"
            title={dict.nav.search}
            aria-label={dict.nav.search}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="text-[12px] font-bold tracking-wider text-hir-neutral hover:text-hir-deep px-2 py-1 rounded border border-hir-cream hover:border-hir-gold transition-colors focus:outline-none"
            title="Toggle English / Somali"
          >
            {lang === "en" ? "SO" : "EN"}
          </button>

          {/* Contact Us CTA (Figma Node 7:15) */}
          <Link
            href="/contact"
            className="bg-hir-deep hover:bg-hir-supporting text-white text-[13px] font-semibold px-5 py-2.5 rounded-hir-card shadow-sm transition-all duration-200 hover:shadow"
          >
            {dict.header.contactBtn}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center space-x-3">
          <button
            onClick={toggleLanguage}
            className="text-[12px] font-bold text-hir-neutral px-2 py-1 border border-hir-cream rounded"
          >
            {lang === "en" ? "SO" : "EN"}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-hir-deep focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-hir-canvas border-b border-hir-cream px-6 py-6 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3 text-[16px] font-medium text-hir-charcoal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-hir-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-hir-cream flex flex-col space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenSearch) onOpenSearch();
              }}
              className="flex items-center space-x-2 text-hir-neutral hover:text-hir-deep py-1"
            >
              <Search className="w-4 h-4" />
              <span className="text-[14px]">{dict.nav.search}</span>
            </button>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-hir-deep text-center text-white text-[14px] font-semibold py-2.5 rounded-hir-card"
            >
              {dict.header.contactBtn}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
