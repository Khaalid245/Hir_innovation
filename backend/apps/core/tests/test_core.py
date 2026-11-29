from django.test import TestCase
from django.urls import reverse
from django.utils import timezone
from django.db import models
from apps.core.models import TimeStampedModel, PublishableModel, BilingualModelMixin, DivisionChoices


# Concrete test model for verifying abstract core behavior
class DummyArticle(PublishableModel, BilingualModelMixin):
    title_en = models.CharField(max_length=200, default='')
    title_so = models.CharField(max_length=200, blank=True, default='')
    division = models.CharField(max_length=20, choices=DivisionChoices.choices, default=DivisionChoices.BOTH)

    class Meta:
        app_label = 'core'


class HealthCheckAPITests(TestCase):
    """Test suite for system health check endpoint."""

    def test_health_check_returns_200_and_connected_db(self):
        url = reverse('health-check')
        response = self.client.get(url)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data['status'], 'healthy')
        self.assertEqual(data['database'], 'connected')
        self.assertEqual(data['version'], '1.0.0')


class CorePublishableLifecycleTests(TestCase):
    """Test suite verifying the 3-state publishing workflow (Draft -> Published -> Unpublished)."""

    @classmethod
    def setUpTestData(cls):
        from django.db import connection
        with connection.cursor() as cursor:
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS core_dummyarticle (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    created_at DATETIME NOT NULL,
                    updated_at DATETIME NOT NULL,
                    status VARCHAR(20) NOT NULL,
                    published_at DATETIME NULL,
                    title_en VARCHAR(200) NOT NULL,
                    title_so VARCHAR(200) NOT NULL,
                    division VARCHAR(20) NOT NULL
                );
            """)

    def test_default_status_is_draft(self):
        item = DummyArticle.objects.create(title_en='Test Article 1')
        self.assertEqual(item.status, PublishableModel.Status.DRAFT)
        self.assertFalse(item.is_published)
        self.assertIsNone(item.published_at)

    def test_publish_workflow_transitions(self):
        item = DummyArticle.objects.create(title_en='Draft Article')
        # Publish
        item.publish()
        item.refresh_from_db()
        self.assertEqual(item.status, PublishableModel.Status.PUBLISHED)
        self.assertTrue(item.is_published)
        self.assertIsNotNone(item.published_at)

        # Unpublish
        item.unpublish()
        item.refresh_from_db()
        self.assertEqual(item.status, PublishableModel.Status.UNPUBLISHED)
        self.assertFalse(item.is_published)

    def test_published_manager_excludes_draft_and_unpublished(self):
        draft_item = DummyArticle.objects.create(title_en='Draft Item', status=PublishableModel.Status.DRAFT)
        published_item = DummyArticle.objects.create(title_en='Live Item')
        published_item.publish()
        unpub_item = DummyArticle.objects.create(title_en='Withdrawn Item')
        unpub_item.publish()
        unpub_item.unpublish()

        published_qs = DummyArticle.objects.published()
        self.assertIn(published_item, published_qs)
        self.assertNotIn(draft_item, published_qs)
        self.assertNotIn(unpub_item, published_qs)
        self.assertEqual(published_qs.count(), 1)


class BilingualResolutionTests(TestCase):
    """Test suite verifying bilingual field fallback logic."""

    def test_somali_fallback_to_english_when_empty(self):
        item = DummyArticle(title_en='About Our Innovation Hub', title_so='')
        # When English requested
        self.assertEqual(item.get_localized('title', 'en'), 'About Our Innovation Hub')
        # When Somali requested but empty, returns English fallback
        self.assertEqual(item.get_localized('title', 'so'), 'About Our Innovation Hub')

    def test_somali_resolution_when_populated(self):
        item = DummyArticle(
            title_en='Media Production',
            title_so='Soo Saarka Warbaahinta'
        )
        self.assertEqual(item.get_localized('title', 'en'), 'Media Production')
        self.assertEqual(item.get_localized('title', 'so'), 'Soo Saarka Warbaahinta')
