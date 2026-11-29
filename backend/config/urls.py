from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularRedocView,
    SpectacularSwaggerView,
)
from apps.core.admin_site import hir_admin_site
from apps.core.views import HealthCheckView, GlobalSearchView
from apps.core.dashboard_views import (
    AuthLoginView,
    AuthLogoutView,
    AuthMeView,
    DashboardStatsView,
    DashboardMessageViewSet,
    GalleryBatchUploadView,
)
from apps.content.views import (
    PageViewSet,
    ProjectViewSet,
    NewsArticleViewSet,
    EventViewSet,
    GalleryCategoryViewSet,
    GalleryItemViewSet,
    TeamMemberViewSet,
    PartnerViewSet,
)
from apps.site_settings.views import SiteSettingsView
from apps.interactions.views import (
    ContactMessageCreateView,
    NewsletterSubscribeView,
)

# API v1 Router
router = DefaultRouter()
router.register(r'pages', PageViewSet, basename='page')
router.register(r'projects', ProjectViewSet, basename='project')
router.register(r'news', NewsArticleViewSet, basename='news')
router.register(r'events', EventViewSet, basename='event')
router.register(r'gallery/categories', GalleryCategoryViewSet, basename='gallery-category')
router.register(r'gallery/items', GalleryItemViewSet, basename='gallery-item')
router.register(r'team', TeamMemberViewSet, basename='team')
router.register(r'partners', PartnerViewSet, basename='partner')
router.register(r'dashboard/messages', DashboardMessageViewSet, basename='dashboard-message')

urlpatterns = [
    # Custom Executive Admin Interface
    path('admin/', hir_admin_site.urls),

    # Authentication & Session Probe
    path('api/v1/auth/login/', AuthLoginView.as_view(), name='auth-login'),
    path('api/v1/auth/logout/', AuthLogoutView.as_view(), name='auth-logout'),
    path('api/v1/auth/me/', AuthMeView.as_view(), name='auth-me'),

    # Dashboard Management & Batch Operations
    path('api/v1/dashboard/stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('api/v1/gallery/batch-upload/', GalleryBatchUploadView.as_view(), name='gallery-batch-upload'),

    # Core System Endpoints
    path('api/v1/health/', HealthCheckView.as_view(), name='health-check'),
    path('api/v1/search/', GlobalSearchView.as_view(), name='global-search'),

    # Site Settings & Global Config
    path('api/v1/settings/', SiteSettingsView.as_view(), name='site-settings'),

    # Interactive Submissions
    path('api/v1/contact/', ContactMessageCreateView.as_view(), name='contact-submit'),
    path('api/v1/newsletter/', NewsletterSubscribeView.as_view(), name='newsletter-subscribe'),

    # Rest Framework ViewSets
    path('api/v1/', include(router.urls)),

    # OpenAPI Schema & Interactive Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]

# Serve media and static files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
