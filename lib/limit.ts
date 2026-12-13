import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { db } from "@/prisma/db";

/**
 * Counts this visitor's attempts at `action` and says whether they are over
 * the limit. Addresses are stored hashed and cleared after a day.
 */
export async function tooMany(action: string, max: number, minutes: number) {
  const list = await headers();
  const address =
    list.get("x-real-ip") ??
    list.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  const key = createHash("sha256")
    .update(`${action}:${address}:${process.env.DATABASE_URL}`)
    .digest("hex");

  await db.attempt.deleteMany({
    where: { createdAt: { lt: new Date(Date.now() - 86_400_000) } },
  });
  await db.attempt.create({ data: { key } });
  const recent = await db.attempt.count({
    where: { key, createdAt: { gt: new Date(Date.now() - minutes * 60_000) } },
  });
  return recent > max;
}
