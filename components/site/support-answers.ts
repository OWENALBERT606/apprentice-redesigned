import { programs } from "./programs";

export type Answer = {
  id: string;
  /** Shown as a button people can choose. */
  label: string;
  /** Words, or starts of words, that lead to this answer. */
  words: string[];
  text: string;
  links?: { href: string; label: string }[];
};

/** Everything the chat can answer. Edit the text here. */
export const answers: Answer[] = [
  {
    id: "donate",
    label: "How do I donate?",
    words: ["donat", "give", "gift", "pay", "bank", "money", "support", "sponsor", "contribut"],
    text: "Choose what you'd like to support on our Donate page and send us a message. We'll reply by email with the ways to give.",
    links: [{ href: "/donate", label: "Donate" }],
  },
  {
    id: "volunteer",
    label: "Can I volunteer?",
    words: ["volunteer", "help out", "mentor", "teach", "tutor", "time"],
    text: "Yes, we'd love your help. You can mentor, teach or lend a skill. Tell us what you enjoy and how much time you have.",
    links: [{ href: "/volunteer", label: "Volunteer" }],
  },
  {
    id: "work",
    label: "Are there jobs or tenders?",
    words: ["job", "work", "career", "vacanc", "hiring", "employ", "tender", "bid", "supplier", "intern", "opportunit", "cv"],
    text: "Open jobs, tenders and other opportunities are listed on our Work with us page. You can apply there and attach a CV or bid.",
    links: [{ href: "/work-with-us", label: "See what's open" }],
  },
  {
    id: "funding",
    label: "How do I apply for funding?",
    words: ["need money", "need support", "my project", "our project", "fund", "grant", "loan", "financ", "capital", "proposal"],
    text: "If you have a project that helps your community, tell us about it with the funding form. You can attach a proposal or budget.",
    links: [{ href: "/work-with-us#apply", label: "Apply for funding" }],
  },
  {
    id: "programs",
    label: "What programs do you run?",
    words: ["program", "programme", "what do you do", "service", "offer", "join", "beneficiar"],
    text: `We run ${programs.length} programs: ${programs.map((p) => p.title.toLowerCase()).join(", ")}.`,
    links: [{ href: "/programs", label: "See our programs" }],
  },
  {
    id: "contact",
    label: "How do I reach you?",
    words: ["contact", "email", "phone", "call", "reach", "address", "office", "where", "locat", "human", "person", "someone", "whatsapp"],
    text: "Send us a message and our team will reply by email.",
    links: [{ href: "/contact", label: "Contact us" }],
  },
  {
    id: "about",
    label: "Who are you?",
    words: ["who are", "about", "apprentice", "mission", "vision", "goal", "ngo", "nonprofit", "organi"],
    text: "APPRENTICE is a nonprofit working with communities in South Sudan on economic well-being, social equity and environmental sustainability.",
    links: [{ href: "/about", label: "About us" }],
  },
  {
    id: "sponsor",
    label: "Can I sponsor a child?",
    words: ["sponsor a", "sponsorship", "adopt", "orphan", "child sponsor"],
    text: "Yes. Each child on our Sponsor a child page has a short story. Choose a child and tell us how you'd like to give, and we'll reply with the next steps.",
    links: [{ href: "/sponsor-a-child", label: "Sponsor a child" }],
  },
  {
    id: "partner",
    label: "Can we partner with you?",
    words: ["partner", "collaborat", "company", "corporate"],
    text: "We welcome partners who bring funding, expertise or people on the ground. Tell us what you have in mind.",
    links: [{ href: "/contact?topic=partner#contact", label: "Talk about partnering" }],
  },
  {
    id: "campaigns",
    label: "Any campaigns running?",
    words: ["campaign", "fundrais", "event"],
    text: "Our current campaigns are on the Campaigns page.",
    links: [{ href: "/campaigns", label: "See campaigns" }],
  },
  {
    id: "stories",
    label: "Can I see your work?",
    words: ["stor", "photo", "picture", "gallery", "news", "impact"],
    text: "You'll find photos in our gallery and reports from communities on our Stories page.",
    links: [
      { href: "/gallery", label: "Gallery" },
      { href: "/stories", label: "Stories" },
    ],
  },
  ...programs.map((program) => ({
    id: program.slug,
    label: program.title,
    words: {
      "education-support": ["school", "educat", "scholarship", "student", "child", "fees", "book"],
      "youth-mentorship": ["youth", "young", "skill", "mentorship"],
      "womens-empowerment": ["women", "woman", "girl", "business", "entrepreneur"],
      "digital-literacy": ["digital", "computer", "internet", "ict"],
      "community-health": ["health", "doctor", "illness", "disease", "hygiene", "medic"],
      "clean-water": ["water", "well", "borehole", "sanitation"],
    }[program.slug] ?? [program.title.toLowerCase()],
    text: program.summary,
    links: [{ href: `/programs/${program.slug}`, label: `About ${program.title.toLowerCase()}` }],
  })),
];

/** The questions offered when the chat opens. */
export const starters = ["donate", "sponsor", "volunteer", "work", "funding", "programs", "contact"];

const normal = (text: string) =>
  ` ${text.toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;

/** Finds the answer that shares the most words with a question. */
export function findAnswer(question: string): Answer | undefined {
  const text = normal(question);
  const scored = answers
    .map((answer) => ({
      answer,
      // Longer matches say more about what was meant.
      score: answer.words
        .filter((word) => text.includes(` ${word}`))
        .reduce((sum, word) => sum + word.length, 0),
    }))
    .sort((a, b) => b.score - a.score);
  return scored[0].score > 0 ? scored[0].answer : undefined;
}

export const isGreeting = (text: string) =>
  /^ (hi|hey|hello|good (morning|afternoon|evening)|salaam|salam) /.test(normal(text)) &&
  normal(text).trim().split(" ").length <= 3;

export const isThanks = (text: string) => / (thanks|thank you|thank|shukran) /.test(normal(text));
