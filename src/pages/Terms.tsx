import { Link } from "react-router-dom";
import { ScrollText } from "lucide-react";
import { site } from "../data/site";
import { PageHeader } from "../components/PageHeader";
import { DiscordButton, Reveal } from "../components/ui";

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. Scope & agreement",
    body: [
      "These terms apply to development services provided by Darlington, owner of Darlington Script (“the Developer”), for FiveM and RedM servers. Before work begins, the deliverables, timeline, price, and any dependencies will be confirmed with the client in writing (typically via Discord). That written agreement, together with these terms, governs the project.",
      "Work outside the agreed scope — new features, redesigns, or additional systems — will be quoted separately and only started once agreed. Reasonable revisions within the original scope are part of the process; changes that alter the agreed deliverables are scope changes.",
    ],
  },
  {
    title: "2. Payment & refunds",
    body: [
      "Payment terms (amount, schedule, and method) are confirmed in writing before work begins. I aim to complete every project to the agreed scope and communicate clearly throughout development.",
      "If I am unable to complete the agreed work because of an issue that is my responsibility, I will discuss the situation with the client and refund the payment for the portion of the agreed work that I have not delivered. If the project cannot be completed at all due to my fault, I will refund the payment received for that project, subject to any applicable payment-provider rules and the written agreement.",
      "Refunds do not automatically apply to completed and approved work, client-requested scope changes, delays caused by missing client materials or access, third-party outages, or circumstances outside my reasonable control. If any issue arises, I will communicate promptly and work toward a fair resolution.",
      "Please contact me before opening a payment dispute so we can review the project scope, delivered work, and next steps together. Any mandatory consumer rights or payment-provider protections remain unaffected.",
    ],
  },
  {
    title: "3. Delivery & support",
    body: [
      "Deliverables are provided in the format agreed for the project (for example, resource files, configuration, and setup guidance). Delivery timelines are estimates based on the agreed scope and on the client providing required materials, access, and feedback in a timely manner.",
      "After delivery, I provide reasonable support for defects in the delivered work — issues where the work does not behave as agreed. Support does not cover modifications made by others, conflicts introduced by third-party resources added afterwards, or new feature requests, though I'm happy to quote for those.",
    ],
  },
  {
    title: "4. Licensing & intellectual property",
    body: [
      "Unless otherwise agreed in writing, custom work created for a client's project is licensed for use on that client's server(s). The Developer retains ownership of underlying tools, libraries, techniques, and general know-how, and may reuse general (non-client-specific) code patterns in other work.",
      "Clients must not resell, redistribute, or claim authorship of delivered work unless a written agreement expressly allows it. Open-source projects published on the Developer's GitHub remain under their respective repository licenses.",
      "The client is responsible for ensuring they have the rights to any assets, branding, or content they supply for use in a project.",
    ],
  },
  {
    title: "5. Third-party services & platform rules",
    body: [
      "FiveM, RedM, Cfx.re, Tebex, hosting providers, and other third-party platforms operate under their own terms, rules, and availability. The Developer is not responsible for third-party outages, policy changes, account decisions, or service discontinuation.",
      "Clients are responsible for ensuring their server, store, and monetization comply with applicable platform rules (including Cfx.re and Tebex requirements). I can help plan and implement technical integrations within the agreed scope, but account approval and third-party service decisions remain with the provider.",
      "Where hosting or other services are purchased on a client's behalf as part of an agreed project, the provider, plan, billing term, currency, renewal cost, and account ownership will be confirmed with the client before purchase, and third-party fees will be kept clearly separate from the development fee.",
    ],
  },
  {
    title: "6. Client responsibilities",
    body: [
      "The client agrees to provide accurate project information, required materials and access, and timely feedback and approvals. Delays caused by missing materials or access may extend timelines accordingly.",
      "For security, hosting and platform accounts should ideally be registered to the client or their business, with access shared only as needed. Never send passwords or payment-card details in chat; use each provider's secure account and payment process.",
      "The client is responsible for backups of their server and data. While I take care when working on client systems, maintaining independent backups remains the client's responsibility.",
    ],
  },
  {
    title: "7. Liability",
    body: [
      "Development services are provided with professional care and skill. To the extent permitted by law, the Developer's total liability for a project is limited to the amount paid for that project. The Developer is not liable for indirect or consequential losses, including lost revenue or player-count changes, arising from third-party services, platform changes, or client modifications.",
      "Nothing in these terms limits liability that cannot be limited under applicable law, or affects mandatory consumer rights.",
    ],
  },
  {
    title: "8. Changes & contact",
    body: [
      "These terms may be updated from time to time; the version in effect when a project is agreed applies to that project. Questions about these terms are welcome before any project begins — clarity up front is part of how Darlington Script works.",
      `Contact: Darlington on Discord (${site.discordUsername}) via the link on the Contact Dev page.`,
    ],
  },
];

export default function Terms() {
  return (
    <>
      <PageHeader
        eyebrow="Terms of Service"
        title="Clear terms,"
        accent="fair outcomes."
        copy="Plain-language terms for working with Darlington Script — scope, payment and refunds, delivery, licensing, and responsibilities on both sides."
      />

      <section className="relative pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="glass flex items-start gap-3.5 rounded-3xl px-6 py-5 text-sm leading-relaxed text-violet-100/75">
              <ScrollText size={20} className="mt-0.5 shrink-0 text-fuchsia-300" />
              <span>
                The short version: we agree the scope, timeline and price in writing before work
                starts; I communicate throughout; and if I can&apos;t deliver agreed work due to my
                own fault, you&apos;re refunded for what wasn&apos;t delivered. The full terms are
                below — and the{" "}
                <Link to="/blog" className="font-bold text-sky-300 underline-offset-2 hover:underline">
                  Dev Blog
                </Link>{" "}
                explains the refund policy in more detail.
              </span>
            </p>
          </Reveal>

          <div className="mt-8 space-y-5">
            {sections.map((s, i) => (
              <Reveal key={s.title} delay={Math.min(i, 3) * 0.06}>
                <article className="glass rounded-3xl p-6 sm:p-8">
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">{s.title}</h2>
                  <div className="mt-3.5 space-y-3.5">
                    {s.body.map((p, j) => (
                      <p key={j} className="leading-relaxed text-violet-100/74">
                        {p}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <p className="text-sm text-violet-100/65">
              Questions about a project or these terms? Talk to Darlington directly.
            </p>
            <div className="mt-5">
              <DiscordButton />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
