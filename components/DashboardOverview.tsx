"use client";

import Link from "next/link";
import { Badge } from "@/components/Badge";
import { EmptyState } from "@/components/empty-state";
import { useTaskFlow } from "@/components/TaskFlowProvider";
import { getTaskProgress, TASK_STATUSES } from "@/lib/taskflow";

export function DashboardOverview() {
  const { projects, tasks } = useTaskFlow();
  const assignedTasks = tasks.filter((task) => task.assigneeId !== null);

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="dashboard-projects-heading"
        className="space-y-4"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="dashboard-projects-heading"
              className="text-xl font-semibold text-slate-950"
            >
              Project overview
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Progress is calculated from the task statuses in this session.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            Projects
          </Link>
        </div>

        {projects.length === 0 ? (
          <EmptyState
            title="No projects to summarize"
            message="Create a project to see its task totals and progress here."
          />
        ) : (
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {projects.map((project) => {
              const projectTasks = tasks.filter(
                (task) => task.projectId === project.id,
              );
              const progress = getTaskProgress(projectTasks);
              const tasksByStatus = TASK_STATUSES.map((status) => ({
                status,
                count: projectTasks.filter((task) => task.status === status)
                  .length,
              }));

              return (
                <li key={project.id} className="py-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        href={`/projects/${project.id}`}
                        className="font-semibold text-slate-950 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                      >
                        {project.title}
                      </Link>
                      <p className="mt-1 text-sm text-slate-600">
                        {progress.completed} completed · {progress.incomplete}{" "}
                        incomplete · {progress.total} total
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tasksByStatus.map(({ status, count }) => (
                        <span
                          key={status}
                          className="inline-flex items-center gap-2 text-sm text-slate-700"
                        >
                          <Badge status={status} />
                          <span>{count}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="dashboard-tasks-heading" className="space-y-4">
        <div>
          <h2
            id="dashboard-tasks-heading"
            className="text-xl font-semibold text-slate-950"
          >
            Tasks assigned to you
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Personal task results require the authentication decision and data
            source.
          </p>
        </div>
        {assignedTasks.length === 0 ? (
          <EmptyState
            title="No assigned tasks"
            message="Sign-in and task assignments are not connected yet."
          />
        ) : (
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {assignedTasks.map((task) => (
              <li
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <span className="font-medium text-slate-950">{task.title}</span>
                <Badge status={task.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
