/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { IntroAnimation } from './components/IntroAnimation';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { CoupleSection } from './components/CoupleSection';
import { Countdown } from './components/Countdown';
import { WeddingTimeline } from './components/WeddingTimeline';
import { VenueSection } from './components/VenueSection';
import { FamilySection } from './components/FamilySection';
import { ScratchCard } from './components/ScratchCard';
import { RSVPForm } from './components/RSVPForm';
import { Footer } from './components/Footer';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const handleOpenInvitation = () => {
    setShowIntro(false);
    setIsPlayingMusic(true);
  };

  const scrollToRsvp = () => {
    const el = document.getElementById('rsvp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-transparent text-[#262220] font-sans selection:bg-[#641F32] selection:text-[#FAEDDD]">
      {/* Fixed full-page Rajasthani palace watercolor background frame */}
      <div className="royal-frame-bg" aria-hidden="true">
        <img
          src="/assets/aistudio/image_02fc0873.png"
          alt=""
          className="royal-frame-mobile"
        />
        <div className="royal-frame-left" />
        <div className="royal-frame-right" />
        <div className="royal-frame-top-center" />
        <div className="royal-frame-bottom-center" />
        <div className="royal-frame-edge-top" />
        <div className="royal-frame-edge-bottom" />
      </div>

      {showIntro && (
        <IntroAnimation
          onOpen={handleOpenInvitation}
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={() => setIsPlayingMusic(!isPlayingMusic)}
          onOpenMenu={() => {
            setShowIntro(false);
            setIsPlayingMusic(true);
          }}
        />
      )}

      <Navigation
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={() => setIsPlayingMusic(!isPlayingMusic)}
        onOpenRsvp={scrollToRsvp}
      />

      <main className="relative z-10 bg-transparent">
        <HeroSection onOpenRsvp={scrollToRsvp} />
        <InvitationSection />
        <CoupleSection />
        <Countdown />
        <ScratchCard />
        <WeddingTimeline />
        <VenueSection />
        <FamilySection />
        <RSVPForm />
      </main>

      <Footer />

      <MusicPlayer isPlaying={isPlayingMusic} />
    </div>
  );
}
