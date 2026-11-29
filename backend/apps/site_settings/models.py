from django.db import models
from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _
from apps.core.models import TimeStampedModel, BilingualModelMixin


class SiteSettings(TimeStampedModel, BilingualModelMixin):
    """
    Singleton model managing organization-wide website settings,
    contact information, social media links, WhatsApp, and analytics.
    Enforces a single-record pattern.
    """
    site_name_en = models.CharField(max_length=150, default='HIR Media & Innovation Hub', verbose_name=_('Site Name (English)'))
    site_name_so = models.CharField(max_length=150, default='HIR Media & Innovation Hub', verbose_name=_('Site Name (Somali)'))

    tagline_en = models.CharField(
        max_length=255,
        default='Ideas deserve to be seen. Impact deserves to be built.',
        verbose_name=_('Tagline (English)')
    )
    tagline_so = models.CharField(
        max_length=255,
        default='Fikraduhu waxay mudan yihiin in la arko. Saamayntuna waxay mudan tahay in la dhiso.',
        verbose_name=_('Tagline (Somali)')
    )

    # Contact Details
    contact_email = models.EmailField(default='info@hir.so', verbose_name=_('Official Contact Email'))
    phone_number = models.CharField(max_length=50, default='+252 63 0000000', verbose_name=_('Contact Phone Number'))
    address_en = models.CharField(max_length=255, default='Hargeisa, Somaliland', verbose_name=_('Office Address (English)'))
    address_so = models.CharField(max_length=255, default='Hargeysa, Somaliland', verbose_name=_('Office Address (Somali)'))

    # Contact Form Routing
    notification_recipients = models.TextField(
        default='info@hir.so',
        help_text=_('Comma-separated email addresses that receive incoming contact messages.')
    )

    # Five Required Social Media Platforms (Section 2.4.4)
    facebook_url = models.URLField(blank=True, verbose_name=_('Facebook URL'))
    youtube_url = models.URLField(blank=True, verbose_name=_('YouTube URL'))
    instagram_url = models.URLField(blank=True, verbose_name=_('Instagram URL'))
    tiktok_url = models.URLField(blank=True, verbose_name=_('TikTok URL'))
    linkedin_url = models.URLField(blank=True, verbose_name=_('LinkedIn URL'))

    # WhatsApp Integration (Section 2.4.5)
    whatsapp_number = models.CharField(
        max_length=50,
        default='+252630000000',
        help_text=_('International format without spaces (e.g. +252634444444).')
    )
    whatsapp_default_message = models.CharField(
        max_length=200,
        default='Hello HIR Media & Innovation Hub, I would like to inquire about...',
        blank=True
    )

    # Google Maps (Section 2.4.7)
    google_maps_embed_url = models.TextField(
        blank=True,
        help_text=_('Google Maps iframe embed src URL for the Hargeisa office.')
    )
    office_coordinates = models.CharField(max_length=100, blank=True, default='9.562385, 44.077013')

    # Google Analytics (Section 2.4.6)
    ga_measurement_id = models.CharField(
        max_length=50,
        blank=True,
        help_text=_('Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX).')
    )

    # Branding Assets
    logo = models.ImageField(upload_to='settings/', blank=True, null=True, verbose_name=_('Primary Logo'))
    favicon = models.ImageField(upload_to='settings/', blank=True, null=True, verbose_name=_('Favicon'))

    # Default SEO
    default_seo_title_en = models.CharField(max_length=150, default='HIR Media & Innovation Hub', verbose_name=_('Default SEO Title (English)'))
    default_seo_title_so = models.CharField(max_length=150, default='HIR Media & Innovation Hub', verbose_name=_('Default SEO Title (Somali)'))
    default_seo_description_en = models.TextField(
        default='Official digital corporate platform for HIR Media & Innovation Hub in Hargeisa, Somaliland.',
        verbose_name=_('Default SEO Description (English)')
    )
    default_seo_description_so = models.TextField(
        default='Madasha rasmiga ah ee HIR Media & Innovation Hub ee Hargeysa, Somaliland.',
        verbose_name=_('Default SEO Description (Somali)')
    )

    class Meta:
        verbose_name = _('Website Settings')
        verbose_name_plural = _('Website Settings')

    def __str__(self):
        return f"Website Settings ({self.site_name_en})"

    def clean(self):
        if not self.pk and SiteSettings.objects.exists():
            raise ValidationError(_('There can be only one SiteSettings instance.'))

    @classmethod
    def get_settings(cls):
        """Helper to get or create the single instance."""
        settings, _ = cls.objects.get_or_create(pk=1)
        return settings
