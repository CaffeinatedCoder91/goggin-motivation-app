import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { signupAction } from "@/lib/actions/auth";

export default function SignupPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Create your account
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Start your 10-week challenge.
        </p>
      </div>

      <AuthForm action={signupAction} submitLabel="Sign up" submitPendingLabel="Creating account…" />

      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-50">
          Log in
        </Link>
      </p>
    </main>
  );
}
