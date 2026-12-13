import Link from "next/link";
import { LinkButton, Nothing, PageTitle, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { today } from "@/lib/content";
import { formatDate, formatMoney } from "@/lib/labels";
import { db } from "@/prisma/db";

export default async function OverviewPage() {
  await requireAdmin();
  const [campaigns, stories, open, newApplications, unread, pledged, received, recent, offers, waiting] =
    await Promise.all([
      db.post.count({ where: { kind: "CAMPAIGN", published: true } }),
      db.post.count({ where: { kind: "STORY", published: true } }),
      db.opportunity.count({
        where: {
          published: true,
          OR: [{ deadline: null }, { deadline: { gte: today() } }],
        },
      }),
      db.application.count({ where: { status: "NEW" } }),
      db.message.count({ where: { read: false } }),
      db.donation.count({ where: { status: "PLEDGED" } }),
      db.donation.groupBy({
        by: ["currency"],
        where: { status: "RECEIVED" },
        _sum: { amount: true },
        orderBy: { currency: "asc" },
      }),
      db.application.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, subject: true, createdAt: true },
      }),
      db.sponsorshipOffer.count({ where: { status: "NEW" } }),
      db.child.count({ where: { published: true, sponsored: false } }),
    ]);

  const cards = [
    { href: "/admin/applications", label: "New applications", value: newApplications },
    { href: "/admin/messages", label: "Unread messages", value: unread },
    { href: "/admin/donations", label: "Pledges to follow up", value: pledged },
    { href: "/admin/sponsorships", label: "New sponsorship offers", value: offers },
    { href: "/admin/children", label: "Children waiting for a sponsor", value: waiting },
    { href: "/admin/opportunities", label: "Open jobs and tenders", value: open },
    { href: "/admin/campaigns", label: "Live campaigns", value: campaigns },
    { href: "/admin/stories", label: "Live stories", value: stories },
  ];

  return (
    <>
      <PageTitle title="Overview">
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/admin/campaigns/new">New campaign</LinkButton>
          <LinkButton href="/admin/opportunities/new">New job or tender</LinkButton>
        </div>
      </PageTitle>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <li key={card.href}>
            <Link
              href={card.href}
              className="block h-full rounded-2xl bg-white p-5 transition-shadow hover:shadow-md sm:p-6"
            >
              <span className="block text-4xl font-semibold tabular-nums text-brand-blue">
                {card.value}
              </span>
              <span className="mt-1.5 block font-medium">{card.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-6 lg:grid-cols-[3fr_2fr]">
        <section>
          <h2 className="mb-4 text-xl font-semibold">Latest applications</h2>
          {recent.length ? (
            <Panel className="!p-0">
              <ul className="divide-y divide-brand-navy/10">
                {recent.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/admin/applications/${item.id}`}
                      className="flex flex-wrap justify-between gap-x-4 px-5 py-3.5 hover:text-brand-blue"
                    >
                      <span>
                        <span className="font-semibold">{item.name}</span>
                        <span className="block text-brand-slate">{item.subject}</span>
                      </span>
                      <span className="text-brand-slate">{formatDate(item.createdAt)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : (
            <Nothing>No applications yet.</Nothing>
          )}
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold">Donations received</h2>
          {received.length ? (
            <Panel>
              <dl className="space-y-3">
                {received.map((row) => (
                  <div key={row.currency} className="flex items-baseline justify-between gap-4">
                    <dt className="font-medium text-brand-slate">{row.currency}</dt>
                    <dd className="text-2xl font-semibold tabular-nums">
                      {formatMoney(row._sum.amount ?? 0)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Panel>
          ) : (
            <Nothing>None recorded yet.</Nothing>
          )}
        </section>
      </div>
    </>
  );
}
