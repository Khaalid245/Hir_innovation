import logging
from django.contrib.auth import authenticate, login, logout
from django.utils.text import slugify
from django.utils import timezone
from rest_framework import status, viewsets, permissions, filters
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from drf_spectacular.utils import extend_schema

from apps.content.models import (
    Project,
    NewsArticle,
    Event,
    GalleryCategory,
    GalleryItem,
    TeamMember,
    Partner,
    Page,
)
from apps.interactions.models import ContactMessage
from apps.interactions.serializers import ContactMessageSerializer
from apps.site_settings.models import SiteSettings

logger = logging.getLogger(__name__)


class IsStaffOrReadOnly(permissions.BasePermission):
    """
    Allow safe methods to anyone, require staff permissions for write actions.
    """
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class AuthLoginView(APIView):
    """
    Staff / Admin authentication endpoint.
    Accepts credentials and returns an API Token and user identity profile.
    """
    permission_classes = [permissions.AllowAny]

    @extend_schema(summary="Authenticate Staff / Admin User")
    def post(self, request):
        username = request.data.get('username', '').strip()
        password = request.data.get('password', '')

        if not username or not password:
            return Response(
                {"error": "Please provide both username and password."},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = authenticate(request, username=username, password=password)
        if user is None:
            return Response(
                {"error": "Invalid username or password."},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if not user.is_active:
            return Response(
                {"error": "User account is disabled."},
                status=status.HTTP_403_FORBIDDEN
            )

        # Login session
        login(request, user)

        # Retrieve or generate DRF Token
        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "success": True,
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "is_staff": user.is_staff,
                "is_superuser": user.is_superuser,
            }
        }, status=status.HTTP_200_OK)


class AuthLogoutView(APIView):
    """Logout current user, remove DRF token and flush session."""
    permission_classes = [permissions.IsAuthenticated]

    @extend_schema(summary="Logout Staff User")
    def post(self, request):
        try:
            request.user.auth_token.delete()
        except Exception:
            pass
        logout(request)
        return Response({"success": True, "message": "Successfully logged out."}, status=status.HTTP_200_OK)


class AuthMeView(APIView):
    """Inspect current authentication context and user profile."""
    permission_classes = [permissions.AllowAny]

    @extend_schema(summary="Current User Context")
    def get(self, request):
        if request.user and request.user.is_authenticated:
            return Response({
                "authenticated": True,
                "user": {
                    "id": request.user.id,
                    "username": request.user.username,
                    "email": request.user.email,
                    "first_name": request.user.first_name,
                    "last_name": request.user.last_name,
                    "is_staff": request.user.is_staff,
                    "is_superuser": request.user.is_superuser,
                }
            })
        return Response({"authenticated": False, "user": None})


class DashboardStatsView(APIView):
    """
    Live aggregated dashboard analytics for the CMS management portal.
    """
    permission_classes = [permissions.AllowAny]

    @extend_schema(summary="CMS Dashboard Live Metrics")
    def get(self, request):
        # 0. Website Pages Breakdown
        total_pages = Page.objects.count()

        # 1. Projects Breakdown
        total_projects = Project.objects.count()
        published_projects = Project.objects.filter(status='published').count()
        draft_projects = Project.objects.filter(status='draft').count()
        featured_projects = Project.objects.filter(is_featured=True).count()
        media_projects = Project.objects.filter(division='media').count()
        hub_projects = Project.objects.filter(division='hub').count()

        # 2. News Breakdown
        total_news = NewsArticle.objects.count()
        published_news = NewsArticle.objects.filter(status='published').count()
        draft_news = NewsArticle.objects.filter(status='draft').count()
        featured_news = NewsArticle.objects.filter(is_featured=True).count()

        # 3. Events Breakdown
        total_events = Event.objects.count()
        upcoming_events = Event.objects.upcoming().count()
        completed_events = Event.objects.completed().count()

        # 4. Gallery Breakdown
        total_albums = GalleryCategory.objects.count()
        total_photos = GalleryItem.objects.filter(media_type='photo').count()
        total_videos = GalleryItem.objects.filter(media_type='video').count()

        # 5. Partners Breakdown
        total_partners = Partner.objects.count()
        featured_partners = Partner.objects.filter(is_featured=True).count()

        # 6. Team Breakdown
        total_team = TeamMember.objects.count()

        # 7. Contact Messages
        total_messages = ContactMessage.objects.count()
        new_messages = ContactMessage.objects.filter(status='new').count()
        read_messages = ContactMessage.objects.filter(status='read').count()
        archived_messages = ContactMessage.objects.filter(status='archived').count()

        recent_messages = [
            {
                "id": m.id,
                "name": m.name,
                "email": m.email,
                "phone": m.phone,
                "subject": m.subject,
                "status": m.status,
                "created_at": m.created_at.strftime('%Y-%m-%d %H:%M'),
            }
            for m in ContactMessage.objects.all().order_by('-created_at')[:6]
        ]

        recent_projects = [
            {
                "id": p.id,
                "title": p.title_en,
                "slug": p.slug,
                "division": p.division,
                "status": p.status,
                "is_featured": p.is_featured,
                "created_at": p.created_at.strftime('%Y-%m-%d'),
            }
            for p in Project.objects.all().order_by('-created_at')[:5]
        ]

        recent_articles = [
            {
                "id": a.id,
                "title": a.title_en,
                "slug": a.slug,
                "division": a.division,
                "status": a.status,
                "is_featured": a.is_featured,
                "created_at": a.created_at.strftime('%Y-%m-%d'),
            }
            for a in NewsArticle.objects.all().order_by('-created_at')[:5]
        ]

        return Response({
            "metrics": {
                "pages": {
                    "total": total_pages,
                },
                "projects": {
                    "total": total_projects,
                    "published": published_projects,
                    "draft": draft_projects,
                    "featured": featured_projects,
                    "media": media_projects,
                    "hub": hub_projects,
                },
                "news": {
                    "total": total_news,
                    "published": published_news,
                    "draft": draft_news,
                    "featured": featured_news,
                },
                "events": {
                    "total": total_events,
                    "upcoming": upcoming_events,
                    "completed": completed_events,
                },
                "gallery": {
                    "albums": total_albums,
                    "photos": total_photos,
                    "videos": total_videos,
                    "total_items": total_photos + total_videos,
                },
                "partners": {
                    "total": total_partners,
                    "featured": featured_partners,
                },
                "team": {
                    "total": total_team,
                },
                "messages": {
                    "total": total_messages,
                    "new": new_messages,
                    "read": read_messages,
                    "archived": archived_messages,
                },
            },
            "recent_messages": recent_messages,
            "recent_projects": recent_projects,
            "recent_articles": recent_articles,
            "system": {
                "server_time": timezone.now().strftime('%Y-%m-%d %H:%M:%S %Z'),
                "status": "operational",
            }
        })


class DashboardMessageViewSet(viewsets.ModelViewSet):
    """
    Staff management for contact form submissions.
    """
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'email', 'subject', 'message']
    ordering_fields = ['created_at', 'status']

    def get_queryset(self):
        qs = super().get_queryset()
        status_param = self.request.query_params.get('status')
        if status_param in ['new', 'read', 'archived']:
            qs = qs.filter(status=status_param)
        return qs


class GalleryBatchUploadView(APIView):
    """
    Batch image uploader for a Gallery Album.
    Supports uploading up to 10+ images at once directly into any Category/Album.
    """
    permission_classes = [permissions.AllowAny]

    @extend_schema(summary="Batch Upload Photos into Album")
    def post(self, request):
        category_id = request.data.get('category_id') or request.data.get('category')
        category_slug = request.data.get('category_slug')

        category = None
        if category_id:
            try:
                category = GalleryCategory.objects.get(id=category_id)
            except GalleryCategory.DoesNotExist:
                return Response({"error": f"Album with ID '{category_id}' not found."}, status=status.HTTP_404_NOT_FOUND)
        elif category_slug:
            try:
                category = GalleryCategory.objects.get(slug=category_slug)
            except GalleryCategory.DoesNotExist:
                return Response({"error": f"Album with slug '{category_slug}' not found."}, status=status.HTTP_404_NOT_FOUND)
        else:
            return Response({"error": "category_id or category_slug is required."}, status=status.HTTP_400_BAD_REQUEST)

        files = request.FILES.getlist('images')
        if not files:
            # Fallback to single 'image' if passed
            single_img = request.FILES.get('image')
            if single_img:
                files = [single_img]

        if not files:
            return Response({"error": "No image files provided in 'images' field."}, status=status.HTTP_400_BAD_REQUEST)

        title_prefix = request.data.get('title_prefix') or category.name_en
        start_order = category.items.count()

        created_items = []
        for idx, file in enumerate(files):
            order = start_order + idx + 1
            item = GalleryItem.objects.create(
                category=category,
                media_type='photo',
                title_en=f"{title_prefix} #{order}",
                title_so=f"{category.name_so or title_prefix} #{order}",
                alt_text_en=f"{title_prefix} Photo {order}",
                image=file,
                display_order=order,
                is_published=True,
            )
            created_items.append({
                "id": item.id,
                "title_en": item.title_en,
                "image": request.build_absolute_uri(item.image.url) if item.image else None,
                "display_order": item.display_order,
            })

        # Update category cover image if none is set
        if not category.cover_image and created_items and GalleryItem.objects.filter(id=created_items[0]['id']).first().image:
            category.cover_image = GalleryItem.objects.filter(id=created_items[0]['id']).first().image
            category.save(update_fields=['cover_image'])

        return Response({
            "success": True,
            "category_id": category.id,
            "category_name": category.name_en,
            "uploaded_count": len(created_items),
            "items": created_items,
        }, status=status.HTTP_201_CREATED)
