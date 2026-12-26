import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Github, Play, Star } from "lucide-react";
import type { Project, Review } from "../data/site";
import { EASE } from "./ui";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: EASE }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="glass glass-hover group flex h-full flex-col overflow-hidden rounded-3xl"
    >
      <div className={`relative h-2 bg-gradient-to-r ${project.accent}`} aria-hidden />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold tracking-wide text-violet-100/85">
            {project.platform}
          </span>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/50 uppercase">
            {project.category}
          </span>
        </div>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
          {project.name}
        </h3>
        <p className="mt-1 font-mono text-xs text-sky-300/80">{project.repo}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-violet-100/70">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.features.map((f) => (
            <li
              key={f}
              className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-[11px] font-semibold text-violet-50/85 ring-1 ring-white/10"
            >
              <Check size={11} className="text-emerald-400" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-violet-100/55">
          {project.frameworks}
        </p>
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:text-fuchsia-300"
        >
          <Github size={16} />
          View on GitHub
          <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </motion.article>
  );
}

function Avatar({ review }: { review: Review }) {
  const [failed, setFailed] = useState(false);
  const initials =
    review.author
      .split(/[\s_-]/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0])
      .join("")
      .toUpperCase() || "C";
  return (
    <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-xs font-bold ring-2 ring-white/15">
      {!failed && review.avatar ? (
        <img
          src={review.avatar}
          alt={`${review.author} avatar`}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

export function ReviewCard({ review, index = 0 }: { review: Review; index?: number }) {
  const reduce = useReducedMotion();
  const redm = review.platform === "RedM";
  return (
    <motion.a
      href={review.href}
      target="_blank"
      rel="noreferrer noopener"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.07, ease: EASE }}
      whileHover={reduce ? undefined : { y: -5 }}
      className="glass glass-hover flex h-full flex-col rounded-3xl p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar review={review} />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{review.author}</p>
            <p className="text-xs text-violet-100/55">{review.role}</p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${
            redm
              ? "bg-amber-400/10 text-amber-300 ring-amber-400/30"
              : "bg-fuchsia-500/10 text-fuchsia-300 ring-fuchsia-400/30"
          }`}
        >
          {review.platform}
        </span>
      </div>

      <div className="mt-4 flex gap-0.5" aria-label="5 star review">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
        ))}
      </div>

      {review.quote ? (
        <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-violet-50/85">
          “{review.quote}”
        </blockquote>
      ) : (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-violet-100/60">
          Read the original community feedback on Cfx.re — open this post to see the full message
          and its discussion in context.
        </p>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
        <span className="text-violet-100/50">{review.date}</span>
        <span className="inline-flex items-center gap-1 font-bold text-sky-300">
          Read original review <ArrowUpRight size={13} />
        </span>
      </div>
    </motion.a>
  );
}

/** Click-to-load YouTube embed (no iframe / tracking until clicked). */
export function YouTubeFacade({ id, title }: { id: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  return (
    <div className="glass glass-hover overflow-hidden rounded-3xl">
      <div className="relative aspect-video w-full bg-gradient-to-br from-violet-900 via-[#150a30] to-fuchsia-950">
        {loaded ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`Play video: ${title}`}
          >
            {!thumbFailed && (
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-95"
                onError={() => setThumbFailed(true)}
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" aria-hidden />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-sky-500 via-violet-600 to-fuchsia-600 shadow-[0_16px_45px_-10px_rgba(236,72,153,0.9)] ring-2 ring-white/30 transition group-hover:scale-110">
                <Play size={26} className="ml-1 fill-white text-white" />
              </span>
            </span>
            <span className="absolute right-4 bottom-4 left-4 text-left">
              <span className="block text-sm font-bold text-white">{title}</span>
              <span className="block text-xs text-violet-100/70">Click to load &amp; play on YouTube</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
