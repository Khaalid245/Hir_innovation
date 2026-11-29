from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from django.core.management import call_command
from django.utils import timezone
from datetime import timedelta
from apps.core.models import PublishableModel, DivisionChoices
from apps.content.models import (
    Page,
    Project,
    NewsArticle,
    Event,
    GalleryCategory,
    GalleryItem,
    TeamMember,
    Partner,
)
from apps.site_settings.models import SiteSettings
from apps.interactions.models import ContactMessage, NewsletterSubscriber


class APITestSuite(APITestCase):
    @classmethod
    def setUpTestData(cls):
        # Seed standard content and settings
        call_command('seed_initial_content')

        # Add sample project
        cls.project = Project.objects.create(
            title_en="Somaliland Innovation Documentary",
            title_so="Filimka Hal-abuurka Somaliland",
            slug="somaliland-innovation-doc",
            division=DivisionChoices.HIR_MEDIA,
            client_en="UNDP Somaliland",
            category_en="Documentary Production",
            summary_en="A national documentary showcasing young entrepreneurs across Hargeisa.",
            status=PublishableModel.Status.PUBLISHED,
            is_featured=True,
        )

        # Add sample news article
        cls.article = NewsArticle.objects.create(
            title_en="HIR Launches Tech Incubation Cohort 2026",
            title_so="HIR Oo Daahfurtay Dufcadda Cusub ee 2026",
            slug="hir-launches-tech-incubation-2026",
            division=DivisionChoices.INNOVATION_HUB,
            excerpt_en="Sixteen innovative startups selected for intensive four-month mentorship.",
            content_en="Detailed announcement covering the selected founders and resources.",
            status=PublishableModel.Status.PUBLISHED,
            is_featured=True,
            reading_time_minutes=4,
        )

        # Add sample events (one upcoming, one completed)
        now = timezone.now()
        cls.upcoming_event = Event.objects.create(
            title_en="Youth Digital Media Summit 2026",
            slug="youth-digital-media-summit-2026",
            division=DivisionChoices.HIR_MEDIA,
            start_datetime=now + timedelta(days=14),
            end_datetime=now + timedelta(days=15),
            location_en="HIR Media Complex, Hargeisa",
            summary_en="Annual flagship summit for creators and storytellers.",
            status=PublishableModel.Status.PUBLISHED,
        )
        cls.completed_event = Event.objects.create(
            title_en="Tech Hackathon Hargeisa 2025",
            slug="tech-hackathon-2025",
            division=DivisionChoices.INNOVATION_HUB,
            start_datetime=now - timedelta(days=60),
            end_datetime=now - timedelta(days=58),
            location_en="HIR Innovation Lab, Hargeisa",
            summary_en="48-hour competitive product development sprint.",
            status=PublishableModel.Status.PUBLISHED,
        )

        # Add gallery category and item
        cls.category = GalleryCategory.objects.create(
            name_en="Studio Productions",
            slug="studio-productions",
            display_order=1,
        )
        cls.gallery_item = GalleryItem.objects.create(
            category=cls.category,
            media_type=GalleryItem.MediaType.VIDEO,
            title_en="Studio Reel 2025",
            video_url="https://www.youtube.com/watch?v=sample",
            is_published=True,
        )

        # Add team member & partner
        cls.team_member = TeamMember.objects.create(
            name="Ahmed Jama",
            position_en="Lead Video Producer",
            division=DivisionChoices.HIR_MEDIA,
            is_published=True,
            display_order=1,
        )
        cls.partner = Partner.objects.create(
            name="Somaliland Innovation Agency",
            website_url="https://example.org",
            is_published=True,
            display_order=1,
        )

    def test_health_check_endpoint(self):
        url = reverse('health-check')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'healthy')
        self.assertEqual(response.data['database'], 'connected')

    def test_site_settings_endpoint(self):
        url = reverse('site-settings')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('site_name_en', response.data)
        self.assertIn('whatsapp_number', response.data)
        self.assertEqual(response.data['site_name_en'], 'HIR Media & Innovation Hub')

    def test_pages_list_and_detail(self):
        # List
        url = reverse('page-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(response.data['count'], 11)

        # Detail by slug
        detail_url = reverse('page-detail', kwargs={'slug': 'about'})
        detail_response = self.client.get(detail_url)
        self.assertEqual(detail_response.status_code, status.HTTP_200_OK)
        self.assertEqual(detail_response.data['slug'], 'about')
        self.assertEqual(detail_response.data['title_en'], 'About Us')

    def test_projects_list_and_filter(self):
        url = reverse('project-list')
        response = self.client.get(url, {'division': 'media'})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(response.data['count'], 1)
        self.assertEqual(response.data['results'][0]['slug'], 'somaliland-innovation-doc')

        # Retrieve detail
        detail_url = reverse('project-detail', kwargs={'slug': 'somaliland-innovation-doc'})
        detail_response = self.client.get(detail_url)
        self.assertEqual(detail_response.status_code, status.HTTP_200_OK)
        self.assertEqual(detail_response.data['client_en'], 'UNDP Somaliland')

    def test_news_articles_list_and_detail(self):
        url = reverse('news-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(response.data['count'], 1)

        detail_url = reverse('news-detail', kwargs={'slug': 'hir-launches-tech-incubation-2026'})
        detail_response = self.client.get(detail_url)
        self.assertEqual(detail_response.status_code, status.HTTP_200_OK)
        self.assertEqual(detail_response.data['reading_time_minutes'], 4)

    def test_events_upcoming_and_completed_filters(self):
        url = reverse('event-list')

        # Upcoming
        upcoming_res = self.client.get(url, {'status': 'upcoming'})
        self.assertEqual(upcoming_res.status_code, status.HTTP_200_OK)
        upcoming_slugs = [item['slug'] for item in upcoming_res.data['results']]
        self.assertIn('youth-digital-media-summit-2026', upcoming_slugs)
        self.assertNotIn('tech-hackathon-2025', upcoming_slugs)

        # Completed
        completed_res = self.client.get(url, {'status': 'completed'})
        self.assertEqual(completed_res.status_code, status.HTTP_200_OK)
        completed_slugs = [item['slug'] for item in completed_res.data['results']]
        self.assertIn('tech-hackathon-2025', completed_slugs)
        self.assertNotIn('youth-digital-media-summit-2026', completed_slugs)

    def test_gallery_endpoints(self):
        cat_url = reverse('gallery-category-list')
        cat_res = self.client.get(cat_url)
        self.assertEqual(cat_res.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(cat_res.data), 1)

        item_url = reverse('gallery-item-list')
        item_res = self.client.get(item_url, {'category': 'studio-productions'})
        self.assertEqual(item_res.status_code, status.HTTP_200_OK)
        self.assertEqual(item_res.data['count'], 1)
        self.assertEqual(item_res.data['results'][0]['media_type'], 'video')

    def test_team_and_partners_endpoints(self):
        team_url = reverse('team-list')
        team_res = self.client.get(team_url)
        self.assertEqual(team_res.status_code, status.HTTP_200_OK)
        self.assertEqual(team_res.data['count'], 1)
        self.assertEqual(team_res.data['results'][0]['name'], 'Ahmed Jama')

        partner_url = reverse('partner-list')
        partner_res = self.client.get(partner_url)
        self.assertEqual(partner_res.status_code, status.HTTP_200_OK)
        self.assertEqual(partner_res.data['count'], 1)
        self.assertEqual(partner_res.data['results'][0]['name'], 'Somaliland Innovation Agency')

    def test_contact_form_submission(self):
        url = reverse('contact-submit')
        valid_payload = {
            "name": "Marian Mohamed",
            "email": "marian@example.com",
            "phone": "+252634444444",
            "subject": "Media Partnership Inquiry",
            "message": "We would like to discuss producing a documentary series together.",
        }
        response = self.client.post(url, valid_payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data['success'])
        self.assertTrue(ContactMessage.objects.filter(email="marian@example.com").exists())

    def test_contact_form_honeypot_spam_rejection(self):
        url = reverse('contact-submit')
        bot_payload = {
            "name": "Bot User",
            "email": "bot@spam.com",
            "subject": "Spam Link",
            "message": "Buy cheap products here now!",
            "honeypot": "I am a malicious bot filling invisible fields",
        }
        response = self.client.post(url, bot_payload)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(ContactMessage.objects.filter(email="bot@spam.com").exists())

    def test_newsletter_subscription_idempotency(self):
        url = reverse('newsletter-subscribe')
        payload = {
            "email": "SUBSCRIBER@example.COM",
            "preferred_language": "so",
            "source_page": "footer",
        }
        # First submission
        res1 = self.client.post(url, payload)
        self.assertEqual(res1.status_code, status.HTTP_201_CREATED)
        self.assertTrue(NewsletterSubscriber.objects.filter(email="subscriber@example.com").exists())

        # Duplicate submission with different language
        payload["preferred_language"] = "en"
        res2 = self.client.post(url, payload)
        self.assertEqual(res2.status_code, status.HTTP_201_CREATED)
        self.assertEqual(NewsletterSubscriber.objects.filter(email="subscriber@example.com").count(), 1)
        sub = NewsletterSubscriber.objects.get(email="subscriber@example.com")
        self.assertEqual(sub.preferred_language, "en")

    def test_global_search(self):
        url = reverse('global-search')
        # Search for documentary
        response = self.client.get(url, {'q': 'documentary'})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(response.data['total_results'], 1)
        project_hits = response.data['results_by_type']['projects']
        self.assertTrue(any(p['slug'] == 'somaliland-innovation-doc' for p in project_hits))

        # Search for Somaliland (should match across pages, projects, and events)
        res_multi = self.client.get(url, {'q': 'Somaliland'})
        self.assertEqual(res_multi.status_code, status.HTTP_200_OK)
        self.assertGreater(res_multi.data['total_results'], 0)
