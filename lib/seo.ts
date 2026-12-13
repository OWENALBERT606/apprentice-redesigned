import { siteConfig } from "@/config/site";

/** The site's address without a trailing slash, e.g. https://www.apprenticengo.org */
export const siteUrl = siteConfig.url.replace(/\/+$/, "");

/** A full web address for a path such as "/about". */
export const absolute = (path = "/") =>
  path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

/** The schema.org entity that describes the organization. Used by every page's markup. */
export const organizationId = `${siteUrl}/#organization`;

export const organization = {
  "@type": "NGO",
  "@id": organizationId,
  name: "APPRENTICE",
  url: siteUrl,
  logo: absolute("/logo.png"),
  description:
    "APPRENTICE is a nonprofit organization empowering communities in South Sudan through economic well-being, social equity and environmental sustainability.",
  areaServed: { "@type": "Country", name: "South Sudan" },
  email: siteConfig.contact.emails[0],
  ...(siteConfig.contact.phone && { telephone: siteConfig.contact.phone }),
};

export const breadcrumbs = (trail: { label: string; href?: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    ...(item.href && { item: absolute(item.href) }),
  })),
});
