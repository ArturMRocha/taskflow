import type { Metadata } from "next";
import { DashboardOverview } from "@/components/DashboardOverview";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "View TaskFlow project summaries and task progress.",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Dashboard
        </h1>
        <p className="max-w-3xl text-base leading-7 text-slate-600">
          Review project progress and task status.
        </p>
      </header>
      <DashboardOverview />
    </div>
  );
}
