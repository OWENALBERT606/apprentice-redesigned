"use server";

import { Prisma } from "@prisma/client";
import { z } from "zod";
import { contactTopics } from "@/components/site/content";
import { getChild, getOpportunity, hasDatabase } from "@/lib/content";
import { frequencies } from "@/lib/labels";
import { deliver } from "@/lib/deliver";
import { tooMany } from "@/lib/limit";
import { db } from "@/prisma/db";

export type FormState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

const name = z.string().trim().min(1, "Enter your name.").max(100);
const email = z
  .string()
  .trim()
  .email("Enter an email address we can reply to.")
  .max(200);
const phone = z.string().trim().max(40, "Enter a shorter phone number.");
const short = z.string().trim().max(200, "Use 200 characters or fewer.");

const read = (formData: FormData, keys: string[]) =>
  Object.fromEntries(
    keys.map((key) => {
      const value = formData.get(key);
      return [key, typeof value === "string" ? value : ""];
    })
  );

const notSent = (
  values: Record<string, string>,
  message = "Your message wasn't sent. Please try again in a little while."
): FormState => ({ status: "error", message, values });

/** Ten an hour is plenty for a person, and slows down a script. */
async function sendingTooOften() {
  if (!hasDatabase()) return false;
  try {
    return await tooMany("form", 10, 60);
  } catch (error) {
    console.error("Form limit:", error);
    return false;
  }
}

const messageSchema = z.object({
  name,
  email,
  phone,
  topic: z.string(),
  message: z.string().trim().min(1, "Write a short message.").max(5000),
});

export async function sendMessage(
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const values = read(formData, Object.keys(messageSchema.shape));

  // Honeypot: people never see this field, so only bots fill it in.
  if (formData.get("website")) return { status: "sent" };

  const parsed = messageSchema.safeParse(values);
  if (!parsed.success)
    return {
      status: "error",
      errors: parsed.error.flatten().fieldErrors,
      values,
    };
  if (await sendingTooOften())
    return notSent(values, "You've sent several messages. Please try again in an hour.");

  const { name, email, phone, topic, message } = parsed.data;
  const subject =
    contactTopics.find((t) => t.value === topic)?.label ?? "Website message";

  const delivered = await deliver(
    () =>
      topic === "donate"
        ? db.donation.create({
            data: { name, email, phone: phone || null, note: message },
          })
        : db.message.create({
            data: { name, email, phone: phone || null, subject, text: message },
          }),
    {
      subject: `${subject} (${name})`,
      replyTo: email,
      text: `From: ${name} <${email}>\n${phone ? `Phone: ${phone}\n` : ""}Subject: ${subject}\n\n${message}`,
    }
  );
  return delivered ? { status: "sent" } : notSent(values);
}

const applicationSchema = z.object({
  kind: z.enum(["FUNDING", "VOLUNTEER", "OPPORTUNITY"]),
  opportunity: z.string().max(200),
  name,
  email,
  phone,
  organization: short,
  location: short,
  amount: short,
  message: z.string().trim().min(1, "Tell us a little more.").max(8000),
});

const MAX_FILE = 3 * 1024 * 1024;
const fileTypes = [
  { ext: "pdf", type: "application/pdf", starts: "25504446" },
  { ext: "doc", type: "application/msword", starts: "d0cf11e0" },
  {
    ext: "docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    starts: "504b0304",
  },
];

/** Checks the file's contents as well as its name. */
async function readFile(formData: FormData) {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return {};
  if (file.size > MAX_FILE) return { error: "Choose a file smaller than 3 MB." };
  const data = Buffer.from(await file.arrayBuffer());
  const match = fileTypes.find(
    ({ ext, starts }) =>
      file.name.toLowerCase().endsWith(`.${ext}`) &&
      data.subarray(0, 4).toString("hex") === starts
  );
  if (!match) return { error: "Choose a PDF or Word document." };
  return { file: { name: file.name.slice(-120), type: match.type, data } };
}

export async function sendApplication(
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const values = read(formData, Object.keys(applicationSchema.shape));
  if (formData.get("website")) return { status: "sent" };

  const parsed = applicationSchema.safeParse(values);
  const { file, error } = await readFile(formData);
  if (!parsed.success || error)
    return {
      status: "error",
      errors: {
        ...parsed.error?.flatten().fieldErrors,
        ...(error && { file: [error] }),
      },
      values,
    };

  const { kind, opportunity: slug, ...details } = parsed.data;
  let subject = kind === "FUNDING" ? "Funding request" : "Volunteer application";
  let opportunityId: string | null = null;
  if (kind === "OPPORTUNITY") {
    const opportunity = await getOpportunity(slug).catch(() => null);
    if (!opportunity)
      return notSent(values, "This listing has closed, so we can't accept new applications for it.");
    opportunityId = opportunity.id;
    subject = opportunity.title;
  }
  if (await sendingTooOften())
    return notSent(values, "You've sent several applications. Please try again in an hour.");

  const optional = (text: string) => text || null;
  const delivered = await deliver(
    () =>
      db.application.create({
        data: {
          kind,
          opportunityId,
          subject,
          name: details.name,
          email: details.email,
          phone: optional(details.phone),
          organization: optional(details.organization),
          location: optional(details.location),
          amount: optional(details.amount),
          message: details.message,
          fileName: file?.name,
          fileType: file?.type,
          fileData: file && new Uint8Array(file.data),
        } satisfies Prisma.ApplicationUncheckedCreateInput,
      }),
    {
      subject: `${subject} (${details.name})`,
      replyTo: details.email,
      text: [
        `${subject}\n`,
        `Name: ${details.name}`,
        `Email: ${details.email}`,
        details.phone && `Phone: ${details.phone}`,
        details.organization && `Organization: ${details.organization}`,
        details.location && `Location: ${details.location}`,
        details.amount && `Amount: ${details.amount}`,
        `\n${details.message}`,
      ]
        .filter(Boolean)
        .join("\n"),
      attachment: file && { filename: file.name, content: file.data },
    }
  );
  return delivered
    ? { status: "sent" }
    : notSent(values, "Your application wasn't sent. Please try again in a little while.");
}

const offerSchema = z.object({
  child: z.string().max(200),
  name,
  email,
  phone,
  location: short,
  frequency: z.enum(Object.keys(frequencies) as [keyof typeof frequencies], {
    message: "Choose how you'd like to give.",
  }),
  message: z.string().trim().max(3000, "Shorten your message."),
});

export async function offerSponsorship(
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const values = read(formData, Object.keys(offerSchema.shape));
  if (formData.get("website")) return { status: "sent" };

  const parsed = offerSchema.safeParse(values);
  if (!parsed.success)
    return { status: "error", errors: parsed.error.flatten().fieldErrors, values };

  const child = await getChild(parsed.data.child).catch(() => null);
  if (!child) return notSent(values, "This child's page has been taken down.");
  if (child.sponsored)
    return notSent(values, `${child.firstName} already has a sponsor. Thank you for wanting to help.`);
  if (await sendingTooOften())
    return notSent(values, "You've sent several offers. Please try again in an hour.");

  const { name, email, phone, location, frequency, message } = parsed.data;
  const delivered = await deliver(
    () =>
      db.sponsorshipOffer.create({
        data: {
          childId: child.id,
          childName: child.firstName,
          name,
          email,
          phone: phone || null,
          location: location || null,
          frequency: frequencies[frequency],
          message: message || null,
        },
      }),
    {
      subject: `Offer to sponsor ${child.firstName} (${name})`,
      replyTo: email,
      text: [
        `Offer to sponsor ${child.firstName}\n`,
        `Name: ${name}`,
        `Email: ${email}`,
        phone && `Phone: ${phone}`,
        location && `Location: ${location}`,
        `Giving: ${frequencies[frequency]}`,
        message && `\n${message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    }
  );
  return delivered
    ? { status: "sent" }
    : notSent(values, "Your offer wasn't sent. Please try again in a little while.");
}
