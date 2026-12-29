export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
  displayDomain: string;
  screenshotUrl: string;
  screenshotSrcSet?: string;
  screenshotAlt: string;
  width: number;
  height: number;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  outcome: string;
  isPlaceholder?: boolean;
}

export interface SkillGroup {
  id: 'frontend' | 'tools' | 'automation';
  number: string;
  label: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export type ContactChannelId =
  | 'whatsapp'
  | 'email'
  | 'facebook'
  | 'instagram'
  | 'linkedin';

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  value: string;
  href: string;
  ariaLabel: string;
  external: boolean;
  brandColor: string;
  glowColor: string;
}

export const PROFILE = {
  name: 'Wahid',
  location: 'Bangladesh',
  role: 'Freelance Web Developer',
  brand: 'WebCraft Africa',
  oneLineIdentity:
    'Freelance web developer in Bangladesh and founder of WebCraft Africa, building fast, dependable websites for small businesses.',
  heroWebpSrcSet:
    '/assets/images/wahid-portrait-hero-480.webp 480w, /assets/images/wahid-portrait-hero.webp 800w',
  avatarWebpSrc: '/assets/images/wahid-brand-logo-192.webp',
  brandLogoWebpSrcSet:
    '/assets/images/wahid-brand-logo-192.webp 192w, /assets/images/wahid-brand-logo.webp 512w',
  brandLogoPngSrc: '/assets/images/wahid-brand-logo.png',
  portraitCandidates: [
    '/assets/images/wahid-portrait-hero.webp',
    '/assets/aistudio/wahid-portrait-cutout_5de7cc24.png',
    '/assets/wahid-portrait-cutout.png',
    '/assets/images/wahid-portrait.png',
    '/assets/images/wahid-portrait.jpg',
    '/assets/images/wahid-portrait.webp',
  ],
};

export const ABOUT_CONTENT = {
  index: '01',
  kicker: 'About',
  heading: 'Independent web craft built for small businesses.',
  lead: 'I am Wahid, a freelance web developer based in Bangladesh, and I run WebCraft Africa.',
  requiredSentence:
    'I started WebCraft Africa to help small businesses get a clean, professional website they can be proud of.',
  closing:
    'Every website I build focuses on clarity, mobile usability, and a dependable presence that represents your business well.',
  facts: [
    {label: 'Developer', value: 'Wahid'},
    {label: 'Based in', value: 'Bangladesh'},
    {label: 'Brand', value: 'WebCraft Africa'},
    {label: 'Focus', value: 'Small Business Websites'},
  ],
};

export const WHATSAPP_URL = 'https://wa.me/8801629159068';

export function buildWhatsAppServiceUrl(serviceTitle?: string): string {
  if (!serviceTitle) {
    return WHATSAPP_URL;
  }
  const message = encodeURIComponent(
    `Hello Wahid, I would like to ask about ${serviceTitle}.`,
  );
  return `${WHATSAPP_URL}?text=${message}`;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Business Websites',
    description:
      'Receive a complete, mobile-ready website designed to present your small business clearly and earn customer trust.',
    outcome: 'Full web presence',
  },
  {
    number: '02',
    title: 'Landing Pages',
    description:
      'Receive a focused one-page site built around a single product or offer so visitors can understand it and respond right away.',
    outcome: 'Single-offer page',
  },
  {
    number: '03',
    title: 'Admin Panels',
    description:
      'Receive a private dashboard where you can easily update and manage your own website content and business data.',
    outcome: 'Self-managed data',
  },
  {
    number: '04',
    title: 'Chatbots / WhatsApp Agents',
    description:
      'Receive an automated customer assistant that answers common questions on WhatsApp or your site without manual delays.',
    outcome: 'Automated replies',
  },
  {
    number: '05',
    title: 'Online Ordering Sites',
    description:
      'Receive a straightforward ordering site where your customers can browse offerings and place orders online.',
    outcome: 'Direct online orders',
  },
  {
    number: '06',
    title: 'Digital Marketing',
    description:
      'Receive practical online promotion focused on helping your business reach more potential customers.',
    outcome: 'Customer outreach',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'flying-dragon-fc',
    number: '01',
    title: 'Flying Dragon FC',
    category: 'Football Club Website',
    description:
      'The official website for a football club, with squad, leadership and founders pages, fixtures, stats, news, a photo gallery, a trials and contact page, and an admin panel to manage the content.',
    liveUrl: 'https://flying-dragon-fc.netlify.app/',
    displayDomain: 'flying-dragon-fc.netlify.app',
    screenshotUrl: '/assets/images/flying-dragon-fc.webp',
    screenshotSrcSet:
      '/assets/images/flying-dragon-fc-640.webp 640w, /assets/images/flying-dragon-fc.webp 1200w',
    screenshotAlt:
      'Live screenshot of the Flying Dragon FC official website showing the club hero, navigation, and emblem.',
    width: 1200,
    height: 750,
  },
  {
    id: 'dhaka-futsal-supercup',
    number: '02',
    title: 'Dhaka Futsal Supercup',
    category: 'Tournament Website',
    description: 'A tournament website for the Dhaka Futsal Supercup.',
    liveUrl: 'https://dhaka-futsal-supercup.netlify.app',
    displayDomain: 'dhaka-futsal-supercup.netlify.app',
    screenshotUrl: '/assets/images/dhaka-futsal-supercup.webp',
    screenshotSrcSet:
      '/assets/images/dhaka-futsal-supercup-640.webp 640w, /assets/images/dhaka-futsal-supercup.webp 1200w',
    screenshotAlt:
      'Live screenshot of the Dhaka Futsal Supercup website showing the tournament banner and fixtures section.',
    width: 1200,
    height: 750,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    number: '01',
    label: 'Frontend',
    items: [
      'HTML, CSS, JavaScript',
      'React, Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Responsive design, animation',
    ],
  },
  {
    id: 'tools',
    number: '02',
    label: 'Tools and deployment',
    items: [
      'Vite',
      'Netlify (hosting)',
      'Git and GitHub',
      'VS Code',
    ],
  },
  {
    id: 'automation',
    number: '03',
    label: 'AI and automation',
    items: [
      'AI-assisted development',
      'Building chatbots and WhatsApp agents',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discussion',
    description:
      'We talk over WhatsApp so I can understand your business and exactly what your website needs to do.',
  },
  {
    number: '02',
    title: 'Planning and design',
    description:
      'I map out a clear page structure and visual direction tailored to represent your business well.',
  },
  {
    number: '03',
    title: 'Building',
    description:
      'I build your website with clean code, responsive layouts, and smooth interactions across all screen sizes.',
  },
  {
    number: '04',
    title: 'Review',
    description:
      'I share the finished site with you so we can go through the details and make any requested changes.',
  },
  {
    number: '05',
    title: 'Launch',
    description:
      'Once you are happy with everything, I publish your website online and verify that it runs smoothly.',
  },
];

export const EMAIL_ADDRESS = 'wahidturjoy18989@gmail.com';
export const EMAIL_MAILTO = `mailto:${EMAIL_ADDRESS}`;
export const WHATSAPP_DISPLAY_NUMBER = '01629159068';

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY_NUMBER,
    href: WHATSAPP_URL,
    ariaLabel: "Open Wahid's WhatsApp chat",
    external: true,
    brandColor: '#15803d',
    glowColor: 'rgba(21, 128, 61, 0.24)',
  },
  {
    id: 'email',
    label: 'Email',
    value: EMAIL_ADDRESS,
    href: EMAIL_MAILTO,
    ariaLabel: 'Send an email to Wahid',
    external: false,
    brandColor: '#1e40d8',
    glowColor: 'rgba(30, 64, 216, 0.24)',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61596251984127',
    ariaLabel: "Open Wahid's Facebook profile",
    external: true,
    brandColor: '#1877f2',
    glowColor: 'rgba(24, 119, 242, 0.24)',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@m.a.wahid12',
    href: 'https://www.instagram.com/m.a.wahid12',
    ariaLabel: "Open Wahid's Instagram profile",
    external: true,
    brandColor: '#d62976',
    glowColor: 'rgba(214, 41, 118, 0.24)',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'LinkedIn',
    href: 'https://www.linkedin.com/in/wahid-turjoy-2a9118448',
    ariaLabel: "Open Wahid's LinkedIn profile",
    external: true,
    brandColor: '#0a66c2',
    glowColor: 'rgba(10, 102, 194, 0.24)',
  },
];
