from django.db import models
from django.utils.translation import gettext_lazy as _
from apps.core.models import TimeStampedModel


class ContactMessage(TimeStampedModel):
    """
    Submissions received from the public Contact Us form.
    Persisted to PostgreSQL first to ensure zero data loss before sending email notifications.
    """
    class MessageStatus(models.TextChoices):
        NEW = 'new', _('New')
        READ = 'read', _('Read')
        ARCHIVED = 'archived', _('Archived')

    name = models.CharField(max_length=120, verbose_name=_('Sender Name'))
    email = models.EmailField(verbose_name=_('Sender Email'))
    phone = models.CharField(max_length=50, blank=True, verbose_name=_('Phone Number'))
    subject = models.CharField(max_length=200, verbose_name=_('Subject'))
    message = models.TextField(verbose_name=_('Message Body'))

    status = models.CharField(
        max_length=20,
        choices=MessageStatus.choices,
        default=MessageStatus.NEW,
        db_index=True,
        verbose_name=_('Status')
    )
    is_notification_sent = models.BooleanField(
        default=False,
        verbose_name=_('Email Notification Sent'),
        help_text=_('Whether staff email notification was successfully delivered.')
    )
    ip_address = models.GenericIPAddressField(blank=True, null=True, verbose_name=_('IP Address'))

    class Meta:
        verbose_name = _('Contact Message')
        verbose_name_plural = _('Contact Messages')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.subject} ({self.created_at.strftime('%Y-%m-%d')})"

    def mark_read(self):
        self.status = self.MessageStatus.READ
        self.save(update_fields=['status', 'updated_at'])

    def mark_archived(self):
        self.status = self.MessageStatus.ARCHIVED
        self.save(update_fields=['status', 'updated_at'])


class NewsletterSubscriber(TimeStampedModel):
    """
    Newsletter email subscriptions captured from the public website.
    Supports bilingual preference and CSV export.
    """
    class SubscriberStatus(models.TextChoices):
        ACTIVE = 'active', _('Active')
        UNSUBSCRIBED = 'unsubscribed', _('Unsubscribed')

    email = models.EmailField(unique=True, db_index=True, verbose_name=_('Subscriber Email'))
    preferred_language = models.CharField(
        max_length=10,
        choices=[('en', 'English'), ('so', 'Somali')],
        default='en',
        verbose_name=_('Preferred Language')
    )
    status = models.CharField(
        max_length=20,
        choices=SubscriberStatus.choices,
        default=SubscriberStatus.ACTIVE,
        db_index=True,
        verbose_name=_('Subscription Status')
    )
    source_page = models.CharField(
        max_length=100,
        default='footer',
        blank=True,
        verbose_name=_('Source Form / Page')
    )

    class Meta:
        verbose_name = _('Newsletter Subscriber')
        verbose_name_plural = _('Newsletter Subscribers')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.email} ({self.get_status_display()})"
