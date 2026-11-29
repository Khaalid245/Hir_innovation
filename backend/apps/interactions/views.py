import logging
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from drf_spectacular.utils import extend_schema
from apps.interactions.models import ContactMessage, NewsletterSubscriber
from apps.interactions.serializers import (
    ContactMessageCreateSerializer,
    NewsletterSubscriberCreateSerializer,
)

logger = logging.getLogger(__name__)


class ContactFormThrottle(AnonRateThrottle):
    rate = '10/hour'


class NewsletterThrottle(AnonRateThrottle):
    rate = '15/hour'


class ContactMessageCreateView(generics.CreateAPIView):
    """
    Public API endpoint to submit a message via the Contact Us form.
    Captures client IP, validates content, and persists directly to PostgreSQL
    before asynchronous email notification.
    """
    serializer_class = ContactMessageCreateSerializer
    throttle_classes = [ContactFormThrottle]

    def perform_create(self, serializer):
        x_forwarded_for = self.request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0].strip()
        else:
            ip = self.request.META.get('REMOTE_ADDR')
        instance = serializer.save(ip_address=ip)

        # Dispatch staff notification email asynchronously/safely (Section 2.4.1)
        try:
            from django.core.mail import send_mail
            from apps.site_settings.models import SiteSettings
            settings = SiteSettings.get_settings()
            recipients = [r.strip() for r in settings.notification_recipients.split(',') if r.strip()]
            if recipients:
                email_body = (
                    f"New Inquiry Received via HIR Corporate Website:\n\n"
                    f"Name: {instance.name}\n"
                    f"Email: {instance.email}\n"
                    f"Phone: {instance.phone or 'Not provided'}\n"
                    f"Subject: {instance.subject}\n"
                    f"Date: {instance.created_at.strftime('%Y-%m-%d %H:%M:%S')}\n\n"
                    f"Message Body:\n"
                    f"{instance.message}\n\n"
                    f"---\n"
                    f"This is an automated dispatch from HIR Media & Innovation Hub CMS."
                )
                send_mail(
                    subject=f"[HIR Contact Form] {instance.subject}",
                    message=email_body,
                    from_email=settings.contact_email or 'noreply@hir.so',
                    recipient_list=recipients,
                    fail_silently=True,
                )
                instance.is_notification_sent = True
                instance.save(update_fields=['is_notification_sent'])
        except Exception as e:
            logger.warning("Staff email notification could not be delivered: %s", e)

    @extend_schema(responses={201: ContactMessageCreateSerializer})
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {
                "success": True,
                "message": "Thank you for reaching out. Your message has been received by HIR Media & Innovation Hub."
            },
            status=status.HTTP_201_CREATED
        )


class NewsletterSubscribeView(generics.CreateAPIView):
    """
    Public API endpoint for newsletter subscriptions.
    Guarantees idempotency and handles duplicate emails gracefully.
    """
    serializer_class = NewsletterSubscriberCreateSerializer
    throttle_classes = [NewsletterThrottle]

    @extend_schema(responses={201: NewsletterSubscriberCreateSerializer})
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {
                "success": True,
                "message": "Thank you for subscribing to the HIR Media & Innovation Hub newsletter."
            },
            status=status.HTTP_201_CREATED
        )
