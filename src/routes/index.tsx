import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Gift, ArrowRight } from "lucide-react";
import sparkLogo from "@/assets/walmart-spark.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Walmart Member Rewards — Up to $750" },
      { name: "description", content: "Complete a quick registration to unlock your Walmart shopping credit. Up to $750 exclusive member reward." },
      { property: "og:title", content: "Walmart Member Rewards — Up to $750" },
      { property: "og:description", content: "Complete a quick registration to unlock your Walmart shopping credit." },
    ],
  }),
  component: Index,
});

const CLAIM_URL = "https://trksy.org/aff_c?offer_id=3004&aff_id=60748";

const steps = [
  "Click the button below",
  "Enter your basic info",
  "Complete 4–5 required offers",
  "Claim your Walmart shopping credit",
];

const faqs = [
  { q: "How long does it take?", a: "Most deals take between 2–5 minutes each. Some may require a short sign-up or trial completion." },
  { q: "What are deals?", a: "Deals are promotional offers from partner brands. They may include free trials, app installs, or product sign-ups." },
  { q: "How many deals do I have to do?", a: "You typically need to complete between 4 and 5 deals to verify participation and unlock your reward." },
  { q: "When will I receive my reward?", a: "Rewards are usually processed within 24–48 hours after all required deals are successfully completed." },
];

function Index() {
  return (
    <main className="min-h-dvh bg-muted/40">
      <div className="mx-auto w-full max-w-md px-3 py-4 sm:max-w-xl sm:px-4 sm:py-6">
        <header className="flex items-center justify-between gap-3 rounded-2xl bg-card px-3 py-2.5 shadow-sm sm:px-4 sm:py-3">
          <div className="flex min-w-0 items-center gap-2">
            <img
              src={sparkLogo}
              alt="Walmart"
              width={1024}
              height={1024}
              className="h-8 w-auto sm:h-9"
            />
            <span className="truncate text-xs font-semibold text-foreground sm:text-sm">
              Walmart Member Rewards
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-[10px] font-medium text-muted-foreground sm:text-xs">
            Limited spots
          </span>
        </header>

        <section className="mt-3 rounded-2xl bg-card p-5 shadow-sm sm:mt-4 sm:p-8">
          <p className="text-center text-[11px] font-semibold tracking-widest text-muted-foreground sm:text-xs">UP TO</p>
          <h1 className="mt-2 text-center text-[2rem] font-extrabold leading-[1.1] text-foreground sm:text-5xl">
            <span className="text-[var(--walmart-blue)]">$750</span> Exclusive<br />Member Reward
          </h1>
          <p className="mt-3 text-center text-sm text-muted-foreground sm:mt-4 sm:text-base">
            Complete a quick registration to unlock your Walmart shopping credit.
          </p>

          <p className="mt-6 text-center text-[11px] font-semibold tracking-widest text-muted-foreground sm:mt-8 sm:text-xs">HOW TO CLAIM</p>
          <ol className="mt-3 divide-y divide-border rounded-xl border border-border">
            {steps.map((s, i) => (
              <li key={i} className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--walmart-blue)] text-xs font-bold text-white sm:h-8 sm:w-8 sm:text-sm">
                  {i + 1}
                </span>
                <span className="text-sm font-semibold text-foreground">{s}</span>
              </li>
            ))}
          </ol>

          <a
            href={CLAIM_URL}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--reward-red)] px-5 py-4 text-base font-bold text-white shadow-lg transition active:scale-[0.98] hover:brightness-110 sm:mt-6"
          >
            <Gift className="h-5 w-5 text-[var(--walmart-yellow)]" />
            Claim your reward
            <ArrowRight className="h-5 w-5" />
          </a>
          <p className="mt-3 text-center text-[11px] text-muted-foreground sm:text-xs">
            Free to join • No upfront fees • Takes only a few minutes
          </p>

          <p className="mt-6 text-center text-[11px] font-semibold tracking-widest text-muted-foreground sm:text-xs">AVAILABILITY</p>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {["🇺🇸 USA", "🇨🇦 Canada", "🇬🇧 UK", "🇦🇺 Australia"].map((c) => (
              <span key={c} className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground sm:px-4 sm:py-1.5 sm:text-sm">
                {c}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-6 px-1 sm:mt-8 sm:px-2">
          <h2 className="text-center text-lg font-bold text-foreground sm:text-xl">Frequently Asked Questions</h2>
          <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
            {faqs.map((f, i) => (
              <Faq key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </section>

        <footer className="mt-8 pb-6 text-center text-[11px] text-muted-foreground sm:mt-10 sm:text-xs">
          This site is not affiliated with or endorsed by Walmart Inc.
        </footer>
      </div>
    </main>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border bg-card">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:py-4"
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="px-4 pb-4 text-sm text-muted-foreground">{a}</p>}
    </div>
  );
}
