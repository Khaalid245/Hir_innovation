# Extracted Specification: HIR Media Innovation Hub Website Implementation Specification v2.0
Source SHA-256: 1b71035ad754d3174cc4bc097e632ec3448ae1270f327dfa0a07cbeaa63367a8

HIR MEDIA & INNOVATION HUB

Website Implementation Specification


## Revision History


## Validation Summary

This specification was checked against the source documents that were actually available. The original Website Development Brief and the approved Figma prototype were not supplied, and the v1.2 file is no longer available. This specification is therefore not fully source-verified. Requirements that the project instructions state as brief requirements are labeled [Mandatory], but their wording could not be checked against the brief. Requirements found only in the earlier implementation documents are labeled [Not Verified]. Twenty-two decisions remain open and none was resolved in this version. Full results are in Section 12.5.


## Requirement Classification

Every requirement and technical statement in this document carries one of the following classifications. The traceability appendix (Section 12.4) records the classification of each requirement.

Where information is missing, this document states: Not specified in the supplied source documents. This requires confirmation before implementation.

Source codes used in this document: S1 original brief, S2 Figma prototype, S3 v1.1, S4 v1.2, S5 v1.3, S6 v1.3 change log, S7 v1.3 QA report, S8 v1.3 validation workbook, S9 project instructions given in this conversation. Availability is recorded in Section 12.3.


# 1. Project Purpose

[Approved] One organization with two divisions and one official corporate website (project instructions, S9). The purpose text below is carried from v1.1 section 1 (S3); the original brief was not supplied.

The purpose of this project is to develop a modern, responsive digital corporate platform for HIR Media & Innovation Hub.

The platform will bring together two distinct organizational divisions under one institutional identity:

(a)  HIR Media – Media production, creative services and visual communication.

(b)  HIR Innovation Hub – Innovation, knowledge sharing, training and community development.

The platform must provide a professional public website and a centralized content management system that allows authorized staff to manage website content independently.


## 1.1 Source Documents and Authority

This document is based on the following source documents:

Order of precedence and handling of conflicts:

1.1.1	The original Website Development Brief controls business requirements and website scope. Nothing in this document may change, reduce or extend them.

1.1.2	The approved Figma prototype controls visual design.

1.1.3	Existing implementation documents are supporting references. A change log, QA report or validation workbook is not proof that a requirement exists in the brief.

1.1.4	When sources conflict, the conflict is recorded in Section 12.2 with the source that controls it. It is not resolved silently. Where the controlling source was not supplied, the conflict stays open.

1.1.5	A technical detail that the sources do not define is classified [Proposed] or [Open]. It is not an approved decision until the project owner approves it.

1.1.6	Any change to scope, requirements or the approved technology stack requires an agreed scope change (Section 11).


# 2. Project Scope

This section defines the scope of the website: its public sections, its languages, the content management system and the public features required by the original brief.


## 2.1 Public Website

[Approved] The website will contain the following 11 main sections (project instructions, S9; v1.1 section 2.1). The original brief was not supplied, so the sections are not verified against it. No section may be removed, renamed or combined without explicit support from the source documents.

[Not Verified] Projects, News & Insights and Events each have individual public detail pages. v1.1 states a detail page explicitly only for projects (section 3.5). The project instructions state it for all three. The brief was not supplied, so this is recorded as conflict C1 (Section 12.2) and is preserved as instructed.

The Home, About Us, HIR Media and Innovation Hub pages are managed as website pages (Section 3.3).


## 2.2 Website Languages

[Approved] The platform must support two languages (project instructions, S9; v1.1 section 2.2):

[Not Verified] The bilingual content requirement covers website pages, news articles, projects, events and other relevant website content. Visitors can use the website in either language, and administrators can manage the English and Somali versions of content in the administration dashboard. No additional language is in scope.

[Open] The source documents do not define the translation workflow, who translates or approves Somali content, or the rules for publishing a language version. These are not approved and are recorded as open decisions in Appendix A. The proposed technical approach for storing and retrieving both languages is in Section 5.6.


## 2.3 Content Management System

[Approved] A centralized administration dashboard will be developed using customized Django Admin (project instructions, S9; v1.1 section 2.3).

[Not Verified] The CMS must be simple, intuitive and accessible to non-technical staff (v1.1 section 2.3).

[Not Verified] The administration system will allow authorized staff to manage the content displayed on the public website without requiring direct changes to the source code.

Django Admin provides the administration foundation (authentication, permissions, forms, list views, filters and search). The HIR Media dashboard overview, quick actions, bilingual editing, publish and unpublish actions, media library and staff-friendly interface are not provided by default Django Admin and must be implemented as customizations, as defined in Section 5.2.


## 2.4 Public Website Features

The project instructions (S9) state that the original brief requires the following public features. The brief was not supplied, so their wording is [Not Verified]. v1.1 mentions only social media links and a WhatsApp number (section 3.11), which is recorded as conflict C2 (Section 12.2). The features are kept as [Mandatory] on the basis of the project instructions.


### 2.4.1 Contact Form

2.4.1.1	[Mandatory] Visitors can submit contact messages from the Contact Us page.

2.4.1.2	[Proposed] Form fields: name, email address, subject and message, with an optional phone number. All input is validated on the server.

2.4.1.3	[Proposed] Handling: each submission is saved to the database first, so no message is lost, and then an email notification is sent to the staff recipient address or addresses configured in Website Settings. A failed email does not discard the saved message.

2.4.1.4	[Proposed] Authorized staff view and manage messages in Django Admin (status: new, read, archived).

2.4.1.5	[Proposed] Abuse protection: a honeypot field and request throttling on the submission endpoint.

2.4.1.6	[Open] Staff recipient address(es), the outgoing email service, any CAPTCHA requirement and the message retention period.


### 2.4.2 Newsletter Subscription

2.4.2.1	[Mandatory] Visitors can subscribe to the newsletter.

2.4.2.2	[Proposed] Subscription data: email address (unique, case-insensitive), preferred language (English or Somali), status (active or unsubscribed), subscription date and the page of origin. A consent confirmation accompanies the submission.

2.4.2.3	[Proposed] Management: authorized staff view, search, filter, export (CSV) and unsubscribe or delete subscribers in Django Admin. Duplicate submissions are handled without creating duplicate records.

2.4.2.4	[Open] Whether confirmation by email (double opt-in) is required, the unsubscribe mechanism, and whether subscribers are synchronized to an external email-campaign service. Sending newsletters is not defined by the brief and is not part of this implementation unless the owner adds it by scope change.


### 2.4.3 Website Search

2.4.3.1	[Mandatory] Visitors can search relevant website content.

2.4.3.2	[Proposed] Searchable content: published pages, news articles, projects and events, in the visitor's selected language. Results show the content type, title and a short excerpt linking to the detail page.

2.4.3.3	[Proposed] Implementation: a public search API endpoint backed by PostgreSQL text search. Only published content is searched or returned.

2.4.3.4	[Open] The final list of searchable content types and the PostgreSQL search configuration for Somali text.


### 2.4.4 Social Media Integration

The website must link to the organization's social media accounts:

2.4.4.1	[Mandatory] Facebook

2.4.4.2	[Mandatory] YouTube

2.4.4.3	[Mandatory] Instagram

2.4.4.4	[Mandatory] TikTok

2.4.4.5	[Mandatory] LinkedIn

2.4.4.6	[Proposed] The five account URLs are managed in Website Settings and displayed as icon links in the locations shown in Figma. A link is displayed only when its URL has been entered.

2.4.4.7	[Open] Whether embedded social feeds are required. The brief is treated as requiring links only.


### 2.4.5 WhatsApp Integration

2.4.5.1	[Mandatory] A WhatsApp contact button must be available on the website.

2.4.5.2	[Proposed] The WhatsApp number is managed in Website Settings in international format. The button opens a WhatsApp chat link for that number and is placed as shown in Figma. An optional pre-filled message may be configured.


### 2.4.6 Google Analytics

2.4.6.1	[Mandatory] The required Google Analytics integration configuration must be documented.

2.4.6.2	[Proposed] The Google Analytics measurement ID is held as a configuration value (environment variable or Website Settings). The analytics script loads only in the production environment, and page views are recorded on page navigation in the Next.js frontend.

2.4.6.3	[Open] The Google Analytics property and owner account, and whether a cookie-consent notice is required.


### 2.4.7 Google Maps

2.4.7.1	[Mandatory] The Contact Us page must show the organization's location with a map.

2.4.7.2	[Proposed] The address and the map location (embed link or coordinates) of the Hargeisa office are managed in Website Settings, and the map is displayed as an embedded Google Map.

2.4.7.3	[Open] Whether a Google Maps API key is required for the chosen embed method.


### 2.4.8 Search Engine Optimization (SEO)

Every public page and every content item with a detail page must support the following editable metadata:

2.4.8.1	[Mandatory] Page title (SEO title).

2.4.8.2	[Mandatory] Meta description.

2.4.8.3	[Mandatory] URL slug (for content items with detail pages).

2.4.8.4	[Mandatory] Social sharing image and title (Open Graph).

2.4.8.5	[Proposed] SEO title and meta description are bilingual. If an SEO field is empty, the system falls back to the content title and excerpt.

2.4.8.6	[Proposed] The website also provides a generated XML sitemap listing published content, a robots file, canonical URLs, and language alternate links (hreflang) between the English and Somali versions.


### 2.4.9 Video Embedding

2.4.9.1	[Mandatory] The website must support appropriate video embedding for website content (projects, gallery, events and news).

2.4.9.2	[Proposed] Administrators paste a video link from a supported video-hosting platform. The backend validates it against an allowed list (YouTube and Vimeo) and stores it as an external video asset in the media library. The frontend displays a responsive, lazy-loaded embedded player.

2.4.9.3	[Open] Confirmation that YouTube and Vimeo are the intended platforms.


# 3. Admin Dashboard Requirements

[Not Verified] The capability lists in this section are carried from v1.1 section 3 (S3). The original brief was not supplied, so they are not verified against it. Items marked [Proposed] or [Open] are not source requirements. This section defines what authorized HIR staff must be able to do in the administration dashboard. Each subsection lists the required capabilities, states what staff manage, and states how the Django Admin customization delivers them. Django Admin provides the foundation only. The custom dashboard overview, bilingual editing, publish and unpublish actions, media library and staff-friendly screens do not exist in default Django Admin and must be implemented, as defined in Section 5.2.

Content that has a publishing state (pages, news articles, projects and events) follows the Draft, Published and Unpublished workflow in Section 4. Gallery items, team members and partners use a simple published setting.


## 3.1 Authentication

The dashboard must provide:

3.1.1	[Not Verified] Secure administrator login.

3.1.2	[Not Verified] Protected dashboard routes.

3.1.3	[Not Verified] Secure logout.

3.1.4	[Not Verified] Password management.

3.1.5	[Not Verified] Restricted access to authorized administrators.

Public visitors must not have access to the administration dashboard. Staff manage their own passwords; the administrator accounts and their access levels are managed by an authorized administrator.

3.1.6	[Proposed] Authentication uses Django authentication with staff accounts. Access levels are managed through Django groups and permissions, and publishing is controlled by a dedicated permission (Section 4.4). Failed-login throttling and a non-default admin address are applied.

3.1.7	[Open] The number of staff accounts and the roles and permissions required (Appendix A).

Public website display: none. The dashboard is not part of the public website.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.2 Dashboard Overview

The dashboard homepage should display:

3.2.1	[Not Verified] Total projects.

3.2.2	[Not Verified] Total news articles.

3.2.3	[Not Verified] Total events.

3.2.4	[Not Verified] Total gallery items.

3.2.5	[Not Verified] Total team members.

3.2.6	[Not Verified] Total partners.

3.2.7	[Not Verified] Quick actions for creating new content.

Staff use the overview to see the amount of content on the website and to start creating new content in one step.

3.2.8	[Proposed] Default Django Admin does not provide content counts or quick actions. The admin index page is customized to compute the six totals from the database and show them as summary cards, with one quick-action button per content type linking to its creation form. Quick actions are shown only to staff who have permission to add that content type. A Draft and Published breakdown on each card is an optional enhancement.

Public website display: none. The overview is an administration screen.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.3 Page Management

Administrators should be able to:

3.3.1	[Not Verified] View existing website pages.

3.3.2	[Not Verified] Edit page titles and descriptions.

3.3.3	[Not Verified] Update page images.

3.3.4	[Not Verified] Update content in English and Somali.

3.3.5	[Not Verified] Save changes and publish updates.

Staff manage the text and images of the public website pages. Pages follow the Draft, Published and Unpublished workflow.

3.3.6	[Proposed] Pages correspond to the fixed website sections. Staff edit existing pages but cannot create or delete them, because each page is tied to a route in the frontend. Each page record holds its bilingual title, description and content, its images selected from the media library, and its SEO fields (Section 2.4.8).

3.3.7	[Open] The exact editable fields for each page, which must be derived from the approved Figma layouts.

Public website display: the text and images of each website page, in the visitor's selected language.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.4 News & Insights Management

Administrators should be able to:

3.4.1	[Not Verified] Create news articles.

3.4.2	[Not Verified] Edit existing articles.

3.4.3	[Not Verified] Add titles and descriptions.

3.4.4	[Not Verified] Upload featured images.

3.4.5	[Not Verified] Add article content.

3.4.6	[Not Verified] Select publication language.

3.4.7	[Not Verified] Publish and unpublish articles.

3.4.8	[Not Verified] Delete articles.

Staff manage the news and insights articles shown in the News & Insights section, including each article's own public detail page. Articles follow the Draft, Published and Unpublished workflow.

3.4.9	[Proposed] Each article is a single record holding its English and Somali versions (Section 5.6). Selecting the publication language is implemented as choosing which language versions are completed and available to visitors.

3.4.10	[Open] The language publication rules and whether each language version needs its own publish control (Appendix A). These rules are not approved.

Public website display: the News & Insights section lists published articles. Each published article has a public detail page (see conflict C1, Section 12.2).

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.5 Projects Management

Administrators should be able to:

3.5.1	[Not Verified] Create new projects.

3.5.2	[Not Verified] Add project titles and descriptions.

3.5.3	[Not Verified] Select the relevant division.

3.5.4	[Not Verified] Upload project cover images.

3.5.5	[Not Verified] Add project photographs and videos.

3.5.6	[Not Verified] Update project information.

3.5.7	[Not Verified] Publish or unpublish projects.

Each project must have its own public detail page. Staff manage project content, the division it belongs to, and its cover image, photographs and videos. Projects follow the Draft, Published and Unpublished workflow.

3.5.8	[Proposed] The division is a required choice (HIR Media or HIR Innovation Hub). Photographs and videos are attached from the media library as an ordered set with optional captions.

Public website display: the Our Projects section lists published projects with their division. Each published project has its own public detail page with its cover image, description, photographs and videos.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.6 Events Management

Administrators should be able to:

3.6.1	[Not Verified] Create new events.

3.6.2	[Not Verified] Add event titles and descriptions.

3.6.3	[Not Verified] Upload event banners and photographs.

3.6.4	[Not Verified] Set event dates and times.

3.6.5	[Not Verified] Add event locations.

3.6.6	[Not Verified] Add relevant division or category.

3.6.7	[Not Verified] Publish or unpublish events.

3.6.8	[Not Verified] Update event information.

3.6.9	[Not Verified] Mark events as completed.

The public website should distinguish upcoming events from completed events. Each event has its own public detail page. Staff manage event details, dates, locations and images. Events follow the Draft, Published and Unpublished workflow.

3.6.10	[Proposed] An event is shown as completed when staff mark it completed, or when its end date has passed. Otherwise it is shown as upcoming.

Public website display: the Events section shows published events with upcoming and completed events distinguished. Each published event has a public detail page (see conflict C1, Section 12.2).

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.7 Gallery Management

Administrators should be able to:

3.7.1	[Not Verified] Upload photographs.

3.7.2	[Not Verified] Add video links or supported video content.

3.7.3	[Not Verified] Add titles and descriptions.

3.7.4	[Not Verified] Organize media into categories.

3.7.5	[Not Verified] Edit gallery information.

3.7.6	[Not Verified] Remove media items.

Staff manage the photographs and videos shown in the Gallery section and the categories that organize them.

3.7.7	[Proposed] Gallery items select their photograph or video from the media library, belong to a category, have an editable display order, and use a simple published setting. Category filters and image previews are provided in the admin list.

Public website display: the Gallery section shows published photographs and videos by category.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.8 Team Management

Administrators should be able to:

3.8.1	[Not Verified] Add team members.

3.8.2	[Not Verified] Upload profile photographs.

3.8.3	[Not Verified] Add names and professional positions.

3.8.4	[Not Verified] Add biographies.

3.8.5	[Not Verified] Edit and remove team profiles.

Staff manage the team member profiles shown in the Our Team section.

3.8.6	[Proposed] Positions and biographies are bilingual. Display order is editable, and each profile uses a simple published setting.

Public website display: the Our Team section shows team member names, positions, photographs and biographies.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.9 Partners Management

Administrators should be able to:

3.9.1	[Not Verified] Add partner organizations.

3.9.2	[Not Verified] Upload partner logos.

3.9.3	[Not Verified] Add organization names.

3.9.4	[Not Verified] Add descriptions and website links.

3.9.5	[Not Verified] Update or remove partner information.

Staff manage the partner organizations shown in the Partners section.

3.9.6	[Proposed] Partner descriptions are bilingual. Display order is editable, and each partner uses a simple published setting.

Public website display: the Partners section shows partner names, logos, descriptions and website links.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.10 Media Library

The CMS should provide a centralized media library. Authorized staff should be able to:

3.10.1	[Not Verified] Upload images.

3.10.2	[Not Verified] Upload supported video files or add external video links.

3.10.3	[Not Verified] View uploaded media.

3.10.4	[Not Verified] Search and reuse existing media.

3.10.5	[Not Verified] Add alternative text and descriptions.

3.10.6	[Not Verified] Remove unused media where appropriate.

Large video files should preferably be embedded from supported video-hosting platforms rather than uploaded directly to the application server.

Staff upload, organize, select and remove the images and videos used across all content modules. Cloudinary provides storage, optimization and delivery of media files. It does not provide the media library experience described here, so the following behavior must be implemented in the Django backend and Django Admin:

3.10.7	[Open] Permitted file formats, maximum image size, maximum size and formats for directly uploaded video, and whether deleted assets are permanently removed from Cloudinary or retained for recovery (Appendix A).

Public website display: media appears wherever a content module uses it. The library itself is not public.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.11 Website Settings

Administrators should be able to manage:

3.11.1	[Not Verified] Website contact information.

3.11.2	[Not Verified] Social media links (Facebook, YouTube, Instagram, TikTok and LinkedIn; v1.1 says social media links, and the platforms are named in the project instructions).

3.11.3	[Not Verified] WhatsApp contact number.

3.11.4	[Not Verified] Basic website information.

3.11.5	[Not Verified] Logo and selected website assets.

Staff manage the organization-wide information shown across the website, such as contact details in the header, footer and Contact Us page.

3.11.6	[Proposed] Website Settings is a single record that cannot be duplicated or deleted. It holds: contact email, phone and address; contact-form recipient addresses; the five social media URLs (Section 2.4.4); the WhatsApp number; the map location; the Google Analytics measurement ID; the site name and bilingual tagline; the logo and favicon; and default SEO values.

Public website display: contact information, social media links, the WhatsApp contact button, the logo and basic website information appear across the website. Their exact positions follow Figma, which was not supplied.

[Open] Permissions: Not specified in the supplied source documents. This requires confirmation before implementation (Appendix A item 1).


## 3.12 Contact Message Management

[Mandatory] Contact messages submitted through the website must be handled and delivered to authorized staff (project instructions, S9; Section 2.4.1). The administration screens below are the proposed means:

3.12.1	[Proposed] Messages are listed with name, email, subject, date and status, can be searched and filtered, and can be marked new, read or archived. Public visitors cannot read messages, and messages cannot be created or edited from the admin.


## 3.13 Newsletter Subscriber Management

[Mandatory] Newsletter subscription submissions must be managed (project instructions, S9; Section 2.4.2). The administration screens below are the proposed means for authorized staff:

3.13.1	[Proposed] Subscribers are listed with email, language, status and date, can be searched and filtered, exported as CSV by authorized staff, and unsubscribed or deleted.

[Proposed] Sections 3.12 and 3.13 are administration capabilities that follow from the contact form and newsletter subscription required by the brief. They are not separate content modules for the public website.


# 4. Content Publishing Workflow

This section defines how content moves from draft to the public website, and how the backend keeps unpublished content hidden from visitors.


## 4.1 Workflow

[Not Verified] The CMS should use a simple publishing process (v1.1 section 4):

Administrator Login → Django Admin Dashboard → Select Content Module → Create or Edit Content → Save Draft → Publish → Public Website

Published content should become available on the corresponding public website section. Unpublished content must not appear in public listings.

The backend must enforce publishing permissions and ensure that unpublished content is not exposed through public API endpoints.


## 4.2 Content States

[Mandatory] Publishable content (news articles, projects, events and pages) has one of three states (project instructions, S9: draft, published and unpublished content):

Editing existing content is allowed in every state. Changes to published content take effect on the public website when saved, and staff can return an item to Unpublished at any time.

4.2.1	[Proposed] Team members, partners and gallery items use a simple published setting. The sources do not require a publishing state for them.


## 4.3 Implementation in Django Models

4.3.1	[Proposed] Publishable models share a common base that provides a status field (draft, published, unpublished) and a publication date that is set when the item is first published.

4.3.2	[Proposed] The base provides a model manager method that returns only published items. All public code paths use this method, so a developer cannot accidentally query unpublished content for the public website.

4.3.3	[Proposed] Items with detail pages use a slug that is unique and does not change after first publication.


## 4.4 Implementation in Django Admin

4.4.1	[Proposed] Every publishable module provides bulk actions “Publish selected” and “Unpublish selected”, and lists show a status column with a status filter.

4.4.2	[Proposed] Publishing is controlled by a dedicated Django permission. Staff without it can save drafts but cannot publish or unpublish. The permissions enforce the requirement that the backend controls who may publish.


## 4.5 Implementation in Django REST Framework

4.5.1	[Proposed] Public endpoints are read-only and return only published items, using the published-only queryset described above. A request for an unpublished item returns a not-found response, not an error that reveals it exists.

4.5.2	[Proposed] Related data follows the same rule: media attached to an unpublished project, gallery items that are unpublished, and search results never include unpublished content.

4.5.3	[Proposed] Public endpoints accept only read requests, with two exceptions: submission of the contact form and the newsletter form, which are create-only and throttled. No public endpoint can create, change or delete content.

4.5.4	[Proposed] Content is managed only through Django Admin. If a separate administrative API is added in future, it must require authentication and permission checks and be kept apart from the public endpoints.


## 4.6 Verification

Automated tests must confirm, for every publishable content type, that draft and unpublished items are absent from list endpoints, detail endpoints, search results and the sitemap, and that they appear after publishing.


# 5. Proposed Technical Architecture

[Approved] The technology stack below is the approved technology direction (project instructions, S9; v1.1 section 5). Django is the backend framework, Django REST Framework is the API framework and Django Admin is the administration dashboard. No other CMS or backend framework is used.

[Open] The stack names Vercel, DigitalOcean and Cloudinary “or equivalent”. The hosting providers, media storage provider and service accounts are not confirmed in the supplied source documents (Appendix A item 18). The technology is approved; the provider and account choices are not.

Node.js may be used as the development and build runtime required by Next.js. It is not used as the backend and does not replace Django.


## 5.1 Backend Architecture

Django will serve as the main backend framework and Django REST Framework will provide the APIs required for communication between the backend and the Next.js frontend.

The backend will handle:

5.1.1	[Not Verified] Content management and business logic.

5.1.2	[Not Verified] Database operations.

5.1.3	[Not Verified] Administrator authentication and permissions.

5.1.4	[Not Verified] Public website API endpoints.

5.1.5	[Not Verified] Content publishing and visibility.

5.1.6	[Not Verified] Media management integration.

5.1.7	[Not Verified] Contact form, newsletter and search handling.

5.1.8	[Not Verified] Input validation and data protection.


## 5.2 Administration Dashboard Architecture

Django Admin will provide the initial administration interface for HIR Media staff. It supplies the foundation (authentication, permissions, model forms, list views, filters, search and an action log). The following requirements are not available in default Django Admin and must be implemented through customization.

The dashboard must be configured with appropriate forms, list views, filters, search functionality and permissions to make content management straightforward for authorized staff.


## 5.3 Database Architecture

PostgreSQL will serve as the primary relational database.

Django models will define the website's data structure and relationships.

The database must support bilingual content, content publishing status, project divisions, event information, gallery items, team members and partner organizations. It must also store media assets, website settings, contact messages and newsletter subscribers.


## 5.4 API Architecture

Django REST Framework will provide the API layer.

The API must support the operations required by the public website, including retrieving published pages, news, projects, events, gallery items, team information, partners and website settings, searching published content, and receiving contact form and newsletter submissions.

5.4.1	[Proposed] The API is versioned, returns JSON, paginates lists and accepts a language parameter (Section 5.6).

5.4.2	[Proposed] API documentation is generated with drf-spectacular as an OpenAPI schema. Public access to the documentation pages in production is an open decision.

[Not Verified] v1.1 section 5.4 requires administrative content-management operations to be protected by authentication and appropriate permissions, and requires that the public frontend does not receive unrestricted administrative access.

[Proposed] Responsibilities: the public API is read-only, with two create-only endpoints (contact form and newsletter subscription). Content management is done only in Django Admin, so this specification defines no administrative content-management API. If one is added, it must require authentication and permission checks and be kept separate from the public endpoints.

5.4.3	[Open] Whether any administrative API operation is required beyond Django Admin (Appendix A item 22).


## 5.5 Media Management Architecture

Cloudinary or an equivalent media-storage service will be used for image and video asset management.

Media references and associated information will be managed through the backend.

The implementation must support optimized image delivery and appropriate media validation.

5.5.1	[Proposed] The backend stores Cloudinary references in media asset records and returns optimized delivery URLs, including resized variants for thumbnails, cards and hero images, to the frontend.

5.5.2	[Proposed] The media library behavior in Section 3.10 is custom backend and admin development on top of Cloudinary.


## 5.6 Bilingual Content Architecture

English is the primary language and Somali is the secondary language. No other language is supported.

Content types that have English and Somali versions:

5.6.1	[Mandatory] Website pages.

5.6.2	[Mandatory] News articles.

5.6.3	[Mandatory] Projects.

5.6.4	[Mandatory] Events.

5.6.5	[Mandatory] Other relevant website content.

5.6.6	[Proposed] Gallery titles, descriptions and categories.

5.6.7	[Proposed] Team positions and biographies.

5.6.8	[Proposed] Partner descriptions.

5.6.9	[Proposed] Website settings text such as the tagline.

5.6.10	[Proposed] Media alternative text and descriptions.

5.6.11	[Proposed] SEO fields of all the above.

Names of people and organizations, links, dates and images are shared between languages.

5.6.12	[Proposed] Association of versions: each content item is one database record that holds both language versions in separate fields (for example, a title field for English and a title field for Somali). A Django translation approach such as django-modeltranslation may be used. Both versions therefore share the same record identity, slug, division, status, dates and media, and cannot become separated.

5.6.13	[Proposed] Retrieval: the frontend uses a language prefix in the website address (English and Somali) and passes the selected language to every API request. The API returns the fields for that language. If a Somali value is empty, the English value is returned, so visitors never see blank content.

5.6.14	[Proposed] Static interface text (menus, buttons, form labels and messages) is stored in language files in the frontend and is separate from managed content.

5.6.15	[Proposed] Somali uses Latin script and left-to-right layout.

5.6.16	[Open] Whether Somali needs its own URL slugs, or one shared slug is acceptable.


## 5.7 Frontend and Backend Communication

5.7.1	[Approved] The Next.js frontend (TypeScript) retrieves all managed content from Django through Django REST Framework APIs.

5.7.2	[Not Verified] The frontend does not connect to the database and holds no administrative credentials, so it receives no unrestricted administrative access (v1.1 section 5.4).

5.7.3	[Proposed] Pages are rendered on the server with caching and periodic or on-demand refresh, so published changes appear without a redeployment and remain fast.

5.7.4	[Proposed] The backend allows requests only from the production frontend domain (cross-origin restrictions).


## 5.8 Security Architecture

This section states required security properties and recommended controls. It does not claim that any control has been implemented.

5.8.1	[Not Verified] Secure administrator authentication and restricted dashboard access.

5.8.2	[Not Verified] Server-side validation of all submitted data, including contact and newsletter forms.

5.8.3	[Not Verified] Secure media uploads with type and size validation.

5.8.4	[Not Verified] Protection of administrative endpoints and exclusion of unpublished content from public endpoints.

5.8.5	[Not Verified] HTTPS for all traffic.

5.8.6	[Proposed] Sanitization of rich-text content on save, request throttling on public submission endpoints, and secure cookie and security-header settings in production.


# 6. UI/UX Implementation

This section defines how the approved Figma prototype is used as the visual reference for the frontend implementation.


## 6.1 Figma Reference

[Approved] The existing approved Figma prototype is the visual reference and visual authority for frontend development (project instructions, S9; v1.1 section 6). The Figma prototype was not supplied, so none of the design requirements below could be checked against it (Section 6.3).

Implementation must preserve:

6.1.1	[Not Verified] Approved layouts and page structures.

6.1.2	[Not Verified] Brand identity and color palette.

6.1.3	[Not Verified] Typography and visual hierarchy.

6.1.4	[Not Verified] Navigation and interactions.

6.1.5	[Not Verified] Responsive layouts.

6.1.6	[Not Verified] Media presentation.

6.1.7	[Not Verified] Distinct visual identities for both divisions within one corporate website.

[Approved] The established brand direction includes brown, white, charcoal and gold.

[Approved] The visual direction is modern, minimalist, professional and cinematic-editorial.

No additional business features should be introduced simply because they are technically possible.


## 6.2 Features Required by the Brief

The contact form, newsletter subscription, website search, social media links, WhatsApp button, Google Map and language switcher must be presented using the layouts and components in the approved Figma prototype. The frontend implementation must not redesign them.

[Open] The supplied source documents do not state whether every one of these elements appears in the approved Figma prototype. Any element that is required by the brief but missing from Figma must be reported to the owner and designed in the existing visual style, with owner approval, before it is implemented.


## 6.3 Figma Verification Status

The approved Figma prototype was not supplied for this version. The following design details are therefore [Not Verified]. This specification does not change or redesign the prototype.


# 7. Non-Functional Requirements

The platform must satisfy the following non-functional requirements. The requirements carried from v1.1 section 7 are [Not Verified] because the brief was not supplied. The source documents give no measurable targets or service levels. Suggested targets are [Proposed] and unresolved ones are [Open]. None is approved until the owner confirms it.


## 7.1 Responsive Design and Mobile Compatibility

7.1.1	[Not Verified] The website must be responsive on mobile, tablet and desktop.

7.1.2	[Not Verified] Layouts must follow the responsive layouts of the approved Figma prototype.

7.1.3	[Proposed] Verification on the current versions of the major mobile and desktop browsers.

7.1.4	[Open] The list of supported browsers and devices.


## 7.2 Website Performance

7.2.1	[Not Verified] Pages must load fast.

7.2.2	[Not Verified] Media must be optimized.

7.2.3	[Proposed] Optimized image formats and sizes delivered through Cloudinary, lazy loading of images and embedded videos, and caching of public content.

7.2.4	[Proposed] Suggested target: a mobile Lighthouse performance score of at least 90 on the home page and one detail page.


## 7.3 Application Security

This section lists required security properties and recommended controls. It does not claim that any control has been implemented.

7.3.1	[Not Verified] Administrative endpoints must be protected.

7.3.2	[Not Verified] User inputs must be validated.

7.3.3	[Not Verified] Media uploads must be secure.

7.3.4	[Not Verified] Unpublished content must not be exposed through public endpoints.

7.3.5	[Proposed] Server-side validation of all submitted data, sanitization of rich-text content, request throttling on public forms, and secure headers and cookie settings in production.

7.3.6	[Proposed] Regular updates of software dependencies and a dependency vulnerability check before release.


## 7.4 Authentication and Authorization

7.4.1	[Not Verified] Administrator authentication must be secure.

7.4.2	[Not Verified] Access to the dashboard must be limited to authorized administrators.

7.4.3	[Not Verified] Publishing permissions must be enforced by the backend.

7.4.4	[Open] Staff roles and permissions (Appendix A).


## 7.5 Data Protection

The platform collects personal data through the contact form and newsletter subscription.

7.5.1	[Proposed] Contact messages and subscriber data are stored only in the PostgreSQL database, are accessible only to authorized staff, and are never returned by public API endpoints.

7.5.2	[Proposed] Secrets and credentials are kept out of the source code (Section 10.4).

7.5.3	[Open] Data retention periods, and whether a privacy notice is required on the forms (Appendix A).


## 7.6 Usability and Accessibility

7.6.1	[Not Verified] Interfaces must be accessible and user-friendly.

7.6.2	[Not Verified] The administration dashboard must be simple, intuitive and usable by non-technical staff.

7.6.3	[Proposed] Alternative text on images, keyboard-operable navigation, visible focus states and sufficient color contrast on the public website.

7.6.4	[Open] The accessibility standard and level to be met, for example a WCAG level (Appendix A).


## 7.7 Search Engine Optimization

7.7.1	[Not Verified] The website must be search engine optimized.

7.7.2	[Not Verified] Editable page titles, meta descriptions and URL slugs must be supported (Section 2.4.8).


## 7.8 Language Support

7.8.1	[Not Verified] English and Somali must be supported throughout the public website and the managed content.


## 7.9 Maintainability and Scalability

7.9.1	[Not Verified] The architecture must be maintainable and scalable.

7.9.2	[Not Verified] The architecture must allow for future organizational activities without a rebuild (Section 11).

7.9.3	[Proposed] Separate frontend and backend, a versioned API, containerized deployment with Docker and Docker Compose, and technical documentation delivered at handover.


## 7.10 Reliability and Availability

The source documents do not state availability requirements.

7.10.1	[Proposed] Automatic restart of application containers, health checks (Section 10.7), and monitoring of website availability.

7.10.2	[Open] The required availability level and the responsibility for monitoring after handover.


## 7.11 Backup and Recovery

7.11.1	[Not Verified] Regular database and media backups must be taken.

7.11.2	[Not Verified] Backup and restoration procedures must be tested before handover (Section 9).

7.11.3	[Open] Backup frequency, retention and storage location (Section 10.6).


## 7.12 Secure Communication

7.12.1	[Not Verified] The website and the administration dashboard must use SSL/HTTPS.

7.12.2	[Proposed] Communication between the frontend and the backend API uses HTTPS.


# 8. Proposed Implementation Phases

[Not Verified] The seven phases, deliverables and durations below are carried from v1.1 section 8. They are preliminary development estimates, not owner-approved deadlines. The additional deliverables were added in v1.2 and v1.3 and are [Proposed]. No duration was changed.

Estimated overall duration: 5–7 weeks.

These estimates assume timely access to content, assets, accounts and project decisions (v1.1). The open decisions in Appendix A must be resolved before the phase they affect.


# 9. Testing and Acceptance

[Not Verified] The following must be verified before production handover. Items that trace to v1.1 are carried from its 14-item checklist (section 9). Items marked [Proposed criterion] were added in v1.2 and v1.3 to test the public features stated in the project instructions:


# 10. Deployment and Ownership Handover

This section defines how the website is deployed and configured, what is delivered at the end of the project, and how ownership is transferred to HIR Media & Innovation Hub.


## 10.1 Frontend Deployment

[Approved] The Next.js frontend is hosted on Vercel or an equivalent platform (approved stack). The hosting provider and account are [Open] (Appendix A item 18).

10.1.1	[Proposed] The frontend is deployed from the source code repository, with the production domain connected, and is configured with the public API address and the public analytics and map settings.


## 10.2 Django Backend Deployment

[Approved] The Django backend and Django REST Framework APIs run in Docker containers managed with Docker Compose on a DigitalOcean VPS or equivalent, with Nginx as the reverse proxy (approved stack). The hosting provider and account are [Open] (Appendix A item 18).

10.2.1	[Proposed] Nginx serves static files and terminates HTTPS, and the Django Admin dashboard is served from the backend domain.


## 10.3 PostgreSQL Deployment

[Approved] PostgreSQL is the primary database and is hosted with the Django backend on the DigitalOcean VPS or equivalent (approved stack).

10.3.1	[Proposed] PostgreSQL runs with persistent storage that survives container restarts and is reachable only by the backend application, not from the public internet. Database migrations are applied during each release.


## 10.4 Environment Variables and Secrets

[Proposed] Configuration that differs between environments, and all secrets, are supplied through environment variables and are never stored in the source code repository. The variable names below are proposed names. No real values are included in any document or in the repository.

10.4.1	[Proposed] An example configuration file that lists variable names without values is kept in the repository.

10.4.2	[Proposed] Real values are stored in the environment settings of the hosting platforms and are different for each environment.

10.4.3	[Proposed] Variables beginning with NEXT_PUBLIC are visible in the browser, so they must never contain secrets.

10.4.4	[Proposed] All secrets are handed over to HIR Media & Innovation Hub at ownership transfer, and secrets are replaced if a person who knew them leaves the project.


## 10.5 HTTPS and SSL

[Approved] SSL is provided through Let's Encrypt (approved stack), and all public and administrative traffic uses HTTPS.

10.5.1	[Proposed] Certificates are issued for the backend domain with automatic renewal, the frontend platform provides HTTPS for the website domain, and HTTP requests are redirected to HTTPS.


## 10.6 Backups and Recovery

10.6.1	[Not Verified] Regular database and media backups are required, and restoration procedures must be tested before handover (v1.1 sections 7 and 9).

10.6.2	[Proposed] Database backups: scheduled automatic dumps of the PostgreSQL database, stored away from the application server, with a defined retention period.

10.6.3	[Proposed] Media: media files are stored in Cloudinary, so recovery depends on the Cloudinary account. A periodic export of the media records and files, or a documented equivalent recovery arrangement, is kept outside the application server.

10.6.4	[Open] Backup frequency, retention period, backup storage location and the media recovery arrangement.


## 10.7 Production Configuration

The production environment must be configured as follows. Items not required by the source documents are labeled [Proposed].

10.7.1	[Approved] HTTPS and SSL: all traffic is served over HTTPS with a valid certificate (Section 10.5).

10.7.2	[Not Verified] Backups: database and media backups are configured and the restoration procedure has been tested (Section 10.6).

10.7.3	[Proposed] Production environment settings: a separate production configuration with debug mode disabled (DEBUG set to false), so error details are never shown to visitors.

10.7.4	[Proposed] Secure secret management: secrets are supplied through environment variables (Section 10.4), never committed to the repository, and not printed in logs.

10.7.5	[Proposed] Allowed hosts and CORS: the backend accepts only the production domains, and cross-origin requests only from the production frontend domain.

10.7.6	[Proposed] Static and media files: static files are collected and served by Nginx; media files are stored in and delivered from Cloudinary, not from the application server.

10.7.7	[Proposed] Database connection and migrations: the backend connects to PostgreSQL with a dedicated, least-privilege database user, and migrations are applied as an explicit step of every release, after a database backup.

10.7.8	[Proposed] Application logging: application, Nginx and error logs are written to persistent storage with rotation, and logs do not contain passwords or personal data.

10.7.9	[Proposed] Health checks: the backend exposes a health check address that confirms the application and database are running, and Docker Compose restarts a failed container automatically.

10.7.10	[Proposed] Secure deployment practices: release by a repeatable script or pipeline from the repository, SSH access by key only, a firewall that opens only the required ports, a non-default administration address, and regular operating system and dependency updates.

10.7.11	[Open] Monitoring and alerting arrangements (Appendix A).


## 10.8 Source Code Repository

[Not Verified] A source code repository is part of the final delivery and is owned by HIR Media & Innovation Hub (v1.1 section 10).

10.8.1	[Proposed] The repository holds the frontend, the backend and the deployment configuration, with a README that explains setup, configuration and deployment.

10.8.2	[Open] The repository hosting service and the owning account (Appendix A item 18).


## 10.9 Administrator Training

[Not Verified] Administrator training and technical handover are part of the final delivery (v1.1 section 10).

10.9.1	[Proposed] Authorized HIR staff are trained to manage every content module, the media library, publishing, website settings, contact messages and newsletter subscribers, and to perform and restore backups. Written administrator documentation is provided.


## 10.10 Final Delivery

[Not Verified] The final delivery must include the following items (v1.1 section 10 and the project instructions). Each item is checked off at handover. The ownership and accounts for each item remain [Open] where Appendix A item 18 applies:

All ownership and access to these items must be transferred to HIR Media & Innovation Hub (Section 10.11).


## 10.11 Ownership Transfer

[Not Verified] All domain, hosting and website administrative ownership must be transferred to HIR Media & Innovation Hub (v1.1 section 10).

10.11.1	[Proposed] The transfer covers the domain registration, DNS, hosting accounts, the frontend hosting account, the Cloudinary account, the Google Analytics property, the source code repository and all administrator accounts.

10.11.2	[Open] The accounts, providers and owners are not confirmed in the supplied source documents (Appendix A item 18).


# 11. Scope Protection

This implementation specification translates the original Website Development Brief into development requirements.

[Approved] The project must remain as follows, and the following are protected from change without explicit owner approval (project instructions, S9; v1.1 section 11):

11.1	[Approved] One official corporate website.

11.2	[Approved] Two distinct divisions: HIR Media and HIR Innovation Hub.

11.3	[Approved] One centralized content management system, implemented with customized Django Admin.

11.4	[Approved] English as the primary language and Somali as the secondary language.

11.5	[Approved] The 11 approved public website sections (Section 2.1).

11.6	[Approved] Individual detail pages for projects, news articles and events.

11.7	[Approved] The approved brand identity (brown, white, charcoal and gold) and the approved Figma design direction: modern, minimalist, professional and cinematic-editorial.

11.8	[Approved] The required website integrations and functionality: contact form, newsletter subscription, website search, social media links, WhatsApp button, Google Analytics, Google Maps, SEO and video embedding (Section 2.4).

11.9	[Approved] Staff content management capabilities (Section 3).

11.10	[Approved] The approved technology stack (Section 5).

11.11	[Approved] Ownership transfer and handover requirements (Section 10).

11.12	[Approved] An expandable architecture for future organizational activities.

Future features must not be introduced into the initial implementation without an agreed scope change. No new business module, feature or language may be added without explicit approval. Any change to the approved technology stack must be documented with its justification and recorded as a proposed change.

Versions 1.2 and 1.3 add only requirements from the original Website Development Brief and the technical detail needed to implement them.


# 12. Appendices

Appendix A records the open implementation decisions. Section 12.2 records source conflicts and gaps. Section 12.3 records the source documents inspected. Appendix B is the requirements traceability matrix. Appendix C is the final validation summary.


## 12.1 Appendix A. Open Implementation Decisions

[Open] The 22 decisions below were checked against the supplied source documents (S3 and S9, which were available). None is resolved by them. For each, the information is: Not specified in the supplied source documents. This requires confirmation before implementation. The phase numbers are those of Section 8. The decisions are for the organization to make.


## 12.2 Recorded Source Conflicts and Gaps

The following conflicts and gaps between sources were found. None was resolved silently.


## 12.3 Source Documents Inspected

S5 to S8 were produced earlier in this project from S3 and S9. They are not independent evidence. The supplied-file check found no uploaded files; the available documents were the outputs listed above and the conversation text.


## 12.4 Appendix B. Requirements Traceability

Each requirement is traced to its source, its section in this document, its classification and its status. Status meanings: Covered means the requirement is addressed in this document. Partially Covered means it is addressed but part of the implementation is [Proposed] or [Open]. Open means the sources do not define it. Not Verified means it cannot be checked because its source was not supplied. Not Applicable is not used. A Covered status confirms only that this document addresses the requirement; it does not confirm that the requirement exists in the brief.

Totals: 147 requirements. Covered 120, Partially Covered 21, Open 2, Not Verified 4. The 14 Partially Covered and 2 Open Decision entries of the v1.3 validation workbook (S8) keep those statuses here, with Open Decision shown as Open. Further changes: the individual detail pages entry is now Partially Covered because of conflict C1, the Figma reference entry is now Not Verified, and six of the capability-level entries are Partially Covered because of open decisions 1, 2, 3, 6 and 7.


## 12.5 Appendix C. Final Documentation Validation Summary

The validation below was run on the saved DOCX file, by extracting its text, headings and tables, and not from the build script or a preview. The checks that need the brief or Figma are marked Not Verified.

Completion confirmations:

12.5.1	Source files inspected: S3 (as pasted text), S5, S6, S7, S8 and S9.

12.5.2	Source files not available: S1 original brief, S2 Figma prototype, and the S4 v1.2 file.

12.5.3	Requirements verified: only against the available sources. None was verified against the brief or Figma.

12.5.4	Remaining open decisions: the 22 items in Appendix A.

12.5.5	No missing information was filled by assumption. Items that lack a source are labeled [Proposed] or [Open].

12.5.6	No unsupported requirement was added in this version.

12.5.7	The saved DOCX was extracted and checked independently of the build script.



# Tables in Document

### Table 1

| Item | Detail |
| --- | --- |
| Document ID | HIR-IMP-001 |
| Version | 2.0 |
| Status | Consolidated Implementation Specification (supersedes v1.3, v1.2 and v1.1) |
| Project | Corporate Website Development |
| Location | Hargeisa, Somaliland |
| Established | 2015 |
| Authoritative business source | Original Website Development Brief (not supplied for this version) |
| Visual authority | Approved Figma prototype (not supplied for this version) |
| Source verification status | Partial. See Section 12.3 and Section 12.5. |


### Table 2

| Version | Status | Description |
| --- | --- | --- |
| 1.1 | Initial Implementation Baseline | Original implementation specification based on the revised Django and Django REST Framework architecture. |
| 1.2 | Corrected Implementation Baseline (superseded) | Defined Django Admin customization, the publishing workflow, the media library and bilingual data handling; added the public features stated in the project instructions; expanded the acceptance checklist and deployment section. |
| 1.3 | Corrected and Completed Implementation Baseline (superseded) | Restored the capability lists that v1.2 failed to write into the file, and completed Sections 1.1, 2.1, 2.2, 3, 7, 10.4, 10.7, 10.10 and 11. Appendix A held 21 open decisions. |
| 2.0 | Consolidated Implementation Specification | Consolidates v1.3 into one document. Replaces the labeling system with the five classifications below, so that nothing is presented as mandatory or approved without source evidence. Adds the source inventory, recorded source conflicts, the requirements traceability appendix and the validation summary. Adds a resolution check, affected phase and waiting work for every open decision, and adds open decision 22. Relabels v1.3 statements that went beyond their sources. No business requirement, scope item, technology decision or timeline was changed. |


### Table 3

| Label | Meaning | Used here for |
| --- | --- | --- |
| [Mandatory] | Explicitly required by the original brief or a confirmed approved project requirement. | Requirements that the project instructions state as brief or confirmed requirements. The brief was not supplied, so their wording is not verified. |
| [Approved] | Explicitly confirmed as an approved project decision. | Scope, divisions, sections, languages, brand direction, technology stack and ownership direction stated in the project instructions. |
| [Proposed] | A technical recommendation that has not been approved. | Implementation detail in this document that no source defines. |
| [Open] | Information missing from the source documents, or an unresolved decision. | Items in Appendix A (Section 12.1). |
| [Not Verified] | A requirement or design detail that cannot be checked because its original source was not supplied. | Requirements found only in v1.1, v1.2 or v1.3, and design details that depend on Figma. |


### Table 4

| Source document | Purpose | Authority | Availability |
| --- | --- | --- | --- |
| S1 Original HIR Media & Innovation Hub Website Development Brief | Authoritative source of business requirements, objectives, website scope, required pages, required features, divisions and functional requirements. | Controls business requirements and scope | Not supplied |
| S2 Approved Figma prototype | Visual authority for page layouts, navigation, components, typography, colors, visual hierarchy, interactions and responsive behavior. | Controls visual design | Not supplied |
| S3 to S5 Implementation Documents v1.1, v1.2 and v1.3 | Supporting implementation references. Technical decisions that do not conflict with S1 or S2 are preserved. | Supporting reference only. Not proof that a requirement exists in the brief. | See Section 12.3 |
| S6 to S8 v1.3 Change Log, QA Report and Validation Workbook | Records of earlier review work. | Not a source of requirements | See Section 12.3 |
| S9 Project instructions | Statements by the project lead in this conversation: technology stack, scope to preserve, the public features stated as brief requirements, and approved direction. | Evidence of confirmed project requirements | Available |


### Table 5

| No. | Section | Individual public detail pages | Notes |
| --- | --- | --- | --- |
| 1 | Home | No | Entry page presenting both divisions. |
| 2 | About Us | No | Organization information. |
| 3 | HIR Media | No | Division page: media production, creative services and visual communication. |
| 4 | Innovation Hub | No | Division page: innovation, knowledge sharing, training and community development. |
| 5 | Our Projects | Yes, one for each project | Projects belong to one of the two divisions. |
| 6 | News & Insights | Yes, one for each article | Articles and insights. |
| 7 | Gallery | No | Photographs and videos in categories. |
| 8 | Events | Yes, one for each event | Upcoming and completed events are distinguished. |
| 9 | Our Team | No | Team member profiles. |
| 10 | Partners | No | Partner organizations. |
| 11 | Contact Us | No | Contact details, contact form and map. |


### Table 6

| Language | Role | Requirement |
| --- | --- | --- |
| English | Primary language | The default language of the website. English content is the reference version of every content item. |
| Somali | Secondary language | Available as the second language version of the website content. |


### Table 7

| Capability | Required implementation |
| --- | --- |
| Central media record | A media asset record in the database for every image, uploaded video or external video link, storing the Cloudinary reference, type, title, alternative text, description, uploader, upload date, and file size and dimensions where available. [Proposed] |
| Image uploads | Upload through Django Admin to Cloudinary via the backend. The backend validates file type and size before upload. [Proposed] |
| Image previews | Thumbnail previews in the library list and on the edit form, generated from Cloudinary delivery URLs. [Proposed] |
| Search | Library search by title, alternative text, description and file name, with filters by media type and upload date. [Proposed] |
| Reuse and selection | Content records (pages, news, projects, events, gallery, team, partners, settings) reference a library asset instead of holding separate files. Selecting media on a content form uses a searchable picker with thumbnails, so an asset uploaded once can be reused. The default Django selection widget does not show thumbnails, so a custom picker is required. [Proposed] |
| Alternative text and descriptions | Alternative text is required for images, and alternative text and descriptions are available in English and Somali. [Proposed] |
| External video embedding | Video links are stored as library assets of type external video, validated against supported platforms, and rendered by the frontend as embedded players (Section 2.4.9). [Proposed] |
| Safe removal of unused media | The library calculates where each asset is used and offers an Unused filter. An asset that is in use cannot be deleted, and the staff member is shown where it is used. Deleting an unused asset removes the database record and the Cloudinary file. [Proposed] |


### Table 8

| State | Meaning |
| --- | --- |
| Draft | Saved but never published. Visible only in the administration dashboard. |
| Published | Live. Appears in public listings, detail pages, search and the sitemap. |
| Unpublished | Previously published and withdrawn. Hidden from the public exactly like a draft, and kept in the dashboard so it can be edited and published again. |


### Table 9

| Layer | Technology | Status |
| --- | --- | --- |
| Frontend | Next.js | Approved |
| Programming Language (Frontend) | TypeScript | Approved |
| UI Styling | Tailwind CSS | Approved |
| Animations | Framer Motion | Approved |
| Backend Language | Python | Approved |
| Backend Framework | Django | Approved |
| API Framework | Django REST Framework (DRF) | Approved |
| Admin Dashboard | Customized Django Admin | Approved |
| Database | PostgreSQL | Approved |
| Media Storage | Cloudinary or equivalent | Approved direction; provider and account Open |
| API Documentation | drf-spectacular / OpenAPI | Approved |
| Containerization | Docker and Docker Compose | Approved |
| Reverse Proxy | Nginx | Approved |
| Frontend Hosting | Vercel or equivalent | Approved direction; provider and account Open |
| Backend and Database Hosting | DigitalOcean VPS or equivalent | Approved direction; provider and account Open |
| SSL | Let's Encrypt | Approved |


### Table 10

| Requirement | Default Django Admin | Required customization |
| --- | --- | --- |
| Dashboard overview and content counts | Index lists registered models only | Customized admin index that computes and displays the six content totals as cards. [Proposed] |
| Quick content creation | Not provided | Quick-action buttons on the dashboard linking to each creation form, shown according to permissions. [Proposed] |
| Pages management | Generic model editing | Fixed set of pages with creation and deletion disabled; bilingual and SEO fields. [Proposed] |
| News, projects, events | Generic model editing | Tailored forms, list columns, filters (status, division, language, date), search, slug generation and ordering. [Proposed] |
| Gallery, team, partners | Generic model editing | Category filters, ordering, image previews and inline editing. [Proposed] |
| Website settings | Not provided as a single record | Single-record settings with add and delete disabled. [Proposed] |
| Publish and unpublish | Not provided | Status field, bulk actions and a dedicated publish permission (Section 4). [Proposed] |
| Bilingual editing | Not provided | English and Somali fields grouped side by side or in tabs on every bilingual form. [Proposed] |
| Media library | Basic file fields | Media asset model, previews, search, searchable picker, usage tracking and safe removal (Section 3.10). [Proposed] |
| Contact messages and subscribers | Not provided | Models, list views, filters, status handling and CSV export for subscribers. [Proposed] |
| Staff-friendly interface | Technical default labels | Plain-language labels and help text, logical grouping of modules, hidden technical models for non-administrators. [Proposed] |


### Table 11

| Resource group | Public access |
| --- | --- |
| Website settings | Read only. Public contact details, social links, WhatsApp number, map location and analytics identifier. Internal values such as staff recipient addresses are never returned. |
| Pages | Read only, published pages. |
| News and Insights | Read only list and detail, published articles; filters by division and language. |
| Projects | Read only list and detail, published projects with attached media; filter by division. |
| Events | Read only list and detail, published events; filter for upcoming or completed. |
| Gallery | Read only, published items and categories. |
| Team and Partners | Read only, published records. |
| Search | Read only search across published content. |
| Contact form | Create only, throttled, validated. |
| Newsletter subscription | Create only, throttled, validated. |


### Table 12

| Design aspect | Status | Note |
| --- | --- | --- |
| Page layouts | Not Verified | Preserved as required; not checked against Figma. |
| Navigation | Not Verified | Preserved as required; not checked against Figma. |
| Components | Not Verified | Preserved as required; not checked against Figma. |
| Typography | Not Verified | Typefaces and sizes are not stated in the supplied sources. |
| Colors | Not Verified | Brown, white, charcoal and gold are named in the project instructions; exact values are not stated. |
| Visual hierarchy | Not Verified | Preserved as required; not checked against Figma. |
| Interactions | Not Verified | Preserved as required; not checked against Figma. |
| Responsive behavior | Not Verified | Preserved as required; not checked against Figma. |


### Table 13

| Phase | Main deliverables (v1.1) | Additional deliverables [Proposed] | Estimated duration |
| --- | --- | --- | --- |
| Phase 1 | Requirements baseline and technical architecture | Resolution of the open decisions that Appendix A assigns to Phase 1 | 3–4 days |
| Phase 2 | Project setup, PostgreSQL database and Django backend foundation | Hosting and service account decisions (Appendix A item 18) | 4–6 days |
| Phase 3 | Django Admin dashboard and content management modules | Dashboard customization, media library, website settings, contact message and newsletter subscriber management | 7–10 days |
| Phase 4 | Public frontend implementation using Figma | Contact form, newsletter, search, social media, WhatsApp, Google Maps and video embedding presentation | 8–12 days |
| Phase 5 | Django REST Framework API integration and bilingual content | Search endpoint, SEO metadata and Google Analytics integration | 4–6 days |
| Phase 6 | Testing, optimization and security checks | None | 4–5 days |
| Phase 7 | Deployment, training and handover | None | 3–4 days |


### Table 14

| No. | Area | Verification | Source |
| --- | --- | --- | --- |
| 1 | All public pages | All eleven sections and the project, news and event detail pages load and display correctly. | v1.1 item 1 [Not Verified] |
| 2 | Both divisions | HIR Media and HIR Innovation Hub are clearly represented, with distinct identities inside one website. | v1.1 item 2 [Not Verified] |
| 3 | English and Somali content | Content in both languages can be entered in the admin, the language switcher works, and the correct language is shown, with English fallback when Somali is empty. | v1.1 item 3 [Not Verified] |
| 4 | Admin authentication | Administrators can log in, log out and change passwords; dashboard routes are protected; public visitors cannot reach the dashboard. | v1.1 item 4 [Not Verified] |
| 5 | Dashboard overview | The six content totals are correct and the quick-action buttons open the correct creation forms. | v1.1 section 3.2 [Not Verified] |
| 6 | Content creation and editing | Administrators can create, edit and remove content for pages, news, projects, events, gallery, team, partners and website settings. | v1.1 item 5 [Not Verified] |
| 7 | Draft and publishing workflows | Draft, publish, unpublish and re-publish work for every publishable module, including bulk actions and the publish permission. | v1.1 section 4; S9 [Not Verified] |
| 8 | Media uploads and retrieval | Images upload, preview, can be searched and reused, require alternative text, and external videos embed; media in use cannot be deleted; unused media can be removed. | v1.1 item 6 [Not Verified] |
| 9 | Project detail pages | Each published project has a working detail page with its media and division. | v1.1 item 8 [Not Verified] |
| 10 | Upcoming and completed events | Events can be created, updated and published; upcoming and completed events are separated on the public site. | v1.1 item 7 [Not Verified] |
| 11 | Gallery, team and partners | Gallery categories, team profiles and partner organizations are manageable and display correctly. | v1.1 item 9 [Not Verified] |
| 12 | Contact form | A valid submission is saved, appears in the admin and notifies staff; invalid and spam submissions are rejected. | S9 feature [Proposed criterion] |
| 13 | Newsletter subscription | A valid email subscribes once, duplicates are handled, and subscribers can be viewed, exported and unsubscribed by staff. | S9 feature [Proposed criterion] |
| 14 | Website search | Search returns matching published content in the selected language and never returns draft or unpublished content. | S9 feature [Proposed criterion] |
| 15 | Social media and WhatsApp | The five social media links and the WhatsApp button open the correct destinations. | S9 feature [Proposed criterion] |
| 16 | Google Analytics and Maps | Analytics records page views in production only; the map shows the correct organization location. | S9 feature [Proposed criterion] |
| 17 | SEO | Titles, meta descriptions and slugs are editable and rendered; the sitemap, robots file and language alternates are present. | v1.1 item 11; S9 [Not Verified] |
| 18 | API permissions | Public API endpoints expose only published content; unpublished items return not found; no public endpoint can create, change or delete content other than the two form submissions; administrative operations require authentication and permissions. | v1.1 items 13 and 14 [Not Verified] |
| 19 | Responsive layouts | Layouts match Figma on mobile, tablet and desktop. | v1.1 item 10 [Not Verified] |
| 20 | Security configuration | HTTPS is enforced, inputs and uploads are validated, and production security settings are applied. | v1.1 item 11 [Not Verified] |
| 21 | Backup restoration | The database and media backups are restored successfully in a test, following the written procedure. | v1.1 item 12 [Not Verified] |
| 22 | Ownership handover | Domain, hosting, repository, media storage and administrator accounts are transferred, and administrator training is completed. | v1.1 section 10 [Not Verified] |


### Table 15

| Variable (proposed name) | Component | Status | Purpose |
| --- | --- | --- | --- |
| DJANGO_SECRET_KEY | Backend | Required | Django cryptographic signing key; unique for production. |
| DJANGO_DEBUG | Backend | Required | Must be set to false in production. |
| DJANGO_ALLOWED_HOSTS | Backend | Required | Domain names the backend may serve. |
| DATABASE_URL, or POSTGRES_DB, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT | Backend and database | Required | PostgreSQL connection settings. |
| CORS_ALLOWED_ORIGINS | Backend | Required | Frontend domain(s) allowed to call the API. |
| CSRF_TRUSTED_ORIGINS | Backend | Required | Trusted origins for admin and form submissions. |
| CLOUDINARY_URL, or CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Backend | Required | Media storage credentials (or the equivalent for another media service). |
| EMAIL_HOST, EMAIL_PORT, EMAIL_HOST_USER, EMAIL_HOST_PASSWORD, EMAIL_USE_TLS, DEFAULT_FROM_EMAIL | Backend | Required | Email provider and SMTP settings for contact form notifications. |
| CONTACT_NOTIFICATION_RECIPIENTS | Backend | Required if not set in Website Settings | Staff address(es) that receive contact messages. |
| NEXT_PUBLIC_API_BASE_URL | Frontend | Required | Public base address of the Django API. |
| NEXT_PUBLIC_SITE_URL | Frontend | Required | Public address of the website, used for SEO links and the sitemap. |
| NEXT_PUBLIC_GA_MEASUREMENT_ID | Frontend | Optional integration | Google Analytics measurement ID, if not held in Website Settings. |
| GOOGLE_MAPS_API_KEY | Frontend | Optional integration | Only if the chosen map embed method needs a key (Open). |
| REVALIDATION_SECRET | Frontend and backend | Optional | Shared secret for on-demand refresh of published content. |
| Newsletter service credentials | Backend | Optional integration | Only if subscribers are synchronized with an external email service (Open). |


### Table 16

| No. | Deliverable | Description | Source |
| --- | --- | --- | --- |
| 1 | Frontend source code | The Next.js and TypeScript website, including styling and animation code, built from the approved Figma prototype. | v1.1 source code repository |
| 2 | Backend source code | The Django and Django REST Framework application, including the customized Django Admin dashboard. | v1.1 source code repository |
| 3 | Database schema and migrations | The PostgreSQL database structure as Django models and migrations, so the database can be rebuilt. | Project instructions |
| 4 | Deployment configuration | Docker and Docker Compose files, Nginx configuration and deployment scripts, with an example environment file (no secrets). | Project instructions |
| 5 | API documentation | The OpenAPI documentation generated with drf-spectacular. | v1.1 and project instructions (drf-spectacular) |
| 6 | Technical documentation | Architecture, setup, configuration, deployment and maintenance documentation. | v1.1 technical documentation |
| 7 | Admin dashboard access and handover | Working Django Admin dashboard, with administrator accounts created and credentials delivered securely to HIR. | v1.1 working Django Admin dashboard |
| 8 | Registered project domain | The domain registered and transferred to HIR Media & Innovation Hub. | v1.1 registered domain |
| 9 | Configured professional hosting | Frontend hosting and backend and database hosting, configured and transferred to HIR. | v1.1 configured hosting |
| 10 | SSL certificate | Valid certificates with automatic renewal. | v1.1 SSL certificate |
| 11 | Production website | The live website in English and Somali with all public sections and integrations. | v1.1 production website |
| 12 | Repository ownership | The source code repository owned by HIR Media & Innovation Hub. | v1.1 and project instructions |
| 13 | Media storage and related accounts | The Cloudinary account (or equivalent), email provider and Google Analytics account, owned by HIR and configured for the website. | v1.1 database and media storage configuration |
| 14 | Backup and recovery documentation | Backup and restoration instructions, with the tested restoration confirmed. | v1.1 backup and restoration instructions |
| 15 | Staff training and handover materials | Administrator training sessions and written administrator guidance for every content module. | v1.1 administrator training and technical handover |


### Table 17

| No. | Section | Open decision and underlying requirement | Resolved by supplied sources? | Phase affected | Work that must wait |
| --- | --- | --- | --- | --- | --- |
| 1 | 3.1, 7.4 | Staff accounts, roles and permissions. Underlying requirement: restricted access to authorized administrators; publishing permissions enforced by the backend. | No. v1.1 requires restricted access but defines no roles. | Phase 3 | Group and permission setup, the publish permission, and which quick actions each user sees. |
| 2 | 3.3 | Editable fields of each website page. Underlying requirement: edit page titles, descriptions and images. | No. Depends on the Figma layouts, which were not supplied. | Phase 3 | Page record fields and page edit forms. |
| 3 | 2.2, 3.4 | Translation workflow and language publication rules, including per-language publish control. Underlying requirement: English and Somali content managed; select publication language. | No. v1.1 says select publication language without defining it. | Phase 3 | Admin forms and publish logic for news, projects and events. |
| 4 | 5.6 | What visitors see when a Somali version is missing (English fallback is proposed). | No. | Phase 5 | API language retrieval and frontend empty-state behavior. |
| 5 | 5.6 | Translated URLs: separate Somali slugs or one shared slug. | No. | Phase 5 | URL routing, slug fields and sitemap language alternates. |
| 6 | 3.10 | Permitted media file formats, maximum image size, and size and formats for directly uploaded video. | No. | Phase 3 | Media upload validation and Cloudinary upload settings. |
| 7 | 3.10 | Media deletion and references: permanent removal or retention, and handling of media still in use. | No. | Phase 3 | Media library removal behavior and usage tracking. |
| 8 | 2.4.1 | Contact form: staff notification addresses, outgoing email service, failure handling, CAPTCHA, message retention. Underlying requirement: messages handled and delivered to authorized staff. | No. The requirement is stated; the handling is not defined. | Phase 3 | Contact message storage and endpoint, staff notification, spam protection, email configuration. |
| 9 | 2.4.2 | Newsletter: consent wording, double opt-in, unsubscribe handling, external email service, and whether newsletters are sent from this platform. Underlying requirement: subscription data and management. | No. | Phase 3 | Subscriber storage and endpoint, consent field, unsubscribe, any integration. |
| 10 | 2.4.3 | Searchable content types and Somali search configuration. Underlying requirement: visitors can search relevant content. | No. | Phase 5 | Search endpoint and search results page. |
| 11 | 2.4.4 | Whether embedded social media feeds are required (links only is assumed in this document as a proposal). | No. | Phase 4 | Social media components in the frontend. |
| 12 | 2.4.6 | Google Analytics property, owner account, and whether a cookie-consent notice is required. | No. | Phase 5 | Analytics script integration and any consent notice. |
| 13 | 2.4.7 | Whether a Google Maps API key is needed for the chosen embed method. | No. | Phase 4 | Map component and location settings. |
| 14 | 2.4.9 | Supported video platforms (YouTube and Vimeo are proposed). | No. | Phase 3 | Video link validation and player component. |
| 15 | 5.4 | Whether the public API documentation pages are available in production. | No. | Phase 5 | Exposure of the OpenAPI documentation. |
| 16 | 6.2 | Whether every brief-required element (newsletter, search, map and others) exists in the Figma prototype. | No. Figma was not supplied. | Phase 1 | Frontend work for any element missing from Figma, which needs owner design approval. |
| 17 | 10.6 | Backup frequency, retention period, storage location and media recovery arrangement. | No. | Phase 7 | Backup configuration, restoration test and recovery documentation. |
| 18 | 10.1 to 10.11 | Hosting and service account choices: hosting providers, domain registrar, media storage provider, email provider, repository host, and the HIR account that owns each. The stack names providers only as direction (or equivalent). | No. | Phase 2 | Server and domain provisioning, environment setup and the ownership transfer plan. |
| 19 | 7 | Measurable targets: supported browsers, performance targets, availability level and accessibility standard. | No. | Phase 6 | Acceptance thresholds for performance, accessibility and availability testing. |
| 20 | 7.5 | Data protection: retention of contact messages and subscriber data, and whether a privacy notice is required. | No. | Phase 4 | Form wording and any retention process. |
| 21 | 10.7 | Monitoring and alerting arrangements, and who is responsible after handover. | No. | Phase 7 | Monitoring setup and handover documentation. |
| 22 | 5.4 | Whether any administrative API operation is required beyond Django Admin. v1.1 section 5.4 refers to protecting administrative content-management operations; v1.2 and v1.3 treat Django Admin as the only content-management interface. | No. | Phase 2 | API design. No administrative write endpoint should be built before this is confirmed. |


### Table 18

| No. | Conflict or gap | Sources | Controlling source | Handling in this document |
| --- | --- | --- | --- | --- |
| C1 | Detail pages. v1.1 states a public detail page only for projects (section 3.5). The project instructions state detail pages for projects, news articles and events. | S3, S9 | S1 original brief (not supplied) | Unresolved. Preserved as instructed and classified [Not Verified]. |
| C2 | Public features. v1.1 lists only generic social media links and a WhatsApp number. It has no contact form, newsletter, search, Google Analytics or Google Maps. The project instructions state all nine features as brief requirements. | S3, S9 | S1 original brief (not supplied) | Features kept as [Mandatory] on the basis of the project instructions. Wording [Not Verified]. |
| C3 | Publication language. v1.1 says select publication language per article. v1.2 and v1.3 describe one record holding both languages. | S3, S5 | S1 original brief (not supplied) | Unresolved. The single-record design is [Proposed]. Appendix A item 3. |
| C4 | Administrative API. v1.1 refers to protecting administrative content-management operations. v1.2 and v1.3 state that Django Admin is the only content-management interface. | S3, S5 | S1 original brief (not supplied) | Unresolved. Appendix A item 22. |
| C5 | Publishing state of gallery items, team members and partners. v1.1 does not give them a publishing state. v1.2 and v1.3 add a published setting. | S3, S5 | S1 original brief (not supplied) | The published setting is [Proposed], not a requirement. |
| C6 | Phase deliverables. v1.1 lists seven phase deliverables. v1.3 added deliverables for the public features. | S3, S5 | S3 for the phases; additions are [Proposed] | Both are shown in Section 8. Durations unchanged. |
| C7 | Acceptance criteria. v1.1 has 14 items. v1.3 has 22. | S3, S5 | S3 for items 1 to 14 | Added criteria are labeled [Proposed criterion] in Section 9. |
| C8 | Earlier review records. S6, S7 and S8 report requirements as Covered or Pass. They are not evidence that the requirements exist in the brief, and S8 was built without the brief. | S6, S7, S8 | S1 original brief (not supplied) | Statuses were re-derived in Appendix B, and unverifiable items are marked [Not Verified]. |


### Table 19

| Code | Document | Availability | What was inspected and how it was used |
| --- | --- | --- | --- |
| S1 | Original Website Development Brief | Not supplied | Not inspected. No requirement was verified against it. |
| S2 | Approved Figma prototype or exported screens | Not supplied | Not inspected. No design detail was verified against it. |
| S3 | Implementation Document v1.1 | Available only as text pasted into the conversation | Read in full. Used as the supporting reference for earlier requirements. |
| S4 | Implementation Document v1.2 | Not available. The file was removed in an earlier step and was not re-supplied. | Not inspected. Its content is described by S6 and carried in S5, which were inspected. |
| S5 | Implementation Document v1.3 (DOCX) | Available | Text, headings and tables extracted from the saved file and read in full. Used as the base for this version. |
| S6 | v1.3 Change Log (DOCX) | Available | Extracted and read. |
| S7 | v1.3 QA Report (DOCX) | Available | Extracted and read. |
| S8 | v1.3 Requirements Validation (XLSX) | Available | All 76 rows and the summary read. Counts: 60 Covered, 14 Partially Covered, 2 Open Decision. |
| S9 | Project instructions given in this conversation | Available | Used for the technology stack, preserved scope, the nine public features, the three publishing states and the final delivery items. |


### Table 20

| Requirement ID | Requirement | Original Source | Implementation Section | Classification | Status |
| --- | --- | --- | --- | --- | --- |
| SCP-01 | One corporate website | S9 project instructions; brief not supplied; S3 v1.1 §1, §11 | 1, 11 | [Approved] | Covered |
| SCP-02 | Two distinct divisions: HIR Media and HIR Innovation Hub | S9 project instructions; brief not supplied; S3 v1.1 §1, §11 | 1, 2.1, 9 (item 2), 11 | [Approved] | Covered |
| SCP-03 | One centralized administration system (CMS) | S9 project instructions; brief not supplied; S3 v1.1 §1, §11 | 2.3, 3, 11 | [Approved] | Covered |
| SCP-04 | Expandable architecture for future activities | S3 v1.1 §11; brief not supplied | 7.9, 11 | [Not Verified] | Covered |
| SCP-05 | Scope protection: no new features without agreed scope change | S9 project instructions; brief not supplied; S3 v1.1 §1, §11 | 11 | [Approved] | Covered |
| LNG-01 | English as the primary language | S9 project instructions; brief not supplied; S3 v1.1 §2.2 | 2.2 | [Approved] | Covered |
| LNG-02 | Somali as the secondary language | S9 project instructions; brief not supplied; S3 v1.1 §2.2 | 2.2 | [Approved] | Covered |
| LNG-03 | Administrators manage English and Somali versions of content | S3 v1.1 §2.2, §3.3; brief not supplied | 2.2, 3.3, 3.4, 5.6 | [Not Verified] | Partially Covered |
| DSN-01 | Brand colors: brown, white, charcoal and gold | S9 project instructions; S3 v1.1 §6; Figma not supplied | 6.1 | [Approved] | Covered |
| DSN-02 | Visual direction: modern, minimalist, professional, cinematic-editorial | S9 project instructions; S3 v1.1 §6; Figma not supplied | 6.1 | [Approved] | Covered |
| DSN-03 | Approved Figma prototype is the visual reference | S9 project instructions; S3 v1.1 §6; Figma not supplied | 1.1, 6.1, 6.2 | [Approved] | Not Verified |
| DSN-04 | Frontend preserves the Figma layouts, navigation, components, typography, colors, visual hierarchy, interactions and responsive behavior | S2 Figma prototype: not supplied; S9; S3 v1.1 §6 | 6.1, 6.3 | [Approved] | Not Verified |
| SEC-01 | Public section: Home | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-02 | Public section: About Us | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-03 | Public section: HIR Media | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-04 | Public section: Innovation Hub | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-05 | Public section: Our Projects | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-06 | Public section: News & Insights | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-07 | Public section: Gallery | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-08 | Public section: Events | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-09 | Public section: Our Team | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-10 | Public section: Partners | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-11 | Public section: Contact Us | S9 project instructions; brief not supplied; S3 v1.1 §2.1 | 2.1 | [Approved] | Covered |
| SEC-12 | Individual public detail pages for projects, news articles and events | S3 v1.1 §3.5 (projects only); S9 (news, events); see conflict C1; brief not supplied | 2.1, 3.4, 3.5, 3.6, 9 (items 1, 9) | [Not Verified] | Partially Covered |
| SEC-13 | Upcoming and completed events distinguished | S3 v1.1 §3.6; brief not supplied | 3.6, 9 (item 10) | [Not Verified] | Covered |
| FEA-01 | Contact form: visitors submit messages | S9 project instructions (stated as brief requirement); brief not supplied | 2.4.1, 3.12, 9 (item 12) | [Mandatory] | Partially Covered |
| FEA-02 | Newsletter subscription: subscription data and management | S9 project instructions (stated as brief requirement); brief not supplied | 2.4.2, 3.13, 9 (item 13) | [Mandatory] | Partially Covered |
| FEA-03 | Website search of relevant content | S9 project instructions (stated as brief requirement); brief not supplied | 2.4.3, 9 (item 14) | [Mandatory] | Partially Covered |
| FEA-04 | Social media: Facebook | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.11 (generic links, number) | 2.4.4, 3.11, 9 (item 15) | [Mandatory] | Covered |
| FEA-05 | Social media: YouTube | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.11 (generic links, number) | 2.4.4, 3.11, 9 (item 15) | [Mandatory] | Covered |
| FEA-06 | Social media: Instagram | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.11 (generic links, number) | 2.4.4, 3.11, 9 (item 15) | [Mandatory] | Covered |
| FEA-07 | Social media: TikTok | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.11 (generic links, number) | 2.4.4, 3.11, 9 (item 15) | [Mandatory] | Covered |
| FEA-08 | Social media: LinkedIn | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.11 (generic links, number) | 2.4.4, 3.11, 9 (item 15) | [Mandatory] | Covered |
| FEA-09 | WhatsApp contact button | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.11 (generic links, number) | 2.4.5, 3.11, 9 (item 15) | [Mandatory] | Covered |
| FEA-10 | Google Analytics integration configuration | S9 project instructions (stated as brief requirement); brief not supplied | 2.4.6, 10.4, 9 (item 16) | [Mandatory] | Partially Covered |
| FEA-11 | Google Maps: organization location and map | S9 project instructions (stated as brief requirement); brief not supplied | 2.4.7, 3.11, 9 (item 16) | [Mandatory] | Partially Covered |
| FEA-12 | SEO: editable page titles, meta descriptions, URL slugs and other metadata | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §7 | 2.4.8, 3.3, 7.7, 9 (item 17) | [Mandatory] | Covered |
| FEA-13 | Video embedding in website content | S9 project instructions (stated as brief requirement); brief not supplied; S3 v1.1 §3.10 (external video links) | 2.4.9, 3.5, 3.7, 3.10 | [Mandatory] | Partially Covered |
| CMM-01 | Admin authentication: login, logout, password management, restricted access | S3 v1.1 §3; brief not supplied | 3.1, 7.4, 9 (item 4) | [Not Verified] | Partially Covered |
| CMM-02 | Dashboard overview: totals and quick actions | S3 v1.1 §3; brief not supplied | 3.2, 5.2, 9 (item 5) | [Not Verified] | Covered |
| CMM-03 | Page management | S3 v1.1 §3; brief not supplied | 3.3, 9 (item 6) | [Not Verified] | Partially Covered |
| CMM-04 | News & Insights management | S3 v1.1 §3; brief not supplied | 3.4, 9 (item 6) | [Not Verified] | Partially Covered |
| CMM-05 | Projects management | S3 v1.1 §3; brief not supplied | 3.5, 9 (items 6, 9) | [Not Verified] | Covered |
| CMM-06 | Events management | S3 v1.1 §3; brief not supplied | 3.6, 9 (items 6, 10) | [Not Verified] | Covered |
| CMM-07 | Gallery management | S3 v1.1 §3; brief not supplied | 3.7, 9 (items 6, 11) | [Not Verified] | Covered |
| CMM-08 | Team management | S3 v1.1 §3; brief not supplied | 3.8, 9 (items 6, 11) | [Not Verified] | Covered |
| CMM-09 | Partners management | S3 v1.1 §3; brief not supplied | 3.9, 9 (items 6, 11) | [Not Verified] | Covered |
| CMM-10 | Media library: upload, preview, search, reuse, alt text, removal | S3 v1.1 §3; brief not supplied | 3.10, 5.5, 9 (item 8) | [Not Verified] | Partially Covered |
| CMM-11 | Website settings: contact information, social links, WhatsApp, basic information, logo | S3 v1.1 §3; brief not supplied | 3.11, 9 (item 6) | [Not Verified] | Covered |
| CMS-3.1.1 | Secure administrator login. | S3 v1.1 section 3.1; brief not supplied | 3.1.1 | [Not Verified] | Covered |
| CMS-3.1.2 | Protected dashboard routes. | S3 v1.1 section 3.1; brief not supplied | 3.1.2 | [Not Verified] | Covered |
| CMS-3.1.3 | Secure logout. | S3 v1.1 section 3.1; brief not supplied | 3.1.3 | [Not Verified] | Covered |
| CMS-3.1.4 | Password management. | S3 v1.1 section 3.1; brief not supplied | 3.1.4 | [Not Verified] | Covered |
| CMS-3.1.5 | Restricted access to authorized administrators. | S3 v1.1 section 3.1; brief not supplied | 3.1.5 | [Not Verified] | Partially Covered |
| CMS-3.2.1 | Total projects. | S3 v1.1 section 3.2; brief not supplied | 3.2.1 | [Not Verified] | Covered |
| CMS-3.2.2 | Total news articles. | S3 v1.1 section 3.2; brief not supplied | 3.2.2 | [Not Verified] | Covered |
| CMS-3.2.3 | Total events. | S3 v1.1 section 3.2; brief not supplied | 3.2.3 | [Not Verified] | Covered |
| CMS-3.2.4 | Total gallery items. | S3 v1.1 section 3.2; brief not supplied | 3.2.4 | [Not Verified] | Covered |
| CMS-3.2.5 | Total team members. | S3 v1.1 section 3.2; brief not supplied | 3.2.5 | [Not Verified] | Covered |
| CMS-3.2.6 | Total partners. | S3 v1.1 section 3.2; brief not supplied | 3.2.6 | [Not Verified] | Covered |
| CMS-3.2.7 | Quick actions for creating new content. | S3 v1.1 section 3.2; brief not supplied | 3.2.7 | [Not Verified] | Covered |
| CMS-3.3.1 | View existing website pages. | S3 v1.1 section 3.3; brief not supplied | 3.3.1 | [Not Verified] | Covered |
| CMS-3.3.2 | Edit page titles and descriptions. | S3 v1.1 section 3.3; brief not supplied | 3.3.2 | [Not Verified] | Covered |
| CMS-3.3.3 | Update page images. | S3 v1.1 section 3.3; brief not supplied | 3.3.3 | [Not Verified] | Covered |
| CMS-3.3.4 | Update content in English and Somali. | S3 v1.1 section 3.3; brief not supplied | 3.3.4 | [Not Verified] | Partially Covered |
| CMS-3.3.5 | Save changes and publish updates. | S3 v1.1 section 3.3; brief not supplied | 3.3.5 | [Not Verified] | Covered |
| CMS-3.4.1 | Create news articles. | S3 v1.1 section 3.4; brief not supplied | 3.4.1 | [Not Verified] | Covered |
| CMS-3.4.2 | Edit existing articles. | S3 v1.1 section 3.4; brief not supplied | 3.4.2 | [Not Verified] | Covered |
| CMS-3.4.3 | Add titles and descriptions. | S3 v1.1 section 3.4; brief not supplied | 3.4.3 | [Not Verified] | Covered |
| CMS-3.4.4 | Upload featured images. | S3 v1.1 section 3.4; brief not supplied | 3.4.4 | [Not Verified] | Covered |
| CMS-3.4.5 | Add article content. | S3 v1.1 section 3.4; brief not supplied | 3.4.5 | [Not Verified] | Covered |
| CMS-3.4.6 | Select publication language. | S3 v1.1 section 3.4; brief not supplied | 3.4.6 | [Not Verified] | Partially Covered |
| CMS-3.4.7 | Publish and unpublish articles. | S3 v1.1 section 3.4; brief not supplied | 3.4.7 | [Not Verified] | Covered |
| CMS-3.4.8 | Delete articles. | S3 v1.1 section 3.4; brief not supplied | 3.4.8 | [Not Verified] | Covered |
| CMS-3.5.1 | Create new projects. | S3 v1.1 section 3.5; brief not supplied | 3.5.1 | [Not Verified] | Covered |
| CMS-3.5.2 | Add project titles and descriptions. | S3 v1.1 section 3.5; brief not supplied | 3.5.2 | [Not Verified] | Covered |
| CMS-3.5.3 | Select the relevant division. | S3 v1.1 section 3.5; brief not supplied | 3.5.3 | [Not Verified] | Covered |
| CMS-3.5.4 | Upload project cover images. | S3 v1.1 section 3.5; brief not supplied | 3.5.4 | [Not Verified] | Covered |
| CMS-3.5.5 | Add project photographs and videos. | S3 v1.1 section 3.5; brief not supplied | 3.5.5 | [Not Verified] | Covered |
| CMS-3.5.6 | Update project information. | S3 v1.1 section 3.5; brief not supplied | 3.5.6 | [Not Verified] | Covered |
| CMS-3.5.7 | Publish or unpublish projects. | S3 v1.1 section 3.5; brief not supplied | 3.5.7 | [Not Verified] | Covered |
| CMS-3.6.1 | Create new events. | S3 v1.1 section 3.6; brief not supplied | 3.6.1 | [Not Verified] | Covered |
| CMS-3.6.2 | Add event titles and descriptions. | S3 v1.1 section 3.6; brief not supplied | 3.6.2 | [Not Verified] | Covered |
| CMS-3.6.3 | Upload event banners and photographs. | S3 v1.1 section 3.6; brief not supplied | 3.6.3 | [Not Verified] | Covered |
| CMS-3.6.4 | Set event dates and times. | S3 v1.1 section 3.6; brief not supplied | 3.6.4 | [Not Verified] | Covered |
| CMS-3.6.5 | Add event locations. | S3 v1.1 section 3.6; brief not supplied | 3.6.5 | [Not Verified] | Covered |
| CMS-3.6.6 | Add relevant division or category. | S3 v1.1 section 3.6; brief not supplied | 3.6.6 | [Not Verified] | Covered |
| CMS-3.6.7 | Publish or unpublish events. | S3 v1.1 section 3.6; brief not supplied | 3.6.7 | [Not Verified] | Covered |
| CMS-3.6.8 | Update event information. | S3 v1.1 section 3.6; brief not supplied | 3.6.8 | [Not Verified] | Covered |
| CMS-3.6.9 | Mark events as completed. | S3 v1.1 section 3.6; brief not supplied | 3.6.9 | [Not Verified] | Covered |
| CMS-3.7.1 | Upload photographs. | S3 v1.1 section 3.7; brief not supplied | 3.7.1 | [Not Verified] | Covered |
| CMS-3.7.2 | Add video links or supported video content. | S3 v1.1 section 3.7; brief not supplied | 3.7.2 | [Not Verified] | Covered |
| CMS-3.7.3 | Add titles and descriptions. | S3 v1.1 section 3.7; brief not supplied | 3.7.3 | [Not Verified] | Covered |
| CMS-3.7.4 | Organize media into categories. | S3 v1.1 section 3.7; brief not supplied | 3.7.4 | [Not Verified] | Covered |
| CMS-3.7.5 | Edit gallery information. | S3 v1.1 section 3.7; brief not supplied | 3.7.5 | [Not Verified] | Covered |
| CMS-3.7.6 | Remove media items. | S3 v1.1 section 3.7; brief not supplied | 3.7.6 | [Not Verified] | Covered |
| CMS-3.8.1 | Add team members. | S3 v1.1 section 3.8; brief not supplied | 3.8.1 | [Not Verified] | Covered |
| CMS-3.8.2 | Upload profile photographs. | S3 v1.1 section 3.8; brief not supplied | 3.8.2 | [Not Verified] | Covered |
| CMS-3.8.3 | Add names and professional positions. | S3 v1.1 section 3.8; brief not supplied | 3.8.3 | [Not Verified] | Covered |
| CMS-3.8.4 | Add biographies. | S3 v1.1 section 3.8; brief not supplied | 3.8.4 | [Not Verified] | Covered |
| CMS-3.8.5 | Edit and remove team profiles. | S3 v1.1 section 3.8; brief not supplied | 3.8.5 | [Not Verified] | Covered |
| CMS-3.9.1 | Add partner organizations. | S3 v1.1 section 3.9; brief not supplied | 3.9.1 | [Not Verified] | Covered |
| CMS-3.9.2 | Upload partner logos. | S3 v1.1 section 3.9; brief not supplied | 3.9.2 | [Not Verified] | Covered |
| CMS-3.9.3 | Add organization names. | S3 v1.1 section 3.9; brief not supplied | 3.9.3 | [Not Verified] | Covered |
| CMS-3.9.4 | Add descriptions and website links. | S3 v1.1 section 3.9; brief not supplied | 3.9.4 | [Not Verified] | Covered |
| CMS-3.9.5 | Update or remove partner information. | S3 v1.1 section 3.9; brief not supplied | 3.9.5 | [Not Verified] | Covered |
| CMS-3.10.1 | Upload images. | S3 v1.1 section 3.10; brief not supplied | 3.10.1 | [Not Verified] | Partially Covered |
| CMS-3.10.2 | Upload supported video files or add external video links. | S3 v1.1 section 3.10; brief not supplied | 3.10.2 | [Not Verified] | Partially Covered |
| CMS-3.10.3 | View uploaded media. | S3 v1.1 section 3.10; brief not supplied | 3.10.3 | [Not Verified] | Covered |
| CMS-3.10.4 | Search and reuse existing media. | S3 v1.1 section 3.10; brief not supplied | 3.10.4 | [Not Verified] | Covered |
| CMS-3.10.5 | Add alternative text and descriptions. | S3 v1.1 section 3.10; brief not supplied | 3.10.5 | [Not Verified] | Covered |
| CMS-3.10.6 | Remove unused media where appropriate. | S3 v1.1 section 3.10; brief not supplied | 3.10.6 | [Not Verified] | Partially Covered |
| CMS-3.11.1 | Website contact information. | S3 v1.1 section 3.11; brief not supplied | 3.11.1 | [Not Verified] | Covered |
| CMS-3.11.2 | Social media links (Facebook, YouTube, Instagram, TikTok and LinkedIn; v1.1 says social media links, and the platforms are named in the project instructions). | S3 v1.1 section 3.11; brief not supplied | 3.11.2 | [Not Verified] | Covered |
| CMS-3.11.3 | WhatsApp contact number. | S3 v1.1 section 3.11; brief not supplied | 3.11.3 | [Not Verified] | Covered |
| CMS-3.11.4 | Basic website information. | S3 v1.1 section 3.11; brief not supplied | 3.11.4 | [Not Verified] | Covered |
| CMS-3.11.5 | Logo and selected website assets. | S3 v1.1 section 3.11; brief not supplied | 3.11.5 | [Not Verified] | Covered |
| PUB-01 | Draft, published and unpublished content workflow | S9 project instructions; S3 v1.1 §4; brief not supplied | 4.1 to 4.4, 9 (item 7) | [Mandatory] | Covered |
| PUB-02 | Unpublished content never exposed through public APIs | S9 project instructions; S3 v1.1 §4; brief not supplied | 4.5, 4.6, 5.4, 9 (item 18) | [Mandatory] | Covered |
| PUB-03 | Django Admin customization (not assumed to be automatic) | S9 project instructions; S3 v1.1 §2.3 | 2.3, 3, 5.2 | [Approved] | Covered |
| NFR-01 | Responsive on mobile, tablet and desktop | S3 v1.1 §7; brief not supplied | 7.1, 9 (item 19) | [Not Verified] | Covered |
| NFR-02 | Fast page loading and optimized media | S3 v1.1 §7; brief not supplied | 7.2 | [Not Verified] | Covered |
| NFR-03 | Secure authentication, protected endpoints, validated inputs, secure uploads | S3 v1.1 §7; brief not supplied | 7.3, 7.4, 5.8, 9 (item 20) | [Not Verified] | Covered |
| NFR-04 | Accessible and user-friendly interfaces | S3 v1.1 §7; brief not supplied | 7.6 | [Not Verified] | Partially Covered |
| NFR-05 | Data protection for contact and subscriber data | S9 (NFR category to be documented); not defined in S3 or S1 | 7.5 | [Open] | Open |
| NFR-06 | Reliability and availability | S9 (NFR category to be documented); not defined in S3 or S1 | 7.10 | [Open] | Open |
| NFR-07 | SSL/HTTPS security | S9 (Let's Encrypt in approved stack); S3 v1.1 §7 | 7.12, 10.5 | [Approved] | Covered |
| NFR-08 | Regular database and media backups | S3 v1.1 §7; brief not supplied | 7.11, 10.6 | [Not Verified] | Partially Covered |
| NFR-09 | Backup restoration tested | S3 v1.1 §7; brief not supplied | 9 (item 21), 10.6 | [Not Verified] | Covered |
| ARC-01 | Frontend: Next.js with TypeScript | S9 project instructions; S3 v1.1 §5 | 5 | [Approved] | Covered |
| ARC-02 | Styling and animation: Tailwind CSS and Framer Motion | S9 project instructions; S3 v1.1 §5 | 5 | [Approved] | Covered |
| ARC-03 | Backend: Python, Django, Django REST Framework | S9 project instructions; S3 v1.1 §5 | 5, 5.1, 5.4 | [Approved] | Covered |
| ARC-04 | Admin dashboard: customized Django Admin | S9 project instructions; S3 v1.1 §5 | 5.2 | [Approved] | Covered |
| ARC-05 | Database: PostgreSQL | S9 project instructions; S3 v1.1 §5 | 5.3 | [Approved] | Covered |
| ARC-06 | Media storage: Cloudinary or equivalent | S9 project instructions; S3 v1.1 §5 | 5.5, 3.10 | [Approved] | Covered |
| ARC-07 | API documentation: drf-spectacular / OpenAPI | S9 project instructions; S3 v1.1 §5 | 5.4, 10.10 | [Approved] | Covered |
| ARC-08 | Containerization, proxy, hosting and SSL: Docker, Nginx, Vercel, DigitalOcean, Let's Encrypt | S9 project instructions; S3 v1.1 §5 | 5, 10.1 to 10.5 | [Approved] | Covered |
| DEP-01 | Frontend, backend and PostgreSQL deployment | S3 v1.1 §10; S9; brief not supplied | 10.1, 10.2, 10.3 | [Not Verified] | Covered |
| DEP-02 | Environment variables and secrets | S3 v1.1 §10; S9; brief not supplied | 10.4 | [Not Verified] | Covered |
| DEP-03 | Production configuration | S3 v1.1 §10; S9; brief not supplied | 10.7 | [Not Verified] | Partially Covered |
| DEP-04 | Registered domain, hosting, SSL and production website delivered | S3 v1.1 §10; S9; brief not supplied | 10.10 (items 8 to 11) | [Not Verified] | Covered |
| DEP-05 | Source code repository and documentation delivered | S3 v1.1 §10; S9; brief not supplied | 10.8, 10.10 (items 1 to 6, 12) | [Not Verified] | Covered |
| DEP-06 | Administrator training and technical handover | S3 v1.1 §10; S9; brief not supplied | 10.9, 10.10 (item 15) | [Not Verified] | Covered |
| DEP-07 | Complete ownership transfer to HIR Media & Innovation Hub | S3 v1.1 §10; S9; brief not supplied | 10.11, 10.10 | [Not Verified] | Covered |
| TST-01 | Acceptance testing before handover | S3 v1.1 §9; brief not supplied | 9 (items 1 to 22) | [Not Verified] | Covered |
| VER-01 | Verification of every requirement against the original Website Development Brief | S1 original brief: not supplied | 12.3, 12.5 | [Not Verified] | Not Verified |
| VER-02 | Verification of visual requirements against the approved Figma prototype | S2 Figma prototype: not supplied | 6.3, 12.3, 12.5 | [Not Verified] | Not Verified |


### Table 21

| Check | Result | Evidence |
| --- | --- | --- |
| Every heading has supporting content | Pass | Headings, paragraphs and tables were walked in order in the extracted file. |
| No promised list is missing | Pass | Every introduction ending with a colon is followed by a list or table. |
| Numbering and cross-references | Pass | Heading numbers are sequential. Every Section reference in the text points to an existing heading. |
| Tables complete | Pass | Every table row has the same number of cells and no empty cell. |
| Open decisions marked | Pass | Appendix A holds 22 items, numbered in sequence, each marked [Open] and none approved. |
| Technology consistency | Pass | Django, Django REST Framework, Django Admin, PostgreSQL, Next.js and TypeScript are used consistently. No conflicting backend, CMS or database technology appears. Node.js is described only as the Next.js build runtime. |
| No unsupported requirement added | Pass | This version adds no requirement. Statements without a source are labeled [Proposed] or [Open]. |
| Verification against the original brief | Not Verified | The brief was not supplied (S1). |
| Verification against the Figma prototype | Not Verified | Figma was not supplied (S2). |


