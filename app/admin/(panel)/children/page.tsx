import Link from "next/link";
import { LinkButton, Nothing, PageTitle, Saved, Status, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { ageFrom } from "@/lib/labels";
import { db } from "@/prisma/db";

export default async function ChildrenPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const children = await db.child.findMany({
    orderBy: [{ sponsored: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      slug: true,
      firstName: true,
      birthYear: true,
      area: true,
      published: true,
      sponsored: true,
      _count: { select: { offers: true } },
    },
  });

  return (
    <>
      <PageTitle title="Children">
        <LinkButton href="/admin/children/new">Add a child</LinkButton>
      </PageTitle>
      <Saved show={Boolean((await searchParams).saved)} />
      {children.length ? (
        <Table head={["Name", "Age", "Area", "Offers", "Status", ""]}>
          {children.map((child) => (
            <tr key={child.id}>
              <td>
                <Link
                  href={`/admin/children/${child.id}`}
                  className="font-semibold hover:text-brand-blue hover:underline"
                >
                  {child.firstName}
                </Link>
              </td>
              <td className="whitespace-nowrap">{ageFrom(child.birthYear)}</td>
              <td>{child.area}</td>
              <td className="tabular-nums">{child._count.offers}</td>
              <td>
                {!child.published ? (
                  <Status tone="off">Draft</Status>
                ) : child.sponsored ? (
                  <Status tone="good">Has a sponsor</Status>
                ) : (
                  <Status tone="info">Waiting</Status>
                )}
              </td>
              <td className="text-right">
                {child.published && (
                  <Link
                    href={`/sponsor-a-child/${child.slug}`}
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
        <Nothing>No children added yet.</Nothing>
      )}
    </>
  );
}
