import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const make = (paths: ReactNode) =>
  function Icon({ size = 20, ...rest }: IconProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
        {paths}
      </svg>
    );
  };

const makeFilled = (paths: ReactNode) =>
  function Icon({ size = 20, ...rest }: IconProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
        {paths}
      </svg>
    );
  };

/* ── Pets ── */
export const PawIcon = makeFilled(
  <>
    <ellipse cx="12" cy="16.2" rx="4.6" ry="3.8" />
    <ellipse cx="5.2" cy="11.4" rx="2.1" ry="2.8" transform="rotate(-18 5.2 11.4)" />
    <ellipse cx="9.4" cy="6.4" rx="2.1" ry="2.9" transform="rotate(-8 9.4 6.4)" />
    <ellipse cx="14.6" cy="6.4" rx="2.1" ry="2.9" transform="rotate(8 14.6 6.4)" />
    <ellipse cx="18.8" cy="11.4" rx="2.1" ry="2.8" transform="rotate(18 18.8 11.4)" />
  </>,
);
export const PawOutlineIcon = make(
  <>
    <path d="M12 12.5c-2.6 0-5 3-5 5 0 1.6 1.5 2 2.8 1.6 1-.3 1.4-.6 2.2-.6s1.2.3 2.2.6c1.3.4 2.8 0 2.8-1.6 0-2-2.4-5-5-5z" />
    <ellipse cx="5" cy="11" rx="1.6" ry="2.2" />
    <ellipse cx="9" cy="6.5" rx="1.6" ry="2.3" />
    <ellipse cx="15" cy="6.5" rx="1.6" ry="2.3" />
    <ellipse cx="19" cy="11" rx="1.6" ry="2.2" />
  </>,
);
export const PawPlusIcon = make(
  <>
    <ellipse cx="5.2" cy="9.5" rx="1.6" ry="2.2" />
    <ellipse cx="9.4" cy="5.2" rx="1.6" ry="2.3" />
    <ellipse cx="14.6" cy="5.2" rx="1.6" ry="2.3" />
    <ellipse cx="18.8" cy="9.5" rx="1.6" ry="2.2" />
    <path d="M12 10.5c-3 0-6 3.4-6 6.2 0 2 1.8 2.6 3.4 2.2 1-.3 1.6-.6 2.6-.6s1.6.3 2.6.6c1.6.4 3.4-.2 3.4-2.2 0-2.8-3-6.2-6-6.2z" />
    <path d="M12 13.6v4M10 15.6h4" />
  </>,
);
export const HeartPawIcon = make(
  <>
    <path d="M12 20.6s-8.2-5-8.2-10.8A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.2 3C20.2 15.6 12 20.6 12 20.6z" />
    <ellipse cx="12" cy="14.5" rx="2.3" ry="1.8" fill="currentColor" stroke="none" />
    <circle cx="8.9" cy="11.7" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="11" cy="10.2" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="13" cy="10.2" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="15.1" cy="11.7" r="1.05" fill="currentColor" stroke="none" />
  </>,
);
export const CatIcon = make(
  <>
    <path d="M5 10V4.5l3.6 2.6a8 8 0 0 1 6.8 0L19 4.5V10c0 5-3 8.5-7 8.5S5 15 5 10z" />
    <path d="M9.5 11.5h.01M14.5 11.5h.01M10.5 14.5c.8.7 2.2.7 3 0M12 13v1M3 12.5l3 .8M21 12.5l-3 .8" />
  </>,
);

/* ── Vet / care ── */
export const SyringeIcon = make(<path d="M18.5 2.5l3 3M17 4l3 3-9.5 9.5-4 1 1-4zM6 18l-3 3M12 8l2 2M9.5 10.5l2 2" />);
export const StethoscopeIcon = make(
  <>
    <path d="M5.5 3.5H4v5.5a5 5 0 0 0 10 0V3.5h-1.5" />
    <path d="M9 14v2a4.5 4.5 0 0 0 9 0v-2.2" />
    <circle cx="18" cy="11.5" r="2.2" />
  </>,
);
export const ShieldCheckIcon = make(
  <>
    <path d="M12 3l7.5 2.8v5.7c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V5.8z" />
    <path d="M8.8 12l2.2 2.2 4.2-4.4" />
  </>,
);
export const UsersIcon = make(
  <>
    <circle cx="12" cy="8" r="3" />
    <circle cx="5.5" cy="10" r="2.2" />
    <circle cx="18.5" cy="10" r="2.2" />
    <path d="M7 19c0-3 2.4-5 5-5s5 2 5 5M2.5 17c0-2 1.3-3.4 3-3.7M21.5 17c0-2-1.3-3.4-3-3.7" />
  </>,
);
export const DoctorIcon = make(
  <>
    <circle cx="12" cy="7.5" r="3.3" />
    <path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M9 4.5a3.4 3.4 0 0 1 6 0" />
    <path d="M9 14.5v3a2 2 0 0 0 4 0" />
  </>,
);
export const ToothIcon = make(<path d="M6 3h12v7H6zM6 10l1 5H5.5l-.5-5M18 10l-1 5h1.5l.5-5M3 21h18M9 21v-4h6v4" />);
export const ScissorsIcon = make(
  <>
    <circle cx="6" cy="6.5" r="2.8" />
    <circle cx="6" cy="17.5" r="2.8" />
    <path d="M8.2 8.2L21 18M8.2 15.8L21 6" />
  </>,
);
export const CrossIcon = make(<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />);

/* ── General ── */
export const CalendarIcon = make(
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2M8 17h2" />
  </>,
);
export const CalendarClockIcon = make(
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <circle cx="16" cy="16" r="3.2" />
    <path d="M16 14.4V16l1 .8" />
  </>,
);
export const PinIcon = make(
  <>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>,
);
export const PinFilledIcon = makeFilled(<path d="M12 22s7.5-6.4 7.5-12A7.5 7.5 0 0 0 4.5 10C4.5 15.6 12 22 12 22zm0-9.8a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4z" />);
export const PhoneIcon = make(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />);
export const PhoneFilledIcon = makeFilled(<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />);
export const MailIcon = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </>,
);
export const MailFilledIcon = makeFilled(<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.4 2L12 12.6 19.6 7z" />);
export const UserIcon = make(
  <>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.5 20c0-4 3.4-6.2 7.5-6.2s7.5 2.2 7.5 6.2" />
  </>,
);
export const PencilIcon = make(<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19zM14.5 6.5l3 3" />);
export const ArrowRightIcon = make(<path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowLeftIcon = make(<path d="M19 12H5M11 6l-6 6 6 6" />);
export const ArrowRightCircleIcon = ({ size = 22, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
    <circle cx="12" cy="12" r="11" fill="currentColor" />
    <path d="M7 12h10M13 8l4 4-4 4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const ChevronDownIcon = make(<path d="M6 9l6 6 6-6" />);
export const MenuIcon = make(<path d="M4 7h16M4 12h16M4 17h16" />);
export const CloseIcon = make(<path d="M6 6l12 12M18 6L6 18" />);
export const ChevronRightIcon = make(<path d="M9 6l6 6-6 6" />);
export const StarIcon = makeFilled(<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" />);
export const StarHalfIcon = ({ size = 20, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
    <path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M12 2.8v14.5l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="currentColor" />
  </svg>
);
export const QuoteIcon = makeFilled(<path d="M4 18v-6c0-4 2-7 6-8l.6 1.6C8.6 6.4 8 8 8 9.5h2.5V18zm9 0v-6c0-4 2-7 6-8l.6 1.6c-2 .8-2.6 2.4-2.6 3.9H20V18z" />);
export const SendIcon = make(<path d="M21 3L3 10.5l6.5 2.5L12 19.5zM9.5 13L21 3" />);

/* ── Social ── */
export const FacebookIcon = makeFilled(<path d="M13.5 21v-8h2.7l.5-3.2h-3.2V7.8c0-.9.4-1.7 1.8-1.7h1.5V3.3A18 18 0 0 0 14.2 3C11.7 3 10 4.5 10 7.3v2.5H7.2V13H10v8z" />);
export const InstagramIcon = make(
  <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.8" fill="currentColor" />
  </>,
);
export const LinkedinIcon = makeFilled(<path d="M5 9h3v10H5zM6.5 4.2a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h2.9v1.4c.5-.9 1.6-1.7 3.2-1.7 3 0 3.9 1.9 3.9 4.6V19h-3v-5c0-1.3-.3-2.3-1.6-2.3S13 12.7 13 14v5h-3z" />);
export const YoutubeIcon = makeFilled(<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />);

export const UsersFilledIcon = makeFilled(
  <>
    <circle cx="12" cy="7.5" r="3" />
    <path d="M7.2 19c0-2.8 2.2-4.6 4.8-4.6s4.8 1.8 4.8 4.6a1 1 0 0 1-1 1H8.2a1 1 0 0 1-1-1z" />
    <circle cx="5.5" cy="9.8" r="2.2" />
    <path d="M2 18.2c0-2 1.4-3.4 3.5-3.4.6 0 1.2.1 1.7.4-.9 1-1.4 2.3-1.4 3.8H2.9a.9.9 0 0 1-.9-.8z" />
    <circle cx="18.5" cy="9.8" r="2.2" />
    <path d="M22 18.2c0-2-1.4-3.4-3.5-3.4-.6 0-1.2.1-1.7.4.9 1 1.4 2.3 1.4 3.8h2.9a.9.9 0 0 0 .9-.8z" />
  </>,
);
export const CalendarFilledIcon = makeFilled(
  <path
    fillRule="evenodd"
    clipRule="evenodd"
    d="M7 2.5a1 1 0 0 1 1 1V5h8V3.5a1 1 0 1 1 2 0V5h1a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 19 21H5a2.5 2.5 0 0 1-2.5-2.5v-11A2.5 2.5 0 0 1 5 5h1V3.5a1 1 0 0 1 1-1zM5 9.5v9h14v-9H5zm2.5 2.25a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1zm4 0a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1zm4 0a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1zm-8 3.75a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1zm4 0a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1z"
  />,
);

/* Step icons */
export const StepCalendarIcon = ({ size = 44, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" {...rest}>
    <rect x="7" y="10" width="28" height="27" rx="4" stroke="#ffffff" strokeWidth="2.4" />
    <path d="M7 18h28M15 6.5v6M27 6.5v6" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="12" y="22.5" width="4.5" height="4" rx="1" stroke="#ffffff" strokeWidth="1.8" />
    <rect x="19" y="22.5" width="4.5" height="4" rx="1" stroke="#ffffff" strokeWidth="1.8" />
    <rect x="26" y="22.5" width="4.5" height="4" rx="1" stroke="#ffffff" strokeWidth="1.8" />
    <rect x="12" y="29" width="4.5" height="4" rx="1" stroke="#ffffff" strokeWidth="1.8" />
    <rect x="19" y="29" width="4.5" height="4" rx="1" stroke="#ffffff" strokeWidth="1.8" />
    <circle cx="33.5" cy="33.5" r="8" fill="#ff7b00" stroke="#ffffff" strokeWidth="2.2" />
    <path d="M33.5 29.2v4.6l3 2" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StepDoctorIcon = ({ size = 44, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" {...rest}>
    <path d="M16.5 14c0-4.2 3.3-7.5 7.5-7.5s7.5 3.3 7.5 7.5v2.5c0 4.2-3.3 7.5-7.5 7.5s-7.5-3.3-7.5-7.5V14z" stroke="#ffffff" strokeWidth="2.3" />
    <path d="M16.5 14c2.8 0 4.5-1.5 7.5-1.5 2.5 0 4.8.8 7.5 1.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    <path d="M21 17.2h.02M27 17.2h.02" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M22 20.5c1.2.9 2.8.9 4 0" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M10.5 39c0-6.8 5.2-11.5 13.5-11.5 3.5 0 6.5.9 8.8 2.4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M16.5 29.2v4.8a3.2 3.2 0 0 0 6.4 0v-2.4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    <circle cx="22.9" cy="30.6" r="1.5" fill="#ffffff" />
    <ellipse cx="33.5" cy="35.6" rx="4.2" ry="3.3" fill="#ff7b00" />
    <ellipse cx="27.8" cy="31.5" rx="1.8" ry="2.4" transform="rotate(-18 27.8 31.5)" fill="#ff7b00" />
    <ellipse cx="31.3" cy="27.6" rx="1.8" ry="2.5" transform="rotate(-8 31.3 27.6)" fill="#ff7b00" />
    <ellipse cx="35.7" cy="27.6" rx="1.8" ry="2.5" transform="rotate(8 35.7 27.6)" fill="#ff7b00" />
    <ellipse cx="39.2" cy="31.5" rx="1.8" ry="2.4" transform="rotate(18 39.2 31.5)" fill="#ff7b00" />
  </svg>
);

export const StepPawPlusIcon = ({ size = 44, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" {...rest}>
    <ellipse cx="10.5" cy="20.5" rx="3.4" ry="4.8" transform="rotate(-18 10.5 20.5)" stroke="#ffffff" strokeWidth="2.4" />
    <ellipse cx="19" cy="12.2" rx="3.5" ry="5" transform="rotate(-8 19 12.2)" stroke="#ffffff" strokeWidth="2.4" />
    <ellipse cx="29" cy="12.2" rx="3.5" ry="5" transform="rotate(8 29 12.2)" stroke="#ffffff" strokeWidth="2.4" />
    <ellipse cx="37.5" cy="20.5" rx="3.4" ry="4.8" transform="rotate(18 37.5 20.5)" stroke="#ffffff" strokeWidth="2.4" />
    <path d="M24 21.5c-5.8 0-11.5 6.4-11.5 11.8 0 3.6 3.3 5 6.4 4.2 2-.5 3.1-1.1 5.1-1.1s3.1.6 5.1 1.1c3.1.8 6.4-.6 6.4-4.2 0-5.4-5.7-11.8-11.5-11.8z" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M21.8 25.5h4.4v3.4h3.4v4.4h-3.4v3.4h-4.4v-3.4h-3.4v-4.4h3.4v-3.4z" fill="#ff7b00" />
  </svg>
);

const ICONS = {
  paw: PawIcon, pawOutline: PawOutlineIcon, pawPlus: PawPlusIcon, heartPaw: HeartPawIcon, cat: CatIcon, syringe: SyringeIcon,
  stethoscope: StethoscopeIcon, shield: ShieldCheckIcon, users: UsersIcon, usersFilled: UsersFilledIcon, doctor: DoctorIcon, tooth: ToothIcon,
  scissors: ScissorsIcon, cross: CrossIcon, calendar: CalendarIcon, calendarFilled: CalendarFilledIcon, calendarClock: CalendarClockIcon, pin: PinFilledIcon,
  phone: PhoneFilledIcon, mail: MailFilledIcon, stepCalendar: StepCalendarIcon, stepDoctor: StepDoctorIcon, stepPawPlus: StepPawPlusIcon,
} as const;

type IconName = keyof typeof ICONS;
export function NamedIcon({ name, ...props }: IconProps & { name: string }) {
  const Icon = ICONS[name as IconName] ?? PawIcon;
  return <Icon {...props} />;
}
