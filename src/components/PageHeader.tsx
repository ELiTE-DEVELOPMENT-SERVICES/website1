import type { ReactNode } from "react";
import { Background } from "./Background";
import { Reveal } from "./ui";

export function PageHeader({
  eyebrow,
  title,
  accent,
  copy,
  children,
  banner = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  copy?: string;
  children?: ReactNode;
  banner?: boolean;
}) {
  return (
    <section className="relative overflow-hidden pt-[72px]">
      <Background banner={banner} intensity={banner ? 0.85 : 0.7} />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-20 lg:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.28em] text-fuchsia-300 uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-sky-400 to-fuchsia-500" aria-hidden />
            {eyebrow}
            <span className="h-px w-8 bg-gradient-to-r from-fuchsia-500 to-sky-400" aria-hidden />
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title} {accent ? <span className="gradient-text">{accent}</span> : null}
          </h1>
          {copy ? (
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-violet-50/75 sm:text-lg">{copy}</p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
