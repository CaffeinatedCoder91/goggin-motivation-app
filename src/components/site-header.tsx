import Link from "next/link";
import { getCurrentSession } from "@/lib/auth/current-user";
import { logoutAction } from "@/lib/actions/auth";
import { getTheme } from "@/lib/theme";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/mobile-nav";

export async function SiteHeader() {
  const [{ user }, theme] = await Promise.all([getCurrentSession(), getTheme()]);

  const links = user
    ? [{ href: "/dashboard", label: "Dashboard" }]
    : [
        { href: "/login", label: "Log in" },
        { href: "/signup", label: "Sign up" },
      ];

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          10-Week Challenge
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-4 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <form action={logoutAction}>
              <button
                type="submit"
                className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              >
                Log out
              </button>
            </form>
          )}
          <ThemeToggle initialTheme={theme} />
        </nav>

        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle initialTheme={theme} />
          <MobileNav links={links}>
            {user && (
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Log out
                </button>
              </form>
            )}
          </MobileNav>
        </div>
      </div>
    </header>
  );
}
