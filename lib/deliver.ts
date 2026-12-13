import "server-only";
import { Resend } from "resend";
import { hasDatabase } from "./content";

type Email = {
  subject: string;
  text: string;
  replyTo: string;
  attachment?: { filename: string; content: Buffer };
};

async function sendEmail({ subject, text, replyTo, attachment }: Email) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return false;
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo,
    subject: subject.replace(/\s+/g, " "),
    text,
    attachments: attachment && [attachment],
  });
  if (error) throw error;
  return true;
}

/**
 * Saves a form submission for the dashboard and emails it to the team.
 * True when at least one of the two worked, so nothing is lost silently.
 */
export async function deliver(save: () => Promise<unknown>, email: Email) {
  const results = await Promise.allSettled([
    hasDatabase() ? save().then(() => true) : Promise.resolve(false),
    sendEmail(email),
  ]);
  for (const result of results)
    if (result.status === "rejected")
      console.error("Form submission:", result.reason);

  const delivered = results.some(
    (result) => result.status === "fulfilled" && result.value
  );
  if (!delivered)
    console.error(
      "Form submission lost: set DATABASE_URL, or RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL."
    );
  return delivered;
}
