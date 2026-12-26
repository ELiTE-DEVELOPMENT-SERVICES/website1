import type { ComponentType } from "react";
import { Code2, Gauge, LayoutDashboard, Map, Rocket, Tent } from "lucide-react";

export type Service = {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  platform: string;
  summary: string;
  points: string[];
  accent: string;
};

export const services: Service[] = [
  {
    icon: Code2,
    title: "Custom Scripts & Frameworks",
    platform: "FiveM · RedM",
    summary:
      "Bespoke systems built around your vision — inventories, jobs, dispatch, evidence, economy loops and full framework work, all server-validated.",
    points: ["ESX · QBCore · Qbox · VORP · RSG · standalone", "Server-side validation & anti-exploit thinking", "Clean exports & config your team can maintain"],
    accent: "from-sky-400 to-violet-500",
  },
  {
    icon: Map,
    title: "MLO & Mapping",
    platform: "FiveM · RedM",
    summary:
      "Interiors and world edits that feel native to the map: police stations, hospitals, businesses, hideouts and frontier locations with proper collisions and LODs.",
    points: ["Custom interiors (MLO) & map edits", "Optimized streaming, textures & LODs", "Blender asset workflow when you need props"],
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: LayoutDashboard,
    title: "UI / NUI Design",
    platform: "FiveM · RedM",
    summary:
      "Premium interfaces players actually enjoy: HUDs, phones, MDTs, inventories and menus with cinematic motion and a consistent design language.",
    points: ["Modern React-style NUI with smooth animation", "Brand-matched colors, icons & typography", "Responsive layouts for every resolution"],
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: Gauge,
    title: "Optimization & Resmon",
    platform: "FiveM · RedM",
    summary:
      "Profile-first performance work: find the resources eating your frame time, fix the loops, trim the assets, and give your players their FPS back.",
    points: ["Resmon & profiler audit of your live server", "Event-driven rewrites of polling loops", "Asset, texture & streaming cleanup"],
    accent: "from-emerald-400 to-sky-500",
  },
  {
    icon: Rocket,
    title: "Full RP Server Builds",
    platform: "FiveM · RedM",
    summary:
      "From empty txAdmin to a launch-ready city: framework, core systems, jobs, economy, staff tools, store integration and the polish that keeps players.",
    points: ["Complete whitelist / public server builds", "Economy & progression balancing", "Launch checklist, testing & handover support"],
    accent: "from-pink-500 to-amber-400",
  },
  {
    icon: Tent,
    title: "RedM Systems",
    platform: "RedM",
    summary:
      "Frontier-first development for Red Dead RP: crafting, stables, hunting & trading loops, law systems and immersive period-correct UI.",
    points: ["Crafting, stables & wilderness economies", "VORP · RSG · standalone frameworks", "Immersive, lore-friendly interfaces"],
    accent: "from-amber-400 to-orange-600",
  },
];
