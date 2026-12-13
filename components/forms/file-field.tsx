"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { FileCheck2, UploadCloud } from "lucide-react";
import { FieldError } from "./controls";

/**
 * Pick a file by clicking, or by dropping it on the box. The real file input
 * sits invisibly on top, so the keyboard and screen readers work as usual.
 */
export function FileField({
  name,
  label,
  hint,
  error,
  optional,
  accept,
  onChange,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  accept?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Shown under the box, such as a preview. */
  children?: ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState("");
  const [over, setOver] = useState(false);

  // A form that has just been sent empties its fields.
  useEffect(() => {
    const form = input.current?.form;
    const clear = () => setChosen("");
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);

  const marked = label.match(/^(.*?)\s*\(optional\)$/i);
  const describedBy =
    [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 flex flex-wrap items-baseline gap-x-2 text-[0.9375rem] font-semibold text-brand-navy"
      >
        {marked ? marked[1] : label}
        {(optional || marked) && (
          <span className="text-sm font-normal text-brand-slate">Optional</span>
        )}
      </label>
      <div
        className="relative"
        onDragEnter={() => setOver(true)}
        onDragLeave={() => setOver(false)}
        onDrop={() => setOver(false)}
      >
        <input
          ref={input}
          id={name}
          name={name}
          type="file"
          accept={accept}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
          onChange={(e) => {
            setChosen(e.target.files?.[0]?.name ?? "");
            onChange?.(e);
          }}
        />
        <div
          className={`flex items-center gap-4 rounded-xl border-[1.5px] border-dashed px-4 py-4 transition-[border-color,background-color,box-shadow] motion-reduce:transition-none peer-hover:border-brand-blue peer-hover:bg-brand-mist peer-focus-visible:border-brand-blue peer-focus-visible:ring-4 peer-focus-visible:ring-brand-blue/20 peer-aria-[invalid=true]:border-red-600 ${
            over
              ? "border-brand-blue bg-brand-mist"
              : chosen
                ? "border-brand-blue bg-white"
                : "border-[#7a8ba3] bg-brand-mist/60"
          }`}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand-blue shadow-sm ring-1 ring-brand-navy/[0.06]">
            {chosen ? (
              <FileCheck2 aria-hidden className="size-5" />
            ) : (
              <UploadCloud aria-hidden className="size-5" />
            )}
          </span>
          <span className="min-w-0">
            <span className="block break-all font-semibold leading-snug">
              {chosen || "Choose a file or drag it here"}
            </span>
            <span className="block text-sm text-brand-slate">
              {chosen ? "Choose another to replace it" : hint}
            </span>
          </span>
        </div>
      </div>
      {children}
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </div>
  );
}
