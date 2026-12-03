// app/test-data/page.tsx
// Temporary page: proves the app can read the seeded data from the database.
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSection } from "@/components/page-section";
import { prisma } from "@/lib/prisma";
import { TaskStatus } from "@/generated/prisma/enums";

export const metadata: Metadata = {
    title: "Test data",
    description: "Temporary page that reads sample data from the database.",
};

const statusLabels: Record<TaskStatus, string> = {
    TODO: "To Do",
    IN_PROGRESS: "In Progress",
    COMPLETED: "Completed",
};

async function ProjectList() {
    const projects = await prisma.project.findMany({
        orderBy: { createdAt: "asc" },
        include: {
            tasks: { orderBy: { createdAt: "asc" } },
            _count: { select: { members: true } },
        },
    });

    if (projects.length === 0) {
        return (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                No projects found. Run <code>npx prisma db seed</code> on the dev
                database.
            </p>
        );
    }

    return (
        <ul className="space-y-6">
            {projects.map((project) => (
                <li key={project.id} className="space-y-2">
                    <h3 className="font-medium text-zinc-950 dark:text-zinc-50">
                        {project.title}{" "}
                        <span className="text-sm font-normal text-zinc-600 dark:text-zinc-400">
                            ({project._count.members} members)
                        </span>
                    </h3>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
                        {project.tasks.map((task) => (
                            <li key={task.id}>
                                {task.title} — {statusLabels[task.status]}
                            </li>
                        ))}
                        {project.tasks.length === 0 && <li>No tasks yet.</li>}
                    </ul>
                </li>
            ))}
        </ul>
    );
}

export default function TestDataPage() {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Test data
            </h1>
            <PageSection
                title="Projects and tasks"
                description="Read from the database with Prisma."
            >
                <Suspense
                    fallback={<p className="text-sm text-zinc-600">Loading…</p>}
                >
                    <ProjectList />
                </Suspense>
            </PageSection>
        </div>
    );
}