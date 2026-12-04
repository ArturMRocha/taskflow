"use client";

import { useSyncExternalStore } from "react";

const subscribeToYear = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => null;

export function SiteFooter() {
  const year = useSyncExternalStore(
    subscribeToYear,
    getCurrentYear,
    getServerYear,
  );

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span className="font-medium text-slate-900">TaskFlow</span>
        <span>© {year ?? ""} TaskFlow</span>
      </div>
    </footer>
  );
}
