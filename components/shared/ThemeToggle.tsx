"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-10 w-10 rounded-xl bg-stone-900/5" />;

  const dark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="h-10 w-10 rounded-xl border-amber-900/15 bg-white/80 text-stone-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-red-500/35 hover:bg-amber-50 hover:text-red-600 dark:border-white/15 dark:bg-stone-900/80 dark:text-amber-100 dark:hover:bg-stone-800"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}