from django.urls import reverse
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase
from django.core.files.uploadedfile import SimpleUploadedFile
from apps.content.models import Project, NewsArticle, Event, GalleryCategory, GalleryItem, Partner, TeamMember
from apps.interactions.models import ContactMessage
from apps.site_settings.models import SiteSettings

User = get_user_model()


class DashboardAPITestSuite(APITestCase):
    def setUp(self):
        # Create staff user
        self.staff_user = User.objects.create_user(
            username='staff_test',
            email='staff@hir.so',
            password='StaffPassword123!',
            is_staff=True,
        )

        # Create sample album
        self.album = GalleryCategory.objects.create(
            name_en="Flagship Media Showcase",
            slug="flagship-media-showcase",
            display_order=1,
        )

    def test_auth_login_success(self):
        url = reverse('auth-login')
        response = self.client.post(url, {
            'username': 'staff_test',
            'password': 'StaffPassword123!',
        }, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['success'])
        self.assertIn('token', response.data)
        self.assertEqual(response.data['user']['username'], 'staff_test')

    def test_auth_login_invalid(self):
        url = reverse('auth-login')
        response = self.client.post(url, {
            'username': 'staff_test',
            'password': 'WrongPassword!',
        }, format='json')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertIn('error', response.data)

    def test_dashboard_stats(self):
        url = reverse('dashboard-stats')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('metrics', response.data)
        self.assertIn('projects', response.data['metrics'])
        self.assertIn('news', response.data['metrics'])
        self.assertIn('events', response.data['metrics'])
        self.assertIn('gallery', response.data['metrics'])
        self.assertIn('recent_messages', response.data)

    def test_gallery_batch_upload(self):
        url = reverse('gallery-batch-upload')
        # Create 2 small test image files (1x1 pixel gif)
        gif_bytes = b'GIF89a\x01\x00\x01\x00\x80\x00\x00\xff\xff\xff\x00\x00\x00!\xf9\x04\x01\x00\x00\x00\x00,\x00\x00\x00\x00\x01\x00\x01\x00\x00\x02\x02D\x01\x00;'
        img1 = SimpleUploadedFile("pic1.gif", gif_bytes, content_type="image/gif")
        img2 = SimpleUploadedFile("pic2.gif", gif_bytes, content_type="image/gif")

        response = self.client.post(url, {
            'category_id': self.album.id,
            'title_prefix': 'Event Photo',
            'images': [img1, img2],
        }, format='multipart')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data['success'])
        self.assertEqual(response.data['uploaded_count'], 2)
        self.assertEqual(GalleryItem.objects.filter(category=self.album).count(), 2)

    def test_contact_messages_management(self):
        # Create sample message
        msg = ContactMessage.objects.create(
            name="Amina Warsame",
            email="amina@example.com",
            subject="Media Production Inquiry",
            message="We would like to book a commercial video production session.",
            status="new",
        )
        url = reverse('dashboard-message-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data['results']), 1)

        # Mark read via patch
        detail_url = reverse('dashboard-message-detail', kwargs={'pk': msg.pk})
        patch_res = self.client.patch(detail_url, {'status': 'read'}, format='json')
        self.assertEqual(patch_res.status_code, status.HTTP_200_OK)
        msg.refresh_from_db()
        self.assertEqual(msg.status, 'read')

    def test_project_crud(self):
        create_url = reverse('project-list')
        post_data = {
            'title_en': 'Automated Test Project',
            'summary_en': 'Brief summary of the test project.',
            'division': 'media',
            'status': 'published',
            'is_featured': True,
        }
        res = self.client.post(create_url, post_data, format='json')
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        slug = res.data['slug']
        self.assertEqual(slug, 'automated-test-project')

        # Edit project
        detail_url = reverse('project-detail', kwargs={'slug': slug})
        patch_res = self.client.patch(detail_url, {'title_en': 'Updated Test Project'}, format='json')
        self.assertEqual(patch_res.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_res.data['title_en'], 'Updated Test Project')

    def test_site_settings_patch(self):
        url = reverse('site-settings')
        res = self.client.patch(url, {
            'phone_number': '+252 63 9999999',
            'tagline_en': 'New Innovative Tagline',
        }, format='json')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['phone_number'], '+252 63 9999999')
        self.assertEqual(res.data['tagline_en'], 'New Innovative Tagline')
