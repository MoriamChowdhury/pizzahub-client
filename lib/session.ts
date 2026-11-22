import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getCookieCache } from "better-auth/cookies";
import { auth } from "@/lib/auth";

export type Role = "customer" | "vendor" | "admin";

type SessionLike = { user: Record<string, any> } | null;

// Age cookie theke (DB lage na), na pele DB theke
async function readSession(): Promise<SessionLike> {
  const h = await headers();

  try {
    const cached = await getCookieCache(h);
    if (cached?.user) return cached as SessionLike;
  } catch {}

  try {
    return (await auth.api.getSession({ headers: h })) as SessionLike;
  } catch {
    try {
      return (await auth.api.getSession({ headers: h })) as SessionLike;
    } catch {
      return null;
    }
  }
}

export async function requireRole(roles: Role[] = []) {
  const session = await readSession();
  if (!session) redirect("/sign-in");

  const user = session.user;
  if (user.isBlocked) redirect("/blocked");
  if (roles.length && !roles.includes(user.role)) redirect("/dashboard");

  return session;
}

export async function requireLogin(redirectTo: string) {
  const session = await readSession();
  if (!session) redirect(`/sign-in?redirect=${encodeURIComponent(redirectTo)}`);
  if (session.user.isBlocked) redirect("/blocked");
  return session;
}