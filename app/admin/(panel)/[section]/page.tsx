import Link from "next/link";
import { notFound } from "next/navigation";
import { findSection } from "@/components/admin/post-sections";
import { LinkButton, Nothing, PageTitle, Saved, Status, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/labels";
import { db } from "@/prisma/db";

export default async function PostsPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const { section: name } = await params;
  const section = findSection(name) ?? notFound();
  const posts = await db.post.findMany({
    where: { kind: section.kind },
    orderBy: { date: "desc" },
    select: { id: true, slug: true, title: true, date: true, published: true },
  });

  return (
    <>
      <PageTitle title={section.title}>
        <LinkButton href={`/admin/${name}/new`}>New {section.one}</LinkButton>
      </PageTitle>
      <Saved show={Boolean((await searchParams).saved)} />
      {posts.length ? (
        <Table head={["Title", "Date", "Status", ""]}>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>
                <Link
                  href={`/admin/${name}/${post.id}`}
                  className="font-semibold hover:text-brand-blue hover:underline"
                >
                  {post.title}
                </Link>
              </td>
              <td className="whitespace-nowrap">{formatDate(post.date)}</td>
              <td>
                {post.published ? <Status tone="good">Live</Status> : <Status tone="off">Draft</Status>}
              </td>
              <td className="text-right">
                {post.published && (
                  <Link
                    href={`/${name}/${post.slug}`}
                    className="font-medium text-brand-blue hover:underline"
                  >
                    View
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <Nothing>Nothing here yet. Add your first {section.one}.</Nothing>
      )}
    </>
  );
}
