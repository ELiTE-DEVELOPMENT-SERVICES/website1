/**
 * Darlington Script — central site data.
 * Edit this file to update projects, reviews, services and blog posts.
 * Images live in public/images/... and are referenced as "/images/...".
 */

export const site = {
  brand: "Darlington Script",
  owner: "Darlington",
  role: "FiveM & RedM Developer",
  tagline:
    "Custom scripts, MLO & maps, UI/NUI and complete RP server builds — engineered like a product, delivered like a partner.",
  discordUsername: "darlingtonscript",
  discordUrl: "https://discord.com/users/930243127812431873",
  githubUrl: "https://github.com/darlingtonscript",
  cfxUrl: "https://forum.cfx.re/u/mr_xdev",
  logo: "/images/brand/logo.png",
  banner: "/images/brand/banner.png",
  /** Cinematic looping background video (banner image is the poster/fallback). */
  heroVideo:
    "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4",
};

export const briefTemplate = `Hi Darlington! I'd like to discuss a project for my server.

• Platform: FiveM / RedM
• Framework: (ESX / QBCore / Qbox / VORP / RSG / standalone)
• What I need: (script / MLO & map / UI-NUI / optimization / full server build)
• The idea in a few lines:
• Must-have features:
• Timeline:
• Budget range:
• References / examples I like:

Thanks!`;

export const stats = [
  { value: 1000, suffix: "+", label: "Satisfied customers" },
  { value: 5, suffix: "", label: "Open-source systems on GitHub" },
  { value: 2, suffix: "", label: "Platforms — FiveM & RedM" },
  { value: 100, suffix: "%", label: "Server-validated, secure code" },
];

export type Project = {
  id: string;
  name: string;
  repo: string;
  platform: "FiveM" | "RedM";
  category: string;
  description: string;
  features: string[];
  frameworks: string;
  href: string;
  accent: string; // tailwind gradient classes
};

export const projects: Project[] = [
  {
    id: "inventory",
    name: "Dalington Inventory",
    repo: "dalington_inventory",
    platform: "FiveM",
    category: "Core System · UI/NUI",
    description:
      "A drag-and-drop inventory built for serious RP: weights, stacking, hotbar, stashes, trunk & glovebox storage and ground bags — with item-use hooks your other resources can plug into.",
    features: ["Drag & drop", "Weight & stacking", "Hotbar", "Stashes", "Trunk / glovebox", "Ground bags"],
    frameworks: "ESX · QBCore · Qbox · Standalone — no database dependency, fully server-validated",
    href: "https://github.com/darlingtonscript/dalington_inventory",
    accent: "from-sky-400 to-violet-500",
  },
  {
    id: "admin",
    name: "Dalington Admin",
    repo: "dalington_admin",
    platform: "FiveM",
    category: "Staff Tools",
    description:
      "A complete staff menu for running a clean city: noclip, spectate, teleport, kick/ban, vehicle spawning and player management — locked down with rank permissions and server authorization.",
    features: ["Noclip", "Spectate", "Teleport", "Kick / ban", "Vehicle spawning", "Rank permissions"],
    frameworks: "Server-authorized actions — every staff action is checked server-side",
    href: "https://github.com/darlingtonscript/dalington_admin",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "jobs",
    name: "Dalington Jobs",
    repo: "dalington_jobs",
    platform: "FiveM",
    category: "Civilian Jobs · Economy",
    description:
      "Trucker, Courier and Taxi civilian jobs with job centers, delivery routes, vehicle unlocks and XP progression — giving new players a real economy loop from day one.",
    features: ["Trucker", "Courier", "Taxi", "Job centers", "Routes", "XP progression"],
    frameworks: "ESX · QBCore · Qbox · Standalone — server-validated payouts",
    href: "https://github.com/darlingtonscript/dalington_jobs",
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    id: "evidence",
    name: "Smart Evidence",
    repo: "darlington_smart_evidence",
    platform: "FiveM",
    category: "Police / DOJ System",
    description:
      "Evidence and chain-of-custody management for law-enforcement RP: case management with auto case numbers, full custody history, and check-out, release and destruction workflows.",
    features: ["Case management", "Auto case numbers", "Custody history", "Check-out / release", "Destruction workflow", "Exports"],
    frameworks: "ACE permissions with clean exports for your MDT / police resources",
    href: "https://github.com/darlingtonscript/darlington_smart_evidence",
    accent: "from-cyan-400 to-blue-600",
  },
  {
    id: "dispatch",
    name: "AI Dispatch",
    repo: "darlington_aidispatch",
    platform: "FiveM",
    category: "Emergency Services",
    description:
      "Smart dispatch that keeps emergency RP moving: 911 triage, auto-assigning the nearest unit, automatic alerts, a panic button, an incident generator and full call history.",
    features: ["911 triage", "Nearest-unit auto-assign", "Auto alerts", "Panic button", "Incident generator", "Call history"],
    frameworks: "Qbox · QBCore · ESX · Standalone",
    href: "https://github.com/darlingtonscript/darlington_aidispatch",
    accent: "from-pink-500 to-amber-400",
  },
];

export const showcases = [
  { id: "C0mD9SLLKbM", title: "FiveM Project Showcase", platform: "FiveM" },
  { id: "YDLMerSDY-M", title: "FiveM Project Showcase II", platform: "FiveM" },
];

export type Review = {
  id: string;
  platform: "FiveM" | "RedM";
  author: string;
  role: string;
  date: string;
  href: string;
  quote?: string;
  avatar?: string;
};

/**
 * Real client reviews, adapted from the supplied testimonials file.
 * Quotes and Cfx.re links are kept faithful to the originals.
 */
export const reviews: Review[] = [
  {
    id: "fivem-19", platform: "FiveM", author: "Tyvion", role: "Server owner", date: "Apr 8, 2026",
    href: "https://forum.cfx.re/t/x-studio-fivem-developer-available-looking-for-work-server-opportunities/5383198/19?u=mr_xdev",
    quote: "Working with this dev has been one of the best investments for my city. He knows how to handle our complex systems and make things simple for me so i can focus on running the community",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/tyvion/96/1.png",
  },
  {
    id: "fivem-34", platform: "FiveM", author: "Neon_stickz", role: "Server team", date: "May 17, 2026",
    href: "https://forum.cfx.re/t/x-studio-fivem-developer-available-looking-for-work-server-opportunities/5383198/34?u=mr_xdev",
    quote: "Thanks alot, working with you has been a game changer, I’ve dealt with multiple developers who promised a lot and delivered little, but you’re just on another level, he understands what I’m trying to build and even gives me suggestions that made the UI better, he’s handling everything like a pro. Couldn’t ask for a better dev on my team 10/10",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/neon_stickz/96/1.png",
  },
  {
    id: "fivem-37", platform: "FiveM", author: "KoHL", role: "Server owner", date: "May 22, 2026",
    href: "https://forum.cfx.re/t/x-studio-fivem-developer-available-looking-for-work-server-opportunities/5383198/37?u=mr_xdev",
    quote: "I was skeptical about outsourcing dev work again after some bad experiences but this was different, we worked together for over a month and i never felt left in the dark because i was getting day to day messages concerning my vision for roleplay system. Really impressive work!",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/kohl/96/1.png",
  },
  {
    id: "fivem-42", platform: "FiveM", author: "Ronald25", role: "Server owner", date: "Jun 9, 2026",
    href: "https://forum.cfx.re/t/x-studio-fivem-developer-available-looking-for-work-server-opportunities/5383198/42?u=mr_xdev",
    quote: "look i don’t usually leave reviews but this one deserves it because i didn’t expect much when i first hired him, i’ve been burned by devs before so i was skeptical. dude been building my entire FiveM whitelist server over the past month and crushed it, like i didn’t have to chase him down or repeat myself, he came up with ideas i didn’t think of that made everything look way cleaner. actually felt like someone on my team, worth every penny.",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/ronald25/96/1.png",
  },
  {
    id: "fivem-58", platform: "FiveM", author: "Cfx.re community member", role: "Community feedback", date: "View on Cfx.re",
    href: "https://forum.cfx.re/t/x-studio-fivem-developer-available-looking-for-work-server-opportunities/5383198/58?u=mr_xdev",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/anonymous/96/1.png",
  },
  {
    id: "fivem-65", platform: "FiveM", author: "Cfx.re community member", role: "Community feedback", date: "View on Cfx.re",
    href: "https://forum.cfx.re/t/x-studio-fivem-developer-available-looking-for-work-server-opportunities/5383198/65?u=mr_xdev",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/anonymous/96/1.png",
  },
  {
    id: "redm-16", platform: "RedM", author: "JONASluv", role: "Server owner", date: "Mar 18, 2026",
    href: "https://forum.cfx.re/t/developer-x-studio-redm-custom-scripts-frameworks-high-quality-systems/5377120/16?u=mr_xdev",
    quote: "I’ve been working with this developer for some months now and it genuinely felt like collaborating with someone who understands the why behind each feature not just how to build it. When I asked for a new crafting system the result went beyond what I expected on here, it is well balanced and easy for players to pick up. The level of detail really stood out from the visuals, player feedback to failure chances all came together to add meaning while still keeping the server accessible. It didn’t just work it made gameplay better. Honestly, in some ways this surpasses crafting systems I’ve seen on large established servers. If you want a developer I can surely recommend him.",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/jonasluv/96/1.png",
  },
  {
    id: "redm-38", platform: "RedM", author: "Cfx.re community member", role: "Community feedback", date: "View on Cfx.re",
    href: "https://forum.cfx.re/t/developer-x-studio-redm-custom-scripts-frameworks-high-quality-systems/5377120/38?u=mr_xdev",
    avatar: "https://forum.cfx.re/user_avatar/forum.cfx.re/anonymous/96/1.png",
  },
];

export type Article = {
  id: number;
  number: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
  links?: { label: string; href: string; note?: string }[];
};

/** Dev Blog articles, adapted from the supplied dev blog file and rebranded to Darlington Script. */
export const articles: Article[] = [
  {
    id: 1, number: "01", title: "Refund Policy", category: "POLICIES",
    summary: "Clear expectations, fair outcomes, and accountability when a project cannot be completed.",
    body: [
      "I aim to complete every project to the agreed scope and communicate clearly throughout development. Before work begins, we should confirm the deliverables, timeline, price, and any dependencies in writing.",
      "If I am unable to complete the agreed work because of an issue that is my responsibility, I will discuss the situation with the client and refund the payment for the portion of the agreed work that I have not delivered. If the project cannot be completed at all due to my fault, I will refund the payment received for that project, subject to any applicable payment-provider rules and the written agreement.",
      "Refunds do not automatically apply to completed and approved work, client-requested scope changes, delays caused by missing client materials or access, third-party outages, or circumstances outside my reasonable control. If any issue arises, I will communicate promptly and work toward a fair resolution.",
      "Please contact me before opening a payment dispute so we can review the project scope, delivered work, and next steps together. Any mandatory consumer rights or payment-provider protections remain unaffected.",
    ],
  },
  {
    id: 2, number: "02", title: "One Developer. A Complete Skill Set.", category: "ABOUT MY WORK",
    summary: "I built my skills across scripting, mapping, assets, Blender, graphics, and animation before offering complete server builds.",
    body: [
      "I work independently across the practical disciplines involved in building a FiveM or RedM server. Before I began offering complete server-build projects, I studied and practiced scripting, mapping, asset creation, Blender workflows, graphic design, animation, and the connected systems needed to bring a server together.",
      "That broad foundation helps me approach projects as one connected experience instead of treating every feature as an isolated task. I can plan how scripts, UI, assets, world design, and player interactions should work together, and identify dependencies early.",
      "I work directly with clients, keep communication in one place, and explain trade-offs as the project develops. For highly specialized work, external services or specialist support may still be appropriate; I will be transparent about that rather than promise that every possible task can be handled alone.",
      "The goal is a cohesive, maintainable server experience built around your vision—not a collection of disconnected resources.",
    ],
  },
  {
    id: 3, number: "03", title: "Cfx.re Documentation", category: "OFFICIAL RESOURCES",
    summary: "The central starting point for the Cfx.re ecosystem, platform resources, and developer guidance.",
    body: [
      "Cfx.re is the home of the FiveM and RedM platform ecosystem. Official documentation is the best place to check current platform behavior, setup guidance, supported workflows, and developer references before making implementation decisions.",
      "I use official documentation as a reference point and recommend clients do the same when reviewing server requirements or platform changes.",
    ],
    links: [
      { label: "Cfx.re documentation", href: "https://docs.fivem.net/", note: "Official FiveM documentation portal" },
      { label: "Cfx.re forums", href: "https://forum.cfx.re/", note: "Community discussions and support" },
    ],
  },
  {
    id: 4, number: "04", title: "FiveM Documentation", category: "OFFICIAL RESOURCES",
    summary: "Official guides and references for GTA V multiplayer server development.",
    body: [
      "The official FiveM documentation covers server setup, scripting, resources, networking, native references, and other technical topics. It is a useful baseline when building or maintaining a FiveM project.",
      "Platform APIs and recommended practices can change. Check the current documentation rather than relying on an old snippet or an outdated tutorial.",
    ],
    links: [
      { label: "FiveM documentation", href: "https://docs.fivem.net/", note: "Guides, references, and native documentation" },
      { label: "FiveM server manual", href: "https://docs.fivem.net/docs/server-manual/setting-up-a-server/", note: "Official server setup guide" },
      { label: "FiveM native reference", href: "https://docs.fivem.net/natives/", note: "Native function reference" },
    ],
  },
  {
    id: 5, number: "05", title: "RedM Documentation", category: "OFFICIAL RESOURCES",
    summary: "Platform guidance for building immersive Red Dead Redemption 2 roleplay experiences.",
    body: [
      "RedM development shares parts of the Cfx.re ecosystem with FiveM, but Red Dead Redemption 2 has its own game-specific requirements and workflows. Always verify that a resource, native, asset, or technique is actually compatible with RedM.",
      "For RedM projects, I recommend checking current official platform guidance and testing changes in a controlled development server before deploying to a live community.",
    ],
    links: [
      { label: "Cfx.re documentation", href: "https://docs.fivem.net/", note: "Official platform documentation portal" },
      { label: "Cfx.re RedM forum", href: "https://forum.cfx.re/c/redm/55", note: "RedM community and technical discussions" },
    ],
  },
  {
    id: 6, number: "06", title: "Tebex Documentation", category: "OFFICIAL RESOURCES",
    summary: "Learn about store setup, packages, payments, integrations, and server monetization workflows.",
    body: [
      "Tebex provides commerce tooling used by many game-server communities. Before launching a store, review the current Tebex documentation and applicable platform rules so products, checkout, permissions, and delivery are configured appropriately.",
      "Store setup can depend on the server platform, the products being sold, account verification, and the integration you choose. I can help plan or implement the technical integration within the agreed project scope, but account approval and third-party service decisions remain with the provider.",
    ],
    links: [
      { label: "Tebex documentation", href: "https://docs.tebex.io/", note: "Official developer and store guides" },
      { label: "Tebex creator portal", href: "https://www.tebex.io/", note: "Products and platform information" },
    ],
  },
  {
    id: 7, number: "07", title: "Server Hosting Guide", category: "INFRASTRUCTURE",
    summary: "Choose a host around location, performance, support, backups, and your server's real requirements.",
    body: [
      "There is no single hosting provider that is best for every FiveM or RedM server. The right choice depends on player count, resource load, server location, budget, DDoS protection, backup options, support quality, and how much control your team needs.",
      "Start by comparing providers against the current Cfx.re requirements and your expected workload. Confirm that the plan supports your intended server setup, gives you access to the files and configuration you need, and offers a clear process for backups, upgrades, and support.",
      "I can help compare suitable hosting options and, if you request it, purchase or configure hosting on your behalf as part of an agreed project. Before any purchase, I will confirm the provider, plan, billing term, currency, renewal cost, and account ownership with you. Hosting fees and renewals should be clearly separated from my development fee.",
      "For security, the hosting account should ideally be registered to you or your business, with access shared only as needed. Never send passwords or payment-card details in chat; use the provider's secure account and payment process.",
    ],
    links: [
      { label: "Cfx.re server setup guidance", href: "https://docs.fivem.net/docs/server-manual/setting-up-a-server/", note: "Review requirements before choosing a plan" },
      { label: "FiveM hosting providers", href: "https://zap-hosting.com/", note: "One provider to compare; review current plans and terms" },
      { label: "Game server hosting", href: "https://www.gtxgaming.co.uk/", note: "Another provider to compare; check current FiveM/RedM support" },
      { label: "Game server hosting", href: "https://logicservers.com/", note: "Compare available locations, plans, and support" },
    ],
  },
];
