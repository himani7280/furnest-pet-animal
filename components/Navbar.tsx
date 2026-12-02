"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { HEADING_FONT, NAV_CTA, NAV_LINKS, NAVBAR, SITE_CONTAINER } from "@/data/data";
import { PawIcon, PhoneFilledIcon } from "@/lib/icons";
import { Logo } from "./Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Mobile menu animation */
const panel: Variants = {
  closed: { opacity: 0, x: 28, scale: 0.96, transition: { duration: 0.25, ease: EASE } },
  open: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.35, ease: EASE, when: "beforeChildren", staggerChildren: 0.04, delayChildren: 0.05 } },
};
const item: Variants = {
  closed: { opacity: 0, x: 16, transition: { duration: 0.15 } },
  open: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
};

/* Menu icon */
const Burger = ({ open }: { open: boolean }) => (
  <span className="relative block h-[18px] w-[22px]" aria-hidden="true">
    <motion.span className="absolute left-0 top-0 h-[2.5px] w-full origin-center rounded bg-current" animate={open ? { y: 7.75, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.35, ease: EASE }} />
    <motion.span className="absolute left-0 top-[7.75px] h-[2.5px] w-full rounded bg-current" animate={open ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.25 }} />
    <motion.span className="absolute bottom-0 left-0 h-[2.5px] w-full origin-center rounded bg-current" animate={open ? { y: -7.75, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.35, ease: EASE }} />
  </span>
);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(NAVBAR.homeHref);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const trackedHrefs = new Set([...NAV_LINKS.map((link) => link.href), NAV_CTA.href]);
    const toActive = (id: string) => {
      const href = `#${id}`;
      if (trackedHrefs.has(href)) return href;
      if (id === "footer") return NAV_CTA.href;
      return null;
    };

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const next = toActive(entry.target.id);
            if (next) setActive(next);
          }
        }),
      { rootMargin: "-20% 0px -79% 0px" },
    );

    document.querySelectorAll<HTMLElement>("section[id], footer[id]").forEach((el) => observer.observe(el));

    const onHash = () => {
      const hash = window.location.hash;
      if (hash && trackedHrefs.has(hash)) setActive(hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isContactActive = active === NAV_CTA.href;

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled || open ? "shadow-[0_10px_30px_-14px_rgba(11,90,58,0.3)]" : "shadow-[0_6px_24px_-16px_rgba(11,90,58,0.18)]"}`}
    >
      <div className={`${SITE_CONTAINER} flex h-[76px] items-center justify-between gap-4 xl:h-[84px]`}>
        <motion.a href={NAVBAR.homeHref} aria-label={NAVBAR.homeAriaLabel} onClick={() => setOpen(false)} whileHover={{ scale: 1.04 }} className="relative z-10 block shrink-0">
          <Logo priority className="w-[128px] xl:w-[152px]" />
        </motion.a>

        <nav className="hidden items-center xl:flex" aria-label={NAVBAR.mainNavAriaLabel}>
          {NAV_LINKS.map((link, i) => {
            const isActive = active === link.href;
            return (
              <div key={link.href} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="h-[16px] w-px shrink-0 bg-[#1c2b2a]/12" />}
                <a
                  href={link.href}
                  className={`group relative whitespace-nowrap px-5 py-1.5 text-[17px] font-bold transition-colors duration-300 ${isActive ? "text-[#0d3b37]" : "text-[#173634] hover:text-[#0b5a3a]"}`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span layoutId="nav-underline" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-x-5 -bottom-0.5 h-[3px] rounded-full bg-[#ef7b0e]" />
                  ) : (
                    <span className="absolute inset-x-5 -bottom-0.5 h-[3px] origin-left scale-x-0 rounded-full bg-[#ef7b0e]/70 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </a>
              </div>
            );
          })}
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          <span className="relative hidden sm:inline-flex">
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#ff7a00]/35 [animation-duration:2.4s]" />
            <a
              href={NAV_CTA.href}
              aria-current={isContactActive ? "location" : undefined}
              onClick={() => setActive(NAV_CTA.href)}
              className={`group relative inline-flex h-[48px] items-center gap-2.5 rounded-full px-7 text-[17px] font-semibold text-white transition duration-300 hover:-translate-y-0.5 ${
                isContactActive
                  ? "bg-[#0b5a3a] ring-2 ring-[#ef7b0e] ring-offset-2 shadow-[0_10px_22px_-8px_rgba(11,90,58,0.8)] hover:bg-[#094a30]"
                  : "bg-[#e87406] shadow-[0_8px_18px_-8px_rgba(232,116,6,0.75)] hover:bg-[#d96800]"
              }`}
            >
              <PhoneFilledIcon size={20} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-115" />
              {NAV_CTA.label}
            </a>
          </span>
          <motion.button
            type="button"
            aria-label={open ? NAVBAR.closeMenuLabel : NAVBAR.openMenuLabel}
            aria-expanded={open}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen((v) => !v)}
            className={`grid size-11 place-items-center rounded-full border transition-colors duration-300 xl:hidden ${open ? "border-[#ff7a00] bg-[#ff7a00] text-white" : "border-[#0b5a3a]/25 text-[#0b5a3a]"}`}
          >
            <Burger open={open} />
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-[76px] z-40 bg-black/20 backdrop-blur-[2px] xl:hidden"
            />
            <motion.div
              key="mobile-menu"
              variants={panel}
              initial="closed"
              animate="open"
              exit="closed"
              className="absolute right-3 top-[calc(100%+8px)] z-50 w-[min(320px,calc(100vw-24px))] max-h-[calc(100svh-96px)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[24px] border border-[#0b5a3a]/12 bg-[linear-gradient(160deg,#fff6ee_0%,#f1f8f4_58%,#dfeee8_100%)] shadow-[0_24px_50px_-14px_rgba(11,60,50,0.35)] sm:right-5 xl:hidden"
            >
              {/* Decorative paw */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
                <PawIcon size={110} className="absolute -right-5 bottom-12 rotate-[-18deg] text-[#ff7a00]/10" />
              </div>

              <nav aria-label={NAVBAR.mobileNavAriaLabel} className="relative px-5 py-4">
                <ul>
                  {NAV_LINKS.map((link, i) => {
                    const isActive = active === link.href;
                    return (
                      <motion.li key={link.href} variants={item} className="border-b border-[#0b5a3a]/10 last:border-b-0">
                        <a href={link.href} onClick={() => setOpen(false)} className="group flex items-center gap-3 py-3">
                          <span className={`w-6 text-[13px] font-bold tabular-nums transition-colors ${isActive ? "text-[#ff7a00]" : "text-[#0b5a3a]/45"}`}>{String(i + 1).padStart(2, "0")}</span>
                          <span className={`flex-1 text-[19px] font-semibold leading-none transition-all duration-300 group-active:translate-x-1 ${HEADING_FONT} ${isActive ? "text-[#ff7a00]" : "text-[#0b3d2a]"}`}>
                            {link.label}
                          </span>
                          {isActive && <PawIcon size={18} className="text-[#ff7a00]" />}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                <span className="relative mt-4 block w-full overflow-hidden rounded-full">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#ff7a00]/35 [animation-duration:2.4s]" />
                  <motion.a
                    variants={item}
                    href={NAV_CTA.href}
                    aria-current={isContactActive ? "location" : undefined}
                    onClick={() => { setActive(NAV_CTA.href); setOpen(false); }}
                    className={`relative inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full text-[16px] font-semibold text-white active:scale-[0.98] ${
                      isContactActive
                        ? "bg-[#0b5a3a] ring-2 ring-inset ring-[#ef7b0e] shadow-[0_14px_24px_-10px_rgba(11,90,58,0.9)]"
                        : "bg-[#f47b0b] shadow-[0_14px_24px_-10px_rgba(244,123,11,0.95)]"
                    }`}
                  >
                    <PhoneFilledIcon size={19} />
                    {NAV_CTA.label}
                  </motion.a>
                </span>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
