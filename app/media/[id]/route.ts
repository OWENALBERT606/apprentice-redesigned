import { hasDatabase } from "@/lib/content";
import { db } from "@/prisma/db";

/** Serves a picture uploaded in the dashboard. They never change. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const photo = hasDatabase()
    ? await db.photo.findUnique({
        where: { id: (await params).id },
        select: { type: true, data: true },
      })
    : null;
  if (!photo) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(photo.data), {
    headers: {
      "Content-Type": photo.type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
