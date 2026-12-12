export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/programs", label: "Programs" },
  { href: "/#how-we-work", label: "How we work" },
  { href: "/#get-involved", label: "Get involved" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Shown on the About page; the section stays hidden while this is empty.
 * Put photos in /public, e.g.
 * { name: "Full name", role: "Job title", photo: "/team/name.jpg" }
 */
export const team: { name: string; role: string; photo: string }[] = [];

export const contactTopics = [
  { value: "donate", label: "I want to donate" },
  { value: "volunteer", label: "I want to volunteer" },
  { value: "partner", label: "My organization wants to partner" },
  { value: "programs", label: "I have a question about a program" },
  { value: "other", label: "Something else" },
];
