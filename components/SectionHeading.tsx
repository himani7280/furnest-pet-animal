import { HEADING_FONT, TYPOGRAPHY } from "@/data/data";
import { PawIcon } from "@/lib/icons";
import { Bounce, DrawLine, FlipWords, Reveal } from "./Motion";

/* Shared sizes */
export const TITLE_SIZE = TYPOGRAPHY.h2;
export const BODY_SIZE = TYPOGRAPHY.p;

type OrnamentProps = { label?: string; className?: string; lines?: "both" | "right" };

/* Paw ornament */
export function Ornament({ label, className = "", lines = "both" }: OrnamentProps) {
  return (
    <p className={`inline-flex items-center gap-3 sm:gap-4 ${className}`}>
      {lines === "both" && <DrawLine className="h-[3px] w-10 rounded bg-[#ff7a00] sm:w-16 xl:w-[72px]" />}
      <Bounce className="inline-flex text-[#ff7a00] transition duration-300 hover:rotate-12 hover:scale-125">
        <PawIcon size={46} />
      </Bounce>
      {label && (
        <span className={`text-[18px] font-bold text-[#0b4f33] sm:text-[20px] ${HEADING_FONT}`}>
          {label}
        </span>
      )}
      <DrawLine delay={0.1} className="h-[3px] w-10 rounded bg-[#ff7a00] sm:w-16 xl:w-[72px]" />
    </p>
  );
}

type SectionHeadingProps = { eyebrow?: string; plain: string; accent: string; text?: string };

/* Section header */
export function SectionHeading({ eyebrow, plain, accent, text }: SectionHeadingProps) {
  return (
    <Reveal className="text-center">
      <Ornament label={eyebrow} />
      <h2 className={`mt-1.5 font-bold tracking-[-0.015em] text-[#0b4f33] ${HEADING_FONT} ${TITLE_SIZE}`}>
        <FlipWords text={plain} />
        <FlipWords text={accent} className="text-[#ff7a00]" delay={0.25} />
      </h2>
      {text && <p className={`mx-auto mt-1.5 max-w-[820px] text-[#1c2b2a] ${BODY_SIZE}`}>{text}</p>}
    </Reveal>
  );
}
