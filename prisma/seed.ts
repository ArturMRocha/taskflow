// prisma/seed.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { ProjectRole, TaskStatus } from "../generated/prisma/enums";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("DATABASE_URL is not defined");
}

// Printed on every run so you can see which database you are writing to.
const host = new URL(connectionString).hostname;

const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
});

// Seed users cannot sign in: this is a placeholder, not a real bcrypt hash.
const PLACEHOLDER_HASH = "not-a-real-hash";

async function main() {
    console.log(`Seeding database at ${host}`);

    // Users (upsert by email, so running the seed twice creates no duplicates).
    const [ana, ben, carla] = await Promise.all(
        [
            { name: "Ana (seed)", email: "seed-ana@example.com" },
            { name: "Ben (seed)", email: "seed-ben@example.com" },
            { name: "Carla (seed)", email: "seed-carla@example.com" },
        ].map((user) =>
            prisma.user.upsert({
                where: { email: user.email },
                update: { name: user.name },
                create: { ...user, passwordHash: PLACEHOLDER_HASH },
            }),
        ),
    );

    // Projects (fixed ids so they are not duplicated on re-runs).
    const website = await prisma.project.upsert({
        where: { id: "seed-project-website" },
        update: {},
        create: {
            id: "seed-project-website",
            title: "Website redesign",
            description: "Refresh the landing page and the sign-up flow.",
            dueDate: new Date("2026-12-20"),
            ownerId: ana.id,
        },
    });

    const study = await prisma.project.upsert({
        where: { id: "seed-project-study" },
        update: {},
        create: {
            id: "seed-project-study",
            title: "Study group: databases",
            description: "Weekly exercises and exam preparation.",
            ownerId: ben.id,
        },
    });

    // Members (the owner is also a member with the OWNER role).
    const memberships = [
        { projectId: website.id, userId: ana.id, role: ProjectRole.OWNER },
        { projectId: website.id, userId: ben.id, role: ProjectRole.MEMBER },
        { projectId: website.id, userId: carla.id, role: ProjectRole.MEMBER },
        { projectId: study.id, userId: ben.id, role: ProjectRole.OWNER },
        { projectId: study.id, userId: carla.id, role: ProjectRole.MEMBER },
    ];
    for (const m of memberships) {
        await prisma.projectMember.upsert({
            where: {
                projectId_userId: { projectId: m.projectId, userId: m.userId },
            },
            update: {},
            create: m,
        });
    }

    // Tasks in the three statuses, some unassigned.
    const tasks = [
        {
            id: "seed-task-1",
            title: "Sketch the new landing page",
            description: "Low-fidelity wireframes for desktop and mobile.",
            status: TaskStatus.COMPLETED,
            projectId: website.id,
            assigneeId: carla.id,
        },
        {
            id: "seed-task-2",
            title: "Build the sign-up form",
            status: TaskStatus.IN_PROGRESS,
            projectId: website.id,
            assigneeId: ben.id,
        },
        {
            id: "seed-task-3",
            title: "Write the page copy",
            status: TaskStatus.TODO,
            projectId: website.id,
            assigneeId: null,
        },
        {
            id: "seed-task-4",
            title: "Review normalization notes",
            status: TaskStatus.TODO,
            projectId: study.id,
            assigneeId: carla.id,
        },
        {
            id: "seed-task-5",
            title: "Solve practice set 3",
            description: "Joins and subqueries.",
            status: TaskStatus.IN_PROGRESS,
            projectId: study.id,
            assigneeId: ben.id,
        },
        {
            id: "seed-task-6",
            title: "Book the study room",
            status: TaskStatus.COMPLETED,
            projectId: study.id,
            assigneeId: null,
        },
    ];
    for (const task of tasks) {
        await prisma.task.upsert({
            where: { id: task.id },
            update: {},
            create: task,
        });
    }

    console.log("Seed finished: 3 users, 2 projects, 5 memberships, 6 tasks.");
}

main()
    .catch((error) => {
        console.error("Seed failed:", error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());