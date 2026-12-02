import { ProjectCaseStudy, ServiceItem, ProcessStep, SkillItem } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Chaitanya Deokar',
  brandName: 'CHAITANYA®',
  title: 'Social Media Marketer | Creative Strategist | Video Editor | AI & Data Science Graduate',
  email: 'chaitanyadeokarvines@gmail.com',
  phone: '+91 99756 56040',
  phoneRaw: '+919975656040',
  whatsappNumber: '919975656040',
  location: 'Available Worldwide for Remote Projects & Consultations',
  heroBadge: 'AI × CREATIVITY',
  heroSecondary: 'Turning Ideas Into Impact.',
  heroDescription:
    "I'm Chaitanya Deokar, an AI & Data Science graduate with a passion for creative storytelling, digital marketing, and brand development. I combine technology, creativity, and strategy to create engaging content and help brands strengthen their digital presence.",
  aboutTitle: 'More Than Just Creative.',
  aboutSubtitle: 'Where Technology Meets Creativity.',
  aboutParagraphs: [
    "My name is Chaitanya Deokar, and I'm an AI & Data Science graduate with knowledge of AI technologies.",
    "Alongside my technical background, I have experience in creative work, including video editing, branding, and social media marketing.",
    "I've worked with established YouTubers, social media influencers, and architecture firms to create engaging content and strengthen their online presence.",
    "My approach combines creativity, technology, and strategic thinking to produce meaningful digital experiences."
  ],
  aboutBadges: [
    'Creative Strategy',
    'Social Media Marketing',
    'Video Editing',
    'AI & Technology'
  ]
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'hgpworld',
    title: 'HGPworld',
    client: 'HGPworld',
    category: 'YouTube Content & Branding',
    accentColor: '#FF6418',
    externalUrl: 'https://www.youtube.com/@HGPworld',
    handle: '@HGPworld',
    videoId: 'GDYXwF1Ha1k',
    videoOrientation: 'vertical',
    shortDescription: 'Video editing and visual branding for the HGPworld YouTube channel.',
    role: 'Creative Strategist & Video Editor',
    whatIDid: [
      'Edited videos with strong hooks and tight pacing',
      'Designed thumbnails and a consistent channel look',
      'Planned content to keep viewers watching'
    ],
    tags: ['Video Editing', 'Thumbnails', 'Branding']
  },
  {
    id: 'aye-mumbhai',
    title: 'Aye Mumbhai',
    client: 'Aye Mumbhai',
    category: 'Channel Growth & Revamp',
    accentColor: '#FFD329',
    externalUrl: 'https://www.youtube.com/@AyeMumbhai',
    handle: '@AyeMumbhai',
    videoId: 'VOfnwnJsR3E',
    videoOrientation: 'horizontal',
    shortDescription: "Content strategy and editing to rebuild the channel's online presence.",
    role: 'Creative Strategist & Channel Consultant',
    whatIDid: [
      'Reviewed past videos and refreshed the content plan',
      'Updated thumbnails and titles',
      'Edited videos with faster, cleaner cuts'
    ],
    tags: ['Content Strategy', 'Video Editing', 'Channel Revamp']
  },
  {
    id: 'prapti-chowdhury',
    title: 'Prapti Chowdhury',
    client: 'Prapti Chowdhury',
    category: 'Influencer Ad Campaigns',
    accentColor: '#B794F4',
    externalUrl: 'https://www.instagram.com/prapti_chowdhuryy/',
    handle: '@prapti_chowdhuryy',
    thumbnail: '/work/lenskart-poster.jpg',
    videoFile: '/work/lenskart-reel.mp4',
    videoOrientation: 'vertical',
    videoCaption: 'Lenskart Shunya Collection · Festive promo reel',
    shortDescription: 'Promotional reels for brand campaigns on Instagram.',
    role: 'Video Editor',
    whatIDid: [
      'Edited short vertical (9:16) promo reels',
      'Added captions, transitions and sound design',
      "Kept the creator's style while following the brand's brief"
    ],
    tags: ['Reels', 'Brand Campaigns', 'Short-form']
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'smm',
    title: 'SOCIAL MEDIA MANAGEMENT',
    description:
      'Managing business social media accounts, maintaining consistent branding, and creating content that connects with the right audience.',
    colorName: 'Orange',
    bgColor: '#FF6418',
    textColor: '#FFFFFF',
    borderColor: '#111111',
    iconType: 'social',
    deliverables: [
      'Profile & Grid Visual Overhaul',
      'Consistent Weekly Scheduling',
      'Community Engagement & Outreach',
      'Monthly Content Cadence Planning'
    ]
  },
  {
    id: 'strategy',
    title: 'CONTENT STRATEGY',
    description:
      'Developing creative strategies designed to increase audience engagement, strengthen brand identity, and support business growth.',
    colorName: 'Electric Blue',
    bgColor: '#3467FF',
    textColor: '#FFFFFF',
    borderColor: '#111111',
    iconType: 'strategy',
    deliverables: [
      'Audience Persona Research',
      'Content Pillar Architecture',
      'Competitor & Trend Analysis',
      'Long-Term Brand Positioning'
    ]
  },
  {
    id: 'creation',
    title: 'CONTENT CREATION & EDITING',
    description:
      'Creating, editing, and publishing engaging videos, social media posts, promotional content, and visual storytelling experiences.',
    colorName: 'Bright Yellow',
    bgColor: '#FFD329',
    textColor: '#111111',
    borderColor: '#111111',
    iconType: 'video',
    deliverables: [
      'High-Retention Video Editing',
      'YouTube Packaging & Thumbnails',
      'Short-Form Reels / Shorts (9:16)',
      'Motion Graphics & Sound Design'
    ]
  },
  {
    id: 'advertising',
    title: 'PAID ADVERTISING',
    description:
      'Planning and managing Facebook and Instagram advertising campaigns focused on reaching relevant audiences and supporting marketing goals.',
    colorName: 'Light Lavender',
    bgColor: '#E2D9F3',
    textColor: '#111111',
    borderColor: '#111111',
    iconType: 'ads',
    deliverables: [
      'Meta Ads Campaign Architecture',
      'Creative Ad Copy & Visuals',
      'Target Audience Segmentation',
      'Performance Tracking & Optimization'
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    name: 'DISCOVER',
    description: 'Understand the brand, audience, challenges, and objectives.',
    color: '#FF6418',
    badgeBg: '#FF6418'
  },
  {
    number: '02',
    name: 'STRATEGIZE',
    description: 'Develop a clear creative direction and content strategy.',
    color: '#3467FF',
    badgeBg: '#3467FF'
  },
  {
    number: '03',
    name: 'CREATE',
    description: 'Transform ideas into engaging content, campaigns, and visual experiences.',
    color: '#FFD329',
    badgeBg: '#FFD329'
  },
  {
    number: '04',
    name: 'OPTIMIZE',
    description: 'Review performance, identify opportunities, and continuously improve.',
    color: '#111111',
    badgeBg: '#111111'
  }
];

export const SKILLS_LIST: SkillItem[] = [
  { name: 'Social Media Marketing', category: 'Marketing', colorClass: 'bg-[#FF6418] text-white border-black' },
  { name: 'Social Media Management', category: 'Marketing', colorClass: 'bg-[#111111] text-white border-black' },
  { name: 'Content Strategy', category: 'Strategy', colorClass: 'bg-[#3467FF] text-white border-black' },
  { name: 'Video Editing', category: 'Content', colorClass: 'bg-[#FFD329] text-black border-black' },
  { name: 'Branding', category: 'Strategy', colorClass: 'bg-[#FFFFFF] text-black border-black' },
  { name: 'Creative Direction', category: 'Strategy', colorClass: 'bg-[#FF6418] text-white border-black' },
  { name: 'Influencer Marketing', category: 'Marketing', colorClass: 'bg-[#E2D9F3] text-black border-black' },
  { name: 'Paid Advertising', category: 'Marketing', colorClass: 'bg-[#3467FF] text-white border-black' },
  { name: 'AI Technologies', category: 'Technical', colorClass: 'bg-[#111111] text-[#FFD329] border-black' },
  { name: 'Digital Content Creation', category: 'Content', colorClass: 'bg-[#FFD329] text-black border-black' }
];
