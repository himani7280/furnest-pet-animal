import Image from "next/image";
import { AboutShowcase } from "@/components/AboutShowcase";
import { FeatureCard, ServiceRow, StepPill } from "@/components/Cards";
import { Footer } from "@/components/Footer";
import { BookingForm } from "@/components/Forms";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HomeHero } from "@/components/HomeHero";
import { Bounce, Counter, DrawLine, Float, ImageReveal, Reveal, PawRunner, PopIn, ScrollProgress, ScrollTilt, Stagger, StaggerItem, Swing, TiltCard } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { Photo } from "@/components/Photo";
import { BODY_SIZE, SectionHeading, TITLE_SIZE } from "@/components/SectionHeading";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { contactHref, HEADING_FONT, HOME, IMG, SECTION_GAP, SECTION_Y, SITE_CONTAINER } from "@/data/data";
import { ArrowRightIcon, NamedIcon, PawIcon } from "@/lib/icons";

const { about, services, why, how, gallery, testimonials, contact } = HOME;

const SECTION = SECTION_Y;
const CONTAINER = SITE_CONTAINER;

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <HomeHero />

        {/* ── About ── */}
        <section id="about" className="pb-[clamp(2rem,4vw,4rem)] pt-[clamp(3rem,6vw,5.5rem)]">
          <div className={CONTAINER}>
            <div className="grid items-start gap-3 text-center lg:grid-cols-[280px_1fr] lg:gap-0 lg:text-left">
              <Reveal>
                <p className={`inline-flex items-center gap-3 text-[18px] font-bold uppercase text-[#0b4f33] ${HEADING_FONT}`}>
                  <Bounce className="inline-flex text-[#ff7a00] transition duration-300 hover:rotate-12 hover:scale-125">
                    <PawIcon size={34} />
                  </Bounce>
                  {about.eyebrow}
                  <DrawLine className="h-[3px] w-14 rounded bg-[#ff7a00]" />
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className={`font-bold tracking-[-0.01em] text-[#0b3d2a] ${HEADING_FONT} ${TITLE_SIZE}`}>
                <span className="block">{about.titleLine1}</span>
                <span className="block">
                  {about.titlePlain} <span className="text-[#ff7a00]">{about.titleAccent}</span>
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <p className={`mx-auto mt-4 max-w-[860px] text-center text-[#1c2b2a] sm:mt-5 ${BODY_SIZE}`}>{about.text}</p>
          </Reveal>

          <div className={SECTION_GAP}>
            <AboutShowcase />
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className={SECTION}>
        <div className={CONTAINER}>
          <SectionHeading eyebrow={services.eyebrow} plain={services.titlePlain} accent={services.titleAccent} text={services.text} />
          <Stagger className={`${SECTION_GAP} grid grid-cols-2 gap-3 sm:block sm:border-b sm:border-[#1c2b2a]/80`}>
            {services.items.map((item, i) => (
              <Reveal key={item.title} x={i % 2 ? 90 : -90} y={0} className={i === 2 ? "max-sm:col-span-2" : ""}>
                <ScrollTilt className="h-full">
                  <TiltCard max={5} className="h-full max-sm:rounded-[22px]">
                    <ServiceRow {...item} />
                  </TiltCard>
                </ScrollTilt>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Why choose us ── */}
      <section id="why" className={SECTION}>
        <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12 xl:gap-14`}>
          <div className="relative max-lg:order-2">
            <div className="relative pl-5 pt-5 sm:pl-6 sm:pt-6">
              {/* Orange backdrop blob */}
              <svg className="pointer-events-none absolute left-0 top-0 z-0 h-[92%] w-[58%]" viewBox="0 0 260 280" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="why-blob" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffb314" />
                    <stop offset="100%" stopColor="#ff7f00" />
                  </linearGradient>
                </defs>
                <path d="M 36 268 C 4 264, -2 224, 6 174 C 14 126, 28 54, 46 22 C 62 -4, 96 0, 152 14 C 194 24, 232 36, 250 48 L 250 268 Z" fill="url(#why-blob)" />
              </svg>

              <ImageReveal from="left" className="relative z-10 aspect-[488/318] rounded-[24px] bg-white p-[7px] shadow-[0_16px_38px_-14px_rgba(11,60,50,0.22)]">
                <div className="group relative size-full overflow-hidden rounded-[18px]">
                  <Photo src={IMG[why.image]} alt={why.imageAlt} sizes="(min-width: 1024px) 42vw, 100vw" className="group-hover:scale-105" />
                </div>
                <span className="absolute bottom-3.5 right-3.5 z-20 grid size-[68px] cursor-pointer place-items-center rounded-full bg-white text-[#ff9300] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.28)] transition duration-300 hover:rotate-12 hover:scale-110 hover:bg-[#ff9300] hover:text-white sm:size-[78px]">
                  <PawIcon size={40} />
                </span>
              </ImageReveal>
            </div>

            <Stagger className="relative z-10 mt-5 grid grid-cols-3 items-start rounded-[18px] bg-[linear-gradient(180deg,#034d36_0%,#013d2a_100%)] px-2 py-4 text-center text-white shadow-[0_16px_30px_-14px_rgba(1,55,37,0.55)] sm:py-5">
              {why.stats.map((stat, i) => {
                const iconName = stat.icon === "calendar" ? "calendarFilled" : stat.icon === "users" ? "usersFilled" : stat.icon;
                const words = stat.label.split(" ");
                const line1 = words.slice(0, -1).join(" ");
                const line2 = words[words.length - 1];
                return (
                  <StaggerItem
                    key={stat.label}
                    className={`group relative flex flex-col items-center justify-start px-1.5 sm:px-2 ${i > 0 ? "before:absolute before:left-0 before:top-1/2 before:h-[58%] before:w-px before:-translate-y-1/2 before:bg-white/25" : ""}`}
                  >
                    <span className="flex h-[42px] items-center justify-center text-[#ff9c14] transition duration-300 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-125">
                      <NamedIcon name={iconName} size={stat.icon === "users" ? 42 : 38} />
                    </span>
                    <p className={`mt-1.5 text-[26px] font-bold leading-none sm:text-[34px] ${HEADING_FONT}`}>
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1.5 text-[12px] font-medium leading-[1.3] text-white/90 sm:text-[14px]">
                      <span className="block sm:inline">{line1}</span>{" "}
                      <span className="block sm:inline">{line2}</span>
                    </p>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          <div className="max-lg:order-1">
            <Reveal>
              <p className="inline-flex items-center gap-3">
                <span className="h-[2px] w-10 rounded-full bg-[#f5921d] sm:w-12" aria-hidden="true" />
                <PawIcon size={38} className="text-[#ef6f1c] transition duration-300 hover:rotate-12 hover:scale-125" />
                <span className={`text-[18px] font-bold text-[#0a4733] sm:text-[20px] ${HEADING_FONT}`}>
                  {why.eyebrow}
                </span>
                <span className="h-[2px] w-10 rounded-full bg-[#f5921d] sm:w-12" aria-hidden="true" />
              </p>

              <h2 className={`mt-2 text-[clamp(1.2rem,6.2vw,2rem)] font-bold leading-[1.1] tracking-[-0.015em] text-[#111917] sm:text-[2.65rem] sm:leading-[1.1] xl:text-[52px] xl:leading-[1.1] ${HEADING_FONT}`}>
                <span className="block max-sm:whitespace-nowrap">{why.titleLine1}</span>
                <span className="relative mt-0.5 inline-block text-[#f5960b]">
                  {why.titleAccent}
                  <svg className="pointer-events-none absolute -bottom-2.5 left-[28%] h-[12px] w-[58%] text-[#167754]" viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 14 Q 100 1 196 14" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
              <p className="mt-3.5 max-w-[590px] text-[15.5px] leading-[1.5] text-[#354440] sm:mt-4 sm:text-[17px]">{why.text}</p>
            </Reveal>

            <Stagger className="mt-6 grid gap-4 sm:grid-cols-2">
              {why.features.map((feature, i) => (
                <PopIn key={feature.title} delay={i * 0.08} className="h-full">
                  <FeatureCard {...feature} />
                </PopIn>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how" className={SECTION}>
        <div className={CONTAINER}>
          <Reveal className="text-center">
            <p className="inline-flex items-center gap-4">
              <span className="h-[2.5px] w-14 rounded-full bg-[#f97a08] sm:w-20" aria-hidden="true" />
              <PawIcon size={46} className="text-[#fb7d07] transition duration-300 hover:rotate-12 hover:scale-125" />
              <span className="h-[2.5px] w-14 rounded-full bg-[#f97a08] sm:w-20" aria-hidden="true" />
            </p>
            <h2 className={`mt-1.5 font-bold tracking-[-0.015em] text-[#084a2f] ${HEADING_FONT} ${TITLE_SIZE}`}>
              {how.title} {how.titleAccent}
            </h2>
            <p className="mx-auto mt-1.5 max-w-[740px] text-[16px] leading-[1.5] text-[#1a2824] sm:text-[18px]">{how.text}</p>
          </Reveal>

          <div className={`relative ${SECTION_GAP}`}>
            <PawRunner />
            <Stagger className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-3 xl:gap-4">
              {how.steps.flatMap((step, i) => {
                const pill = (
                  <StaggerItem key={step.title} className="h-full">
                    <StepPill {...step} />
                  </StaggerItem>
                );
                if (i === how.steps.length - 1) return [pill];
                return [
                  pill,
                  <StaggerItem key={`arrow-${i}`} className="hidden lg:flex lg:items-center lg:justify-center">
                    <ArrowRightIcon size={38} strokeWidth={3.5} className="text-[#084a2f] transition duration-300 hover:translate-x-1 hover:scale-115 hover:text-[#f5820d]" />
                  </StaggerItem>,
                ];
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className={SECTION}>
        <div className={CONTAINER}>
          <SectionHeading plain={gallery.title} accent={gallery.titleAccent} text={gallery.text} />
          <div className={SECTION_GAP}>
            <GalleryGrid />
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className={SECTION}>
        <div className={CONTAINER}>
          <SectionHeading plain={testimonials.title} accent={testimonials.titleAccent} text={testimonials.text} />
          <div className={SECTION_GAP}>
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className={`${SECTION} relative pb-10 sm:pb-12 lg:pb-14`}>
        <div className={`${CONTAINER} relative`}>
          {/* Cat on a swing + paw prints */}
          <Swing className="absolute right-[2%] -top-3 z-10 hidden w-[128px] sm:block lg:right-[6%] lg:-top-4 lg:w-[162px]" angle={6}>
            <Image src={IMG[contact.swing]} alt="" width={480} height={558} unoptimized className="h-auto w-full" />
          </Swing>
          <Float amount={8} duration={5} className="absolute right-[23%] top-4 hidden text-[#fbe3c5] lg:block">
            <PawIcon size={86} />
          </Float>

          <SectionHeading plain={contact.title} accent={contact.titleAccent} text={contact.text} />

          <div className={`${SECTION_GAP} grid gap-8 lg:grid-cols-[0.82fr_1.6fr] lg:gap-10`}>
            <div className="relative z-10">
              <Reveal x={-40} y={0} className="rounded-[30px] bg-white p-4 shadow-[0_8px_34px_rgba(11,55,38,0.12)] sm:p-5 lg:pb-16">
                <TiltCard max={4} className="rounded-[24px]">
                <ul className="space-y-3">
                  {contact.cards.map((card) => (
                    <li key={card.title} className="group flex items-center gap-4 rounded-2xl bg-[#eef6f0] p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-[#e2f0e8]">
                      <span className="grid size-[58px] shrink-0 place-items-center rounded-2xl bg-[#0b5a3a] text-white transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-[#f5820d]">
                        <NamedIcon name={card.icon} size={28} />
                      </span>
                      <span className="h-[48px] w-px shrink-0 bg-[#0b5a3a]" aria-hidden="true" />
                      <div className="min-w-0">
                        <h3 className={`text-[20px] font-bold leading-tight text-[#0b4f33] ${HEADING_FONT}`}>
                          {card.title}
                        </h3>
                        <a
                          href={contactHref(card.icon, card.value)}
                          {...(card.icon === "pin" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="break-words text-[15px] leading-[1.3] text-[#1c2b2a] transition-colors hover:text-[#ff7a00]"
                        >
                          {card.value}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
                </TiltCard>
              </Reveal>
            </div>

            <Reveal delay={0.15} x={40} y={0}>
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </>
  );
}
