from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from drf_spectacular.utils import extend_schema
from apps.site_settings.models import SiteSettings
from apps.site_settings.serializers import SiteSettingsSerializer


class SiteSettingsView(APIView):
    """
    Public and management API endpoint returning and updating organization-wide
    website settings, contact details, social links, WhatsApp configuration, and default SEO.
    """
    permission_classes = [permissions.AllowAny]

    @extend_schema(responses={200: SiteSettingsSerializer})
    def get(self, request, *args, **kwargs):
        settings = SiteSettings.get_settings()
        serializer = SiteSettingsSerializer(settings, context={'request': request})
        return Response(serializer.data)

    @extend_schema(responses={200: SiteSettingsSerializer})
    def patch(self, request, *args, **kwargs):
        settings = SiteSettings.get_settings()
        serializer = SiteSettingsSerializer(settings, data=request.data, partial=True, context={'request': request})
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)

    @extend_schema(responses={200: SiteSettingsSerializer})
    def put(self, request, *args, **kwargs):
        return self.patch(request, *args, **kwargs)
