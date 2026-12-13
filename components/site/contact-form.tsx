"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, type ReactNode } from "react";
import { Mail, Phone, User } from "lucide-react";
import { sendMessage, type FormState } from "@/app/actions";
import {
  Field,
  FormError,
  SubmitButton,
  SuccessCard,
  fieldGrid,
  formCard,
} from "@/components/forms/controls";
import { contactTopics } from "./content";
import { bringIntoView } from "./motion";

const topics = Object.fromEntries(contactTopics.map((t) => [t.value, t.label]));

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

  if (state.status === "sent")
    return (
      <SuccessCard ref={bringIntoView} title="Message sent" className={className}>
        Thank you for writing to us. We&apos;ll reply to the email address you
        gave.
      </SuccessCard>
    );

  const error = (name: string) => state.errors?.[name]?.[0];

  return (
    <form action={action} noValidate className={`${formCard} ${className}`}>
      {children}
      <div className={fieldGrid}>
        <Field
          name="name"
          label="Your name"
          icon={User}
          autoComplete="name"
          placeholder="Full name"
          defaultValue={state.values?.name}
          error={error("name")}
        />
        <Field
          name="email"
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.values?.email}
          error={error("email")}
        />
        <Field
          name="phone"
          label="Phone (optional)"
          type="tel"
          icon={Phone}
          autoComplete="tel"
          placeholder="+211 …"
          defaultValue={state.values?.phone}
          error={error("phone")}
        />
        {/* Remounts when a "Donate" or "Volunteer" link changes the topic. */}
        <Field
          key={`${topic}-${state.values?.topic}`}
          name="topic"
          label="What is this about?"
          options={topics}
          defaultValue={state.values?.topic ?? topic}
        />
        {/* Remounts when a program is picked, to show the new text. */}
        <Field
          key={program?.slug}
          className="sm:col-span-2"
          name="message"
          label="Message"
          rows={5}
          placeholder="How can we help?"
          defaultValue={
            state.values?.message ??
            (program && `I'd like to support: ${program.title}.\n`)
          }
          error={error("message")}
        />
      </div>
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message && (
        <div className="mt-6">
          <FormError>{state.message}</FormError>
        </div>
      )}
      <div className="mt-8">
        <SubmitButton pending={pending}>Send message</SubmitButton>
      </div>
    </form>
  );
}
