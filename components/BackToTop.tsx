"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { FOOTER } from "@/data/data";

const CIRCUMFERENCE = 2 * Math.PI * 22;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const unsub = scrollYProgress.on("change", (v) => setProgress(v));
    return () => {
      window.removeEventListener("scroll", onScroll);
      unsub();
    };
  }, [scrollYProgress]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={FOOTER.scrollTopLabel}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -4, scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.25 }}
          className="group fixed bottom-3 right-4 z-50 grid size-[52px] cursor-pointer place-items-center rounded-full bg-[#01503d] text-white shadow-[0_12px_28px_-6px_rgba(1,60,44,0.65)] ring-2 ring-white/85 transition-colors hover:bg-[#f5820d] sm:bottom-3.5 sm:right-6 sm:size-[56px]"
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#ff7a00]/35 [animation-duration:2.4s]" />
          <svg className="pointer-events-none absolute inset-0 size-full -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
            <circle
              cx="26"
              cy="26"
              r="22"
              fill="none"
              stroke="#ff9d2e"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            />
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
