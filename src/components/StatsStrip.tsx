import React from 'react';
import { STATS } from '../data/extraData';

export const StatsStrip: React.FC = () => (
  <section className="bg-[#F5F3EE] border-b-2 border-[#111111]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className="bg-white border-3 border-[#111111] rounded-2xl p-4 text-center shadow-[4px_5px_0px_#111111]"
        >
          <div
            className={`font-display font-black text-2xl sm:text-3xl ${
              i % 3 === 0 ? 'text-[#FF6418]' : i % 3 === 1 ? 'text-[#3467FF]' : 'text-[#111111]'
            }`}
          >
            {s.value}
          </div>
          <div className="mt-1 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#111111]/70">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  </section>
);
