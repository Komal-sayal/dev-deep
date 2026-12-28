/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Use the user's uploaded custom wedding audio track with loop repeat
    if (!audioRef.current) {
      audioRef.current = new Audio('/assets/aistudio/WhatsApp_Audio_2026-12-29_at_01.25.07_c5c90a40.mpeg');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }

    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log('Audio autoplay prevented or error:', err);
      });
    } else {
      audioRef.current.pause();
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [isPlaying]);

  return null;
};
