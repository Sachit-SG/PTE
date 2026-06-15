"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { cn } from "@/lib/utils";
import { CheckIcon } from "./Icons";

type BillingPeriod = "monthly" | "yearly";

type Plan = {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description:
      "Explore EduYatra without spending a rupee by sampling fractional task metrics that break each exam skill into measurable slices, paired with a basic band predictor that sketches your trajectory before you commit to a paid tier.",
    features: [
      "Fractional task metrics across core modules",
      "Basic band predictor dashboard",
      "Inline quick-test sandbox",
      "Global college browsing at no cost",
    ],
    cta: "Start for free",
  },
  {
    name: "Rural",
    monthlyPrice: 500,
    yearlyPrice: 5000,
    description:
      "Built for accessibility outside the Kathmandu valley, Rural delivers sentence-level rewrite highlights that show exactly where phrasing drifts from examiner expectations, wrapped in mobile-optimized modules that stay usable on 3G connections across districts like Dang and Jumla without draining your data budget.",
    features: [
      "Sentence-level rewrite highlights on every submission",
      "Mobile-optimized modules for low-bandwidth districts",
      "PWA offline question caching",
      "8 writing and 5 speaking evaluations per month",
    ],
    cta: "Choose Rural",
  },
  {
    name: "Premium",
    monthlyPrice: 1000,
    yearlyPrice: 10000,
    popular: true,
    description:
      "Premium unlocks unlimited mock exams drawn from the live prediction pool alongside interactive examiner sessions that extend into an open-ended doubt-clearing period after standard class hours, where students can raise sticking points and discuss issues freely without countdown timers pressuring the conversation.",
    features: [
      "Unlimited mock exams from the prediction pool",
      "Open-ended examiner doubt-clearing sessions",
      "40 writing and 60 speaking evaluations per month",
      "Weekly AI diagnostics and dynamic study calendars",
    ],
    cta: "Start Practicing",
  },
];

const BILLING_OPTIONS: { id: BillingPeriod; label: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export default function Pricing() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <section id="pricing" className="bg-white px-6 py-28 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="flex flex-col items-center font-display text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="bg-[#FFC82D] px-3 pb-1 pt-2.5 leading-[1.2] text-[#0F172A]">
              Pick a plan that grows
            </span>
            <span className="bg-[#FFC82D] px-3 pb-2.5 pt-1 leading-[1.2] text-[#0F172A]">
              with you.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            Settled instantly through Khalti and eSewa in NPR. Switch or cancel
            whenever you like.
          </p>

          <div className="mt-8 flex justify-center">
            <div
              className="inline-flex rounded-full border border-slate-200/80 bg-white p-1 shadow-xl shadow-slate-200/50"
              role="group"
              aria-label="Billing period"
            >
              {BILLING_OPTIONS.map((option) => {
                const active = billing === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setBilling(option.id)}
                    className={cn(
                      "relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/30",
                      active ? "text-[#0F172A]" : "text-slate-600 hover:text-[#0F172A]"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="billing-toggle-pill"
                        className="absolute inset-0 rounded-full bg-[#FFC82D] shadow-yellow-400/30"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    ) : null}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <NumberFlowGroup>
          <div className="mt-16 grid items-start gap-7 md:grid-cols-3">
            {plans.map((plan, i) => {
              const price =
                billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
              const cadence = billing === "monthly" ? "month" : "year";
              const isPopular = plan.popular;

              return (
                <motion.article
                  key={plan.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    type: "spring",
                    stiffness: 160,
                    damping: 20,
                    delay: i * 0.08,
                  }}
                  whileHover={{ y: -8 }}
                  className={cn(
                    "relative flex flex-col rounded-3xl border border-slate-200/60 bg-white p-8 shadow-xl shadow-slate-200/50",
                    isPopular && "md:-mt-5 md:pb-10 ring-2 ring-[#FFC82D]/30"
                  )}
                >
                  {isPopular ? (
                    <span
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#FFC82D] px-5 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F172A] shadow-md shadow-yellow-400/30"
                    >
                      Popular
                    </span>
                  ) : null}

                  <header>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                      {plan.name}
                    </h3>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-display text-5xl font-bold tracking-tight text-[#0F172A]">
                        Rs{" "}
                        <NumberFlow
                          value={price}
                          format={{
                            useGrouping: true,
                            maximumFractionDigits: 0,
                          }}
                        />
                      </span>
                      <span className="text-sm font-medium text-slate-600">
                        / {cadence} (NPR)
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-[1.75] text-slate-600">
                      {plan.description}
                    </p>
                  </header>

                  <ul className="mt-7 flex-1 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm font-medium text-slate-600"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#0F172A]"
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9">
                    <motion.a
                      href="#"
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ y: -2 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                      }}
                      className={cn(
                        "block w-full rounded-full px-7 py-3.5 text-center text-base font-semibold outline-none transition-all focus-visible:ring-4",
                        isPopular
                          ? "bg-[#FFC82D] text-[#0F172A] shadow-brand-yellow hover:brightness-105 focus-visible:ring-yellow-400/30"
                          : "bg-[#0F172A] text-white hover:brightness-110 focus-visible:ring-[#0F172A]/25"
                      )}
                      aria-label={
                        isPopular
                          ? "Start Practicing with Premium"
                          : `${plan.cta} — ${plan.name}`
                      }
                    >
                      {plan.cta}
                    </motion.a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </NumberFlowGroup>

        <p className="mt-12 text-center text-sm font-medium text-slate-600">
          Hard caps protect margins {"\u00B7"} Settled via Khalti &amp; eSewa in
          NPR {"\u00B7"} Cancel anytime
        </p>
      </div>
    </section>
  );
}
