import { Link } from "react-router-dom";
import { ArrowRight, Github } from "lucide-react";
import { projects, showcases, site } from "../data/site";
import { PageHeader } from "../components/PageHeader";
import { ProjectCard, YouTubeFacade } from "../components/cards";
import { DiscordButton, Reveal, SectionHeading } from "../components/ui";

export default function Projects() {
  return (
    <>
      <PageHeader
        eyebrow="Past Projects"
        title="Systems already running"
        accent="in real cities."
        copy="Public, inspectable work from Darlington Script — core systems, staff tools, jobs, evidence and dispatch. Read the code before you hire the dev."
      >
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold backdrop-blur transition hover:border-fuchsia-400/50 hover:bg-white/10"
          >
            <Github size={17} /> github.com/darlingtonscript
          </a>
          <DiscordButton label="Commission something similar" />
        </div>
      </PageHeader>

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}

            <Reveal delay={0.16}>
              <div className="grad-border flex h-full flex-col justify-center rounded-3xl p-6">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">
                  Your server could be <span className="gradient-text">next.</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-violet-100/72">
                  Custom scripts, MLO &amp; maps, UI/NUI, RedM systems or a complete server build —
                  scoped in writing, built in the open, delivered with support.
                </p>
                <div className="mt-6">
                  <DiscordButton label="Start a project" className="w-full" />
                </div>
                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-bold text-sky-300 transition hover:text-fuchsia-300"
                >
                  See services <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Video Showcases"
            title="Watch past work"
            accent="in motion."
            copy="FiveM project showcases on YouTube — click to load and play. Want a live walkthrough of a system for your server? Ask on Discord."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {showcases.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1}>
                <YouTubeFacade id={s.id} title={`${s.title} — Darlington Script`} />
                <p className="mt-3 text-center text-sm font-semibold text-violet-100/70">
                  {s.title} <span className="text-sky-300">· {s.platform}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
