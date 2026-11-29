from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from drf_spectacular.utils import extend_schema
from apps.site_settings.models import SiteSettings
from apps.site_settings.serializers import SiteSettingsSerializer


class SiteSettingsView(APIView):
    """
    Public API endpoint returning the organization-wide website settings,
    contact details, social links, WhatsApp configuration, and default SEO.
    """
    permission_classes = [permissions.AllowAny]

    @extend_schema(responses={200: SiteSettingsSerializer})
    def get(self, request, *args, **kwargs):
        settings = SiteSettings.get_settings()
        serializer = SiteSettingsSerializer(settings, context={'request': request})
        return Response(serializer.data)
