import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactDetails } from "./contact-details";
import { ArrowButton, Brand, Container, contactHref } from "./ui";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About us" },
      { href: "/programs", label: "Programs" },
      { href: "/campaigns", label: "Campaigns" },
      { href: "/stories", label: "Stories" },
      { href: "/gallery", label: "Gallery" },
      { href: "/#how-we-work", label: "How we work" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { href: contactHref("donate"), label: "Donate" },
      { href: "/sponsor-a-child", label: "Sponsor a child" },
      { href: contactHref("volunteer"), label: "Volunteer" },
      { href: "/work-with-us#apply", label: "Apply for funding" },
      { href: "/work-with-us#open", label: "Jobs and tenders" },
      { href: contactHref("partner"), label: "Partner with us" },
    ],
  },
];

const linkStyle =
  "inline-block py-1.5 text-white/85 underline-offset-4 transition-colors hover:text-brand-sky hover:underline";

export function SiteFooter() {
  const { emails, phone, whatsapp, address } = siteConfig.contact;
  const hasDetails = Boolean(emails.length || phone || whatsapp || address);

  return (
    <footer className="overflow-x-clip bg-brand-ink text-white">
      <Container>
        <div
          data-reveal
          className="flex flex-col items-start gap-8 border-b border-white/15 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16"
        >
          <p className="max-w-[720px] text-balance text-[1.75rem] font-semibold leading-[1.2] tracking-tight sm:text-4xl sm:leading-[1.2]">
            Every child in school, every family earning, safe water close to
            home.
          </p>
          <ArrowButton href={contactHref("donate")}>Help us get there</ArrowButton>
        </div>

        <div
          data-reveal
          className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 lg:grid-cols-[2fr_1fr_1fr_1.2fr] lg:py-14"
        >
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Brand />
            <p className="mt-5 leading-relaxed text-white/75">
              A nonprofit working with communities in South Sudan on economic
              well-being, social equity and a healthy environment.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-lg font-semibold">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkStyle}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-lg font-semibold">Contact</h2>
            {hasDetails ? (
              <ContactDetails className="mb-1.5 mt-4 text-white/85" />
            ) : (
              <p className="mt-3 py-1.5 leading-relaxed text-white/75">
                Questions or ideas? We reply by email.
              </p>
            )}
            <Link href="/contact" className={linkStyle}>
              Send us a message
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-white/15 py-5 text-sm text-white/70">
          <div className="flex flex-1 flex-col gap-x-8 gap-y-1.5 md:flex-row md:justify-between">
            <p>
              © {new Date().getFullYear()} APPRENTICE. All rights reserved.
            </p>
            <p>
              Powered by{" "}
              <a
                href="https://maripatechagency.com"
                target="_blank"
                rel="noopener"
                className="whitespace-nowrap font-semibold text-white underline-offset-4 hover:text-brand-sky hover:underline"
              >
                MARIPA TECH AGENCY
              </a>
            </p>
          </div>
          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-3 font-medium text-white hover:text-brand-sky"
          >
            Back to top
            <span className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-brand-navy">
              <ArrowUp aria-hidden className="size-5" />
            </span>
          </a>
        </div>

        {/* The name at full width. SVG text scales to fit any screen. */}
        <div aria-hidden className="overflow-clip">
          <svg
            viewBox="0 0 1000 128"
            className="footer-mark block w-full select-none"
          >
            <defs>
              <linearGradient id="footer-mark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#54c5e4" stopOpacity="0.75" />
                <stop offset="1" stopColor="#0b73a5" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <text
              x="-4"
              y="132"
              textLength="1006"
              lengthAdjust="spacingAndGlyphs"
              fontSize="168"
              fontWeight="700"
              fill="url(#footer-mark)"
              style={{ fontFamily: "inherit" }}
            >
              APPRENTICE
            </text>
          </svg>
        </div>
      </Container>
    </footer>
  );
}
