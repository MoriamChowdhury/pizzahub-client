import Link from "next/link";
import { Pizza } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-red-600 to-red-900 text-white shadow-[0_8px_18px_-6px_rgba(220,38,38,0.65)] ring-2 ring-white/70 transition-transform duration-200 group-hover:scale-105">
        <Pizza className="h-5 w-5" />
      </span>
      <span
        className={`font-serif text-[1.42rem] font-bold tracking-[-0.02em] ${
          light ? "text-white" : "text-red-600"
        }`}
      >
        PizzaHub
      </span>
    </Link>
  );
}