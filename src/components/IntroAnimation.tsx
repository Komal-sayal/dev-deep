/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, Volume2, VolumeX, Music } from 'lucide-react';

interface IntroAnimationProps {
  onOpen: () => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onOpenMenu: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({
  onOpen,
  isPlayingMusic,
  onToggleMusic,
  onOpenMenu,
}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2027-01-25T00:00:00+05:30').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#29221F]">
      {/* Background Rajasthani Watercolor Palace Image from user attachment */}
      <div className="absolute inset-0 z-0">
        <img
          src="/public/assets/aistudio/image_9dbd6033.png"
          alt="Royal Rajasthani Watercolor Background"
          className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        {/* Soft radial vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/45 backdrop-blur-[0.5px]" />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto w-full">
        <button
          onClick={onOpenMenu}
          className="text-[#641F32] bg-white/50 backdrop-blur-sm p-2.5 rounded-full hover:bg-white/80 transition-colors cursor-pointer font-bold shadow-md"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Official Logo in Header */}
        <div className="flex items-center gap-2 bg-white/40 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-md border border-[#C4A46A]/40">
          <img
            src="/public/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.49.05__1__a3ebc5b5.png"
            alt="DewDeep Logo"
            className="w-8 h-8 object-contain mix-blend-multiply filter contrast-125"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif-display text-base font-bold tracking-wider text-[#641F32]">
            DewDeep
          </span>
        </div>

        <button
          onClick={onToggleMusic}
          className="text-[#641F32] bg-white/50 backdrop-blur-sm p-2.5 rounded-full hover:bg-white/80 transition-colors cursor-pointer flex items-center gap-1.5 font-bold shadow-md"
          aria-label="Toggle Music"
        >
          {isPlayingMusic ? (
            <Volume2 className="w-5 h-5 animate-pulse" />
          ) : (
            <VolumeX className="w-5 h-5 opacity-70" />
          )}
        </button>
      </header>

      {/* Center Transparent Glassmorphic Card so background painting is clearly visible */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md mx-auto bg-[#F4F0EA]/35 backdrop-blur-md border-2 border-[#C4A46A]/80 rounded-[2rem] p-8 sm:p-10 text-center shadow-2xl relative text-[#29221F]">
          {/* Subtle gold inner border */}
          <div className="absolute inset-2 border border-[#C4A46A]/50 rounded-[1.75rem] pointer-events-none" />

          {/* Official Logo Emblem in Card */}
          <div className="w-32 h-32 mx-auto mb-2 flex items-center justify-center">
            <img
              src="/public/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.49.05__1__a3ebc5b5.png"
              alt="DewDeep Wedding Logo"
              className="w-full h-full object-contain mix-blend-multiply filter contrast-125"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="font-serif-display italic text-[#641F32] text-lg sm:text-xl font-bold tracking-wide mb-2 drop-shadow-sm">
            The Wedding of
          </div>

          <h1 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-[0.15em] text-[#641F32] uppercase mb-1 drop-shadow-sm">
            DEWANSHU
          </h1>

          <div className="font-serif-display italic text-2xl text-[#C4A46A] my-1 font-bold">
            &amp;
          </div>

          <h1 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-[0.15em] text-[#641F32] uppercase mb-4 drop-shadow-sm">
            DEEPIKA
          </h1>

          <div className="font-hindi text-lg text-[#641F32] font-bold mb-6">
            (देवांशु संग दीपिका)
          </div>

          <div className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#8C6D36] uppercase mb-2">
            25 · JANUARY · 2027
          </div>

          <div className="text-xs font-serif tracking-[0.15em] text-[#29221F] uppercase mb-8 font-bold">
            KARNI KOT, JODHPUR, RAJASTHAN
          </div>

          {/* Highly Transparent Countdown Boxes */}
          <div className="grid grid-cols-4 gap-2 mb-8">
            <div className="bg-white/20 backdrop-blur-md border border-[#C4A46A] rounded-xl py-3 px-1 shadow-sm">
              <div className="font-serif-display text-xl sm:text-2xl font-bold text-[#641F32] tabular-nums">
                {String(timeLeft.days).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#641F32] font-sans font-bold mt-0.5">
                DAYS
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-md border border-[#C4A46A] rounded-xl py-3 px-1 shadow-sm">
              <div className="font-serif-display text-xl sm:text-2xl font-bold text-[#641F32] tabular-nums">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#641F32] font-sans font-bold mt-0.5">
                HOURS
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-md border border-[#C4A46A] rounded-xl py-3 px-1 shadow-sm">
              <div className="font-serif-display text-xl sm:text-2xl font-bold text-[#641F32] tabular-nums">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#641F32] font-sans font-bold mt-0.5">
                MINS
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-md border border-[#C4A46A] rounded-xl py-3 px-1 shadow-sm">
              <div className="font-serif-display text-xl sm:text-2xl font-bold text-[#641F32] tabular-nums">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#641F32] font-sans font-bold mt-0.5">
                SECS
              </div>
            </div>
          </div>

          {/* Open Invitation Button */}
          <button
            onClick={onOpen}
            className="w-full py-4 bg-[#641F32] hover:bg-[#461725] border-2 border-[#C4A46A] text-[#F4F0EA] rounded-xl font-serif tracking-[0.2em] uppercase text-sm sm:text-base font-bold transition-all shadow-xl cursor-pointer"
          >
            Open Invitation
          </button>
        </div>
      </div>

      {/* Bottom Music Pill Button */}
      <div className="relative z-20 pb-8 flex justify-center">
        <button
          onClick={onToggleMusic}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/60 backdrop-blur-md border border-[#C4A46A] rounded-full text-[#641F32] hover:bg-white/90 text-xs font-serif tracking-[0.2em] uppercase transition-colors cursor-pointer shadow-lg font-bold"
        >
          <Music className="w-3.5 h-3.5" />
          <span>{isPlayingMusic ? 'Music Playing' : 'Music'}</span>
        </button>
      </div>
    </div>
  );
};
