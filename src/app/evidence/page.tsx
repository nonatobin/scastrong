import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Evidence: Damage Done",
  description:
    "A decade of documented misconduct at Sun City Anthem — management overreach, Board abdication, attorney corruption, and the wrongful sale of 2763 White Sage Drive.",
};

const evidenceSections = [
  {
    title: "Management Overreach",
    desc: "FirstService Residential / Red Rock Financial Services secretly conducting foreclosure sales, GM paid $100K+ over market, and management controlling the budget without owner oversight.",
    href: "/evidence/management",
    icon: "🏢",
    severity: "high",
  },
  {
    title: "Board Abdication",
    desc: "50%+ decisions in secret sessions, rubber-stamping management, approving a dozen secret home sales, and removing elected Board members without a hearing.",
    href: "/evidence/board",
    icon: "🏛️",
    severity: "high",
  },
  {
    title: "Attorney Corruption",
    desc: "Adam Clarkson firm billing 3x budget, claiming authority to direct the Board, and using legal fees to silence whistleblowers.",
    href: "/evidence/attorney",
    icon: "⚖️",
    severity: "high",
  },
  {
    title: "Board Never Approved the Sale",
    desc: "The critical evidence: the sale of 2763 White Sage Drive is voidable because the Board never authorized it in compliance with NRS 116.",
    href: "/evidence/board-never-approved-sale",
    icon: "🔴",
    severity: "critical",
  },
  {
    title: "The Paper Heist Timeline",
    desc: "From Bruce Hansen's death in 2012 to a decade of litigation — a chronological walkthrough of every key event.",
    href: "/evidence/timeline",
    icon: "📅",
    severity: "medium",
  },
];

export default function EvidencePage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Evidence: Damage Done
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            A Decade of Documented Misconduct — Searchable &amp; Permanent
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-12">
          <p className="text-lg text-gray-800">
            <strong>&ldquo;I&apos;m not mad, I&apos;m documented.&rdquo;</strong> Every claim on
            this site is backed by public records, court filings, NRS statutes, and official
            documents. This isn&apos;t opinion — it&apos;s evidence.
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {evidenceSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className={`block p-6 rounded-xl border shadow-sm card-hover ${
                section.severity === "critical"
                  ? "border-red-500/30 bg-red-50/50"
                  : "border-purple-primary/10 bg-white"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{section.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-purple-primary">
                      {section.title}
                    </h2>
                    {section.severity === "critical" && (
                      <span className="px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full">
                        CRITICAL
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700">{section.desc}</p>
                </div>
                <div className="text-purple-primary flex-shrink-0 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="bg-warm-gray rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-charcoal mb-3">
            Key Legal Standard
          </h3>
          <p className="text-gray-700 max-w-2xl mx-auto text-lg">
            <strong>Fraud on the court has NO statute of limitations.</strong> The evidence
            shows falsified documents were used to trick the court into believing the Board
            approved the sale of 2763 White Sage Drive. This fight isn&apos;t over.
          </p>
        </div>
      </article>
    </>
  );
}
