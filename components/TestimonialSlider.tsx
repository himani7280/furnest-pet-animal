"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { HEADING_FONT, HOME, IMG } from "@/data/data";
import { ArrowLeftIcon, ArrowRightIcon, QuoteIcon, StarHalfIcon, StarIcon } from "@/lib/icons";
import { Photo } from "./Photo";

const { items, controls } = HOME.testimonials;
const COUNT = items.length;

const Stars = ({ rating }: { rating: number }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3e4] px-7 py-2.5 text-[#f97e07] shadow-[0_6px_16px_-8px_rgba(249,126,7,0.45)]" role="img" aria-label={`${rating} ${controls.ratingSuffix}`}>
    {[1, 2, 3, 4, 5].map((n) => (rating >= n ? <StarIcon key={n} size={28} /> : rating >= n - 0.5 ? <StarHalfIcon key={n} size={28} /> : <StarIcon key={n} size={28} className="opacity-25" />))}
  </span>
);

export function TestimonialSlider() {
  const [[index, direction], setState] = useState<[number, 1 | -1]>([1, 1]);
  const [paused, setPaused] = useState(false);

  const go = useCallback((delta: 1 | -1) => setState(([i]) => [(i + delta + COUNT) % COUNT, delta]), []);
  const select = (next: number) => {
    if (next === index) return;
    const isNext = next === (index + 1) % COUNT;
    setState([next, isNext ? 1 : -1]);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), 4500);
    return () => clearInterval(timer);
  }, [paused, go]);

  const item = items[index];
  /* Center active avatar */
  const orderedSlots = [(index - 1 + COUNT) % COUNT, index, (index + 1) % COUNT];

  return (
    <div
      className="relative w-full px-0 pb-[42px] sm:px-6 sm:pb-[52px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
    >
      {/* Bottom outline */}
      <svg
        viewBox="0 0 900 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] bottom-0 z-0 h-[116px] w-[88%] sm:h-[136px]"
      >
        <path
          d="M 4 0 L 4 38 Q 4 58 24 62 L 444 116 Q 450 117 456 116 L 876 62 Q 896 58 896 38 L 896 0"
          fill="#ffffff"
          stroke="#0d5c49"
          strokeWidth="3.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Testimonial card */}
      <div className="relative z-10 px-6 pb-[118px] pt-8 text-center sm:px-16 sm:pb-[136px] sm:pt-10">
        <svg
          viewBox="0 0 1000 360"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible drop-shadow-[0_12px_26px_rgba(11,60,50,0.13)]"
        >
          <path
            d="M 28 0 L 972 0 Q 1000 0 1000 28 L 1000 262 Q 1000 290 972 296 L 512 356 Q 500 358 488 356 L 28 296 Q 0 290 0 262 L 0 28 Q 0 0 28 0 Z"
            fill="#ffffff"
          />
        </svg>

        <button
          type="button"
          aria-label={controls.prevLabel}
          onClick={() => go(-1)}
          className="absolute -left-6 top-[42%] z-20 hidden size-[54px] -translate-y-1/2 place-items-center rounded-full bg-[#065933] text-white shadow-[0_8px_20px_-6px_rgba(1,70,40,0.45)] ring-[5px] ring-white transition duration-300 hover:scale-110 hover:bg-[#f97e07] sm:grid"
        >
          <ArrowLeftIcon size={24} strokeWidth={2.4} />
        </button>
        <button
          type="button"
          aria-label={controls.nextLabel}
          onClick={() => go(1)}
          className="absolute -right-6 top-[42%] z-20 hidden size-[54px] -translate-y-1/2 place-items-center rounded-full bg-[#065933] text-white shadow-[0_8px_20px_-6px_rgba(1,70,40,0.45)] ring-[5px] ring-white transition duration-300 hover:scale-110 hover:bg-[#f97e07] sm:grid"
        >
          <ArrowRightIcon size={24} strokeWidth={2.4} />
        </button>

        <div className="min-h-[245px] sm:min-h-[235px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stars rating={item.rating} />
              <blockquote className="mx-auto mt-6 max-w-[960px] text-[19px] font-medium leading-[1.55] text-[#1c2724] sm:text-[23px] xl:text-[26px] sm:leading-[1.5]">
                <QuoteIcon size={34} className="mr-2.5 inline-block -translate-y-1.5 text-[#0b5e54]" />
                {item.quote}
                <QuoteIcon size={34} className="ml-2.5 inline-block rotate-180 translate-y-1.5 text-[#0b5e54]" />
              </blockquote>
              <p className="mt-6 flex items-center justify-center gap-3.5">
                <span className="h-[2.5px] w-11 rounded-full bg-[#ef9136] sm:w-14" />
                <span className={`text-[20px] font-bold tracking-[0.02em] text-[#085233] sm:text-[24px] ${HEADING_FONT}`}>
                  {item.name}
                </span>
                <span className="h-[2.5px] w-11 rounded-full bg-[#ef9136] sm:w-14" />
              </p>
              <p className="mt-0.5 text-[15px] font-medium text-[#4c5b57] sm:text-[16.5px]">{item.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Rotating avatars */}
        <div className="absolute inset-x-0 bottom-[6px] z-20 flex items-center justify-center gap-4 sm:bottom-[8px] sm:gap-6">
          {orderedSlots.map((slotIdx, position) => {
            const entry = items[slotIdx];
            const isCenter = position === 1;
            return (
              <motion.button
                key={entry.name}
                layout
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                type="button"
                onClick={() => select(slotIdx)}
                aria-label={`${controls.selectPrefix} ${entry.name}`}
                aria-pressed={isCenter}
                className={`relative overflow-hidden rounded-full bg-white transition-shadow duration-300 ${
                  isCenter
                    ? "z-10 size-[92px] border-[3.5px] border-white shadow-[0_12px_26px_-8px_rgba(11,60,50,0.38)] ring-[3px] ring-[#f78a1e] sm:size-[108px]"
                    : "size-[64px] -translate-y-2 border-[3px] border-white shadow-[0_8px_18px_-6px_rgba(11,60,50,0.28)] hover:scale-110 sm:size-[74px]"
                }`}
              >
                <Photo src={IMG[entry.avatar]} alt={entry.name} sizes="112px" className="object-center" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
