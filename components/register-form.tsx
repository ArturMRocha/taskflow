"use client";

import { useActionState } from "react";
import { register, type RegisterState } from "@/lib/auth-actions";

const initialState: RegisterState = {};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, initialState);

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="register-name"
          className="block text-sm font-medium text-slate-900"
        >
          Name
        </label>
        <input
          id="register-name"
          name="name"
          type="text"
          autoComplete="name"
          minLength={2}
          required
          aria-invalid={state.errors?.name ? true : undefined}
          aria-describedby={
            state.errors?.name ? "register-name-error" : undefined
          }
          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        />
        {state.errors?.name?.[0] ? (
          <p id="register-name-error" className="text-sm text-red-700">
            {state.errors.name[0]}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label
          htmlFor="register-email"
          className="block text-sm font-medium text-slate-900"
        >
          Email
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={state.errors?.email ? true : undefined}
          aria-describedby={
            state.errors?.email ? "register-email-error" : undefined
          }
          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        />
        {state.errors?.email?.[0] ? (
          <p id="register-email-error" className="text-sm text-red-700">
            {state.errors.email[0]}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label
          htmlFor="register-password"
          className="block text-sm font-medium text-slate-900"
        >
          Password
        </label>
        <input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          aria-invalid={state.errors?.password ? true : undefined}
          aria-describedby={
            state.errors?.password ? "register-password-error" : undefined
          }
          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        />
        {state.errors?.password?.[0] ? (
          <p id="register-password-error" className="text-sm text-red-700">
            {state.errors.password[0]}
          </p>
        ) : null}
      </div>
      <p
        aria-live="polite"
        aria-atomic="true"
        className="min-h-5 text-sm text-red-700"
      >
        {state.message}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-10 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
