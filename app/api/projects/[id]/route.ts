// app/api/projects/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    // Only signed-in users can read a project.
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // In Next 16, params is a Promise and must be awaited.
    const { id } = await params;

    try {
        // Only members can read the project. Non-members get the same 404 as a
        // missing project, so the API does not reveal which ids exist.
        const project = await prisma.project.findFirst({
            where: {
                id,
                members: { some: { userId: session.user.id } },
            },
        });

        if (!project) {
            return NextResponse.json(
                { error: "Project not found" },
                { status: 404 },
            );
        }

        return NextResponse.json(project, { status: 200 });
    } catch (error) {
        console.error("GET /api/projects/[id] failed:", error);

        return NextResponse.json(
            { error: "Could not fetch project" },
            { status: 500 },
        );
    }
}