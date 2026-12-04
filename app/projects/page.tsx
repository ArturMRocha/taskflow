import type { Metadata } from "next";
import { ProjectsWorkspace } from "@/components/ProjectsWorkspace";

export const metadata: Metadata = {
  title: "Projects",
  description: "Create and manage TaskFlow projects.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Projects
        </h1>
        <p className="max-w-3xl text-base leading-7 text-slate-600">
          Create a project and open it to manage its tasks.
        </p>
      </header>
      <ProjectsWorkspace />
    </div>
  );
}
