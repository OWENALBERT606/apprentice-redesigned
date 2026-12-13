"use client";

import { useActionState, type ReactNode } from "react";
import { sendApplication, type FormState } from "@/app/actions";
import { bringIntoView } from "./motion";

type Kind = "FUNDING" | "VOLUNTEER" | "OPPORTUNITY";

const input =
  "mt-2 block w-full rounded-lg border-[#75879f] bg-white px-4 py-3 text-brand-navy focus:border-brand-blue focus:ring-brand-blue";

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
      <div ref={bringIntoView} role="status" className="rounded-[20px] bg-white p-8 sm:p-10">
        <p className="text-2xl font-semibold">Application sent</p>
        <p className="mt-2 text-brand-slate">
          Thank you. We&apos;ll read it and reply to the email address you gave.
        </p>
      </div>
    );

  const props = (name: string) => ({
    id: name,
    name,
    defaultValue: state.values?.[name],
    ...check(name),
  });
  const check = (name: string) =>
    state.errors?.[name] && {
      "aria-invalid": true,
      "aria-describedby": `${name}-error`,
    };
  const field = (name: string, label: string, control: ReactNode) => (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {control}
      {state.errors?.[name] && (
        <p
          id={`${name}-error`}
          className="mt-1.5 text-sm font-medium text-red-700"
        >
          {state.errors[name]?.[0]}
        </p>
      )}
    </div>
  );

  return (
    <form
      action={action}
      noValidate
      className="rounded-[20px] bg-white p-6 sm:p-10"
    >
      {children}
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="opportunity" value={opportunity} />
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Your name", <input autoComplete="name" className={input} {...props("name")} />)}
        {field("email", "Email", <input type="email" autoComplete="email" className={input} {...props("email")} />)}
        {field("phone", "Phone (optional)", <input type="tel" autoComplete="tel" className={input} {...props("phone")} />)}
        {field("location", "Where you are (optional)", <input className={input} {...props("location")} />)}
        {kind !== "VOLUNTEER" &&
          field(
            "organization",
            "Organization (optional)",
            <input autoComplete="organization" className={input} {...props("organization")} />
          )}
        {kind === "FUNDING" &&
          field(
            "amount",
            "Amount needed (optional)",
            <input placeholder="For example, USD 2,000" className={input} {...props("amount")} />
          )}
      </div>
      <div className="mt-5">
        {field(
          "message",
          text.message,
          <>
            <p className="mt-1 text-brand-slate">{text.hint}</p>
            {/* Remounts when the starting text changes, to show it. */}
            <textarea
              key={starter}
              rows={6}
              className={input}
              {...props("message")}
              defaultValue={state.values?.message ?? starter}
            />
          </>
        )}
      </div>
      <div className="mt-5">
        {field(
          "file",
          text.file,
          <>
            <p className="mt-1 text-brand-slate">PDF or Word, up to 3 MB.</p>
            <input
              id="file"
              name="file"
              type="file"
              accept=".pdf,.doc,.docx"
              className="mt-2 block w-full rounded-lg border border-[#75879f] bg-white text-brand-slate file:mr-4 file:cursor-pointer file:border-0 file:bg-brand-mist file:px-4 file:py-3 file:font-semibold file:text-brand-navy"
              {...check("file")}
            />
          </>
        )}
      </div>
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && (
        <p role="alert" className="mt-5 font-medium text-red-700">
          {state.message ?? "Please check the fields marked above."} If you
          attached a file, choose it again.
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-6 rounded-lg bg-brand-blue px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:opacity-60"
      >
        {pending ? "Sending…" : text.button}
      </button>
    </form>
  );
}
