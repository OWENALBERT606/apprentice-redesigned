"use client";

import { useActionState, type ReactNode } from "react";
import { Mail, MapPin, Phone, User } from "lucide-react";
import { offerSponsorship, type FormState } from "@/app/actions";
import {
  Field,
  FormError,
  SubmitButton,
  SuccessCard,
  fieldGrid,
  formCard,
} from "@/components/forms/controls";
import { frequencies } from "@/lib/labels";
import { bringIntoView } from "./motion";

export function SponsorForm({
  child,
  firstName,
  children,
}: {
  /** The child's slug. */
  child: string;
  firstName: string;
  /** Heading shown above the fields. */
  children: ReactNode;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    offerSponsorship,
    { status: "idle" }
  );

  if (state.status === "sent")
    return (
      <SuccessCard ref={bringIntoView} title="Thank you">
        We&apos;ve received your offer to sponsor {firstName}. We&apos;ll reply
        by email with the next steps.
      </SuccessCard>
    );

  const error = (name: string) => state.errors?.[name]?.[0];
  const kept = (name: string) => state.values?.[name];

  return (
    <form action={action} noValidate className={`${formCard} bg-white`}>
      {children}
      <input type="hidden" name="child" value={child} />
      <div className={fieldGrid}>
        <Field name="name" label="Your name" icon={User} autoComplete="name" placeholder="Full name" defaultValue={kept("name")} error={error("name")} />
        <Field name="email" label="Email" type="email" icon={Mail} autoComplete="email" placeholder="you@example.com" defaultValue={kept("email")} error={error("email")} />
        <Field name="phone" label="Phone (optional)" type="tel" icon={Phone} autoComplete="tel" placeholder="+211 …" defaultValue={kept("phone")} error={error("phone")} />
        <Field name="location" label="Where you live (optional)" icon={MapPin} autoComplete="country-name" placeholder="Town or country" defaultValue={kept("location")} error={error("location")} />
        <Field
          className="sm:col-span-2"
          name="frequency"
          label="How would you like to give?"
          options={frequencies}
          defaultValue={kept("frequency") ?? "monthly"}
          error={error("frequency")}
        />
        <Field
          className="sm:col-span-2"
          name="message"
          label="Anything you'd like us to know? (optional)"
          rows={4}
          defaultValue={kept("message")}
          error={error("message")}
        />
      </div>
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && (
        <div className="mt-6">
          <FormError>{state.message ?? "Please check the fields marked above."}</FormError>
        </div>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <SubmitButton pending={pending}>Offer to sponsor {firstName}</SubmitButton>
        <p className="text-sm text-brand-slate">
          No payment is taken here. We&apos;ll be in touch first.
        </p>
      </div>
    </form>
  );
}
