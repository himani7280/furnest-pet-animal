import { HEADING_FONT, IMG } from "@/data/data";
import { NamedIcon } from "@/lib/icons";
import { Photo } from "./Photo";

type ServiceRowProps = { icon: string; title: string; text: string; image: string };

/* Service row */
export function ServiceRow({ icon, title, text, image }: ServiceRowProps) {
  return (
    <article className="group grid h-full items-start gap-2.5 overflow-hidden transition-colors duration-500 hover:bg-[#f2f9f5] max-sm:rounded-[22px] max-sm:border max-sm:border-[#1c2b2a]/15 max-sm:bg-white max-sm:p-2.5 max-sm:shadow-[0_14px_28px_-20px_rgba(11,60,50,0.55)] sm:grid-cols-[200px_1fr] sm:items-center sm:gap-8 sm:border-t sm:border-[#1c2b2a]/80 sm:px-4 sm:py-8">
      <div className="relative aspect-[161/113] w-full overflow-hidden rounded-[16px] shadow-[0_16px_30px_-20px_rgba(11,60,50,0.6)] sm:max-w-[200px] sm:rounded-[22px]">
        <Photo src={IMG[image]} alt={title} sizes="200px" className="group-hover:scale-110" />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 sm:items-start sm:gap-3.5">
          <NamedIcon name={icon} size={38} strokeWidth={1.5} className="size-[18px] shrink-0 text-[#8a1c1c] transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-125 sm:mt-3 sm:size-[38px]" />
          <h3 className={`min-w-0 flex-1 break-words text-[15px] font-medium leading-[1.18] tracking-[-0.02em] text-[#161d1b] transition-transform duration-500 sm:font-light sm:group-hover:translate-x-2 sm:text-[42px] lg:text-[52px] xl:text-[60px] ${HEADING_FONT}`}>
            {title}
          </h3>
        </div>
        <p className="mt-1.5 text-[12px] leading-[1.45] text-[#4a4f4e] sm:mt-3 sm:pl-[52px] sm:text-[17px] sm:leading-[1.6]">{text}</p>
      </div>
    </article>
  );
}

type FeatureCardProps = { icon: string; tone: string; title: string; text: string };

/* Feature card */
export function FeatureCard({ icon, tone, title, text }: FeatureCardProps) {
  return (
    <article className="group flex h-full items-center gap-3 rounded-[16px] bg-[#f3f8f4] p-3.5 transition duration-300 hover:-translate-y-0.5 hover:bg-[#ebf4ee] sm:gap-3.5 sm:px-4 sm:py-3.5">
      <span className={`grid size-[70px] shrink-0 place-items-center rounded-[18px] transition duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:size-[76px] ${tone === "peach" ? "bg-[#fff1df] text-[#f48116]" : "bg-[#e4f1e8] text-[#0e573d]"}`}>
        <NamedIcon name={icon} size={46} strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <h3 className={`text-[15.5px] font-bold leading-snug text-[#11241e] sm:text-[16.5px] xl:whitespace-nowrap xl:text-[17.5px] ${HEADING_FONT}`}>
          {title}
        </h3>
        <p className="mt-0.5 text-[13.5px] leading-[1.45] text-[#455650] sm:text-[14px]">{text}</p>
      </div>
    </article>
  );
}

type StepPillProps = { icon: string; title: string; text: string };

const STEP_ICONS: Record<string, string> = {
  calendar: "stepCalendar",
  doctor: "stepDoctor",
  pawPlus: "stepPawPlus",
};

/* Step pill */
export function StepPill({ icon, title, text }: StepPillProps) {
  const iconName = STEP_ICONS[icon] ?? icon;
  return (
    <article className="group flex h-full items-center gap-3 rounded-full bg-[#f6f7ef] py-2 pl-2 pr-4 shadow-[0_12px_28px_-10px_rgba(11,55,38,0.18),0_2px_6px_-2px_rgba(11,55,38,0.08)] transition-transform duration-300 hover:-translate-y-1 sm:gap-3.5 sm:py-2 sm:pl-2.5 sm:pr-5">
      <span className="grid size-[88px] shrink-0 place-items-center rounded-full bg-[#064c30] text-white transition duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:shadow-[0_10px_22px_-6px_rgba(6,76,48,0.6)] sm:size-[98px]">
        <NamedIcon name={iconName} size={82} />
      </span>
      <span className="h-[68px] w-[1.5px] shrink-0 bg-[#6e9684]" aria-hidden="true" />
      <div className="min-w-0">
        <h3 className={`text-[17px] font-bold leading-snug text-[#084a2f] sm:text-[18.5px] xl:whitespace-nowrap xl:text-[20px] ${HEADING_FONT}`}>
          {title}
        </h3>
        <p className="mt-0.5 text-[14.5px] leading-[1.35] text-[#243631] sm:text-[15.5px] xl:text-[16.5px]">{text}</p>
      </div>
    </article>
  );
}
