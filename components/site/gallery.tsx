"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const button =
  "grid size-12 place-items-center rounded-full bg-white text-brand-navy transition-colors hover:bg-brand-sky focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky";

/** A wall of photos; selecting one opens it large. */
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const photo = photos[current];

  const open = (index: number) => {
    setCurrent(index);
    dialog.current?.showModal();
  };
  const move = (by: number) =>
    setCurrent((index) => (index + by + photos.length) % photos.length);

  return (
    <>
      <ul className="gap-4 sm:columns-2 sm:gap-6 lg:columns-3">
        {photos.map((item, index) => (
          <li
            key={item.src}
            data-reveal="photo"
            style={{ "--i": index % 3 } as CSSProperties}
            className="mb-4 break-inside-avoid sm:mb-6"
          >
            <button
              type="button"
              onClick={() => open(index)}
              aria-label={`Open photo: ${item.alt}`}
              className="group block w-full overflow-hidden rounded-[20px] focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-sky"
            >
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="w-full transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transform-none"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-brand-ink/95 p-0 text-white backdrop:bg-transparent"
        onClick={(e) => {
          // Anywhere but the photo and the buttons closes the viewer.
          if (!(e.target as HTMLElement).closest("button, img"))
            dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="flex h-full flex-col gap-5 p-4 sm:p-8">
          <button
            type="button"
            aria-label="Close"
            className={`${button} shrink-0 self-end`}
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </button>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="100vw"
              // Small photos grow a little, but not enough to look blurred.
              style={{ width: `min(100%, ${photo.width * 1.4}px)` }}
              className="max-h-full rounded-[14px] object-contain"
            />
          </div>
          <div className="flex shrink-0 items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Previous photo"
              className={button}
              onClick={() => move(-1)}
            >
              <ChevronLeft aria-hidden />
            </button>
            <p aria-live="polite" className="min-w-16 text-center tabular-nums">
              <span className="sr-only">Photo </span>
              {current + 1} / {photos.length}
            </p>
            <button
              type="button"
              aria-label="Next photo"
              className={button}
              onClick={() => move(1)}
            >
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
