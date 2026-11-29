"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Loader2, MapPin } from "lucide-react";
import { Language } from "@/lib/dictionary";
import { getNews, getEvents, getMediaUrl } from "@/lib/api";
import { NewsItem, EventItem } from "@/lib/types";

interface NewsEventsProps {
  lang?: Language;
}

export default function NewsEventsSection({ lang = "en" }: NewsEventsProps) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [newsData, eventData] = await Promise.all([
          getNews(),
          getEvents(),
        ]);
        setNews(newsData.slice(0, 2));
        setEvents(eventData.slice(0, 2));
      } catch (err) {
        console.error("Failed to load homepage news & events", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <section className="w-full py-16 sm:py-24 bg-white border-b border-hir-cream">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Latest News & Insights */}
          <div>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-hir-cream">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-1">
                  {lang === "en" ? "DISPATCHES" : "WARARKA"}
                </span>
                <h3 className="font-serif text-2xl font-bold text-hir-deep">
                  {lang === "en" ? "News & Insights" : "Wararka & Xogaha"}
                </h3>
              </div>
              <Link
                href="/news"
                className="text-xs font-semibold text-hir-gold hover:text-hir-deep flex items-center space-x-1"
              >
                <span>{lang === "en" ? "View all" : "Eeg dhammaan"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="py-8 flex items-center justify-center text-hir-neutral space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-hir-gold" />
                <span className="text-xs">Loading latest updates...</span>
              </div>
            ) : news.length === 0 ? (
              <div className="py-8 text-center text-hir-neutral text-xs bg-hir-canvas/30 rounded-hir-card border border-hir-cream">
                {lang === "en" ? "No news dispatches published yet." : "Wali lama daabicin warar."}
              </div>
            ) : (
              <div className="space-y-6">
                {news.map((item) => {
                  const title = lang === "en" ? (item.title_en || item.title) : (item.title_so || item.title_en || item.title);
                  const excerpt = lang === "en" ? (item.excerpt_en || item.excerpt) : (item.excerpt_so || item.excerpt_en || item.excerpt);
                  const readTime = item.reading_time_minutes || item.readTime || 3;
                  const imageUrl = getMediaUrl(item.featured_image || item.featuredImage);

                  return (
                    <article
                      key={item.id}
                      className="p-5 rounded-hir-card border border-hir-cream hover:border-hir-gold transition-colors bg-hir-canvas/40 flex flex-col sm:flex-row gap-4 items-start group"
                    >
                      <div className="w-full sm:w-28 h-24 shrink-0 rounded overflow-hidden bg-hir-charcoal relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center justify-between text-xs text-hir-neutral mb-1.5">
                          <span className="font-bold text-hir-supporting uppercase">
                            {item.category_en || item.category}
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-hir-gold" />
                            <span>{readTime} min read</span>
                          </span>
                        </div>
                        <h4 className="font-serif text-base font-bold text-hir-charcoal mb-1.5 group-hover:text-hir-deep transition-colors line-clamp-2">
                          <Link href={`/news/${item.slug}`}>{title}</Link>
                        </h4>
                        <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed">
                          {excerpt}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Events & Gatherings */}
          <div>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-hir-cream">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-1">
                  {lang === "en" ? "GATHERINGS" : "MUNAASABADADA"}
                </span>
                <h3 className="font-serif text-2xl font-bold text-hir-deep">
                  {lang === "en" ? "Flagship Events" : "Munaasabadaha Muhiimka ah"}
                </h3>
              </div>
              <Link
                href="/events"
                className="text-xs font-semibold text-hir-gold hover:text-hir-deep flex items-center space-x-1"
              >
                <span>{lang === "en" ? "View calendar" : "Eeg jadwalka"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="py-8 flex items-center justify-center text-hir-neutral space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-hir-gold" />
                <span className="text-xs">Loading events calendar...</span>
              </div>
            ) : events.length === 0 ? (
              <div className="py-8 text-center text-hir-neutral text-xs bg-hir-canvas/30 rounded-hir-card border border-hir-cream">
                {lang === "en" ? "No events scheduled currently." : "Wali ma jiraan munaasabado la qorsheeyey."}
              </div>
            ) : (
              <div className="space-y-6">
                {events.map((ev) => {
                  const title = lang === "en" ? (ev.title_en || ev.title) : (ev.title_so || ev.title_en || ev.title);
                  const summary = lang === "en" ? (ev.summary_en || ev.summary) : (ev.summary_so || ev.summary_en || ev.summary);
                  const location = lang === "en" ? (ev.location_en || ev.location) : (ev.location_so || ev.location_en || ev.location);
                  const dateStr = ev.start_datetime || ev.startDatetime;
                  const formattedDate = dateStr
                    ? new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                    : "";
                  const imageUrl = getMediaUrl(ev.banner_image || ev.bannerImage);

                  return (
                    <div
                      key={ev.id}
                      className="p-5 rounded-hir-card border border-hir-cream hover:border-hir-gold transition-colors bg-hir-canvas/40 flex flex-col sm:flex-row gap-4 items-start group"
                    >
                      <div className="w-full sm:w-28 h-24 shrink-0 rounded overflow-hidden bg-hir-charcoal relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-hir-neutral mb-1.5">
                          <span className="font-bold text-hir-supporting uppercase">
                            {ev.category_en || ev.category}
                          </span>
                          <span>•</span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3 text-hir-gold" />
                            <span>{formattedDate}</span>
                          </span>
                        </div>
                        <h4 className="font-serif text-base font-bold text-hir-charcoal mb-1 group-hover:text-hir-deep transition-colors line-clamp-1">
                          <Link href={`/events/${ev.slug}`}>{title}</Link>
                        </h4>
                        <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed mb-2">
                          {summary}
                        </p>
                        <div className="flex items-center justify-between text-xs text-hir-neutral">
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-hir-gold" />
                            <span>{location}</span>
                          </span>
                          <Link
                            href={`/events/${ev.slug}`}
                            className="font-semibold text-hir-gold hover:text-hir-deep inline-flex items-center space-x-0.5"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
