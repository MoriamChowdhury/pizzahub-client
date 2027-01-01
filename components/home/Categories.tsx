
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Pizza,
  Leaf,
  Drumstick,
  Sparkles,
  Sandwich,
  CupSoda,
  RotateCw,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { CATEGORIES } from "@/lib/constants";

const icons = [Pizza, Leaf, Drumstick, Sparkles, Sandwich, CupSoda];

const categoryImages = [
  "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
];

const categoryNotes = [
  "Timeless margherita, pepperoni & artisan crusts.",
  "Fresh garden veggies, herbs & melted mozzarella.",
  "Loaded smoky meats, spicy sausage & bold flavors.",
  "Chef-crafted pairings, truffle notes & limited bakes.",
  "Garlic knots, wings & crispy oven-baked starters.",
  "Chilled sodas, craft drinks & sweet finishers.",
];

const restTilts = [-0.6, 0.35, -0.45, 0.5, -0.35, 0.6];

export default function Categories() {
  const reduce = useReducedMotion();
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleFlip = (cat: string) => {
    setFlippedMap((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  return (
    <section className="relative overflow-hidden border-t border-[#DED4C4] bg-gradient-to-b from-[#F6F0E6] via-[#F0E7D9] to-[#F6F0E6] pt-16 pb-20 font-sans sm:pt-20 sm:pb-24">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,252,246,0.95)_0%,rgba(214,155,85,0.15)_48%,transparent_75%)] blur-2xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6rem] bottom-[-4rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(198,75,53,0.10)_0%,transparent_70%)] blur-2xl"
      />

      {/* Subtle texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(rgba(92,54,24,0.12) 0.65px, transparent 0.65px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DED4C4] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <SectionHeading
            eyebrow="Signature Menu"
            title="Explore Pizza Categories"
            subtitle="Click any card to inspect details & jump straight to the menu"
          />
        </div>

        <div
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
          style={{ perspective: "1500px" }}
        >
          {CATEGORIES.map((cat, i) => {
            const Icon = icons[i % icons.length];
            const imgSrc = categoryImages[i % categoryImages.length];
            const note = categoryNotes[i % categoryNotes.length];
            const tilt = restTilts[i % restTilts.length];
            const isFlipped = !!flippedMap[cat];

            return (
              <motion.div
                key={cat}
                initial={
                  reduce
                    ? false
                    : {
                        opacity: 0,
                        rotateX: -82,
                        y: -18,
                        rotateZ: tilt * 2.4,
                      }
                }
                whileInView={
                  reduce
                    ? undefined
                    : {
                        opacity: 1,
                        rotateX: 0,
                        y: 0,
                        rotateZ: tilt,
                      }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduce || isFlipped
                    ? undefined
                    : {
                        y: -7,
                        rotateZ: 0,
                        transition: { duration: 0.22, ease: "easeOut" },
                      }
                }
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                className="h-full"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  onClick={() => toggleFlip(cat)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFlip(cat);
                    }
                  }}
                  className="group relative h-full min-h-[250px] cursor-pointer select-none [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front */}
                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#DED4C4] bg-[#FFFCF6] text-center shadow-[0_12px_26px_-16px_rgba(41,40,32,0.22)] transition-shadow duration-300 [backface-visibility:hidden] group-hover:border-[#C64B35]/40 group-hover:shadow-[0_22px_38px_-18px_rgba(198,75,53,0.20)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-transparent via-white to-transparent opacity-75"
                    />

                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8DDCA]">
                      <img
                        src={imgSrc}
                        alt={cat}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80";
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-center gap-2.5 px-3 py-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6E9E2] text-[#C64B35] ring-1 ring-[#C64B35]/15">
                        <Icon className="h-5 w-5" />
                      </span>

                      <span className="font-serif text-sm font-bold leading-snug tracking-[-0.015em] text-[#292820]">
                        {cat}
                      </span>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 flex h-full flex-col items-center justify-between rounded-2xl border border-[#484237] bg-gradient-to-b from-[#353128] to-[#211F1A] p-4 text-center text-[#F5EFE4] shadow-[0_20px_38px_-18px_rgba(41,40,32,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex w-full items-center justify-between text-[10px] tracking-[0.18em] text-[#D6A05C] uppercase">
                      <span>0{i + 1}</span>
                      <span className="inline-flex items-center gap-1 text-[#B2AA9B]">
                        <RotateCw className="h-2.5 w-2.5" />
                        Back
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-base font-bold italic text-[#F0D6B5]">
                        {cat}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#B2AA9B]">
                        {note}
                      </p>
                    </div>

                    <Link
                      href={`/menu?category=${encodeURIComponent(cat)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C64B35] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#A83B2B]"
                    >
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
