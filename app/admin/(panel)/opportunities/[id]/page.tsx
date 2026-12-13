import { notFound } from "next/navigation";
import { AdminForm, ConfirmButton } from "@/components/admin/form";
import { Field, PageTitle, Panel, PublishBox, textHint } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { dateValue, opportunityKinds } from "@/lib/labels";
import { db } from "@/prisma/db";
import { deleteOpportunity, saveOpportunity } from "../../../actions";

const kinds = Object.fromEntries(
  Object.entries(opportunityKinds).map(([key, { label }]) => [key, label])
);

export default async function EditOpportunityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const item =
    id === "new"
      ? null
      : ((await db.opportunity.findUnique({ where: { id } })) ?? notFound());

  return (
    <>
      <PageTitle title={item ? "Edit listing" : "New listing"}>
        {item && (
          <form action={deleteOpportunity}>
            <input hidden type="hidden" name="id" value={item.id} />
            <ConfirmButton
              question={`Delete "${item.title}"? Its applications are kept. This can't be undone.`}
            >
              Delete
            </ConfirmButton>
          </form>
        )}
      </PageTitle>
      <Panel>
        <AdminForm action={saveOpportunity} submit="Save">
          <input hidden type="hidden" name="id" value={item?.id ?? ""} />
          <Field name="title" label="Title" value={item?.title} required maxLength={160} />
          <div className="grid gap-5 sm:grid-cols-3">
            <Field name="kind" label="Type" value={item?.kind} options={kinds} />
            <Field name="location" label="Location (optional)" value={item?.location ?? ""} maxLength={120} />
            <Field
              name="deadline"
              label="Apply by (optional)"
              type="date"
              value={dateValue(item?.deadline)}
            />
          </div>
          <Field
            name="summary"
            label="Summary"
            hint="One or two sentences, shown on the Work with us page."
            value={item?.summary}
            rows={2}
            required
            maxLength={300}
          />
          <Field name="body" label="Full details" hint={textHint} value={item?.body} rows={16} required />
          <PublishBox published={item?.published ?? false} />
          <p className="text-brand-slate">
            A listing leaves the website by itself the day after its closing
            date.
          </p>
        </AdminForm>
      </Panel>
    </>
  );
}
