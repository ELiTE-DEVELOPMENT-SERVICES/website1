import { ArrowUpRight, ClipboardCopy, Github, MessagesSquare, ShieldCheck } from "lucide-react";
import { briefTemplate, site } from "../data/site";
import { PageHeader } from "../components/PageHeader";
import { CopyButton, DiscordButton, DiscordIcon, LogoImage, Reveal } from "../components/ui";

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Dev"
        title="Let's build your"
        accent="serious RP server."
        copy="The fastest way to reach Darlington is Discord. Send a short brief about your city or county and you'll get a straight answer on scope, timeline and price."
        banner
      />

      <section className="relative pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="grad-border flex h-full flex-col rounded-[1.75rem] p-7 text-center sm:p-9">
              <LogoImage className="mx-auto h-24 w-auto max-w-full object-contain text-4xl drop-shadow-[0_14px_36px_rgba(139,92,246,0.6)]" />
              <p className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-bold text-emerald-300">
                <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
                Open for select FiveM &amp; RedM projects
              </p>

              <div className="mx-auto mt-6 flex w-full max-w-sm items-center gap-3.5 rounded-2xl bg-black/35 px-5 py-4 text-left ring-1 ring-white/12">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#5865F2] shadow-[0_10px_28px_-8px_rgba(88,101,242,0.9)]">
                  <DiscordIcon size={24} className="text-white" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-[0.18em] text-violet-200/55 uppercase">
                    Discord username
                  </span>
                  <span className="block truncate font-mono text-lg font-bold">{site.discordUsername}</span>
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <DiscordButton label="Message on Discord" className="w-full" />
                <CopyButton text={site.discordUsername} label="Copy username" className="w-full py-3.5" />
              </div>

              <div className="mt-8 grid gap-3 border-t border-white/10 pt-7 text-left sm:grid-cols-2">
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 rounded-2xl bg-black/30 px-4 py-3.5 ring-1 ring-white/10 transition hover:ring-fuchsia-400/45"
                >
                  <Github size={20} className="shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">GitHub</span>
                    <span className="block truncate text-xs text-violet-100/55">github.com/darlingtonscript</span>
                  </span>
                  <ArrowUpRight size={15} className="ml-auto shrink-0 text-sky-300" />
                </a>
                <a
                  href={site.cfxUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 rounded-2xl bg-black/30 px-4 py-3.5 ring-1 ring-white/10 transition hover:ring-fuchsia-400/45"
                >
                  <MessagesSquare size={20} className="shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">Cfx.re</span>
                    <span className="block truncate text-xs text-violet-100/55">Community profile &amp; reviews</span>
                  </span>
                  <ArrowUpRight size={15} className="ml-auto shrink-0 text-sky-300" />
                </a>
              </div>

              <p className="mt-7 inline-flex items-start justify-center gap-2 text-xs leading-relaxed text-violet-100/55">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-300" />
                Scope, timeline and price are confirmed in writing before work begins. Never send
                passwords or payment-card details in chat.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass flex h-full flex-col rounded-[1.75rem] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/30 to-fuchsia-500/30 ring-1 ring-white/15">
                  <ClipboardCopy size={20} className="text-fuchsia-200" />
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">Project brief template</h2>
                  <p className="text-sm text-violet-100/60">Copy it, fill it in, paste it into Discord.</p>
                </div>
              </div>

              <pre className="mt-6 flex-1 overflow-x-auto rounded-2xl bg-black/45 p-5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-violet-50/88 ring-1 ring-white/10">
                {briefTemplate}
              </pre>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <CopyButton text={briefTemplate} label="Copy brief template" className="w-full py-3.5" />
                <DiscordButton label="Open Discord" className="w-full" />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-violet-100/62">
                A clear brief gets you a faster, more accurate quote — and it&apos;s exactly how
                the projects in the{" "}
                <a href="/reviews" className="font-bold text-sky-300 underline-offset-2 hover:underline">
                  client reviews
                </a>{" "}
                started.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
