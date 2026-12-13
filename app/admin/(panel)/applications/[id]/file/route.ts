import { requireAdmin } from "@/lib/auth";
import { db } from "@/prisma/db";

/** Downloads the file sent with an application. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await requireAdmin();
  const item = await db.application.findUnique({
    where: { id: (await params).id },
    select: { fileName: true, fileType: true, fileData: true },
  });
  if (!item?.fileData) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(item.fileData), {
    headers: {
      "Content-Type": item.fileType!,
      // Always saved, never opened on our own address.
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(item.fileName!).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
