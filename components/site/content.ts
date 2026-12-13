export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/programs", label: "Programs" },
  { href: "/campaigns", label: "Campaigns" },
  { href: "/stories", label: "Stories" },
  { href: "/gallery", label: "Gallery" },
  { href: "/work-with-us", label: "Work with us" },
  { href: "/contact", label: "Contact" },
];

/**
 * Shown on the About page; the section stays hidden while this is empty.
 * Put photos in /public, e.g.
 * { name: "Full name", role: "Job title", photo: "/team/name.jpg" }
 */
export const team: { name: string; role: string; photo: string }[] = [];

/**
 * Shown on the Donate page; the section stays hidden while this is empty.
 * { name: "Bank transfer", details: ["Bank: …", "Account name: …", "Account number: …"] }
 */
export const donationMethods: { name: string; details: string[] }[] = [];

export const contactTopics = [
  { value: "donate", label: "I want to donate" },
  { value: "volunteer", label: "I want to volunteer" },
  { value: "partner", label: "My organization wants to partner" },
  { value: "programs", label: "I have a question about a program" },
  { value: "story", label: "I have a story to share" },
  { value: "other", label: "Something else" },
];
