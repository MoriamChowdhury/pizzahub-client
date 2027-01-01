"use client";
import BubbleLoader from "@/components/shared/BubbleLoader";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp, signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User, Mail, Lock, Store } from "lucide-react";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

const fieldClass =
  "h-12 rounded-xl border-amber-900/15 bg-white focus-visible:border-red-700 focus-visible:ring-red-700/20 dark:border-white/10 dark:bg-white/5";

const iconClass =
  "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/60 dark:text-amber-200/60";

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<"customer" | "vendor">("customer");
  const [imageFile, setImageFile] = useState<File | null>(null);

  async function uploadImage(file: File): Promise<string | undefined> {
    const fd = new FormData();
    fd.append("image", file);
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
      { method: "POST", body: fd }
    );
    const data = await res.json();
    if (!data.success) throw new Error("Image upload failed");
    return data.data.url as string;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const businessName = String(form.get("businessName") || "").trim();

    if (!name) return toast.error("Full name is required");
    if (!passwordRegex.test(password))
      return toast.error(
        "Password must be 6+ characters with one uppercase and one lowercase letter"
      );
    if (role === "vendor" && !businessName)
      return toast.error("Restaurant name is required for vendors");

    setLoading(true);
    try {
      let image: string | undefined;
      if (imageFile) {
        try {
          image = await uploadImage(imageFile);
        } catch {
          toast.error("Image upload failed. Continuing without a profile image.");
        }
      }

      const { error } = await signUp.email({
        name,
        email,
        password,
        image,
        role,
        businessName: role === "vendor" ? businessName : undefined,
      });

      if (error) {
        toast.error(error.message || "Sign up failed");
        return;
      }
      toast.success("Account created successfully!");
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    // Google signup e role: shobsomoy customer. Vendor hole pore profile theke
    await signIn.social({ provider: "google", callbackURL: "/dashboard" });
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
              Join PizzaHub 🍕
            </CardTitle>
            <CardDescription>Create your account to get started</CardDescription>
          </CardHeader>
          <CardContent className="px-6 sm:px-10">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User aria-hidden="true" className={iconClass} />
                  <Input id="name" name="name" placeholder="John Doe" required className={`${fieldClass} pl-11`} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail aria-hidden="true" className={iconClass} />
                  <Input id="email" name="email" type="email" placeholder="you@example.com" required className={`${fieldClass} pl-11`} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock aria-hidden="true" className={iconClass} />
                  <Input id="password" name="password" type="password" required className={`${fieldClass} pl-11`} />
                </div>
                <p className="text-xs text-muted-foreground">
                  Min 6 characters, one uppercase and one lowercase letter
                </p>
              </div>
              <div className="space-y-2">
                <Label>Account Role</Label>
                <Select value={role} onValueChange={(v) => setRole(v as "customer" | "vendor")}>
                  <SelectTrigger className={`${fieldClass} !h-12 w-full px-4`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="vendor">Vendor (Restaurant Owner)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {role === "vendor" && (
                <div className="space-y-2">
                  <Label htmlFor="businessName">Restaurant Name</Label>
                  <div className="relative">
                    <Store aria-hidden="true" className={iconClass} />
                    <Input id="businessName" name="businessName" placeholder="Tony's Pizzeria" className={`${fieldClass} pl-11`} />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="image">Profile Image (optional)</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                  className={`${fieldClass} cursor-pointer border-dashed p-2 file:mr-3 file:h-8 file:rounded-lg file:bg-amber-100 file:px-3 file:font-semibold file:text-amber-900`}
                />
              </div>
              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-gradient-to-b from-red-600 to-red-800 text-base font-bold text-white shadow-[0_12px_24px_-12px_rgba(185,28,28,0.8)] transition hover:-translate-y-0.5 hover:brightness-110"
                disabled={loading}
              >
                {loading ? <BubbleLoader size={8} className="h-auto" /> : "Sign Up"}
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
              Already have an account?{" "}
              <Link href="/sign-in" className="font-bold text-red-700 hover:underline dark:text-amber-300">
                Sign In
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}