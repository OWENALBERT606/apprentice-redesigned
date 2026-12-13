import Link from "next/link";
import { Nothing, PageTitle, Saved, Status, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate, offerStatuses } from "@/lib/labels";
import { db } from "@/prisma/db";

const tones = { NEW: "info", CONTACTED: "wait", CONFIRMED: "good", DECLINED: "off" } as const;
const LIMIT = 300;

export default async function SponsorshipsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const offers = await db.sponsorshipOffer.findMany({
    orderBy: { createdAt: "desc" },
    take: LIMIT,
    select: {
      id: true,
      name: true,
      childName: true,
      frequency: true,
      status: true,
      createdAt: true,
    },
  });

  return (
    <>
      <PageTitle title="Sponsorship offers" />
      <Saved show={Boolean((await searchParams).saved)} />
      <p className="mb-5 text-brand-slate">
        Offers from the Sponsor a child page. Setting one to
        &ldquo;Sponsoring&rdquo; marks the child as having a sponsor.
      </p>
      {offers.length ? (
        <Table head={["From", "For", "Giving", "Sent", "Status"]}>
          {offers.map((offer) => (
            <tr key={offer.id}>
              <td>
                <Link
                  href={`/admin/sponsorships/${offer.id}`}
                  className="font-semibold hover:text-brand-blue hover:underline"
                >
                  {offer.name}
                </Link>
              </td>
              <td>{offer.childName}</td>
              <td>{offer.frequency}</td>
              <td className="whitespace-nowrap">{formatDate(offer.createdAt)}</td>
              <td>
                <Status tone={tones[offer.status]}>{offerStatuses[offer.status]}</Status>
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        <Nothing>No offers yet.</Nothing>
      )}
      {offers.length === LIMIT && (
        <p className="mt-4 text-brand-slate">Showing the latest {LIMIT}.</p>
      )}
    </>
  );
}
