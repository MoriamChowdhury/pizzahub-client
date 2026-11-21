import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type Role = "customer" | "vendor" | "admin";

async function getSessionSafe() {
  const h = await headers();
  try {
    return await auth.api.getSession({ headers: h });
  } catch {
    // ekbar retry
    return await auth.api.getSession({ headers: h });
  }
}

export async function requireRole(roles: Role[] = []) {
  const session = await getSessionSafe();
  if (!session) redirect("/sign-in");

  const user = session.user as any;
  if (user.isBlocked) redirect("/blocked");
  if (roles.length && !roles.includes(user.role)) redirect("/dashboard");

  return session;
}

export async function requireLogin(redirectTo: string) {
  const session = await getSessionSafe();
  if (!session) redirect(`/sign-in?redirect=${encodeURIComponent(redirectTo)}`);
  if ((session.user as any).isBlocked) redirect("/blocked");
  return session;
}