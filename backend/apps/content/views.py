from django.utils.text import slugify
from django.db.models import Case, When, Value, IntegerField
from rest_framework import viewsets, filters, permissions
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


def auto_unique_slug(model_cls, base_text, instance_pk=None):
    base_slug = slugify(base_text) or 'item'
    slug = base_slug
    counter = 1
    qs = model_cls.objects.all()
    if instance_pk:
        qs = qs.exclude(pk=instance_pk)
    while qs.filter(slug=slug).exists():
        counter += 1
        slug = f"{base_slug}-{counter}"
    return slug


CANONICAL_PAGE_ORDER = [
    When(slug=s, then=Value(i))
    for i, s in enumerate([
        'home', 'about', 'media', 'hub', 'projects',
        'news', 'events', 'gallery', 'team', 'partners', 'contact'
    ])
]


class PageViewSet(viewsets.ModelViewSet):
    """
    API endpoint to retrieve and manage published website sections.
    Lookup by slug (e.g. /api/v1/pages/about/).
    Orders by canonical institutional site hierarchy by default.
    """
    lookup_field = 'slug'
    serializer_class = PageSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title_en', 'title_so', 'headline_en', 'headline_so', 'subtitle_en', 'slug']
    ordering_fields = ['slug', 'title_en', 'updated_at', 'published_at']

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        base_qs = Page.objects.all() if (manage or self.action in ['update', 'partial_update', 'destroy']) else Page.objects.published()

        # If explicit ordering is provided, defer to DRF filter backend
        if self.request and self.request.query_params.get('ordering'):
            return base_qs

        # Otherwise preserve the canonical institutional hierarchy
        return base_qs.annotate(
            hierarchy_rank=Case(*CANONICAL_PAGE_ORDER, default=Value(99), output_field=IntegerField())
        ).order_by('hierarchy_rank')


class ProjectViewSet(viewsets.ModelViewSet):
    """
    API endpoint for HIR projects.
    Supports division filtering (?division=media or ?division=hub), management view (?manage=1), and full CRUD.
    """
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division', 'is_featured', 'status']
    search_fields = ['title_en', 'title_so', 'summary_en', 'summary_so', 'category_en', 'client_en']
    ordering_fields = ['created_at', 'completion_date', 'title_en']
    ordering = ['-is_featured', '-created_at']

    def get_serializer_class(self):
        if self.action in ['retrieve', 'create', 'update', 'partial_update']:
            return ProjectDetailSerializer
        return ProjectListSerializer

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        if manage or self.action in ['update', 'partial_update', 'destroy']:
            return Project.objects.all().prefetch_related('media_items')
        return Project.objects.published().prefetch_related('media_items')

    def perform_create(self, serializer):
        slug = serializer.validated_data.get('slug')
        if not slug:
            title = serializer.validated_data.get('title_en') or 'project'
            slug = auto_unique_slug(Project, title)
            serializer.save(slug=slug)
        else:
            serializer.save()


class NewsArticleViewSet(viewsets.ModelViewSet):
    """
    API endpoint for News & Insights articles with full CRUD support.
    """
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division', 'is_featured', 'status']
    search_fields = ['title_en', 'title_so', 'excerpt_en', 'excerpt_so', 'category_en']
    ordering_fields = ['published_at', 'created_at']
    ordering = ['-published_at', '-created_at']

    def get_serializer_class(self):
        if self.action in ['retrieve', 'create', 'update', 'partial_update']:
            return NewsArticleDetailSerializer
        return NewsArticleListSerializer

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        if manage or self.action in ['update', 'partial_update', 'destroy']:
            return NewsArticle.objects.all()
        return NewsArticle.objects.published()

    def perform_create(self, serializer):
        slug = serializer.validated_data.get('slug')
        if not slug:
            title = serializer.validated_data.get('title_en') or 'news-article'
            slug = auto_unique_slug(NewsArticle, title)
            serializer.save(slug=slug)
        else:
            serializer.save()


class EventViewSet(viewsets.ModelViewSet):
    """
    API endpoint for Events with status filtering (?status=upcoming or completed) and full CRUD.
    """
    lookup_field = 'slug'
    serializer_class = EventSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division']
    search_fields = ['title_en', 'title_so', 'summary_en', 'location_en', 'category_en']
    ordering_fields = ['start_datetime', 'title_en', 'created_at']
    ordering = ['-start_datetime']

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        if manage or self.action in ['update', 'partial_update', 'destroy']:
            return Event.objects.all().order_by('-start_datetime')

        status_param = self.request.query_params.get('status', '').lower() if self.request else ''
        if status_param == 'upcoming':
            return Event.objects.published().upcoming()
        elif status_param == 'completed':
            return Event.objects.published().completed()
        return Event.objects.published().order_by('-start_datetime')

    def perform_create(self, serializer):
        slug = serializer.validated_data.get('slug')
        if not slug:
            title = serializer.validated_data.get('title_en') or 'event'
            slug = auto_unique_slug(Event, title)
            serializer.save(slug=slug)
        else:
            serializer.save()


class GalleryCategoryViewSet(viewsets.ModelViewSet):
    """API endpoint for gallery albums & categories."""
    lookup_field = 'slug'
    serializer_class = GalleryCategorySerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name_en', 'name_so', 'description_en']
    ordering_fields = ['display_order', 'name_en', 'event_date']
    ordering = ['display_order', 'name_en']
    queryset = GalleryCategory.objects.all().order_by('display_order', 'name_en')
    pagination_class = None

    def perform_create(self, serializer):
        slug = serializer.validated_data.get('slug')
        if not slug:
            name = serializer.validated_data.get('name_en') or 'album'
            slug = auto_unique_slug(GalleryCategory, name)
            serializer.save(slug=slug)
        else:
            serializer.save()


class GalleryItemViewSet(viewsets.ModelViewSet):
    """
    API endpoint for photo and video gallery items.
    Filters by ?category=<slug> or ?media_type=photo|video with management mode.
    """
    serializer_class = GalleryItemSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['media_type']
    ordering_fields = ['display_order', 'created_at']
    ordering = ['display_order', '-created_at']

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        if manage or self.action in ['update', 'partial_update', 'destroy']:
            qs = GalleryItem.objects.all().select_related('category')
        else:
            qs = GalleryItem.objects.filter(is_published=True).select_related('category')

        if self.request:
            category_slug = self.request.query_params.get('category')
            category_id = self.request.query_params.get('category_id')
            if category_slug:
                qs = qs.filter(category__slug=category_slug)
            elif category_id:
                qs = qs.filter(category_id=category_id)
        return qs


class TeamMemberViewSet(viewsets.ModelViewSet):
    """API endpoint for team member profiles."""
    serializer_class = TeamMemberSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['division', 'is_published']
    search_fields = ['name', 'position_en', 'position_so', 'bio_en']
    ordering_fields = ['display_order', 'name', 'id']
    ordering = ['display_order', 'name']

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        if manage or self.action in ['update', 'partial_update', 'destroy']:
            return TeamMember.objects.all().order_by('display_order', 'name')
        return TeamMember.objects.filter(is_published=True).order_by('display_order', 'name')


class PartnerViewSet(viewsets.ModelViewSet):
    """API endpoint for institutional partners and logos."""
    serializer_class = PartnerSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['is_featured', 'is_published', 'category_en']
    search_fields = ['name', 'description_en', 'description_so', 'category_en']
    ordering_fields = ['display_order', 'name', 'id']
    ordering = ['display_order', 'name']

    def get_queryset(self):
        manage = self.request.query_params.get('manage') == '1' or self.request.query_params.get('all') == 'true' if self.request else False
        if manage or self.action in ['update', 'partial_update', 'destroy']:
            return Partner.objects.all().order_by('display_order', 'name')
        return Partner.objects.filter(is_published=True).order_by('display_order', 'name')
