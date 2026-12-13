import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, ConfirmButton } from "@/components/admin/form";
import { Field, PageTitle, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate, offerStatuses } from "@/lib/labels";
import { db } from "@/prisma/db";
import { deleteOffer, updateOffer } from "../../../actions";

export default async function OfferPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const offer =
    (await db.sponsorshipOffer.findUnique({ where: { id: (await params).id } })) ??
    notFound();

  const details = [
    ["Wants to sponsor", offer.childName],
    ["Giving", offer.frequency],
    ["Sent", formatDate(offer.createdAt)],
    ["Phone", offer.phone],
    ["Lives in", offer.location],
  ].filter(([, value]) => value);

  return (
    <>
      <PageTitle title={offer.name}>
        <form action={deleteOffer}>
          <input hidden type="hidden" name="id" value={offer.id} />
          <ConfirmButton question={`Delete the offer from ${offer.name}? This can't be undone.`}>
            Delete
          </ConfirmButton>
        </form>
      </PageTitle>
      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <Panel>
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-brand-slate">Email</dt>
              <dd>
                <a
                  href={`mailto:${offer.email}`}
                  className="break-all font-semibold text-brand-blue hover:underline"
                >
                  {offer.email}
                </a>
              </dd>
            </div>
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-brand-slate">{label}</dt>
                <dd className="break-words font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          {offer.message && (
            <p className="mt-6 whitespace-pre-line break-words border-t border-brand-navy/15 pt-6 leading-relaxed">
              {offer.message}
            </p>
          )}
          {offer.childId && (
            <Link
              href={`/admin/children/${offer.childId}`}
              className="mt-6 inline-block font-semibold text-brand-blue hover:underline"
            >
              See {offer.childName}&apos;s details
            </Link>
          )}
        </Panel>
        <Panel>
          <AdminForm action={updateOffer} submit="Save">
            <input hidden type="hidden" name="id" value={offer.id} />
            <Field
              name="status"
              label="Status"
              hint={`"Sponsoring" marks ${offer.childName} as having a sponsor.`}
              value={offer.status}
              options={offerStatuses}
            />
            <Field
              name="notes"
              label="Notes"
              hint="Only people with dashboard access see these."
              value={offer.notes ?? ""}
              rows={6}
            />
          </AdminForm>
        </Panel>
      </div>
    </>
  );
}
