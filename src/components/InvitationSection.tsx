/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WEDDING_DETAILS } from '../lib/wedding-data';

export const InvitationSection: React.FC = () => {
  return (
    <section id="story" className="py-24 bg-transparent relative overflow-hidden px-4">
      <div className="max-w-4xl mx-auto">
        {/* Traditional Blessing Box */}
        <div className="border border-[#C4A46A]/70 rounded-3xl p-8 sm:p-14 relative bg-[#FAEDDD]/35 backdrop-blur-[2px] shadow-xl">
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#641F32]" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#641F32]" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#641F32]" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#641F32]" />

          <div className="text-center max-w-2xl mx-auto">
            <div className="font-serif text-2xl sm:text-3xl text-[#641F32] font-bold mb-6">
              ॥ श्री गणेशाय नमः ॥
            </div>

            <div className="font-hindi text-xl sm:text-2xl text-[#461725] leading-relaxed font-semibold mb-8 italic">
              "विघ्न हरण मंगल करण, गणनायक गणराज।<br />
              रिद्धि-सिद्धि सहित पधारजो, पूरण करजो काज॥"
            </div>

            <div className="h-[1px] w-32 bg-[#C4A46A] mx-auto mb-8" />

            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#641F32] mb-6">
              सप्रेम निमंत्रण
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#262220] leading-relaxed mb-6">
              अत्यंत हर्ष के साथ सूचित करना है कि हमारे सुपुत्र <strong>{WEDDING_DETAILS.groom.nameHindi}</strong> ({WEDDING_DETAILS.groom.nameEnglish}) का शुभ विवाह <strong>{WEDDING_DETAILS.bride.nameHindi}</strong> ({WEDDING_DETAILS.bride.nameEnglish}) के साथ {WEDDING_DETAILS.dateHindi} को जोधपुर, राजस्थान में संपन्न होने जा रहा है।
            </p>

            <p className="font-sans text-base text-[#262220]/85 leading-relaxed mb-8">
              इस मांगलिक अवसर पर आपकी उपस्थिति हमारे परिवार के लिए अत्यंत सौभाग्य और हर्ष का विषय होगी। कृपया पधारकर वर-वधू को अपना आशीर्वाद प्रदान करें।
            </p>

            <div className="font-serif-display text-xl sm:text-2xl text-[#641F32] font-semibold mt-4">
              — समस्त सायल एवं कुलरिया परिवार —
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
