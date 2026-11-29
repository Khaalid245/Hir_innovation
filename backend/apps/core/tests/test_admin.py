from django.test import TestCase, RequestFactory
from django.contrib.auth.models import User
from apps.core.admin_site import hir_admin_site


class HIRAdminSiteTests(TestCase):
    """Test suite verifying executive dashboard metrics and quick actions in Django Admin."""

    def setUp(self):
        self.factory = RequestFactory()
        self.admin_user = User.objects.create_superuser(
            username='admin_test',
            email='admin@hir.so',
            password='testpassword123'
        )

    def test_admin_index_metrics_context(self):
        request = self.factory.get('/admin/')
        request.user = self.admin_user

        response = hir_admin_site.index(request)
        self.assertEqual(response.status_code, 200)

        # Verify hir_metrics context contains the 8 summary cards
        metrics = response.context_data.get('hir_metrics', [])
        self.assertEqual(len(metrics), 8)

        metric_titles = [m['title'] for m in metrics]
        self.assertIn('Projects', metric_titles)
        self.assertIn('News & Insights', metric_titles)
        self.assertIn('Events', metric_titles)
        self.assertIn('Gallery Media', metric_titles)
        self.assertIn('Team Profiles', metric_titles)
        self.assertIn('Partners', metric_titles)
        self.assertIn('Contact Inquiries', metric_titles)
        self.assertIn('Subscribers', metric_titles)
