"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/config/site";
import {
  answers,
  findAnswer,
  isGreeting,
  isThanks,
  starters,
  type Answer,
} from "./support-answers";

type Entry = {
  id: number;
  from: "us" | "you";
  text: string;
  links?: Answer["links"];
};

const welcome: Entry = {
  id: 0,
  from: "us",
  text: "Hello! I'm an automated helper. Choose a question or type your own.",
};

const { emails, whatsapp } = siteConfig.contact;

/** Opens a WhatsApp chat. Empty until a number is set in config/site.ts. */
const whatsappUrl =
  whatsapp &&
  `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello APPRENTICE, I have a question.")}`;

function reply(question: string): Omit<Entry, "id"> {
  const answer = findAnswer(question);
  if (answer) return { from: "us", text: answer.text, links: answer.links };
  if (isGreeting(question))
    return { from: "us", text: "Hello! What would you like to know?" };
  if (isThanks(question))
    return { from: "us", text: "You're welcome. Is there anything else?" };
  return {
    from: "us",
    text: `I don't have an answer to that, but our team will. Send us a message or write to ${emails[0]}.`,
    links: [{ href: "/contact", label: "Send a message" }],
  };
}

const round =
  "grid size-14 place-items-center rounded-full text-white shadow-[0_10px_30px_-8px_rgba(12,26,56,0.6)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky motion-reduce:transition-none";

/** The WhatsApp button and chat in the corner of every public page. */
export function Support() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([welcome]);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [entries, open]);

  if (pathname.startsWith("/admin")) return null;

  const ask = (question: string, answer?: Answer) =>
    setEntries((before) => {
      const id = before.length;
      return [
        ...before,
        { id, from: "you", text: question },
        {
          id: id + 1,
          ...(answer
            ? { from: "us" as const, text: answer.text, links: answer.links }
            : reply(question)),
        },
      ];
    });
  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-4 print:hidden sm:bottom-6 sm:right-6"
      onKeyDown={(e) => e.key === "Escape" && open && close()}
    >
      {open && (
        <section
          id="support-chat"
          aria-label="Help chat"
          className="flex h-[min(560px,calc(100dvh-8.5rem))] w-[calc(100vw-2rem)] max-w-[380px] animate-in fade-in slide-in-from-bottom-4 flex-col overflow-hidden rounded-[20px] bg-white text-brand-navy shadow-[0_24px_60px_-16px_rgba(12,26,56,0.55)] duration-300 motion-reduce:animate-none"
        >
          <header className="bg-brand-navy px-5 py-4 text-white">
            <h2 className="text-lg font-semibold">How can we help?</h2>
            <p className="text-white/80">Automated answers, day or night</p>
          </header>
          <div
            ref={list}
            role="log"
            aria-label="Conversation"
            tabIndex={0}
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-brand-mist p-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue"
          >
            {entries.map((entry) => (
              <div
                key={entry.id}
                className={`w-fit max-w-[88%] break-words rounded-2xl px-4 py-2.5 leading-relaxed ${
                  entry.from === "you"
                    ? "ml-auto bg-brand-blue text-white"
                    : "bg-white"
                }`}
              >
                <span className="sr-only">
                  {entry.from === "you" ? "You: " : "Helper: "}
                </span>
                {entry.text}
                {entry.links && (
                  <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                    {entry.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-navy"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </span>
                )}
              </div>
            ))}
            <ul className="flex flex-wrap gap-2 pt-1">
              {starters.map((id) => {
                const answer = answers.find((item) => item.id === id)!;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => ask(answer.label, answer)}
                      className="rounded-lg border border-brand-blue/50 bg-white px-3 py-1.5 text-left font-medium text-brand-deep transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                    >
                      {answer.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2.5 border-t border-brand-navy/10 px-5 py-3 font-semibold hover:text-brand-blue"
            >
              <FaWhatsapp aria-hidden className="size-5 text-[#0f7a6c]" />
              Talk to a person on WhatsApp
            </a>
          )}
          <form
            className="m-3 flex items-center gap-2 rounded-full border-[1.5px] border-[#7a8ba3] bg-white p-1.5 pl-5 transition-[border-color,box-shadow] focus-within:border-brand-blue focus-within:ring-4 focus-within:ring-brand-blue/20 motion-reduce:transition-none"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem(
                "question"
              ) as HTMLInputElement;
              if (input.value.trim()) ask(input.value.trim());
              input.value = "";
            }}
          >
            <input
              name="question"
              aria-label="Your question"
              placeholder="Type your question"
              autoComplete="off"
              maxLength={300}
              // The person has just asked for the chat, so typing can start.
              autoFocus
              className="min-w-0 flex-1 border-0 bg-transparent p-0 text-base placeholder:text-[#66758d] focus:border-0 focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Send"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-blue text-white transition-colors hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <SendHorizontal aria-hidden className="size-5" />
            </button>
          </form>
        </section>
      )}
      <div className="flex gap-3">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener"
            aria-label="Chat with us on WhatsApp"
            className={`${round} bg-[#128c7e]`}
          >
            <FaWhatsapp aria-hidden className="size-7" />
          </a>
        )}
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls={open ? "support-chat" : undefined}
          aria-label={open ? "Close help chat" : "Open help chat"}
          onClick={() => (open ? close() : setOpen(true))}
          className={`${round} border border-white/25 bg-brand-blue`}
        >
          {open ? (
            <X aria-hidden className="size-6" />
          ) : (
            <MessageCircle aria-hidden className="size-6" />
          )}
        </button>
      </div>
    </div>
  );
}
