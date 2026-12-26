import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageSquareQuote, ShieldCheck, Star } from "lucide-react";
import { reviews, site } from "../data/site";
import { PageHeader } from "../components/PageHeader";
import { ReviewCard } from "../components/cards";
import { Counter, DiscordButton, EASE, Reveal } from "../components/ui";

type Filter = "All" | "FiveM" | "RedM";

export default function Reviews() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(
    () => (filter === "All" ? reviews : reviews.filter((r) => r.platform === filter)),
    [filter],
  );

  return (
    <>
      <PageHeader
        eyebrow="Client Reviews"
        title="Built with purpose."
        accent="Trusted by communities."
        copy="Good development is more than code — it's clear communication, thoughtful execution, and systems that make a server feel like its own world."
      >
        <div className="glass mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-3xl min-[520px]:grid-cols-3">
          <div className="bg-black/25 px-4 py-5">
            <p className="font-[family-name:var(--font-display)] text-3xl font-bold">
              <span className="gradient-text">
                <Counter value={1000} suffix="+" />
              </span>
            </p>
            <p className="mt-1 text-[11px] font-semibold tracking-wide text-violet-100/60 uppercase">
              Satisfied customers
            </p>
          </div>
          <div className="bg-black/25 px-4 py-5">
            <p className="flex items-center justify-center gap-1.5 font-[family-name:var(--font-display)] text-3xl font-bold">
              5.0 <Star size={22} className="fill-amber-400 text-amber-400" />
            </p>
            <p className="mt-1 text-[11px] font-semibold tracking-wide text-violet-100/60 uppercase">
              Client rating
            </p>
          </div>
          <div className="bg-black/25 px-4 py-5">
            <p className="font-[family-name:var(--font-display)] text-3xl font-bold">
              <span className="gradient-text">Cfx.re</span>
            </p>
            <p className="mt-1 text-[11px] font-semibold tracking-wide text-violet-100/60 uppercase">
              Original posts linked
            </p>
          </div>
        </div>
      </PageHeader>

      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
              <p className="inline-flex items-center gap-2.5 text-sm font-bold">
                <MessageSquareQuote size={18} className="text-fuchsia-300" />
                Testimonials
                <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-xs text-violet-100/70 ring-1 ring-white/10">
                  {String(visible.length).padStart(2, "0")}
                </span>
              </p>
              <div
                className="flex w-full gap-1 rounded-2xl border border-white/12 bg-black/30 p-1.5 sm:w-auto"
                role="group"
                aria-label="Filter reviews by platform"
              >
                {(["All", "FiveM", "RedM"] as Filter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                    className={`flex-1 rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap transition sm:flex-none ${
                      filter === f
                        ? "bg-gradient-to-r from-sky-500 via-violet-600 to-fuchsia-600 text-white shadow-lg"
                        : "text-violet-100/65 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {f === "All" ? "All reviews" : f}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((r, i) => (
                <motion.div
                  key={r.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <ReviewCard review={r} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal className="mt-14">
            <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:p-9 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/30 to-fuchsia-500/30 ring-1 ring-white/15">
                  <ShieldCheck size={22} className="text-emerald-300" />
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
                    Community-sourced feedback
                  </h2>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-violet-100/68">
                    Reviews link to their original Cfx.re posts so you can read them in context.
                    Reviewer avatars load from public forum avatar endpoints when available.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <DiscordButton label="Become the next review" />
                <a
                  href={site.cfxUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold transition hover:border-fuchsia-400/50 hover:bg-white/10"
                >
                  Cfx.re profile <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
