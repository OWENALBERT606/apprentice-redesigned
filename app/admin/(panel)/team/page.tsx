import { Mail, User } from "lucide-react";
import { AdminForm, ConfirmButton } from "@/components/admin/form";
import { Field, PageTitle, Panel, Status } from "@/components/admin/ui";
import { requireOwner } from "@/lib/auth";
import { formatDate } from "@/lib/labels";
import { db } from "@/prisma/db";
import { addAdmin, removeAdmin, resetPassword } from "../../account-actions";

export default async function TeamPage() {
  const me = await requireOwner();
  const people = await db.admin.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      email: true,
      owner: true,
      temporary: true,
      lastSignIn: true,
    },
  });

  return (
    <>
      <PageTitle title="Team" />
      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <ul className="space-y-4">
          {people.map((person) => (
            <li key={person.id}>
              <Panel>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h2 className="text-lg font-semibold">
                    {person.name}
                    {person.id === me.id && " (you)"}
                  </h2>
                  <span className="flex gap-2">
                    {person.temporary && <Status tone="wait">Temporary password</Status>}
                    <Status tone={person.owner ? "info" : "off"}>
                      {person.owner ? "Owner" : "Editor"}
                    </Status>
                  </span>
                </div>
                <p className="mt-1 break-all text-brand-slate">{person.email}</p>
                <p className="mt-1 text-brand-slate">
                  {person.lastSignIn
                    ? `Last signed in ${formatDate(person.lastSignIn)}`
                    : "Hasn't signed in yet"}
                </p>
                {person.id !== me.id && (
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-brand-navy/15 pt-5">
                    <AdminForm
                      action={resetPassword}
                      submit="New temporary password"
                      question={`Give ${person.name} a new password? Their current one will stop working.`}
                      quiet
                    >
                      <input hidden type="hidden" name="id" value={person.id} />
                    </AdminForm>
                    <form action={removeAdmin}>
                      <input hidden type="hidden" name="id" value={person.id} />
                      <ConfirmButton question={`Remove ${person.name}? They will lose access straight away.`}>
                        Remove
                      </ConfirmButton>
                    </form>
                  </div>
                )}
              </Panel>
            </li>
          ))}
        </ul>
        <Panel>
          <h2 className="mb-5 text-xl font-semibold">Add someone</h2>
          <AdminForm action={addAdmin} submit="Create account" clearWhenDone>
            <Field name="name" label="Name" icon={User} required maxLength={100} />
            <Field name="email" label="Email" type="email" icon={Mail} required />
            <Field
              name="role"
              label="Access"
              hint="Both can manage everything on the site. Only owners can manage the team."
              options={{ editor: "Editor", owner: "Owner" }}
            />
          </AdminForm>
        </Panel>
      </div>
    </>
  );
}
