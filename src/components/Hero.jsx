import React, { useRef } from 'react';

/*
 * Hero Section — Full-Bleed Edge-to-Edge Video
 *
 * Fits 100% full screen across all devices (mobile, tablet, desktop, ultra-wide):
 * - object-cover: 100% full fit without letterboxing or black borders
 * - Zero margins, zero padding, zero rounded corners
 * - Autoplay, muted, loop, playsinline with zero play button or timeline controls
 * - Clicking anywhere on the video toggles pause/play
 */
export default function Hero() {
  const videoRef = useRef(null);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
    } else {
      el.pause();
    }
  };

  return (
    <section className="relative w-full h-screen sm:h-[100dvh] min-h-[480px] bg-black overflow-hidden border-b border-slate-200">
      <video
        ref={videoRef}
        key="nxpi-field-film-60s"
        onClick={togglePlayback}
        className="w-full h-full object-cover cursor-pointer"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/video/NXPI-Field-Film-60s.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}
