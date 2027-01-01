"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig, motion } from "motion/react";
import { toast } from "sonner";
import { Menu, LogOut, LayoutDashboard, UserCog, ChevronDown, Home, UtensilsCrossed, ClipboardList, Users } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import Logo from "@/components/shared/Logo";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const roleLink: Record<string, { label: string; href: string }> = {
  vendor: { label: "My Menu Items", href: "/dashboard/vendor/menu-items" },
  customer: { label: "My Orders", href: "/dashboard/customer/orders" },
  admin: { label: "Manage Users", href: "/dashboard/admin/users" },
};

const linkIcon: Record<string, typeof Home> = {
  "/": Home,
  "/menu": UtensilsCrossed,
  "/dashboard": LayoutDashboard,
  "/dashboard/vendor/menu-items": ClipboardList,
  "/dashboard/customer/orders": ClipboardList,
  "/dashboard/admin/users": Users,
};

const primaryButton =
  "h-10 rounded-full bg-gradient-to-b from-red-600 to-red-800 px-6 text-[15px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(185,28,28,0.7)] transition hover:-translate-y-0.5 hover:brightness-110";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "Browse Menu", href: "/menu" },
    ...(user ? [{ label: "Dashboard", href: "/dashboard" }, roleLink[user.role as string]] : []),
  ].filter(Boolean) as { label: string; href: string }[];

  // Sobcheye lomba match-ta active, jate ekshathe duita link active na hoy
  const activeHref = links
    .filter((l) =>
      l.href === "/" ? pathname === "/" : pathname === l.href || pathname.startsWith(`${l.href}/`)
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  async function handleLogout() {
    await signOut();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={`mx-auto flex items-center justify-between gap-3 rounded-full border pl-5 pr-2.5 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "h-16 max-w-6xl border-amber-800/20 bg-[#fffaf2]/85 shadow-[0_18px_40px_-20px_rgba(120,40,20,0.5)] dark:border-amber-200/15 dark:bg-stone-900/85"
              : "h-[4.5rem] max-w-7xl border-amber-800/10 bg-[#fffaf2] shadow-[0_8px_24px_-18px_rgba(120,40,20,0.35)] dark:border-white/10 dark:bg-stone-900"
          }`}
        >
          <div className="shrink-0 transition-transform hover:scale-[1.03] [&_span:last-child]:font-serif [&_span:last-child]:text-[1.65rem] [&_span:last-child]:font-extrabold [&_span:last-child]:tracking-[-0.02em]">
            <Logo />
          </div>

          <motion.nav
            layoutRoot
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {links.map((l) => {
              const active = l.href === activeHref;
              const Icon = linkIcon[l.href];
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-bold transition-colors lg:px-4 ${
                    active
                      ? "text-white dark:text-stone-950"
                      : "text-stone-700 hover:bg-amber-100/70 hover:text-red-800 dark:text-stone-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-red-600 to-red-800 shadow-md dark:from-amber-200 dark:to-amber-400"
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        className="hidden h-4 w-4 transition-transform group-hover:-rotate-12 group-hover:scale-110 lg:block"
                      />
                    )}
                    {l.label}
                  </span>
                </Link>
              );
            })}
          </motion.nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeToggle />

            {isPending ? (
              <Skeleton className="h-10 w-24 rounded-full" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="group flex items-center gap-2 rounded-full border border-amber-900/10 bg-white/70 p-1 outline-none hover:border-red-700/30 focus-visible:ring-2 focus-visible:ring-ring sm:pr-3 dark:border-white/10 dark:bg-white/5">
                  <Avatar className="h-8 w-8 ring-2 ring-amber-400/70">
                    <AvatarImage src={user.image || undefined} alt={user.name} />
                    <AvatarFallback className="bg-red-700 text-sm font-bold text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-[100px] truncate text-sm font-bold text-stone-900 sm:inline dark:text-stone-100">
                    {user.name?.split(" ")[0]}
                  </span>
                  <ChevronDown className="hidden h-4 w-4 text-stone-500 transition-transform group-data-[state=open]:rotate-180 sm:block" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 rounded-2xl p-2">
                  <DropdownMenuLabel>
                    <p className="truncate text-sm font-bold">{user.name}</p>
                    <p className="truncate text-xs font-medium text-muted-foreground">{user.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer rounded-lg py-2 font-semibold">
                      <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="cursor-pointer rounded-lg py-2 font-semibold">
                      <UserCog className="mr-2 h-4 w-4" /> Profile Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer rounded-lg py-2 font-bold text-red-600 focus:bg-red-50 focus:text-red-700 dark:focus:bg-red-950/40"
                  >
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden items-center gap-2 md:flex">
                <Link
                  href="/sign-in"
                  className="whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-bold text-stone-900 transition-colors hover:bg-amber-100/70 hover:text-red-800 dark:text-stone-100 dark:hover:bg-white/10"
                >
                  Sign In
                </Link>
                <Button asChild className={primaryButton}>
                  <Link href="/sign-up">Sign Up</Link>
                </Button>
              </div>
            )}

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full border-amber-900/15 md:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-[#faf7f2] dark:bg-stone-950">
                <SheetHeader>
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1.5 px-4">
                  {links.map((l) => (
                    <SheetClose asChild key={l.href}>
                      <Link
                        href={l.href}
                        className={`rounded-xl px-4 py-3 text-[15px] font-bold transition-colors ${
                          l.href === activeHref
                            ? "bg-red-700 text-white"
                            : "hover:bg-amber-100/70 dark:hover:bg-white/10"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </SheetClose>
                  ))}
                  {!user && !isPending && (
                    <div className="mt-4 flex flex-col gap-2">
                      <SheetClose asChild>
                        <Button variant="outline" asChild className="h-10 rounded-full text-[15px] font-bold">
                          <Link href="/sign-in">Sign In</Link>
                        </Button>
                      </SheetClose>
                      <SheetClose asChild>
                        <Button asChild className={primaryButton}>
                          <Link href="/sign-up">Sign Up</Link>
                        </Button>
                      </SheetClose>
                    </div>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}