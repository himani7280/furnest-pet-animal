"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { HOME, IMG } from "@/data/data";
import { ChevronRightIcon, CloseIcon } from "@/lib/icons";
import { Photo } from "./Photo";

const { items, lightbox } = HOME.gallery;

/* Responsive tile layout */
const isMobileWide = (i: number) => i === 2 || i === 5 || i === 8;
const spanOf = (i: number) =>
  `${isMobileWide(i) ? "col-span-2" : "col-span-1"} ${i < 8 ? "lg:col-span-3" : "lg:col-span-4"}`;
const ratioOf = (i: number) =>
  `${isMobileWide(i) ? "aspect-[2.2/1]" : "aspect-[16/10]"} ${i < 8 ? "lg:aspect-[2/1]" : "lg:aspect-[2.45/1]"}`;

/* Entry scatter */
const scatter = (i: number) => ({ x: ((i % 4) - 1.5) * -110, y: 150 + (i % 3) * 40, rotate: ((i * 37) % 56) - 28, scale: 0.55, rotateX: 35 });

export function GalleryGrid() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)), []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, step]);

  const current = active === null ? null : items[active];

  return (
    <>
      <div className="group/grid grid grid-cols-2 gap-1.5 [perspective:1200px] sm:gap-2 lg:grid-cols-12 lg:gap-2.5">
        {items.map((item, i) => (
          <motion.div
            key={item.image}
            initial={reduce ? false : { opacity: 0, ...scatter(i) }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 80, damping: 14, mass: 0.9, delay: (i % 4) * 0.09 + Math.floor(i / 4) * 0.07 }}
            className={`group relative rounded-[10px] bg-white p-[2px] shadow-[0_6px_18px_-8px_rgba(11,60,50,0.22)] ring-1 ring-black/5 transition-shadow duration-500 hover:z-10 hover:shadow-[0_18px_32px_-14px_rgba(11,60,50,0.45)] sm:rounded-[14px] sm:p-[3px] ${spanOf(i)} ${ratioOf(i)}`}
          >
            <div className="relative size-full overflow-hidden rounded-[8px] transition duration-500 group-hover/grid:brightness-[0.85] group-hover:brightness-100! sm:rounded-[11px]">
              <Photo src={IMG[item.image]} alt={item.alt} sizes="(min-width: 1024px) 30vw, 50vw" className="object-[center_25%] group-hover:scale-105" />
              <span className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 -skew-x-12 bg-white/45 opacity-0 blur-md transition-all duration-700 group-hover:left-[135%] group-hover:opacity-100" aria-hidden="true" />
              <button type="button" onClick={() => setActive(i)} aria-label={`${lightbox.viewPrefix}: ${item.alt}`} className="absolute inset-0 z-10 cursor-zoom-in">
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(8,76,52,0.75)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-3 bottom-2.5 translate-y-3 text-left text-[13px] font-semibold text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{item.alt}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {current && active !== null && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="dialog" aria-modal="true" aria-label={current.alt} onClick={close} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8">
          <button type="button" onClick={close} aria-label={lightbox.closeLabel} className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30">
            <CloseIcon />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={lightbox.prevLabel} className="absolute left-6 top-1/2 z-20 hidden size-11 -translate-y-1/2 rotate-180 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:grid">
            <ChevronRightIcon />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={lightbox.nextLabel} className="absolute right-6 top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:grid">
            <ChevronRightIcon />
          </button>
          <motion.img
            key={current.image}
            initial={{ opacity: 0, scale: 0.85, rotateY: 25, transformPerspective: 1200 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0, transformPerspective: 1200 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            src={IMG[current.image]}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => { touchStartX.current = e.touches[0]?.clientX ?? null; }}
            onTouchEnd={(e) => {
              const startX = touchStartX.current;
              touchStartX.current = null;
              if (startX === null) return;
              const deltaX = (e.changedTouches[0]?.clientX ?? startX) - startX;
              if (Math.abs(deltaX) >= 40) step(deltaX < 0 ? 1 : -1);
            }}
            className="max-h-[68vh] max-w-full rounded-2xl object-contain shadow-2xl sm:max-h-[85vh]"
          />
          <p className="mt-3 px-2 text-center text-sm text-white/80 sm:absolute sm:bottom-4 sm:left-0 sm:right-0 sm:mt-0">{current.alt}</p>
          <div onClick={(e) => e.stopPropagation()} className="z-20 mt-4 flex items-center justify-center gap-6 sm:hidden">
            <button type="button" onClick={() => step(-1)} aria-label={lightbox.prevLabel} className="grid size-11 rotate-180 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm transition active:scale-95 active:bg-white/35">
              <ChevronRightIcon />
            </button>
            <span className="min-w-[56px] text-center text-sm font-semibold tabular-nums text-white/90">
              {active + 1} / {items.length}
            </span>
            <button type="button" onClick={() => step(1)} aria-label={lightbox.nextLabel} className="grid size-11 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm transition active:scale-95 active:bg-white/35">
              <ChevronRightIcon />
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}
