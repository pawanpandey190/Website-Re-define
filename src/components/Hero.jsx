import React from 'react';

/*
 * Hero Section — Full-Bleed Edge-to-Edge Video
 * 
 * Fits 100% full screen across all devices (mobile, tablet, desktop, ultra-wide):
 * - w-full h-[calc(100dvh-5rem)]: Fills 100% of the viewport height below the 80px navbar
 * - object-cover: 100% full fit without letterboxing or black borders
 * - Zero margins, zero padding, zero rounded corners
 * - Native controls, autoplay, muted, loop, playsinline
 */
export default function Hero() {
  return (
    <section className="relative w-full h-[calc(100vh-5rem)] sm:h-[calc(100dvh-5rem)] min-h-[360px] bg-black overflow-hidden border-b border-slate-200">
      <video
        className="w-full h-full object-cover"
        controls
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/video/NXPI-Investor-Pitch-Film-3min.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}
