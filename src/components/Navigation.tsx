/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';

interface NavigationProps {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onOpenRsvp: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  isPlayingMusic,
  onToggleMusic,
  onOpenRsvp,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAEDDD]/80 backdrop-blur-md shadow-sm py-3 border-b border-[#C4A46A]/35'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Logo Wordmark */}
        <a
          href="#"
          className="flex items-center gap-3 font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-[#641F32] whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_00.49.05__1__a3ebc5b5.png"
            alt="DewDeep Logo"
            className="w-10 h-10 object-contain mix-blend-multiply filter contrast-125"
            referrerPolicy="no-referrer"
          />
          <span>DewDeep Wedding</span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#29221F]/80">
          <a href="#story" className="hover:text-[#641F32] transition-colors whitespace-nowrap shrink-0">
            Blessing
          </a>
          <a href="#couple" className="hover:text-[#641F32] transition-colors whitespace-nowrap shrink-0">
            Dewanshu & Deepika
          </a>
          <a href="#schedule" className="hover:text-[#641F32] transition-colors whitespace-nowrap shrink-0">
            Schedule
          </a>
          <a href="#venue" className="hover:text-[#641F32] transition-colors whitespace-nowrap shrink-0">
            Venue & Map
          </a>
          <a href="#family" className="hover:text-[#641F32] transition-colors whitespace-nowrap shrink-0">
            Family
          </a>

        </nav>

        {/* Zone 3: Primary action + music */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleMusic}
            title={isPlayingMusic ? "Mute ambient music" : "Play ambient music"}
            className="p-2.5 rounded-full bg-[#641F32]/10 hover:bg-[#641F32]/20 text-[#641F32] transition-colors cursor-pointer flex items-center justify-center"
          >
            {isPlayingMusic ? <Volume2 className="w-4 h-4 animate-pulse text-[#641F32]" /> : <VolumeX className="w-4 h-4 opacity-60" />}
          </button>

          <button
            onClick={onOpenRsvp}
            className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F3EEE3] bg-[#641F32] hover:bg-[#461725] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            RSVP Now
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#641F32] hover:bg-[#641F32]/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#FAEDDD]/95 backdrop-blur-md border-b border-[#C4A46A]/40 shadow-xl py-6 px-6 md:hidden flex flex-col gap-4">
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-[#29221F] hover:text-[#641F32]"
          >
            Blessing & Story
          </a>
          <a
            href="#couple"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-[#29221F] hover:text-[#641F32]"
          >
            Dewanshu & Deepika
          </a>
          <a
            href="#schedule"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-[#29221F] hover:text-[#641F32]"
          >
            Wedding Schedule
          </a>
          <a
            href="#venue"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-[#29221F] hover:text-[#641F32]"
          >
            Venue & Map
          </a>
          <a
            href="#family"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-[#29221F] hover:text-[#641F32]"
          >
            Family Details
          </a>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenRsvp();
            }}
            className="w-full py-3 bg-[#641F32] text-[#F3EEE3] rounded-lg font-semibold text-center mt-2 shadow-md"
          >
            RSVP Now
          </button>
        </div>
      )}
    </header>
  );
};
