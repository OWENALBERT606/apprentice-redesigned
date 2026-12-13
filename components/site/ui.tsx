import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Where to send someone who wants to do this. Donating and volunteering have
    forms of their own; the rest open the contact form with the subject set. */
export const contactHref = (topic: string) =>
  topic === "donate"
    ? "/donate"
    : topic === "volunteer"
      ? "/volunteer"
      : `/contact?topic=${topic}#contact`;

type Props = { children: ReactNode; className?: string };

export function Container({ children, className = "" }: Props) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function ArrowButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-4 whitespace-nowrap rounded-lg bg-brand-blue p-1 pl-5 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky"
    >
      {children}
      <span className="grid size-10 place-items-center rounded-md bg-white text-brand-navy">
        <ArrowUpRight
          aria-hidden
          className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

/** Splits a headline so each word can rise into place. See globals.css. */
export function RisingWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="rising-word">
        <span style={{ "--word": index } as CSSProperties}>{word}</span>
      </span>
    </Fragment>
  ));
}

/** A paragraph whose words light up as it is scrolled through. See globals.css. */
export function LitText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`lit-text ${className}`}>
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span style={{ "--at": (index / words.length).toFixed(3) } as CSSProperties}>
            {word}
          </span>
        </Fragment>
      ))}
    </p>
  );
}

export function Heading({ children, className = "" }: Props) {
  return (
    <h2
      className={`text-balance text-[2rem] font-semibold leading-[1.15] tracking-tight sm:text-[2.25rem] lg:text-[2.875rem] ${className}`}
    >
      {typeof children === "string" ? <RisingWords text={children} /> : children}
    </h2>
  );
}

export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="icon-badge grid size-12 shrink-0 place-items-center rounded-full bg-brand-blue text-white">
      <Icon aria-hidden className="size-[22px]" strokeWidth={1.75} />
    </span>
  );
}

/** The logo's petals, oversized and faded, cropped by the section edge. */
export function PetalMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt=""
      aria-hidden
      width={289}
      height={271}
      className={`petal-sway pointer-events-none absolute hidden select-none opacity-[0.09] mix-blend-multiply grayscale md:block ${className}`}
    />
  );
}

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 text-white">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white">
        <Image src="/logo.png" alt="" width={36} height={34} />
      </span>
      <span className="leading-tight">
        <span className="block text-xl font-bold tracking-wide">APPRENTICE</span>
        <span className="block text-sm text-brand-sky">South Sudan</span>
      </span>
    </Link>
  );
}
