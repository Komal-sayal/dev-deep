/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WEDDING_EVENTS } from '../lib/wedding-data';
import { MapPin } from 'lucide-react';

export const WeddingTimeline: React.FC = () => {
  const numerals = ['I', 'II', 'III', 'IV', 'V'];

  const cardThemes = [
    {
      // 1. Ghritpan - Warm Marigold Ivory
      bg: 'bg-[#FEF9E7]',
      text: 'text-[#641F32]',
      subText: 'text-[#8C6D36]',
      border: 'border-[#C4A46A]',
      innerBg: 'bg-[#FFFCF4]/95',
      badge: 'शुभ मांगलिक कार्यक्रम • I',
    },
    {
      // 2. Vinayak Sthapana - Soft Sage Green
      bg: 'bg-[#E8F0EC]',
      text: 'text-[#1E402B]',
      subText: 'text-[#3B6E52]',
      border: 'border-[#8FB996]',
      innerBg: 'bg-[#F4F8F5]/95',
      badge: 'शुभ मांगलिक कार्यक्रम • II',
    },
    {
      // 3. Bannoli Celebration - Light Soft Blue/Slate (Light shade as requested)
      bg: 'bg-[#EAF0F6]',
      text: 'text-[#1B2A4A]',
      subText: 'text-[#3B5998]',
      border: 'border-[#A3B8CC]',
      innerBg: 'bg-[#F4F7FB]/95',
      badge: 'शुभ मांगलिक कार्यक्रम • III',
    },
    {
      // 4. Baraat Prasthan - Soft Peach / Rose
      bg: 'bg-[#FDF0EE]',
      text: 'text-[#641F32]',
      subText: 'text-[#9A535A]',
      border: 'border-[#D5A19E]',
      innerBg: 'bg-[#FFF9F8]/95',
      badge: 'शुभ विवाह दिवस • IV',
    },
    {
      // 5. Reception - Soft Wine / Burgundy Tint (Light shade as requested)
      bg: 'bg-[#F9ECEF]',
      text: 'text-[#5A1827]',
      subText: 'text-[#8C3A4F]',
      border: 'border-[#D19DAA]',
      innerBg: 'bg-[#FCF4F6]/95',
      badge: 'भव्य स्वागत समारोह • V',
    },
  ];

  return (
    <section id="schedule" className="py-24 bg-transparent relative px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
            Ceremonial Itinerary / विवाह कार्यक्रम
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#641F32]">
            Wedding Schedule
          </h2>
          <div className="font-hindi text-xl text-[#8C6D36] font-semibold mt-2">
            शुभ विवाह एवं मांगलिक अनुष्ठान
          </div>
        </div>

        {/* Schedule Cards Grid matching light background & dark text specifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WEDDING_EVENTS.map((event, index) => {
            const theme = cardThemes[index] || cardThemes[0];
            return (
              <div
                key={event.id}
                className={`relative rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl border-2 ${theme.border} ${theme.bg} flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300 min-h-[460px]`}
              >
                {/* Inner Paper Layer */}
                <div className={`absolute inset-2 sm:inset-3 ${theme.innerBg} backdrop-blur-[2px] rounded-2xl border ${theme.border}/50 pointer-events-none`} />

                {/* Card Content */}
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Top Program Number without star */}
                    <div className="text-center mb-5 pt-2">
                      <div className={`text-[11px] sm:text-xs uppercase tracking-[0.25em] font-serif font-bold ${theme.subText}`}>
                        {theme.badge}
                      </div>
                    </div>

                    {/* Bilingual Titles */}
                    <div className="text-center mb-6">
                      <h3 className={`font-hindi text-3xl sm:text-4xl font-bold ${theme.text} mb-1.5 tracking-wide drop-shadow-sm`}>
                        {event.titleHindi}
                      </h3>
                      <div className={`font-serif-display text-base sm:text-lg font-bold ${theme.subText} uppercase tracking-widest`}>
                        {event.titleEnglish}
                      </div>
                      <p className="text-xs sm:text-sm text-[#262220]/85 font-hindi mt-3 italic">
                        {event.description}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className={`flex items-center justify-center gap-2 mb-6 ${theme.subText}`}>
                      <span className="h-[1px] w-8 bg-current opacity-60"></span>
                      <span className="text-xs">&bull;&bull;&bull;</span>
                      <span className="h-[1px] w-8 bg-current opacity-60"></span>
                    </div>

                    {/* Bilingual Dates & Time */}
                    <div className="space-y-2 mb-6 text-center text-sm sm:text-base text-[#262220]">
                      <div className={`font-bold ${theme.text} font-hindi`}>
                        {event.dateHindi}
                      </div>
                      <div className="text-xs text-[#262220]/70 font-medium">
                        ({event.dateEnglish})
                      </div>
                      <div className={`font-bold ${theme.subText} pt-1`}>
                        {event.time}
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className={`mt-4 pt-4 border-t ${theme.border}/50 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#262220] font-semibold text-center`}>
                    <MapPin className={`w-4 h-4 ${theme.subText} shrink-0`} />
                    {event.mapUrl ? (
                      <a
                        href={event.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#641F32] underline decoration-current underline-offset-4 transition-colors"
                        title="Click to open location in Google Maps"
                      >
                        {event.location}
                      </a>
                    ) : (
                      <span>{event.location}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
