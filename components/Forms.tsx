"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { HOME } from "@/data/data";
import { ArrowRightCircleIcon, CalendarClockIcon, CalendarIcon, CatIcon, ChevronDownIcon, MailIcon, PencilIcon, PhoneIcon, PinIcon, UserIcon } from "@/lib/icons";

const { form } = HOME.contact;

const boxClass = "group relative flex items-center rounded-2xl border-2 border-[#0b5a3a] bg-white transition focus-within:border-[#ff7a00] focus-within:shadow-[0_0_0_4px_rgba(255,122,0,0.15)]";
const inputClass = "h-[46px] w-full bg-transparent pr-3 text-[16px] text-[#1c2b2a] outline-none placeholder:text-[#1c2b2a]";
const iconClass = "grid w-12 shrink-0 place-items-center text-[#0b5a3a] transition duration-300 group-hover:scale-110 group-hover:text-[#ff7a00] group-focus-within:scale-110 group-focus-within:text-[#ff7a00]";

const Field = ({ icon, name, placeholder, type = "text", required = false, autoComplete }: { icon: ReactNode; name: string; placeholder: string; type?: string; required?: boolean; autoComplete?: string }) => (
  <label className={boxClass}>
    <span className={iconClass}>{icon}</span>
    <input name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} aria-label={placeholder} className={inputClass} />
  </label>
);

const Select = ({ icon, name, label, options }: { icon: ReactNode; name: string; label: string; options: string[] }) => (
  <label className={boxClass}>
    <span className={iconClass}>{icon}</span>
    <select name={name} aria-label={label} defaultValue={options[0]} className={`${inputClass} appearance-none pr-9`}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <ChevronDownIcon size={20} strokeWidth={2.2} className="pointer-events-none absolute right-3 text-[#0b5a3a] transition duration-300 group-hover:text-[#ff7a00]" />
  </label>
);

export function BookingForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field icon={<UserIcon size={24} />} name="name" placeholder={form.fields.namePlaceholder} required autoComplete="name" />
      <Field icon={<MailIcon size={24} />} name="email" placeholder={form.fields.emailPlaceholder} type="email" required autoComplete="email" />
      <Field icon={<PhoneIcon size={24} />} name="phone" placeholder={form.fields.phonePlaceholder} type="tel" autoComplete="tel" />
      <Field icon={<PinIcon size={24} />} name="location" placeholder={form.fields.locationPlaceholder} autoComplete="address-level2" />

      <div className="grid gap-4 sm:col-span-2 sm:grid-cols-[1fr_1.1fr_1.2fr]">
        <Select icon={<CatIcon size={24} />} name="pet" label={form.fields.petLabel} options={form.petTypes} />
        <Select icon={<CalendarIcon size={24} />} name="service" label={form.fields.serviceLabel} options={form.serviceTypes} />
        <label className={boxClass}>
          <span className={iconClass}>
            <CalendarClockIcon size={24} />
          </span>
          <input name="when" type="datetime-local" aria-label={form.fields.whenLabel} className={`${inputClass} appearance-none`} />
        </label>
      </div>

      <label className={`${boxClass} items-start sm:col-span-2`}>
        <span className={`${iconClass} pt-3.5`}>
          <PencilIcon size={24} />
        </span>
        <textarea name="message" rows={4} placeholder={form.fields.messagePlaceholder} aria-label={form.fields.messagePlaceholder} className={`${inputClass} h-[120px] resize-none py-3`} />
      </label>

      <div className="sm:col-span-2">
        <span className="relative inline-flex">
          <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#ff7a00]/35 [animation-duration:2.4s]" />
        <button type="submit" className="group relative inline-flex h-[58px] items-center gap-3 rounded-full bg-[#ff7a00] px-9 text-[19px] font-semibold text-white shadow-[0_16px_28px_-12px_rgba(255,122,0,0.9)] transition duration-300 hover:-translate-y-1 hover:bg-[#e86d00]">
          {form.submit}
          <ArrowRightCircleIcon size={30} className="text-white [&>circle]:fill-white [&>path]:stroke-[#ff7a00] transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        </span>
        {sent && (
          <p role="status" className="mt-4 rounded-xl bg-[#e9f4ee] px-4 py-2.5 text-sm font-semibold text-[#0b4f33]">
            {form.success}
          </p>
        )}
      </div>
    </form>
  );
}
