import React from 'react';
import { Check } from 'lucide-react';
import { NICHES } from '../data/extraData';

export const Niches: React.FC = () => (
  <section id="niches" className="py-20 lg:py-28 bg-[#F5F3EE] border-t-2 border-[#111111]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FF6418] mb-2">
          <span>WHO I WORK WITH</span>
          <span>/</span>
          <span>NICHES</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111111] tracking-tight">
          Built for Creators &amp; Brands Like You.
        </h2>
        <p className="mt-2 text-lg sm:text-xl font-display font-medium text-[#111111]/70">
          Pick your type and see exactly what I do for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {NICHES.map((n) => (
          <div
            key={n.id}
            className="rounded-3xl border-3 border-[#111111] p-6 shadow-[6px_6px_0px_#111111] hover:shadow-[8px_10px_0px_#111111] hover:-translate-y-1 transition-all flex flex-col"
            style={{ backgroundColor: n.bg, color: n.text }}
          >
            <div className="text-4xl mb-3" aria-hidden="true">{n.emoji}</div>
            <h3 className="text-xl font-display font-black tracking-tight mb-2">{n.title}</h3>
            <p className="text-sm font-medium opacity-90 mb-4 italic">"{n.pain}"</p>
            <ul className="space-y-2 mt-auto">
              {n.offer.map((o) => (
                <li key={o} className="flex items-start gap-2 text-sm font-semibold">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
