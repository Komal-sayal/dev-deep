/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Calendar, MapPin } from 'lucide-react';
import { WEDDING_DETAILS } from '../lib/wedding-data';

interface HeroSectionProps {
  onOpenRsvp: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRsvp }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children || [], {
        y: 36,
        opacity: 0,
        duration: 1.1,
        stagger: 0.16,
        ease: 'power3.out',
        delay: 0.35,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent pt-28 pb-16 px-4 text-[#262220]"
    >
      {/* Content directly over the transparent ivory royal frame */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-6 py-10 bg-transparent"
      >
        {/* Official Logo Emblem */}
        <div className="w-36 h-36 sm:w-40 sm:h-40 mx-auto flex items-center justify-center mb-5">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.49.05__1__a3ebc5b5.png"
            alt="DewDeep Wedding Logo"
            className="w-full h-full object-contain mix-blend-multiply filter contrast-125"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
          {WEDDING_DETAILS.projectName}
        </div>

        <div className="font-hindi text-2xl sm:text-3xl text-[#8C6D36] font-bold mb-4 tracking-wide">
          ॥ शुभ विवाह ॥
        </div>

        <h1 className="font-serif-display text-5xl sm:text-7xl lg:text-8xl font-bold text-[#641F32] mb-3 tracking-tight">
          {WEDDING_DETAILS.groom.nameHindi}
        </h1>

        <div className="flex items-center justify-center gap-4 my-2">
          <div className="h-[1px] w-20 bg-[#C4A46A]" />
          <span className="font-serif-display italic text-2xl text-[#8C6D36]">संग</span>
          <div className="h-[1px] w-20 bg-[#C4A46A]" />
        </div>

        <h1 className="font-serif-display text-5xl sm:text-7xl lg:text-8xl font-bold text-[#641F32] mt-2 mb-6 tracking-tight">
          {WEDDING_DETAILS.bride.nameHindi}
        </h1>

        <div className="text-xl sm:text-2xl font-serif text-[#461725] mb-8 font-medium tracking-wide">
          ({WEDDING_DETAILS.groom.nameEnglish} &amp; {WEDDING_DETAILS.bride.nameEnglish})
        </div>

        {/* Date & Location Translucent Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-5 bg-[#FAEDDD]/55 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-2xl px-7 py-3.5 text-[#262220] mb-10">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#641F32]" />
            <span className="font-semibold text-base">25 January 2027</span>
          </div>
          <div className="hidden sm:block text-[#C4A46A] font-bold">·</div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#641F32]" />
            <span className="font-semibold text-base">Jodhpur, Rajasthan</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#schedule"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#641F32] hover:bg-[#461725] border border-[#C4A46A]/80 text-[#FAEDDD] rounded-xl font-medium tracking-wide transition-all shadow-md text-center"
          >
            View Wedding Schedule
          </a>
          <button
            onClick={onOpenRsvp}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#FAEDDD]/50 hover:bg-[#FAEDDD]/80 backdrop-blur-[2px] text-[#641F32] border border-[#641F32] rounded-xl font-semibold tracking-wide transition-all text-center cursor-pointer"
          >
            RSVP &amp; Blessings
          </button>
        </div>
      </div>
    </section>
  );
};
