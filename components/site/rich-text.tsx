/**
 * Text typed in the dashboard. A blank line starts a new paragraph, "## " a
 * heading, and lines that begin with "- " become a list.
 */
export function RichText({ text }: { text: string }) {
  const blocks: { type: "h" | "p" | "ul"; lines: string[] }[] = [];
  let fresh = true;

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      fresh = true;
      continue;
    }
    const type = line.startsWith("## ") ? "h" : /^[-•]\s/.test(line) ? "ul" : "p";
    const last = blocks.at(-1);
    const content = type === "p" ? line : line.replace(/^(##|[-•])\s+/, "");
    if (last?.type === type && type !== "h" && (type === "ul" || !fresh))
      last.lines.push(content);
    else blocks.push({ type, lines: [content] });
    fresh = false;
  }

  return (
    <div className="space-y-5 break-words text-lg leading-relaxed text-brand-slate">
      {blocks.map((block, index) =>
        block.type === "h" ? (
          <h2
            key={index}
            data-reveal
            className="pt-3 text-2xl font-semibold leading-snug text-brand-navy"
          >
            {block.lines[0]}
          </h2>
        ) : block.type === "ul" ? (
          <ul key={index} data-reveal className="list-disc space-y-2 pl-6 marker:text-brand-blue">
            {block.lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        ) : (
          <p key={index} data-reveal className="whitespace-pre-line">
            {block.lines.join("\n")}
          </p>
        )
      )}
    </div>
  );
}
