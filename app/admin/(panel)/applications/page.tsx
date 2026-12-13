import Link from "next/link";
import { Nothing, PageTitle, Saved, Status, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { applicationKinds, applicationStatuses, formatDate } from "@/lib/labels";
import { db } from "@/prisma/db";

const tones = { NEW: "info", REVIEWING: "wait", ACCEPTED: "good", DECLINED: "off" } as const;
const LIMIT = 300;

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; kind?: string }>;
}) {
  await requireAdmin();
  const { saved, kind: requested = "" } = await searchParams;
  const kind = Object.hasOwn(applicationKinds, requested)
    ? (requested as keyof typeof applicationKinds)
    : undefined;
  const items = await db.application.findMany({
    where: { kind },
    orderBy: { createdAt: "desc" },
    take: LIMIT,
    select: {
      id: true,
      name: true,
      subject: true,
      status: true,
      createdAt: true,
      fileName: true,
    },
  });
  const filters = [
    { key: undefined, label: "All" },
    { key: "FUNDING", label: "Funding" },
    { key: "VOLUNTEER", label: "Volunteers" },
    { key: "OPPORTUNITY", label: "Jobs and tenders" },
  ];

  return (
    <>
      <PageTitle title="Applications" />
      <Saved show={Boolean(saved)} />
      <nav aria-label="Filter" className="mb-5 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Link
            key={filter.label}
            href={filter.key ? `/admin/applications?kind=${filter.key}` : "/admin/applications"}
            aria-current={filter.key === kind ? "true" : undefined}
            className={`rounded-lg px-4 py-2 font-medium ${
              filter.key === kind
                ? "bg-brand-navy text-white"
                : "bg-white hover:text-brand-blue"
            }`}
          >
            {filter.label}
          </Link>
        ))}
      </nav>
      {items.length ? (
        <Table head={["Name", "Applied for", "File", "Sent", "Status"]}>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <Link
                  href={`/admin/applications/${item.id}`}
                  className="font-semibold hover:text-brand-blue hover:underline"
                >
                  {item.name}
                </Link>
              </td>
              <td>{item.subject}</td>
              <td>{item.fileName ? "Yes" : "None"}</td>
              <td className="whitespace-nowrap">{formatDate(item.createdAt)}</td>
              <td>
                <Status tone={tones[item.status]}>{applicationStatuses[item.status]}</Status>
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <Nothing>No applications here yet.</Nothing>
      )}
      {items.length === LIMIT && (
        <p className="mt-4 text-brand-slate">Showing the latest {LIMIT}.</p>
      )}
    </>
  );
}
