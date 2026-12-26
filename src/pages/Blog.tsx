import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Search, X } from "lucide-react";
import { articles, type Article } from "../data/site";
import { PageHeader } from "../components/PageHeader";
import { DiscordButton, EASE, Reveal } from "../components/ui";

export default function Blog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState<Article | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const inCategory = category === "All" || a.category === category;
      const inQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.body.some((p) => p.toLowerCase().includes(q));
      return inCategory && inQuery;
    });
  }, [query, category]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <PageHeader
        eyebrow="Dev Blog"
        title="Notes from the"
        accent="workbench."
        copy="Policies, process, and the official resources I build against — so clients know exactly how Darlington Script works before we start."
      />

      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full max-w-md">
                <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-violet-200/50" />
                <span className="sr-only">Search articles</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles… (try “refund” or “hosting”)"
                  className="w-full rounded-2xl border border-white/15 bg-black/35 py-3.5 pr-4 pl-11 text-sm font-medium text-white placeholder:text-violet-100/40 backdrop-blur transition outline-none focus:border-fuchsia-400/60 focus:ring-2 focus:ring-fuchsia-500/25"
                />
              </label>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={category === c}
                    className={`rounded-xl px-4 py-2.5 text-[13px] font-bold whitespace-nowrap transition ${
                      category === c
                        ? "bg-gradient-to-r from-sky-500 via-violet-600 to-fuchsia-600 text-white shadow-lg"
                        : "bg-white/5 text-violet-100/65 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {c === "All" ? "All articles" : c}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {visible.length === 0 ? (
            <Reveal className="mt-14 text-center">
              <BookOpen size={34} className="mx-auto text-violet-200/40" />
              <p className="mt-4 font-bold">No articles match “{query}”.</p>
              <p className="mt-1 text-sm text-violet-100/60">Try a different search, or ask Darlington directly on Discord.</p>
              <div className="mt-6">
                <DiscordButton label="Ask on Discord" />
              </div>
            </Reveal>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((a, i) => (
                <Reveal key={a.id} delay={(i % 3) * 0.08}>
                  <button
                    type="button"
                    onClick={() => setOpen(a)}
                    className="glass glass-hover group flex h-full w-full flex-col rounded-3xl p-6 text-left"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-bold text-fuchsia-300">{a.number}</span>
                      <span className="rounded-full bg-white/6 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-violet-100/70 uppercase ring-1 ring-white/10">
                        {a.category}
                      </span>
                    </div>
                    <h2 className="mt-4 font-[family-name:var(--font-display)] text-lg leading-snug font-bold">
                      {a.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-violet-100/68">{a.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sky-300 transition group-hover:text-fuchsia-300">
                      Read article <ArrowRight size={15} />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-end bg-black/70 backdrop-blur-sm sm:place-items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onClick={() => setOpen(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 44, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.985 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="grad-border max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-t-[1.75rem] p-6 sm:rounded-[1.75rem] sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.22em] text-fuchsia-300 uppercase">
                    {open.number} · {open.category}
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                    {open.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 transition hover:bg-white/12"
                  aria-label="Close article"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="mt-4 leading-relaxed font-medium text-violet-50/85">{open.summary}</p>
              <div className="mt-5 space-y-4 border-t border-white/10 pt-5">
                {open.body.map((p, i) => (
                  <p key={i} className="leading-relaxed text-violet-100/75">
                    {p}
                  </p>
                ))}
              </div>

              {open.links && open.links.length > 0 && (
                <div className="mt-7 space-y-2.5 border-t border-white/10 pt-6">
                  <h3 className="text-xs font-bold tracking-[0.2em] text-violet-200/55 uppercase">
                    Official resources
                  </h3>
                  {open.links.map((l) => (
                    <a
                      key={l.href + l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between gap-4 rounded-2xl bg-black/30 px-4 py-3.5 ring-1 ring-white/10 transition hover:ring-fuchsia-400/45"
                    >
                      <span>
                        <span className="block text-sm font-bold">{l.label}</span>
                        {l.note && <span className="block text-xs text-violet-100/55">{l.note}</span>}
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-sky-300" />
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                <DiscordButton label="Discuss this on Discord" />
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold transition hover:bg-white/10"
                >
                  Back to articles
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
