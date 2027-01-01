"use client";
import BubbleLoader from "@/components/shared/BubbleLoader";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Lock } from "lucide-react";

const inputClass =
  "h-12 rounded-xl border-amber-900/15 bg-white pl-11 focus-visible:border-red-700 focus-visible:ring-red-700/20 dark:border-white/10 dark:bg-white/5";

const iconClass =
  "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/60 dark:text-amber-200/60";

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  // Open redirect atkate: shudhu "/" diye shuru hoy emon internal path allow
  const rawRedirect = searchParams.get("redirect") || "/dashboard";
  const redirectTo =
    rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/dashboard";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");

    setLoading(true);
    try {
      const { error } = await signIn.email({ email, password });
      if (error) {
        toast.error(error.message || "Invalid email or password");
        return;
      }
      toast.success("Welcome back!");
      router.push(redirectTo);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    await signIn.social({ provider: "google", callbackURL: redirectTo });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6EAD8] px-4 py-10 dark:bg-stone-950">
      <div className="grid w-full max-w-md overflow-hidden rounded-[28px] bg-[#FFFCF6] shadow-[0_30px_70px_-30px_rgba(90,40,20,0.5)] lg:max-w-4xl lg:grid-cols-2 dark:bg-stone-900">
        {/* Pizza panel */}
        <div
          aria-hidden="true"
          className="relative h-44 overflow-hidden bg-gradient-to-br from-[#8F2F22] via-[#6E2A1C] to-[#3F1D12] lg:h-auto"
        >
          <img
            src="/pizzahub-pizza.png"
            alt=""
            className="absolute left-1/2 top-4 w-[340px] max-w-none -translate-x-1/2 drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)] motion-safe:animate-[spin_60s_linear_infinite] lg:-left-40 lg:top-[calc(50%-260px)] lg:w-[520px] lg:translate-x-0"
          />
        </div>

        <Card className="rounded-none border-0 bg-transparent py-10 shadow-none ring-0">
          <CardHeader className="text-center">
            <CardTitle className="font-heading text-3xl font-bold text-[#783D24] dark:text-amber-200">
              Welcome back 🍕
            </CardTitle>
            <CardDescription>Sign in to your PizzaHub account</CardDescription>
          </CardHeader>
          <CardContent className="px-6 sm:px-10">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail aria-hidden="true" className={iconClass} />
                  <Input id="email" name="email" type="email" required className={inputClass} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock aria-hidden="true" className={iconClass} />
                  <Input id="password" name="password" type="password" required className={inputClass} />
                </div>
              </div>
              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-gradient-to-b from-red-600 to-red-800 text-base font-bold text-white shadow-[0_12px_24px_-12px_rgba(185,28,28,0.8)] transition hover:-translate-y-0.5 hover:brightness-110"
                disabled={loading}
              >
                {loading ? <BubbleLoader size={8} className="h-auto" /> : "Sign In"}
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">OR</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <Button
              variant="outline"
              className="h-12 w-full rounded-xl border-amber-900/15 font-semibold hover:bg-amber-50 dark:border-white/10 dark:hover:bg-white/10"
              onClick={handleGoogle}
              disabled={loading}
            >
              Continue with Google
            </Button>

            <p className="mt-6 text-center text-sm">
              New to PizzaHub?{" "}
              <Link
                href={
                  redirectTo !== "/dashboard"
                    ? `/sign-up?redirect=${encodeURIComponent(redirectTo)}`
                    : "/sign-up"
                }
                className="font-bold text-red-700 hover:underline dark:text-amber-300"
              >
                Sign Up
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={null}>
      <SignInForm />
    </Suspense>
  );
}