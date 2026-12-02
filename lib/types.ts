// lib/types.ts
// Shared types re-exported from the Prisma client, so we never write them by hand.
import type { User } from "@/generated/prisma/client";

export type {
    User,
    Project,
    ProjectMember,
    Task,
} from "@/generated/prisma/client";

// Enums: TaskStatus (TODO, IN_PROGRESS, COMPLETED) and ProjectRole (OWNER, MEMBER).
// Imported from /enums so client components do not pull in the database client.
export { TaskStatus, ProjectRole } from "@/generated/prisma/enums";

/**
 * A user without the password hash. Use this type for anything sent to the
 * browser or returned by the API.
 */
export type SafeUser = Omit<User, "passwordHash">;

/**
 * Optional fields (typed as `T | null`, so always check before using):
 * - User.bio, User.image
 * - Project.dueDate
 * - Task.description, Task.assigneeId (null means unassigned)
 */