from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from apps.content.models import (
    Page,
    Project,
    NewsArticle,
    Event,
    GalleryCategory,
    GalleryItem,
    TeamMember,
    Partner,
)
from apps.content.serializers import (
    PageSerializer,
    ProjectListSerializer,
    ProjectDetailSerializer,
    NewsArticleListSerializer,
    NewsArticleDetailSerializer,
    EventSerializer,
    GalleryCategorySerializer,
    GalleryItemSerializer,
    TeamMemberSerializer,
    PartnerSerializer,
)


class PageViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API endpoint to retrieve published website sections.
    Lookup by slug (e.g. /api/v1/pages/about/).
    """
    queryset = Page.objects.published()
    lookup_field = 'slug'
    serializer_class = PageSerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API endpoint for HIR projects.
    Supports division filtering (?division=media or ?division=hub) and featured flags.
    """
    queryset = Project.objects.published().prefetch_related('media_items')
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division', 'is_featured']
    search_fields = ['title_en', 'title_so', 'summary_en', 'summary_so', 'category_en', 'client_en']
    ordering_fields = ['created_at', 'completion_date', 'title_en']
    ordering = ['-is_featured', '-created_at']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ProjectDetailSerializer
        return ProjectListSerializer


class NewsArticleViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API endpoint for News & Insights articles.
    """
    queryset = NewsArticle.objects.published()
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division', 'is_featured']
    search_fields = ['title_en', 'title_so', 'excerpt_en', 'excerpt_so', 'category_en']
    ordering_fields = ['published_at', 'created_at']
    ordering = ['-published_at', '-created_at']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return NewsArticleDetailSerializer
        return NewsArticleListSerializer


class EventViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API endpoint for Events.
    Query parameter ?status=upcoming or ?status=completed partitions results.
    """
    queryset = Event.objects.published()
    lookup_field = 'slug'
    serializer_class = EventSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division']
    search_fields = ['title_en', 'title_so', 'summary_en', 'location_en', 'category_en']
    ordering_fields = ['start_datetime']

    def get_queryset(self):
        status_param = self.request.query_params.get('status', '').lower() if self.request else ''
        if status_param == 'upcoming':
            return Event.objects.published().upcoming()
        elif status_param == 'completed':
            return Event.objects.published().completed()
        return Event.objects.published().order_by('-start_datetime')


class GalleryCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API endpoint for gallery categories."""
    lookup_field = 'slug'
    serializer_class = GalleryCategorySerializer
    queryset = GalleryCategory.objects.all().order_by('display_order', 'name_en')
    pagination_class = None


class GalleryItemViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API endpoint for photo and video gallery items.
    Filters by ?category=<slug> or ?media_type=photo|video.
    """
    queryset = GalleryItem.objects.filter(is_published=True).select_related('category')
    serializer_class = GalleryItemSerializer
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['media_type']
    ordering_fields = ['display_order', 'created_at']
    ordering = ['display_order', '-created_at']

    def get_queryset(self):
        qs = super().get_queryset()
        if self.request:
            category_slug = self.request.query_params.get('category')
            if category_slug:
                qs = qs.filter(category__slug=category_slug)
        return qs


class TeamMemberViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API endpoint for team member profiles."""
    queryset = TeamMember.objects.filter(is_published=True).order_by('display_order', 'name')
    serializer_class = TeamMemberSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['division']


class PartnerViewSet(viewsets.ReadOnlyModelViewSet):
    """Public API endpoint for institutional partners and logos."""
    queryset = Partner.objects.filter(is_published=True).order_by('display_order', 'name')
    serializer_class = PartnerSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['is_featured', 'category_en']
    search_fields = ['name', 'description_en', 'description_so', 'category_en']
