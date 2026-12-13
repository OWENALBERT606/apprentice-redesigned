import { ConfirmButton } from "@/components/admin/form";
import { Nothing, PageTitle, Panel, Status } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/labels";
import { db } from "@/prisma/db";
import { deleteMessage, setMessageRead } from "../../actions";

const LIMIT = 200;

export default async function MessagesPage() {
  await requireAdmin();
  const messages = await db.message.findMany({
    orderBy: [{ read: "asc" }, { createdAt: "desc" }],
    take: LIMIT,
  });

  return (
    <>
      <PageTitle title="Messages" />
      {messages.length ? (
        <ul className="space-y-4">
          {messages.map((message) => (
            <li key={message.id}>
              <Panel>
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                  <h2 className="text-lg font-semibold">{message.name}</h2>
                  <span className="flex items-center gap-3 text-brand-slate">
                    {!message.read && <Status tone="info">New</Status>}
                    {formatDate(message.createdAt)}
                  </span>
                </div>
                <p className="mt-1 text-brand-slate">{message.subject}</p>
                <p className="mt-4 whitespace-pre-line break-words leading-relaxed">
                  {message.text}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-brand-navy/15 pt-4">
                  <a
                    href={`mailto:${message.email}`}
                    className="break-all font-semibold text-brand-blue hover:underline"
                  >
                    {message.email}
                  </a>
                  {message.phone && <span>{message.phone}</span>}
                  <form action={setMessageRead} className="sm:ml-auto">
                    <input hidden type="hidden" name="id" value={message.id} />
                    <input hidden type="hidden" name="read" value={String(!message.read)} />
                    <button className="rounded-lg px-3 py-2 font-semibold hover:bg-brand-mist">
                      {message.read ? "Mark as new" : "Mark as read"}
                    </button>
                  </form>
                  <form action={deleteMessage}>
                    <input hidden type="hidden" name="id" value={message.id} />
                    <ConfirmButton question={`Delete the message from ${message.name}? This can't be undone.`}>
                      Delete
                    </ConfirmButton>
                  </form>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      ) : (
        <Nothing>No messages yet.</Nothing>
      )}
      {messages.length === LIMIT && (
        <p className="mt-4 text-brand-slate">Showing {LIMIT} messages, new ones first.</p>
      )}
    </>
  );
}
