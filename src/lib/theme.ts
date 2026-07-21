import { cookies } from "next/headers";
import { THEME_COOKIE_NAME, type Theme } from "@/lib/theme-config";

// Dark is the app's default (SPEC.md §3) — it doesn't follow the OS
// preference, only an explicit toggle, so an unset cookie means "dark".
export async function getTheme(): Promise<Theme> {
  const cookieStore = await cookies();
  return cookieStore.get(THEME_COOKIE_NAME)?.value === "light" ? "light" : "dark";
}
