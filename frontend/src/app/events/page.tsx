"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight, Loader2, Sparkles, Clock, Tag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";
import { getEvents, getMediaUrl } from "@/lib/api";
import { EventItem } from "@/lib/types";

export default function EventsPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);
  const [tab, setTab] = useState<"all" | "upcoming" | "completed">("all");
  const [allEvents, setAllEvents] = useState<EventItem[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<EventItem[]>([]);
  const [completedEvents, setCompletedEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvents() {
      setLoading(true);
      try {
        const [up, comp, all] = await Promise.all([
          getEvents("upcoming"),
          getEvents("completed"),
          getEvents(),
        ]);
        setUpcomingEvents(up);
        setCompletedEvents(comp);
        setAllEvents(all);
      } catch (err) {
        console.error("Failed to load events", err);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  const currentList =
    tab === "all" ? allEvents : tab === "upcoming" ? upcomingEvents : completedEvents;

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
              {lang === "en" ? "COMMUNITY & GATHERINGS" : "MUNAASABADADA & BULSHADA"}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-6">
              {lang === "en" ? "Events, Masterclasses & Demo Days" : "Munaasabadaha & Xiisadaha Gaarka ah"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed mb-10">
              {lang === "en"
                ? "Join our workshops in Hargeisa or follow our live-streamed keynote sessions and tech showcases."
                : "Ka qaybgal aqoon-is-weydaarsiyadayada Hargeysa ama toos uga daawo internet-ka fadhiyada muhiimka ah."}
            </p>

            {/* Filter Tabs: All, Upcoming, Completed */}
            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => setTab("all")}
                className={`text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-hir-card transition-colors flex items-center space-x-2 ${
                  tab === "all"
                    ? "bg-hir-deep text-white"
                    : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                }`}
              >
                <span>{lang === "en" ? "All Events" : "Dhammaan"}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20">
                  {allEvents.length}
                </span>
              </button>

              <button
                onClick={() => setTab("upcoming")}
                className={`text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-hir-card transition-colors flex items-center space-x-2 ${
                  tab === "upcoming"
                    ? "bg-hir-deep text-white"
                    : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                }`}
              >
                <span>{lang === "en" ? "Upcoming" : "Soo Socda"}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20">
                  {upcomingEvents.length}
                </span>
              </button>

              <button
                onClick={() => setTab("completed")}
                className={`text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-hir-card transition-colors flex items-center space-x-2 ${
                  tab === "completed"
                    ? "bg-hir-deep text-white"
                    : "bg-white border border-hir-cream text-hir-neutral hover:text-hir-deep"
                }`}
              >
                <span>{lang === "en" ? "Completed / Archives" : "Dhamaaday"}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20">
                  {completedEvents.length}
                </span>
              </button>
            </div>

            {/* Events List */}
            {loading ? (
              <div className="py-16 text-center text-hir-neutral flex items-center justify-center space-x-2">
                <Loader2 className="w-5 h-5 animate-spin text-hir-gold" />
                <span>Loading events from CMS...</span>
              </div>
            ) : currentList.length === 0 ? (
              <div className="py-16 text-center text-hir-neutral bg-white rounded-hir-panel border border-hir-cream">
                <p className="text-base font-serif font-bold text-hir-charcoal mb-1">
                  No Events in this Category
                </p>
                <p className="text-xs text-hir-neutral">
                  Publish an event in the Django Admin CMS to see it appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {currentList.map((item) => {
                  const title = lang === "en" ? (item.title_en || item.title) : (item.title_so || item.title_en || item.title);
                  const summary = lang === "en" ? (item.summary_en || item.summary) : (item.summary_so || item.summary_en || item.summary);
                  const location = lang === "en" ? (item.location_en || item.location) : (item.location_so || item.location_en || item.location);
                  const category = lang === "en" ? (item.category_en || item.category) : (item.category_so || item.category_en || item.category);
                  const divisionDisplay = item.division_display || (item.division === "hub" ? "HIR Innovation Hub" : item.division === "media" ? "HIR Media" : "Shared / Institutional");
                  const imageUrl = getMediaUrl(item.banner_image || item.bannerImage);

                  const startDateStr = item.start_datetime || item.startDatetime;
                  const endDateStr = item.end_datetime || item.endDatetime;
                  const publishDateStr = item.published_at || item.publishedAt;

                  const formattedStartDate = startDateStr
                    ? new Date(startDateStr).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "";

                  const formattedEndDate = endDateStr
                    ? new Date(endDateStr).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : null;

                  const formattedPublishDate = publishDateStr
                    ? new Date(publishDateStr).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : null;

                  return (
                    <div
                      key={item.id}
                      className="bg-white border-2 border-hir-cream rounded-hir-panel overflow-hidden hover:border-hir-gold transition-all duration-300 shadow-sm hover:shadow-md flex flex-col md:flex-row group"
                    >
                      {/* Banner / Poster Thumbnail */}
                      <div className="relative w-full md:w-80 lg:w-96 h-56 md:h-auto shrink-0 bg-hir-charcoal overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-hir-deep/90 text-white px-2.5 py-1 rounded">
                            {divisionDisplay}
                          </span>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded text-white ${item.is_completed ? "bg-black/70" : "bg-emerald-600/90"}`}>
                            {item.is_completed ? "Concluded" : "Upcoming"}
                          </span>
                        </div>
                      </div>

                      {/* Main Content Details */}
                      <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-[11px] font-bold tracking-[0.15em] text-hir-supporting uppercase">
                              {category}
                            </span>
                            {formattedPublishDate && (
                              <>
                                <span className="text-xs text-hir-neutral/40">•</span>
                                <span className="text-xs text-hir-neutral/80">
                                  Published: {formattedPublishDate}
                                </span>
                              </>
                            )}
                          </div>

                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors mb-2">
                            <Link href={`/events/${item.slug}`}>{title}</Link>
                          </h3>

                          <p className="text-sm text-hir-neutral leading-relaxed line-clamp-3">
                            {summary}
                          </p>
                        </div>

                        {/* Date, Location, and Timing Facts */}
                        <div className="pt-4 border-t border-hir-cream/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-hir-neutral">
                            <span className="flex items-center space-x-1.5 font-medium text-hir-charcoal">
                              <Calendar className="w-4 h-4 text-hir-gold shrink-0" />
                              <span>{formattedStartDate}</span>
                            </span>

                            {formattedEndDate && (
                              <span className="flex items-center space-x-1 text-hir-neutral">
                                <span>to</span>
                                <span className="font-medium text-hir-charcoal">{formattedEndDate}</span>
                              </span>
                            )}

                            <span className="flex items-center space-x-1.5 text-hir-neutral">
                              <MapPin className="w-4 h-4 text-hir-gold shrink-0" />
                              <span>{location}</span>
                            </span>
                          </div>

                          <div className="shrink-0">
                            <Link
                              href={`/events/${item.slug}`}
                              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-hir-canvas hover:bg-hir-deep hover:text-white border border-hir-cream text-hir-charcoal font-semibold text-xs px-5 py-2.5 rounded-hir-card transition-all"
                            >
                              <span>{item.is_completed ? "View Event Overview" : "RSVP / Details"}</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
