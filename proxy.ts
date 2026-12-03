// proxy.ts
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// Uses only the edge-safe config (no Prisma, no bcrypt).
export default NextAuth(authConfig).auth;

export const config = {
    // Run on every route except the API, static files and Next.js internals.
    matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};