"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Check, ArrowRight } from "lucide-react";
import { dictionaries, Language } from "@/lib/dictionary";

interface FooterProps {
  lang?: Language;
}

export default function Footer({ lang = "en" }: FooterProps) {
  const dict = dictionaries[lang];
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-[#1A1716] text-[#EDE5DC] pt-16 sm:pt-20 pb-12 border-t border-hir-cream/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Integrated Newsletter Subscription Section (Specification 2.4.2) */}
        <div className="mb-16 pb-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block mb-2">
              HIR DISPATCH & INSIGHTS
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
              {dict.footer.newsletterTitle}
            </h3>
            <p className="text-[14px] text-hir-cream/80 max-w-lg leading-relaxed">
              {dict.footer.newsletterSubtitle}
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center space-x-3 bg-white/10 border border-hir-gold/50 px-5 py-4 rounded-hir-card text-hir-gold-light text-sm">
                <Check className="w-5 h-5 text-hir-gold" />
                <span>{dict.footer.subscribedSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Mail className="w-4 h-4 text-hir-neutral absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.footer.newsletterPlaceholder}
                    className="w-full bg-white/5 border border-white/15 focus:border-hir-gold text-white placeholder:text-white/40 pl-11 pr-4 py-3 rounded-hir-card text-sm focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-hir-gold hover:bg-[#A88450] text-[#1A1716] font-semibold text-sm px-6 py-3 rounded-hir-card transition-all duration-200 flex items-center justify-center space-x-2 shrink-0"
                >
                  <span>{dict.footer.subscribeBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Institutional Columns (Figma Node 7:89) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* Brand Mission Column */}
          <div className="md:col-span-5 lg:col-span-5 space-y-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-hir-gold-light uppercase block">
              {dict.footer.institution}
            </span>
            <h4 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
              {dict.footer.invitation}
            </h4>
            <p className="text-[14px] text-hir-cream/70 leading-relaxed max-w-md">
              {dict.footer.intro}
            </p>
            <div className="pt-2">
              <span className="inline-block text-[12px] font-semibold text-hir-gold tracking-wide">
                Hargeisa, Somaliland · Established 2015
              </span>
            </div>
          </div>

          {/* Links Column: Explore */}
          <div className="md:col-span-2 lg:col-span-2 space-y-4">
            <h5 className="text-[12px] font-bold tracking-[0.15em] text-hir-gold-light uppercase">
              {dict.footer.explore}
            </h5>
            <ul className="space-y-2.5 text-[14px] text-hir-cream/75">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/media" className="hover:text-white transition-colors">
                  {dict.nav.media}
                </Link>
              </li>
              <li>
                <Link href="/hub" className="hover:text-white transition-colors">
                  {dict.nav.hub}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  {dict.nav.projects}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  {dict.nav.insights}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  {dict.nav.events}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  {dict.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-white transition-colors text-hir-gold-light font-medium">
                  {lang === "en" ? "Strategic Partners" : "Bahwadaagta"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column: Connect */}
          <div className="md:col-span-2 lg:col-span-2 space-y-4">
            <h5 className="text-[12px] font-bold tracking-[0.15em] text-hir-gold-light uppercase">
              {dict.footer.connect}
            </h5>
            <ul className="space-y-2.5 text-[14px] text-hir-cream/75">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <a href="mailto:info@hir.so" className="hover:text-white transition-colors">
                  info@hir.so
                </a>
              </li>
              <li>
                <span className="block text-white/50 text-[13px]">+252 63 4444444</span>
              </li>
              <li>
                <span className="block text-white/50 text-[13px]">Main Street, Hargeisa</span>
              </li>
            </ul>
          </div>

          {/* Links Column: Social (The 5 Mandatory Platforms) */}
          <div className="md:col-span-3 lg:col-span-3 space-y-4">
            <h5 className="text-[12px] font-bold tracking-[0.15em] text-hir-gold-light uppercase">
              {dict.footer.follow}
            </h5>
            <ul className="space-y-2.5 text-[14px] text-hir-cream/75">
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook →
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  YouTube →
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram →
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  TikTok →
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[12px] text-white/50 gap-4">
          <p>{dict.footer.legal}</p>
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="text-white/60 hover:text-hir-gold transition-colors font-semibold">
              Executive CMS Portal →
            </Link>
            <span>•</span>
            <p>{dict.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

