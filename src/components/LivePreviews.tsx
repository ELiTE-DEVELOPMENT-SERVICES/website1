import { useState, type ComponentType } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Backpack, Car, Crosshair, FileSearch, Flame, Hammer, MapPin, Package,
  PhoneCall, Shield, Siren, Sparkles, Truck, UserRound, Wrench,
} from "lucide-react";
import { EASE } from "./ui";

/**
 * Interactive "live system previews" — animated UI mocks of the kinds of
 * systems Darlington builds. Clearly labeled as previews, not real gameplay.
 */

type TabId = "inventory" | "dispatch" | "admin" | "jobs" | "redm";

const tabs: { id: TabId; label: string; platform: string; blurb: string }[] = [
  { id: "inventory", label: "Inventory", platform: "FiveM", blurb: "Drag-and-drop inventory with weights, hotbar, stashes and trunk storage." },
  { id: "dispatch", label: "AI Dispatch", platform: "FiveM", blurb: "911 triage that auto-assigns the nearest unit and tracks every call." },
  { id: "admin", label: "Admin Menu", platform: "FiveM", blurb: "Server-authorized staff tools: spectate, teleport, manage players." },
  { id: "jobs", label: "Civilian Jobs", platform: "FiveM", blurb: "Trucker, Courier and Taxi loops with XP progression and unlocks." },
  { id: "redm", label: "RedM Crafting", platform: "RedM", blurb: "Frontier crafting with balanced recipes, failure chances and feedback." },
];

const item = (name: string, weight: string, count?: number, tone = "from-violet-500/30 to-fuchsia-500/20") => (
  <div className={`relative rounded-xl bg-gradient-to-br ${tone} p-2.5 ring-1 ring-white/15`}>
    <Package size={18} className="text-violet-100/90" />
    <p className="mt-1.5 truncate text-[11px] font-bold">{name}</p>
    <p className="text-[10px] text-violet-100/55">{weight}</p>
    {count ? (
      <span className="absolute top-1.5 right-1.5 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-bold">
        ×{count}
      </span>
    ) : null}
  </div>
);

function InventoryMock() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
      <div>
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-2 font-bold"><Backpack size={15} className="text-sky-300" /> Pockets</span>
          <span className="text-violet-100/60">18.4 / 30.0 kg</span>
        </div>
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-500"
            initial={{ width: 0 }} animate={{ width: "61%" }} transition={{ duration: 1, ease: EASE }} />
        </div>
        <div className="grid grid-cols-3 gap-2 min-[420px]:grid-cols-4">
          {item("Phone", "0.3 kg")}
          {item("Burger", "0.2 kg", 3, "from-amber-500/30 to-orange-500/20")}
          {item("Water", "0.5 kg", 2, "from-sky-500/30 to-blue-500/20")}
          {item("Lockpick", "0.1 kg", 4)}
          {item("Bandage", "0.1 kg", 5, "from-emerald-500/30 to-teal-500/20")}
          {item("Radio", "0.4 kg")}
          {item("Cash", "—", undefined, "from-emerald-500/30 to-lime-500/20")}
          {item("Keys", "0.05 kg")}
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {["1", "2", "3", "4", "5"].map((n, i) => (
            <div key={n} className={`rounded-lg px-2 py-2 text-center text-[11px] font-bold ring-1 ${i === 0 ? "bg-fuchsia-500/25 ring-fuchsia-400/50" : "bg-white/5 ring-white/10 text-violet-100/60"}`}>
              {n}
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-violet-100/50">Hotbar — drag items to assign</p>
      </div>
      <div className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-white/10">
        <p className="inline-flex items-center gap-2 text-xs font-bold"><Car size={15} className="text-fuchsia-300" /> Trunk</p>
        <div className="mt-3 space-y-2">
          {item("Repair Kit", "2.0 kg", 1, "from-sky-500/30 to-violet-500/20")}
          {item("Jerry Can", "5.0 kg", 1, "from-red-500/30 to-orange-500/20")}
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-violet-100/55">
          Stashes, glovebox &amp; ground bags — every move validated on the server.
        </p>
      </div>
    </div>
  );
}

function DispatchMock() {
  const calls = [
    { code: "10-31", text: "Shots fired — Legion Square", unit: "LSPD-12 · 0.4 mi", tone: "text-red-300 ring-red-400/40 bg-red-500/10" },
    { code: "10-50", text: "Vehicle collision — Vespucci Blvd", unit: "EMS-3 · 1.1 mi", tone: "text-amber-300 ring-amber-400/40 bg-amber-500/10" },
    { code: "911", text: "Suspicious person — Mirror Park", unit: "Auto-assigning…", tone: "text-sky-300 ring-sky-400/40 bg-sky-500/10" },
  ];
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-2 font-bold"><Siren size={15} className="text-red-300" /> Dispatch Board</span>
        <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 font-bold text-emerald-300 ring-1 ring-emerald-400/30">6 units on duty</span>
        <span className="rounded-full bg-white/5 px-2.5 py-1 font-semibold text-violet-100/70 ring-1 ring-white/10">Avg. assign: instant</span>
      </div>
      <div className="space-y-2.5">
        {calls.map((c, i) => (
          <motion.div key={c.code + c.text}
            initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.18, duration: 0.55, ease: EASE }}
            className="flex items-center gap-3 rounded-2xl bg-black/30 p-3.5 ring-1 ring-white/10">
            <span className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold ring-1 ${c.tone}`}>{c.code}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{c.text}</p>
              <p className="inline-flex items-center gap-1 text-xs text-violet-100/60"><MapPin size={11} /> {c.unit}</p>
            </div>
            <PhoneCall size={16} className="shrink-0 text-violet-200/50" />
          </motion.div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-violet-100/50">
        Panic button, automatic alerts, incident generator &amp; full call history built in.
      </p>
    </div>
  );
}

function AdminMock() {
  const rows = [
    { name: "Marcus V.", id: "ID 42", status: "In city", tone: "text-emerald-300" },
    { name: "Elena R.", id: "ID 17", status: "Spectating", tone: "text-sky-300" },
    { name: "J. Carter", id: "ID 88", status: "Warned ×1", tone: "text-amber-300" },
  ];
  const actions = ["Noclip", "Spectate", "Teleport", "Spawn vehicle", "Kick", "Ban"];
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-2 font-bold"><Shield size={15} className="text-violet-300" /> Staff Menu</span>
        <span className="rounded-full bg-violet-500/15 px-2.5 py-1 font-bold text-violet-200 ring-1 ring-violet-400/30">Rank: Admin</span>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-3 rounded-xl bg-black/30 px-3.5 py-2.5 ring-1 ring-white/10">
            <UserRound size={16} className="text-violet-200/60" />
            <span className="flex-1 truncate text-sm font-semibold">{r.name}</span>
            <span className="font-mono text-xs text-violet-100/50">{r.id}</span>
            <span className={`text-xs font-bold ${r.tone}`}>{r.status}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {actions.map((a, i) => (
          <span key={a} className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold ring-1 ${i === 1 ? "bg-gradient-to-r from-sky-500/30 to-fuchsia-500/30 ring-fuchsia-400/50" : "bg-white/5 ring-white/10 text-violet-100/75"}`}>
            {a}
          </span>
        ))}
      </div>
      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-violet-100/50">
        <Crosshair size={12} /> Every action re-checked server-side — no client-side trust.
      </p>
    </div>
  );
}

function JobsMock() {
  const jobs = [
    { icon: Truck, name: "Trucker", level: "Lv. 7", xp: 72, pay: "Long-haul routes" },
    { icon: Package, name: "Courier", level: "Lv. 4", xp: 45, pay: "City deliveries" },
    { icon: Car, name: "Taxi", level: "Lv. 9", xp: 88, pay: "Passenger fares" },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {jobs.map((j, i) => (
        <motion.div key={j.name}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 + i * 0.14, duration: 0.55, ease: EASE }}
          className="rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
          <j.icon size={22} className="text-fuchsia-300" />
          <p className="mt-2.5 text-sm font-bold">{j.name} <span className="text-violet-200/60">· {j.level}</span></p>
          <p className="text-xs text-violet-100/60">{j.pay}</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
              initial={{ width: 0 }} animate={{ width: `${j.xp}%` }}
              transition={{ delay: 0.3 + i * 0.14, duration: 0.9, ease: EASE }} />
          </div>
          <p className="mt-1.5 text-[11px] text-violet-100/50">{j.xp}% to next vehicle unlock</p>
        </motion.div>
      ))}
      <p className="text-[11px] text-violet-100/50 sm:col-span-3">
        Job centers, routed deliveries and server-validated payouts — an economy loop from day one.
      </p>
    </div>
  );
}

function RedmMock() {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-2 font-bold"><Hammer size={15} className="text-amber-300" /> Frontier Crafting</span>
        <span className="rounded-full bg-amber-400/15 px-2.5 py-1 font-bold text-amber-300 ring-1 ring-amber-400/30">RedM</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_190px]">
        <div className="space-y-2">
          {[
            { name: "Campfire Kit", needs: "3× Wood · 2× Stone", chance: "95%" },
            { name: "Herbal Tonic", needs: "2× Ginseng · 1× Bottle", chance: "82%" },
            { name: "Reinforced Saddle", needs: "4× Leather · 2× Iron", chance: "64%" },
          ].map((r, i) => (
            <motion.div key={r.name}
              initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.15, duration: 0.55, ease: EASE }}
              className="flex items-center gap-3 rounded-xl bg-black/30 px-3.5 py-3 ring-1 ring-amber-200/15">
              <Flame size={16} className="shrink-0 text-amber-300" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{r.name}</p>
                <p className="truncate text-xs text-amber-100/55">{r.needs}</p>
              </div>
              <span className="text-xs font-bold text-amber-300">{r.chance} success</span>
            </motion.div>
          ))}
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-amber-500/15 to-pink-600/10 p-4 ring-1 ring-amber-300/20">
          <Wrench size={20} className="text-amber-300" />
          <p className="mt-2 text-sm font-bold">Balanced by design</p>
          <p className="mt-1 text-xs leading-relaxed text-amber-50/70">
            Recipes, failure chances and player feedback tuned so crafting adds meaning — without
            shutting new players out.
          </p>
          <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
            <Sparkles size={12} /> Praised in client reviews
          </p>
        </div>
      </div>
      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-violet-100/50">
        <FileSearch size={12} /> Also: stables, evidence, jobs &amp; framework systems for RedM.
      </p>
    </div>
  );
}

const mocks: Record<TabId, ComponentType> = {
  inventory: InventoryMock,
  dispatch: DispatchMock,
  admin: AdminMock,
  jobs: JobsMock,
  redm: RedmMock,
};

export function LivePreviews() {
  const [active, setActive] = useState<TabId>("inventory");
  const reduce = useReducedMotion();
  const ActiveMock = mocks[active];
  const activeTab = tabs.find((t) => t.id === active)!;

  return (
    <div className="grad-border overflow-hidden rounded-[1.75rem] shadow-[0_35px_90px_-30px_rgba(139,92,246,0.65)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-red-400/80" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" aria-hidden />
        <span className="ml-3 truncate font-mono text-xs text-violet-100/55">
          darlington-script — live system preview
        </span>
        <span className="ml-auto hidden shrink-0 items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30 sm:inline-flex">
          <span className="status-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> PREVIEW
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto px-4 pt-4 pb-1 sm:px-5" role="tablist" aria-label="System previews">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-[13px] font-bold whitespace-nowrap transition ${
              active === tab.id
                ? "bg-gradient-to-r from-sky-500 via-violet-600 to-fuchsia-600 text-white shadow-[0_10px_28px_-10px_rgba(236,72,153,0.9)]"
                : "bg-white/5 text-violet-100/70 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tab.label}
            <span className={`ml-2 text-[10px] font-bold tracking-wide uppercase ${active === tab.id ? "text-white/80" : tab.platform === "RedM" ? "text-amber-300" : "text-sky-300"}`}>
              {tab.platform}
            </span>
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <ActiveMock />
          </motion.div>
        </AnimatePresence>
        <p className="mt-5 border-t border-white/10 pt-4 text-sm text-violet-100/65">
          <span className="font-bold text-white">{activeTab.label}:</span> {activeTab.blurb}{" "}
          <span className="text-violet-100/45">(Interactive preview mock — final UI is custom-built for your server.)</span>
        </p>
      </div>
    </div>
  );
}
