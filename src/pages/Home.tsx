import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, BadgeCheck, Building2, Check, ChevronDown, Flame, Layers,
  MonitorSmartphone, ShieldCheck, Sparkles, Star, Tent,
} from "lucide-react";
import { projects, reviews, site, stats } from "../data/site";
import { Background } from "../components/Background";
import { Counter, DiscordButton, EASE, LogoImage, Reveal, SectionHeading } from "../components/ui";
import { LivePreviews } from "../components/LivePreviews";
import { OptimizationChart } from "../components/Optimization";
import { ProjectCard, ReviewCard } from "../components/cards";
import { services } from "../components/services";

const marqueeItems = [
  "Custom Scripts", "MLO & Maps", "UI / NUI", "Optimization", "Full Server Builds",
  "RedM Systems", "ESX", "QBCore", "Qbox", "VORP", "RSG", "Standalone",
];

const previewStrip = [
  { icon: Layers, title: "Scripts", copy: "Inventories, dispatch, jobs, evidence — systems with depth, not reskins.", tone: "from-sky-500/25 to-violet-600/20" },
  { icon: Building2, title: "MLO & Maps", copy: "Interiors and world edits that stream clean and feel native to the city.", tone: "from-violet-500/25 to-fuchsia-600/20" },
  { icon: MonitorSmartphone, title: "UI / NUI", copy: "Cinematic, brand-matched interfaces with motion players can feel.", tone: "from-fuchsia-500/25 to-pink-600/20" },
  { icon: Tent, title: "RedM", copy: "Crafting, stables and frontier economies built for Red Dead RP.", tone: "from-amber-500/25 to-orange-600/20" },
];

export default function Home() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 110]);
  const heroOpacity = useTransform(scrollY, [0, 650], [1, reduce ? 1 : 0.25]);
  const quoted = reviews.filter((r) => r.quote).slice(0, 3);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden pt-[72px]">
        <Background video banner />
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24"
        >
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <LogoImage className="mx-auto h-28 w-auto max-w-[92vw] object-contain text-5xl drop-shadow-[0_18px_45px_rgba(139,92,246,0.65)] sm:h-36 lg:h-44" />
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
              className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-xs font-bold tracking-wide backdrop-blur"
            >
              <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
              Open for select projects
              <span className="text-violet-200/50">·</span>
              <span className="text-sky-300">FiveM</span>
              <span className="text-violet-200/50">&amp;</span>
              <span className="text-amber-300">RedM</span>
              <span className="text-violet-200/50">·</span>
              <span className="inline-flex items-center gap-1">
                <Star size={12} className="fill-amber-400 text-amber-400" /> 1,000+ satisfied customers
              </span>
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
              className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
            >
              I build servers players{" "}
              <span className="gradient-text">never want to leave.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38, ease: EASE }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-violet-50/80 sm:text-lg"
            >
              I&apos;m <strong className="text-white">Darlington</strong>, owner of{" "}
              <strong className="text-white">Darlington Script</strong> — a professional FiveM
              &amp; RedM developer. {site.tagline}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.5, ease: EASE }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <DiscordButton className="w-full sm:w-auto" />
              <Link
                to="/projects"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:border-fuchsia-400/50 hover:bg-white/10 sm:w-auto"
              >
                View Past Projects <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65, ease: EASE }}
              className="glass mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl lg:grid-cols-4"
            >
              {stats.map((s) => (
                <div key={s.label} className="bg-black/25 px-4 py-5">
                  <dd className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">
                    <span className="gradient-text">
                      <Counter value={s.value} suffix={s.suffix} />
                    </span>
                  </dd>
                  <dt className="mt-1 text-[11px] font-semibold tracking-wide text-violet-100/60 uppercase">
                    {s.label}
                  </dt>
                </div>
              ))}
            </motion.dl>

            <motion.a
              href="#live-previews"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="mt-10 inline-flex flex-col items-center gap-1 text-xs font-bold tracking-[0.2em] text-violet-100/55 uppercase transition hover:text-white"
            >
              See it live
              <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
                <ChevronDown size={18} />
              </motion.span>
            </motion.a>
          </div>
        </motion.div>

        {/* Marquee */}
        <div className="relative border-y border-white/10 bg-black/40 py-3.5 backdrop-blur">
          <div className="marquee-track flex w-max items-center gap-8 pr-8">
            {[...marqueeItems, ...marqueeItems].map((itemLabel, i) => (
              <span key={i} className="flex items-center gap-8 text-sm font-bold tracking-wide whitespace-nowrap text-violet-100/75">
                {itemLabel}
                <Sparkles size={14} className="text-fuchsia-400" aria-hidden />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SERVICES PREVIEW ---------- */}
      <section className="relative py-20 sm:py-24">
        <Background intensity={0.6} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What I Build"
            title="Everything your server needs,"
            accent="one developer."
            copy="Scripting, mapping, assets, UI and optimization under one roof — so your systems are designed together, not bolted together."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.09}>
                <Link to="/services" className="glass glass-hover group block h-full rounded-3xl p-6">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.accent} shadow-lg`}>
                    <s.icon size={22} className="text-white" />
                  </span>
                  <p className="mt-4 text-[11px] font-bold tracking-[0.18em] text-violet-200/55 uppercase">{s.platform}</p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-violet-100/68">{s.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky-300 transition group-hover:text-fuchsia-300">
                    Explore service <ArrowRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- LIVE PREVIEWS ---------- */}
      <section id="live-previews" className="relative scroll-mt-24 py-20 sm:py-24">
        <Background intensity={0.7} />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Live System Previews"
            title="Interfaces your players will"
            accent="actually love."
            copy="Tap through interactive previews of the kinds of systems I ship — inventory, AI dispatch, admin tools, civilian jobs and RedM crafting."
          />
          <Reveal className="mt-12">
            <LivePreviews />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewStrip.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className={`h-full rounded-3xl bg-gradient-to-br ${p.tone} p-5 ring-1 ring-white/12`}>
                  <p.icon size={22} className="text-white" />
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold">{p.title} previews</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-violet-50/75">{p.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- REDM ---------- */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_85%_20%,rgba(245,158,11,0.16),transparent_60%),radial-gradient(ellipse_55%_55%_at_10%_85%,rgba(236,72,153,0.14),transparent_60%)]" />
          <div className="bg-noise absolute inset-0 opacity-[0.05]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.28em] text-amber-300 uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-amber-400 to-pink-500" aria-hidden />
              RedM Development
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              The frontier deserves <span className="sunset-text">serious systems too.</span>
            </h2>
            <p className="mt-5 leading-relaxed text-violet-50/75">
              RedM isn&apos;t FiveM with horses — and I don&apos;t treat it that way. Crafting that
              rewards patience, stables and wilderness economies, law &amp; evidence systems, and
              period-correct UI that keeps players immersed in 1899.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Crafting systems praised by RedM server owners in public reviews",
                "VORP, RSG and standalone framework support",
                "Tested on a controlled dev server before it ever touches your live county",
              ].map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-violet-50/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-400/20 ring-1 ring-amber-300/40">
                    <Check size={12} className="text-amber-300" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <DiscordButton label="Build my RedM server" />
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/35 bg-amber-400/10 px-6 py-3.5 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
              >
                Read RedM reviews <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grad-border relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_80%_0%,rgba(245,158,11,0.22),transparent_60%)]" aria-hidden />
              <div className="relative">
                <Flame size={30} className="text-amber-400" />
                <blockquote className="mt-4 text-base leading-relaxed text-violet-50/90 sm:text-lg">
                  “When I asked for a new crafting system the result went beyond what I expected…
                  it didn&apos;t just work, it made gameplay better. In some ways this surpasses
                  crafting systems I&apos;ve seen on large established servers.”
                </blockquote>
                <p className="mt-4 text-sm font-bold">JONASluv <span className="font-medium text-violet-100/55">· RedM server owner, via Cfx.re</span></p>
                <div className="mt-6 flex gap-1" aria-label="5 star review">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- OPTIMIZATION ---------- */}
      <section className="relative py-20 sm:py-24">
        <Background intensity={0.6} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Optimization"
            title="Before & after:"
            accent="performance clients can feel."
            copy="Lag kills communities. I profile first, fix what's actually slow, and measure again — resmon, FPS and load times your players notice on day one."
          />
          <div className="mt-12">
            <OptimizationChart />
          </div>
        </div>
      </section>

      {/* ---------- FEATURED PROJECTS ---------- */}
      <section className="relative py-20 sm:py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Past Projects"
              title="Real systems,"
              accent="public on GitHub."
              copy="Open-source work you can inspect before you ever message me — code quality you don't have to take on faith."
            />
            <Reveal>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold transition hover:border-fuchsia-400/50 hover:bg-white/10"
              >
                All projects &amp; showcases <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS TEASER ---------- */}
      <section className="relative py-20 sm:py-24">
        <Background intensity={0.65} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Reviews"
            title="Trusted by communities."
            accent="1,000+ satisfied customers."
            copy="Server owners who were burned by other devs — and stayed. Every review below links to its original Cfx.re post."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {quoted.map((r, i) => (
              <ReviewCard key={r.id} review={r} index={i} />
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold transition hover:border-fuchsia-400/50 hover:bg-white/10"
            >
              <BadgeCheck size={17} className="text-sky-300" />
              Read all client reviews <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- DISCORD CTA ---------- */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem]">
          <div className="grad-border relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12">
            <Background banner intensity={0.85} />
            <div className="relative">
              <ShieldCheck size={34} className="mx-auto text-fuchsia-300" />
              <h2 className="mx-auto mt-5 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Ready to build a <span className="gradient-text">serious RP server?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-violet-50/78">
                Message Darlington directly on Discord — <strong className="text-white">{site.discordUsername}</strong>.
                Tell me about your city or county, and let&apos;s scope it properly.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <DiscordButton />
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/30 px-6 py-3.5 text-sm font-bold backdrop-blur transition hover:bg-black/50"
                >
                  Project brief template <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
