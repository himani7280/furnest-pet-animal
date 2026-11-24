"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { HEADING_FONT, HOME, IMG, VIDEOS } from "@/data/data";
import { EASE, Reveal, Stagger, StaggerItem } from "./Motion";
import { Photo } from "./Photo";

const { images, caption, video, playLabel, pauseLabel } = HOME.about;
const [left, center, right] = images;

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14" rx="1.2" />
    <rect x="14" y="5" width="4" height="14" rx="1.2" />
  </svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5z" />
  </svg>
);

/* About media showcase */
export function AboutShowcase() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <Stagger className="grid items-center gap-5 [perspective:1400px] sm:grid-cols-3 lg:grid-cols-[1fr_1.55fr_1fr] lg:gap-8">
      <StaggerItem className="max-sm:hidden">
        <motion.div style={{ rotateY: 16, transformPerspective: 1100 }} whileHover={{ y: -8, rotateY: 0 }} transition={{ duration: 0.4, ease: EASE }} className="group relative aspect-[323/336] overflow-hidden rounded-[26px] shadow-[0_24px_40px_-24px_rgba(11,60,50,0.55)]">
          <Photo src={IMG[left.image]} alt={left.alt} sizes="(min-width: 1024px) 26vw, 33vw" className="group-hover:scale-110" />
        </motion.div>
      </StaggerItem>

      <StaggerItem className="sm:col-span-1">
        <div className="group/video relative aspect-[534/430] overflow-hidden rounded-[28px] shadow-[0_30px_50px_-26px_rgba(11,60,50,0.65)]">
          <video
            ref={videoRef}
            src={VIDEOS[video]}
            poster={IMG[center.image]}
            loop
            playsInline
            preload="metadata"
            onClick={togglePlay}
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
            className={`absolute inset-0 size-full cursor-pointer object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
          />

          <div className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${playing ? "opacity-0" : "opacity-100"}`}>
            <Photo src={IMG[center.image]} alt={center.alt} priority sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(180deg,transparent_0%,rgba(8,76,52,0.92)_72%,#07412b_100%)]" aria-hidden="true" />
            <Reveal className="absolute inset-x-0 bottom-0 px-3 pb-3 text-center lg:px-5 lg:pb-5">
              <p className={`mx-auto max-w-[420px] text-[17px] font-medium leading-[1.25] text-white sm:text-[13px] md:text-[14.5px] lg:text-[21px] xl:text-[24px] ${HEADING_FONT}`}>
                {caption}
              </p>
              <span className="mx-auto mt-1.5 block h-[3px] w-[42px] rounded bg-[#ff7a00] lg:mt-3 lg:h-[4px] lg:w-[64px]" />
            </Reveal>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? pauseLabel : playLabel}
            className={`absolute left-1/2 top-[38%] z-10 grid size-[48px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition duration-300 hover:scale-110 hover:bg-[#ff7a00] lg:top-[46%] lg:size-[60px] ${playing ? "opacity-0 group-hover/video:opacity-100 focus-visible:opacity-100" : "opacity-100"}`}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      </StaggerItem>

      <StaggerItem className="max-sm:hidden">
        <motion.div style={{ rotateY: -16, transformPerspective: 1100 }} whileHover={{ y: -8, rotateY: 0 }} transition={{ duration: 0.4, ease: EASE }} className="group relative aspect-[322/336] overflow-hidden rounded-[26px] shadow-[0_24px_40px_-24px_rgba(11,60,50,0.55)]">
          <Photo src={IMG[right.image]} alt={right.alt} sizes="(min-width: 1024px) 26vw, 33vw" className="group-hover:scale-110" />
        </motion.div>
      </StaggerItem>
    </Stagger>
  );
}
