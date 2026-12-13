"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { AdminState } from "@/app/admin/actions";
import { inputClass } from "./styles";

/**
 * Sends the form without clearing it, so nothing typed is lost when the
 * server finds a problem.
 */
export function AdminForm({
  action,
  submit,
  children,
  busy = "Saving…",
  question,
  quiet = false,
  clearWhenDone = false,
}: {
  action: (state: AdminState, formData: FormData) => Promise<AdminState>;
  submit: string;
  children: ReactNode;
  /** The button's text while the form is being sent. */
  busy?: string;
  /** Asked before sending. */
  question?: string;
  /** A plain button, for a lesser action. */
  quiet?: boolean;
  /** Empties the fields once the form has worked. */
  clearWhenDone?: boolean;
}) {
  const [state, send, pending] = useActionState(action, { errors: [] });
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (clearWhenDone && state.done) form.current?.reset();
  }, [clearWhenDone, state]);

  return (
    <form
      ref={form}
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (question && !window.confirm(question)) return;
        const formData = new FormData(e.currentTarget);
        startTransition(() => send(formData));
      }}
    >
      {children}
      {state.errors.length > 0 && !pending && (
        <ul
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 font-medium text-red-800"
        >
          {state.errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
      {state.done && !pending && (
        <p
          role="status"
          className="whitespace-pre-line break-words rounded-lg bg-green-50 px-4 py-3 font-medium text-green-900"
        >
          {state.done}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={`rounded-lg font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:opacity-60 ${
          quiet
            ? "bg-brand-mist px-4 py-2 hover:text-brand-blue"
            : "bg-brand-blue px-6 py-3 text-white hover:bg-brand-deep"
        }`}
      >
        {pending ? busy : submit}
      </button>
    </form>
  );
}

/** A delete button that asks first. Put it in a form with a server action. */
export function ConfirmButton({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!window.confirm(question)) e.preventDefault();
      }}
      className="rounded-lg px-3 py-2 font-semibold text-red-700 hover:bg-red-50"
    >
      {children}
    </button>
  );
}

const LONGEST_SIDE = 1920;

/** Shrinks a photo in the browser so uploads are quick and pages stay fast. */
async function shrink(file: File) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, LONGEST_SIDE / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) =>
    canvas.toBlob(done, "image/jpeg", 0.85)
  );
  if (!blob) throw new Error("Could not read the picture");
  return {
    file: new File([blob], "photo.jpg", { type: "image/jpeg" }),
    width: canvas.width,
    height: canvas.height,
  };
}

export function PhotoField({
  current,
  alt = "",
}: {
  /** Address of the photo already saved. */
  current?: string;
  alt?: string;
}) {
  const [preview, setPreview] = useState(current);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [problem, setProblem] = useState("");

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="photo" className="font-medium">
          Photo
        </label>
        {preview && (
          // A local preview, so next/image has nothing to optimize.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt=""
            className="mt-2 max-h-64 rounded-lg object-contain"
          />
        )}
        <input
          id="photo"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="mt-2 block w-full rounded-lg border border-[#75879f] bg-white text-brand-slate file:mr-4 file:cursor-pointer file:border-0 file:bg-brand-mist file:px-4 file:py-2.5 file:font-semibold file:text-brand-navy"
          onChange={async (e) => {
            const input = e.currentTarget;
            const chosen = input.files?.[0];
            setProblem("");
            if (!chosen) return setPreview(current);
            try {
              const small = await shrink(chosen);
              const transfer = new DataTransfer();
              transfer.items.add(small.file);
              input.files = transfer.files;
              setSize({ width: small.width, height: small.height });
              setPreview(URL.createObjectURL(small.file));
            } catch {
              input.value = "";
              setPreview(current);
              setProblem("That file couldn't be read. Choose a JPG, PNG or WebP picture.");
            }
          }}
        />
        {problem && <p className="mt-1.5 font-medium text-red-700">{problem}</p>}
        <input type="hidden" name="photoWidth" value={size.width} />
        <input type="hidden" name="photoHeight" value={size.height} />
      </div>
      <div>
        <label htmlFor="alt" className="font-medium">
          What the photo shows
        </label>
        <p className="text-brand-slate">
          Read aloud to people who can&apos;t see it, e.g. &ldquo;Children
          reading in a classroom&rdquo;.
        </p>
        <input id="alt" name="alt" defaultValue={alt} maxLength={200} required className={inputClass} />
      </div>
    </div>
  );
}
