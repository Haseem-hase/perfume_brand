"use client";

import { INSTAGRAM_URL } from "@/lib/olourContact";
import HeadingMark from "@/components/ui/HeadingMark";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  validateContactInput,
} from "@/lib/validation/contactEnquiry";
import type {
  ContactApiErrorResponse,
  ContactApiSuccessResponse,
  ContactEnquiryFieldErrors,
} from "@/types/contactEnquiry.types";

const ACCENT = "#8A9F6A";

const SOCIALS = [
  {
    label: "Instagram",
    href: INSTAGRAM_URL,
    icon: (
      <svg
        className="h-5 w-5 sm:h-[22px] sm:w-[22px] fill-current"
        viewBox="0 0 24 24"
        fillRule="evenodd"
        clipRule="evenodd"
        aria-hidden="true"
      >
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm9.5 2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com/",
    icon: (
      <svg
        className="h-5 w-5 sm:h-[22px] sm:w-[22px] fill-current"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/",
    icon: (
      <svg
        className="h-5 w-5 sm:h-[22px] sm:w-[22px] fill-current"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.8a4.83 4.83 0 0 1-1-.11Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: (
      <svg
        className="h-4 w-4 sm:h-[19px] sm:w-[19px] fill-current"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
      </svg>
    ),
  },
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
  website: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};

const DEFAULT_SUCCESS_MESSAGE =
  "Thank you for contacting us! Our team will get back to you soon.";
const DEFAULT_ERROR_MESSAGE =
  "Unable to submit your enquiry. Please try again later.";

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [fieldErrors, setFieldErrors] = useState<ContactEnquiryFieldErrors>(
    {}
  );
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const isSubmittingRef = useRef(false);

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof ContactEnquiryFieldErrors];
        return next;
      });
    }
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setFeedbackMessage("");
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || status === "sending") {
      return;
    }

    const validation = validateContactInput(form);
    if (!validation.valid) {
      setFieldErrors(validation.fieldErrors);
      setFeedbackMessage(validation.error);
      setStatus("error");
      return;
    }

    isSubmittingRef.current = true;
    setFieldErrors({});
    setFeedbackMessage("");
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          website: form.website,
        }),
      });

      let data: ContactApiSuccessResponse | ContactApiErrorResponse | null =
        null;
      try {
        data = (await res.json()) as
          | ContactApiSuccessResponse
          | ContactApiErrorResponse;
      } catch {
        data = null;
      }

      if (!res.ok || !data || !data.success) {
        if (data && !data.success && data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFeedbackMessage(
          data && !data.success && data.error
            ? data.error
            : DEFAULT_ERROR_MESSAGE
        );
        setStatus("error");
        return;
      }

      setStatus("sent");
      setFeedbackMessage(data.message || DEFAULT_SUCCESS_MESSAGE);
      setForm(initialForm);
      setFieldErrors({});
    } catch {
      setFeedbackMessage(DEFAULT_ERROR_MESSAGE);
      setStatus("error");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const fieldClass =
    "peer w-full border-0 border-b border-white/40 bg-transparent pb-3 pt-6 text-base text-white outline-none transition-colors placeholder-transparent focus:border-[#8A9F6A]";
  const labelClass =
    "pointer-events-none absolute left-0 top-0 text-sm text-white/90 transition-all peer-focus:text-[#8A9F6A]";

  return (
    <section className="relative min-h-screen w-full bg-white -mt-11 px-4 sm:px-6 lg:px-12 pt-14 pb-6 sm:pb-10 lg:pb-12 flex flex-col">
      {/* Inner container with rounded corners */}
      <div className="relative w-full flex-1 rounded-2xl sm:rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-[64fr_36fr]">
        {/* LEFT PANEL */}
        <div
          className="relative min-w-0 flex flex-col justify-between gap-6 sm:gap-12 px-5 py-7 sm:px-10 sm:py-10 lg:px-[4.8%] lg:py-[3.5vh]"
          style={{
            background: `linear-gradient(180deg, ${ACCENT} 0%, #b7c4a0 28%, #dcdfe2 52%, #dcdfe2 100%)`,
          }}
        >
          {/* top row */}
          <ScrollReveal className="flex flex-col gap-6 sm:gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xs">
              <div className="flex h-12 w-12 sm:h-[60px] sm:w-[60px] items-center justify-center overflow-hidden">
                <Image
                  src="/assets/logo/logo.png"
                  alt="Olour Logo"
                  width={1254}
                  height={1254}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-4 sm:mt-5 text-lg sm:text-xl leading-snug text-[#0b0f14]">
                Olour Perfume -
                <span className="block text-[#4b5563]">
                  Boutique Fragrance House,
                  <br />
                  14 Rue Saint-Honoré,
                  <br />
                  Paris, France
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <a
                href="mailto:you@example.com"
                className="rounded-md bg-[#0b0f14] px-4 py-3 sm:px-6 sm:py-4 text-xs sm:text-sm text-[#8A9F6A] transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0f14]"
              >
                you@example.com
              </a>
              <Link
                href="#contact-form"
                className="rounded-md bg-[#0b0f14] px-4 py-3 sm:px-6 sm:py-4 text-xs sm:text-sm text-[#8A9F6A] transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0f14]"
              >
                Send Message
              </Link>
            </div>
          </ScrollReveal>

          {/* headline */}
          <ScrollReveal delay={0.08}>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight uppercase leading-[1.05] text-[#0b0f14] lg:text-[clamp(3rem,10vh,6.5rem)] break-words">
              <HeadingMark name="mail" position="start" />
              Every project
              <span className="block text-[#4b5563]">starts with a plan.</span>
            </h1>
          </ScrollReveal>

          {/* socials */}
          <ScrollReveal delay={0.14}>
            <ul className="flex flex-wrap gap-3 sm:gap-4">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-12 w-12 sm:h-[58px] sm:w-[58px] items-center justify-center rounded-full bg-[#0b0f14] text-white shadow-sm ring-1 ring-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#161e27] hover:text-[#8A9F6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0f14]"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        {/* RIGHT PANEL */}
        <div
          id="contact-form"
          className="min-w-0 scroll-mt-14 flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-[7%] lg:py-[3.5vh] bg-[#0b0f14]"
        >
        <ScrollReveal>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase leading-tight text-white lg:text-[clamp(2rem,5.5vh,3.25rem)]">
            <HeadingMark name="quotes" position="start" />
            <span className="text-white/25">What services</span>
            <br />
            we can support
            <br />
            you with?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-5 sm:mt-8 lg:mt-[3.5vh]"
        >
          {/* <fieldset>
            <legend className="mb-4 text-sm text-white">
              I&apos;m interested in
            </legend>
            <div className="flex flex-wrap gap-3">
              {SERVICES.map((service) => {
                const active = selected.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(service)}
                    className={`rounded-md border px-5 py-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A9F6A] ${
                      active
                        ? "border-[#8A9F6A] bg-[#8A9F6A] text-[#0b0f14]"
                        : "border-white/50 text-white hover:border-[#8A9F6A]"
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </fieldset> */}

          <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-5 lg:mt-[2.5vh] lg:space-y-[2vh]">
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={onChange}
              />
            </div>

            <div className="relative">
              <input
                id="name"
                name="name"
                type="text"
                required
                minLength={NAME_MIN_LENGTH}
                maxLength={NAME_MAX_LENGTH}
                placeholder="Your Name"
                value={form.name}
                onChange={onChange}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                className={fieldClass}
              />
              <label htmlFor="name" className={labelClass}>
                Your Name
              </label>
              {fieldErrors.name && (
                <p id="name-error" className="mt-1.5 text-xs text-red-400">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="E-mail"
                value={form.email}
                onChange={onChange}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                className={fieldClass}
              />
              <label htmlFor="email" className={labelClass}>
                E-mail
              </label>
              {fieldErrors.email && (
                <p id="email-error" className="mt-1.5 text-xs text-red-400">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="relative">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="Phone"
                value={form.phone}
                onChange={onChange}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                className={fieldClass}
              />
              <label htmlFor="phone" className={labelClass}>
                Phone
              </label>
              {fieldErrors.phone && (
                <p id="phone-error" className="mt-1.5 text-xs text-red-400">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                maxLength={MESSAGE_MAX_LENGTH}
                placeholder="Message"
                value={form.message}
                onChange={onChange}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={
                  fieldErrors.message ? "message-error" : undefined
                }
                className={`${fieldClass} resize-none`}
              />
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              {fieldErrors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-red-400">
                  {fieldErrors.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 sm:mt-8 w-full rounded-md bg-[#8A9F6A] py-3.5 sm:py-4 lg:mt-[3vh] text-sm font-medium text-[#0b0f14] transition-opacity hover:opacity-90 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {status === "sending" ? "Sending..." : "Submit"}
          </button>

          <p role="status" aria-live="polite" className="mt-4 min-h-5 text-sm">
            {status === "sent" && (
              <span className="text-[#8A9F6A]">
                {feedbackMessage || DEFAULT_SUCCESS_MESSAGE}
              </span>
            )}
            {status === "error" && (
              <span className="text-red-400">
                {feedbackMessage || DEFAULT_ERROR_MESSAGE}
              </span>
            )}
          </p>
        </form>
        </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
