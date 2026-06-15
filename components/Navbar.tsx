"use client";

import { motion } from "framer-motion";
import PrimaryButton from "./PrimaryButton";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#study-tracks" },
  { label: "Pricing", href: "#pricing" },
  { label: "Courses", href: "#video-reveal" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -22, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <div className="mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center justify-between gap-2 rounded-full border border-slate-200/80 bg-white/80 px-2 py-2 shadow-xl shadow-slate-200/50 backdrop-blur-xl sm:gap-3 sm:px-3 sm:py-2.5">
        <a href="#" className="flex items-center gap-2 pl-1 sm:pl-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-velvet text-sm font-black text-white sm:h-9 sm:w-9">
            E
          </div>
          <span className="font-display text-base font-bold tracking-tight text-velvet sm:text-lg">
            EduYatra
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm font-bold text-velvet transition-colors hover:bg-slate-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href="#"
            className="hidden rounded-full px-3 py-1.5 text-sm font-bold text-velvet transition-colors hover:bg-slate-100 sm:inline"
          >
            Sign in
          </a>
          <PrimaryButton href="#pricing" className="!px-4 !py-2 !text-sm">
            Try Now
          </PrimaryButton>
        </div>
      </div>
    </motion.header>
  );
}
