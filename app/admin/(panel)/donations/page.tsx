import Link from "next/link";
import { LinkButton, Nothing, PageTitle, Saved, Status, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { donationStatuses, formatDate, formatMoney } from "@/lib/labels";
import { db } from "@/prisma/db";

const tones = { PLEDGED: "wait", RECEIVED: "good", CANCELLED: "off" } as const;
const LIMIT = 300;

export default async function DonationsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const items = await db.donation.findMany({
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    take: LIMIT,
  });

  return (
    <>
      <PageTitle title="Donations">
        <LinkButton href="/admin/donations/new">Record a donation</LinkButton>
      </PageTitle>
      <Saved show={Boolean((await searchParams).saved)} />
      <p className="mb-5 text-brand-slate">
        Messages from the Donate page arrive here as pledges. Open one to add
        the amount once the gift is received.
      </p>
      {items.length ? (
        <Table head={["Donor", "Amount", "Method", "Date", "Status"]}>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <Link
                  href={`/admin/donations/${item.id}`}
                  className="font-semibold hover:text-brand-blue hover:underline"
                >
                  {item.name}
                </Link>
              </td>
              <td className="whitespace-nowrap tabular-nums">
                {item.amount
                  ? `${item.currency} ${formatMoney(item.amount)}`
                  : "Not set"}
              </td>
              <td>{item.method ?? "Not set"}</td>
              <td className="whitespace-nowrap">{formatDate(item.date)}</td>
              <td>
                <Status tone={tones[item.status]}>{donationStatuses[item.status]}</Status>
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <Nothing>No donations yet.</Nothing>
      )}
      {items.length === LIMIT && (
        <p className="mt-4 text-brand-slate">Showing the latest {LIMIT}.</p>
      )}
    </>
  );
}
