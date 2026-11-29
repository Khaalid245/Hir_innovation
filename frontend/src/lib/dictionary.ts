export type Language = 'en' | 'so';

export interface Dictionary {
  nav: {
    about: string;
    media: string;
    hub: string;
    projects: string;
    insights: string;
    events: string;
    gallery: string;
    contact: string;
    search: string;
  };
  header: {
    descriptor: string;
    contactBtn: string;
    langSwitch: string;
  };
  footer: {
    institution: string;
    invitation: string;
    intro: string;
    explore: string;
    connect: string;
    follow: string;
    newsletterTitle: string;
    newsletterSubtitle: string;
    newsletterPlaceholder: string;
    subscribeBtn: string;
    subscribedSuccess: string;
    legal: string;
    copyright: string;
  };
  common: {
    learnMore: string;
    exploreWork: string;
    viewAll: string;
    watchShowreel: string;
    readArticle: string;
    viewProject: string;
    upcoming: string;
    completed: string;
    hargeisaLocation: string;
    whatsappChat: string;
  };
}

export const dictionaries: Record<Language, Dictionary> = {
  en: {
    nav: {
      about: 'About',
      media: 'Media',
      hub: 'Innovation Hub',
      projects: 'Projects',
      insights: 'Insights',
      events: 'Events',
      gallery: 'Gallery',
      contact: 'Contact',
      search: 'Search',
    },
    header: {
      descriptor: 'MEDIA & INNOVATION HUB',
      contactBtn: 'Contact Us',
      langSwitch: 'SO',
    },
    footer: {
      institution: 'HIR MEDIA & INNOVATION HUB',
      invitation: 'Let’s create something impactful together.',
      intro: 'A unified corporate institution driving creative media production, technological skills, and knowledge sharing.',
      explore: 'EXPLORE',
      connect: 'CONNECT',
      follow: 'FOLLOW HIR',
      newsletterTitle: 'Subscribe to Our Newsletter',
      newsletterSubtitle: 'Receive insights on East African media, creative productions, and technology milestones.',
      newsletterPlaceholder: 'Enter your email address',
      subscribeBtn: 'Subscribe',
      subscribedSuccess: 'Thank you for subscribing to HIR insights.',
      legal: 'All Rights Reserved · Privacy & Editorial Policy',
      copyright: '© 2026 HIR Media & Innovation Hub. Hargeisa, Somaliland.',
    },
    common: {
      learnMore: 'Learn More',
      exploreWork: 'Explore Our Work',
      viewAll: 'View All',
      watchShowreel: 'Watch Showreel',
      readArticle: 'Read Full Article',
      viewProject: 'View Project',
      upcoming: 'Upcoming',
      completed: 'Completed',
      hargeisaLocation: 'Hargeisa, Somaliland',
      whatsappChat: 'Chat with HIR on WhatsApp',
    },
  },
  so: {
    nav: {
      about: 'Nagu Saabsan',
      media: 'HIR Media',
      hub: 'Innovation Hub',
      projects: 'Mashaariicda',
      insights: 'Fikradaha',
      events: 'Munaasabadaha',
      gallery: 'Kaydka',
      contact: 'Nala Soo Xidhiidh',
      search: 'Raadi',
    },
    header: {
      descriptor: 'XARUNTA WARBAAHINTA & HAL-ABUURKA',
      contactBtn: 'Nala Xidhiidh',
      langSwitch: 'EN',
    },
    footer: {
      institution: 'HIR MEDIA & INNOVATION HUB',
      invitation: 'Aan si wadajir ah u abuurno wax saameyn leh.',
      intro: 'Hay’ad mideysan oo wadda wax-soo-saarka warbaahinta, xirfadaha tiknoolajiyada, iyo wadaagga aqoonta.',
      explore: 'BAADH',
      connect: 'XIDHIIDHKA',
      follow: 'NAGA LA SOCO',
      newsletterTitle: 'Iska Diiwaangeli Wargayska',
      newsletterSubtitle: 'Hel wararkii ugu dambeeyay ee warbaahinta, wax-soo-saarka hal-abuurka, iyo horumarka tiknoolajiyada.',
      newsletterPlaceholder: 'Geli cinwaankaaga email-ka',
      subscribeBtn: 'Diiwaangeli',
      subscribedSuccess: 'Waad ku mahadsan tahay is-diiwaangelinta.',
      legal: 'Xuquuqda oo Dhan Way Dhawran Yihiin',
      copyright: '© 2026 HIR Media & Innovation Hub. Hargeysa, Somaliland.',
    },
    common: {
      learnMore: 'Faahfaahin Dheeraad ah',
      exploreWork: 'Baadh Shaqadayada',
      viewAll: 'Eeg Dhammaan',
      watchShowreel: 'Daawo Muuqaalka',
      readArticle: 'Akhri Qoraalka Buuxa',
      viewProject: 'Eeg Mashruuca',
      upcoming: 'Soo Socda',
      completed: 'Dhamaaday',
      hargeisaLocation: 'Hargeysa, Somaliland',
      whatsappChat: 'Nagala xidhiidh WhatsApp',
    },
  },
};
