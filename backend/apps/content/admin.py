from django.contrib import admin
from django.utils.translation import gettext_lazy as _
from django.utils.html import format_html
from apps.core.admin_site import hir_admin_site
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


# Reusable Admin Actions for 3-State Publishing Lifecycle
@admin.action(description=_('Publish selected items'))
def make_published(modeladmin, request, queryset):
    for obj in queryset:
        if hasattr(obj, 'publish'):
            obj.publish()


@admin.action(description=_('Unpublish selected items'))
def make_unpublished(modeladmin, request, queryset):
    for obj in queryset:
        if hasattr(obj, 'unpublish'):
            obj.unpublish()


class ProjectMediaInline(admin.TabularInline):
    model = ProjectMedia
    extra = 1
    fields = ['media_type', 'image', 'video_url', 'caption_en', 'caption_so', 'display_order']


class PageAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'slug', 'status', 'published_at', 'updated_at']
    list_filter = ['status']
    search_fields = ['title_en', 'title_so', 'headline_en', 'description_en']
    readonly_fields = ['slug', 'published_at', 'updated_at']
    actions = [make_published, make_unpublished]

    fieldsets = [
        (_('Page Identification & Status'), {
            'fields': ['slug', 'status', 'published_at'],
        }),
        (_('English Narrative Content'), {
            'fields': ['title_en', 'subtitle_en', 'headline_en', 'description_en', 'content_en'],
        }),
        (_('Somali Narrative Content'), {
            'fields': ['title_so', 'subtitle_so', 'headline_so', 'description_so', 'content_so'],
            'classes': ['collapse'],
        }),
        (_('Imagery & Media'), {
            'fields': ['hero_image'],
        }),
        (_('Search Engine Optimization (SEO)'), {
            'fields': ['seo_title_en', 'seo_title_so', 'seo_description_en', 'seo_description_so'],
            'classes': ['collapse'],
        }),
    ]

    def has_add_permission(self, request):
        # Section 3.3.6: Fixed website sections cannot be arbitrarily created by editors
        return False

    def has_delete_permission(self, request, obj=None):
        # Section 3.3.6: Fixed website sections cannot be deleted by editors
        return False


class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'division', 'status', 'is_featured', 'created_at']
    list_filter = ['status', 'division', 'is_featured', 'created_at']
    search_fields = ['title_en', 'title_so', 'client_en', 'summary_en']
    prepopulated_fields = {'slug': ('title_en',)}
    inlines = [ProjectMediaInline]
    actions = [make_published, make_unpublished]

    fieldsets = [
        (_('Project Classification & Publishing'), {
            'fields': ['division', 'slug', 'status', 'published_at', 'is_featured', 'completion_date'],
        }),
        (_('English Content'), {
            'fields': ['title_en', 'client_en', 'category_en', 'summary_en', 'description_en'],
        }),
        (_('Somali Content'), {
            'fields': ['title_so', 'client_so', 'category_so', 'summary_so', 'description_so'],
            'classes': ['collapse'],
        }),
        (_('Cover Image & Showreel'), {
            'fields': ['cover_image', 'video_url'],
        }),
        (_('SEO Metadata'), {
            'fields': ['seo_title_en', 'seo_title_so', 'seo_description_en', 'seo_description_so'],
            'classes': ['collapse'],
        }),
    ]


class NewsArticleAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'division', 'category_en', 'status', 'is_featured', 'published_at']
    list_filter = ['status', 'division', 'category_en', 'is_featured', 'published_at']
    search_fields = ['title_en', 'title_so', 'excerpt_en', 'author_name']
    prepopulated_fields = {'slug': ('title_en',)}
    actions = [make_published, make_unpublished]

    fieldsets = [
        (_('Article Publishing & Metadata'), {
            'fields': ['division', 'slug', 'status', 'published_at', 'category_en', 'category_so', 'author_name', 'reading_time_minutes', 'is_featured'],
        }),
        (_('English Article Content'), {
            'fields': ['title_en', 'excerpt_en', 'content_en'],
        }),
        (_('Somali Article Content'), {
            'fields': ['title_so', 'excerpt_so', 'content_so'],
            'classes': ['collapse'],
        }),
        (_('Media Asset'), {
            'fields': ['featured_image'],
        }),
        (_('SEO Metadata'), {
            'fields': ['seo_title_en', 'seo_title_so', 'seo_description_en', 'seo_description_so'],
            'classes': ['collapse'],
        }),
    ]


class EventAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'division', 'start_datetime', 'status', 'is_completed_badge']
    list_filter = ['status', 'division', 'is_completed_override', 'start_datetime']
    search_fields = ['title_en', 'title_so', 'location_en']
    prepopulated_fields = {'slug': ('title_en',)}
    actions = [make_published, make_unpublished]

    fieldsets = [
        (_('Event Logistics & Schedule'), {
            'fields': ['division', 'slug', 'status', 'published_at', 'start_datetime', 'end_datetime', 'is_completed_override'],
        }),
        (_('Location'), {
            'fields': ['location_en', 'location_so'],
        }),
        (_('English Information'), {
            'fields': ['title_en', 'category_en', 'summary_en', 'description_en', 'agenda_highlights_en'],
        }),
        (_('Somali Information'), {
            'fields': ['title_so', 'category_so', 'summary_so', 'description_so', 'agenda_highlights_so'],
            'classes': ['collapse'],
        }),
        (_('Event Banner'), {
            'fields': ['banner_image'],
        }),
        (_('SEO Metadata'), {
            'fields': ['seo_title_en', 'seo_title_so', 'seo_description_en', 'seo_description_so'],
            'classes': ['collapse'],
        }),
    ]

    @admin.display(description=_('Timing Status'))
    def is_completed_badge(self, obj):
        if obj.is_completed:
            return format_html('<span style="color: #716A64; font-weight: bold;">● Completed</span>')
        return format_html('<span style="color: #B99560; font-weight: bold;">● Upcoming</span>')


class GalleryItemInline(admin.TabularInline):
    model = GalleryItem
    extra = 5
    fields = ['image', 'title_en', 'media_type', 'display_order', 'is_published']


class GalleryCategoryAdmin(admin.ModelAdmin):
    list_display = ['name_en', 'event', 'item_count_badge', 'event_date', 'is_featured', 'display_order']
    list_filter = ['event', 'is_featured']
    search_fields = ['name_en', 'name_so', 'description_en']
    prepopulated_fields = {'slug': ('name_en',)}
    ordering = ['display_order', 'name_en']
    inlines = [GalleryItemInline]

    fieldsets = [
        (_('Album Identification & Association'), {
            'fields': ['name_en', 'name_so', 'slug', 'event', 'event_date', 'is_featured', 'display_order'],
        }),
        (_('Cover Image & Description'), {
            'fields': ['cover_image', 'description_en', 'description_so'],
        }),
    ]

    @admin.display(description=_('Photos & Media Count'))
    def item_count_badge(self, obj):
        count = obj.items.count()
        return format_html('<span style="background: #FAF8F5; border: 1px solid #E5D5C5; padding: 2px 8px; border-radius: 4px; font-weight: bold; color: #512117;">{} items</span>', count)


class GalleryItemAdmin(admin.ModelAdmin):
    list_display = ['title_en', 'category', 'media_type', 'display_order', 'is_published']
    list_filter = ['category', 'media_type', 'is_published']
    search_fields = ['title_en', 'title_so', 'description_en']
    ordering = ['display_order', '-created_at']

    fieldsets = [
        (_('Categorization & Visibility'), {
            'fields': ['category', 'media_type', 'is_published', 'display_order'],
        }),
        (_('English Details'), {
            'fields': ['title_en', 'description_en', 'alt_text_en'],
        }),
        (_('Somali Details'), {
            'fields': ['title_so', 'description_so', 'alt_text_so'],
            'classes': ['collapse'],
        }),
        (_('Media Source'), {
            'fields': ['image', 'video_url', 'video_duration'],
        }),
    ]


class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ['name', 'position_en', 'division', 'display_order', 'is_published']
    list_filter = ['division', 'is_published']
    search_fields = ['name', 'position_en', 'position_so', 'bio_en']
    ordering = ['display_order', 'name']
    actions = [make_published, make_unpublished]

    fieldsets = [
        (_('Identity & Role'), {
            'fields': ['name', 'division', 'position_en', 'position_so', 'photo', 'display_order', 'is_published'],
        }),
        (_('Biographical Notes'), {
            'fields': ['bio_en', 'bio_so'],
        }),
    ]


class PartnerAdmin(admin.ModelAdmin):
    list_display = ['name', 'category_en', 'website_url', 'is_featured', 'display_order', 'is_published']
    list_filter = ['is_published', 'is_featured', 'category_en']
    search_fields = ['name', 'description_en', 'category_en']
    ordering = ['display_order', 'name']
    actions = [make_published, make_unpublished]

    fieldsets = [
        (_('Partner Profile'), {
            'fields': ['name', 'category_en', 'category_so', 'logo', 'website_url', 'is_featured', 'display_order', 'is_published'],
        }),
        (_('Bilingual Descriptions & Accessibility'), {
            'fields': ['description_en', 'description_so', 'alt_text_en', 'alt_text_so'],
        }),
    ]


# Register to both default admin and customized HIRAdminSite
for site in (admin.site, hir_admin_site):
    site.register(Page, PageAdmin)
    site.register(Project, ProjectAdmin)
    site.register(NewsArticle, NewsArticleAdmin)
    site.register(Event, EventAdmin)
    site.register(GalleryCategory, GalleryCategoryAdmin)
    site.register(GalleryItem, GalleryItemAdmin)
    site.register(TeamMember, TeamMemberAdmin)
    site.register(Partner, PartnerAdmin)
