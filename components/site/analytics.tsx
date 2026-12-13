"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const id = process.env.NEXT_PUBLIC_GA_ID;
const key = "analytics-consent";

/**
 * Google Analytics 4. It only loads once a visitor says yes, and never in the dashboard.
 * Does nothing until NEXT_PUBLIC_GA_ID (like G-XXXXXXXXXX) is set.
 */
export function Analytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<"yes" | "no" | "unset" | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(key);
    setChoice(saved === "yes" || saved === "no" ? saved : "unset");
  }, []);

  if (!id || pathname.startsWith("/admin") || choice === null) return null;

  const decide = (value: "yes" | "no") => {
    localStorage.setItem(key, value);
    setChoice(value);
  };

  return (
    <>
      {choice === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice === "unset" && (
        <div
          role="region"
          aria-label="Cookies"
          className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)] rounded-2xl glass-strong p-5 text-brand-navy sm:max-w-sm"
        >
          <p className="text-[0.9375rem] leading-relaxed">
            May we use cookies to count visits and see which pages help people most? We don’t use them for ads.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => decide("yes")}
              className="rounded-lg bg-brand-blue px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Allow
            </button>
            <button
              type="button"
              onClick={() => decide("no")}
              className="rounded-lg border-[1.5px] border-[#7a8ba3] px-4 py-2 font-semibold transition-colors hover:border-brand-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              No thanks
            </button>
          </div>
        </div>
      )}
    </>
  );
}
