import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { AdminNav } from "@/components/admin/nav";
import { Brand } from "@/components/site/ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/prisma/db";
import { signOut } from "../account-actions";

const link =
  "flex items-center gap-2 rounded-lg px-3.5 py-2.5 font-medium text-white/85 hover:bg-white/10 hover:text-white";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  const [applications, messages, donations, offers] = await Promise.all([
    db.application.count({ where: { status: "NEW" } }),
    db.message.count({ where: { read: false } }),
    db.donation.count({ where: { status: "PLEDGED" } }),
    db.sponsorshipOffer.count({ where: { status: "NEW" } }),
  ]);

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[260px_minmax(0,1fr)]">
      <header className="bg-brand-navy/80 px-5 py-4 text-white backdrop-blur-xl lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:px-4 lg:py-5">
        <div className="flex items-center justify-between gap-4 lg:mb-5 lg:px-2">
          <Brand />
          <form action={signOut} className="lg:hidden">
            <button className={link}>
              <LogOut aria-hidden className="size-5" />
              Sign out
            </button>
          </form>
        </div>
        <div className="mt-4 lg:-mx-1 lg:mt-0 lg:flex-1 lg:overflow-y-auto lg:overflow-x-hidden lg:px-1 lg:[scrollbar-color:rgba(255,255,255,0.28)_transparent] lg:[scrollbar-width:thin]">
          <AdminNav
            owner={admin.owner}
            waiting={{
              "/admin/applications": applications,
              "/admin/messages": messages,
              "/admin/donations": donations,
              "/admin/sponsorships": offers,
            }}
          />
        </div>
        <div className="hidden border-t border-white/15 pt-4 lg:block">
          <p className="mb-1 truncate px-3.5 text-white/75">{admin.name}</p>
          <Link href="/" className={link}>
            <ExternalLink aria-hidden className="size-5" />
            View website
          </Link>
          <form action={signOut}>
            <button className={`${link} w-full`}>
              <LogOut aria-hidden className="size-5" />
              Sign out
            </button>
          </form>
        </div>
      </header>
      <main className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
