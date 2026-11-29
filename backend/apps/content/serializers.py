from rest_framework import serializers
from apps.core.models import PublishableModel
from apps.content.models import (
    Page,
    Project,
    ProjectMedia,
    NewsArticle,
    Event,
    GalleryCategory,
    GalleryItem,
    TeamMember,
    Partner,
)


class PageSerializer(serializers.ModelSerializer):
    """Serializer for public website section pages."""
    class Meta:
        model = Page
        fields = [
            'id',
            'slug',
            'title_en',
            'title_so',
            'subtitle_en',
            'subtitle_so',
            'headline_en',
            'headline_so',
            'description_en',
            'description_so',
            'content_en',
            'content_so',
            'hero_image',
            'seo_title_en',
            'seo_title_so',
            'seo_description_en',
            'seo_description_so',
            'published_at',
            'updated_at',
        ]


class ProjectMediaSerializer(serializers.ModelSerializer):
    """Serializer for project gallery items."""
    class Meta:
        model = ProjectMedia
        fields = [
            'id',
            'media_type',
            'image',
            'video_url',
            'caption_en',
            'caption_so',
            'display_order',
        ]


class ProjectListSerializer(serializers.ModelSerializer):
    """Concise serializer for project catalogs and cards."""
    division_display = serializers.CharField(source='get_division_display', read_only=True)

    class Meta:
        model = Project
        fields = [
            'id',
            'title_en',
            'title_so',
            'slug',
            'division',
            'division_display',
            'client_en',
            'client_so',
            'category_en',
            'category_so',
            'summary_en',
            'summary_so',
            'cover_image',
            'video_url',
            'status',
            'is_featured',
            'completion_date',
            'created_at',
        ]


class ProjectDetailSerializer(serializers.ModelSerializer):
    """Comprehensive serializer for project case study detail pages."""
    division_display = serializers.CharField(source='get_division_display', read_only=True)
    media_items = ProjectMediaSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = [
            'id',
            'title_en',
            'title_so',
            'slug',
            'division',
            'division_display',
            'client_en',
            'client_so',
            'category_en',
            'category_so',
            'summary_en',
            'summary_so',
            'description_en',
            'description_so',
            'cover_image',
            'video_url',
            'status',
            'is_featured',
            'completion_date',
            'media_items',
            'seo_title_en',
            'seo_title_so',
            'seo_description_en',
            'seo_description_so',
            'published_at',
            'created_at',
        ]
        extra_kwargs = {
            'cover_image': {'required': False},
            'slug': {'required': False},
        }


class NewsArticleListSerializer(serializers.ModelSerializer):
    """Concise serializer for news listings and cards."""
    division_display = serializers.CharField(source='get_division_display', read_only=True)

    class Meta:
        model = NewsArticle
        fields = [
            'id',
            'title_en',
            'title_so',
            'slug',
            'division',
            'division_display',
            'category_en',
            'category_so',
            'excerpt_en',
            'excerpt_so',
            'featured_image',
            'author_name',
            'reading_time_minutes',
            'status',
            'is_featured',
            'published_at',
            'created_at',
        ]


class NewsArticleDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for news articles."""
    division_display = serializers.CharField(source='get_division_display', read_only=True)

    class Meta:
        model = NewsArticle
        fields = [
            'id',
            'title_en',
            'title_so',
            'slug',
            'division',
            'division_display',
            'category_en',
            'category_so',
            'excerpt_en',
            'excerpt_so',
            'content_en',
            'content_so',
            'featured_image',
            'author_name',
            'reading_time_minutes',
            'status',
            'is_featured',
            'seo_title_en',
            'seo_title_so',
            'seo_description_en',
            'seo_description_so',
            'published_at',
            'created_at',
        ]
        extra_kwargs = {
            'featured_image': {'required': False},
            'slug': {'required': False},
        }


class EventSerializer(serializers.ModelSerializer):
    """Serializer for public events with calculated completion flag."""
    division_display = serializers.CharField(source='get_division_display', read_only=True)
    is_completed = serializers.BooleanField(read_only=True)
    agenda_items_en = serializers.SerializerMethodField()
    agenda_items_so = serializers.SerializerMethodField()
    gallery_albums = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = [
            'id',
            'title_en',
            'title_so',
            'slug',
            'division',
            'division_display',
            'category_en',
            'category_so',
            'start_datetime',
            'end_datetime',
            'location_en',
            'location_so',
            'summary_en',
            'summary_so',
            'description_en',
            'description_so',
            'agenda_highlights_en',
            'agenda_highlights_so',
            'agenda_items_en',
            'agenda_items_so',
            'banner_image',
            'is_completed',
            'is_completed_override',
            'status',
            'gallery_albums',
            'seo_title_en',
            'seo_title_so',
            'seo_description_en',
            'seo_description_so',
            'published_at',
        ]
        extra_kwargs = {
            'banner_image': {'required': False},
            'slug': {'required': False},
        }

    def get_gallery_albums(self, obj):
        return [
            {
                'id': a.id,
                'name_en': a.name_en,
                'slug': a.slug,
                'item_count': a.item_count,
            }
            for a in obj.gallery_albums.all()
        ]

    def get_agenda_items_en(self, obj):
        if not obj.agenda_highlights_en:
            return []
        return [line.strip() for line in obj.agenda_highlights_en.splitlines() if line.strip()]

    def get_agenda_items_so(self, obj):
        if not obj.agenda_highlights_so:
            return []
        return [line.strip() for line in obj.agenda_highlights_so.splitlines() if line.strip()]


class GalleryCategorySerializer(serializers.ModelSerializer):
    """Serializer for gallery albums and categories."""
    item_count = serializers.IntegerField(read_only=True)
    event_id = serializers.IntegerField(source='event.id', read_only=True)
    event_title_en = serializers.CharField(source='event.title_en', read_only=True)
    event_slug = serializers.CharField(source='event.slug', read_only=True)
    preview_images = serializers.SerializerMethodField()

    class Meta:
        model = GalleryCategory
        fields = [
            'id',
            'name_en',
            'name_so',
            'slug',
            'cover_image',
            'description_en',
            'description_so',
            'event',
            'event_id',
            'event_title_en',
            'event_slug',
            'event_date',
            'is_featured',
            'display_order',
            'item_count',
            'preview_images',
        ]
        extra_kwargs = {
            'cover_image': {'required': False},
            'slug': {'required': False},
        }

    def get_preview_images(self, obj):
        request = self.context.get('request')
        items = obj.items.filter(is_published=True).order_by('display_order', '-created_at')[:4]
        urls = []
        for it in items:
            if it.image:
                urls.append(request.build_absolute_uri(it.image.url) if request else it.image.url)
        return urls


class GalleryItemSerializer(serializers.ModelSerializer):
    """Serializer for photo and video items."""
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    category_name_en = serializers.CharField(source='category.name_en', read_only=True)
    category_name_so = serializers.CharField(source='category.name_so', read_only=True)

    class Meta:
        model = GalleryItem
        fields = [
            'id',
            'category',
            'category_slug',
            'category_name_en',
            'category_name_so',
            'media_type',
            'title_en',
            'title_so',
            'description_en',
            'description_so',
            'alt_text_en',
            'alt_text_so',
            'image',
            'video_url',
            'video_duration',
            'display_order',
            'is_published',
            'created_at',
        ]
        extra_kwargs = {
            'image': {'required': False},
        }


class TeamMemberSerializer(serializers.ModelSerializer):
    """Serializer for team member profiles."""
    division_display = serializers.CharField(source='get_division_display', read_only=True)

    class Meta:
        model = TeamMember
        fields = [
            'id',
            'name',
            'position_en',
            'position_so',
            'division',
            'division_display',
            'bio_en',
            'bio_so',
            'photo',
            'display_order',
            'is_published',
        ]
        extra_kwargs = {
            'photo': {'required': False},
        }


class PartnerSerializer(serializers.ModelSerializer):
    """Serializer for partner institutions and logos."""
    class Meta:
        model = Partner
        fields = [
            'id',
            'name',
            'category_en',
            'category_so',
            'logo',
            'website_url',
            'description_en',
            'description_so',
            'alt_text_en',
            'alt_text_so',
            'display_order',
            'is_featured',
            'is_published',
        ]
        extra_kwargs = {
            'logo': {'required': False},
        }
