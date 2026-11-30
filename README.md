# HIR Media & Innovation Hub

> **Empowering the next generation of creative storytellers, technological innovators, and digital leaders in Somaliland and the Horn of Africa.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2.15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Django](https://img.shields.io/badge/Django-5.1-092E20?style=flat&logo=django)](https://www.djangoproject.com/)
[![DRF](https://img.shields.io/badge/Django_REST_Framework-3.15-red?style=flat)](https://www.django-rest-framework.org/)
[![Python](https://img.shields.io/badge/Python-3.12-yellow?style=flat&logo=python)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-Proprietary-maroon?style=flat)](LICENSE)

---

## 🏛️ About the Organization

**HIR Media & Innovation Hub** is a premier creative media production agency and technology incubator based in Hargeisa, Somaliland. The platform bridges high-impact visual storytelling with forward-looking digital entrepreneurship across two foundational pillars:

1. **HIR Media**: Leading full-cycle cinematic documentaries, cultural oral heritage preservation, investigative journalism, digital campaigns, and youth-centered multimedia storytelling.
2. **HIR Innovation Hub**: A collaborative co-working ecosystem, hardware/software lab, and startup incubator providing technical training, mentorship, and cloud/IoT infrastructure for Somali developers and founders.

---

## 🚀 Key Platform Features

- **Institutional Design System**: Custom Somaliland-inspired luxury editorial palette (`hir-deep` `#512117`, `hir-gold` `#B99560`, `hir-supporting` `#70452F`, `hir-canvas` `#FAF8F5`, `hir-cream` `#EDE5DC`, `hir-charcoal` `#24211F`).
- **11 Public Canonical Routes**: Seamless responsive web experiences for branding, division showcases, dynamic case studies, insights, summits, and public contact.
- **Dedicated CMS Operations Dashboard (`/dashboard`)**: Full-featured administrative control center enabling non-technical editors to manage pages, articles, projects, summits, gallery media, partners, team profiles, inquiries, and settings without touching code.
- **Bilingual Content Architecture**: Native support for English (`_en`) and Somali (`_so`) across headlines, summaries, full narratives, and metadata.
- **Full SEO & Structured Data Engine**: Automated OpenGraph cards, Twitter preview cards, dynamic XML sitemaps, semantic tags, and JSON-LD schema generation across all public routes.
- **Multi-Axis Sorting & Filtering**: Real-time frontend search, division filters (`Media` vs `Hub`), publication status switches (`Published` vs `Draft`), and multi-dimensional sort controls (`Canonical Hierarchy`, `Chronological`, `Alphabetical`).
- **Resilient Django REST API**: Token-based authentication, Swagger/OpenAPI documentation via `drf-spectacular`, robust test coverage (36 unit/integration tests), and transactional media uploads.

---

## 📑 Public Website Architecture (11 Canonical Sections)

The public web experience adheres to a strict canonical navigation hierarchy:

| Route | Canonical Section | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Dynamic hero section, dual-pillar introduction, featured projects showcase, latest insight dispatches, upcoming events preview, and strategic partner marquee. |
| `/about` | **About** | Institutional origins, mission, vision, core values, leadership team, and advisory council. |
| `/media` | **Media Division** | Production capabilities, documentary reels, studio gear, and multimedia impact metrics. |
| `/hub` | **Innovation Hub** | Incubation tracks, co-working facility specs, community hackathons, and developer programs. |
| `/projects` | **Projects & Films** | Searchable portfolio of media productions, case studies, and agritech/IoT prototypes with filterable divisions and detail pages (`/projects/[slug]`). |
| `/news` | **News & Insights** | Editorial articles, industry reports, dispatches, and press announcements with slug routes (`/news/[slug]`). |
| `/events` | **Events & Summits** | Chronological calendar of tech summits, workshops, hackathons, and community meetups (`/events/[slug]`). |
| `/gallery` | **Media Gallery** | Categorized photo albums and video archives documenting workshops, production sets, and graduation ceremonies. |
| `/team` | **Team & Leadership** | Executive directors, creative leads, software engineers, and community managers with bilingual bios. |
| `/partners` | **Partners & Donors** | Institutional donors, international development agencies, university alliances, and corporate sponsors. |
| `/contact` | **Contact & Inquiries** | Direct contact channels, interactive Google Maps location, social links, and an inquiry submission form connected to the CMS inbox. |

---

## 🎛️ CMS Dashboard Overview (`/dashboard`)

Access the management dashboard at `http://localhost:3000/dashboard` (or in production at `/dashboard`). The dashboard features **10 integrated operational domains**:

```mermaid
flowchart TD
    Dashboard[HIR CMS Dashboard]
    Dashboard --> Overview[1. Overview & Live Telemetry]
    Dashboard --> Pages[2. Website Pages & Narrative]
    Dashboard --> Projects[3. Projects & Case Studies]
    Dashboard --> News[4. News & Editorial Articles]
    Dashboard --> Events[5. Events & Summits]
    Dashboard --> Gallery[6. Albums & Photos]
    Dashboard --> Partners[7. Strategic Partners Marquee]
    Dashboard --> Team[8. Leadership & Staff]
    Dashboard --> Messages[9. Inquiries Inbox]
    Dashboard --> Settings[10. Global Site Settings]
```

1. **Overview & Telemetry Tab**:
   - 5 Top-line KPI Cards: `Website Pages` (11 Canonical), `Projects & Films`, `News & Editorial`, `Events & Summits`, `Albums & Photos`.
   - Secondary institutional metrics: Partner strip count, team roster count, unread inquiries counter.
   - Quick action shortcut bar to jump directly into publishing workflows.
   - Live feeds of recent inquiries, case studies, and latest published stories.
2. **Website Pages Architecture Tab**:
   - Live editing of hero headlines, subheadlines, narrative summaries, and SEO metadata across all 11 core routes.
   - Category filtering (`Brand`, `Media`, `Network`) and canonical hierarchy ordering.
3. **Projects Manager Tab**:
   - Create, edit, and archive case studies and documentary productions.
   - Controls: Division filter (`Media`, `Hub`), publication status (`Published`, `Draft`), search, and sorting (`Featured First`, `Newest`, `Oldest`, `A–Z`).
4. **News & Editorial Tab**:
   - Long-form markdown/WYSIWYG article management, lead story pinning (`is_featured`), and draft controls.
5. **Events Manager Tab**:
   - Date pickers, venue details, agenda highlight lists, and direct links to photo albums.
6. **Gallery & Media Tab**:
   - Event-based albums, batch photo and video uploads, cover image selection, and captions.
7. **Partners Manager Tab**:
   - Organization logo upload, priority display ordering, external website URLs, and partner strip toggles.
8. **Team & Staff Tab**:
   - Staff bios in English & Somali, position titles, division badges, and executive roster ordering.
9. **Inquiries Inbox**:
   - Status filters (`New`, `Read`, `Archived`), contact metadata inspection, and email reply triggers.
10. **Site Settings Tab**:
    - Global site title, phone, physical address, social handles (YouTube, TikTok, Facebook, LinkedIn), and WhatsApp direct message links.

---

## 💻 Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server-Side Rendering & Static Site Generation)
- **UI Library**: [React 18](https://react.dev/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Icons & Motion**: [Lucide React](https://lucide.dev/) & [Framer Motion](https://www.framer.com/motion/)
- **Type Safety**: TypeScript 5.x

### Backend
- **Core**: [Django 5.1](https://www.djangoproject.com/)
- **API**: [Django REST Framework 3.15](https://www.django-rest-framework.org/)
- **CORS & Filtering**: `django-cors-headers`, `django-filter`
- **Schema & Documentation**: `drf-spectacular` (OpenAPI 3.0 / Swagger UI at `/api/v1/schema/swagger-ui/`)
- **Database**: SQLite (Local Development) / PostgreSQL (Production)
- **Media Storage**: Local media file handling (Dev) / Cloudinary integration (Production ready)

---

## 🛠️ Getting Started Locally

### Prerequisites
- **Node.js**: v18.17+ or v20.x
- **Python**: v3.11 or v3.12
- **Git**: Installed and configured

### 1. Clone the Repository
```bash
git clone https://github.com/Khaalid245/Hir_innovation.git
cd Hir_innovation
```

### 2. Backend Setup (Django REST Framework)

```bash
# Navigate to backend directory
cd backend

# Create and activate a Python virtual environment
# Windows (PowerShell):
python -m venv venv
.\venv\Scripts\Activate.ps1

# Linux / macOS:
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Apply database migrations
python manage.py migrate

# Seed initial 11 website sections, sample projects, articles, and team
python manage.py seed_initial_content

# Create a superuser for admin/CMS access
python manage.py createsuperuser

# Start the Django development server (runs on port 8000)
python manage.py runserver 127.0.0.1:8000
```

*Backend API will be available at:* `http://127.0.0.1:8000/api/v1/`  
*Swagger API Documentation:* `http://127.0.0.1:8000/api/v1/schema/swagger-ui/`  
*Django Admin Portal:* `http://127.0.0.1:8000/admin/`

---

### 3. Frontend Setup (Next.js 14)

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install npm packages
npm install

# Start the Next.js development server (runs on port 3000)
npm run dev
```

*Public Website:* `http://localhost:3000`  
*CMS Dashboard:* `http://localhost:3000/dashboard`

---

## 🧪 Testing & Verification

The project includes automated verification across both backend services and frontend bundles:

### Backend Tests (Django)
Run the 36-test suite covering authentication, API endpoints, serialization, sorting, and contact inquiries:
```bash
cd backend
python manage.py test
```
*Expected Result:*
```
Found 36 test(s).
Ran 36 tests in ~3.5s — OK (All 36 Passed)
```

### Frontend Build Verification
Verify type safety, static generation, and build integrity:
```bash
cd frontend
npm run build
```
*Expected Result:* Zero TypeScript errors, 27/27 static and dynamic pages compiled successfully.

---

## 📁 Repository Directory Structure

```
Hir_innovation/
├── backend/
│   ├── apps/
│   │   ├── accounts/          # User authentication and profile tokens
│   │   ├── content/           # Pages, Projects, Articles, Events, Gallery, Team, Partners
│   │   │   ├── management/    # seed_initial_content command
│   │   │   ├── models.py      # Core data models with bilingual fields
│   │   │   ├── views.py       # DRF ViewSets with multi-axis filtering & ordering
│   │   │   └── tests.py       # Django test suite
│   │   └── core/              # Global settings & Dashboard telemetry views
│   ├── hir_backend/           # Root Django settings, wsgi, asgi, and URL router
│   ├── media/                 # User-uploaded gallery images, banners, and logos
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/               # Next.js 14 App Router routes
│   │   │   ├── page.tsx       # Homepage (/)
│   │   │   ├── about/         # About page (/about)
│   │   │   ├── media/         # Media division (/media)
│   │   │   ├── hub/           # Innovation hub (/hub)
│   │   │   ├── projects/      # Projects list & [slug] details
│   │   │   ├── news/          # News list & [slug] details
│   │   │   ├── events/        # Events list & [slug] details
│   │   │   ├── gallery/       # Media gallery (/gallery)
│   │   │   ├── team/          # Leadership & staff (/team)
│   │   │   ├── partners/      # Strategic partners (/partners)
│   │   │   ├── contact/       # Contact & inquiry form (/contact)
│   │   │   └── dashboard/     # Full CMS Dashboard (/dashboard)
│   │   ├── components/        # UI components, layout headers, and dashboard tabs
│   │   │   └── dashboard/     # Individual manager tabs for all 10 CMS domains
│   │   └── lib/               # TypeScript interfaces, API fetchers, and constants
│   ├── tailwind.config.ts     # Brand color tokens & typography scale
│   ├── package.json
│   └── tsconfig.json
├── docs/                      # Technical specifications & architecture decision records
├── scripts/                   # Verification & health check utilities
└── README.md                  # Main project documentation
```

---

## 🎨 Brand Design Tokens

| Token Name | Hex Code | Purpose & Semantic Application |
| :--- | :--- | :--- |
| `hir-deep` | `#512117` | Deep Maroon / Mahogany — primary brand color, headlines, active buttons |
| `hir-gold` | `#B99560` | Warm Somaliland Gold — highlights, badges, primary CTA accents |
| `hir-supporting` | `#70452F` | Earth Ochre — subheaders, division tags, secondary icons |
| `hir-canvas` | `#FAF8F5` | Off-White Linen — main page background, card surfaces |
| `hir-cream` | `#EDE5DC` | Soft Cream — borders, dividers, subtle pill backgrounds |
| `hir-charcoal` | `#24211F` | Deep Charcoal — body copy, high-contrast readable typography |

---

## 🔒 Security & Governance

- Passwords, secret keys, and credentials are strictly managed via environment variables (`.env`).
- Production deployments require explicit Project Owner approval gates for infrastructure or database modifications.
- Cross-Origin Resource Sharing (CORS) is configured to permit only authorized development and production origins.

---

## 📄 License & Organization

Copyright © 2026 **HIR Media & Innovation Hub**, Hargeisa, Somaliland. All rights reserved.  
Unauthorized copying, modification, distribution, or public display of proprietary source code is strictly prohibited.
