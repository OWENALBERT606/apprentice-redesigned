import Link from "next/link";
import { LinkButton, Nothing, PageTitle, Saved, Status, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { today } from "@/lib/content";
import { formatDate, opportunityKinds } from "@/lib/labels";
import { db } from "@/prisma/db";

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const items = await db.opportunity.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      kind: true,
      title: true,
      deadline: true,
      published: true,
      _count: { select: { applications: true } },
    },
  });

  return (
    <>
      <PageTitle title="Jobs and tenders">
        <LinkButton href="/admin/opportunities/new">New listing</LinkButton>
      </PageTitle>
      <Saved show={Boolean((await searchParams).saved)} />
      {items.length ? (
        <Table head={["Title", "Type", "Apply by", "Applications", "Status"]}>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <Link
                  href={`/admin/opportunities/${item.id}`}
                  className="font-semibold hover:text-brand-blue hover:underline"
                >
                  {item.title}
                </Link>
              </td>
              <td>{opportunityKinds[item.kind].label}</td>
              <td className="whitespace-nowrap">
                {item.deadline ? formatDate(item.deadline) : "Open until removed"}
              </td>
              <td className="tabular-nums">{item._count.applications}</td>
              <td>
                {!item.published ? (
                  <Status tone="off">Draft</Status>
                ) : item.deadline && item.deadline < today() ? (
                  <Status tone="wait">Closed</Status>
                ) : (
                  <Status tone="good">Open</Status>
                )}
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <Nothing>Nothing here yet. Add your first job, tender or opportunity.</Nothing>
      )}
    </>
  );
}
