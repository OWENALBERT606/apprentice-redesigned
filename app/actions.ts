"use server";

import { Resend } from "resend";
import { z } from "zod";
import { contactTopics } from "@/components/site/content";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.string().trim().email("Enter an email address we can reply to."),
  phone: z.string().trim().max(40, "Enter a shorter phone number."),
  topic: z.string(),
  message: z.string().trim().min(1, "Write a short message.").max(5000),
});

type Field = keyof z.infer<typeof schema>;

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<Field, string[]>>;
  values?: Partial<Record<Field, string>>;
};

export async function sendMessage(
  _previous: ContactState,
  formData: FormData
): Promise<ContactState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const values = {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    topic: text("topic"),
    message: text("message"),
  };

  // Honeypot: people never see this field, so only bots fill it in.
  if (text("website")) return { status: "sent" };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      errors: parsed.error.flatten().fieldErrors,
      values,
    };
  }

  const failed: ContactState = {
    status: "error",
    message: "Your message wasn't sent. Please try again in a little while.",
    values,
  };

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error(
      "Contact form: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL."
    );
    return failed;
  }

  const { name, email, phone, topic, message } = parsed.data;
  const subject =
    contactTopics.find((t) => t.value === topic)?.label ?? "Website message";

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `${subject} (${name.replace(/\s+/g, " ")})`,
      text: `From: ${name} <${email}>\n${phone ? `Phone: ${phone}\n` : ""}Subject: ${subject}\n\n${message}`,
    });
    if (error) throw error;
    return { status: "sent" };
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return failed;
  }
}
