"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Baby,
  BookHeart,
  HeartHandshake,
  Briefcase,
  HandCoins,
  Images,
  Inbox,
  LayoutDashboard,
  Megaphone,
  UserRound,
  Users,
  UsersRound,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/admin/stories", label: "Stories", icon: BookHeart },
  { href: "/admin/opportunities", label: "Jobs and tenders", icon: Briefcase },
  { href: "/admin/applications", label: "Applications", icon: Users },
  { href: "/admin/children", label: "Children", icon: Baby },
  { href: "/admin/sponsorships", label: "Sponsorships", icon: HeartHandshake },
  { href: "/admin/donations", label: "Donations", icon: HandCoins },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/team", label: "Team", icon: UsersRound, ownerOnly: true },
  { href: "/admin/account", label: "My account", icon: UserRound },
];

/** `waiting` maps a link to how many new items it has. */
export function AdminNav({
  waiting,
  owner,
}: {
  waiting: Record<string, number>;
  owner: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Dashboard"
      className="overflow-x-auto [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex gap-1.5 lg:flex-col">
        {links.filter((link) => owner || !link.ownerOnly).map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 font-medium transition-colors lg:py-2 ${
                  active
                    ? "bg-brand-blue text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon aria-hidden className="size-5 shrink-0" />
                {label}
                {waiting[href] > 0 && (
                  <span className="ml-auto rounded-md bg-brand-sky px-2 text-sm font-semibold text-brand-navy">
                    {waiting[href]}
                    <span className="sr-only"> new</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
