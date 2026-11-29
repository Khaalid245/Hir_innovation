from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db import connection, models
from django.utils import timezone
from django.conf import settings
from drf_spectacular.utils import extend_schema, OpenApiResponse, OpenApiParameter
from drf_spectacular.types import OpenApiTypes
from apps.content.models import Page, Project, NewsArticle, Event


class HealthCheckView(APIView):
    """
    Health check endpoint reporting application and database runtime status.
    Used by Docker healthchecks, monitoring, and readiness probes.
    """
    authentication_classes = []
    permission_classes = []

    @extend_schema(
        summary="System Health & Database Probe",
        description="Verifies the backend API and database operational status.",
        responses={
            200: OpenApiResponse(description="System is operational and database connected."),
            503: OpenApiResponse(description="Database or backend subsystem unavailable."),
        }
    )
    def get(self, request):
        db_status = "connected"
        http_status = status.HTTP_200_OK

        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1;")
                cursor.fetchone()
        except Exception as e:
            db_status = f"unavailable: {str(e)}"
            http_status = status.HTTP_503_SERVICE_UNAVAILABLE

        payload = {
            "status": "healthy" if http_status == status.HTTP_200_OK else "degraded",
            "database": db_status,
            "timestamp": timezone.now().isoformat(),
            "environment": "development" if settings.DEBUG else "production",
            "version": "1.0.0",
        }
        return Response(payload, status=http_status)


class GlobalSearchView(APIView):
    """
    Global full-text search endpoint (Section 2.4.3).
    Searches across published website sections, projects, news articles, and events
    in both English and Somali text fields.
    """
    authentication_classes = []
    permission_classes = []

    @extend_schema(
        summary="Global Full-Text Search",
        description="Searches published pages, projects, news articles, and events across English and Somali content.",
        parameters=[
            OpenApiParameter(
                name="q",
                description="Search query keyword or phrase",
                required=True,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
        responses={
            200: OpenApiResponse(description="Grouped search results."),
            400: OpenApiResponse(description="Missing query parameter."),
        }
    )
    def get(self, request):
        query = request.query_params.get('q', '').strip()
        if not query or len(query) < 2:
            return Response(
                {
                    "query": query,
                    "total_results": 0,
                    "results_by_type": {
                        "pages": [],
                        "projects": [],
                        "news": [],
                        "events": [],
                    },
                    "results": []
                },
                status=status.HTTP_200_OK
            )

        # 1. Search Published Pages
        page_q = (
            models.Q(title_en__icontains=query) |
            models.Q(title_so__icontains=query) |
            models.Q(headline_en__icontains=query) |
            models.Q(description_en__icontains=query) |
            models.Q(content_en__icontains=query)
        )
        pages = Page.objects.published().filter(page_q)[:10]

        page_results = [
            {
                "id": p.id,
                "type": "page",
                "title_en": p.title_en,
                "title_so": p.title_so,
                "summary_en": p.headline_en or p.description_en[:160],
                "summary_so": p.headline_so or p.description_so[:160],
                "url": f"/{p.slug}" if p.slug != 'home' else "/",
                "slug": p.slug,
            }
            for p in pages
        ]

        # 2. Search Published Projects
        proj_q = (
            models.Q(title_en__icontains=query) |
            models.Q(title_so__icontains=query) |
            models.Q(summary_en__icontains=query) |
            models.Q(summary_so__icontains=query) |
            models.Q(description_en__icontains=query) |
            models.Q(category_en__icontains=query) |
            models.Q(client_en__icontains=query)
        )
        projects = Project.objects.published().filter(proj_q)[:15]

        project_results = [
            {
                "id": pr.id,
                "type": "project",
                "title_en": pr.title_en,
                "title_so": pr.title_so,
                "summary_en": pr.summary_en[:160],
                "summary_so": pr.summary_so[:160] if pr.summary_so else "",
                "division": pr.division,
                "url": f"/projects/{pr.slug}",
                "slug": pr.slug,
            }
            for pr in projects
        ]

        # 3. Search Published News Articles
        news_q = (
            models.Q(title_en__icontains=query) |
            models.Q(title_so__icontains=query) |
            models.Q(excerpt_en__icontains=query) |
            models.Q(excerpt_so__icontains=query) |
            models.Q(content_en__icontains=query) |
            models.Q(category_en__icontains=query)
        )
        articles = NewsArticle.objects.published().filter(news_q)[:15]

        news_results = [
            {
                "id": a.id,
                "type": "news",
                "title_en": a.title_en,
                "title_so": a.title_so,
                "summary_en": a.excerpt_en[:160],
                "summary_so": a.excerpt_so[:160] if a.excerpt_so else "",
                "division": a.division,
                "url": f"/news/{a.slug}",
                "slug": a.slug,
            }
            for a in articles
        ]

        # 4. Search Published Events
        event_q = (
            models.Q(title_en__icontains=query) |
            models.Q(title_so__icontains=query) |
            models.Q(summary_en__icontains=query) |
            models.Q(summary_so__icontains=query) |
            models.Q(description_en__icontains=query) |
            models.Q(location_en__icontains=query)
        )
        events = Event.objects.published().filter(event_q)[:10]

        event_results = [
            {
                "id": ev.id,
                "type": "event",
                "title_en": ev.title_en,
                "title_so": ev.title_so,
                "summary_en": ev.summary_en[:160],
                "summary_so": ev.summary_so[:160] if ev.summary_so else "",
                "start_datetime": ev.start_datetime.isoformat(),
                "is_completed": ev.is_completed,
                "url": f"/events/{ev.slug}",
                "slug": ev.slug,
            }
            for ev in events
        ]

        unified_flat = page_results + project_results + news_results + event_results
        total = len(unified_flat)

        return Response(
            {
                "query": query,
                "total_results": total,
                "results_by_type": {
                    "pages": page_results,
                    "projects": project_results,
                    "news": news_results,
                    "events": event_results,
                },
                "results": unified_flat,
            },
            status=status.HTTP_200_OK
        )
