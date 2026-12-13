import { redirect } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { AdminForm } from "@/components/admin/form";
import { SignedOutCard } from "@/components/admin/signed-out";
import { Field } from "@/components/admin/ui";
import { currentAdmin } from "@/lib/auth";
import { hasDatabase } from "@/lib/content";
import { signIn } from "../account-actions";

export default async function LoginPage() {
  if (await currentAdmin()) redirect("/admin");

  return (
    <SignedOutCard title="Dashboard sign in">
      {hasDatabase() ? (
        <div className="mt-6">
          <AdminForm action={signIn} submit="Sign in" busy="Signing in…">
            <Field name="email" label="Email" type="email" icon={Mail} autoComplete="username" required />
            <Field
              name="password"
              label="Password"
              icon={Lock}
              type="password"
              autoComplete="current-password"
              required
            />
          </AdminForm>
          <p className="mt-6 text-brand-slate">
            Forgot your password? Ask an owner of this dashboard to give you a
            new one.
          </p>
        </div>
      ) : (
        <p className="mt-4 leading-relaxed text-brand-slate">
          The dashboard isn&apos;t set up yet. Add the DATABASE_URL setting.
        </p>
      )}
    </SignedOutCard>
  );
}
