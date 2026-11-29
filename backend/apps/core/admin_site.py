from django.contrib import admin
from django.urls import reverse
from django.utils.translation import gettext_lazy as _


class HIRAdminSite(admin.AdminSite):
    """
    Customized Django Admin Site providing executive dashboard overview cards
    and quick content-creation actions as required by specification Section 3.2 & 5.2.
    """
    site_header = "HIR Media & Innovation Hub CMS"
    site_title = "HIR Portal"
    index_title = "Content Overview & Management Dashboard"

    def index(self, request, extra_context=None):
        extra_context = extra_context or {}

        # Safe dynamic imports to avoid circular references
        from apps.content.models import (
            Project,
            NewsArticle,
            Event,
            GalleryItem,
            TeamMember,
            Partner,
            Page,
        )
        from apps.interactions.models import ContactMessage, NewsletterSubscriber

        # Compute metric totals
        try:
            total_projects = Project.objects.count()
            published_projects = Project.objects.published().count()

            total_news = NewsArticle.objects.count()
            published_news = NewsArticle.objects.published().count()

            total_events = Event.objects.count()
            upcoming_events = Event.objects.upcoming().count()

            total_gallery = GalleryItem.objects.count()
            total_team = TeamMember.objects.count()
            total_partners = Partner.objects.count()

            unread_messages = ContactMessage.objects.filter(status=ContactMessage.MessageStatus.NEW).count()
            total_subscribers = NewsletterSubscriber.objects.filter(status=NewsletterSubscriber.SubscriberStatus.ACTIVE).count()
        except Exception:
            # Fallback if tables are not yet migrated
            total_projects = published_projects = 0
            total_news = published_news = 0
            total_events = upcoming_events = 0
            total_gallery = total_team = total_partners = 0
            unread_messages = total_subscribers = 0

        # Build dashboard summary metric cards
        metrics = [
            {
                "title": _("Projects"),
                "total": total_projects,
                "detail": f"{published_projects} published",
                "add_url": reverse("admin:content_project_add") if request.user.has_perm("content.add_project") else None,
                "list_url": reverse("admin:content_project_changelist") if request.user.has_perm("content.view_project") else None,
                "color": "#512117",
                "icon": "folder",
            },
            {
                "title": _("News & Insights"),
                "total": total_news,
                "detail": f"{published_news} published",
                "add_url": reverse("admin:content_newsarticle_add") if request.user.has_perm("content.add_newsarticle") else None,
                "list_url": reverse("admin:content_newsarticle_changelist") if request.user.has_perm("content.view_newsarticle") else None,
                "color": "#70452F",
                "icon": "newspaper",
            },
            {
                "title": _("Events"),
                "total": total_events,
                "detail": f"{upcoming_events} upcoming",
                "add_url": reverse("admin:content_event_add") if request.user.has_perm("content.add_event") else None,
                "list_url": reverse("admin:content_event_changelist") if request.user.has_perm("content.view_event") else None,
                "color": "#B99560",
                "icon": "calendar",
            },
            {
                "title": _("Gallery Media"),
                "total": total_gallery,
                "detail": "Photos & Videos",
                "add_url": reverse("admin:content_galleryitem_add") if request.user.has_perm("content.add_galleryitem") else None,
                "list_url": reverse("admin:content_galleryitem_changelist") if request.user.has_perm("content.view_galleryitem") else None,
                "color": "#514840",
                "icon": "image",
            },
            {
                "title": _("Team Profiles"),
                "total": total_team,
                "detail": "Members",
                "add_url": reverse("admin:content_teammember_add") if request.user.has_perm("content.add_teammember") else None,
                "list_url": reverse("admin:content_teammember_changelist") if request.user.has_perm("content.view_teammember") else None,
                "color": "#24211F",
                "icon": "users",
            },
            {
                "title": _("Partners"),
                "total": total_partners,
                "detail": "Organizations",
                "add_url": reverse("admin:content_partner_add") if request.user.has_perm("content.add_partner") else None,
                "list_url": reverse("admin:content_partner_changelist") if request.user.has_perm("content.view_partner") else None,
                "color": "#8B6848",
                "icon": "handshake",
            },
            {
                "title": _("Contact Inquiries"),
                "total": unread_messages,
                "detail": "New unread messages",
                "add_url": None,
                "list_url": reverse("admin:interactions_contactmessage_changelist") if request.user.has_perm("interactions.view_contactmessage") else None,
                "color": "#512117",
                "icon": "envelope",
            },
            {
                "title": _("Subscribers"),
                "total": total_subscribers,
                "detail": "Active newsletters",
                "add_url": None,
                "list_url": reverse("admin:interactions_newslettersubscriber_changelist") if request.user.has_perm("interactions.view_newslettersubscriber") else None,
                "color": "#B99560",
                "icon": "mail",
            },
        ]

        extra_context["hir_metrics"] = metrics
        return super().index(request, extra_context=extra_context)


# Global instance of custom HIR admin site
hir_admin_site = HIRAdminSite(name="hir_admin")
