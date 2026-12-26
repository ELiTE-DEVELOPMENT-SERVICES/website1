import { Link } from "react-router-dom";
import { ArrowUpRight, Github, MessagesSquare } from "lucide-react";
import { site } from "../data/site";
import { navLinks } from "./Nav";
import { DiscordIcon, LogoImage } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0a0518]">
      <div className="aurora-orb -bottom-48 left-1/4 h-72 w-72 bg-violet-700/20" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <LogoImage className="h-16 w-auto max-w-[240px] object-contain text-3xl" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-violet-100/65">
              Darlington Script — professional FiveM &amp; RedM development by Darlington. Custom
              scripts, MLO &amp; maps, UI/NUI, optimization and complete RP server builds.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300">
              <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
              Open for select projects
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-bold tracking-[0.24em] text-violet-200/50 uppercase">Pages</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-violet-100/75 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold tracking-[0.24em] text-violet-200/50 uppercase">
              Contact the Dev
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={site.discordUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition hover:text-fuchsia-300"
                >
                  <DiscordIcon size={18} className="text-indigo-300" />
                  Discord: {site.discordUsername}
                  <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2.5 font-medium text-violet-100/75 transition hover:text-white"
                >
                  <Github size={18} />
                  github.com/darlingtonscript
                  <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a
                  href={site.cfxUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2.5 font-medium text-violet-100/75 transition hover:text-white"
                >
                  <MessagesSquare size={18} />
                  Cfx.re community profile
                  <ArrowUpRight size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-violet-100/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Darlington Script · Built by Darlington · Discord:{" "}
            <span className="font-bold text-violet-100/80">{site.discordUsername}</span>
          </p>
          <p>FiveM &amp; RedM are trademarks of their respective owners. Not affiliated with Rockstar Games or Cfx.re.</p>
        </div>
      </div>
    </footer>
  );
}
