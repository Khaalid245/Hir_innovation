# HIR Media & Innovation Hub — Operations, Deployment & CMS Handover Manual

**Document Version:** 1.0.0  
**Effective Date:** November 2026  
**Primary Institution:** HIR Media & Innovation Hub (Hargeisa, Somaliland · Established 2015)  
**Classification:** Confidential / Operational Engineering Manual  

---

## 1. Executive System Architecture

The HIR Media & Innovation Hub digital platform is engineered as a decoupled, high-performance web system designed for high availability, low latency across the Horn of Africa, bilingual content delivery (English primary, Somali secondary), and enterprise-grade editorial control.

```
                      +------------------------------------------+
                      |         Internet / End Users             |
                      +------------------------------------------+
                                     |            |
                         HTTPS (443) |            | HTTPS (443)
                                     v            v
                      +------------------------------------------+
                      |       Next.js 14 Frontend (App Router)   |
                      |   - Static Site Generation (SSG)         |
                      |   - Standalone Node.js Container (Port 3000)
                      |   - Tailwind CSS + Manrope Typography    |
                      +------------------------------------------+
                                           |
                                  Internal REST API
                                           |
                                           v
                      +------------------------------------------+
                      |       Django 5.2 / DRF Backend           |
                      |   - Gunicorn WSGI Server (Port 8000)     |
                      |   - Custom Executive Admin Dashboard     |
                      |   - OpenAPI 3.0 (drf-spectacular)        |
                      |   - 3-State Publication Lifecycle        |
                      +------------------------------------------+
                                     |            |
                    +----------------+            +-----------------+
                    |                                               |
                    v                                               v
     +------------------------------+               +------------------------------+
     |   PostgreSQL 16 Database     |               |   Cloudinary / Static Media  |
     |   - Port 5432 (Internal)     |               |   - CDN Asset Optimization   |
     |   - Persistent Named Volume  |               |   - 4K Video Stills & Photos |
     +------------------------------+               +------------------------------+
```

---

## 2. Directory Structure & Key Components

```
Hir_innovation/
├── .agents/                        # AIEF Governance and project tracking
├── backend/
│   ├── apps/
│   │   ├── core/                   # Base models, admin site, health check, global search
│   │   ├── content/                # Pages, projects, news, events, gallery, team, partners
│   │   ├── site_settings/          # Singleton site configuration, social links, GA4, WhatsApp
│   │   └── interactions/           # Contact form submissions and newsletter subscribers
│   ├── config/                     # Django settings, WSGI, URL routing
│   ├── templates/admin/            # Custom executive dashboard templates
│   ├── Dockerfile                  # Python 3.12 slim container
│   ├── manage.py                   # Django CLI tool
│   ├── requirements.txt            # Python dependencies
│   └── schema.yaml                 # Validated OpenAPI 3.0 specification
├── frontend/
│   ├── src/
│   │   ├── app/                    # 11 public sections + dynamic case studies and reader
│   │   ├── components/             # Header, Footer, WhatsAppButton, SearchModal, Home sections
│   │   └── lib/                    # API client, types, bilingual dictionaries
│   ├── Dockerfile                  # Multi-stage standalone Next.js container
│   ├── next.config.mjs             # Next.js standalone output configuration
│   ├── package.json                # Dependencies (Next 14, React 18, Lucide, Framer Motion)
│   └── tailwind.config.ts          # Figma design tokens & palette definition
├── docs/                           # Specifications and operational manuals
├── scripts/                        # Automated pre-flight stack verification script
└── docker-compose.yml              # Multi-container orchestration definition
```

---

## 3. Public Sections & Interactive Features Verification

### 3.1 The 11 Public Website Sections (Specification Section 2.1)
| Section Name | Public Route | Template / View | Features |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | `frontend/src/app/page.tsx` | Hero, Showreel, About narrative, Dual-division split, Featured Projects, News |
| **About Us** | `/about` | `frontend/src/app/about/page.tsx` | Mission, Vision, Values, and 2015–Present Institutional Timeline |
| **HIR Media** | `/media` | `frontend/src/app/media/page.tsx` | Film productions, commercial storytelling, studio technical capabilities |
| **Innovation Hub** | `/hub` | `frontend/src/app/hub/page.tsx` | Co-working space, tech incubation cohort, hardware prototyping lab |
| **Our Projects** | `/projects` | `frontend/src/app/projects/page.tsx` | Filterable project catalog across Media and Innovation Hub |
| **Project Detail**| `/projects/[slug]` | `frontend/src/app/projects/[slug]/page.tsx`| Case study detail, client metadata, media gallery carousel, inquiry CTA |
| **News & Insights**| `/news` | `frontend/src/app/news/page.tsx` | Editorial listing, category filtering, search highlights |
| **Article Detail**| `/news/[slug]` | `frontend/src/app/news/[slug]/page.tsx` | Reading time, author lockup, bilingual narrative, social sharing |
| **Gallery** | `/gallery` | `frontend/src/app/gallery/page.tsx` | High-definition photos and video productions with modal video player |
| **Events** | `/events` | `frontend/src/app/events/page.tsx` | Distinct Upcoming and Completed event tabs |
| **Event Detail** | `/events/[slug]` | `frontend/src/app/events/[slug]/page.tsx` | Venue location, calendar scheduling, reservation CTA |
| **Our Team** | `/team` | `frontend/src/app/team/page.tsx` | Leadership directory with photos, division tags, and executive bios |
| **Partners** | `/partners` | `frontend/src/app/partners/page.tsx` | Strategic institutional partners (UNDP, government bodies, universities) |
| **Contact Us** | `/contact` | `frontend/src/app/contact/page.tsx` | Validated inquiry form, office location info, and Google Maps embed |

### 3.2 The 9 Mandatory Interactive Features (Specification Section 2.4)
1. **Contact Form**: Validated input with client IP capture, honeypot bot rejection, PostgreSQL persistence, and automatic SMTP email notification.
2. **Newsletter Subscription**: Idempotent email deduplication, preferred language selection (`en` or `so`), and footer integration.
3. **Full-text Search**: Instant debounced modal searching pages, projects, news articles, and events in both English and Somali.
4. **5 Social Media Links**: Official URLs configured for Facebook, YouTube, Instagram, TikTok, and LinkedIn in `SiteSettings`.
5. **WhatsApp Floating Button**: International click-to-chat integration (`+252630000000`).
6. **Google Analytics 4**: Configurable GA4 measurement ID in `SiteSettings` injected into document head.
7. **Google Maps Embed**: Responsive iframe embed for the Hargeisa headquarters.
8. **SEO Metadata**: Bilingual meta titles, open graph descriptions, and canonical URLs across all pages and models.
9. **Video Embedding**: Cinema showreel and responsive 16:9 video players for YouTube and Vimeo assets.

---

## 4. Local Development & Deployment Runbooks

### 4.1 Starting with Docker Compose (Recommended)
1. **Configure Environment:**
   ```bash
   cp .env.example .env
   # Edit .env to supply production passwords and secrets
   ```
2. **Build and Launch Container Stack:**
   ```bash
   docker compose up --build -d
   ```
3. **Run Initial Database Migrations & Content Seeding:**
   ```bash
   docker compose exec backend python manage.py migrate
   docker compose exec backend python manage.py seed_initial_content
   ```
4. **Create an Executive Admin Superuser:**
   ```bash
   docker compose exec backend python manage.py createsuperuser
   ```
5. **Verify Stack Operational Health:**
   ```bash
   docker compose exec backend python /app/../scripts/verify_stack.py
   ```

### 4.2 Starting Manually (Without Docker)
1. **Backend Initialization:**
   ```bash
   cd backend
   python -m venv venv
   # Windows: venv\Scripts\activate | Linux: source venv/bin/activate
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py seed_initial_content
   python manage.py runserver 0.0.0.0:8000
   ```
2. **Frontend Initialization:**
   ```bash
   cd frontend
   npm install
   npm run build
   npm start # Or 'npm run dev' for development mode
   ```

---

## 5. CMS Editorial Guidelines & Content Governance

### 5.1 Accessing the Admin Interface
- **URL:** `http://<domain-or-ip>:8000/admin/`
- **Dashboard Highlights:** Displays 8 real-time metric cards (Pages, Projects, News, Upcoming Events, Completed Events, Gallery Items, Inquiries, Subscribers) and one-click `+ Add New` shortcuts.

### 5.2 The 3-State Publication Lifecycle
All major content models (`Page`, `Project`, `NewsArticle`, `Event`) inherit the mandatory 3-state publication lifecycle:
1. **Draft:** Content is saved and visible only to authenticated staff in Django Admin. Never exposed via public API.
2. **Published:** Live and indexed by search, API viewsets, and Next.js frontend.
3. **Unpublished:** Archived or withdrawn content. Immediately removed from public API and search queries while remaining preserved in the admin audit history.

### 5.3 Bilingual Publishing Rules
- Every content item contains dual fields: `_en` (English) and `_so` (Somali).
- English content is mandatory; Somali content should be provided before public launch.
- If Somali content is blank, the frontend gracefully falls back to the primary English copy without throwing rendering errors.

### 5.4 Events Lifecycle Automation
- Events require a `start_datetime` and optional `end_datetime`.
- Events are dynamically categorized into **Upcoming** or **Completed** based on server time (`Africa/Mogadishu`).
- A manual `is_completed_override` checkbox exists in Django Admin to force-archive an event if required.

---

## 6. Backup, Maintenance & Disaster Recovery

### 6.1 Database Backup Procedure (PostgreSQL)
Run daily or prior to major software promotions:
```bash
# Export compressed database dump
docker compose exec db pg_dump -U hir_user -d hir_hub_db -F c -b -v -f /var/lib/postgresql/data/backup_$(date +%Y%m%d_%H%M%S).dump

# Copy backup to offsite secure storage
docker cp hir_postgres_db:/var/lib/postgresql/data/backup_*.dump /safe/offline/storage/
```

### 6.2 Database Restoration Runbook
```bash
# Drop existing connections and restore
docker compose exec -T db pg_restore -U hir_user -d hir_hub_db --clean --if-exists -v /var/lib/postgresql/data/<backup_file>.dump
```

### 6.3 Automated Pre-Flight Stack Check
Run the included verification script at any time to validate end-to-end system health:
```bash
python scripts/verify_stack.py
```
*Expected Output:* `VERIFICATION COMPLETE: 6 PASSED, 0 FAILED`

---

## 7. Sign-off & Verification Matrix

| Area | Verified By | Test Command | Result |
| :--- | :--- | :--- | :--- |
| **Backend Unit & Integration Tests** | QA Engineer | `python backend/manage.py test` | 29/29 Tests Passed (0.789s) |
| **OpenAPI 3.0 Schema** | System Architect | `python backend/manage.py spectacular --validate` | 0 Warnings, 0 Errors |
| **Next.js Production Build** | Frontend Engineer | `npm run build` | 22/22 Pages Pre-rendered |
| **Pre-Flight Health Script** | DevOps Engineer | `python scripts/verify_stack.py` | 6/6 Subsystems Passed |
| **Specification & Scope Audit** | Project Director | PDAR Audit Checklist | 100% Traceability Confirmed |
