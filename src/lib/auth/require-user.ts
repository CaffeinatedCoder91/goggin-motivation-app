import "server-only";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/current-user";
import type { SafeUser } from "@/lib/auth/session";

// Deliberately not exported from a "use server" module — a plain function
// here can't be registered as a client-invokable Server Action.
export async function requireUser(): Promise<SafeUser> {
  const { user } = await getCurrentSession();
  if (!user) {
    redirect("/login");
  }
  return user;
}
