/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FAMILY_DETAILS } from '../lib/wedding-data';
import { Users, Sparkles } from 'lucide-react';

export const FamilySection: React.FC = () => {
  return (
    <section id="family" className="py-24 bg-transparent relative px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
            Warmest Regards &amp; Blessings
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#641F32]">
            Family Details
          </h2>
          <div className="font-hindi text-xl text-[#8C6D36] font-semibold mt-2">
            परिवार एवं सगे-सम्बन्धियों का विवरण
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Kul Shringar */}
          <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#C4A46A]/40">
              <div className="p-3 bg-[#641F32]/90 text-[#C4A46A] rounded-2xl">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#641F32]">
                  कुल श्रृंगार
                </h3>
                <div className="text-xs text-[#461725]/80 uppercase tracking-wider font-semibold">
                  Family Grace &amp; Hosting
                </div>
              </div>
            </div>

            <ul className="space-y-3 font-hindi text-lg text-[#262220]">
              {FAMILY_DETAILS.kulShringar.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#8C6D36] shrink-0" />
                  <span>{item.nameHindi}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nanihal Shiromani */}
          <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#C4A46A]/40">
              <div className="p-3 bg-[#641F32]/90 text-[#C4A46A] rounded-2xl">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#641F32]">
                  ननिहाल शिरोमणि
                </h3>
                <div className="text-xs text-[#461725]/80 uppercase tracking-wider font-semibold">
                  Maternal Family Blessings
                </div>
              </div>
            </div>

            <ul className="space-y-3 font-hindi text-lg text-[#262220]">
              {FAMILY_DETAILS.nanihalShiromani.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#8C6D36] shrink-0" />
                  <span>{item.nameHindi}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
