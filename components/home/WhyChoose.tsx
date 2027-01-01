
"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import {
  Truck,
  Store,
  ShieldCheck,
  Wallet,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import SectionHeading from "@/components/shared/SectionHeading";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Choose your delivery date and get fresh pizza right at your door.",
    color: "#C44D32",
    offset: { x: 0, y: -17 },
  },
  {
    icon: Store,
    title: "Local Restaurants",
    text: "Discover verified pizza shops and explore their delicious menus.",
    color: "#A87532",
    offset: { x: 17, y: 0 },
  },
  {
    icon: ShieldCheck,
    title: "Quality Checked",
    text: "Every menu item is reviewed and approved by our admin team.",
    color: "#66834A",
    offset: { x: 0, y: 17 },
  },
  {
    icon: Wallet,
    title: "Easy Ordering",
    text: "Enjoy a simple ordering process with clear status tracking.",
    color: "#98704E",
    offset: { x: -17, y: 0 },
  },
];

export default function WhyChoose() {
  const [active, setActive] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-[#F6EAD8] py-20 sm:py-24">

        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#DDA65C]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#B84A32]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-14 text-center">
            <SectionHeading
              eyebrow="Made with care"
              title="Why Choose PizzaHub?"
              subtitle="A delicious experience, from the first click to the last bite."
            />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Real pizza */}
            <div className="relative mx-auto w-full max-w-[460px]">

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-square"
              >
                <div className="absolute inset-[8%] rounded-full bg-[#8E522C]/15 blur-2xl" />

                <div className="relative h-full w-full">
                  {features.map((feature, i) => {
                    const isActive = active === i;

                    return (
                      <motion.div
                        key={feature.title}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => setActive(i)}
                        animate={{
                          x: isActive ? feature.offset.x : 0,
                          y: isActive ? feature.offset.y : 0,
                          scale: isActive ? 1.025 : 1,
                          rotate: isActive ? 1 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 180,
                          damping: 18,
                        }}
                        className="absolute inset-0 cursor-pointer"
                        style={{
                          clipPath: [
                            "polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%)",
                            "polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)",
                            "polygon(50% 50%, 50% 100%, 0% 100%, 0% 50%)",
                            "polygon(50% 50%, 0% 50%, 0% 0%, 50% 0%)",
                          ][i],
                          zIndex: isActive ? 10 : 1,
                        }}
                      >
                        <Image
src="/pizzahub-pizza.png"                          alt=""
                          fill
                          priority
                          sizes="(max-width: 768px) 90vw, 460px"
                          className="object-contain drop-shadow-[0_12px_12px_rgba(80,40,15,0.15)]"
                        />
                      </motion.div>
                    );
                  })}
                </div>

                <motion.div
                  key={active}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute left-1/2 top-1/2 z-20 flex h-[65px] w-[65px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-[#F6EAD8] bg-[#8D452E] text-white shadow-xl"
                >
                  {(() => {
                    const Icon = features[active].icon;
                    return <Icon size={25} />;
                  })()}
                </motion.div>

              </motion.div>

              <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#98734E]">
                <Sparkles size={14} />
                Made for pizza lovers
                <Sparkles size={14} />
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                const isActive = active === i;

                return (
                  <motion.button
                    key={feature.title}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    whileHover={{ x: 5 }}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#B85A3D]/35 bg-[#FFFCF5] shadow-[0_12px_30px_-16px_rgba(100,50,20,0.3)]"
                        : "border-transparent bg-white/35 hover:bg-white/65"
                    }`}
                    aria-pressed={isActive}
                  >
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300"
                      style={{
                        background: isActive ? feature.color : `${feature.color}15`,
                        color: isActive ? "#fff" : feature.color,
                      }}
                    >
                      <Icon size={22} />
                    </span>

                    <span className="flex-1">
                      <span
                        className="block font-heading text-lg font-bold sm:text-xl"
                        style={{ color: isActive ? feature.color : "#493326" }}
                      >
                        {feature.title}
                      </span>

                      <span className="mt-1 block text-sm leading-7 text-[#786451]">
                        {feature.text}
                      </span>
                    </span>

                    <span
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full transition-all ${
                        isActive ? "scale-125" : "scale-75 opacity-30"
                      }`}
                      style={{ backgroundColor: feature.color }}
                    />
                  </motion.button>
                );
              })}
            </div>

          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
