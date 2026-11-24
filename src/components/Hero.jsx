import React from 'react';

/*
 * Hero Section — Pure Video Experience
 * Displays the 3-minute NXπ Investor Pitch Film from /video/
 * Features:
 * - Edge-to-edge cinematic frame aligned with the site's container
 * - HTML5 video with autoplay, muted, loop, playsinline, and full controls
 * - Zero text or extraneous overlays as commanded
 */
export default function Hero() {
  return (
    <section className="relative w-full bg-slate-950 overflow-hidden border-b border-slate-200">
      <div className="w-full max-w-[94rem] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 flex items-center justify-center">
        <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-800">
          <video
            className="w-full h-full object-contain bg-black"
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
        </div>
      </div>
    </section>
  );
}
