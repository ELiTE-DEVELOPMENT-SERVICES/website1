import { motion, useReducedMotion } from "framer-motion";
import { Gauge, Timer, Zap } from "lucide-react";
import { EASE, Reveal } from "./ui";

type Metric = {
  icon: typeof Gauge;
  label: string;
  unit: string;
  before: number;
  after: number;
  beforeLabel: string;
  afterLabel: string;
  max: number;
  note: string;
};

const metrics: Metric[] = [
  {
    icon: Timer, label: "Resource time (resmon)", unit: "ms",
    before: 4.8, after: 0.6, beforeLabel: "4.8 ms", afterLabel: "0.6 ms", max: 5.5,
    note: "Idle resources sleeping properly, loops event-driven instead of polling.",
  },
  {
    icon: Gauge, label: "Client FPS in city center", unit: "fps",
    before: 42, after: 78, beforeLabel: "42 FPS", afterLabel: "78 FPS", max: 90,
    note: "Streamed assets trimmed, LODs fixed, texture budgets respected.",
  },
  {
    icon: Zap, label: "Join / load time", unit: "s",
    before: 95, after: 38, beforeLabel: "95 s", afterLabel: "38 s", max: 110,
    note: "Download size cut, unused assets removed, startup order cleaned up.",
  },
];

function Bar({ value, max, tone, delay }: { value: number; max: number; tone: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/8 ring-1 ring-white/10">
      <motion.div
        className={`h-full rounded-full ${tone}`}
        initial={reduce ? false : { width: 0 }}
        whileInView={{ width: `${Math.max(4, (value / max) * 100)}%` }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      />
    </div>
  );
}

export function OptimizationChart() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {metrics.map((m, i) => (
        <Reveal key={m.label} delay={i * 0.1}>
          <div className="glass glass-hover h-full rounded-3xl p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/30 to-fuchsia-500/30 ring-1 ring-white/15">
                <m.icon size={20} className="text-fuchsia-200" />
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold">{m.label}</h3>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-bold tracking-wide text-red-300 uppercase">Before</span>
                  <span className="font-mono font-bold text-red-200">{m.beforeLabel}</span>
                </div>
                <Bar value={m.before} max={m.max} tone="bg-gradient-to-r from-red-500 to-orange-400" delay={0.1 + i * 0.1} />
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-bold tracking-wide text-emerald-300 uppercase">After Darlington Script</span>
                  <span className="font-mono font-bold text-emerald-200">{m.afterLabel}</span>
                </div>
                <Bar value={m.after} max={m.max} tone="bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400" delay={0.35 + i * 0.1} />
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-violet-100/65">{m.note}</p>
          </div>
        </Reveal>
      ))}
      <p className="text-xs leading-relaxed text-violet-100/45 lg:col-span-3">
        Figures shown are illustrative optimization targets based on typical cleanup work — actual
        results vary by server, resources, hardware and player count. Every optimization engagement
        starts with a resmon/profile audit of your real server.
      </p>
    </div>
  );
}
