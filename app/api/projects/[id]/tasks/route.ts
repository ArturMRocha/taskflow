// app/api/projects/[id]/tasks/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    // Only signed-in users can read tasks.
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: projectId } = await params;

    try {
        // The user must be a member of the project (404 hides its existence).
        const membership = await prisma.projectMember.findUnique({
            where: {
                projectId_userId: { projectId, userId: session.user.id },
            },
            select: { id: true },
        });
        if (!membership) {
            return NextResponse.json(
                { error: "Project not found" },
                { status: 404 },
            );
        }

        const tasks = await prisma.task.findMany({
            where: { projectId },
            orderBy: { createdAt: "asc" },
            include: {
                assignee: { select: { id: true, name: true, image: true } },
            },
        });

        return NextResponse.json(tasks, { status: 200 });
    } catch (error) {
        console.error("GET /api/projects/[id]/tasks failed:", error);

        return NextResponse.json(
            { error: "Could not fetch tasks" },
            { status: 500 },
        );
    }
}