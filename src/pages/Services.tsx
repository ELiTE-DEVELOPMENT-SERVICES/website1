import { Link } from "react-router-dom";
import {
  ArrowRight, Check, ClipboardList, Hammer, MessagesSquare, PackageCheck, Rocket,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { services } from "../components/services";
import { DiscordButton, Reveal, SectionHeading } from "../components/ui";

const process = [
  {
    icon: MessagesSquare,
    title: "1 · Talk it through",
    copy: "Message Darlington on Discord with your idea. We discuss your framework, player count, vision and what “done” looks like — before any money moves.",
  },
  {
    icon: ClipboardList,
    title: "2 · Scope in writing",
    copy: "Deliverables, timeline, price and dependencies confirmed in writing. No vague promises, no surprise scope creep in either direction.",
  },
  {
    icon: Hammer,
    title: "3 · Build with updates",
    copy: "Day-to-day progress messages while I build — the communication style clients praise in reviews. You always know where your project stands.",
  },
  {
    icon: PackageCheck,
    title: "4 · Test, deliver, support",
    copy: "Tested on a controlled dev server, delivered with config and guidance, and supported after handover so launch day is boring — in a good way.",
  },
];

const briefChecklist = [
  "Platform — FiveM or RedM",
  "Framework — ESX, QBCore, Qbox, VORP, RSG or standalone",
  "What you need — script, MLO/map, UI/NUI, optimization or full build",
  "The idea in a few lines, plus must-have features",
  "Timeline and budget range",
  "References or examples you like (screenshots/links help)",
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Development that treats your server"
        accent="like a product."
        copy="One developer across scripting, mapping, assets, UI and optimization — so every system is designed to work together, and you talk to the person actually building it."
      >
        <div className="mt-8">
          <DiscordButton label="Discuss your project" />
        </div>
      </PageHeader>

      <section className="relative pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.09}>
                <article className="glass glass-hover flex h-full flex-col rounded-3xl p-6">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.accent} shadow-lg`}>
                    <s.icon size={22} className="text-white" />
                  </span>
                  <p className="mt-4 text-[11px] font-bold tracking-[0.18em] text-violet-200/55 uppercase">{s.platform}</p>
                  <h2 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold">{s.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-violet-100/70">{s.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[13px] leading-relaxed text-violet-50/85">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <p className="glass rounded-3xl px-6 py-5 text-center text-sm leading-relaxed text-violet-100/72">
              <strong className="text-white">Pricing is scoped per project</strong> — every server is
              different, so you get a written quote for your exact deliverables instead of a generic
              price list. Message Darlington on Discord for a quote.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Process"
            title="No ghosting. No guesswork."
            accent="Just progress."
            copy="The workflow behind the reviews: clear scope, daily communication, tested delivery."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.09}>
                <div className="glass glass-hover h-full rounded-3xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/30 to-fuchsia-500/30 ring-1 ring-white/15">
                    <step.icon size={20} className="text-fuchsia-200" />
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-violet-100/68">{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grad-border grid gap-10 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-2">
            <div>
              <Rocket size={30} className="text-fuchsia-300" />
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-balance">
                What to include when you <span className="gradient-text">message me</span>
              </h2>
              <p className="mt-3 leading-relaxed text-violet-100/72">
                A good brief gets you a fast, accurate quote. Copy the ready-made template on the
                contact page, fill it in, and send it on Discord.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <DiscordButton />
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold transition hover:border-fuchsia-400/50 hover:bg-white/10"
                >
                  Brief template <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <ul className="space-y-3 self-center">
              {briefChecklist.map((line) => (
                <li key={line} className="flex gap-3 rounded-2xl bg-black/30 px-4 py-3 text-sm font-medium text-violet-50/88 ring-1 ring-white/10">
                  <Check size={17} className="mt-0.5 shrink-0 text-emerald-400" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
