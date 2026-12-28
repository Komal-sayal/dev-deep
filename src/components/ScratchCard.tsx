/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';

export const ScratchCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchedPercent, setScratchedPercent] = useState(0);

  const calculateScratchPercentage = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    try {
      const imgData = ctx.getImageData(0, 0, width, height);
      let transparentPixels = 0;
      const data = imgData.data;
      for (let i = 3; i < data.length; i += 32) {
        if (data[i] < 128) {
          transparentPixels++;
        }
      }
      const totalSampled = data.length / 32;
      const percent = (transparentPixels / totalSampled) * 100;
      setScratchedPercent(percent);
      // Require 80% scratch before auto-reveal as requested
      if (percent > 80 && !isRevealed) {
        setIsRevealed(true);
      }
    } catch {
      // Ignore cross-origin or canvas read issues
    }
  }, [isRevealed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Initialize dimensions
    const width = canvas.offsetWidth || 450;
    const height = canvas.offsetHeight || 220;
    canvas.width = width;
    canvas.height = height;

    // Fill scratchable foil surface
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#9A535A');
    gradient.addColorStop(0.5, '#7B3F46');
    gradient.addColorStop(1, '#55262B');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Draw pattern / border on foil
    ctx.strokeStyle = '#C4A46A';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Draw foil text
    ctx.font = 'bold 22px Playfair Display, serif';
    ctx.fillStyle = '#F9F4EC';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('S C R A T C H   T O   R E V E A L', width / 2, height / 2 - 16);

    ctx.font = 'italic 16px Playfair Display, serif';
    ctx.fillStyle = '#C4A46A';
    ctx.fillText('✦ our wedding date ✦', width / 2, height / 2 + 18);

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    const scratch = (x: number, y: number) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 55;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();

      lastX = x;
      lastY = y;

      calculateScratchPercentage(ctx, width, height);
    };

    const getPosition = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const handleMouseDown = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      const pos = getPosition(e);
      lastX = pos.x;
      lastY = pos.y;
      scratch(pos.x, pos.y);
    };

    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      const pos = getPosition(e);
      scratch(pos.x, pos.y);
    };

    const handleMouseUp = () => {
      isDrawing = false;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    canvas.addEventListener('touchstart', handleMouseDown);
    canvas.addEventListener('touchmove', handleMouseMove);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      canvas.removeEventListener('touchstart', handleMouseDown);
      canvas.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [calculateScratchPercentage]);

  return (
    <section className="py-16 px-4 relative z-10">
      <div className="max-w-xl mx-auto text-center">
        <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-3">
          Special Moment
        </div>
        <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#641F32] mb-8">
          Scratch &amp; Reveal Wedding Date
        </h2>

        {/* Scratch Card Container */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C4A46A]/80 bg-[#FAEDDD]/80 backdrop-blur-md">
          {/* Revealed Content underneath */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
            <div className="text-xs uppercase tracking-[0.25em] text-[#8C6D36] font-bold mb-1 font-serif">
              𝒮𝓪𝓿𝓮 𝓣𝓱𝓮 𝓓𝓪𝓽𝓮
            </div>

            <div className="font-serif-display text-3xl sm:text-5xl font-bold text-[#641F32] tracking-wider mb-2">
              𝟐𝟓 &bull; 𝟎𝟏 &bull; 𝟐𝟎𝟐𝟕
            </div>

            <div className="font-serif italic text-sm sm:text-base text-[#262220] font-semibold tracking-wide">
              𝓜𝓸𝓷𝓭𝓪𝔂 &bull; 𝟐𝟓 𝓙𝓪𝓷𝓾𝓪𝓻𝔂 𝟐𝟎𝟐𝟕 &bull; 𝓙𝓸𝓭𝓱𝓹𝓾𝓻
            </div>
          </div>

          {/* Interactive Canvas Scratch Layer */}
          {!isRevealed && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full z-25 cursor-crosshair touch-none select-none"
            />
          )}
        </div>
      </div>
    </section>
  );
};
