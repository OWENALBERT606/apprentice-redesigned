"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "./content";
import { ArrowButton, Brand, Container, contactHref } from "./ui";

/** With `overlay`, the header sits on the hero photo until the page scrolls. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  const clear = overlay && !scrolled && !open;

  return (
    <header
      className={`top-0 z-50 border-b text-white transition-colors duration-300 ${
        overlay ? "fixed inset-x-0" : "sticky"
      } ${clear ? "border-white/20" : "border-white/15 bg-brand-navy/75 backdrop-blur-xl backdrop-saturate-150"}`}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex 2xl:gap-8">
          {navLinks.map((link) => {
            const exact = link.href === pathname;
            const active = exact || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={exact ? "page" : active ? "true" : undefined}
                className={`relative whitespace-nowrap font-medium transition-colors hover:text-brand-sky ${
                  active ? "text-brand-sky" : "text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden
                    className="absolute -right-2 -top-1 size-1.5 rounded-full bg-brand-sky"
                  />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="hidden xl:block">
          <ArrowButton href={contactHref("donate")}>Donate</ArrowButton>
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-white/25 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </Container>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none border-t border-white/10 bg-brand-ink/90 backdrop-blur-xl max-h-[calc(100dvh-5rem)] overflow-y-auto pb-6 shadow-xl xl:hidden"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <Container>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block border-b border-white/10 py-4 text-lg font-medium"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6">
              <ArrowButton href={contactHref("donate")}>Donate</ArrowButton>
            </div>
          </Container>
        </nav>
      )}
      <span
        aria-hidden
        className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-brand-sky"
      />
    </header>
  );
}
