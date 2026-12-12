import { siteConfig } from "@/config/site";

/** Renders whatever is filled in under `contact` in config/site.ts. */
export function ContactDetails({ className = "" }: { className?: string }) {
  const { email, phone, address } = siteConfig.contact;
  if (!email && !phone && !address) return null;

  return (
    <address className={`space-y-3 not-italic ${className}`}>
      {email && (
        <a className="block hover:underline" href={`mailto:${email}`}>
          {email}
        </a>
      )}
      {phone && (
        <a
          className="block hover:underline"
          href={`tel:${phone.replace(/\s/g, "")}`}
        >
          {phone}
        </a>
      )}
      {address && <p>{address}</p>}
    </address>
  );
}
