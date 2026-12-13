"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, type ReactNode } from "react";
import { sendMessage, type FormState } from "@/app/actions";
import { contactTopics } from "./content";
import { bringIntoView } from "./motion";

type FieldName = "name" | "email" | "phone" | "message";

const field =
  "mt-2 block w-full rounded-lg border-[#75879f] bg-white px-4 py-3 text-brand-navy focus:border-brand-blue focus:ring-brand-blue";

export function ContactForm({
  children,
  className = "bg-brand-mist",
  defaultTopic = "other",
  programs = [],
}: {
  /** Heading shown above the fields. */
  children?: ReactNode;
  className?: string;
  defaultTopic?: string;
  /** Programs that a ?program= link may add to the message. */
  programs?: { slug: string; title: string }[];
}) {
  const search = useSearchParams();
  const topic =
    contactTopics.find((t) => t.value === search.get("topic"))?.value ??
    defaultTopic;
  const program = programs.find((p) => p.slug === search.get("program"));
  const [state, action, pending] = useActionState<FormState, FormData>(
    sendMessage,
    { status: "idle" }
  );

  if (state.status === "sent") {
    return (
      <div ref={bringIntoView} role="status" className={`rounded-[20px] p-8 sm:p-10 ${className}`}>
        <p className="text-2xl font-semibold">Message sent</p>
        <p className="mt-2 text-brand-slate">
          Thank you for writing to us. We&apos;ll reply to the email address you
          gave.
        </p>
      </div>
    );
  }

  const error = (name: FieldName) => {
    const text = state.errors?.[name]?.[0];
    return text ? (
      <p
        id={`${name}-error`}
        className="mt-1.5 text-sm font-medium text-red-700"
      >
        {text}
      </p>
    ) : null;
  };
  const props = (name: FieldName) => ({
    id: name,
    name,
    defaultValue: state.values?.[name],
    className: field,
    ...(state.errors?.[name] && {
      "aria-invalid": true,
      "aria-describedby": `${name}-error`,
    }),
  });

  return (
    <form
      action={action}
      noValidate
      className={`rounded-[20px] p-6 sm:p-10 ${className}`}
    >
      {children}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">
            Your name
          </label>
          <input autoComplete="name" {...props("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email" className="font-medium">
            Email
          </label>
          <input type="email" autoComplete="email" {...props("email")} />
          {error("email")}
        </div>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-medium">
            Phone (optional)
          </label>
          <input type="tel" autoComplete="tel" {...props("phone")} />
          {error("phone")}
        </div>
        <div>
          <label htmlFor="topic" className="font-medium">
            What is this about?
          </label>
          {/* Remount when a "Donate" or "Volunteer" link changes the topic. */}
          <select
            key={`${topic}-${state.values?.topic}`}
            id="topic"
            name="topic"
            defaultValue={state.values?.topic ?? topic}
            className={field}
          >
            {contactTopics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="font-medium">
          Message
        </label>
        {/* Remounts when a program is picked, to show the new text. */}
        <textarea
          key={program?.slug}
          rows={5}
          {...props("message")}
          defaultValue={
            state.values?.message ??
            (program && `I'd like to support: ${program.title}.\n`)
          }
        />
        {error("message")}
      </div>
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message && (
        <p role="alert" className="mt-5 font-medium text-red-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-6 rounded-lg bg-brand-blue px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
