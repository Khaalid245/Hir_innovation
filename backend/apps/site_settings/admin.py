from django.contrib import admin
from django.utils.translation import gettext_lazy as _
from apps.core.admin_site import hir_admin_site
from apps.site_settings.models import SiteSettings


class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = [
        (_('Institutional Identity'), {
            'fields': [
                'site_name_en', 'site_name_so',
                'tagline_en', 'tagline_so',
                'logo', 'favicon'
            ],
        }),
        (_('Official Contact Information'), {
            'fields': [
                'contact_email', 'phone_number',
                'address_en', 'address_so',
                'notification_recipients'
            ],
        }),
        (_('Five Mandatory Social Media Accounts (Section 2.4.4)'), {
            'fields': [
                'facebook_url',
                'youtube_url',
                'instagram_url',
                'tiktok_url',
                'linkedin_url'
            ],
        }),
        (_('WhatsApp Contact Button (Section 2.4.5)'), {
            'fields': [
                'whatsapp_number',
                'whatsapp_default_message'
            ],
        }),
        (_('Google Maps Location (Section 2.4.7)'), {
            'fields': [
                'google_maps_embed_url',
                'office_coordinates'
            ],
        }),
        (_('Google Analytics & Global SEO (Section 2.4.6 & 2.4.8)'), {
            'fields': [
                'ga_measurement_id',
                'default_seo_title_en', 'default_seo_title_so',
                'default_seo_description_en', 'default_seo_description_so'
            ],
        }),
    ]

    def has_add_permission(self, request):
        # Enforce singleton pattern: only one instance allowed
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        # Prevent accidental deletion of global settings
        return False


for site in (admin.site, hir_admin_site):
    site.register(SiteSettings, SiteSettingsAdmin)
