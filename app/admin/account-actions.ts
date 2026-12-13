"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  currentAdmin,
  endSession,
  requireAdmin,
  requireOwner,
  startSession,
} from "@/lib/auth";
import { hasDatabase } from "@/lib/content";
import { tooMany } from "@/lib/limit";
import {
  hashPassword,
  temporaryPassword,
  verifyPassword,
} from "@/lib/password.mjs";
import { db } from "@/prisma/db";
import type { AdminState } from "./actions";

const get = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
};
const fail = (...errors: string[]): AdminState => ({ errors });

const details = z.object({
  name: z.string().trim().min(1, "Enter a name.").max(100, "Shorten the name."),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(200),
});

/** Explains what is wrong with a new password, if anything. */
function passwordProblem(password: string, repeat: string) {
  if (password.length < 12) return "Use a password of 12 characters or more.";
  if (password.length > 200) return "Use a shorter password.";
  if (new Set(password).size < 5) return "Choose a password that is harder to guess.";
  if (password !== repeat) return "The two new passwords don't match.";
}

export async function signIn(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  if (!hasDatabase()) return fail("The dashboard isn't set up yet.");
  if (await tooMany("sign-in", 8, 15))
    return fail("Too many attempts. Please wait 15 minutes.");

  const admin = await db.admin.findUnique({
    where: { email: get(formData, "email").trim().toLowerCase() },
  });
  const matches = await verifyPassword(
    get(formData, "password").slice(0, 200),
    admin?.passwordHash
  );
  if (!admin || !matches) return fail("That email and password don't match.");

  await endSession();
  await startSession(admin.id);
  await db.admin.update({
    where: { id: admin.id },
    data: { lastSignIn: new Date() },
  });
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

/** Saves the password and signs this person out everywhere but here. */
async function setPassword(adminId: string, password: string) {
  await db.$transaction([
    db.admin.update({
      where: { id: adminId },
      data: { passwordHash: await hashPassword(password), temporary: false },
    }),
    db.adminSession.deleteMany({ where: { adminId } }),
  ]);
  await startSession(adminId);
}

const samePassword = async (id: string, password: string) =>
  verifyPassword(
    password.slice(0, 200),
    (
      await db.admin.findUniqueOrThrow({
        where: { id },
        select: { passwordHash: true },
      })
    ).passwordHash
  );

/** The first sign-in, when the password was made up for them. */
export async function replaceTemporaryPassword(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!admin.temporary) redirect("/admin/account");

  const password = get(formData, "newPassword");
  const problem = passwordProblem(password, get(formData, "repeatPassword"));
  if (problem) return fail(problem);
  if (await samePassword(admin.id, password))
    return fail("Choose a password different from the temporary one.");
  await setPassword(admin.id, password);
  redirect("/admin");
}

export async function changePassword(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  const admin = await requireAdmin();
  if (await tooMany("password", 8, 15))
    return fail("Too many attempts. Please wait 15 minutes.");
  if (!(await samePassword(admin.id, get(formData, "currentPassword"))))
    return fail("Your current password isn't right.");

  const password = get(formData, "newPassword");
  const problem = passwordProblem(password, get(formData, "repeatPassword"));
  if (problem) return fail(problem);
  await setPassword(admin.id, password);
  return {
    errors: [],
    done: "Password changed. Any other devices have been signed out.",
  };
}

export async function saveDetails(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  const admin = await requireAdmin();
  const parsed = details.safeParse({
    name: get(formData, "name"),
    email: get(formData, "email"),
  });
  if (!parsed.success)
    return fail(...parsed.error.issues.map((issue) => issue.message));

  const { email, name } = parsed.data;
  if (email !== admin.email) {
    const taken = await db.admin.findUnique({ where: { email } });
    if (taken) return fail("Another account already uses that email.");
  }
  await db.admin.update({ where: { id: admin.id }, data: { name, email } });
  revalidatePath("/admin", "layout");
  return { errors: [], done: "Saved." };
}

/* ---------- Team, for owners ---------- */

const passwordNote = (name: string, password: string) =>
  `Temporary password for ${name}: ${password}\nPass it on privately. It is shown only once, and they'll choose their own when they sign in.`;

export async function addAdmin(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireOwner();
  const parsed = details.safeParse({
    name: get(formData, "name"),
    email: get(formData, "email"),
  });
  if (!parsed.success)
    return fail(...parsed.error.issues.map((issue) => issue.message));
  if (await db.admin.findUnique({ where: { email: parsed.data.email } }))
    return fail("Someone already has an account with that email.");

  const password = temporaryPassword();
  await db.admin.create({
    data: {
      ...parsed.data,
      owner: get(formData, "role") === "owner",
      passwordHash: await hashPassword(password),
    },
  });
  revalidatePath("/admin/team");
  return { errors: [], done: passwordNote(parsed.data.name, password) };
}

export async function resetPassword(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  const owner = await requireOwner();
  const id = get(formData, "id");
  if (id === owner.id) return fail("Change your own password under My account.");
  const person = await db.admin.findUnique({ where: { id } });
  if (!person) return fail("This account was removed.");

  const password = temporaryPassword();
  await db.$transaction([
    db.admin.update({
      where: { id },
      data: { passwordHash: await hashPassword(password), temporary: true },
    }),
    db.adminSession.deleteMany({ where: { adminId: id } }),
  ]);
  revalidatePath("/admin/team");
  return { errors: [], done: passwordNote(person.name, password) };
}

/** Owners can't remove themselves, so there is always one left. */
export async function removeAdmin(formData: FormData) {
  const owner = await requireOwner();
  await db.admin.deleteMany({
    where: { id: get(formData, "id"), NOT: { id: owner.id } },
  });
  revalidatePath("/admin/team");
}
