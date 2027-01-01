"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

// public folder-e ei name-e 3 ta chobi rakhun
const pizzas = ["/pizzahub-pizza.png", "/pizza-2.png", "/pizza-3.png"];

const headingWords = ["Hot", "&", "Fresh", "Pizza", "Delivered", "to", "Your", "Door"];

// Pizza eto boro hobe je gol kona gulo hero-r baire chole jay
const SIZE = "max(150vw, 150vh)";
const INTRO = 2; // koto second por lekha asbe
const DROP_TIME = 2.8; // ekta pizza pore boro hote koto second
const SLIDE_TIME = 5500; // koto milisecond por porer pizza

export default function Banner() {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setCurrent((p) => (p + 1) % pizzas.length), SLIDE_TIME);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#292820] font-sans sm:min-h-[88vh] lg:min-h-[92vh]">
      {/* Pizza: age upor theke pore, tarpor puro hero-te chhoriye jay */}
      <div className="absolute inset-0">
      <AnimatePresence>
      <motion.img
        key={current}
        src={pizzas[current]}
        alt=""
        aria-hidden="true"
        initial={reduce ? false : { y: "-120vh", scale: 0.28, rotate: -140 }}
        animate={
          reduce
            ? { y: 0, scale: 1, rotate: 0 }
            : {
                y: ["-120vh", "0vh", "-4vh", "0vh", "0vh"],
                scale: [0.28, 0.28, 0.28, 0.28, 1],
                rotate: [-140, 0, 3, 0, 20],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: DROP_TIME, times: [0, 0.32, 0.4, 0.48, 1], ease: "easeInOut" }
        }
        // porer pizza boro na howa porjonto ager-ta niche thake
        exit={{ opacity: 0.99, transition: { duration: DROP_TIME } }}
        className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
        style={{
          width: SIZE,
          height: SIZE,
          marginLeft: `calc(${SIZE} / -2)`,
          marginTop: `calc(${SIZE} / -2)`,
        }}
      />
      </AnimatePresence>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: INTRO }}
        className="absolute inset-0 bg-gradient-to-r from-[#211F1A]/90 via-[#211F1A]/65 to-[#211F1A]/25"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl text-[#FFF9F0]">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: INTRO }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F6F0E6]/20 bg-[#292820]/65 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F6F0E6] backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#D69B55]" />
            Pizza Ordering &amp; Delivery
          </motion.span>

          <h1 className="flex flex-wrap gap-x-3 font-serif text-5xl font-bold leading-[1.05] tracking-tight drop-shadow-[0_6px_28px_rgba(0,0,0,0.4)] sm:text-6xl lg:text-7xl">
            {headingWords.map((word, i) => (
              <span key={i} className="overflow-hidden pb-1">
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: INTRO + 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className={word === "Fresh" ? "inline-block italic text-[#E8B98B]" : "inline-block"}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: INTRO + 0.85 }}
            className="mt-6 max-w-xl text-lg leading-relaxed tracking-[-0.01em] text-[#F6F0E6]/90 drop-shadow sm:text-xl"
          >
            Discover local pizza shops, browse{" "}
            <strong className="font-semibold text-[#E8B98B]">mouth-watering menus</strong> and order
            your favorite pizza in just a few clicks.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: INTRO + 1.05 }}
            className="mt-9"
          >
            <motion.div
              className="group inline-block"
              whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <Button
                asChild
                size="lg"
                className="h-14 rounded-xl border border-white/20 bg-[#C64B35] px-8 text-base font-semibold tracking-[-0.01em] text-white shadow-[0_14px_30px_-10px_rgba(198,75,53,0.65)] hover:bg-[#A83B2B]"
              >
                <Link href="/menu" className="inline-flex items-center gap-2.5">
                  <span>Explore Pizza Menu</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}