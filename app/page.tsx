"use client";

import { useEffect, useState } from "react";

/* ---------- data ---------- */

const PHONE_DISPLAY = "(916) 736-2265";
const PHONE_HREF = "tel:+19167362265";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#contact" },
];

const SERVICES = [
  {
    no: "01",
    title: "Engine Diagnostics",
    body: "When the check-engine light comes on, guessing gets expensive. Our factory-trained techs pull the codes, test the systems behind them, and tell you what is actually wrong before any part gets ordered.",
    tags: ["Check-engine light", "Scan + verify", "Drivability"],
  },
  {
    no: "02",
    title: "Brake Service",
    body: "Pads, rotors, calipers, fluid and ABS faults on domestic and Japanese vehicles. We measure what is left, show you the wear, and replace only what the inspection says needs replacing.",
    tags: ["Pads + rotors", "Fluid flush", "ABS"],
  },
  {
    no: "03",
    title: "Electrical Repair",
    body: "Batteries, alternators, starters, sensors and the wiring gremlins other shops would rather not chase. Dealership-level electrical training, applied at an independent-shop rate.",
    tags: ["Charging system", "Sensors", "Wiring"],
  },
  {
    no: "04",
    title: "GM Factory Service",
    body: "Chevrolet, GMC, Buick and Cadillac owners get a team trained on those exact platforms. Scheduled maintenance and warranty-style work without the dealership wait or the dealership markup.",
    tags: ["Chevy / GMC", "Buick / Cadillac", "Scheduled service"],
  },
  {
    no: "05",
    title: "Tune-Ups & Maintenance",
    body: "Fluids, filters, plugs, belts and the small things that keep a car out of the repair bay. Honest mileage-based recommendations so you spend on what matters, not on what pads an invoice.",
    tags: ["Fluids + filters", "Plugs + belts", "Inspection"],
  },
  {
    no: "06",
    title: "Domestic & Japanese Repair",
    body: "Trucks and cars, American and import. From routine repair to harder mechanical work, the same crew that customers ask for by name handles the whole job, start to finish.",
    tags: ["Cars + trucks", "Import + domestic", "Mechanical"],
  },
];

const PROCESS = [
  {
    no: "1",
    title: "Tell us what you noticed",
    body: "A noise, a light, a pull to one side. Call or drop by on Butte Ave and describe it in plain words. No appointment maze, no script.",
  },
  {
    no: "2",
    title: "We diagnose, then explain",
    body: "We test the vehicle and find the real cause. Then a tech walks you through it in language that makes sense, the way customers say Dan and Bill always do.",
  },
  {
    no: "3",
    title: "You approve the work and the price",
    body: "Nothing gets done until you say yes to a clear estimate. If something extra turns up mid-job, we stop and call you first.",
  },
  {
    no: "4",
    title: "Factory-trained repair",
    body: "The work gets done by GM factory-trained technicians using the right procedure for your platform, not a shortcut that comes back next month.",
  },
  {
    no: "5",
    title: "Drive away with peace of mind",
    body: "You leave knowing what was fixed, what was checked, and what is worth watching. That is the peace of mind 62 reviewers keep mentioning.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Trustworthy and honest. This is the spot for quality work and the peace of mind that comes with it. I do not take my car anywhere else.",
    context: "On a repeat repair visit",
    place: "South Sacramento",
  },
  {
    quote:
      "Very knowledgeable, professional and honest. The tech took the time to walk through the issue clearly before anything was touched.",
    context: "On an engine diagnostic",
    place: "Butte Ave neighborhood",
  },
  {
    quote:
      "Factory-trained GM techs at independent-shop prices. I have brought multiple family cars here and the answer is always straight.",
    context: "A multi-vehicle family customer",
    place: "Florin corridor",
  },
  {
    quote:
      "Fair pricing and dealership-quality work without the dealership runaround. They earned a customer for as long as I own a car.",
    context: "On scheduled maintenance",
    place: "Fruitridge area",
  },
];

const FAQS = [
  {
    q: "What does factory-trained GM mean for my car?",
    a: "It means the technicians have been trained on the exact platforms General Motors builds — Chevrolet, GMC, Buick and Cadillac. They follow the correct procedure for those vehicles instead of a generic guess. You get dealership-level know-how without the dealership counter.",
  },
  {
    q: "Do you only work on GM and domestic vehicles?",
    a: "No. The GM training is a strength, but the shop services domestic and Japanese cars and trucks alike — brakes, electrical, engine work, diagnostics and routine maintenance across both.",
  },
  {
    q: "Will you tell me the price before you start?",
    a: "Always. We diagnose first, explain what we found, and give you a clear estimate. No work begins until you approve it. If something unexpected turns up partway through, we stop and call you before going further.",
  },
  {
    q: "Where are you located?",
    a: "LS Pros Automotive Shop is at 7946 Butte Ave, Sacramento, CA 95826 — in the Butte Ave, Florin and Fruitridge corridor of South Sacramento.",
  },
  {
    q: "How long has LS Pros been in business?",
    a: "The shop has been family-owned and operating since 2014 — more than a decade serving the same South Sacramento neighborhoods, with a 4.9-star rating across 62 reviews.",
  },
  {
    q: "Can I ask for a specific technician?",
    a: "Plenty of customers do. Reviewers regularly name Dan and Bill as the team members they come back for. Mention who you have worked with before when you call and we will do our best.",
  },
];

/* ---------- reveal hook ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".lsp-reveal");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- small parts ---------- */

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-[3px] ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[1em] w-[1em] fill-current">
          <path d="M10 1.6l2.47 5.27 5.78.62-4.32 3.9 1.2 5.69L10 14.9l-5.13 2.78 1.2-5.69-4.32-3.9 5.78-.62z" />
        </svg>
      ))}
    </span>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-red">
      <span className="h-[7px] w-[7px] bg-red" />
      {children}
    </span>
  );
}

/* ---------- header ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#top" className="flex items-baseline gap-2 leading-none">
          <span className="font-display text-2xl font-bold tracking-tight text-ink">
            LS Pros
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft sm:inline">
            Automotive · Est. 2014
          </span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="font-mono text-[12px] uppercase tracking-[0.13em] text-ink-soft transition-colors hover:text-red"
            >
              {n.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="bg-red px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-paper transition-transform hover:bg-red-deep active:scale-[0.97]"
          >
            {PHONE_DISPLAY}
          </a>
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] border border-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={`block h-[2px] w-4 bg-ink transition-transform duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-4 bg-ink transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-4 bg-ink transition-transform duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>
      {open && (
        <nav className="border-t-2 border-ink bg-paper px-5 py-4 md:hidden">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-paper-3 py-3 font-mono text-[13px] uppercase tracking-[0.13em] text-ink"
            >
              {n.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="mt-4 block bg-red px-4 py-3 text-center font-mono text-[13px] font-bold uppercase tracking-[0.1em] text-paper"
          >
            Call {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section id="top" className="border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:pt-24">
        <div className="lsp-reveal">
          <Eyebrow>South Sacramento · Butte Ave</Eyebrow>
        </div>
        <h1 className="lsp-reveal mt-6 max-w-5xl font-display text-[clamp(2.7rem,8.4vw,6.6rem)] font-bold leading-[0.92] tracking-[-0.03em] text-ink">
          Factory-trained GM techs.{" "}
          <span className="text-red">Independent-shop prices.</span>
        </h1>
        <p className="lsp-reveal mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
          LS Pros Automotive Shop is a family-owned repair shop on Butte Ave.
          Dealership-level training, the kind of straight answer your neighbors
          drive across town for — and a crew customers ask for by name.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-px border-2 border-ink bg-ink lg:grid-cols-4">
          {[
            { big: "4.9", small: "stars / 62 reviews" },
            { big: "2014", small: "family-owned since" },
            { big: "GM", small: "factory-trained techs" },
            { big: "Dan & Bill", small: "asked for by name" },
          ].map((s, i) => (
            <div
              key={s.small}
              className="lsp-reveal bg-paper px-5 py-7"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="font-display text-[clamp(1.7rem,4vw,2.7rem)] font-bold leading-none tracking-tight text-ink">
                {s.big}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.13em] text-ink-soft">
                {s.small}
              </div>
            </div>
          ))}
        </div>

        <div className="lsp-reveal mt-9 flex flex-wrap items-center gap-4">
          <a
            href={PHONE_HREF}
            className="group inline-flex items-center gap-3 bg-red py-4 pl-6 pr-3 text-paper transition-transform hover:bg-red-deep active:scale-[0.98]"
          >
            <span className="font-mono text-[13px] font-bold uppercase tracking-[0.1em]">
              Call {PHONE_DISPLAY}
            </span>
            <span className="flex h-9 w-9 items-center justify-center bg-paper/15 transition-transform group-hover:translate-x-1">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-paper"
                strokeWidth="2.4"
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="square" />
              </svg>
            </span>
          </a>
          <a
            href="#services"
            className="font-mono text-[13px] uppercase tracking-[0.13em] text-ink underline decoration-red decoration-2 underline-offset-[6px] transition-colors hover:text-red"
          >
            See what we fix
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- rating strip ---------- */

function RatingStrip() {
  return (
    <section className="bg-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5">
        <div className="flex items-center gap-3 text-paper">
          <Stars className="text-red text-lg" />
          <span className="font-display text-lg font-semibold">4.9 out of 5</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-3">
            across 62 Google reviews
          </span>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-3">
          Trustworthy · Honest · Dealership-quality work
        </p>
      </div>
    </section>
  );
}

/* ---------- services ---------- */

function Services() {
  return (
    <section id="services" className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="lsp-reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>What we fix</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.02em] text-ink">
              Six things this shop does for South Sacramento drivers.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[12px] uppercase leading-relaxed tracking-[0.1em] text-ink-soft">
            Domestic + Japanese · cars + trucks · diagnosed before a part is
            ordered
          </p>
        </div>

        <div className="mt-12 grid gap-px border-2 border-ink bg-ink md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.no}
              className="lsp-reveal group flex flex-col bg-paper p-7 transition-colors hover:bg-paper-2"
              style={{ animationDelay: `${(i % 3) * 80}ms` }}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[12px] font-bold tracking-[0.1em] text-red">
                  {s.no}
                </span>
                <span className="h-2 w-2 bg-ink transition-colors group-hover:bg-red" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">
                {s.body}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-paper-3 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- process ---------- */

function Process() {
  return (
    <section id="process" className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="lsp-reveal">
          <Eyebrow>How a visit works</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.02em] text-ink">
            No script. No surprise invoice. Five honest steps.
          </h2>
        </div>

        <div className="mt-12 border-t-2 border-ink">
          {PROCESS.map((p) => (
            <div
              key={p.no}
              className="lsp-reveal grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b-2 border-ink py-7 sm:grid-cols-[7rem_1fr_1.4fr] sm:gap-x-8"
            >
              <span className="font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-none text-red">
                {p.no}
              </span>
              <h3 className="self-center font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {p.title}
              </h3>
              <p className="col-span-2 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:col-span-1">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- standards / year-span band ---------- */

function Standards() {
  return (
    <section className="bg-red text-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className="lsp-reveal flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-paper/80">
          <span className="h-[7px] w-[7px] bg-paper" />
          A decade on Butte Ave
        </div>

        <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2">
          <span className="font-display text-[clamp(3rem,11vw,8rem)] font-bold leading-none tracking-[-0.03em]">
            2014
          </span>
          <span className="mb-3 font-display text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-none text-paper/70">
            →
          </span>
          <span className="font-display text-[clamp(3rem,11vw,8rem)] font-bold leading-none tracking-[-0.03em]">
            2026
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="lsp-reveal space-y-5 text-lg leading-relaxed text-paper/90">
            <p>
              LS Pros started as a family operation in 2014 with a simple idea:
              bring dealership-grade skill to an independent shop, and never
              make a customer feel managed. More than a decade later, that is
              still the whole business plan.
            </p>
            <p>
              The techs here are factory-trained on General Motors platforms,
              so a Chevrolet, GMC, Buick or Cadillac gets the correct procedure
              instead of a workaround. But the same crew handles domestic and
              Japanese cars and trucks every day — brakes, electrical, engine
              diagnostics and routine maintenance. Reviewers describe the team
              as trustworthy, knowledgeable and, above all, honest. They name
              Dan and Bill again and again as the people they drive back to.
            </p>
            <p>
              We diagnose before we quote. We explain in plain words before we
              touch a wrench. And we price the work so a fair repair never feels
              like a gamble. That is how a neighborhood shop earns 4.9 stars
              across 62 reviews — one straight answer at a time.
            </p>
          </div>
          <ul className="lsp-reveal space-y-px self-start border-2 border-paper bg-paper">
            {[
              ["Family-owned", "Same owners since day one"],
              ["GM factory-trained", "Dealership procedure, indie price"],
              ["Diagnose first", "No part ordered on a guess"],
              ["You approve everything", "No surprise line items"],
            ].map(([t, d]) => (
              <li key={t} className="bg-red px-5 py-4">
                <div className="font-display text-lg font-bold text-paper">
                  {t}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/75">
                  {d}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */

function Testimonials() {
  return (
    <section id="reviews" className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="lsp-reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>In their words</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.02em] text-ink">
              What South Sacramento drivers say.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Stars className="text-red text-lg" />
            <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink-soft">
              4.9 / 62 reviews
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-px border-2 border-ink bg-ink md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className="lsp-reveal flex flex-col bg-paper p-7 sm:p-9"
              style={{ animationDelay: `${(i % 2) * 90}ms` }}
            >
              <Stars className="text-red" />
              <blockquote className="mt-5 flex-1 font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-paper-3 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                {t.context}
                <span className="text-red"> · {t.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="lsp-reveal mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft">
          Reviews paraphrased from public Google review themes.
        </p>
      </div>
    </section>
  );
}

/* ---------- faq ---------- */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="lsp-reveal">
            <Eyebrow>Before you call</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.02em] text-ink">
              Questions, answered straight.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              The same honesty customers mention in their reviews — here before
              you have even picked up the phone.
            </p>
          </div>

          <div className="lsp-reveal border-t-2 border-ink">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="border-b-2 border-ink">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                      {f.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border-2 border-ink transition-colors ${
                        isOpen ? "bg-red" : "bg-paper"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className={`h-3.5 w-3.5 fill-none transition-transform duration-300 ${
                          isOpen ? "rotate-45 stroke-paper" : "stroke-ink"
                        }`}
                        strokeWidth="3"
                      >
                        <path d="M12 5v14M5 12h14" strokeLinecap="square" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="lsp-reveal">
          <Eyebrow>Find the shop</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[0.96] tracking-[-0.02em] text-ink">
            Bring it by Butte Ave.
          </h2>
        </div>

        <div className="mt-12 grid gap-px border-2 border-ink bg-ink lg:grid-cols-[1fr_1fr]">
          <div className="bg-paper p-8 sm:p-10">
            <a href={PHONE_HREF} className="group block">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                Call the shop
              </span>
              <span className="mt-2 block font-display text-[clamp(2rem,5.5vw,3.4rem)] font-bold leading-none tracking-tight text-ink transition-colors group-hover:text-red">
                {PHONE_DISPLAY}
              </span>
            </a>

            <dl className="mt-9 space-y-px border-2 border-ink bg-ink">
              <div className="bg-paper px-5 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">
                  Address
                </dt>
                <dd className="mt-1 text-[15px] text-ink">
                  7946 Butte Ave, Sacramento, CA 95826
                </dd>
              </div>
              <div className="bg-paper px-5 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">
                  Service area
                </dt>
                <dd className="mt-1 text-[15px] text-ink">
                  South Sacramento — Butte Ave, Florin &amp; Fruitridge corridor
                </dd>
              </div>
              <div className="bg-paper px-5 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">
                  Hours
                </dt>
                <dd className="mt-1 text-[15px] text-ink">
                  Call ahead — we will confirm today&rsquo;s shop hours and get
                  your vehicle in.
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="bg-red px-5 py-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-paper transition-transform hover:bg-red-deep active:scale-[0.97]"
              >
                Call now
              </a>
              <a
                href="https://www.facebook.com/p/Ls-Pros-100068535866672/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-ink px-5 py-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="min-h-[320px] bg-paper">
            <iframe
              title="LS Pros Automotive Shop location map"
              src="https://maps.google.com/maps?q=7946%20Butte%20Ave%2C%20Sacramento%2C%20CA%2095826&output=embed"
              className="h-full min-h-[320px] w-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="font-display text-3xl font-bold tracking-tight">
              LS Pros Automotive Shop
            </div>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-paper-3">
              Family-owned auto repair on Butte Ave since 2014. Factory-trained
              GM techs, honest diagnostics, fair prices — South Sacramento.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-7 gap-y-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-[11px] uppercase tracking-[0.13em] text-paper-3 transition-colors hover:text-red"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-paper/20 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-paper-3 sm:flex-row sm:items-center sm:justify-between">
          <span>{PHONE_DISPLAY} · 7946 Butte Ave, Sacramento, CA 95826</span>
          <span>© 2026 LS Pros Automotive Shop</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */

export default function Page() {
  useReveal();
  return (
    <main>
      <Header />
      <Hero />
      <RatingStrip />
      <Services />
      <Process />
      <Standards />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
