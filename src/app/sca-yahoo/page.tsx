import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SCA YAHOO — You Always Have Other Options",
  description:
    "Sun City Anthem YAHOO: Nona Tobin's plan for radical transparency — AI-powered searchable databases, live-streamed Board meetings, community polling, and digital tools for all 7,144 SCA households.",
};

export default function ScaYahooPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            SCA YAHOO
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            You Always Have Other Options
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* What is SCA YAHOO */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            What is SCA YAHOO?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Sun City Anthem YAHOO (You Always Have Other Options) is Nona
            Tobin&apos;s plan to bring radical transparency and AI-powered tools
            to the 7,144 households of Sun City Anthem.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            SCA YAHOO will be a separate Nevada LLC formed exclusively for the
            benefit of SCA owners and residents. It will:
          </p>
          <ul className="space-y-4 mb-6">
            {[
              "Operate a searchable database of ALL HOA records — budgets, meeting minutes, vendor contracts, legal filings",
              "Provide AI assistants that can answer questions about your rights under NRS 116 in plain English",
              "Stream Board meetings live with real-time community polling",
              "Give every club a digital home with scheduling, chat, and member directories",
              "Offer training courses so owners understand HOA governance",
              "Collect non-assessment revenue ($1/month community membership) to keep SCA compliant with IRS §528 while funding technology the Board has refused to invest in",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-purple-primary font-bold text-xl mt-0.5">•</span>
                <span className="text-gray-700 text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Why a separate LLC */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Why a Separate LLC?
          </h2>
          <div className="bg-purple-primary/5 rounded-xl p-6 border border-purple-primary/10 mb-6">
            <p className="text-gray-700 text-lg mb-4">
              HOAs are restricted by IRS §528 — they can&apos;t earn non-member
              income without tax consequences. SCA YAHOO, as a separate entity,
              can operate technology services, accept memberships from non-owners
              (realtors, prospective buyers, researchers), and generate revenue
              that funds transparency tools for everyone.
            </p>
            <p className="text-gray-700 text-lg">
              The Board sent a cease-and-desist when Nona first proposed this
              concept. But the idea survives because it&apos;s legally sound,
              financially sustainable, and desperately needed.
            </p>
          </div>
        </section>

        {/* What's in the demo */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            What&apos;s in the Demo?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            I built a working prototype to prove this isn&apos;t just talk:
          </p>
          <div className="space-y-4 mb-8">
            {[
              { status: "✅", text: "All 62 chartered SCA clubs — searchable with 9 category filters and location tags for all 3 community centers" },
              { status: "✅", text: "3 searchable databases with 24 FAQs covering club procedures, governance/legal (NRS 116, IRS §528), and David Berman's rescued Anthem Journal archive" },
              { status: "✅", text: "Mobile responsive, dark mode, full-text search" },
              { status: "🔜", text: "NotebookLM integration — AI-powered deep research across all SCA documents" },
              { status: "🔜", text: "Skool community — chat, clubs, classroom, video" },
              { status: "🔜", text: "Voice assistant powered by Nona's AI clone" },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3">
                <span className="text-xl">{item.status}</span>
                <span className="text-gray-700 text-lg">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://www.perplexity.ai/computer/a/sun-city-anthem-yahoo-d0JQMbxLRcKbY5TtoxjB1Q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-5 rounded-full bg-purple-primary text-white font-bold text-xl hover:bg-purple-dark transition-all shadow-lg"
            >
              🔍 Explore the Demo →
            </a>
            <p className="text-sm text-gray-500 mt-3">
              Opens in a new tab. Built as a proof of concept.
            </p>
          </div>
        </section>

        {/* The Vision */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            The Vision: What a Board Member with AI Tools Can Do
          </h2>
          <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #6B21A8 0%, #D97706 100%)" }}>
            <div className="px-6 md:px-10 py-8 text-white">
              <p className="text-lg mb-4 font-semibold">
                Imagine a Board meeting where:
              </p>
              <ul className="space-y-4 mb-6">
                {[
                  "Every owner can see every agenda item, with AI-generated plain-English summaries of what's being voted on",
                  "Real-time polling shows the Board exactly how the community feels BEFORE they vote",
                  "Every vendor contract, every budget line item, every legal filing is searchable by any owner in seconds",
                  "An AI assistant can answer \"What did the Board decide about the pool renovation?\" and cite the exact meeting minutes",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-gold-light text-xl">→</span>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg leading-relaxed mb-4">
                That&apos;s not science fiction. The technology exists today. I&apos;ve
                demonstrated it. All it needs is a Board member who understands it and
                has the authority to implement it.
              </p>
              <p className="text-xl font-bold text-gold-light">
                That&apos;s why I&apos;m running.
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-4 justify-center py-8">
          <Link
            href="/"
            className="px-8 py-4 rounded-full border border-purple-primary text-purple-primary font-bold text-lg hover:bg-purple-primary/5 transition-all inline-block text-center"
          >
            ← Back to Home
          </Link>
          <Link
            href="/transparency"
            className="px-8 py-4 rounded-full border border-purple-primary text-purple-primary font-bold text-lg hover:bg-purple-primary/5 transition-all inline-block text-center"
          >
            Transparency Platform →
          </Link>
        </div>
      </article>
    </>
  );
}
