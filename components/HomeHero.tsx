import { HERO_FONT, HOME, IMG, SITE_CONTAINER } from "@/data/data";
import { ArrowRightCircleIcon, PawIcon } from "@/lib/icons";
import { Bounce, FloatingPaws, Reveal, SlideIn, WordReveal } from "./Motion";
import { HeroScene } from "./HeroScene";

const { hero } = HOME;

export function HomeHero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[min(100svh,980px)] flex-col overflow-hidden bg-[linear-gradient(115deg,#ffdcc2_0%,#dcd5cb_30%,#bfd4d6_65%,#b9d2d6_100%)] pt-[76px] xl:min-h-[min(100svh,1000px)] xl:pt-[84px]"
    >
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,200,160,0.55),transparent_65%)]" aria-hidden="true" />
      <FloatingPaws className="absolute inset-0 -z-[5]" />

      <div className={`${SITE_CONTAINER} flex flex-1 flex-col py-[clamp(1.75rem,3.5vw,3.25rem)]`}>
        <SlideIn delay={0.1} x={-40}>
          <p className="flex items-center gap-2.5 text-[15px] font-semibold text-[#1f5f6b] sm:text-[16px]">
            <Bounce className="inline-flex text-[#1f5f6b] transition duration-300 hover:rotate-12 hover:scale-125">
              <PawIcon size={32} />
            </Bounce>
            {hero.eyebrow}
          </p>
        </SlideIn>

        <h1 className={`mt-2.5 text-[clamp(1.5rem,5.2vw,3.375rem)] font-semibold leading-[1.14] tracking-[-0.015em] text-[#2b2b2b] sm:mt-3 ${HERO_FONT}`}>
          <span className="block">
            <WordReveal text={hero.titleLine1} delay={0.2} />
          </span>
          <span className="block">
            <WordReveal text={hero.titlePlain} delay={0.45} />
            <WordReveal text={hero.titleAccent} delay={0.7} className="text-[#1f5f6b]" />
          </span>
        </h1>

        <Reveal delay={0.7} y={20}>
          <p className="mt-2.5 max-w-[600px] text-[15px] leading-[1.55] text-[#6b6b6b] sm:mt-3 sm:text-[16px] xl:text-[18px] xl:leading-[1.5]">{hero.text}</p>
        </Reveal>

        <div className="mt-[clamp(1.25rem,2.5vw,2rem)] grid flex-1 gap-5 lg:grid-cols-[22%_1fr] lg:gap-8">
          <Reveal delay={0.9} y={20}>
            <span className="relative inline-flex">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#1c5a66]/35 [animation-duration:2.4s]" />
              <a href={hero.cta.href} className="group relative inline-flex h-[60px] items-center gap-3 rounded-full bg-[#1c5a66] px-8 text-[18px] font-medium text-white shadow-[0_16px_28px_-14px_rgba(28,90,102,0.9)] transition duration-300 hover:-translate-y-1 hover:bg-[#164a54]">
                {hero.cta.label}
                <ArrowRightCircleIcon size={26} className="text-white [&>circle]:fill-white [&>path]:stroke-[#1c5a66] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </span>
          </Reveal>

          <HeroScene src={IMG[hero.image]} alt={hero.imageAlt} />
        </div>
      </div>
    </section>
  );
}
