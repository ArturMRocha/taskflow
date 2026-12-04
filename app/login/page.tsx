import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to access your TaskFlow projects.",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Sign in
        </h1>
        <p className="text-base leading-7 text-slate-600">
          Enter your credentials to continue to TaskFlow.
        </p>
      </header>
      <LoginForm />
      <p className="text-sm text-slate-600">
        New to TaskFlow?{" "}
        <Link
          href="/register"
          className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
