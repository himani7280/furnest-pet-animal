import type { ComponentType, SVGProps } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Calendar,
  CalendarClock,
  CalendarDays,
  Cat,
  ChevronDown,
  ChevronRight,
  Clock,
  Cross,
  Heart,
  Mail,
  MapPin,
  Menu,
  PawPrint,
  Pencil,
  Phone,
  Plus,
  Scissors,
  Send,
  ShieldCheck,
  Stethoscope,
  Syringe,
  User,
  Users,
  X,
} from "lucide-react";
import {
  FaCalendarDays,
  FaCircleArrowRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaPause,
  FaPaw,
  FaPhone,
  FaPlay,
  FaQuoteLeft,
  FaStar,
  FaStarHalfStroke,
  FaUserDoctor,
  FaUsers,
  FaYoutube,
} from "react-icons/fa6";
import { TbDental } from "react-icons/tb";

type IconProps = Omit<SVGProps<SVGSVGElement>, "strokeWidth"> & {
  size?: number;
  strokeWidth?: number;
};

const wrap = (Icon: ComponentType<{ size?: number | string; className?: string; strokeWidth?: number }>, defaultStroke = 1.7) =>
  function WrappedIcon({ size = 20, strokeWidth = defaultStroke, className, ...rest }: IconProps) {
    return <Icon size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" {...rest} />;
  };

const wrapSolid = (Icon: ComponentType<{ size?: number | string; className?: string }>) =>
  function WrappedSolidIcon({ size = 20, className, ...rest }: IconProps) {
    return <Icon size={size} className={className} aria-hidden="true" {...rest} />;
  };

/* Pets */
export const PawIcon = wrapSolid(FaPaw);
export const PawOutlineIcon = wrap(PawPrint);
export const CatIcon = wrap(Cat);

export function PawPlusIcon({ size = 20, strokeWidth = 1.7, className }: IconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className ?? ""}`} aria-hidden="true">
      <PawPrint size={size} strokeWidth={strokeWidth} />
      <Plus size={Math.round(size * 0.36)} strokeWidth={2.8} className="absolute translate-y-[22%]" />
    </span>
  );
}

export function HeartPawIcon({ size = 20, strokeWidth = 1.75, className }: IconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className ?? ""}`} aria-hidden="true">
      <Heart size={size} strokeWidth={strokeWidth} />
      <FaPaw size={Math.round(size * 0.36)} className="absolute translate-y-[4%]" />
    </span>
  );
}

/* Vet / care */
export const SyringeIcon = wrap(Syringe);
export const StethoscopeIcon = wrap(Stethoscope);
export const ShieldCheckIcon = wrap(ShieldCheck);
export const UsersIcon = wrap(Users);
export const DoctorIcon = wrapSolid(FaUserDoctor);
export const ToothIcon = wrap(TbDental);
export const ScissorsIcon = wrap(Scissors);
export const CrossIcon = wrap(Cross);

/* General */
export const CalendarIcon = wrap(Calendar);
export const CalendarClockIcon = wrap(CalendarClock);
export const PinIcon = wrap(MapPin);
export const PinFilledIcon = wrapSolid(FaLocationDot);
export const PhoneIcon = wrap(Phone);
export const PhoneFilledIcon = wrapSolid(FaPhone);
export const MailIcon = wrap(Mail);
export const MailFilledIcon = wrapSolid(FaEnvelope);
export const UserIcon = wrap(User);
export const PencilIcon = wrap(Pencil);
export const ArrowRightIcon = wrap(ArrowRight);
export const ArrowLeftIcon = wrap(ArrowLeft);
export const ArrowUpIcon = wrap(ArrowUp);
export const ArrowRightCircleIcon = wrapSolid(FaCircleArrowRight);
export const ChevronDownIcon = wrap(ChevronDown);
export const MenuIcon = wrap(Menu);
export const CloseIcon = wrap(X);
export const ChevronRightIcon = wrap(ChevronRight);
export const StarIcon = wrapSolid(FaStar);
export const StarHalfIcon = wrapSolid(FaStarHalfStroke);
export const QuoteIcon = wrapSolid(FaQuoteLeft);
export const SendIcon = wrap(Send);
export const PlayIcon = wrapSolid(FaPlay);
export const PauseIcon = wrapSolid(FaPause);

/* Social */
export const FacebookIcon = wrapSolid(FaFacebookF);
export const InstagramIcon = wrapSolid(FaInstagram);
export const LinkedinIcon = wrapSolid(FaLinkedinIn);
export const YoutubeIcon = wrapSolid(FaYoutube);

/* Filled stats */
export const UsersFilledIcon = wrapSolid(FaUsers);
export const CalendarFilledIcon = wrapSolid(FaCalendarDays);

const STEP_SIZE_CLASS: Record<number, string> = {
  82: "size-[82px]",
};

/* Step icons */
export function StepCalendarIcon({ size = 82, className }: IconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${STEP_SIZE_CLASS[size] ?? "size-[82px]"} ${className ?? ""}`} aria-hidden="true">
      <CalendarDays size={Math.round(size * 0.56)} strokeWidth={1.8} className="text-white" />
      <span className="absolute bottom-[14%] right-[13%] grid place-items-center rounded-full bg-[#ff7b00] p-1 text-white ring-2 ring-white">
        <Clock size={Math.round(size * 0.22)} strokeWidth={2.4} />
      </span>
    </span>
  );
}

export function StepDoctorIcon({ size = 82, className }: IconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${STEP_SIZE_CLASS[size] ?? "size-[82px]"} ${className ?? ""}`} aria-hidden="true">
      <FaUserDoctor size={Math.round(size * 0.5)} className="-translate-x-[6%] text-white" />
      <FaPaw size={Math.round(size * 0.28)} className="absolute bottom-[15%] right-[13%] text-[#ff7b00] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
    </span>
  );
}

export function StepPawPlusIcon({ size = 82, className }: IconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${STEP_SIZE_CLASS[size] ?? "size-[82px]"} ${className ?? ""}`} aria-hidden="true">
      <PawPrint size={Math.round(size * 0.58)} strokeWidth={1.8} className="text-white" />
      <Plus size={Math.round(size * 0.25)} strokeWidth={3.4} className="absolute translate-y-[26%] text-[#ff7b00]" />
    </span>
  );
}

const ICONS = {
  paw: PawIcon,
  pawOutline: PawOutlineIcon,
  pawPlus: PawPlusIcon,
  heartPaw: HeartPawIcon,
  cat: CatIcon,
  syringe: SyringeIcon,
  stethoscope: StethoscopeIcon,
  shield: ShieldCheckIcon,
  users: UsersIcon,
  usersFilled: UsersFilledIcon,
  doctor: DoctorIcon,
  tooth: ToothIcon,
  scissors: ScissorsIcon,
  cross: CrossIcon,
  calendar: CalendarIcon,
  calendarFilled: CalendarFilledIcon,
  calendarClock: CalendarClockIcon,
  pin: PinFilledIcon,
  phone: PhoneFilledIcon,
  mail: MailFilledIcon,
  stepCalendar: StepCalendarIcon,
  stepDoctor: StepDoctorIcon,
  stepPawPlus: StepPawPlusIcon,
} as const;

type IconName = keyof typeof ICONS;

export function NamedIcon({ name, ...props }: IconProps & { name: string }) {
  const Icon = ICONS[name as IconName] ?? PawIcon;
  return <Icon {...props} />;
}
