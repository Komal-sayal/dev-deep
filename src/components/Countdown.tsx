/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
  });

  useEffect(() => {
    // Target date: January 25, 2027 00:00:00 IST
    const targetDate = new Date('2027-01-25T00:00:00+05:30').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPassed: false });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-transparent text-[#262220] relative overflow-hidden px-4">
      <div className="max-w-4xl mx-auto text-center relative z-10 border border-[#C4A46A]/70 rounded-3xl p-8 sm:p-12 bg-[#FAEDDD]/25 backdrop-blur-[2px]">
        <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#8C6D36] mb-3">
          Counting Down To Forever
        </div>
        <h2 className="font-serif-display text-4xl sm:text-5xl font-bold mb-10 text-[#641F32]">
          {timeLeft.isPassed ? "The Wedding Celebration is Live!" : "The Royal Celebration Begins In"}
        </h2>

        {!timeLeft.isPassed ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/80 rounded-2xl p-6">
              <div className="font-serif-display text-4xl sm:text-6xl font-bold text-[#641F32] mb-1 tabular-nums">
                {String(timeLeft.days).padStart(2, '0')}
              </div>
              <div className="text-xs uppercase tracking-widest text-[#461725] font-semibold">Days</div>
            </div>

            <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/80 rounded-2xl p-6">
              <div className="font-serif-display text-4xl sm:text-6xl font-bold text-[#641F32] mb-1 tabular-nums">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="text-xs uppercase tracking-widest text-[#461725] font-semibold">Hours</div>
            </div>

            <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/80 rounded-2xl p-6">
              <div className="font-serif-display text-4xl sm:text-6xl font-bold text-[#641F32] mb-1 tabular-nums">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="text-xs uppercase tracking-widest text-[#461725] font-semibold">Minutes</div>
            </div>

            <div className="bg-[#FAEDDD]/35 backdrop-blur-[2px] border border-[#C4A46A]/80 rounded-2xl p-6">
              <div className="font-serif-display text-4xl sm:text-6xl font-bold text-[#641F32] mb-1 tabular-nums">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="text-xs uppercase tracking-widest text-[#461725] font-semibold">Seconds</div>
            </div>
          </div>
        ) : (
          <div className="font-serif-display text-3xl sm:text-4xl text-[#641F32] font-semibold">
            25 January 2027 — Jodhpur, Rajasthan
          </div>
        )}

        <div className="mt-10 font-serif text-lg text-[#8C6D36] font-medium">
          25 January 2027 · Jodhpur, Rajasthan
        </div>
      </div>
    </section>
  );
};
