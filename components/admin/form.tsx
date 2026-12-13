"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Trash2 } from "lucide-react";
import type { AdminState } from "@/app/admin/actions";
import {
  Field,
  FormError,
  FormSuccess,
  SubmitButton,
} from "@/components/forms/controls";
import { FileField } from "@/components/forms/file-field";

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
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (question && !window.confirm(question)) return;
        const formData = new FormData(e.currentTarget);
        startTransition(() => send(formData));
      }}
    >
      {children}
      {state.errors.length > 0 && !pending && (
        <FormError>
          {state.errors.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </FormError>
      )}
      {state.done && !pending && <FormSuccess>{state.done}</FormSuccess>}
      <SubmitButton pending={pending} busy={busy} quiet={quiet}>
        {submit}
      </SubmitButton>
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
      className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
    >
      <Trash2 aria-hidden className="size-4" />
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
    <div className="space-y-6">
      <FileField
        name="photo"
        label="Photo"
        hint="JPG, PNG or WebP. It is resized for you."
        accept="image/jpeg,image/png,image/webp"
        error={problem}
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
      >
        {preview && (
          // A local preview, so next/image has nothing to optimize.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt=""
            className="mt-3 max-h-64 rounded-xl bg-brand-mist object-contain"
          />
        )}
      </FileField>
      <input type="hidden" name="photoWidth" value={size.width} />
      <input type="hidden" name="photoHeight" value={size.height} />
      <Field
        name="alt"
        label="What the photo shows"
        hint="Read aloud to people who can't see it, e.g. “Children reading in a classroom”."
        defaultValue={alt}
        maxLength={200}
        required
      />
    </div>
  );
}
