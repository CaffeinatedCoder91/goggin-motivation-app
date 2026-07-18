import { requireUser } from "@/lib/auth/require-user";
import { logoutAction } from "@/lib/actions/auth";

// Placeholder protected route for Stage 3 (Auth). The real dashboard —
// streaks, week progress, quick-stat cards — is built in Stage 4+.
export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        You&apos;re in, {user.email}
      </h1>
      <p className="max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
        This is a placeholder for the real dashboard, which lands in a later stage.
      </p>
      <form action={logoutAction}>
        <button
          type="submit"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800 dark:focus-visible:outline-zinc-50"
        >
          Log out
        </button>
      </form>
    </main>
  );
}
