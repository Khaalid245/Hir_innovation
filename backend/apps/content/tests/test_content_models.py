from django.test import TestCase
from django.core.management import call_command
from django.utils import timezone
from datetime import timedelta
from apps.content.models import (
    Page,
    PageSlugChoices,
    Project,
    NewsArticle,
    Event,
    GalleryCategory,
    GalleryItem,
    TeamMember,
    Partner,
)
from apps.core.models import PublishableModel, DivisionChoices


class ContentModelsTests(TestCase):
    """Test suite for content and editorial models."""

    @classmethod
    def setUpTestData(cls):
        call_command('seed_initial_content')

    def test_pages_seed_and_uniqueness(self):
        self.assertEqual(Page.objects.count(), 11)
        home_page = Page.objects.get(slug=PageSlugChoices.HOME)
        self.assertEqual(home_page.title_en, 'Home')
        self.assertEqual(home_page.get_localized('title', 'so'), 'Bogga Hore')
        self.assertTrue(home_page.is_published)

    def test_project_creation_and_publishing_lifecycle(self):
        project = Project.objects.create(
            title_en='Somaliland Film Documentary',
            title_so='Dukumenti Filimka Somaliland',
            slug='somaliland-film-doc',
            division=DivisionChoices.HIR_MEDIA,
            summary_en='A cinematic production documenting Somaliland heritage.',
            cover_image='projects/covers/sample.jpg',
        )
        # Defaults to draft
        self.assertEqual(project.status, PublishableModel.Status.DRAFT)
        self.assertFalse(project.is_published)

        # Publish
        project.publish()
        self.assertEqual(project.status, PublishableModel.Status.PUBLISHED)
        self.assertIn(project, Project.objects.published())

        # Unpublish
        project.unpublish()
        self.assertEqual(project.status, PublishableModel.Status.UNPUBLISHED)
        self.assertNotIn(project, Project.objects.published())

    def test_news_article_bilingual_resolution(self):
        article = NewsArticle.objects.create(
            title_en='New Innovation Bootcamp Launched',
            title_so='Tababar Cusub oo Hal-abuur ah ayaa La Furay',
            slug='new-bootcamp-launched',
            division=DivisionChoices.INNOVATION_HUB,
            excerpt_en='Empowering youth through tech incubation.',
            content_en='Full body content in English...',
            featured_image='news/sample.jpg',
        )
        self.assertEqual(article.get_localized('title', 'en'), 'New Innovation Bootcamp Launched')
        self.assertEqual(article.get_localized('title', 'so'), 'Tababar Cusub oo Hal-abuur ah ayaa La Furay')

    def test_event_upcoming_vs_completed_querysets(self):
        now = timezone.now()
        # Upcoming event
        upcoming_evt = Event.objects.create(
            title_en='Future Film Masterclass',
            slug='future-film-masterclass',
            start_datetime=now + timedelta(days=5),
            banner_image='events/banner1.jpg',
            summary_en='Upcoming workshop',
        )
        upcoming_evt.publish()

        # Past event
        past_evt = Event.objects.create(
            title_en='Completed Tech Showcase',
            slug='completed-tech-showcase',
            start_datetime=now - timedelta(days=10),
            end_datetime=now - timedelta(days=9),
            banner_image='events/banner2.jpg',
            summary_en='Past workshop',
        )
        past_evt.publish()

        self.assertFalse(upcoming_evt.is_completed)
        self.assertTrue(past_evt.is_completed)

        self.assertIn(upcoming_evt, Event.objects.upcoming())
        self.assertNotIn(upcoming_evt, Event.objects.completed())
        self.assertIn(past_evt, Event.objects.completed())
        self.assertNotIn(past_evt, Event.objects.upcoming())

    def test_gallery_and_partners(self):
        category = GalleryCategory.objects.create(name_en='Cinematography', slug='cinematography')
        item = GalleryItem.objects.create(
            category=category,
            title_en='Heritage Production Still',
            media_type=GalleryItem.MediaType.PHOTO,
            image='gallery/still.jpg',
        )
        partner = Partner.objects.create(
            name='Global Media Foundation',
            logo='partners/global.png',
            website_url='https://example.org',
        )
        self.assertTrue(item.is_published)
        self.assertTrue(partner.is_published)
