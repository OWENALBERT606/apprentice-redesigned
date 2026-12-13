import { redirect } from "next/navigation";
import { AdminForm } from "@/components/admin/form";
import { SignedOutCard } from "@/components/admin/signed-out";
import { NewPasswordFields } from "@/components/admin/ui";
import { currentAdmin } from "@/lib/auth";
import { replaceTemporaryPassword } from "../account-actions";

export default async function NewPasswordPage() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!admin.temporary) redirect("/admin");

  return (
    <SignedOutCard title="Choose your password">
      <p className="mt-3 leading-relaxed text-brand-slate">
        Welcome, {admin.name}. You signed in with a temporary password, so
        please set your own.
      </p>
      <div className="mt-6">
        <AdminForm action={replaceTemporaryPassword} submit="Save and continue">
          <NewPasswordFields />
        </AdminForm>
      </div>
    </SignedOutCard>
  );
}
