"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";

const ACCENT = "#8A9F6A";

const SERVICES = [
  "Website",
  "Web App",
  "UI/UX Design",
  "API & Backend",
  "Animation & 3D",
  "Other",
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/", icon: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "in" },
  { label: "Instagram", href: "https://instagram.com/", icon: "IG" },
  { label: "X", href: "https://x.com/", icon: "X" },
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialForm: FormState = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [selected, setSelected] = useState<string[]>([]);
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const toggleService = (service: string) =>
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // TODO: point this at your own endpoint (e.g. app/api/contact/route.ts)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, services: selected }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(initialForm);
      setSelected([]);
    } catch {
      setStatus("error");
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
          <div className="flex flex-col gap-6 sm:gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xs">
              <div className="flex h-12 w-12 sm:h-[60px] sm:w-[60px] items-center justify-center overflow-hidden rounded-full bg-white text-base sm:text-lg font-semibold text-[#0b0f14]">
                {/* swap for <Image src="/me.jpg" ... /> */}
                HK
              </div>
              <p className="mt-4 sm:mt-5 text-lg sm:text-xl leading-snug text-[#0b0f14]">
                Haseem -
                <span className="block text-[#4b5563]">
                  Full Stack Developer,
                  <br />
                  can guide your project&apos;s
                  <br />
                  initial steps.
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
          </div>

          {/* headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight uppercase leading-[1.05] text-[#0b0f14] lg:text-[clamp(3rem,10vh,6.5rem)] break-words">
            Every project
            <span className="block text-[#4b5563]">starts with a plan.</span>
          </h1>

          {/* socials */}
          <ul className="flex flex-wrap gap-3 sm:gap-4">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-12 w-12 sm:h-[58px] sm:w-[58px] items-center justify-center rounded-full bg-[#0b0f14] text-sm sm:text-base font-bold text-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0f14]"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT PANEL */}
        <div
          id="contact-form"
          className="min-w-0 scroll-mt-14 flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-[7%] lg:py-[3.5vh] bg-[#0b0f14]"
        >
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase leading-tight text-white lg:text-[clamp(2rem,5.5vh,3.25rem)]">
          <span className="text-white/25">What services</span>
          <br />
          we can support
          <br />
          you with?
        </h2>

        <form onSubmit={onSubmit} className="mt-5 sm:mt-8 lg:mt-[3.5vh]">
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
            <div className="relative">
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={onChange}
                className={fieldClass}
              />
              <label htmlFor="name" className={labelClass}>
                Your Name
              </label>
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
                className={fieldClass}
              />
              <label htmlFor="email" className={labelClass}>
                E-mail
              </label>
            </div>

            <div className="relative">
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone"
                value={form.phone}
                onChange={onChange}
                className={fieldClass}
              />
              <label htmlFor="phone" className={labelClass}>
                Phone
              </label>
            </div>

            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                placeholder="Message"
                value={form.message}
                onChange={onChange}
                className={`${fieldClass} resize-none`}
              />
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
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
                Message sent. I&apos;ll get back to you soon.
              </span>
            )}
            {status === "error" && (
              <span className="text-red-400">
                Something went wrong. Please try again or email me directly.
              </span>
            )}
          </p>
        </form>
        </div>
      </div>
    </section>
  );
}
