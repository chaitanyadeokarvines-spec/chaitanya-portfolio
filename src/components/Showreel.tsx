import React, { useEffect, useMemo, useState } from 'react';
import { Play, X, Instagram, ArrowUpRight } from 'lucide-react';
import { REELS, ReelItem } from '../data/extraData';

const thumbFor = (r: ReelItem): string | undefined => {
  if (r.poster) return r.poster;
  if (r.type === 'youtube') return `https://img.youtube.com/vi/${r.src}/hqdefault.jpg`;
  return undefined;
};

export const Showreel: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<ReelItem | null>(null);

  const categories = useMemo(() => ['All', ...Array.from(new Set(REELS.map((r) => r.category)))], []);
  const shown = filter === 'All' ? REELS : REELS.filter((r) => r.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  if (REELS.length === 0) return null;

  const open = (r: ReelItem) => {
    if (r.type === 'instagram') window.open(r.src, '_blank', 'noopener,noreferrer');
    else setActive(r);
  };

  return (
    <section id="showreel" className="py-20 lg:py-28 bg-[#111111] text-white border-y-3 border-[#111111] relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#FF6418]/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#3467FF]/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FFD329] mb-2">
            <span>SHOWREEL</span>
            <span>/</span>
            <span>PRESS PLAY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-tight leading-[0.95]">
            Watch The <span className="text-[#FF6418] italic">Work.</span>
          </h2>
          <p className="mt-3 text-lg font-display font-medium text-white/70">
            Real edits for real brands. Tap any video to play.
          </p>
        </div>

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full border-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                  filter === c
                    ? 'bg-[#FFD329] text-[#111111] border-[#FFD329]'
                    : 'bg-transparent text-white border-white/40 hover:border-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {shown.map((r) => {
            const thumb = thumbFor(r);
            const vertical = r.orientation === 'vertical';
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => open(r)}
                aria-label={`Play ${r.title}`}
                className={`group relative text-left rounded-2xl overflow-hidden border-2 border-white/20 hover:border-[#FF6418] hover:-translate-y-1 transition-all bg-[#1c1c1c] ${
                  vertical ? 'aspect-[9/16]' : 'aspect-video col-span-2'
                }`}
              >
                {thumb ? (
                  <img src={thumb} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : r.type === 'file' ? (
                  <video src={`${r.src}#t=0.5`} muted playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF6418] to-[#3467FF]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#FFD329] text-[#111111] border-2 border-[#111111] flex items-center justify-center shadow-[3px_4px_0px_#111111] group-hover:scale-110 transition-transform">
                    {r.type === 'instagram' ? <Instagram className="w-6 h-6" /> : <Play className="w-6 h-6 fill-[#111111]" />}
                  </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FFD329]">{r.category}</div>
                  <div className="font-display font-bold text-sm sm:text-base leading-tight">{r.title}</div>
                  {r.client && <div className="text-xs text-white/70 mt-0.5">{r.client}</div>}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#FF6418] text-white px-7 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider sticker-btn border-2 border-white"
          >
            <span>Want This For Your Brand?</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close video"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-[#111111] border-2 border-[#111111] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className={`w-full ${active.orientation === 'vertical' ? 'max-w-sm aspect-[9/16]' : 'max-w-4xl aspect-video'} max-h-[85vh] rounded-2xl overflow-hidden border-2 border-white/30 bg-black`}
            onClick={(e) => e.stopPropagation()}
          >
            {active.type === 'youtube' ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${active.src}?autoplay=1&rel=0`}
                title={active.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={active.src} poster={active.poster} controls autoPlay playsInline className="w-full h-full object-contain" />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
