import { notFound } from "next/navigation";
import { AdminForm, ConfirmButton } from "@/components/admin/form";
import { Field, PageTitle, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { dateValue, donationStatuses } from "@/lib/labels";
import { db } from "@/prisma/db";
import { deleteDonation, saveDonation } from "../../../actions";

export default async function EditDonationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const item =
    id === "new"
      ? null
      : ((await db.donation.findUnique({ where: { id } })) ?? notFound());

  return (
    <>
      <PageTitle title={item ? "Edit donation" : "Record a donation"}>
        {item && (
          <form action={deleteDonation}>
            <input hidden type="hidden" name="id" value={item.id} />
            <ConfirmButton question={`Delete the donation from ${item.name}? This can't be undone.`}>
              Delete
            </ConfirmButton>
          </form>
        )}
      </PageTitle>
      <Panel>
        <AdminForm action={saveDonation} submit="Save">
          <input hidden type="hidden" name="id" value={item?.id ?? ""} />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="name" label="Donor" value={item?.name} required maxLength={120} />
            <Field name="status" label="Status" value={item?.status ?? "RECEIVED"} options={donationStatuses} />
            <Field name="amount" label="Amount" value={item?.amount?.toString()} />
            <Field name="currency" label="Currency" value={item?.currency ?? "USD"} required maxLength={3} />
            <Field name="date" label="Date" type="date" value={dateValue(item?.date ?? new Date())} required />
            <Field
              name="method"
              label="Method (optional)"
              value={item?.method ?? ""}
              maxLength={80}
            />
            <Field name="email" label="Email (optional)" type="email" value={item?.email ?? ""} />
            <Field name="phone" label="Phone (optional)" value={item?.phone ?? ""} maxLength={40} />
          </div>
          <Field name="note" label="Note (optional)" value={item?.note ?? ""} rows={5} maxLength={5000} />
        </AdminForm>
      </Panel>
    </>
  );
}
