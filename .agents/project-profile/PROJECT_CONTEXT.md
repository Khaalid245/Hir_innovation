# Project Context

## Project Identity
- Name: HIR Media & Innovation Hub Corporate Website
- Type: web (Next.js Frontend + Django/DRF Backend)
- Business/domain: Corporate Digital Platform (Media Production & Innovation Hub)
- Primary users: Public visitors, Clients, Partners, HIR Staff & Administrators
- Project owner: Human Project Owner / HIR Media & Innovation Hub (Hargeisa, Somaliland)

## Goals and Success Measures
- Unified corporate platform presenting two distinct divisions: HIR Media and HIR Innovation Hub.
- Fully bilingual digital experience (English primary, Somali secondary).
- Centralized, customized Django Admin CMS empowering non-technical staff to manage all content, bilingual data, media, and submissions.
- Seamless public experience with 11 core sections and 9 mandatory interactive features.

## Approved Technology Stack Baseline
- Frontend: Next.js (App Router, SSR/SSG), TypeScript, Tailwind CSS, Framer Motion
- Backend: Python, Django, Django REST Framework (DRF), customized Django Admin
- Database: PostgreSQL
- Media Storage: Cloudinary (or equivalent)
- Infrastructure: Docker, Docker Compose, Nginx (reverse proxy & static server), Let's Encrypt SSL
- Deployment: Frontend on Vercel (or equivalent), Backend/DB on DigitalOcean VPS (or equivalent)
- Integrations: Google Analytics 4, Google Maps Embed, WhatsApp chat, external video (YouTube/Vimeo)

## Source-of-Truth Documents (Cryptographic Audit & Approval Ledger)
| Document Title | Declared Version | Revision Date | SHA-256 Hash (Normalized) | Approval Status | Integrity Status | Source Location |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HIR Media & Innovation Hub Website Implementation Specification | 2.0 | Consolidated | `1b71035ad754d3174cc4bc097e632ec3448ae1270f327dfa0a07cbeaa63367a8` | APPROVED_BASELINE | VERIFIED_INTETACT | `docs/HIR_Media_Innovation_Hub_Website_Implementation_Specification_v2.0.docx` |
| Approved Figma Prototype | Verified | 2026-11-29 | File Key: `RO1OblFLFCruUx6Jyx9dwe` | VERIFIED_ACTIVE | VERIFIED_INTACT | `https://www.figma.com/design/RO1OblFLFCruUx6Jyx9dwe` |

## Active Conflict Escalation Records (CER)
| Conflict ID | Document A vs. Document B | Affected Requirements | Severity | PO Decision Status |
| :--- | :--- | :--- | :--- | :--- |
| CER-01 | v1.1 vs v2.0 / S9 | Individual detail pages (Projects only vs Projects, News, Events) | LOW | Resolved in v2.0: Projects, News, and Events confirmed |
| CER-02 | v1.1 vs v2.0 / S9 | Scope of public features (social/whatsapp only vs 9 mandatory features) | MEDIUM | Resolved in v2.0: 9 mandatory features confirmed |
| CER-03 | v1.1 vs v2.0 | Language publishing (independent publication vs single record with fallback) | MEDIUM | Pending PO confirmation on fallback vs strict suppression |
| CER-04 | v1.1 vs v2.0 | Administrative API vs Django Admin sole interface | LOW | Resolved in v2.0: Django Admin is sole CMS interface |

## Project Onboarding Gate Baseline & Codebase Reconciliation
- Fully Implemented Features: None (Fresh project initialization)
- Missing Features (SRS Scope): All 11 public sections, 9 mandatory features, bilingual CMS, DRF API
- Partially Implemented Features: None
- Technical Deviations from Specs: None
- Outdated / Vulnerable Dependencies: None
- Existing Defects & Test Failures: None

## Epistemic Classification (PDAR Baseline)
- Confirmed Facts: Single platform, two divisions, Django+DRF backend, Next.js frontend, PostgreSQL, 11 sections, 9 features.
- Working Assumptions: Content managed via customized Django Admin; English fallback for missing Somali content; Cloudinary media hosting.
- Non-Binding Recommendations: Implement per-language publish toggle to prevent untranslated content leakage; use PostgreSQL unaccent/trigram search for Somali text.
- Unresolved Questions & Blockers: Intake of Figma design prototype to extract exact components, layout, typography, and color tokens.

## Constraints
- Budget: Standard hosting / cloud tiers
- Timeline / Milestones: 7 phases, estimated 5-7 weeks
- Compliance / Privacy: Secure handling of contact form messages and subscriber emails
- Hosting & Deployment: Docker Compose, Nginx, Let's Encrypt, Vercel/VPS
- Accessibility (WCAG): Semantic HTML, keyboard navigation, high-contrast brand styling
- Languages: English (primary), Somali (secondary Latin script, LTR)
