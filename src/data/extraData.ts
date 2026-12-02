export interface NicheItem {
  id: string;
  title: string;
  emoji: string;
  bg: string;
  text: string;
  pain: string;
  offer: string[];
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  bg: string;
  text: string;
  popular?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const NICHES: NicheItem[] = [
  {
    id: 'real-estate',
    title: 'Real Estate Agents',
    emoji: '🏠',
    bg: '#FF6418',
    text: '#FFFFFF',
    pain: 'Great listings, but boring or inconsistent posting.',
    offer: ['Property walkthrough reels', '"Just Listed" & "Sold" templates', 'Client testimonial clips', 'Weekly posting & captions']
  },
  {
    id: 'educational',
    title: 'Educational Channels',
    emoji: '🌍',
    bg: '#3467FF',
    text: '#FFFFFF',
    pain: 'Strong research, but low retention on long videos.',
    offer: ['Map animations & overlays', 'Documentary-style pacing', 'Hooks, chapters & thumbnails', 'Shorts from long videos']
  },
  {
    id: 'creators',
    title: 'Small Creators',
    emoji: '🎬',
    bg: '#FFD329',
    text: '#111111',
    pain: 'Spending 15+ hours editing instead of creating.',
    offer: ['Full YouTube edits', 'Reels & Shorts repurposing', 'Captions & sound design', 'Channel content calendar']
  },
  {
    id: 'local-business',
    title: 'Local Businesses',
    emoji: '🏪',
    bg: '#E2D9F3',
    text: '#111111',
    pain: 'No time to run social media properly.',
    offer: ['Done-for-you reels', 'Brand look & feel', 'Posting & scheduling', 'Meta Ads creatives']
  }
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '$120',
    period: '/ month',
    tagline: 'Editing only. You shoot, I polish.',
    features: ['8 short-form edits / month', 'Captions & sound design', 'Basic cover images', '2 revision rounds'],
    bg: '#FFFFFF',
    text: '#111111'
  },
  {
    id: 'growth',
    name: 'GROWTH',
    price: '$250',
    period: '/ month',
    tagline: 'Edits plus posting. The one most clients pick.',
    features: ['12 reels or shorts / month', 'Captions, hashtags & posting', 'Custom covers / thumbnails', 'Monthly content calendar', 'Priority turnaround'],
    bg: '#FF6418',
    text: '#FFFFFF',
    popular: true
  },
  {
    id: 'full',
    name: 'FULL SERVICE',
    price: '$400+',
    period: '/ month',
    tagline: 'Strategy, editing and growth in one place.',
    features: ['16+ videos / month', 'Content strategy & trend research', 'Posting & community engagement', 'Monthly performance report', 'Optional Meta Ads creatives'],
    bg: '#111111',
    text: '#FFFFFF'
  }
];

export const FAQS: FaqItem[] = [
  {
    q: 'How fast do I get my first edit?',
    a: 'Short-form edits usually come back in 24 to 48 hours. Longer YouTube videos take 3 to 5 days depending on length.'
  },
  {
    q: 'Do I need to send footage in a special format?',
    a: 'No. Share raw clips through Google Drive, Dropbox or WeTransfer. I handle the rest, including cutting, captions, music and color.'
  },
  {
    q: 'Can I try one video before committing?',
    a: 'Yes. Send me one video and I will edit it as a paid trial, so you can judge the quality before a monthly plan.'
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I work remotely with clients worldwide. Prices are in US dollars, and I can invoice in other currencies on request.'
  },
  {
    q: 'What if I want changes?',
    a: 'Every plan includes revision rounds, so the final video matches your vision.'
  }
];

export const STATS = [
  { value: '4+', label: 'Years editing' },
  { value: '4', label: 'Featured brands' },
  { value: '9:16 + 16:9', label: 'Reels & YouTube' },
  { value: '24-48h', label: 'Short-form turnaround' }
];

/* ------------------------------------------------------------------ */
/* SHOWREEL: add your real videos here. The section appears on the     */
/* site automatically once this list has at least one item.            */
/*                                                                     */
/*  - YouTube video:  { type: 'youtube', src: 'VIDEO_ID' }             */
/*      (VIDEO_ID is the part after watch?v= in the link)              */
/*  - Your own file:  { type: 'file', src: '/work/my-reel.mp4' }       */
/*      (put the file in the public/work folder, optional poster)      */
/*  - Instagram reel: { type: 'instagram', src: 'https://...' }        */
/*      (opens Instagram in a new tab)                                 */
/*                                                                     */
/*  orientation: 'vertical' for reels/shorts, 'horizontal' for YouTube */
/*  category: any label, used for the filter buttons                   */
/* ------------------------------------------------------------------ */
export interface ReelItem {
  id: string;
  title: string;
  category: string;
  client?: string;
  type: 'youtube' | 'file' | 'instagram';
  src: string;
  poster?: string;
  orientation: 'vertical' | 'horizontal';
}

export const REELS: ReelItem[] = [
  // Example (delete the // to use):
  // { id: 'r1', title: 'Property Walkthrough', category: 'Real Estate', client: 'Client name',
  //   type: 'file', src: '/work/walkthrough.mp4', poster: '/work/walkthrough.jpg', orientation: 'vertical' },
];
