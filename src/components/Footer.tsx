/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WEDDING_DETAILS } from '../lib/wedding-data';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-transparent text-[#262220] py-16 px-4 border-t border-[#C4A46A]/45 overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Official Logo in Footer with mix-blend-multiply for ivory background */}
        <div className="w-28 h-28 mx-auto flex items-center justify-center mb-6">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.49.05__1__a3ebc5b5.png"
            alt="DewDeep Wedding Logo"
            className="w-full h-full object-contain mix-blend-multiply filter contrast-125"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="text-xs uppercase tracking-[0.3em] text-[#8C6D36] font-semibold mb-2">
          {WEDDING_DETAILS.projectName}
        </div>

        <h2 className="font-serif-display text-4xl sm:text-5xl font-bold mb-3 text-[#641F32]">
          {WEDDING_DETAILS.groom.nameHindi} संग {WEDDING_DETAILS.bride.nameHindi}
        </h2>

        <div className="font-serif text-lg text-[#8C6D36] font-medium mb-6">
          {WEDDING_DETAILS.date} · {WEDDING_DETAILS.location}
        </div>

        <p className="text-sm text-[#461725]/85 max-w-xl mx-auto mb-10 leading-relaxed">
          With love and blessings from both families. We eagerly await your gracious presence to celebrate this royal union of love and tradition.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-[#641F32] mb-12">
          <a href="#story" className="hover:text-[#8C6D36] transition-colors">Blessings</a>
          <a href="#couple" className="hover:text-[#8C6D36] transition-colors">Dewanshu &amp; Deepika</a>
          <a href="#schedule" className="hover:text-[#8C6D36] transition-colors">Schedule</a>
          <a href="#venue" className="hover:text-[#8C6D36] transition-colors">Venue &amp; Map</a>
          <a href="#family" className="hover:text-[#8C6D36] transition-colors">Family</a>
          <a href="#rsvp" className="hover:text-[#8C6D36] transition-colors">RSVP</a>
        </div>

        <div className="w-full flex flex-col sm:flex-row items-center justify-between border-t border-[#C4A46A]/35 pt-8 gap-4 text-xs text-[#461725]/75">
          <div>
            © 2027 DevDeep Wedding. All rights reserved. Crafted for Jodhpur Royal Celebrations.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#641F32] hover:bg-[#461725] text-[#FAEDDD] rounded-lg transition-colors border border-[#C4A46A]/50 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
