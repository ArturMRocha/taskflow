"use client";

import { Button } from "@/components/Button";

export default function ErrorPage({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <section role="alert" className="max-w-xl space-y-4">
      <h1 className="text-2xl font-semibold text-slate-950">
        This page could not be loaded
      </h1>
      <p className="text-sm leading-6 text-slate-600">
        Something went wrong while loading TaskFlow. Try again.
      </p>
      <Button onClick={retry}>Try again</Button>
    </section>
  );
}
