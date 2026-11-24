"use client";

import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = { children: ReactNode; delay?: number; className?: string; x?: number; y?: number };

/* Fade-in reveal on scroll */
export function Reveal({ children, delay = 0, className, x = 0, y = 36 }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Clip-path image reveal on scroll */
export function ImageReveal({ children, className, from = "left", delay = 0 }: { children: ReactNode; className?: string; from?: "left" | "right" | "bottom"; delay?: number }) {
  const reduce = useReducedMotion();
  const hidden = { left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)", bottom: "inset(100% 0% 0% 0%)" }[from];
  const variants: Variants = {
    hidden: { clipPath: hidden, scale: 1.08 },
    show: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 1.2, delay, ease: EASE } },
  };
  return (
    <motion.div className={className} initial={reduce ? "show" : "hidden"} whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <motion.div className="relative size-full" variants={variants}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.94, rotateX: -32, transformPerspective: 900 },
  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, transformPerspective: 900, transition: { duration: 0.9, ease: EASE } },
};

/* Stagger container */
export function Stagger({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div id={id} className={className} variants={staggerParent} initial={reduce ? "show" : "hidden"} whileInView="show" viewport={{ once: true, margin: "-70px" }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} variants={staggerChild}>
      {children}
    </motion.div>
  );
}

/* Word-by-word reveal (plays on load) */
export function WordReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.14em] align-bottom" aria-hidden="true">
          <motion.span className="inline-block" initial={reduce ? false : { y: "115%", rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: delay + i * 0.09, ease: EASE }}>
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* Slow zoom-out (Ken Burns) */
export function ZoomIn({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 14, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/* Slide-in on load */
export function SlideIn({ children, className, delay = 0, x = -60, y = 0 }: { children: ReactNode; className?: string; delay?: number; x?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, x, y, filter: "blur(10px)" }} animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/* Scroll parallax */
export function Parallax({ children, className, distance = 70 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-distance / 2, distance / 2]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="size-full">
        {children}
      </motion.div>
    </div>
  );
}

/* Floating animation */
export function Float({ children, className, amount = 12, duration = 6, delay = 0 }: { children: ReactNode; className?: string; amount?: number; duration?: number; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} animate={reduce ? undefined : { y: [0, -amount, 0] }} transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

/* Line draw */
export function DrawLine({ className, delay = 0, vertical = false }: { className?: string; delay?: number; vertical?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`block ${vertical ? "origin-top" : "origin-left"} ${className ?? ""}`}
      initial={reduce ? false : vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    />
  );
}

/* Scroll progress bar */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#0b5a3a,#ff7a00)]" />;
}

/* Count-up number */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

const PAWS = [
  { left: 6, size: 42, duration: 16, delay: 0, drift: 36, rotate: -20, color: "#ff7a00" },
  { left: 19, size: 32, duration: 20, delay: 4, drift: -28, rotate: 15, color: "#0b5a3a" },
  { left: 33, size: 48, duration: 18, delay: 8, drift: 44, rotate: -10, color: "#ff7a00" },
  { left: 47, size: 36, duration: 22, delay: 2, drift: -40, rotate: 25, color: "#0b5a3a" },
  { left: 60, size: 44, duration: 17, delay: 10, drift: 34, rotate: -25, color: "#ff7a00" },
  { left: 73, size: 32, duration: 21, delay: 5, drift: -32, rotate: 12, color: "#0b5a3a" },
  { left: 85, size: 42, duration: 19, delay: 12, drift: 40, rotate: -15, color: "#ff7a00" },
  { left: 94, size: 34, duration: 23, delay: 3, drift: -36, rotate: 20, color: "#0b5a3a" },
] as const;

/* Floating paws */
export function FloatingPaws({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className={`pointer-events-none overflow-hidden ${className ?? ""}`} aria-hidden="true">
      {PAWS.map((paw, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute block opacity-0"
          style={{ left: `${paw.left}%`, width: paw.size, height: paw.size, color: paw.color }}
          animate={{ top: ["108%", "-8%"], x: [0, paw.drift, -paw.drift, 0], rotate: [paw.rotate, paw.rotate + 40, paw.rotate - 20, paw.rotate], opacity: [0, 0.28, 0.28, 0] }}
          transition={{ duration: paw.duration, delay: paw.delay, repeat: Infinity, ease: "linear" }}
          fill="currentColor"
        >
          <ellipse cx="12" cy="16.2" rx="4.6" ry="3.8" />
          <ellipse cx="5.2" cy="11.4" rx="2.1" ry="2.8" transform="rotate(-18 5.2 11.4)" />
          <ellipse cx="9.4" cy="6.4" rx="2.1" ry="2.9" transform="rotate(-8 9.4 6.4)" />
          <ellipse cx="14.6" cy="6.4" rx="2.1" ry="2.9" transform="rotate(8 14.6 6.4)" />
          <ellipse cx="18.8" cy="11.4" rx="2.1" ry="2.8" transform="rotate(18 18.8 11.4)" />
        </motion.svg>
      ))}
    </div>
  );
}

/* Pendulum swing */
export function Swing({ children, className, angle = 7, duration = 3.6 }: { children: ReactNode; className?: string; angle?: number; duration?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={`origin-top ${className ?? ""}`} animate={reduce ? undefined : { rotate: [-angle, angle, -angle] }} transition={{ duration, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

/* Gentle bounce */
export function Bounce({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span className={className} animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, -8, 8, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.span>
  );
}

/* Pointer tilt springs */
export function usePointerTilt() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 18, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 2);
      y.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      x.set(clamp(e.gamma / 28));
      y.set(clamp((e.beta - 45) / 28));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, [x, y]);

  return { x: sx, y: sy };
}

type Tilt3DProps = { children: ReactNode; className?: string; rotate?: number; shift?: number; idle?: boolean };

/* 3D pointer stage */
export function Tilt3D({ children, className, rotate = 6, shift = 0, idle = true }: Tilt3DProps) {
  const reduce = useReducedMotion();
  const { x, y } = usePointerTilt();
  const rotateY = useTransform(x, [-1, 1], [-rotate, rotate]);
  const rotateX = useTransform(y, [-1, 1], [rotate, -rotate]);
  const moveX = useTransform(x, [-1, 1], [-shift, shift]);
  const moveY = useTransform(y, [-1, 1], [-shift, shift]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <div className={`[perspective:1300px] ${className ?? ""}`}>
      <motion.div
        animate={idle ? { rotateY: [-2.5, 2.5, -2.5], rotateX: [1.2, -1.2, 1.2] } : undefined}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="size-full [transform-style:preserve-3d]"
      >
        <motion.div style={{ rotateX, rotateY, x: moveX, y: moveY }} className="size-full [transform-style:preserve-3d]">
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* Scroll 3D tilt */
export function ScrollTilt({ children, className, angle = 16 }: { children: ReactNode; className?: string; angle?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [angle, 0, 0, -angle]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [0.92, 1, 1, 0.92]);
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} style={{ rotateX, scale, transformPerspective: 900 }} className={className}>
      {children}
    </motion.div>
  );
}

/* Tilt card with glare */
export function TiltCard({ children, className = "", max = 10, glare = true }: { children: ReactNode; className?: string; max?: number; glare?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 170, damping: 16 });
  const sry = useSpring(ry, { stiffness: 170, damping: 16 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const gOpacity = useMotionValue(0);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.5), transparent 58%)`;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
    gx.set(px * 100);
    gy.set(py * 100);
    gOpacity.set(1);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    gOpacity.set(0);
  };

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} onPointerCancel={reset} onPointerUp={reset} whileHover={{ scale: 1.02 }} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }} className={`relative ${className}`}>
      {children}
      {glare && <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]" style={{ background: glareBg, opacity: gOpacity }} />}
    </motion.div>
  );
}

/* 3D spin */
export function Spin3D({ children, className, duration = 7 }: { children: ReactNode; className?: string; duration?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className={`[perspective:700px] ${className ?? ""}`}>
      <motion.div animate={reduce ? undefined : { rotateY: [0, 360] }} transition={{ duration, repeat: Infinity, ease: "linear" }} className="[transform-style:preserve-3d]">
        {children}
      </motion.div>
    </div>
  );
}

/* Flipping title words */
export function FlipWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (!text) return null;
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block [perspective:700px]" aria-hidden="true">
          <motion.span
            className="inline-block origin-bottom"
            initial={reduce ? false : { rotateX: -95, opacity: 0, y: 18 }}
            whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: delay + i * 0.07, ease: EASE }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* Walking paw trail */
export function PawTrail({ className, count = 8 }: { className?: string; count?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className={`pointer-events-none relative h-10 ${className ?? ""}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="absolute size-5 rotate-[82deg] text-[#ff7a00] sm:size-6"
          style={{ left: `${(i / count) * 100}%`, bottom: i % 2 ? 2 : 14 }}
          animate={{ opacity: [0, 0.5, 0.5, 0], scale: [0.5, 1, 1, 1] }}
          transition={{ duration: 4.4, repeat: Infinity, delay: i * 0.42, times: [0, 0.12, 0.7, 1] }}
        >
          <ellipse cx="12" cy="16.2" rx="4.6" ry="3.8" />
          <ellipse cx="5.2" cy="11.4" rx="2.1" ry="2.8" transform="rotate(-18 5.2 11.4)" />
          <ellipse cx="9.4" cy="6.4" rx="2.1" ry="2.9" transform="rotate(-8 9.4 6.4)" />
          <ellipse cx="14.6" cy="6.4" rx="2.1" ry="2.9" transform="rotate(8 14.6 6.4)" />
          <ellipse cx="18.8" cy="11.4" rx="2.1" ry="2.8" transform="rotate(18 18.8 11.4)" />
        </motion.svg>
      ))}
    </div>
  );
}

/* Spring pop-in */
export function PopIn({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -12, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 240, damping: 15, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Running paw */
export function PawRunner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 rotate-[82deg] text-[#ff7a00] drop-shadow-[0_6px_8px_rgba(255,122,0,0.45)] lg:block ${className ?? ""}`}
      animate={{ left: ["1%", "96%"], scale: [0.7, 1.25, 0.7], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.8 }}
    >
      <ellipse cx="12" cy="16.2" rx="4.6" ry="3.8" />
      <ellipse cx="5.2" cy="11.4" rx="2.1" ry="2.8" transform="rotate(-18 5.2 11.4)" />
      <ellipse cx="9.4" cy="6.4" rx="2.1" ry="2.9" transform="rotate(-8 9.4 6.4)" />
      <ellipse cx="14.6" cy="6.4" rx="2.1" ry="2.9" transform="rotate(8 14.6 6.4)" />
      <ellipse cx="18.8" cy="11.4" rx="2.1" ry="2.8" transform="rotate(18 18.8 11.4)" />
    </motion.svg>
  );
}
