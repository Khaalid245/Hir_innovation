export interface SitePage {
  id: number;
  slug: string;
  title_en: string;
  title_so?: string;
  subtitle_en?: string;
  subtitle_so?: string;
  headline_en?: string;
  headline_so?: string;
  description_en?: string;
  description_so?: string;
  content_en?: string;
  content_so?: string;
  hero_image?: string;
  seo_title_en?: string;
  seo_title_so?: string;
  seo_description_en?: string;
  seo_description_so?: string;
  published_at?: string;
  updated_at?: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  title_en?: string;
  title_so?: string;
  division: 'media' | 'hub' | 'both';
  division_display?: string;
  client?: string;
  client_en?: string;
  client_so?: string;
  category?: string;
  category_en?: string;
  category_so?: string;
  summary: string;
  summary_en?: string;
  summary_so?: string;
  coverImage: string;
  cover_image?: string;
  videoUrl?: string;
  video_url?: string;
  isFeatured: boolean;
  is_featured?: boolean;
  description_en?: string;
  description_so?: string;
  completionDate?: string;
  completion_date?: string;
  status?: 'published' | 'draft' | 'unpublished';
  seo_title_en?: string;
  seo_title_so?: string;
  seo_description_en?: string;
  seo_description_so?: string;
  media_items?: Array<{
    id: number;
    media_type: 'image' | 'video';
    image?: string;
    video_url?: string;
    caption_en?: string;
    caption_so?: string;
    display_order?: number;
  }>;
}

export interface NewsItem {
  id: number;
  slug: string;
  title: string;
  title_en?: string;
  title_so?: string;
  division: 'media' | 'hub' | 'both';
  division_display?: string;
  category: string;
  category_en?: string;
  category_so?: string;
  excerpt: string;
  excerpt_en?: string;
  excerpt_so?: string;
  featuredImage: string;
  featured_image?: string;
  author: string;
  author_name?: string;
  readTime: number;
  reading_time_minutes?: number;
  publishedAt: string;
  published_at?: string;
  is_featured?: boolean;
  status?: 'published' | 'draft' | 'unpublished';
  content_en?: string;
  content_so?: string;
  seo_title_en?: string;
  seo_title_so?: string;
  seo_description_en?: string;
  seo_description_so?: string;
}

export interface EventItem {
  id: number;
  slug: string;
  title: string;
  title_en?: string;
  title_so?: string;
  division: 'media' | 'hub' | 'both';
  division_display?: string;
  category: string;
  category_en?: string;
  category_so?: string;
  startDatetime: string;
  start_datetime?: string;
  endDatetime?: string;
  end_datetime?: string;
  location: string;
  location_en?: string;
  location_so?: string;
  summary: string;
  summary_en?: string;
  summary_so?: string;
  bannerImage: string;
  banner_image?: string;
  isCompleted: boolean;
  is_completed?: boolean;
  status?: 'published' | 'draft' | 'unpublished';
  description_en?: string;
  description_so?: string;
  agenda_highlights_en?: string;
  agenda_highlights_so?: string;
  agenda_items_en?: string[];
  agenda_items_so?: string[];
  published_at?: string;
  publishedAt?: string;
  gallery_albums?: Array<{ id: number; name_en: string; slug: string; item_count: number }>;
}

export interface VideoCard {
  id: number;
  category: string;
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
}


export interface GalleryItemType {
  id: number;
  category?: number;
  category_slug?: string;
  category_name_en?: string;
  category_name_so?: string;
  media_type: 'photo' | 'video';
  title?: string;
  title_en?: string;
  title_so?: string;
  description?: string;
  description_en?: string;
  description_so?: string;
  alt_text_en?: string;
  alt_text_so?: string;
  image?: string;
  video_url?: string;
  video_duration?: string;
  display_order?: number;
  created_at?: string;
}

export interface GalleryCategoryType {
  id: number;
  name_en: string;
  name_so?: string;
  slug: string;
  cover_image?: string;
  description_en?: string;
  description_so?: string;
  event?: number;
  event_id?: number;
  event_title_en?: string;
  event_slug?: string;
  event_date?: string;
  is_featured?: boolean;
  display_order: number;
  item_count?: number;
  preview_images?: string[];
  items?: GalleryItemType[];
}

export interface TeamMemberItem {
  id: number;
  name: string;
  position?: string;
  position_en: string;
  position_so?: string;
  division: 'media' | 'hub' | 'both';
  division_display?: string;
  bio?: string;
  bio_en?: string;
  bio_so?: string;
  photo?: string;
  display_order?: number;
}

export interface PartnerItem {
  id: number;
  name: string;
  category_en?: string;
  category_so?: string;
  logo?: string;
  website_url?: string;
  description?: string;
  description_en?: string;
  description_so?: string;
  alt_text_en?: string;
  alt_text_so?: string;
  display_order?: number;
  is_featured?: boolean;
}

export interface SiteSettingsType {
  site_name_en: string;
  site_name_so: string;
  tagline_en: string;
  tagline_so: string;
  contact_email: string;
  phone_number: string;
  address_en: string;
  address_so: string;
  facebook_url: string;
  youtube_url: string;
  instagram_url: string;
  tiktok_url: string;
  linkedin_url: string;
  whatsapp_number: string;
  whatsapp_default_message: string;
  google_maps_embed_url: string;
  ga_measurement_id: string;
}

export interface SearchResultItem {
  id: number;
  type: 'page' | 'project' | 'news' | 'event';
  title_en: string;
  title_so?: string;
  summary_en: string;
  summary_so?: string;
  url: string;
  slug: string;
  division?: string;
}

export interface ContactMessageItem {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'archived';
  is_notification_sent?: boolean;
  ip_address?: string;
  created_at: string;
  updated_at?: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_superuser: boolean;
}

export interface DashboardMetrics {
  pages?: {
    total: number;
  };
  projects: {
    total: number;
    published: number;
    draft: number;
    featured: number;
    media: number;
    hub: number;
  };
  news: {
    total: number;
    published: number;
    draft: number;
    featured: number;
  };
  events: {
    total: number;
    upcoming: number;
    completed: number;
  };
  gallery: {
    albums: number;
    photos: number;
    videos: number;
    total_items: number;
  };
  partners: {
    total: number;
    featured: number;
  };
  team: {
    total: number;
  };
  messages: {
    total: number;
    new: number;
    read: number;
    archived: number;
  };
}
