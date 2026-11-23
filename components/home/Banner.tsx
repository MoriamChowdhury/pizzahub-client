"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

const images = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg", "/hero-4.jpg"];

const headingWords = ["Hot", "&", "Fresh", "Pizza", "Delivered", "to", "Your", "Door"];

export default function Banner() {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setCurrent((p) => (p + 1) % images.length), 6000);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-neutral-900">
      {/* Background slider */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${images[current]})` }}
          />
        </AnimatePresence>
      </div>

      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20">
        <div className="max-w-2xl text-white">
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground"
          >
            🍕 Pizza Ordering & Delivery
          </motion.span>

          <h1 className="flex flex-wrap gap-x-3 text-4xl font-extrabold leading-tight tracking-tight drop-shadow-md sm:text-5xl lg:text-6xl">
            {headingWords.map((word, i) => (
              <span key={i} className="overflow-hidden pb-1">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: "easeOut" }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 drop-shadow"
          >
            Discover local pizza shops, browse mouth-watering menus and order
            your favorite pizza in just a few clicks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-8"
          >
            <motion.div
              className="inline-block"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/menu">Explore Pizza Menu</Link>
              </Button>
            </motion.div>
          </motion.div>

          <div className="mt-8 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Show image ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  current === i ? "w-8 bg-white" : "w-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}