import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { AdminForm, ConfirmButton } from "@/components/admin/form";
import { Field, PageTitle, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { applicationStatuses, formatDate } from "@/lib/labels";
import { db } from "@/prisma/db";
import { deleteApplication, updateApplication } from "../../../actions";

export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const item =
    (await db.application.findUnique({
      where: { id: (await params).id },
      omit: { fileData: true },
    })) ?? notFound();

  const details = [
    ["Applied for", item.subject],
    ["Sent", formatDate(item.createdAt)],
    ["Phone", item.phone],
    ["Organization", item.organization],
    ["Location", item.location],
    ["Amount needed", item.amount],
  ].filter(([, value]) => value);

  return (
    <>
      <PageTitle title={item.name}>
        <form action={deleteApplication}>
          <input hidden type="hidden" name="id" value={item.id} />
          <ConfirmButton question={`Delete the application from ${item.name}? This can't be undone.`}>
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
                  href={`mailto:${item.email}`}
                  className="break-all font-semibold text-brand-blue hover:underline"
                >
                  {item.email}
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
          <p className="mt-6 whitespace-pre-line break-words border-t border-brand-navy/15 pt-6 leading-relaxed">
            {item.message}
          </p>
          {item.fileName && (
            <a
              href={`/admin/applications/${item.id}/file`}
              className="mt-6 inline-flex items-center gap-2.5 rounded-lg bg-brand-mist px-4 py-3 font-semibold hover:text-brand-blue"
            >
              <Download aria-hidden className="size-5 shrink-0" />
              <span className="break-all">{item.fileName}</span>
            </a>
          )}
        </Panel>
        <Panel>
          <AdminForm action={updateApplication} submit="Save">
            <input hidden type="hidden" name="id" value={item.id} />
            <Field name="status" label="Status" value={item.status} options={applicationStatuses} />
            <Field
              name="notes"
              label="Notes"
              hint="Only people with dashboard access see these."
              value={item.notes ?? ""}
              rows={6}
            />
          </AdminForm>
        </Panel>
      </div>
    </>
  );
}
