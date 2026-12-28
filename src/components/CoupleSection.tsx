/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WEDDING_DETAILS } from '../lib/wedding-data';
import { Heart } from 'lucide-react';

export const CoupleSection: React.FC = () => {
  return (
    <section id="couple" className="py-24 bg-transparent relative px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
            The Royal Union
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#641F32]">
            Dewanshu &amp; Deepika
          </h2>
          <div className="font-hindi text-xl text-[#8C6D36] font-semibold mt-2">
            देवांशु संग दीपिका
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          {/* Groom Card */}
          <div className="bg-[#FAEDDD]/30 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-3xl p-8 text-center relative overflow-hidden group shadow-lg">
            <div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full overflow-hidden border-4 border-[#C4A46A] mb-6 relative shadow-md bg-white">
              <img
                src="/assets/aistudio/image_30cec015.png"
                alt="Dewanshu"
                className="w-full h-full object-cover object-[center_20%] scale-140 group-hover:scale-150 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="text-xs uppercase tracking-widest text-[#8C6D36] font-bold mb-1">
              Groom / वर
            </div>
            <h3 className="font-serif-display text-3xl font-bold text-[#641F32] mb-1">
              {WEDDING_DETAILS.groom.nameHindi}
            </h3>
            <div className="font-serif text-lg text-[#262220] mb-3">
              {WEDDING_DETAILS.groom.nameEnglish}
            </div>
            <div className="text-xs sm:text-sm text-[#461725]/85 font-medium tracking-wide">
              {WEDDING_DETAILS.groom.sonOf}
            </div>
          </div>

          {/* Bride Card */}
          <div className="bg-[#FAEDDD]/30 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-3xl p-8 text-center relative overflow-hidden group shadow-lg">
            <div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full overflow-hidden border-4 border-[#C4A46A] mb-6 relative shadow-md bg-white">
              <img
                src="/assets/aistudio/image_e9a016e9.png"
                alt="Deepika"
                className="w-full h-full object-cover object-[center_20%] scale-115 group-hover:scale-125 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="text-xs uppercase tracking-widest text-[#8C6D36] font-bold mb-1">
              Bride / वधू
            </div>
            <h3 className="font-serif-display text-3xl font-bold text-[#641F32] mb-1">
              {WEDDING_DETAILS.bride.nameHindi}
            </h3>
            <div className="font-serif text-lg text-[#262220] mb-3">
              {WEDDING_DETAILS.bride.nameEnglish}
            </div>
            <div className="text-xs sm:text-sm text-[#461725]/85 font-medium tracking-wide">
              {WEDDING_DETAILS.bride.daughterOf}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#641F32]/90 text-[#FAEDDD] border border-[#C4A46A]/70 rounded-full shadow-md">
            <Heart className="w-5 h-5 text-[#C4A46A] fill-[#C4A46A]" />
            <span className="font-serif text-lg tracking-wider">25.01.2027 · Jodhpur</span>
          </div>
        </div>
      </div>
    </section>
  );
};
