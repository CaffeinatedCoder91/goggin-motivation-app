import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { loginAction } from "@/lib/actions/auth";

export default function LoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Log in
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Welcome back. Keep going.
        </p>
      </div>

      <AuthForm action={loginAction} submitLabel="Log in" submitPendingLabel="Logging in…" />

      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        No account yet?{" "}
        <Link href="/signup" className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-50">
          Sign up
        </Link>
      </p>
    </main>
  );
}
