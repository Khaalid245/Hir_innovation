import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Tag, CheckCircle2, Clock, Share2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getEvent, fallbackEvents, getMediaUrl } from "@/lib/api";

export async function generateStaticParams() {
  return fallbackEvents.map((event) => ({
    slug: event.slug,
  }));
}

export default async function EventDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const event = await getEvent(params.slug);

  if (!event) {
    notFound();
  }

  // Robust attribute resolvers supporting both API snake_case and legacy camelCase
  const title = event.title_en || event.title;
  const category = event.category_en || event.category || "Community & Gathering";
  const summary = event.summary_en || event.summary;
  const description = event.description_en || summary;
  const location = event.location_en || event.location || "Hargeisa, Somaliland";
  const divisionDisplay = event.division_display || (event.division === "both" ? "Shared / Institutional" : event.division === "media" ? "HIR Media" : "HIR Innovation Hub");
  const bannerImage = getMediaUrl(event.banner_image || event.bannerImage);
  const isCompleted = event.is_completed ?? event.isCompleted ?? false;

  // Dynamic Agenda / Highlights from Django Admin CMS
  const agendaItems =
    event.agenda_items_en && event.agenda_items_en.length > 0
      ? event.agenda_items_en
      : event.agenda_highlights_en
      ? event.agenda_highlights_en
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
      : [];

  const startDateStr = event.start_datetime || event.startDatetime;
  const endDateStr = event.end_datetime || event.endDatetime;
  const publishedDateStr = event.published_at || (event as any).publishedAt;

  const formattedStartDate = startDateStr
    ? new Date(startDateStr).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "To be announced";

  const formattedEndDate = endDateStr
    ? new Date(endDateStr).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const formattedPublishDate = publishedDateStr
    ? new Date(publishedDateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently Published";

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header />

      <main className="flex-grow">
        {/* Breadcrumb Navigation */}
        <div className="w-full bg-[#F5EFE6] border-b border-hir-cream py-4">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 flex items-center justify-between text-xs text-hir-neutral">
            <Link
              href="/events"
              className="inline-flex items-center space-x-2 text-hir-deep hover:text-hir-supporting font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Events Calendar</span>
            </Link>
            <div className="flex items-center space-x-3">
              {formattedPublishDate && (
                <span className="text-hir-neutral hidden sm:inline">
                  Published: {formattedPublishDate}
                </span>
              )}
              <span className="uppercase tracking-wider font-bold text-hir-gold">
                {isCompleted ? "Concluded Event Archive" : "Upcoming Flagship Event"}
              </span>
            </div>
          </div>
        </div>

        {/* Event Header */}
        <section className="w-full pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-hir-cream bg-white">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="max-w-4xl">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase">
                  {category}
                </span>
                <span className="text-xs text-hir-neutral/40">•</span>
                <span className="text-xs font-semibold text-hir-gold uppercase tracking-wider">
                  {divisionDisplay}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-6 leading-tight">
                {title}
              </h1>

              {summary && (
                <p className="text-lg text-hir-neutral leading-relaxed">
                  {summary}
                </p>
              )}
            </div>

            {/* Event Key Facts Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-10 pt-8 border-t border-hir-cream text-xs">
              <div>
                <span className="text-hir-neutral block mb-1">Event Starts</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <Calendar className="w-4 h-4 text-hir-gold shrink-0" />
                  <span>{formattedStartDate}</span>
                </span>
              </div>

              {formattedEndDate && (
                <div>
                  <span className="text-hir-neutral block mb-1">Event Concludes</span>
                  <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                    <Clock className="w-4 h-4 text-hir-gold shrink-0" />
                    <span>{formattedEndDate}</span>
                  </span>
                </div>
              )}

              <div>
                <span className="text-hir-neutral block mb-1">Venue &amp; Location</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <MapPin className="w-4 h-4 text-hir-gold shrink-0" />
                  <span>{location}</span>
                </span>
              </div>

              <div>
                <span className="text-hir-neutral block mb-1">Published On</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <Clock className="w-4 h-4 text-hir-supporting shrink-0" />
                  <span>{formattedPublishDate}</span>
                </span>
              </div>

              <div>
                <span className="text-hir-neutral block mb-1">Event Status</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <Tag className="w-4 h-4 text-hir-gold shrink-0" />
                  <span className={isCompleted ? "text-hir-neutral" : "text-emerald-700 font-bold"}>
                    {isCompleted ? "Concluded" : "Open for Registration"}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Event Banner Showcase */}
        <section className="w-full py-10 bg-hir-charcoal">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="relative aspect-[21/9] max-w-5xl mx-auto rounded-hir-panel overflow-hidden border border-white/10 shadow-xl bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bannerImage}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Narrative & RSVP */}
        <section className="w-full py-16 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-8 space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-hir-deep mb-4">
                    Detailed Event Overview
                  </h2>
                  <div className="prose prose-lg text-base text-hir-neutral leading-relaxed whitespace-pre-line space-y-4">
                    {description}
                  </div>
                </div>

                {agendaItems.length > 0 && (
                  <div className="bg-white p-6 sm:p-8 rounded-hir-panel border border-hir-cream space-y-4">
                    <h3 className="font-serif text-lg font-bold text-hir-charcoal">
                      Participation &amp; Agenda Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-hir-neutral">
                      {agendaItems.map((item, index) => (
                        <div key={index} className="flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4 h-4 text-hir-gold shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Event Photo Album Card */}
                {event.gallery_albums && event.gallery_albums.length > 0 && (
                  <div className="bg-white p-6 sm:p-8 rounded-hir-panel border-2 border-hir-cream hover:border-hir-gold transition-colors space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-hir-gold block mb-1">
                          Photo Documentation &amp; Archive
                        </span>
                        <h3 className="font-serif text-xl font-bold text-hir-deep">
                          {event.gallery_albums[0].name_en} ({event.gallery_albums[0].item_count} Photographs)
                        </h3>
                      </div>
                      <Link
                        href="/gallery"
                        className="inline-flex items-center space-x-2 text-xs font-bold text-white bg-hir-deep hover:bg-hir-supporting px-5 py-2.5 rounded-hir-card transition-all shadow-sm shrink-0"
                      >
                        <span>Browse Album Photos</span>
                        <span>→</span>
                      </Link>
                    </div>
                    <p className="text-xs text-hir-neutral leading-relaxed">
                      Curated high-resolution photo documentary captures from this event are published in the official HIR media archive.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar Action Card */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-6 sm:p-8 space-y-4">
                  <h3 className="font-serif text-xl font-bold text-hir-deep">
                    {isCompleted ? "Event Concluded" : "Register / Reserve Seat"}
                  </h3>
                  <p className="text-xs text-hir-neutral leading-relaxed">
                    {isCompleted
                      ? "This event has completed. To view event recordings, photo galleries, or upcoming sessions, browse our website or reach out to our team."
                      : "Space is limited for in-person attendance at the HIR complex in Hargeisa. Submit your registration or inquiry to secure attendance."}
                  </p>
                  <Link
                    href="/contact"
                    className="block text-center bg-hir-deep hover:bg-hir-supporting text-white font-semibold text-xs py-3 rounded-hir-card transition-all"
                  >
                    {isCompleted ? "Contact Organizers" : "Reserve Your Seat"}
                  </Link>
                </div>

                <div className="bg-[#FAF8F5] border border-hir-cream rounded-hir-panel p-6 text-xs text-hir-neutral space-y-2">
                  <div className="flex items-center space-x-2 text-hir-charcoal font-semibold">
                    <Share2 className="w-4 h-4 text-hir-gold" />
                    <span>Share Event</span>
                  </div>
                  <p>Share this event with colleagues, innovators, and university students in Somaliland.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
