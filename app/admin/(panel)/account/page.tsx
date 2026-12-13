import { Lock, Mail, User } from "lucide-react";
import { AdminForm } from "@/components/admin/form";
import { Field, NewPasswordFields, PageTitle, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { changePassword, saveDetails } from "../../account-actions";

export default async function AccountPage() {
  const admin = await requireAdmin();

  return (
    <>
      <PageTitle title="My account" />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Panel>
          <h2 className="mb-5 text-xl font-semibold">Your details</h2>
          <AdminForm action={saveDetails} submit="Save details">
            <Field name="name" label="Name" icon={User} value={admin.name} required maxLength={100} />
            <Field
              name="email"
              label="Email"
              hint="You sign in with this address."
              icon={Mail}
              type="email"
              value={admin.email}
              required
            />
          </AdminForm>
        </Panel>
        <Panel>
          <h2 className="mb-5 text-xl font-semibold">Change password</h2>
          <AdminForm action={changePassword} submit="Change password" clearWhenDone>
            <Field
              name="currentPassword"
              label="Current password"
              icon={Lock}
              type="password"
              autoComplete="current-password"
              required
            />
            <NewPasswordFields />
          </AdminForm>
        </Panel>
      </div>
    </>
  );
}
