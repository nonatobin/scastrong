import type { Metadata } from "next";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Transparency Platform",
  description:
    "AI-powered tools for real-time governance visibility at Sun City Anthem. Transparent voting records, searchable databases, and a grievance process that works.",
};

const initiatives = [
  {
    title: "AI-Powered Searchable Database",
    desc: "Every Board meeting packet, budget, contract, and policy — searchable by keyword, date, or topic. No more digging through filing cabinets or being told 'that record isn't available.'",
    icon: "🔍",
  },
  {
    title: "Virtual Board Meeting Watch Parties",
    desc: "Live-streamed meetings with real-time polling so residents can register their views. Because showing up at 9 AM on a Tuesday shouldn't be the only way to participate.",
    icon: "📺",
  },
  {
    title: "Transparent Voting Records",
    desc: "Every Board vote documented publicly with who voted yes, who voted no, and the reasoning. Secret votes on matters affecting 7,000+ homeowners are unacceptable.",
    icon: "📊",
  },
  {
    title: "A Grievance Process That Works",
    desc: "The current process pushes residents toward expensive litigation when simple mediation would work. I'll implement a fair, transparent, and documented grievance resolution system.",
    icon: "⚖️",
  },
  {
    title: "Open Budget Dashboard",
    desc: "Real-time visibility into how your HOA dues are spent. No more finding out six months later that legal fees are 3x the budget.",
    icon: "💵",
  },
];

export default function TransparencyPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Transparency Platform
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            Real-Time Governance Visibility — Powered by AI
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-purple-primary/5 rounded-2xl p-8 mb-12 border border-purple-primary/10">
          <p className="text-xl text-charcoal text-center">
            <strong>Sunlight is the best disinfectant.</strong> Over 50% of Board decisions have
            been made in closed/executive sessions — hidden from the homeowners who pay the
            bills. That ends now.
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {initiatives.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 p-6 rounded-xl border border-purple-primary/10 bg-white shadow-sm card-hover"
            >
              <div className="text-3xl flex-shrink-0">{item.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-purple-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Watch: Transparency Vision
          </h2>
          <YouTubeEmbed videoId="n0Bwgd3okLE" title="Nona Tobin Transparency" />
        </section>

        <div className="text-center py-8">
          <Link
            href="/sca-yahoo"
            className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
          >
            See the SCA Yahoo Vision
          </Link>
        </div>
      </article>
    </>
  );
}
