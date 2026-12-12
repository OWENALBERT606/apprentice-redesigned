import Link from "next/link";
import { ContactDetails } from "./contact-details";
import { navLinks } from "./content";
import { Brand, Container } from "./ui";

export function SiteFooter() {
  return (
    <footer className="bg-brand-ink text-white">
      <Container className="flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <Brand />
          <p className="mt-5 leading-relaxed text-white/75">
            A nonprofit working with communities in South Sudan on economic
            well-being, social equity and a healthy environment.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-1 text-white/85 hover:text-brand-sky"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ContactDetails className="text-white/85" />
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6 text-sm text-white/65">
          © {new Date().getFullYear()} APPRENTICE. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
