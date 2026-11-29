from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy as _
from apps.core.models import (
    TimeStampedModel,
    PublishableModel,
    PublishableQuerySet,
    PublishableManager,
    BilingualModelMixin,
    DivisionChoices,
)


class PageSlugChoices(models.TextChoices):
    """Fixed slugs for the 11 public sections required by specification Section 2.1."""
    HOME = 'home', _('Home')
    ABOUT_US = 'about', _('About Us')
    HIR_MEDIA = 'media', _('HIR Media')
    INNOVATION_HUB = 'hub', _('HIR Innovation Hub')
    PROJECTS = 'projects', _('Our Projects')
    NEWS = 'news', _('News & Insights')
    GALLERY = 'gallery', _('Gallery')
    EVENTS = 'events', _('Events')
    TEAM = 'team', _('Our Team')
    PARTNERS = 'partners', _('Partners')
    CONTACT = 'contact', _('Contact Us')


class Page(PublishableModel, BilingualModelMixin):
    """
    Fixed public website page corresponding to an approved section.
    Holds bilingual narrative content, hero imagery, and SEO metadata.
    """
    slug = models.CharField(
        max_length=50,
        unique=True,
        choices=PageSlugChoices.choices,
        db_index=True,
        verbose_name=_('Section Slug'),
        help_text=_('Fixed route identifier for this public section.')
    )
    title_en = models.CharField(max_length=200, verbose_name=_('Title (English)'))
    title_so = models.CharField(max_length=200, blank=True, verbose_name=_('Title (Somali)'))

    subtitle_en = models.CharField(max_length=300, blank=True, verbose_name=_('Subtitle / Eyebrow (English)'))
    subtitle_so = models.CharField(max_length=300, blank=True, verbose_name=_('Subtitle / Eyebrow (Somali)'))

    headline_en = models.CharField(max_length=300, blank=True, verbose_name=_('Headline (English)'))
    headline_so = models.CharField(max_length=300, blank=True, verbose_name=_('Headline (Somali)'))

    description_en = models.TextField(blank=True, verbose_name=_('Description (English)'))
    description_so = models.TextField(blank=True, verbose_name=_('Description (Somali)'))

    content_en = models.TextField(blank=True, verbose_name=_('Main Content / Narrative (English)'))
    content_so = models.TextField(blank=True, verbose_name=_('Main Content / Narrative (Somali)'))

    hero_image = models.ImageField(upload_to='pages/heroes/', blank=True, null=True, verbose_name=_('Hero Image'))

    # SEO Metadata
    seo_title_en = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (English)'))
    seo_title_so = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (Somali)'))
    seo_description_en = models.TextField(blank=True, verbose_name=_('SEO Description (English)'))
    seo_description_so = models.TextField(blank=True, verbose_name=_('SEO Description (Somali)'))

    class Meta:
        verbose_name = _('Website Page')
        verbose_name_plural = _('Website Pages')
        ordering = ['slug']

    def __str__(self):
        return f"{self.get_slug_display()} ({self.title_en})"


class Project(PublishableModel, BilingualModelMixin):
    """
    Project item belonging to HIR Media or HIR Innovation Hub.
    Has an individual public detail page (/projects/[slug]).
    """
    title_en = models.CharField(max_length=250, verbose_name=_('Project Title (English)'))
    title_so = models.CharField(max_length=250, blank=True, verbose_name=_('Project Title (Somali)'))

    slug = models.SlugField(max_length=250, unique=True, db_index=True, verbose_name=_('URL Slug'))
    division = models.CharField(
        max_length=20,
        choices=DivisionChoices.choices,
        default=DivisionChoices.HIR_MEDIA,
        db_index=True,
        verbose_name=_('Division')
    )

    client_en = models.CharField(max_length=150, blank=True, verbose_name=_('Client / Partner (English)'))
    client_so = models.CharField(max_length=150, blank=True, verbose_name=_('Client / Partner (Somali)'))

    category_en = models.CharField(max_length=100, blank=True, verbose_name=_('Category / Tag (English)'))
    category_so = models.CharField(max_length=100, blank=True, verbose_name=_('Category / Tag (Somali)'))

    summary_en = models.TextField(verbose_name=_('Short Summary (English)'))
    summary_so = models.TextField(blank=True, verbose_name=_('Short Summary (Somali)'))

    description_en = models.TextField(blank=True, verbose_name=_('Full Description (English)'))
    description_so = models.TextField(blank=True, verbose_name=_('Full Description (Somali)'))

    cover_image = models.ImageField(upload_to='projects/covers/', verbose_name=_('Cover Image'))
    video_url = models.URLField(blank=True, help_text=_('YouTube or Vimeo embed link (e.g. for documentary / commercial reel).'))

    is_featured = models.BooleanField(default=False, db_index=True, verbose_name=_('Feature on Homepage'))
    completion_date = models.DateField(blank=True, null=True, verbose_name=_('Completion Date'))

    # SEO Metadata
    seo_title_en = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (English)'))
    seo_title_so = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (Somali)'))
    seo_description_en = models.TextField(blank=True, verbose_name=_('SEO Description (English)'))
    seo_description_so = models.TextField(blank=True, verbose_name=_('SEO Description (Somali)'))

    class Meta:
        verbose_name = _('Project')
        verbose_name_plural = _('Projects')
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.get_division_display()}] {self.title_en}"


class ProjectMedia(TimeStampedModel, BilingualModelMixin):
    """Additional photo or video gallery asset attached to a project."""
    class MediaType(models.TextChoices):
        IMAGE = 'image', _('Photograph')
        VIDEO = 'video', _('Video Link')

    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='media_items')
    media_type = models.CharField(max_length=10, choices=MediaType.choices, default=MediaType.IMAGE)
    image = models.ImageField(upload_to='projects/gallery/', blank=True, null=True)
    video_url = models.URLField(blank=True)
    caption_en = models.CharField(max_length=255, blank=True, verbose_name=_('Caption (English)'))
    caption_so = models.CharField(max_length=255, blank=True, verbose_name=_('Caption (Somali)'))
    display_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        verbose_name = _('Project Media Item')
        verbose_name_plural = _('Project Media Items')
        ordering = ['display_order', 'id']


class NewsArticle(PublishableModel, BilingualModelMixin):
    """
    Editorial article or insight.
    Has an individual public detail page (/news/[slug]).
    """
    title_en = models.CharField(max_length=250, verbose_name=_('Article Title (English)'))
    title_so = models.CharField(max_length=250, blank=True, verbose_name=_('Article Title (Somali)'))

    slug = models.SlugField(max_length=250, unique=True, db_index=True, verbose_name=_('URL Slug'))
    division = models.CharField(
        max_length=20,
        choices=DivisionChoices.choices,
        default=DivisionChoices.BOTH,
        db_index=True,
        verbose_name=_('Division / Focus')
    )

    category_en = models.CharField(max_length=100, default='Insights', verbose_name=_('Category (English)'))
    category_so = models.CharField(max_length=100, default='Fikradaha', verbose_name=_('Category (Somali)'))

    excerpt_en = models.TextField(verbose_name=_('Excerpt / Summary (English)'))
    excerpt_so = models.TextField(blank=True, verbose_name=_('Excerpt / Summary (Somali)'))

    content_en = models.TextField(verbose_name=_('Article Body (English)'))
    content_so = models.TextField(blank=True, verbose_name=_('Article Body (Somali)'))

    featured_image = models.ImageField(upload_to='news/featured/', verbose_name=_('Featured Image'))
    author_name = models.CharField(max_length=120, blank=True, default='HIR Editorial Team')
    reading_time_minutes = models.PositiveIntegerField(default=3, verbose_name=_('Read Time (minutes)'))
    is_featured = models.BooleanField(default=False, db_index=True, verbose_name=_('Featured on Homepage'))

    # SEO Metadata
    seo_title_en = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (English)'))
    seo_title_so = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (Somali)'))
    seo_description_en = models.TextField(blank=True, verbose_name=_('SEO Description (English)'))
    seo_description_so = models.TextField(blank=True, verbose_name=_('SEO Description (Somali)'))

    class Meta:
        verbose_name = _('News & Insights Article')
        verbose_name_plural = _('News & Insights Articles')
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return self.title_en


class EventQuerySet(PublishableQuerySet):
    """Custom queryset for separating upcoming and completed events."""
    def upcoming(self):
        now = timezone.now()
        return self.filter(
            is_completed_override=False
        ).filter(
            models.Q(end_datetime__gte=now) | (models.Q(end_datetime__isnull=True) & models.Q(start_datetime__gte=now))
        ).order_by('start_datetime')

    def completed(self):
        now = timezone.now()
        return self.filter(
            models.Q(is_completed_override=True) |
            (models.Q(end_datetime__isnull=False) & models.Q(end_datetime__lt=now)) |
            (models.Q(end_datetime__isnull=True) & models.Q(start_datetime__lt=now))
        ).order_by('-start_datetime')


class EventManager(PublishableManager):
    def get_queryset(self):
        return EventQuerySet(self.model, using=self._db)

    def upcoming(self):
        return self.get_queryset().upcoming()

    def completed(self):
        return self.get_queryset().completed()


class Event(PublishableModel, BilingualModelMixin):
    """
    Event item distinguishing upcoming and completed events.
    Has an individual public detail page (/events/[slug]).
    """
    title_en = models.CharField(max_length=250, verbose_name=_('Event Title (English)'))
    title_so = models.CharField(max_length=250, blank=True, verbose_name=_('Event Title (Somali)'))

    slug = models.SlugField(max_length=250, unique=True, db_index=True, verbose_name=_('URL Slug'))
    division = models.CharField(
        max_length=20,
        choices=DivisionChoices.choices,
        default=DivisionChoices.BOTH,
        db_index=True,
        verbose_name=_('Division')
    )

    category_en = models.CharField(max_length=100, default='Community & Training', verbose_name=_('Category (English)'))
    category_so = models.CharField(max_length=100, default='Tababarada & Bulshada', verbose_name=_('Category (Somali)'))

    start_datetime = models.DateTimeField(db_index=True, verbose_name=_('Start Date & Time'))
    end_datetime = models.DateTimeField(blank=True, null=True, verbose_name=_('End Date & Time'))

    location_en = models.CharField(max_length=255, default='Hargeisa, Somaliland', verbose_name=_('Location (English)'))
    location_so = models.CharField(max_length=255, default='Hargeysa, Somaliland', verbose_name=_('Location (Somali)'))

    summary_en = models.TextField(verbose_name=_('Summary (English)'))
    summary_so = models.TextField(blank=True, verbose_name=_('Summary (Somali)'))

    description_en = models.TextField(blank=True, verbose_name=_('Full Description (English)'))
    description_so = models.TextField(blank=True, verbose_name=_('Full Description (Somali)'))

    agenda_highlights_en = models.TextField(
        blank=True,
        verbose_name=_('Participation & Agenda Highlights (English)'),
        help_text=_('Enter key agenda items, sessions, or participation perks (one item per line).')
    )
    agenda_highlights_so = models.TextField(
        blank=True,
        verbose_name=_('Participation & Agenda Highlights (Somali)'),
        help_text=_('Qodobada ajandaha ama faa\'iidooyinka ka qaybgalka (hal qodob xariiq kasta).')
    )

    banner_image = models.ImageField(upload_to='events/banners/', verbose_name=_('Event Banner Image'))
    is_completed_override = models.BooleanField(
        default=False,
        db_index=True,
        verbose_name=_('Mark Completed (Manual Override)'),
        help_text=_('Check to force-mark this event as completed regardless of dates.')
    )

    # SEO Metadata
    seo_title_en = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (English)'))
    seo_title_so = models.CharField(max_length=150, blank=True, verbose_name=_('SEO Title (Somali)'))
    seo_description_en = models.TextField(blank=True, verbose_name=_('SEO Description (English)'))
    seo_description_so = models.TextField(blank=True, verbose_name=_('SEO Description (Somali)'))

    objects = EventManager()

    class Meta:
        verbose_name = _('Event')
        verbose_name_plural = _('Events')
        ordering = ['start_datetime']

    def __str__(self):
        return f"{self.title_en} ({self.start_datetime.strftime('%Y-%m-%d')})"

    @property
    def is_completed(self) -> bool:
        if self.is_completed_override:
            return True
        now = timezone.now()
        if self.end_datetime:
            return self.end_datetime < now
        return self.start_datetime < now


class GalleryCategory(TimeStampedModel, BilingualModelMixin):
    """
    Album & Category grouping photographs and video productions in the Gallery.
    Can be associated directly with a flagship Event (e.g. Governance Event, Tech Summit).
    """
    name_en = models.CharField(max_length=150, verbose_name=_('Album / Category Name (English)'))
    name_so = models.CharField(max_length=150, blank=True, verbose_name=_('Album / Category Name (Somali)'))
    slug = models.SlugField(max_length=150, unique=True)

    cover_image = models.ImageField(upload_to='gallery/covers/', blank=True, null=True, verbose_name=_('Album Cover Image'))
    description_en = models.TextField(blank=True, verbose_name=_('Album Description (English)'))
    description_so = models.TextField(blank=True, verbose_name=_('Album Description (Somali)'))

    event = models.ForeignKey(
        'content.Event',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='gallery_albums',
        verbose_name=_('Associated Event (Optional)'),
        help_text=_('Associate this photo album directly with an event (e.g. Governance, Summit).')
    )
    event_date = models.DateField(blank=True, null=True, verbose_name=_('Event / Album Date'))
    is_featured = models.BooleanField(default=False, db_index=True, verbose_name=_('Featured Album'))
    display_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        verbose_name = _('Gallery Album / Category')
        verbose_name_plural = _('Gallery Albums & Categories')
        ordering = ['display_order', 'name_en']

    def __str__(self):
        return f"{self.name_en} ({self.items.count()} items)"

    @property
    def item_count(self) -> int:
        return self.items.filter(is_published=True).count()


class GalleryItem(TimeStampedModel, BilingualModelMixin):
    """Photograph or video showcase item in the Gallery section."""
    class MediaType(models.TextChoices):
        PHOTO = 'photo', _('Photograph')
        VIDEO = 'video', _('Video Production')

    category = models.ForeignKey(GalleryCategory, on_delete=models.CASCADE, related_name='items')
    media_type = models.CharField(max_length=10, choices=MediaType.choices, default=MediaType.PHOTO)

    title_en = models.CharField(max_length=200, verbose_name=_('Title (English)'))
    title_so = models.CharField(max_length=200, blank=True, verbose_name=_('Title (Somali)'))

    description_en = models.TextField(blank=True, verbose_name=_('Description (English)'))
    description_so = models.TextField(blank=True, verbose_name=_('Description (Somali)'))

    alt_text_en = models.CharField(max_length=255, blank=True, verbose_name=_('Accessibility Alt Text (English)'))
    alt_text_so = models.CharField(max_length=255, blank=True, verbose_name=_('Accessibility Alt Text (Somali)'))

    image = models.ImageField(upload_to='gallery/', blank=True, null=True, verbose_name=_('Photograph / Video Thumbnail'))
    video_url = models.URLField(blank=True, help_text=_('YouTube or Vimeo link if this is a video.'))
    video_duration = models.CharField(max_length=20, blank=True, help_text=_('e.g. 03:45'))

    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_published = models.BooleanField(default=True, db_index=True, verbose_name=_('Published'))

    class Meta:
        verbose_name = _('Gallery Item')
        verbose_name_plural = _('Gallery Items')
        ordering = ['display_order', '-created_at']

    def __str__(self):
        return f"[{self.get_media_type_display()}] {self.title_en}"


class TeamMember(TimeStampedModel, BilingualModelMixin):
    """Team member profile displayed in the Our Team section."""
    name = models.CharField(max_length=150, verbose_name=_('Full Name'))
    position_en = models.CharField(max_length=150, verbose_name=_('Position (English)'))
    position_so = models.CharField(max_length=150, blank=True, verbose_name=_('Position (Somali)'))

    division = models.CharField(
        max_length=20,
        choices=DivisionChoices.choices,
        default=DivisionChoices.BOTH,
        verbose_name=_('Division')
    )

    bio_en = models.TextField(blank=True, verbose_name=_('Biography (English)'))
    bio_so = models.TextField(blank=True, verbose_name=_('Biography (Somali)'))

    photo = models.ImageField(upload_to='team/', verbose_name=_('Profile Photo'))
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_published = models.BooleanField(default=True, db_index=True, verbose_name=_('Published'))

    class Meta:
        verbose_name = _('Team Member')
        verbose_name_plural = _('Team Members')
        ordering = ['display_order', 'name']

    def __str__(self):
        return f"{self.name} - {self.position_en}"


class Partner(TimeStampedModel, BilingualModelMixin):
    """Partner organization displayed in the Partners section."""
    name = models.CharField(max_length=150, verbose_name=_('Organization Name'))
    category_en = models.CharField(max_length=100, default='Strategic Partner', verbose_name=_('Category / Sector (English)'))
    category_so = models.CharField(max_length=100, default='Bahwadaagta Istiraatiijiga ah', blank=True, verbose_name=_('Category / Sector (Somali)'))
    logo = models.ImageField(upload_to='partners/', verbose_name=_('Partner Logo'))
    website_url = models.URLField(blank=True, verbose_name=_('Website Link'))

    description_en = models.TextField(blank=True, verbose_name=_('Description (English)'))
    description_so = models.TextField(blank=True, verbose_name=_('Description (Somali)'))

    alt_text_en = models.CharField(max_length=255, blank=True, verbose_name=_('Accessibility Alt Text (English)'))
    alt_text_so = models.CharField(max_length=255, blank=True, verbose_name=_('Accessibility Alt Text (Somali)'))

    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_featured = models.BooleanField(default=True, db_index=True, verbose_name=_('Feature on Homepage Strip'))
    is_published = models.BooleanField(default=True, db_index=True, verbose_name=_('Published'))

    class Meta:
        verbose_name = _('Partner Organization')
        verbose_name_plural = _('Partner Organizations')
        ordering = ['display_order', 'name']

    def __str__(self):
        return f"{self.name} ({self.category_en})"
