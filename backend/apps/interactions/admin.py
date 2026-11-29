import csv
from django.contrib import admin
from django.http import HttpResponse
from django.utils.translation import gettext_lazy as _
from django.utils import timezone
from apps.core.admin_site import hir_admin_site
from apps.interactions.models import ContactMessage, NewsletterSubscriber


@admin.action(description=_('Export selected subscribers to CSV'))
def export_subscribers_csv(modeladmin, request, queryset):
    response = HttpResponse(content_type='text/csv')
    filename = f"hir_newsletter_subscribers_{timezone.now().strftime('%Y%m%d_%H%M%S')}.csv"
    response['Content-Disposition'] = f'attachment; filename="{filename}"'

    writer = csv.writer(response)
    writer.writerow(['ID', 'Email', 'Preferred Language', 'Status', 'Source Form', 'Subscribed Date'])

    for sub in queryset:
        writer.writerow([
            sub.id,
            sub.email,
            sub.get_preferred_language_display(),
            sub.get_status_display(),
            sub.source_page,
            sub.created_at.strftime('%Y-%m-%d %H:%M:%S'),
        ])

    return response


@admin.action(description=_('Mark selected messages as Read'))
def mark_messages_read(modeladmin, request, queryset):
    queryset.update(status=ContactMessage.MessageStatus.READ)


@admin.action(description=_('Mark selected messages as Archived'))
def mark_messages_archived(modeladmin, request, queryset):
    queryset.update(status=ContactMessage.MessageStatus.ARCHIVED)


class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'status', 'is_notification_sent', 'created_at']
    list_filter = ['status', 'is_notification_sent', 'created_at']
    search_fields = ['name', 'email', 'subject', 'message']
    readonly_fields = ['name', 'email', 'phone', 'subject', 'message', 'ip_address', 'is_notification_sent', 'created_at']
    actions = [mark_messages_read, mark_messages_archived]

    fieldsets = [
        (_('Sender Details'), {
            'fields': ['name', 'email', 'phone', 'ip_address'],
        }),
        (_('Inquiry Message'), {
            'fields': ['subject', 'message', 'created_at'],
        }),
        (_('Processing Status'), {
            'fields': ['status', 'is_notification_sent'],
        }),
    ]

    def has_add_permission(self, request):
        # Section 3.12.1: Messages arrive via public website form, not manually created in admin
        return False


class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ['email', 'preferred_language', 'status', 'source_page', 'created_at']
    list_filter = ['status', 'preferred_language', 'created_at']
    search_fields = ['email']
    readonly_fields = ['created_at', 'updated_at']
    actions = [export_subscribers_csv]


for site in (admin.site, hir_admin_site):
    site.register(ContactMessage, ContactMessageAdmin)
    site.register(NewsletterSubscriber, NewsletterSubscriberAdmin)
