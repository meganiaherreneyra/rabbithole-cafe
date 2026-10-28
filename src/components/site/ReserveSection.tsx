import { useState, type FormEvent } from "react";
import { Check, Copy, Instagram, MessageCircle } from "lucide-react";
import { CAFE } from "./cafe-data";
import { SectionHeading } from "./SignaturesSection";

const TOPICS = ["Table reservation", "Private event / booking", "Menu inquiry", "Collab or design inquiry", "Something else"];

export function ReserveSection() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const composed = () => {
    const lines = [
      `Hi ${CAFE.shortName}!`,
      topic === TOPICS[0] || topic === TOPICS[1] ? `I'd like to inquire about: ${topic}.` : `My inquiry: ${topic}.`,
      message.trim(),
      name.trim() ? `— ${name.trim()}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const open = (kind: "messenger" | "instagram") => {
    const text = composed();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(kind);
    window.open(kind === "messenger" ? CAFE.messenger : CAFE.igDirect, "_blank", "noreferrer");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    open("messenger");
  };

  return (
    <section id="reserve" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Say hello"
          title="Reservations & inquiries"
          blurb="Book a table, plan a private hangout, or just ask about the menu. Write your message below — we'll copy it to your clipboard and open the chat so you can send it straight to us on Messenger or Instagram."
        />
        <form onSubmit={onSubmit} className="max-w-2xl space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Your name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Dela Cruz"
                className="w-full rounded-sm border border-input bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Topic
              </span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full appearance-none rounded-sm border border-input bg-card px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t} className="bg-card">
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-2 block font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Message
            </span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="Hi Rabbit Hole! Table for 4 this Saturday at 2 PM, please…"
              className="w-full resize-y rounded-sm border border-input bg-card px-4 py-3 font-sans text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Send via Messenger
            </button>
            <button
              type="button"
              onClick={() => open("instagram")}
              className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-secondary"
            >
              <Instagram className="h-4 w-4" aria-hidden />
              Send via Instagram
            </button>
          </div>
          <p className="flex items-center gap-2 font-sans text-xs text-muted-foreground" aria-live="polite">
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent" aria-hidden />
                Message copied — paste it into the chat that just opened.
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden />
                Your message is copied automatically, then the chat opens in a new tab.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
