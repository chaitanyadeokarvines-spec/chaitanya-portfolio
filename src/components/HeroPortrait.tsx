import React from 'react';
import { motion } from 'motion/react';
import { Pointer } from 'lucide-react';
import { REELS } from '../data/extraData';

interface FolderProps {
  label: string;
  href: string;
  fill: string;
  tab: string;
  className: string;
  delay: number;
  rotate: number;
}

const Folder: React.FC<FolderProps> = ({ label, href, fill, tab, className, delay, rotate }) => (
  <motion.a
    href={href}
    aria-label={`Go to ${label}`}
    className={`absolute z-20 flex flex-col items-center gap-1 group ${className}`}
    initial={{ opacity: 0, scale: 0.8, rotate }}
    animate={{ opacity: 1, scale: 1, rotate, y: [0, -8, 0] }}
    transition={{
      opacity: { duration: 0.5, delay },
      scale: { duration: 0.5, delay },
      y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay }
    }}
    whileHover={{ scale: 1.1 }}
  >
    <svg viewBox="0 0 120 92" className="w-20 sm:w-28 drop-shadow-[2px_4px_0px_rgba(17,17,17,0.18)]" aria-hidden="true">
      <path d="M6 16 a8 8 0 0 1 8-8 h30 a8 8 0 0 1 6 3 l7 8 h49 a8 8 0 0 1 8 8 v54 a8 8 0 0 1-8 8 H14 a8 8 0 0 1-8-8 z" fill={tab} />
      <rect x="6" y="26" width="108" height="60" rx="8" fill={fill} />
    </svg>
    <span className="text-[10px] sm:text-xs font-mono font-semibold text-[#111111]/80 group-hover:text-[#111111]">
      {label}
    </span>
  </motion.a>
);

export const HeroPortrait: React.FC = () => (
  <div className="relative w-full max-w-md mx-auto px-6 sm:px-10 pt-10 pb-4">
    {/* Pastel square with cutout portrait */}
    <div className="relative aspect-square w-full rounded-md bg-[#C4D9F4] overflow-hidden">
      <motion.img
        src="/chaitanya-cutout.png"
        alt="Chaitanya Deokar"
        className="absolute left-1/2 -translate-x-1/2 top-[6%] w-[84%] max-w-none"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>

    {/* Floating folders */}
    <Folder label="campaigns_01" href="#portfolio" fill="#F4B6CE" tab="#F8CADB" className="top-0 -left-1 sm:-left-8" delay={0} rotate={-3} />
    <Folder label="collabs_02" href="#services" fill="#F5A66E" tab="#F8BD93" className="top-6 -right-1 sm:-right-8" delay={0.4} rotate={3} />
    <Folder label="videos_03" href={REELS.length ? '#showreel' : '#portfolio'} fill="#A7C4F2" tab="#C0D5F7" className="bottom-24 -left-1 sm:-left-10" delay={0.8} rotate={-2} />
    <Folder label="packages_04" href="#pricing" fill="#B9DD6B" tab="#CDE98C" className="bottom-16 -right-1 sm:-right-8" delay={1.2} rotate={3} />

    {/* Name + cursor */}
    <div className="relative mt-5 flex justify-center">
      <h3 className="relative font-display font-extrabold text-lg sm:text-xl tracking-wide text-[#111111] uppercase">
        Chaitanya Deokar
        <Pointer className="absolute -right-7 top-3 w-6 h-6 text-[#111111] fill-white" aria-hidden="true" />
      </h3>
    </div>
  </div>
);
