/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, X, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  gradient: string;
}

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    { id: 1, title: "Dewanshu & Deepika Pre-Wedding", category: "Portraits", gradient: "from-[#641F32]/80 to-[#461725]/85" },
    { id: 2, title: "Jodhpur Fort & Palaces", category: "Destination", gradient: "from-[#8C6D36]/80 to-[#641F32]/85" },
    { id: 3, title: "Traditional Kalash & Decor", category: "Decor", gradient: "from-[#461725]/80 to-[#6B735E]/85" },
    { id: 4, title: "Family Celebration Moments", category: "Family", gradient: "from-[#6B735E]/80 to-[#641F32]/85" },
    { id: 5, title: "Royal Rajasthani Mandap", category: "Ceremony", gradient: "from-[#641F32]/80 to-[#8C6D36]/85" },
    { id: 6, title: "Bannoli & Sangeet Joy", category: "Celebration", gradient: "from-[#8C6D36]/80 to-[#461725]/85" },
  ];

  return (
    <section id="gallery" className="py-24 bg-transparent relative px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
            Visual Moments
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#641F32]">
            Wedding Gallery &amp; Memories
          </h2>
          <div className="font-hindi text-xl text-[#8C6D36] font-semibold mt-2">
            स्मृतियों की झलक
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer border border-[#C4A46A]/65 transition-transform duration-300 hover:-translate-y-1.5 backdrop-blur-[2px]"
            >
              {/* Translucent gradient placeholder card */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} group-hover:scale-105 transition-transform duration-500`} />

              <div className="absolute inset-0 p-7 flex flex-col justify-between text-[#FAEDDD] z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-[#FAEDDD]/90 font-medium">
                    {item.category}
                  </span>
                  <ZoomIn className="w-5 h-5 text-[#C4A46A] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div>
                  <Sparkles className="w-5 h-5 text-[#C4A46A] mb-2" />
                  <h3 className="font-serif-display text-2xl font-bold text-[#FAEDDD]">
                    {item.title}
                  </h3>
                  <div className="text-xs text-[#E8DDCC] mt-1 uppercase tracking-wider">
                    DewDeep Wedding · Jodhpur
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-[#262220]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full bg-[#FAEDDD] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C4A46A]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#641F32] text-[#FAEDDD] hover:bg-[#461725] transition-colors cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-6 h-6" />
            </button>

            <div className={`h-96 w-full bg-gradient-to-br ${selectedImage.gradient} flex flex-col items-center justify-center text-center p-8 text-[#FAEDDD] relative`}>
              <Sparkles className="w-14 h-14 text-[#C4A46A] mb-4" />
              <h3 className="font-serif-display text-3xl font-bold mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-sm text-[#E8DDCC] uppercase tracking-widest">
                {selectedImage.category} · 25 January 2027
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
