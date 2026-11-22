"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BubbleLoader from "@/components/shared/BubbleLoader";

const MIN_VISIBLE_MS = 2000; // loader kom pokkhe koto somoy thakbe

// Link click korle loader dekhay, notun page ashle (minimum somoy por) sore jay
export default function NavLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const startedAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Notun page load hole, minimum somoy pura hoye thakle bondho, na hole baki somoy opekkha
  useEffect(() => {
    if (!loading) return;
    const elapsed = Date.now() - startedAt.current;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
    timer.current = setTimeout(() => setLoading(false), remaining);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Internal link click dhoro
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (
        !href ||
        !href.startsWith("/") ||
        href.startsWith("//") ||
        a.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      )
        return;
      // Same page e click korle loader dekhabe na
      if (href.split("?")[0] === window.location.pathname) return;

      startedAt.current = Date.now();
      setLoading(true);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
  <BubbleLoader />
</div>
  );
}