import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode, Ref } from "react";

/**
 * The look of every form on the site and in the dashboard.
 * The border is dark enough to see clearly (3:1 against the page), and the
 * focus ring is wide enough to follow with the keyboard.
 */
export const controlClass = [
  "peer block w-full rounded-xl border-[1.5px] border-[#7a8ba3] bg-white px-4 py-3 text-base leading-6 text-brand-navy",
  "transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none",
  "placeholder:text-[#66758d] hover:border-brand-slate",
  "focus:border-brand-blue focus:outline-none focus:ring-4 focus:ring-brand-blue/20",
  "aria-[invalid=true]:border-red-600 aria-[invalid=true]:ring-red-600/15 aria-[invalid=true]:focus:ring-red-600/20",
  "disabled:cursor-not-allowed disabled:opacity-60",
].join(" ");

/** The card a form sits on. Add a background, such as bg-white. */
export const formCard =
  "rounded-[24px] p-6 shadow-[0_24px_60px_-36px_rgba(16,32,68,0.4)] ring-1 ring-brand-navy/[0.07] sm:p-10";

/** Fields laid out in two columns on wider screens. */
export const fieldGrid = "grid gap-x-5 gap-y-6 sm:grid-cols-2";

const labelClass =
  "mb-2 flex flex-wrap items-baseline gap-x-2 text-[0.9375rem] font-semibold text-brand-navy";

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-700">
      <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}

export type FieldProps = {
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  /** Shown inside single-line fields. */
  icon?: LucideIcon;
  type?: string;
  /** Makes it a text box of this many lines. */
  rows?: number;
  /** Makes it a choice. */
  options?: Record<string, string>;
  defaultValue?: string;
  required?: boolean;
  optional?: boolean;
  maxLength?: number;
  autoComplete?: string;
  placeholder?: string;
  className?: string;
};

/** A label, a text field, text box or choice, its hint and its error. */
export function Field({
  name,
  label,
  hint,
  error,
  icon: Icon,
  type = "text",
  rows,
  options,
  defaultValue,
  required,
  optional,
  maxLength,
  autoComplete,
  placeholder,
  className = "",
}: FieldProps) {
  // A label ending in "(optional)" is shown with a quiet tag instead.
  const marked = label.match(/^(.*?)\s*\(optional\)$/i);
  const text = marked ? marked[1] : label;
  const isOptional = optional || Boolean(marked);
  const describedBy =
    [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") ||
    undefined;
  const shared = {
    id: name,
    name,
    required,
    defaultValue,
    placeholder,
    "aria-describedby": describedBy,
    "aria-invalid": error ? (true as const) : undefined,
  };

  return (
    <div className={className}>
      <label htmlFor={name} className={labelClass}>
        {text}
        {isOptional && (
          <span className="text-sm font-normal text-brand-slate">Optional</span>
        )}
      </label>
      <div className="relative">
        {options ? (
          <>
            <select
              {...shared}
              className={`${controlClass} cursor-pointer appearance-none bg-none pr-11`}
            >
              {Object.entries(options).map(([value, optionLabel]) => (
                <option key={value} value={value}>
                  {optionLabel}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-brand-slate transition-colors peer-focus:text-brand-blue"
            />
          </>
        ) : rows ? (
          <textarea
            {...shared}
            rows={rows}
            maxLength={maxLength}
            className={`${controlClass} min-h-[7rem] resize-y`}
          />
        ) : (
          <>
            <input
              {...shared}
              type={type}
              maxLength={maxLength}
              autoComplete={autoComplete}
              className={`${controlClass} ${Icon ? "pl-11" : ""} ${
                type === "number"
                  ? "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  : ""
              }`}
            />
            {Icon && (
              <Icon
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-brand-slate transition-colors peer-focus:text-brand-blue"
              />
            )}
          </>
        )}
      </div>
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-sm leading-relaxed text-brand-slate">
          {hint}
        </p>
      )}
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </div>
  );
}

const ringOnFocus =
  "peer-focus-visible:ring-4 peer-focus-visible:ring-brand-blue/30";

/** An on and off switch, for settings such as "Show this on the website". */
export function Switch({
  name,
  label,
  hint,
  defaultChecked,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-4 rounded-xl bg-brand-mist px-4 py-3.5">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span
        aria-hidden
        className={`relative h-7 w-12 shrink-0 rounded-full bg-[#7a8ba3] transition-colors after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-brand-blue peer-checked:after:translate-x-5 motion-reduce:transition-none motion-reduce:after:transition-none ${ringOnFocus}`}
      />
      <span>
        <span className="block font-semibold">{label}</span>
        {hint && <span className="block text-sm leading-snug text-brand-slate">{hint}</span>}
      </span>
    </label>
  );
}

/** A tick box, for things a person confirms. */
export function Checkbox({
  name,
  children,
  defaultChecked,
}: {
  name: string;
  children: ReactNode;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3.5 rounded-xl bg-brand-mist px-4 py-3.5">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span
        aria-hidden
        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-[1.5px] border-[#7a8ba3] bg-white text-transparent transition-colors peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white motion-reduce:transition-none ${ringOnFocus}`}
      >
        <Check className="size-4" strokeWidth={3} />
      </span>
      <span className="font-medium leading-snug">{children}</span>
    </label>
  );
}

/** The button that sends a form. */
export function SubmitButton({
  pending = false,
  busy = "Sending…",
  quiet = false,
  children,
}: {
  pending?: boolean;
  /** Shown while the form is being sent. */
  busy?: string;
  /** A plain button, for a lesser action. */
  quiet?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-[background-color,box-shadow,transform] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue active:translate-y-px disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none ${
        quiet
          ? "bg-brand-mist px-4 py-2 hover:text-brand-blue"
          : "w-full bg-brand-blue px-7 py-3.5 text-base text-white shadow-[0_12px_26px_-14px_rgba(11,115,165,0.9)] hover:bg-brand-deep hover:shadow-[0_14px_30px_-14px_rgba(9,95,137,1)] sm:w-auto"
      }`}
    >
      {pending ? (
        <>
          <Loader2 aria-hidden className="size-5 animate-spin motion-reduce:animate-none" />
          {busy}
        </>
      ) : (
        <>
          {children}
          {!quiet && (
            <ArrowRight
              aria-hidden
              className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          )}
        </>
      )}
    </button>
  );
}

/** Something went wrong with the whole form. */
export function FormError({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-medium text-red-900"
    >
      <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 space-y-1 break-words">{children}</div>
    </div>
  );
}

/** A form worked, and it stays on the page. */
export function FormSuccess({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex items-start gap-3 whitespace-pre-line break-words rounded-xl border border-green-200 bg-green-50 px-4 py-3 font-medium text-green-900"
    >
      <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Replaces a form once it has been sent. */
export function SuccessCard({
  title,
  children,
  className = "bg-white",
  ref,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} role="status" className={`${formCard} ${className}`}>
      <span className="mb-5 grid size-14 place-items-center rounded-full bg-green-100 text-green-700 animate-in zoom-in-50 duration-500 motion-reduce:animate-none">
        <Check aria-hidden className="size-7" strokeWidth={2.5} />
      </span>
      <p className="text-2xl font-semibold">{title}</p>
      <p className="mt-2 text-lg leading-relaxed text-brand-slate">{children}</p>
    </div>
  );
}
