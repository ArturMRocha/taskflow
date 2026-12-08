"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/empty-state";
import { FormField } from "@/components/FormField";
import { useTaskFlow, type TaskDraft } from "@/components/TaskFlowProvider";
import {
  isTaskStatus,
  TASK_STATUSES,
  TASK_STATUS_LABELS,
} from "@/lib/taskflow";
import type { Task, TaskStatus } from "@/lib/taskflow";

interface TaskBoardProps {
  projectId: string;
}

export function TaskBoard({ projectId }: TaskBoardProps) {
  const { projects, tasks, addTask, updateTask } = useTaskFlow();
  const project = projects.find((item) => item.id === projectId);
  const projectTasks = tasks.filter((task) => task.projectId === projectId);

  const tasksByStatus: Record<TaskStatus, Task[]> = {
    TODO: projectTasks.filter((task) => task.status === "TODO"),
    IN_PROGRESS: projectTasks.filter((task) => task.status === "IN_PROGRESS"),
    COMPLETED: projectTasks.filter((task) => task.status === "COMPLETED"),
  };

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("TODO");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [titleError, setTitleError] = useState("");
  const [notice, setNotice] = useState("");

  function resetForm() {
    setTitle("");
    setDescription("");
    setStatus("TODO");
    setEditingTaskId(null);
    setTitleError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError("Enter a task title.");
      setNotice("");
      return;
    }

    const taskDraft: TaskDraft = {
      projectId,
      title: title.trim(),
      description: description.trim() || null,
      status,
    };

    if (editingTaskId) {
      updateTask(editingTaskId, taskDraft);
      setNotice("Task updated for this browser session.");
    } else {
      addTask(taskDraft);
      setNotice("Task added for this browser session.");
    }

    resetForm();
  }

  function beginEdit(task: Task) {
    setTitle(task.title);
    setDescription(task.description ?? "");
    setStatus(task.status);
    setEditingTaskId(task.id);
    setTitleError("");
    setNotice("");
  }

  function changeTaskStatus(task: Task, nextStatus: string) {
    if (isTaskStatus(nextStatus)) {
      updateTask(task.id, {
        title: task.title,
        description: task.description,
        status: nextStatus,
      });
    }
  }

  if (!project) {
    return (
      <div className="space-y-4">
        <EmptyState
          title="Project not available"
          message="Project data is held only for the current browser session and is not connected to storage yet."
        />
        <Link
          href="/projects"
          className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <Link
            href="/projects"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            Projects
          </Link>
          <h1 className="text-3xl font-semibold text-slate-950">
            {project.title}
          </h1>
          <p className="max-w-3xl text-sm leading-6 text-slate-600">
            {project.description}
          </p>
        </div>
        <span className="text-sm text-slate-600">
          {projectTasks.length} {projectTasks.length === 1 ? "task" : "tasks"}
        </span>
      </header>

      <section aria-labelledby="task-board-heading" className="space-y-4">
        <div>
          <h2
            id="task-board-heading"
            className="text-xl font-semibold text-slate-950"
          >
            Task board
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Updates are temporary; task storage and project membership are not
            connected.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {TASK_STATUSES.map((columnStatus) => {
            const columnTasks = tasksByStatus[columnStatus];

            return (
              <section
                key={columnStatus}
                aria-labelledby={`column-${columnStatus}`}
                className="min-w-0 border-t-2 border-slate-300 pt-3"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3
                    id={`column-${columnStatus}`}
                    className="font-semibold text-slate-950"
                  >
                    {TASK_STATUS_LABELS[columnStatus]}
                  </h3>
                  <span className="text-sm text-slate-600">
                    {columnTasks.length}
                  </span>
                </div>

                {columnTasks.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-300 px-3 py-4 text-sm text-slate-600">
                    No tasks
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {columnTasks.map((task) => (
                      <li
                        key={task.id}
                        className="space-y-3 rounded-lg border border-slate-200 bg-white p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="break-words font-medium text-slate-950">
                              {task.title}
                            </h4>
                            {task.description ? (
                              <p className="mt-1 break-words text-sm leading-5 text-slate-600">
                                {task.description}
                              </p>
                            ) : null}
                          </div>
                          <Badge status={task.status} />
                        </div>

                        <p className="text-xs text-slate-600">
                          Assignee: {task.assigneeId ?? "Unassigned"}
                        </p>

                        <div className="space-y-2">
                          <label
                            htmlFor={`status-${task.id}`}
                            className="block text-xs font-medium text-slate-700"
                          >
                            Status
                          </label>
                          <select
                            id={`status-${task.id}`}
                            value={task.status}
                            onChange={(event) =>
                              changeTaskStatus(task, event.currentTarget.value)
                            }
                            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                          >
                            {TASK_STATUSES.map((option) => (
                              <option key={option} value={option}>
                                {TASK_STATUS_LABELS[option]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <Button
                          type="button"
                          variant="secondary"
                          className="min-h-9 px-3 py-1 text-xs"
                          onClick={() => beginEdit(task)}
                        >
                          Edit task
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="task-form-heading"
        className="max-w-2xl space-y-4"
      >
        <div>
          <h2
            id="task-form-heading"
            className="text-xl font-semibold text-slate-950"
          >
            {editingTaskId ? "Edit task" : "Create a task"}
          </h2>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <FormField
            id="task-title"
            name="title"
            label="Title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (titleError) setTitleError("");
            }}
            error={titleError}
            required
          />

          <div className="space-y-2">
            <label
              htmlFor="task-description"
              className="block text-sm font-medium text-slate-900"
            >
              Description (optional)
            </label>
            <textarea
              id="task-description"
              name="description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="task-status"
              className="block text-sm font-medium text-slate-900"
            >
              Status
            </label>
            <select
              id="task-status"
              name="status"
              value={status}
              onChange={(event) => {
                if (isTaskStatus(event.currentTarget.value)) {
                  setStatus(event.currentTarget.value);
                }
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            >
              {TASK_STATUSES.map((option) => (
                <option key={option} value={option}>
                  {TASK_STATUS_LABELS[option]}
                </option>
              ))}
            </select>
          </div>

          <p aria-live="polite" className="min-h-5 text-sm text-emerald-800">
            {notice}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              {editingTaskId ? "Save changes" : "Create task"}
            </Button>
            {editingTaskId ? (
              <Button type="button" variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            ) : null}
          </div>
        </form>
      </section>
    </div>
  );
}
