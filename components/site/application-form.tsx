"use client";

import { useActionState, type ReactNode } from "react";
import { Banknote, Building2, Mail, MapPin, Phone, User } from "lucide-react";
import { sendApplication, type FormState } from "@/app/actions";
import {
  Field,
  FormError,
  SubmitButton,
  SuccessCard,
  fieldGrid,
  formCard,
} from "@/components/forms/controls";
import { FileField } from "@/components/forms/file-field";
import { bringIntoView } from "./motion";

type Kind = "FUNDING" | "VOLUNTEER" | "OPPORTUNITY";

const wording = {
  FUNDING: {
    message: "What is the funding for?",
    hint: "Who it will help, what you plan to do, and by when.",
    file: "Proposal or budget (optional)",
    button: "Send funding request",
  },
  VOLUNTEER: {
    message: "How would you like to help?",
    hint: "Your skills, what you'd like to do, and when you are free.",
    file: "CV (optional)",
    button: "Send application",
  },
  OPPORTUNITY: {
    message: "Your application",
    hint: "Tell us why you, or your organization, are a good fit.",
    file: "CV, bid or proposal (optional)",
    button: "Send application",
  },
};

export function ApplicationForm({
  kind,
  opportunity = "",
  starter,
  children,
}: {
  kind: Kind;
  /** Slug of the job, tender or opportunity applied for. */
  opportunity?: string;
  /** Text already in the message box. */
  starter?: string;
  /** Heading shown above the fields. */
  children: ReactNode;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    sendApplication,
    { status: "idle" }
  );
  const text = wording[kind];

  if (state.status === "sent")
    return (
      <SuccessCard ref={bringIntoView} title="Application sent">
        Thank you. We&apos;ll read it and reply to the email address you gave.
      </SuccessCard>
    );

  const error = (name: string) => state.errors?.[name]?.[0];
  const kept = (name: string) => state.values?.[name];

  return (
    <form action={action} noValidate className={`${formCard} bg-white`}>
      {children}
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="opportunity" value={opportunity} />
      <div className={fieldGrid}>
        <Field name="name" label="Your name" icon={User} autoComplete="name" placeholder="Full name" defaultValue={kept("name")} error={error("name")} />
        <Field name="email" label="Email" type="email" icon={Mail} autoComplete="email" placeholder="you@example.com" defaultValue={kept("email")} error={error("email")} />
        <Field name="phone" label="Phone (optional)" type="tel" icon={Phone} autoComplete="tel" placeholder="+211 …" defaultValue={kept("phone")} error={error("phone")} />
        <Field name="location" label="Where you are (optional)" icon={MapPin} placeholder="Town or country" defaultValue={kept("location")} error={error("location")} />
        {kind !== "VOLUNTEER" && (
          <Field name="organization" label="Organization (optional)" icon={Building2} autoComplete="organization" defaultValue={kept("organization")} error={error("organization")} />
        )}
        {kind === "FUNDING" && (
          <Field name="amount" label="Amount needed (optional)" icon={Banknote} placeholder="For example, USD 2,000" defaultValue={kept("amount")} error={error("amount")} />
        )}
        {/* Remounts when the starting text changes, to show it. */}
        <Field
          key={starter}
          className="sm:col-span-2"
          name="message"
          label={text.message}
          hint={text.hint}
          rows={6}
          defaultValue={kept("message") ?? starter}
          error={error("message")}
        />
        <div className="sm:col-span-2">
          <FileField
            name="file"
            label={text.file}
            hint="PDF or Word, up to 3 MB"
            accept=".pdf,.doc,.docx"
            error={error("file")}
          />
        </div>
      </div>
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && (
        <div className="mt-6">
          <FormError>
            {state.message ?? "Please check the fields marked above."} If you
            attached a file, choose it again.
          </FormError>
        </div>
      )}
      <div className="mt-8">
        <SubmitButton pending={pending}>{text.button}</SubmitButton>
      </div>
    </form>
  );
}
