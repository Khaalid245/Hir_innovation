from django.test import TestCase
from django.core.management import call_command
from django.core.exceptions import ValidationError
from apps.site_settings.models import SiteSettings


class SiteSettingsTests(TestCase):
    """Test suite verifying singleton behavior and mandatory configurations."""

    @classmethod
    def setUpTestData(cls):
        call_command('seed_initial_content')

    def test_singleton_get_settings(self):
        settings_inst = SiteSettings.get_settings()
        self.assertIsNotNone(settings_inst)
        self.assertEqual(settings_inst.contact_email, 'info@hir.so')
        self.assertEqual(settings_inst.phone_number, '+252 63 4444444')

    def test_second_instance_creation_blocked(self):
        settings_inst = SiteSettings.get_settings()
        # Attempting to save a second distinct instance should raise validation error
        second_instance = SiteSettings(site_name_en='Duplicate')
        with self.assertRaises(ValidationError):
            second_instance.full_clean()

    def test_social_and_whatsapp_fields_present(self):
        settings_inst = SiteSettings.get_settings()
        self.assertTrue(settings_inst.facebook_url.startswith('https://facebook.com'))
        self.assertTrue(settings_inst.youtube_url.startswith('https://youtube.com'))
        self.assertTrue(settings_inst.instagram_url.startswith('https://instagram.com'))
        self.assertTrue(settings_inst.tiktok_url.startswith('https://tiktok.com'))
        self.assertTrue(settings_inst.linkedin_url.startswith('https://linkedin.com'))
        self.assertEqual(settings_inst.whatsapp_number, '+252634444444')
