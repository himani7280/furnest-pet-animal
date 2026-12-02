import Image from "next/image";
import { BRAND, contactHref, FOOTER, IMG, SITE, SITE_CONTAINER } from "@/data/data";
import { FacebookIcon, InstagramIcon, LinkedinIcon, NamedIcon, PawIcon, YoutubeIcon } from "@/lib/icons";
import { BackToTop } from "./BackToTop";
import { Logo } from "./Logo";
import { Float, PopIn, Reveal } from "./Motion";

const SOCIAL_ICONS = { facebook: FacebookIcon, instagram: InstagramIcon, youtube: YoutubeIcon, linkedin: LinkedinIcon } as const;

const ContactItem = ({ icon, value }: { icon: string; value: string }) => (
  <div className="group flex items-center gap-3 text-left">
    <span className="grid size-[50px] shrink-0 place-items-center rounded-full bg-[#f5820d] text-white transition duration-300 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-110 sm:size-[54px]">
      <NamedIcon name={icon} size={24} />
    </span>
    <a
      href={contactHref(icon, value)}
      {...(icon === "pin" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="max-w-[260px] text-[15px] font-semibold leading-[1.35] text-white transition-colors hover:text-[#ffb15c] sm:text-[17px]"
    >
      {value}
    </a>
  </div>
);

export function Footer() {
  return (
    <footer id="footer" className="relative">
      {/* Footer pets */}
      <div className="pointer-events-none absolute inset-x-0 -top-5 z-20 sm:top-1 lg:-top-[66px] xl:-top-[78px]" aria-hidden="true">
        <div className={`${SITE_CONTAINER} flex justify-center lg:justify-start`}>
          <div className="relative w-[min(310px,84vw)] sm:w-[380px] lg:w-[40%] lg:max-w-[560px]">
            <svg viewBox="0 0 60 56" fill="none" className="pointer-events-none absolute left-[55%] top-[4%] z-30 w-[10%] text-[#f5820d]">
              <path d="M12 24 L20 6" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              <path d="M22 33 L44 17" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              <path d="M28 45 L49 41" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <Image src={IMG[FOOTER.petsImage]} alt={FOOTER.petsAlt} width={1368} height={612} unoptimized className="h-auto w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)]" />
          </div>
        </div>
      </div>

      {/* Decorative paw prints */}
      <div className="pointer-events-none absolute inset-x-0 -top-2 z-10 hidden sm:block lg:-top-1" aria-hidden="true">
        <div className={`${SITE_CONTAINER} flex justify-end pr-[5%] lg:pr-[7%]`}>
          <div className="flex items-end gap-6 lg:gap-8">
            <PawIcon size={74} className="translate-y-6 rotate-[16deg] text-[#eed2b0]" />
            <PawIcon size={74} className="translate-y-1 rotate-[18deg] text-[#eed2b0]" />
            <PawIcon size={74} className="-translate-y-4 rotate-[20deg] text-[#eed2b0]" />
          </div>
        </div>
      </div>

      {/* Top wave */}
      <svg className="relative z-[1] -mb-1 block h-[104px] w-full sm:h-[160px]" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 18 C 145 2, 360 120, 680 128 C 1000 136, 1240 90, 1440 30 V154 H0 Z" fill="#f5820d" />
        <path d="M0 26 C 145 10, 360 128, 680 136 C 1000 144, 1240 98, 1440 38 V154 H0 Z" fill="#01503d" />
      </svg>

      <div className="relative z-0 bg-[linear-gradient(180deg,#01503d_0%,#014332_100%)] pb-5 pt-10 text-center text-white sm:pt-12 lg:pt-2">
        <div className={SITE_CONTAINER}>
          <Reveal>
            <div className="mx-auto flex max-w-[1180px] flex-col items-center">
              <Float amount={5} duration={5}>
                <Logo variant="footer" className="w-[250px] sm:w-[330px]" />
              </Float>
              <p className="mt-2.5 max-w-[680px] text-[15.5px] leading-[1.5] text-white/95 sm:text-[18px]">{FOOTER.blurb}</p>

              <nav aria-label={FOOTER.navAriaLabel} className="mt-4">
                <ul className="flex flex-wrap items-center justify-center gap-y-2">
                  {FOOTER.links.map((link, i) => (
                    <li key={link.label} className="flex items-center">
                      {i > 0 && <span aria-hidden="true" className="mx-3.5 h-[16px] w-[2px] shrink-0 bg-[#f5921d] sm:mx-5" />}
                      <a href={link.href} className="text-[16.5px] font-semibold text-white transition-colors hover:text-[#ffb15c] sm:text-[20px]">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
                <ContactItem icon="pin" value={BRAND.address} />
                <span aria-hidden="true" className="hidden h-[36px] w-[1.5px] shrink-0 bg-white/75 sm:block" />
                <ContactItem icon="phone" value={BRAND.phone} />
                <span aria-hidden="true" className="hidden h-[36px] w-[1.5px] shrink-0 bg-white/75 sm:block" />
                <ContactItem icon="mail" value={BRAND.email} />
              </div>

              <div className="mt-5 flex gap-2.5 sm:gap-3.5">
                {FOOTER.socials.map(({ key, label, href }, i) => {
                  const Icon = SOCIAL_ICONS[key as keyof typeof SOCIAL_ICONS] ?? FacebookIcon;
                  return (
                    <PopIn key={label} delay={i * 0.12}>
                      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-[38px] place-items-center rounded-full border-[1.5px] border-white text-white transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#f5820d] hover:bg-[#f5820d] sm:size-[52px] sm:border-2">
                        <Icon size={24} className="size-[17px] sm:size-[24px]" />
                      </a>
                    </PopIn>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="mt-6 border-t border-white/60 pt-4 text-center text-[15px] sm:text-[17px]">
            {SITE.copyrightPrefix} {SITE.copyrightSuffix}{" "}
            <a
              href={FOOTER.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4 transition-colors hover:text-[#ffb15c]"
            >
              {SITE.poweredBy}
            </a>
          </div>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
