"use client";

import { useState, type FormEvent, type SVGProps } from "react";
import { ArrowRight } from "lucide-react";

const RINGS = [110, 210, 310, 410, 510, 620, 740, 870, 1010, 1160];

const FOOTER_LINKS = [
  { label: "Courses", href: "#video-reveal" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Us", href: "#about" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedInIcon },
  { label: "WhatsApp", href: "#", Icon: WhatsAppIcon },
];

function FooterPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[3rem]" aria-hidden>
      <div className="absolute inset-0 bg-[#3D348B]" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#3D348B] via-[#4a40a3] to-[#7678ED]/90"
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="footerGlow" cx="50%" cy="12%" r="62%">
            <stop offset="0%" stopColor="#8B82DA" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#3D348B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="footerVignette" cx="50%" cy="38%" r="85%">
            <stop offset="55%" stopColor="#2A2363" stopOpacity="0" />
            <stop offset="100%" stopColor="#241E57" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <rect width="1200" height="720" fill="url(#footerGlow)" />
        <g fill="none" stroke="#FFFFFF">
          {RINGS.map((r, i) => (
            <circle
              key={r}
              cx="600"
              cy="-160"
              r={r}
              strokeWidth={i % 2 === 0 ? 1.4 : 1}
              strokeOpacity={0.1 - i * 0.006}
            />
          ))}
        </g>
        <rect width="1200" height="720" fill="url(#footerVignette)" />
      </svg>
      <div className="absolute left-1/4 top-1/4 h-56 w-96 -translate-x-1/2 rounded-full bg-slateblue/25 blur-3xl" />
      <div className="absolute right-1/4 top-1/3 h-48 w-80 translate-x-1/2 rounded-full bg-[#FFC82D]/10 blur-3xl" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_110%_70%_at_50%_32%,transparent_0%,transparent_48%,rgba(15,23,42,0.22)_82%,rgba(15,23,42,0.38)_100%)]"
      />
    </div>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h2.5l.5-3H13V9c0-.6.4-1 1-1Z" />
    </svg>
  );
}

function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="4" y="9" width="4" height="11" />
      <circle cx="6" cy="6" r="2" />
      <path d="M13 9v11M13 13c0-2.2 1.8-4 4-4s4 1.8 4 4v7" />
    </svg>
  );
}

function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M12 3a8.5 8.5 0 0 0-7.2 13L4 21l4.1-1.1A8.5 8.5 0 1 0 12 3Z" />
      <path d="M9.5 10.5c.4 1.1 1.5 2.6 2.8 3.2 1 .5 1.8.6 2.2.6.3 0 .6-.1.8-.4l.6-.8c.2-.2.2-.5 0-.7l-1.1-1.1c-.2-.2-.5-.2-.7 0l-.8.6c-.1.1-.3.1-.5 0-.6-.3-1.8-1.2-2.2-2.2-.1-.2-.1-.4 0-.5l.6-.8c.2-.2.2-.5 0-.7L9.8 8.6c-.2-.2-.5-.2-.7 0l-.8.6c-.3.2-.4.6-.3 1Z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail("");
  }

  return (
    <footer className="relative z-40 -mt-16 mb-8 px-4">
      <div
        className="relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[3rem] shadow-2xl shadow-indigo-900/20"
      >
        <FooterPattern />

        <div className="relative z-10 px-8 py-20 sm:px-12 sm:py-24 lg:px-16 lg:py-24">
          <div className="grid gap-14 lg:grid-cols-3 lg:gap-10 xl:gap-16">
            {/* Contact & address */}
            <div className="flex flex-col items-start">
              <a
                href="mailto:hello@eduyatra.com"
                className="font-display text-3xl font-bold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
              >
                hello@eduyatra.com
              </a>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-300 sm:text-base">
                Kathmandu, Nepal
                <br />
                Bagmati Province
                <br />
                South Asia
              </p>
            </div>

            {/* Navigation links */}
            <nav className="flex flex-col gap-3 sm:gap-4 lg:items-center" aria-label="Footer navigation">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-display text-3xl font-bold tracking-tight text-white transition-opacity hover:opacity-80 sm:text-4xl"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Newsletter */}
            <div className="flex flex-col">
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Subscribe to the newsletter
              </h3>

              <form onSubmit={handleNewsletterSubmit} className="mt-6">
                <div className="flex items-end gap-3">
                  <label className="sr-only" htmlFor="footer-email">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 border-0 border-b border-white bg-transparent pb-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-white"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFC82D] text-[#0F172A] shadow-brand-yellow transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/30"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={2} />
                  </button>
                </div>
              </form>

              <div className="mt-8 flex items-center gap-5">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="text-white transition-opacity hover:opacity-75"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-white/20 pt-8">
            <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-300 sm:flex-row">
              <p>{"\u00A9"} 2026 EduYatra. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="transition-colors hover:text-white">
                  Privacy Policy
                </a>
                <a href="#" className="transition-colors hover:text-white">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
