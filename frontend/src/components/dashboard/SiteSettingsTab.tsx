'use client';

import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '@/lib/api';
import { SiteSettingsType } from '@/lib/types';

interface SiteSettingsTabProps {
  settings: SiteSettingsType | null;
  onRefresh: () => void;
  token: string | null;
}

export default function SiteSettingsTab({
  settings,
  onRefresh,
  token,
}: SiteSettingsTabProps) {
  const [siteNameEn, setSiteNameEn] = useState(settings?.site_name_en || '');
  const [siteNameSo, setSiteNameSo] = useState(settings?.site_name_so || '');
  const [taglineEn, setTaglineEn] = useState(settings?.tagline_en || '');
  const [taglineSo, setTaglineSo] = useState(settings?.tagline_so || '');
  const [contactEmail, setContactEmail] = useState(settings?.contact_email || '');
  const [phoneNumber, setPhoneNumber] = useState(settings?.phone_number || '');
  const [addressEn, setAddressEn] = useState(settings?.address_en || '');
  const [addressSo, setAddressSo] = useState(settings?.address_so || '');
  const [whatsappNumber, setWhatsappNumber] = useState(settings?.whatsapp_number || '');
  const [whatsappDefaultMessage, setWhatsappDefaultMessage] = useState(settings?.whatsapp_default_message || '');
  const [facebookUrl, setFacebookUrl] = useState(settings?.facebook_url || '');
  const [youtubeUrl, setYoutubeUrl] = useState(settings?.youtube_url || '');
  const [instagramUrl, setInstagramUrl] = useState(settings?.instagram_url || '');
  const [tiktokUrl, setTiktokUrl] = useState(settings?.tiktok_url || '');
  const [linkedinUrl, setLinkedinUrl] = useState(settings?.linkedin_url || '');

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (settings) {
      setSiteNameEn(settings.site_name_en || '');
      setSiteNameSo(settings.site_name_so || '');
      setTaglineEn(settings.tagline_en || '');
      setTaglineSo(settings.tagline_so || '');
      setContactEmail(settings.contact_email || '');
      setPhoneNumber(settings.phone_number || '');
      setAddressEn(settings.address_en || '');
      setAddressSo(settings.address_so || '');
      setWhatsappNumber(settings.whatsapp_number || '');
      setWhatsappDefaultMessage(settings.whatsapp_default_message || '');
      setFacebookUrl(settings.facebook_url || '');
      setYoutubeUrl(settings.youtube_url || '');
      setInstagramUrl(settings.instagram_url || '');
      setTiktokUrl(settings.tiktok_url || '');
      setLinkedinUrl(settings.linkedin_url || '');
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    const payload = {
      site_name_en: siteNameEn,
      site_name_so: siteNameSo,
      tagline_en: taglineEn,
      tagline_so: taglineSo,
      contact_email: contactEmail,
      phone_number: phoneNumber,
      address_en: addressEn,
      address_so: addressSo,
      whatsapp_number: whatsappNumber,
      whatsapp_default_message: whatsappDefaultMessage,
      facebook_url: facebookUrl,
      youtube_url: youtubeUrl,
      instagram_url: instagramUrl,
      tiktok_url: tiktokUrl,
      linkedin_url: linkedinUrl,
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/settings/`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('Failed to update settings.');
      }

      setSuccessMsg('Global website settings saved successfully!');
      onRefresh();
    } catch (err: any) {
      setErrorMsg(err.message || 'Error updating settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Organization & Global Site Settings
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Configure official contact details, social media platform links, WhatsApp hotline, and corporate taglines.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {successMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            ✓ {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Section 1: Identity & Taglines */}
        <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-hir-charcoal uppercase tracking-wider border-b border-hir-sand/40 pb-2">
            1. Corporate Identity & Taglines
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Site Name (English)
              </label>
              <input
                type="text"
                value={siteNameEn}
                onChange={(e) => setSiteNameEn(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Site Name (Somali)
              </label>
              <input
                type="text"
                value={siteNameSo}
                onChange={(e) => setSiteNameSo(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Official Tagline (English)
              </label>
              <input
                type="text"
                value={taglineEn}
                onChange={(e) => setTaglineEn(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Official Tagline (Somali)
              </label>
              <input
                type="text"
                value={taglineSo}
                onChange={(e) => setTaglineSo(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact & Physical Office */}
        <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-hir-charcoal uppercase tracking-wider border-b border-hir-sand/40 pb-2">
            2. Contact Channels & Office Address
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Official Contact Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Contact Phone Number
              </label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Office Address (English)
              </label>
              <input
                type="text"
                value={addressEn}
                onChange={(e) => setAddressEn(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Office Address (Somali)
              </label>
              <input
                type="text"
                value={addressSo}
                onChange={(e) => setAddressSo(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
          </div>
        </div>

        {/* Section 3: WhatsApp Integration */}
        <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-hir-charcoal uppercase tracking-wider border-b border-hir-sand/40 pb-2">
            3. WhatsApp Direct Hotline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                WhatsApp Phone Number (E.164 without spaces)
              </label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand font-mono"
                placeholder="+252630000000"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Default Inquiry Message
              </label>
              <input
                type="text"
                value={whatsappDefaultMessage}
                onChange={(e) => setWhatsappDefaultMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Required 5 Social Platforms */}
        <div className="bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-hir-charcoal uppercase tracking-wider border-b border-hir-sand/40 pb-2">
            4. Social Media Platform Channels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Facebook URL
              </label>
              <input
                type="url"
                value={facebookUrl}
                onChange={(e) => setFacebookUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                YouTube URL
              </label>
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                Instagram URL
              </label>
              <input
                type="url"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                TikTok URL
              </label>
              <input
                type="url"
                value={tiktokUrl}
                onChange={(e) => setTiktokUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-hir-charcoal mb-1">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-hir-sand"
              />
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl text-xs font-bold bg-hir-blue text-white shadow-lg hover:bg-hir-blue/90 disabled:opacity-50 transition-all flex items-center space-x-2"
          >
            <span>{saving ? 'Updating Settings...' : 'Save Global Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
