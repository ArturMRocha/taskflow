import type { Metadata } from "next";
import { Suspense } from "react";
import { TaskBoard } from "@/components/TaskBoard";

export const metadata: Metadata = {
  title: "Project tasks",
  description: "View and update project task progress.",
};

async function ProjectContent({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  return <TaskBoard projectId={projectId} />;
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-slate-600">
          Loading project tasks...
        </p>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}
