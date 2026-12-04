"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/empty-state";
import { FormField } from "@/components/FormField";
import { useTaskFlow } from "@/components/TaskFlowProvider";

interface ProjectErrors {
  title?: string;
  description?: string;
}

function formatDueDate(date: Date) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export function ProjectsWorkspace() {
  const { projects, addProject } = useTaskFlow();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState<ProjectErrors>({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: ProjectErrors = {};
    if (!title.trim()) nextErrors.title = "Enter a project title.";
    if (!description.trim()) {
      nextErrors.description = "Enter a project description.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }

    addProject({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate ? new Date(`${dueDate}T12:00:00`) : null,
    });
    setTitle("");
    setDescription("");
    setDueDate("");
    setErrors({});
    setNotice("Project added for this browser session.");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
      <section aria-labelledby="project-list-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="project-list-heading"
              className="text-xl font-semibold text-slate-950"
            >
              Your projects
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Project data is not connected to a database yet.
            </p>
          </div>
          <span className="text-sm text-slate-500">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        {projects.length === 0 ? (
          <EmptyState
            title="No projects yet"
            message="Create a project to see it listed here."
          />
        ) : (
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {projects.map((project) => (
              <li key={project.id} className="py-4">
                <Link
                  href={`/projects/${project.id}`}
                  className="block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-slate-950">
                      {project.title}
                    </h3>
                    {project.dueDate ? (
                      <span className="text-sm text-slate-600">
                        Due {formatDueDate(project.dueDate)}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {project.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="create-project-heading" className="space-y-4">
        <div>
          <h2
            id="create-project-heading"
            className="text-xl font-semibold text-slate-950"
          >
            Create a project
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Title and description are required.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <FormField
            id="project-title"
            name="title"
            label="Title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (errors.title) {
                setErrors((current) => ({ ...current, title: undefined }));
              }
            }}
            error={errors.title}
          />
          <div className="space-y-2">
            <label
              htmlFor="project-description"
              className="block text-sm font-medium text-slate-900"
            >
              Description
            </label>
            <textarea
              id="project-description"
              name="description"
              rows={3}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                if (errors.description) {
                  setErrors((current) => ({
                    ...current,
                    description: undefined,
                  }));
                }
              }}
              aria-invalid={errors.description ? true : undefined}
              aria-describedby={
                errors.description ? "project-description-error" : undefined
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            />
            {errors.description ? (
              <p
                id="project-description-error"
                className="text-sm text-red-700"
              >
                {errors.description}
              </p>
            ) : null}
          </div>
          <FormField
            id="project-due-date"
            name="dueDate"
            label="Due date (optional)"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
          <p aria-live="polite" className="min-h-5 text-sm text-emerald-800">
            {notice}
          </p>
          <Button type="submit">Create project</Button>
        </form>
      </section>
    </div>
  );
}
