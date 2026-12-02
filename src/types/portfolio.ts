export interface ProjectCaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  accentColor: string;
  externalUrl: string;
  /** Shown on the card and pop-up, e.g. @HGPworld */
  handle: string;
  thumbnail?: string;
  /** YouTube video id (plays in a pop-up) */
  videoId?: string;
  /** Your own mp4, e.g. /work/my-reel.mp4 (put the file in public/work) */
  videoFile?: string;
  videoOrientation?: 'vertical' | 'horizontal';
  videoCaption?: string;
  shortDescription: string;
  role: string;
  whatIDid: string[];
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  colorName: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  iconType: 'social' | 'strategy' | 'video' | 'ads';
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  name: string;
  description: string;
  color: string;
  badgeBg: string;
}

export interface SkillItem {
  name: string;
  category: 'Strategy' | 'Content' | 'Technical' | 'Marketing';
  colorClass: string;
}
