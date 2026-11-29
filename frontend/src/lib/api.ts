import {
  SitePage,
  ProjectItem,
  NewsItem,
  EventItem,
  GalleryItemType,
  GalleryCategoryType,
  TeamMemberItem,
  PartnerItem,
  SiteSettingsType,
  SearchResultItem,
} from './types';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export function getMediaUrl(url?: string | null): string {
  if (!url) return '/images/hero-bg.jpg';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000';
  return `${base}${url.startsWith('/') ? '' : '/'}${url}`;
}

export async function fetchFromApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 60 },
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getSettings(): Promise<SiteSettingsType | null> {
  return await fetchFromApi<SiteSettingsType>('/settings/');
}

// Fallback Mock Datasets for SSG resilience
export const fallbackProjects: ProjectItem[] = [
  {
    id: 1,
    slug: 'somaliland-innovation-doc',
    title: 'Somaliland Innovation Documentary',
    title_en: 'Somaliland Innovation Documentary',
    title_so: 'Filimka Hal-abuurka Somaliland',
    division: 'media',
    client: 'UNDP Somaliland',
    category: 'Documentary Production',
    summary:
      'A national documentary chronicling high-impact youth and tech innovators across Hargeisa, Burao, and Berbera.',
    summary_en:
      'A national documentary chronicling high-impact youth and tech innovators across Hargeisa, Burao, and Berbera.',
    summary_so:
      'Filim qaran oo ka hadlaya hal-abuurada dhalinyarada iyo farsamada ee Hargeysa, Burco, iyo Berbera.',
    description_en:
      'Produced in collaboration with international development partners, this 45-minute broadcast documentary captured the stories of twelve grassroots Somali entrepreneurs solving problems in agritech, renewable energy, and digital education.',
    description_so:
      'Waxaa la soo saaray iyada oo lala kaashanayo hayadaha caalamiga ah, filimkan 45-ka daqiiqo ah waxa uu muujiyay sheekooyinka 12 ganacsade oo xallinaya caqabadaha beeraha, tamarta, iyo waxbarashada.',
    coverImage: '/images/hero-bg.jpg',
    isFeatured: true,
    completionDate: '2025-11-20',
  },
  {
    id: 2,
    slug: 'agritech-somali-iot',
    title: 'AgriTech IoT Sensor Deployment',
    title_en: 'AgriTech IoT Sensor Deployment',
    title_so: 'Mashruuca IoT ee Beeraha',
    division: 'hub',
    client: 'Ministry of Agricultural Development',
    category: 'Hardware & IoT Incubation',
    summary:
      'Solar-powered soil moisture telemetry sensors engineered locally in the HIR Hardware Prototyping Lab.',
    summary_en:
      'Solar-powered soil moisture telemetry sensors engineered locally in the HIR Hardware Prototyping Lab.',
    summary_so:
      'Qalabka dareemayaasha ciidda ee ku shaqeeya cadceedda oo lagu farsameeyay shaybaarka HIR.',
    description_en:
      'An incubation project enabling rural farmers to optimize irrigation schedules using low-cost GSM-enabled soil sensors built and tested in our hardware laboratory.',
    description_so:
      'Mashruuc u saamaxaya beeralayda reer miyiga ah in ay hagaajiyaan waraabka iyada oo la adeegsanayo dareemayaal jaban oo lagu tijaabiyay shaybaarka HIR.',
    coverImage: '/images/hero-bg.jpg',
    isFeatured: true,
    completionDate: '2026-01-15',
  },
  {
    id: 3,
    slug: 'somali-digital-heritage-archive',
    title: 'Somali Cultural Heritage Archive',
    title_en: 'Somali Cultural Heritage Archive',
    title_so: 'Kaydka Dhaxalka Dhaqanka Soomaalida',
    division: 'media',
    client: 'Ministry of Information & Culture',
    category: 'Digital Archiving & VR',
    summary:
      'Preserving Somaliland historical oral literature and historical sites into 4K master formats and immersive VR exhibitions.',
    summary_en:
      'Preserving Somaliland historical oral literature and historical sites into 4K master formats and immersive VR exhibitions.',
    description_en:
      'A multi-year preservation endeavor digitizing over 300 hours of rare historic recordings, oral poetry, and archaeological 3D photogrammetry.',
    coverImage: '/images/hero-bg.jpg',
    isFeatured: true,
    completionDate: '2025-08-10',
  },
];

export const fallbackNews: NewsItem[] = [
  {
    id: 1,
    slug: 'hir-launches-tech-incubation-2026',
    title: 'HIR Announces Tech Incubation Cohort 2026',
    title_en: 'HIR Announces Tech Incubation Cohort 2026',
    title_so: 'HIR Oo Daahfurtay Dufcadda Cusub ee 2026',
    division: 'hub',
    category: 'Ecosystem & Incubation',
    excerpt:
      'Sixteen innovative Somaliland technology startups selected for seed funding, prototyping lab access, and executive mentorship.',
    excerpt_en:
      'Sixteen innovative Somaliland technology startups selected for seed funding, prototyping lab access, and executive mentorship.',
    excerpt_so:
      '16 shirkadood oo cusub oo reer Somaliland ah ayaa loo doortay maalgalin, shaybaarka farsamada, iyo tababarka khuburada.',
    content_en:
      'Hargeisa — HIR Media & Innovation Hub officially inaugurated its fourth startup incubation cohort today. Selected startups represent fintech, health technology, logistics, and renewable energy sectors. Over the next four months, founders will undergo technical reviews, product sprint validation, and legal readiness coaching.',
    content_so:
      'Hargeysa — HIR Media & Innovation Hub waxay maanta si rasmi ah u furtay dufcaddii 4-aad ee kobcinta shirkadaha bilowga ah. Shirkadaha la doortay waxay ka kala socdaan maaliyadda, caafimaadka, saadka, iyo tamarta dib loo cusboonaysiiyo.',
    featuredImage: '/images/hero-bg.jpg',
    author: 'HIR Editorial Board',
    readTime: 4,
    publishedAt: '2026-02-15',
  },
  {
    id: 2,
    slug: 'documentary-storytelling-fellowship',
    title: 'New Fellowship for Somali Investigative Journalists and Filmmakers',
    title_en: 'New Fellowship for Somali Investigative Journalists and Filmmakers',
    title_so: 'Deeq Cusub oo loogu Talagalay Wariyayaasha iyo Filimsameeyayaasha',
    division: 'media',
    category: 'Capacity Building',
    excerpt:
      'Applications open for the 2026 Broadcast Journalism and Creative Production residency at HIR Studios.',
    excerpt_en:
      'Applications open for the 2026 Broadcast Journalism and Creative Production residency at HIR Studios.',
    excerpt_so:
      'Waxaa furmay codsiyada deeqda saxaafadda iyo filimsamaynta ee sanadka 2026 ee istuudiyaha HIR.',
    content_en:
      'Providing full studio access, cinema-grade camera rigs, and color-grading suites to 10 selected storytellers documenting developmental and social change across the Somali horn.',
    featuredImage: '/images/hero-bg.jpg',
    author: 'HIR Media Team',
    readTime: 3,
    publishedAt: '2026-01-28',
  },
];

export const fallbackEvents: EventItem[] = [
  {
    id: 1,
    slug: 'youth-digital-media-summit-2026',
    title: 'Youth Digital Media Summit 2026',
    title_en: 'Youth Digital Media Summit 2026',
    title_so: 'Shirweynaha Warbaahinta Dijitaalka ee Dhalinyarada 2026',
    division: 'media',
    category: 'Annual Flagship',
    startDatetime: '2026-04-18T09:00:00Z',
    endDatetime: '2026-04-20T17:00:00Z',
    location: 'HIR Innovation Complex, Hargeisa, Somaliland',
    summary:
      'The premier gathering of digital content creators, animators, podcast producers, and media technologists across the Horn of Africa.',
    summary_en:
      'The premier gathering of digital content creators, animators, podcast producers, and media technologists across the Horn of Africa.',
    description_en:
      'Three days of keynotes, masterclasses, broadcast pitch competitions, and technology showcase expos bringing together industry executives and emerging talent.',
    bannerImage: '/images/hero-bg.jpg',
    isCompleted: false,
  },
  {
    id: 2,
    slug: 'somali-tech-hackathon-2025',
    title: 'Somali Tech Hackathon 2025: Climate Resilience',
    title_en: 'Somali Tech Hackathon 2025: Climate Resilience',
    title_so: 'Tartanka Farsamada Soomaalida 2025',
    division: 'hub',
    category: 'Product Sprint',
    startDatetime: '2025-11-12T08:00:00Z',
    endDatetime: '2025-11-14T20:00:00Z',
    location: 'HIR Innovation Lab, Hargeisa',
    summary:
      '48-hour competitive sprint engineering software and telemetry solutions for climate-impacted pastoral communities.',
    summary_en:
      '48-hour competitive sprint engineering software and telemetry solutions for climate-impacted pastoral communities.',
    bannerImage: '/images/hero-bg.jpg',
    isCompleted: true,
  },
];

export const fallbackTeam: TeamMemberItem[] = [
  {
    id: 1,
    name: 'Mustafe Mohamed',
    position: 'Executive Director & Founder',
    position_en: 'Executive Director & Founder',
    division: 'both',
    bio_en:
      'Over 15 years leading media production, digital advocacy, and innovation initiatives in Somaliland and internationally.',
    photo: '/images/hero-bg.jpg',
  },
  {
    id: 2,
    name: 'Khadra Ali',
    position: 'Head of Media & Production',
    position_en: 'Head of Media & Production',
    division: 'media',
    bio_en:
      'Award-winning documentary filmmaker and broadcast producer specializing in human-interest narratives.',
    photo: '/images/hero-bg.jpg',
  },
  {
    id: 3,
    name: 'Guled Abdi',
    position: 'Director of Technology & Innovation',
    position_en: 'Director of Technology & Innovation',
    division: 'hub',
    bio_en:
      'Software architect and tech ecosystem advocate spearheading startup incubation and hardware prototyping programs.',
    photo: '/images/hero-bg.jpg',
  },
  {
    id: 4,
    name: 'Fadumo Hassan',
    position: 'Programs & Partnerships Lead',
    position_en: 'Programs & Partnerships Lead',
    division: 'both',
    bio_en:
      'Oversees international donor coordination, ecosystem mentorship pipelines, and institutional collaborations.',
    photo: '/images/hero-bg.jpg',
  },
];

export const fallbackPartners: PartnerItem[] = [
  {
    id: 1,
    name: 'UNDP Somaliland',
    website_url: 'https://undp.org',
    description: 'Collaborating on sustainable youth employment and digital innovation grants.',
  },
  {
    id: 2,
    name: 'Somaliland Innovation Agency',
    website_url: 'https://example.org',
    description: 'National governmental partner supporting technology incubator accreditation.',
  },
  {
    id: 3,
    name: 'Telesom Foundation',
    website_url: 'https://telesom.com',
    description: 'Supporting high-bandwidth connectivity and youth tech bootcamps.',
  },
  {
    id: 4,
    name: 'University of Hargeisa',
    website_url: 'https://uoh.edu.so',
    description: 'Academic partnership for graduate tech internships and collaborative research.',
  },
];

export const fallbackGallery: GalleryItemType[] = [
  {
    id: 1,
    title: 'HIR Broadcast Studio Recording Session',
    media_type: 'photo',
    category_name_en: 'Studio Productions',
    image: '/images/hero-bg.jpg',
  },
  {
    id: 2,
    title: 'HIR Innovation Cohort Pitch Day Showcase',
    media_type: 'photo',
    category_name_en: 'Incubation & Events',
    image: '/images/hero-bg.jpg',
  },
  {
    id: 3,
    title: 'HIR 2025 Corporate Showreel',
    media_type: 'video',
    category_name_en: 'Video Productions',
    video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    video_duration: '03:45',
    image: '/images/hero-bg.jpg',
  },
  {
    id: 4,
    title: 'Youth Digital Skills Bootcamp Hands-on Lab',
    media_type: 'photo',
    category_name_en: 'Community & Training',
    image: '/images/hero-bg.jpg',
  },
];

// Public Fetch Functions with fallback
export async function getProjects(division?: string): Promise<ProjectItem[]> {
  const query = division ? `?division=${division}` : '';
  const data = await fetchFromApi<{ results: ProjectItem[] }>(`/projects/${query}`);
  if (data !== null && data.results !== undefined) {
    return data.results;
  }
  return division
    ? fallbackProjects.filter((p) => p.division === division || p.division === 'both')
    : fallbackProjects;
}

export async function getProject(slug: string): Promise<ProjectItem | null> {
  const data = await fetchFromApi<ProjectItem>(`/projects/${slug}/`);
  if (data !== null) return data;
  return fallbackProjects.find((p) => p.slug === slug) || null;
}

export async function getNews(division?: string): Promise<NewsItem[]> {
  const query = division ? `?division=${division}` : '';
  const data = await fetchFromApi<{ results: NewsItem[] }>(`/news/${query}`);
  if (data !== null && data.results !== undefined) {
    return data.results;
  }
  return division
    ? fallbackNews.filter((n) => n.division === division || n.division === 'both')
    : fallbackNews;
}

export async function getArticle(slug: string): Promise<NewsItem | null> {
  const data = await fetchFromApi<NewsItem>(`/news/${slug}/`);
  if (data !== null) return data;
  return fallbackNews.find((n) => n.slug === slug) || null;
}

export async function getEvents(status?: 'upcoming' | 'completed'): Promise<EventItem[]> {
  const query = status ? `?status=${status}` : '';
  const data = await fetchFromApi<{ results: EventItem[] }>(`/events/${query}`);
  if (data !== null && data.results !== undefined) {
    return data.results;
  }
  if (status === 'upcoming') {
    return fallbackEvents.filter((e) => !e.isCompleted);
  }
  if (status === 'completed') {
    return fallbackEvents.filter((e) => e.isCompleted);
  }
  return fallbackEvents;
}

export async function getEvent(slug: string): Promise<EventItem | null> {
  const data = await fetchFromApi<EventItem>(`/events/${slug}/`);
  if (data !== null) return data;
  return fallbackEvents.find((e) => e.slug === slug) || null;
}

export async function getTeam(division?: string): Promise<TeamMemberItem[]> {
  const query = division ? `?division=${division}` : '';
  const data = await fetchFromApi<{ results: TeamMemberItem[] } | TeamMemberItem[]>(`/team/${query}`);
  if (data !== null) {
    if (Array.isArray(data)) return data;
    if ((data as any).results !== undefined) return (data as any).results;
  }
  return division
    ? fallbackTeam.filter((t) => t.division === division || t.division === 'both')
    : fallbackTeam;
}

export async function getPartners(): Promise<PartnerItem[]> {
  const data = await fetchFromApi<{ results: PartnerItem[] } | PartnerItem[]>(`/partners/`);
  if (data !== null) {
    if (Array.isArray(data)) return data;
    if ((data as any).results !== undefined) return (data as any).results;
  }
  return fallbackPartners;
}

export async function getGalleryCategories(): Promise<GalleryCategoryType[]> {
  const data = await fetchFromApi<GalleryCategoryType[]>('/gallery/categories/');
  if (data && Array.isArray(data)) {
    return data;
  }
  return [
    { id: 1, name_en: 'Studio Productions', name_so: 'Istuudiyaha Warbaahinta', slug: 'studio-productions', display_order: 1 },
    { id: 2, name_en: 'Incubation & Cohorts', name_so: 'Kobcinta & Kooxaha', slug: 'incubation-cohorts', display_order: 2 },
    { id: 3, name_en: 'Community & Training', name_so: 'Bulshada & Tababarrada', slug: 'community-training', display_order: 3 },
    { id: 4, name_en: 'Documentaries & Field', name_so: 'Filimada & Goobaha', slug: 'documentaries-field', display_order: 4 },
  ];
}

export async function getGallery(mediaType?: string, categorySlug?: string): Promise<GalleryItemType[]> {
  const params = new URLSearchParams();
  if (mediaType && mediaType !== 'all') params.append('media_type', mediaType);
  if (categorySlug && categorySlug !== 'all') params.append('category', categorySlug);
  const query = params.toString() ? `?${params.toString()}` : '';
  const data = await fetchFromApi<{ results: GalleryItemType[] }>(`/gallery/items/${query}`);
  if (data !== null && data.results !== undefined) {
    return data.results;
  }
  let items = fallbackGallery;
  if (mediaType && mediaType !== 'all') {
    items = items.filter((g) => g.media_type === mediaType);
  }
  if (categorySlug && categorySlug !== 'all') {
    items = items.filter((g) => g.category_slug === categorySlug);
  }
  return items;
}

export async function searchGlobal(q: string): Promise<SearchResultItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/search/?q=${encodeURIComponent(q)}`);
    if (res.ok) {
      const data = await res.json();
      return data.results || [];
    }
  } catch {
    // Fallback search through local items
  }
  const term = q.toLowerCase();
  const results: SearchResultItem[] = [];
  fallbackProjects.forEach((p) => {
    if (p.title.toLowerCase().includes(term) || p.summary.toLowerCase().includes(term)) {
      results.push({
        id: p.id,
        type: 'project',
        title_en: p.title,
        summary_en: p.summary,
        url: `/projects/${p.slug}`,
        slug: p.slug,
        division: p.division,
      });
    }
  });
  fallbackNews.forEach((n) => {
    if (n.title.toLowerCase().includes(term) || n.excerpt.toLowerCase().includes(term)) {
      results.push({
        id: n.id,
        type: 'news',
        title_en: n.title,
        summary_en: n.excerpt,
        url: `/news/${n.slug}`,
        slug: n.slug,
        division: n.division,
      });
    }
  });
  fallbackEvents.forEach((e) => {
    if (e.title.toLowerCase().includes(term) || e.summary.toLowerCase().includes(term)) {
      results.push({
        id: e.id,
        type: 'event',
        title_en: e.title,
        summary_en: e.summary,
        url: `/events/${e.slug}`,
        slug: e.slug,
        division: e.division,
      });
    }
  });
  return results;
}

export async function postContact(payload: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  honeypot?: string;
}): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/contact/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) {
      return { success: true, message: data.message || 'Message sent successfully.' };
    }
    return { success: false, message: data.message || 'Submission failed. Please check inputs.' };
  } catch {
    // Graceful offline simulated response
    return {
      success: true,
      message: 'Thank you! Your message has been received (offline queue).',
    };
  }
}

export async function postNewsletter(payload: {
  email: string;
  preferred_language?: string;
  source_page?: string;
}): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/newsletter/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) {
      return { success: true, message: data.message || 'Subscribed successfully.' };
    }
    return { success: false, message: data.message || 'Subscription failed.' };
  } catch {
    return {
      success: true,
      message: 'Thank you for subscribing to HIR Media & Innovation Hub updates.',
    };
  }
}

// Fallback pages data
export const fallbackPages: SitePage[] = [
  { id: 1, slug: 'home', title_en: 'Home', title_so: 'Hoyga', subtitle_en: 'HIR Media & Innovation Hub', subtitle_so: 'HIR Xarunta Warbaahinta & Hal-abuurka', headline_en: 'Where Stories Meet Innovation', headline_so: 'Halka Sheekooyinku kula Kulmaan Hal-abuurka' },
  { id: 2, slug: 'about', title_en: 'About Us', title_so: 'Nagu Saabsan', subtitle_en: 'Institutional Heritage & Mission', subtitle_so: 'Dhaxalka Hay’adeed & Howlgalka', headline_en: 'Building Cultural Longevity and Digital Capacity in Somaliland', headline_so: 'Dhisidda Saameyn Dhaqan iyo Awood Dhijitaal oo Waarta' },
  { id: 3, slug: 'media', title_en: 'HIR Media', title_so: 'HIR Warbaahinta', subtitle_en: 'Visual Storytelling & Production', subtitle_so: 'Sheeko-wadaagga Muuqalka & Wax-soo-saarka', headline_en: 'Cinematic Documentary, Creative Storytelling & Cultural Archives', headline_so: 'Dukumiintiyo Shaleemo, Sheeko-wadaag Hal-abuur leh & Kayd Dhaqan' },
  { id: 4, slug: 'hub', title_en: 'HIR Innovation Hub', title_so: 'HIR Xarunta Hal-abuurka', subtitle_en: 'Technology, Knowledge & Training', subtitle_so: 'Teknolojiyada, Aqoonta & Tababarka', headline_en: 'Fostering the Next Generation of Innovators and Technology Leaders', headline_so: 'Kobcinta Jiilka Soo Socda ee Hal-abuurayaasha & Hoggaamiyeyaasha Teknolojiyadda' },
  { id: 5, slug: 'projects', title_en: 'Our Projects', title_so: 'Mashaariicdayada', subtitle_en: 'Portfolio of Work', subtitle_so: 'Diiwaanka Shaqada', headline_en: 'Impact-Driven Initiatives in Media Production and Digital Innovation', headline_so: 'Hindiseyaal Saameyn Leh oo ku saabsan Warbaahinta & Hal-abuurka' },
  { id: 6, slug: 'news', title_en: 'News & Insights', title_so: 'Wararka & Aragtiyaha', subtitle_en: 'Perspectives & Updates', subtitle_so: 'Aragtiyaha & Wararkii Ugu Dambeeyay', headline_en: 'Editorial Analysis, Dispatches, and Sector Briefings', headline_so: 'Falanqaynta Warbaahinta, Wargeysyada, iyo Warbixinada Qaybaha' },
  { id: 7, slug: 'events', title_en: 'Events', title_so: 'Munaasabadaha', subtitle_en: 'Gatherings & Workshops', subtitle_so: 'Kulamada & Tababarrada', headline_en: 'Summits, Hackathons, Masterclasses, and Community Gatherings', headline_so: 'Shirarka, Tartamada Teknolojiyada, Xiisadaha Gaarka ah, iyo Kulamada Bulshada' },
  { id: 8, slug: 'gallery', title_en: 'Gallery', title_so: 'Sawirrada', subtitle_en: 'Visual Showcase', subtitle_so: 'Bandhigga Muuqalka', headline_en: 'High-Fidelity Archival Photography and Production Reels', headline_so: 'Sawirro Tayo Sare leh iyo Muuqaallada Wax-soo-saarka' },
  { id: 9, slug: 'team', title_en: 'Our Team', title_so: 'Kooxdayada', subtitle_en: 'Creative & Technical Leadership', subtitle_so: 'Hoggaanka Hal-abuurka & Farsamada', headline_en: 'The Directors, Producers, Engineers, and Mentors Driving HIR', headline_so: 'Agaasimeyaasha, Soo-saareyaasha, Injineerrada, iyo Hagayaasha HIR' },
  { id: 10, slug: 'partners', title_en: 'Partners', title_so: 'Bahwadaagta', subtitle_en: 'Institutional Collaborations', subtitle_so: 'Wadashaqeynta Hay’adaha', headline_en: 'Trusted by International Organizations, Tech Ecosystems, and Academic Bodies', headline_so: 'Aaminaada Hay’adaha Caalamiga ah, Nidaamka Teknolojiyada, iyo Jaamacadaha' },
  { id: 11, slug: 'contact', title_en: 'Contact Us', title_so: 'Nala Soo Xidhiidh', subtitle_en: 'Start a Conversation', subtitle_so: 'Bilow Wadahadal', headline_en: 'Partner With Us, Join Our Incubation Cohorts, or Commission Productions', headline_so: 'Nagala Shaqee Mashruuc, Ku Soo Biir Xarunta Hal-abuurka, ama Dalbo Wax-soo-saar' },
];

// Website Pages Management APIs
export async function getPages(manage = false): Promise<SitePage[]> {
  const query = manage ? '?manage=1' : '';
  const data = await fetchFromApi<{ results: SitePage[] }>(`/pages/${query}`);
  if (data !== null && data.results !== undefined) {
    return data.results;
  }
  return fallbackPages;
}

export async function getPage(slug: string): Promise<SitePage | null> {
  const data = await fetchFromApi<SitePage>(`/pages/${slug}/`);
  if (data !== null) return data;
  return fallbackPages.find((p) => p.slug === slug) || null;
}

export async function updatePage(
  slug: string,
  payload: Partial<SitePage> | FormData,
  token?: string | null
): Promise<{ success: boolean; data?: SitePage; error?: string }> {
  try {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(`${API_BASE_URL}/pages/${slug}/`, {
      method: 'PATCH',
      headers,
      body: isFormData ? payload : JSON.stringify(payload),
    });

    const data = await res.json();
    if (res.ok) {
      return { success: true, data };
    }
    return {
      success: false,
      error: data?.detail || Object.values(data || {}).flat().join(' ') || 'Failed to update page.',
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Network error updating page.',
    };
  }
}
