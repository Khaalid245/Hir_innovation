from rest_framework import serializers
from apps.site_settings.models import SiteSettings


class SiteSettingsSerializer(serializers.ModelSerializer):
    """Public serializer for global website configuration, branding, and social links."""
    class Meta:
        model = SiteSettings
        fields = [
            'site_name_en',
            'site_name_so',
            'tagline_en',
            'tagline_so',
            'contact_email',
            'phone_number',
            'address_en',
            'address_so',
            'facebook_url',
            'youtube_url',
            'instagram_url',
            'tiktok_url',
            'linkedin_url',
            'whatsapp_number',
            'whatsapp_default_message',
            'google_maps_embed_url',
            'office_coordinates',
            'ga_measurement_id',
            'logo',
            'favicon',
            'default_seo_title_en',
            'default_seo_title_so',
            'default_seo_description_en',
            'default_seo_description_so',
        ]
