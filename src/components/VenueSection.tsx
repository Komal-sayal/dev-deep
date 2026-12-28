/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { VENUE_DETAILS } from '../lib/wedding-data';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export const VenueSection: React.FC = () => {
  return (
    <section id="venue" className="py-24 bg-transparent relative px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
            Destination Jodhpur
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#641F32]">
            Wedding Venue &amp; Map
          </h2>
          <div className="font-hindi text-xl text-[#8C6D36] font-semibold mt-2">
            विवाह स्थल एवं मार्ग दर्शन
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Reception Venue Card */}
          <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#641F32] mb-4">
                <MapPin className="w-4 h-4 text-[#8C6D36]" />
                <span>Reception Venue · आशीर्वाद समारोह</span>
              </div>

              <h3 className="font-serif-display text-3xl font-bold text-[#641F32] mb-2">
                {VENUE_DETAILS.receptionVenue}
              </h3>
              <div className="font-hindi text-lg text-[#461725] font-semibold mb-2">
                {VENUE_DETAILS.receptionAddress}
              </div>
              <div className="text-xs text-[#461725]/80 font-medium mb-6">
                Karni kot ramsagar circle, Badwasia Rd, Jodhpur, Rajasthan 342007
              </div>

              <div className="bg-[#FAEDDD]/35 border border-[#C4A46A]/50 rounded-2xl p-6 mb-6">
                <div className="text-xs uppercase tracking-widest text-[#641F32] font-semibold mb-1">
                  बारात प्रस्थान विशेष नोट
                </div>
                <p className="text-sm sm:text-base text-[#262220] leading-relaxed">
                  "बारात श्रीमान गिरधरगोपालजी बरडवा के यहाँ <strong>{VENUE_DETAILS.baraatVenue}</strong>, भदवासिया रोड, जोधपुर जायेगी।"
                </p>
              </div>
            </div>

            <a
              href={VENUE_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#641F32] hover:bg-[#461725] text-[#FAEDDD] rounded-xl font-medium tracking-wide transition-all shadow-md group"
            >
              <Navigation className="w-4 h-4 text-[#C4A46A] group-hover:rotate-45 transition-transform" />
              <span>Open Exact Google Maps Location</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          {/* Side Google Maps Embed for Karni Kot, Badwasia Rd, Jodhpur */}
          <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/65 rounded-3xl p-4 flex flex-col overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-[#C4A46A]/35 mb-3">
              <div className="font-serif-display font-bold text-[#641F32] text-sm sm:text-base">
                Karni Kot, Badwasia Rd, Jodhpur
              </div>
              <a
                href={VENUE_DETAILS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase font-semibold text-[#641F32] hover:underline flex items-center gap-1"
              >
                <span>Navigate</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative flex-1 w-full min-h-[350px] rounded-2xl overflow-hidden border border-[#C4A46A]/45 bg-[#FAEDDD]/30">
              <iframe
                title="Karni Kot Jodhpur Venue Map"
                src="https://maps.google.com/maps?q=Karni+kot+ramsagar+circle+Badwasia+Rd+Jodhpur+Rajasthan+342007&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full absolute inset-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
