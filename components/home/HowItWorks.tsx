"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Search, ShoppingBag, ChefHat, Pizza, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    icon: Search,
    title: "Browse the Menu",
    text: "Search and filter pizzas by category and location.",
    color: "#C64B35",
  },
  {
    icon: ShoppingBag,
    title: "Place Your Order",
    text: "Pick a delivery date, add your address and special notes.",
    color: "#B77A2E",
  },
  {
    icon: ChefHat,
    title: "Restaurant Confirms",
    text: "The restaurant accepts your order and starts preparing.",
    color: "#66764A",
  },
  {
    icon: Pizza,
    title: "Enjoy Your Pizza",
    text: "Track your order status and enjoy hot, fresh pizza.",
    color: "#783D24",
  },
];

const DURATION = 0.55;
const GAP = 0.14;

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: "some" });

  return (
    <section className="relative z-10 -mt-12 bg-gradient-to-b from-[#E8DDCA] via-[#F0E7D9] to-[#F6F0E6] py-20 font-sans sm:-mt-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How PizzaHub Works"
          subtitle="Four simple steps to your next meal"
        />

        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon;

            return (
              // Baire: ekta ekta kore asar animation
              <motion.div
                key={s.title}
                initial={
                  reduce
                    ? false
                    : { opacity: 0, x: i === 0 ? 0 : -140, scale: i === 0 ? 0.96 : 0.98 }
                }
                animate={reduce || inView ? { opacity: 1, x: 0, scale: 1 } : undefined}
                transition={{
                  duration: DURATION,
                  delay: i * (DURATION + GAP),
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ zIndex: steps.length - i }}
                className="relative"
              >
                {/* Porer step-er arrow (shudhu desktop) */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-[30px] top-[76px] z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-[#D8C9B0] bg-[#FFFCF6] text-[#A07A50] shadow-sm lg:flex"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </span>
                )}

                {/* Vitore: ticket card o hover */}
                <article
                  style={{ "--c": s.color } as CSSProperties}
                  className="group flex h-full flex-col rounded-3xl border border-[#DED4C4] bg-[#FFFCF6] text-center shadow-[0_16px_34px_-22px_rgba(70,45,20,0.4)] transition duration-300 hover:-translate-y-2 hover:border-[var(--c)] hover:shadow-[0_26px_44px_-22px_var(--c)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  {/* Upore: number o icon */}
                  <div className="relative overflow-hidden rounded-t-3xl px-6 pb-6 pt-8">
                    <span
                      aria-hidden="true"
                      className="absolute -top-4 right-3 font-serif text-8xl font-black text-[var(--c)] opacity-[0.09] transition-opacity group-hover:opacity-20"
                    >
                      {i + 1}
                    </span>
                    <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--c)] text-white ring-[6px] ring-[#F3E9D8] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Ticket-er chera dag */}
                  <div aria-hidden="true" className="relative">
                    <span className="absolute -left-[11px] -top-2.5 h-5 w-5 rounded-full bg-[#EEE4D4]" />
                    <span className="absolute -right-[11px] -top-2.5 h-5 w-5 rounded-full bg-[#EEE4D4]" />
                    <div className="mx-5 border-t-2 border-dashed border-[#DED0B8]" />
                  </div>

                  {/* Niche: text */}
                  <div className="flex flex-1 flex-col items-center px-6 pb-7 pt-5">
                    <span className="rounded-full border border-[var(--c)] px-3 py-0.5 text-xs font-bold text-[var(--c)]">
                      Step {i + 1}
                    </span>
                    <h3 className="font-heading mt-3 text-xl font-bold text-[#3B2A1E]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#6F685C]">{s.text}</p>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}