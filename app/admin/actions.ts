"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { deleteStored, storePicture } from "@/lib/storage";
import { db } from "@/prisma/db";

export type AdminState = {
  errors: string[];
  /** Shown when the form stays on the page after saving. */
  done?: string;
};

const get = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

/** Refreshes every public page, so changes show straight away. */
const refreshSite = () => revalidatePath("/", "layout");

/* ---------- Shared pieces ---------- */

const title = z.string().min(3, "Enter a title.").max(160, "Shorten the title to 160 characters.");
const summary = z.string().min(10, "Write a short summary.").max(300, "Shorten the summary to 300 characters.");
const body = z.string().min(10, "Write the full text.").max(50_000);
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
  .transform((value) => new Date(`${value}T00:00:00Z`))
  .refine((value) => !Number.isNaN(value.getTime()), "Choose a valid date.");
const optionalDay = z.union([z.literal("").transform(() => null), day]);

const problems = (error: z.ZodError): AdminState => ({
  errors: [...new Set(error.issues.map((issue) => issue.message))],
});

const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[̀-ͯ'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70)
    .replace(/-$/, "") || "item";

async function freeSlug(text: string, taken: (slug: string) => Promise<unknown>) {
  const base = slugify(text);
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!(await taken(slug))) return slug;
  }
}

const imageTypes = [
  { type: "image/jpeg", test: (hex: string) => hex.startsWith("ffd8ff") },
  { type: "image/png", test: (hex: string) => hex.startsWith("89504e47") },
  {
    type: "image/webp",
    test: (hex: string) =>
      hex.startsWith("52494646") && hex.slice(16, 24) === "57454250",
  },
];

/** Reads the picture from a PhotoField. `null` means none was chosen. */
async function readPhoto(formData: FormData) {
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) return null;
  const data = new Uint8Array(await file.arrayBuffer());
  const start = Buffer.from(data.subarray(0, 12)).toString("hex");
  const type = imageTypes.find((image) => image.test(start))?.type;
  const width = Number(get(formData, "photoWidth"));
  const height = Number(get(formData, "photoHeight"));
  if (!type || !(width > 0) || !(height > 0))
    return { error: "Choose a JPG, PNG or WebP picture." };
  return { data, type, width: Math.round(width), height: Math.round(height) };
}

/** Sends a chosen picture to storage. Returns an `error` message instead of throwing. */
async function upload(photo: NonNullable<Awaited<ReturnType<typeof readPhoto>>> & { data: Uint8Array<ArrayBuffer> }) {
  try {
    return await storePicture(photo);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "The picture could not be saved." };
  }
}

/** Removes a picture once nothing uses it and it isn't in the gallery. */
async function dropUnused(id: string | null | undefined) {
  if (!id) return;
  const photo = await db.photo.findFirst({
    where: { id, inGallery: false, posts: { none: {} }, children: { none: {} } },
    select: { key: true },
  });
  if (!photo) return;
  await db.photo.deleteMany({ where: { id } });
  if (photo.key) await deleteStored([photo.key]);
}

/* ---------- Campaigns and stories ---------- */

const postSchema = z.object({
  kind: z.enum(["CAMPAIGN", "STORY"]),
  title,
  summary,
  body,
  date: day,
  alt: z.string().max(200, "Shorten the photo description."),
});

const postPath = (kind: "CAMPAIGN" | "STORY") =>
  kind === "CAMPAIGN" ? "/admin/campaigns" : "/admin/stories";

export async function savePost(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const id = get(formData, "id");
  const parsed = postSchema.safeParse(
    Object.fromEntries(
      Object.keys(postSchema.shape).map((key) => [key, get(formData, key)])
    )
  );
  if (!parsed.success) return problems(parsed.error);

  const photo = await readPhoto(formData);
  if (photo && "error" in photo) return { errors: [photo.error!] };

  const { alt, kind, ...fields } = parsed.data;
  const existing = id ? await db.post.findUnique({ where: { id } }) : null;
  if (id && !existing) return { errors: ["This was deleted by someone else."] };
  if (!photo && !existing?.photoId) return { errors: ["Add a photo."] };
  if (!alt) return { errors: ["Describe what the photo shows."] };

  const oldPhoto = existing?.photoId;
  const stored = photo ? await upload(photo as Parameters<typeof upload>[0]) : null;
  if (stored && "error" in stored) return { errors: [stored.error] };
  await db.$transaction(async (tx) => {
    const photoId = stored
      ? (await tx.photo.create({ data: { ...stored, alt } })).id
      : oldPhoto!;
    if (!stored) await tx.photo.update({ where: { id: photoId }, data: { alt } });

    const data = {
      ...fields,
      photoId,
      published: formData.get("published") === "on",
    };
    if (existing) await tx.post.update({ where: { id }, data });
    else
      await tx.post.create({
        data: {
          ...data,
          kind,
          slug: await freeSlug(fields.title, (slug) =>
            tx.post.findUnique({ where: { kind_slug: { kind, slug } }, select: { id: true } })
          ),
        },
      });
  });
  if (photo) await dropUnused(oldPhoto);

  refreshSite();
  redirect(`${postPath(existing?.kind ?? kind)}?saved=1`);
}

export async function deletePost(formData: FormData) {
  await requireAdmin();
  const post = await db.post.delete({ where: { id: get(formData, "id") } });
  await dropUnused(post.photoId);
  refreshSite();
  redirect(postPath(post.kind));
}

/* ---------- Jobs, tenders and opportunities ---------- */

const opportunitySchema = z.object({
  kind: z.enum(["JOB", "TENDER", "FUNDING", "OTHER"]),
  title,
  summary,
  body,
  location: z.string().max(120).transform((text) => text || null),
  deadline: optionalDay,
});

export async function saveOpportunity(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const id = get(formData, "id");
  const parsed = opportunitySchema.safeParse(
    Object.fromEntries(
      Object.keys(opportunitySchema.shape).map((key) => [key, get(formData, key)])
    )
  );
  if (!parsed.success) return problems(parsed.error);

  const data = {
    ...parsed.data,
    published: formData.get("published") === "on",
  };
  if (id) {
    const { count } = await db.opportunity.updateMany({ where: { id }, data });
    if (!count) return { errors: ["This was deleted by someone else."] };
  } else {
    await db.opportunity.create({
      data: {
        ...data,
        slug: await freeSlug(data.title, (slug) =>
          db.opportunity.findUnique({ where: { slug }, select: { id: true } })
        ),
      },
    });
  }
  refreshSite();
  redirect("/admin/opportunities?saved=1");
}

export async function deleteOpportunity(formData: FormData) {
  await requireAdmin();
  await db.opportunity.delete({ where: { id: get(formData, "id") } });
  refreshSite();
  redirect("/admin/opportunities");
}

/* ---------- Applications ---------- */

export async function updateApplication(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const parsed = z
    .object({
      status: z.enum(["NEW", "REVIEWING", "ACCEPTED", "DECLINED"]),
      notes: z.string().max(5000, "Shorten the notes."),
    })
    .safeParse({
      status: get(formData, "status"),
      notes: get(formData, "notes"),
    });
  if (!parsed.success) return problems(parsed.error);
  await db.application.update({
    where: { id: get(formData, "id") },
    data: { status: parsed.data.status, notes: parsed.data.notes || null },
  });
  redirect("/admin/applications?saved=1");
}

export async function deleteApplication(formData: FormData) {
  await requireAdmin();
  await db.application.delete({ where: { id: get(formData, "id") } });
  redirect("/admin/applications");
}

/* ---------- Donations ---------- */

const optionalText = (max: number) =>
  z.string().max(max).transform((text) => text || null);

const donationSchema = z.object({
  name: z.string().min(1, "Enter the donor's name.").max(120),
  email: z
    .union([z.literal(""), z.string().email("Check the email address.")])
    .transform((text) => text || null),
  phone: optionalText(40),
  amount: z
    .string()
    .transform((text) => text.replace(/[,\s]/g, ""))
    .refine(
      (text) => text === "" || /^\d{1,12}(\.\d{1,2})?$/.test(text),
      "Enter the amount as a number, such as 250 or 99.50."
    )
    .transform((text) => (text ? new Prisma.Decimal(text) : null)),
  currency: z
    .string()
    .transform((text) => text.toUpperCase())
    .refine((text) => /^[A-Z]{3}$/.test(text), "Use a three-letter currency, such as USD or SSP."),
  method: optionalText(80),
  note: optionalText(5000),
  status: z.enum(["PLEDGED", "RECEIVED", "CANCELLED"]),
  date: day,
});

export async function saveDonation(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const id = get(formData, "id");
  const parsed = donationSchema.safeParse(
    Object.fromEntries(
      Object.keys(donationSchema.shape).map((key) => [key, get(formData, key)])
    )
  );
  if (!parsed.success) return problems(parsed.error);
  if (parsed.data.status === "RECEIVED" && !parsed.data.amount)
    return { errors: ["Enter the amount you received."] };

  if (id) await db.donation.update({ where: { id }, data: parsed.data });
  else await db.donation.create({ data: parsed.data });
  redirect("/admin/donations?saved=1");
}

export async function deleteDonation(formData: FormData) {
  await requireAdmin();
  await db.donation.delete({ where: { id: get(formData, "id") } });
  redirect("/admin/donations");
}

/* ---------- Messages ---------- */

export async function setMessageRead(formData: FormData) {
  await requireAdmin();
  await db.message.update({
    where: { id: get(formData, "id") },
    data: { read: get(formData, "read") === "true" },
  });
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(formData: FormData) {
  await requireAdmin();
  await db.message.delete({ where: { id: get(formData, "id") } });
  revalidatePath("/admin", "layout");
}

/* ---------- Gallery ---------- */

export async function addGalleryPhoto(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const alt = get(formData, "alt").slice(0, 200);
  const photo = await readPhoto(formData);
  if (!photo) return { errors: ["Choose a photo."] };
  if ("error" in photo) return { errors: [photo.error!] };
  if (!alt) return { errors: ["Describe what the photo shows."] };
  const stored = await upload(photo as Parameters<typeof upload>[0]);
  if ("error" in stored) return { errors: [stored.error] };
  await db.photo.create({ data: { ...stored, alt, inGallery: true } });
  refreshSite();
  redirect("/admin/gallery?saved=1");
}

export async function removeGalleryPhoto(formData: FormData) {
  await requireAdmin();
  const id = get(formData, "id");
  await db.photo.update({ where: { id }, data: { inGallery: false } });
  await dropUnused(id);
  refreshSite();
}

/* ---------- Sponsor a child ---------- */

const childSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Enter the child's first name.")
    .max(40, "Use the first name only.")
    .refine((name) => !/\s/.test(name), "Use the first name only, without a surname."),
  birthYear: z.coerce
    .number({ message: "Enter the year of birth." })
    .int("Enter the year of birth.")
    .min(new Date().getUTCFullYear() - 18, "Sponsorship is for children under 18.")
    .max(new Date().getUTCFullYear(), "Check the year of birth."),
  area: z.string().trim().min(2, "Enter a general area, such as a town or county.").max(80),
  summary,
  story: body,
  support: optionalText(200),
  alt: z.string().max(200, "Shorten the photo description."),
});

export async function saveChild(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const id = get(formData, "id");
  const parsed = childSchema.safeParse(
    Object.fromEntries(
      Object.keys(childSchema.shape).map((key) => [key, get(formData, key)])
    )
  );
  if (!parsed.success) return problems(parsed.error);
  if (formData.get("consent") !== "on")
    return { errors: ["Confirm that a parent or guardian has agreed."] };

  const photo = await readPhoto(formData);
  if (photo && "error" in photo) return { errors: [photo.error!] };
  const existing = id ? await db.child.findUnique({ where: { id } }) : null;
  if (id && !existing) return { errors: ["This was deleted by someone else."] };
  if (!photo && !existing?.photoId) return { errors: ["Add a photo."] };

  const { alt, ...fields } = parsed.data;
  if (!alt) return { errors: ["Describe what the photo shows."] };
  const oldPhoto = existing?.photoId;
  const stored = photo ? await upload(photo as Parameters<typeof upload>[0]) : null;
  if (stored && "error" in stored) return { errors: [stored.error] };
  await db.$transaction(async (tx) => {
    const photoId = stored
      ? (await tx.photo.create({ data: { ...stored, alt } })).id
      : oldPhoto!;
    if (!stored) await tx.photo.update({ where: { id: photoId }, data: { alt } });
    const data = {
      ...fields,
      photoId,
      published: formData.get("published") === "on",
      sponsored: formData.get("sponsored") === "on",
    };
    if (existing) await tx.child.update({ where: { id }, data });
    else
      await tx.child.create({
        data: {
          ...data,
          slug: await freeSlug(fields.firstName, (slug) =>
            tx.child.findUnique({ where: { slug }, select: { id: true } })
          ),
        },
      });
  });
  if (photo) await dropUnused(oldPhoto);

  refreshSite();
  redirect("/admin/children?saved=1");
}

export async function deleteChild(formData: FormData) {
  await requireAdmin();
  const child = await db.child.delete({ where: { id: get(formData, "id") } });
  await dropUnused(child.photoId);
  refreshSite();
  redirect("/admin/children");
}

export async function updateOffer(
  _previous: AdminState,
  formData: FormData
): Promise<AdminState> {
  await requireAdmin();
  const parsed = z
    .object({
      status: z.enum(["NEW", "CONTACTED", "CONFIRMED", "DECLINED"]),
      notes: z.string().max(5000, "Shorten the notes."),
    })
    .safeParse({ status: get(formData, "status"), notes: get(formData, "notes") });
  if (!parsed.success) return problems(parsed.error);

  const offer = await db.sponsorshipOffer.update({
    where: { id: get(formData, "id") },
    data: { status: parsed.data.status, notes: parsed.data.notes || null },
  });
  // A confirmed sponsor means the child no longer needs one.
  if (parsed.data.status === "CONFIRMED" && offer.childId) {
    await db.child.update({
      where: { id: offer.childId },
      data: { sponsored: true },
    });
    refreshSite();
  }
  redirect("/admin/sponsorships?saved=1");
}

export async function deleteOffer(formData: FormData) {
  await requireAdmin();
  await db.sponsorshipOffer.delete({ where: { id: get(formData, "id") } });
  redirect("/admin/sponsorships");
}
