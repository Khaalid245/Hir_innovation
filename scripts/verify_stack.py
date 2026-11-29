#!/usr/bin/env python3
"""
HIR Media & Innovation Hub - Full Stack Operational Verification Script
Verifies database integrity, seeded pages, API schema, and frontend production artifacts.
"""
import os
import sys
from pathlib import Path

# Setup paths
BASE_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = BASE_DIR / "backend"
FRONTEND_DIR = BASE_DIR / "frontend"

sys.path.insert(0, str(BACKEND_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

import django
django.setup()

from django.core.management import call_command
from django.db import connection
from apps.core.models import PublishableModel
from apps.content.models import Page, Project, NewsArticle, Event
from apps.site_settings.models import SiteSettings


def run_checks():
    print("=" * 70)
    print("HIR MEDIA & INNOVATION HUB — FULL STACK PRE-FLIGHT VERIFICATION")
    print("=" * 70)

    report = {"passed": 0, "failed": 0, "checks": []}

    def record(check_name: str, success: bool, details: str = ""):
        status_str = "PASS" if success else "FAIL"
        print(f"[{status_str}] {check_name}: {details}")
        report["checks"].append({"name": check_name, "status": status_str, "details": details})
        if success:
            report["passed"] += 1
        else:
            report["failed"] += 1

    # 1. Database Connection Check
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1;")
            cursor.fetchone()
        record("Database Connection", True, f"Engine: {connection.vendor}")
    except Exception as e:
        record("Database Connection", False, str(e))

    # 2. Django Model & Configuration System Check
    try:
        call_command("check")
        record("Django System Check", True, "0 issues identified")
    except Exception as e:
        record("Django System Check", False, str(e))

    # 3. Seeded Content Check (11 Public Sections)
    expected_slugs = [
        "home", "about", "media", "hub", "projects",
        "news", "gallery", "events", "team", "partners", "contact"
    ]
    published_pages = list(Page.objects.filter(status=PublishableModel.Status.PUBLISHED).values_list("slug", flat=True))
    missing = [s for s in expected_slugs if s not in published_pages]
    if not missing:
        record("Seeded Pages Check", True, f"All {len(expected_slugs)} public sections verified active")
    else:
        record("Seeded Pages Check", False, f"Missing pages: {missing}")

    # 4. Global Site Settings Check
    settings = SiteSettings.get_settings()
    if settings.site_name_en and settings.contact_email:
        record(
            "Global SiteSettings",
            True,
            f"Name: {settings.site_name_en} | Email: {settings.contact_email} | WhatsApp: {settings.whatsapp_number}"
        )
    else:
        record("Global SiteSettings", False, "Missing mandatory site settings attributes")

    # 5. OpenAPI Schema Generation Check
    schema_file = BACKEND_DIR / "schema.yaml"
    if schema_file.exists() and schema_file.stat().st_size > 1000:
        record("OpenAPI 3.0 Schema", True, f"schema.yaml exists ({schema_file.stat().st_size} bytes)")
    else:
        record("OpenAPI 3.0 Schema", False, "schema.yaml missing or empty")

    # 6. Frontend Production Standalone Artifact Check
    server_js = FRONTEND_DIR / ".next" / "standalone" / "server.js"
    static_routes = FRONTEND_DIR / ".next" / "server" / "app"
    if server_js.exists() and static_routes.exists():
        record("Frontend Standalone Build", True, "server.js present & static pre-rendered routes verified")
    else:
        record("Frontend Standalone Build", False, "Standalone build artifacts not found in frontend/.next")

    # 7. Summary
    print("=" * 70)
    print(f"VERIFICATION COMPLETE: {report['passed']} PASSED, {report['failed']} FAILED")
    print("=" * 70)

    if report["failed"] > 0:
        sys.exit(1)
    sys.exit(0)


if __name__ == "__main__":
    run_checks()
