import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        10-Week Challenge Tracker
      </h1>
      <p className="max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
        Scaffold running. The dashboard, plan, and check-in screens land in
        later stages.
      </p>
      <div className="flex gap-4 text-sm font-medium">
        <Link href="/login" className="text-zinc-900 underline underline-offset-2 dark:text-zinc-50">
          Log in
        </Link>
        <Link href="/signup" className="text-zinc-900 underline underline-offset-2 dark:text-zinc-50">
          Sign up
        </Link>
      </div>
    </main>
  );
}
