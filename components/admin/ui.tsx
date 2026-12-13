import Link from "next/link";
import type { ReactNode } from "react";
import { inputClass } from "./styles";

export function PageTitle({
  title,
  children,
}: {
  title: string;
  /** Buttons shown beside the title. */
  children?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      {children}
    </div>
  );
}

export function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-lg bg-brand-blue px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-deep"
    >
      {children}
    </Link>
  );
}

export function Saved({ show }: { show: boolean }) {
  return show ? (
    <p role="status" className="mb-6 rounded-lg bg-green-50 px-4 py-3 font-medium text-green-900">
      Saved.
    </p>
  ) : null;
}

const tones = {
  good: "bg-green-100 text-green-900",
  wait: "bg-amber-100 text-amber-900",
  info: "bg-sky-100 text-sky-900",
  off: "bg-slate-200 text-slate-800",
};

export function Status({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-md px-2.5 py-1 text-sm font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-5 sm:p-7 ${className}`}>{children}</div>;
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white">
      <table className="w-full min-w-[640px] text-left">
        <thead>
          <tr className="border-b border-brand-navy/15 text-brand-slate">
            {head.map((title) => (
              <th key={title} scope="col" className="px-5 py-3.5 font-medium">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-navy/10 [&_td]:px-5 [&_td]:py-3.5">{children}</tbody>
      </table>
    </div>
  );
}

export function Nothing({ children }: { children: ReactNode }) {
  return <Panel className="py-14 text-center text-lg text-brand-slate">{children}</Panel>;
}

export function Field({
  name,
  label,
  hint,
  value = "",
  type = "text",
  rows,
  required,
  options,
  maxLength,
  autoComplete,
}: {
  name: string;
  label: string;
  hint?: ReactNode;
  value?: string;
  type?: string;
  /** Makes it a text box of this many lines. */
  rows?: number;
  required?: boolean;
  /** Makes it a choice. */
  options?: Record<string, string>;
  maxLength?: number;
  autoComplete?: string;
}) {
  const props = { id: name, name, defaultValue: value, required, className: inputClass };
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {hint && <p className="text-brand-slate">{hint}</p>}
      {options ? (
        <select {...props}>
          {Object.entries(options).map(([key, text]) => (
            <option key={key} value={key}>
              {text}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...props} rows={rows} maxLength={maxLength} />
      ) : (
        <input {...props} type={type} maxLength={maxLength} autoComplete={autoComplete} />
      )}
    </div>
  );
}

export function NewPasswordFields() {
  return (
    <>
      <Field
        name="newPassword"
        label="New password"
        hint="12 characters or more. A few unrelated words work well."
        type="password"
        autoComplete="new-password"
        required
      />
      <Field
        name="repeatPassword"
        label="New password again"
        type="password"
        autoComplete="new-password"
        required
      />
    </>
  );
}

export function PublishBox({ published }: { published: boolean }) {
  return (
    <label className="flex items-center gap-3 rounded-lg bg-brand-mist px-4 py-3 font-medium">
      <input
        type="checkbox"
        name="published"
        defaultChecked={published}
        className="size-5 rounded border-[#75879f] text-brand-blue focus:ring-brand-blue"
      />
      Show this on the website
    </label>
  );
}

export const textHint =
  "Leave a blank line between paragraphs. Start a line with ## for a heading, or - for a list item.";
