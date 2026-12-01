import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { PACKAGES } from '../data/extraData';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Pricing: React.FC = () => (
  <section id="pricing" className="py-20 lg:py-28 bg-[#EAE8E3]/50 border-t-2 border-b-2 border-[#111111]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FF6418] mb-2">
          <span>PACKAGES</span>
          <span>/</span>
          <span>MONTHLY PLANS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111111] tracking-tight">
          Simple Plans. No Surprises.
        </h2>
        <p className="mt-2 text-lg sm:text-xl font-display font-medium text-[#111111]/70">
          Fixed monthly packages. Custom quotes available for bigger needs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PACKAGES.map((p) => {
          const msg = encodeURIComponent(`Hi Chaitanya, I'm interested in the ${p.name} plan.`);
          return (
            <div
              key={p.id}
              className="relative rounded-3xl border-3 border-[#111111] p-7 shadow-[6px_6px_0px_#111111] hover:shadow-[8px_10px_0px_#111111] hover:-translate-y-1 transition-all flex flex-col"
              style={{ backgroundColor: p.bg, color: p.text }}
            >
              {p.popular && (
                <span className="absolute -top-4 right-6 bg-[#FFD329] text-[#111111] border-2 border-[#111111] rounded-full px-4 py-1 text-xs font-black uppercase tracking-wider shadow-[2px_3px_0px_#111111]">
                  Most Popular
                </span>
              )}
              <h3 className="text-sm font-mono font-bold tracking-widest opacity-80">{p.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-display font-black tracking-tight">{p.price}</span>
                <span className="text-sm font-semibold opacity-70">{p.period}</span>
              </div>
              <p className="mt-2 text-sm font-medium opacity-90">{p.tagline}</p>

              <ul className="mt-6 space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm font-semibold">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${msg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 bg-white text-[#111111] border-2 border-[#111111] rounded-full px-5 py-3 font-bold text-xs uppercase tracking-wider sticker-btn"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
