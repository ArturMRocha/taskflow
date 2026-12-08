import { prisma } from "@/lib/prisma";

export async function getUserProjects(userId: string) {
  return prisma.project.findMany({
    where: {
      members: { some: { userId } },
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      description: true,
      dueDate: true,
    },
  });
}
