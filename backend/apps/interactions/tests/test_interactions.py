from django.test import TestCase
from django.db import IntegrityError
from apps.interactions.models import ContactMessage, NewsletterSubscriber


class InteractionsTests(TestCase):
    """Test suite for public form persistence and subscriber workflows."""

    def test_contact_message_persistence_and_status(self):
        msg = ContactMessage.objects.create(
            name='Amina Hassan',
            email='amina@example.com',
            phone='+252 63 1234567',
            subject='Production Partnership Inquiry',
            message='We would like to collaborate on an upcoming documentary film in Hargeisa.',
        )
        self.assertEqual(msg.status, ContactMessage.MessageStatus.NEW)
        self.assertFalse(msg.is_notification_sent)

        # Mark read
        msg.mark_read()
        self.assertEqual(msg.status, ContactMessage.MessageStatus.READ)

        # Mark archived
        msg.mark_archived()
        self.assertEqual(msg.status, ContactMessage.MessageStatus.ARCHIVED)

    def test_newsletter_subscriber_deduplication(self):
        sub = NewsletterSubscriber.objects.create(
            email='subscriber@hir.so',
            preferred_language='so',
            source_page='footer',
        )
        self.assertEqual(sub.status, NewsletterSubscriber.SubscriberStatus.ACTIVE)
        self.assertEqual(sub.preferred_language, 'so')

        # Duplicate email must raise IntegrityError
        with self.assertRaises(IntegrityError):
            NewsletterSubscriber.objects.create(email='subscriber@hir.so')
