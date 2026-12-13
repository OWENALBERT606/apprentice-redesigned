import { notFound } from "next/navigation";
import { AdminForm, ConfirmButton, PhotoField } from "@/components/admin/form";
import { Field, PageTitle, Panel, PublishBox, textHint } from "@/components/admin/ui";
import { Checkbox, Switch } from "@/components/forms/controls";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/prisma/db";
import { deleteChild, saveChild } from "../../../actions";

export default async function EditChildPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const child =
    id === "new"
      ? null
      : ((await db.child.findUnique({
          where: { id },
          include: { photo: { select: { id: true, alt: true } } },
        })) ?? notFound());

  return (
    <>
      <PageTitle title={child ? `Edit ${child.firstName}` : "Add a child"}>
        {child && (
          <form action={deleteChild}>
            <input hidden type="hidden" name="id" value={child.id} />
            <ConfirmButton
              question={`Remove ${child.firstName} from the website? Offers already received are kept. This can't be undone.`}
            >
              Delete
            </ConfirmButton>
          </form>
        )}
      </PageTitle>
      <p className="mb-6 rounded-lg bg-amber-50 px-4 py-3 leading-relaxed text-amber-950">
        To keep children safe, use a first name only and a general area such
        as a town or county. Leave out the school, village, family names and
        anything else that could be used to find them.
      </p>
      <Panel>
        <AdminForm action={saveChild} submit="Save">
          <input hidden type="hidden" name="id" value={child?.id ?? ""} />
          <div className="grid gap-5 sm:grid-cols-3">
            <Field name="firstName" label="First name" value={child?.firstName} required maxLength={40} />
            <Field
              name="birthYear"
              label="Year of birth"
              type="number"
              value={child ? String(child.birthYear) : ""}
              required
            />
            <Field name="area" label="General area" value={child?.area} required maxLength={80} />
          </div>
          <Field
            name="summary"
            label="Summary"
            hint="One or two sentences for the card, e.g. what they love and hope for."
            value={child?.summary}
            rows={2}
            required
            maxLength={300}
          />
          <Field name="story" label="Their story" hint={textHint} value={child?.story} rows={12} required />
          <Field
            name="support"
            label="What sponsorship covers (optional)"
            hint='For example, "USD 30 a month pays for school fees and supplies".'
            value={child?.support ?? ""}
            maxLength={200}
          />
          <PhotoField
            current={child?.photo ? `/media/${child.photo.id}` : undefined}
            alt={child?.photo?.alt}
          />
          <Checkbox name="consent" defaultChecked={Boolean(child)}>
            A parent or guardian has agreed to this child&apos;s photo and
            story being shared on the website.
          </Checkbox>
          <Switch
            name="sponsored"
            label="Has a sponsor"
            hint="The page stays up, but no new offers are taken."
            defaultChecked={child?.sponsored ?? false}
          />
          <PublishBox published={child?.published ?? false} />
        </AdminForm>
      </Panel>
    </>
  );
}
