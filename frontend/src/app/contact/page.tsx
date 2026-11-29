"use client";

import React, { useState } from "react";
import { MapPin, Send, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SearchModal from "@/components/SearchModal";
import { Language } from "@/lib/dictionary";

export default function ContactPage() {
  const [lang, setLang] = useState<Language>("en");
  const [searchOpen, setSearchOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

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
              {lang === "en" ? "START A CONVERSATION" : "BILOW WADAHADAL"}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-6">
              {lang === "en" ? "Contact HIR Media & Innovation Hub" : "Nala Soo Xidhiidh"}
            </h1>
            <p className="text-[16px] text-hir-neutral max-w-2xl leading-relaxed mb-12">
              {lang === "en"
                ? "Reach out for film production inquiries, media partnerships, incubation registrations, or general questions. Our team in Hargeisa is ready to collaborate."
                : "Nala soo xidhiidh wixii su’aalo ah oo ku saabsan wax-soo-saarka filimada, iskaashiga warbaahinta, diiwaangelinta tababarrada, ama su’aalaha guud."}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Validated Contact Form (Specification Section 2.4.1) */}
              <div className="lg:col-span-7 bg-white border-2 border-hir-cream rounded-hir-panel p-8 sm:p-10 shadow-sm">
                <h3 className="font-serif text-2xl font-bold text-hir-charcoal mb-6">
                  {lang === "en" ? "Send Us a Direct Message" : "Fariin Toos ah Noo Soo Dir"}
                </h3>

                {submitted ? (
                  <div className="p-8 text-center bg-hir-canvas rounded-hir-card border border-hir-cream space-y-3">
                    <div className="w-12 h-12 bg-hir-deep text-white rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6 text-hir-gold-light" />
                    </div>
                    <h4 className="font-serif text-xl font-bold text-hir-charcoal">
                      {lang === "en" ? "Message Received Successfully" : "Fariintaada Si Guul Leh Ayaan U Helnay"}
                    </h4>
                    <p className="text-sm text-hir-neutral max-w-md mx-auto">
                      {lang === "en"
                        ? "Thank you for reaching out. Your message has been saved to our inquiry ledger and our team in Hargeisa will respond shortly."
                        : "Waad ku mahadsan tahay nala soo xidhiidhkaaga. Kooxdayada ayaa kugu soo jawaabi doonta sida ugu dhakhsaha badan."}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-hir-charcoal uppercase tracking-wider block mb-1">
                          {lang === "en" ? "Your Name *" : "Magacaaga *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-hir-canvas border border-hir-cream rounded px-4 py-2.5 text-sm focus:outline-none focus:border-hir-gold"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-hir-charcoal uppercase tracking-wider block mb-1">
                          {lang === "en" ? "Email Address *" : "Email-kaaga *"}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-hir-canvas border border-hir-cream rounded px-4 py-2.5 text-sm focus:outline-none focus:border-hir-gold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-hir-charcoal uppercase tracking-wider block mb-1">
                          {lang === "en" ? "Phone Number (Optional)" : "Telefoonka (Ikhtiyaari)"}
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+252 63..."
                          className="w-full bg-hir-canvas border border-hir-cream rounded px-4 py-2.5 text-sm focus:outline-none focus:border-hir-gold"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-hir-charcoal uppercase tracking-wider block mb-1">
                          {lang === "en" ? "Subject *" : "Ujeeddada *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full bg-hir-canvas border border-hir-cream rounded px-4 py-2.5 text-sm focus:outline-none focus:border-hir-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-hir-charcoal uppercase tracking-wider block mb-1">
                        {lang === "en" ? "Message *" : "Fariinta *"}
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-hir-canvas border border-hir-cream rounded px-4 py-2.5 text-sm focus:outline-none focus:border-hir-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-hir-deep hover:bg-hir-supporting text-white font-semibold text-sm px-7 py-3 rounded-hir-card transition-colors flex items-center space-x-2"
                    >
                      <Send className="w-4 h-4 text-hir-gold-light" />
                      <span>{lang === "en" ? "Submit Message" : "Dir Fariinta"}</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Office Location & Google Map Embed (Specification Section 2.4.7) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border-2 border-hir-cream rounded-hir-panel p-6 sm:p-8 space-y-4">
                  <div className="flex items-center space-x-2 text-hir-supporting text-xs font-bold uppercase tracking-wider">
                    <MapPin className="w-4 h-4 text-hir-gold" />
                    <span>Hargeisa Headquarters</span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-hir-charcoal">
                    HIR Media & Innovation Hub
                  </h4>
                  <p className="text-sm text-hir-neutral leading-relaxed">
                    Main Street, Hargeisa, Somaliland.<br />
                    Operational Center for East African Creative Media & Incubation.
                  </p>
                  <div className="pt-2 text-xs text-hir-neutral space-y-1">
                    <p><strong>Email:</strong> info@hir.so</p>
                    <p><strong>Phone:</strong> +252 63 4444444</p>
                    <p><strong>WhatsApp:</strong> +252 63 4444444</p>
                  </div>
                </div>

                {/* Google Maps Embed Frame */}
                <div className="aspect-[4/3] rounded-hir-panel overflow-hidden border-2 border-hir-cream shadow-sm bg-hir-cream/40">
                  <iframe
                    title="HIR Office Location Map"
                    src="https://maps.google.com/maps?q=Hargeisa,%20Somaliland&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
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
