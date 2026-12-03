// auth.config.ts
// Edge-safe config: must not import Node.js-only APIs (bcrypt, Prisma).
import type { NextAuthConfig } from "next-auth";

const PROTECTED_ROUTES = ["/dashboard", "/projects", "/profile"];

export const authConfig = {
    pages: {
        signIn: "/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isProtected = PROTECTED_ROUTES.some((route) =>
                nextUrl.pathname.startsWith(route),
            );

            // Private pages: false redirects to /login.
            if (isProtected) return isLoggedIn;

            // Send logged-in users away from the login page.
            if (isLoggedIn && nextUrl.pathname === "/login") {
                return Response.redirect(new URL("/dashboard", nextUrl));
            }

            return true;
        },
        // The JWT already stores the user id in `token.sub`; expose it in the session
        // so the API can use it later as the project owner.
        session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub;
            }
            return session;
        },
    },
    providers: [], // added in auth.ts
} satisfies NextAuthConfig;