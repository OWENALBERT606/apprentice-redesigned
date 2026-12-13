import { siteConfig } from "@/config/site";

/** Renders whatever is filled in under `contact` in config/site.ts. */
export function ContactDetails({ className = "" }: { className?: string }) {
  const { emails, phone, whatsapp, address } = siteConfig.contact;
  if (!emails.length && !phone && !whatsapp && !address) return null;

  return (
    <address className={`space-y-3 not-italic ${className}`}>
      {emails.map((email) => (
        <a
          key={email}
          className="block hover:underline"
          href={`mailto:${email}`}
        >
          {email}
        </a>
      ))}
      {phone && (
        <a
          className="block hover:underline"
          href={`tel:${phone.replace(/\s/g, "")}`}
        >
          {phone}
        </a>
      )}
      {whatsapp && (
        <a
          className="block hover:underline"
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
        >
          WhatsApp: {whatsapp}
        </a>
      )}
      {address && <p>{address}</p>}
    </address>
  );
}
