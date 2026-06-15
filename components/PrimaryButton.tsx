"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type PrimaryButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  "aria-label"?: string;
};

/**
 * Signature CTA: brand yellow pill with a gentle hover-lift.
 */
export default function PrimaryButton({
  children,
  href,
  className = "",
  type = "button",
  ...rest
}: PrimaryButtonProps) {
  const classes =
    "group inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC82D] px-7 py-3.5 text-base font-semibold text-[#0F172A] shadow-brand-yellow outline-none transition-all hover:brightness-105 focus-visible:ring-4 focus-visible:ring-yellow-400/30 " +
    className;

  const motionProps = {
    whileTap: { scale: 0.96 },
    whileHover: { y: -3 },
    transition: { type: "spring" as const, stiffness: 320, damping: 22 },
  };

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} className={classes} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}
