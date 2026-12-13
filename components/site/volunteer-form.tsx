"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { ApplicationForm } from "./application-form";

/** The way to help named by ?help= in the address starts off the message. */
export function VolunteerForm({
  ways,
  children,
}: {
  ways: { key: string; title: string }[];
  children: ReactNode;
}) {
  const requested = useSearchParams().get("help");
  const chosen = ways.find((way) => way.key === requested);

  return (
    <ApplicationForm
      kind="VOLUNTEER"
      starter={chosen && `I'd like to help with: ${chosen.title}.\n`}
    >
      {children}
    </ApplicationForm>
  );
}
