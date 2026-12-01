import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const WhatsAppButton: React.FC = () => (
  <a
    href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encodeURIComponent('Hi Chaitanya, I saw your portfolio and want to talk about a project.')}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-[#25D366] text-[#111111] border-2 border-[#111111] rounded-full px-4 py-3 font-bold text-xs uppercase tracking-wider sticker-btn"
  >
    <MessageCircle className="w-5 h-5" />
    <span className="hidden sm:inline">Chat on WhatsApp</span>
  </a>
);
