import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/prisma/db";
import { hasDatabase } from "./content";

const COOKIE = "apprentice_admin";
const DAYS = 7;

/** Only this is stored, so a copy of the database can't be used to sign in. */
const fingerprint = (token: string) =>
  createHash("sha256").update(token).digest("hex");

export async function startSession(adminId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + DAYS * 86_400_000);
  await db.adminSession.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });
  await db.adminSession.create({
    data: { id: fingerprint(token), adminId, expiresAt },
  });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token)
    await db.adminSession.deleteMany({ where: { id: fingerprint(token) } });
  jar.delete(COOKIE);
}

/** Who is signed in, if anyone. Looked up once per request. */
export const currentAdmin = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !hasDatabase()) return null;
  const session = await db.adminSession.findUnique({
    where: { id: fingerprint(token) },
    select: {
      expiresAt: true,
      admin: {
        select: {
          id: true,
          name: true,
          email: true,
          owner: true,
          temporary: true,
        },
      },
    },
  });
  return session && session.expiresAt > new Date() ? session.admin : null;
});

/**
 * Call this first in every admin page, action and download. The layout alone
 * does not protect them: each can be requested without it.
 */
export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (admin.temporary) redirect("/admin/new-password");
  return admin;
}

/** For managing accounts, which only owners may do. */
export async function requireOwner() {
  const admin = await requireAdmin();
  if (!admin.owner) redirect("/admin");
  return admin;
}
