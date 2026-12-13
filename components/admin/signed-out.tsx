import type { ReactNode } from "react";
import { Brand } from "@/components/site/ui";

/** The centered card used before someone is fully signed in. */
export function SignedOutCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-dvh place-items-center bg-brand-navy px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Brand />
        </div>
        <div className="rounded-[20px] bg-white p-7 sm:p-9">
          <h1 className="text-2xl font-semibold">{title}</h1>
          {children}
        </div>
      </div>
    </main>
  );
}
