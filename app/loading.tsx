export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="space-y-6">
      <p className="text-sm font-medium text-slate-600">Loading page...</p>
      <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
      <div className="h-24 animate-pulse rounded-lg bg-slate-100" />
    </div>
  );
}
