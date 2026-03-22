import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SCA Yahoo — You Always Have Other Options",
  description:
    "Sun City Anthem YAHOO: AI-powered searchable databases, text and voice tools, real-time governance visibility, and community polling for SCA homeowners.",
};

export default function ScaYahooPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            SCA Yahoo
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            You Always Have Other Options
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-blue-50 border-l-4 border-blue-accent p-6 rounded-r-lg mb-12">
          <p className="text-lg text-gray-800">
            Sun City Anthem YAHOO (You Always Have Other Options) is a concept to give
            homeowners a way to explore alternatives safely and only take action when the data
            or the poll numbers support it.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            This Is NOT About Division
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            It&apos;s about giving every owner access to:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "AI-Powered Searchable Database",
                desc: "Every HOA record — Board packets, budgets, minutes, contracts — searchable by anyone, anytime.",
                icon: "🔍",
              },
              {
                title: "Text & Voice Tools",
                desc: "Accessible tools to understand your rights under NRS 116 and your CC&Rs, available by text or voice.",
                icon: "🗣️",
              },
              {
                title: "Real-Time Governance Visibility",
                desc: "See what your Board is doing as they do it — not months later when the budget is already blown.",
                icon: "📊",
              },
              {
                title: "Community Polling",
                desc: "Data-driven decisions. Before any major action, poll the community so decisions reflect the will of the owners, not just management.",
                icon: "📋",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl border border-purple-primary/10 bg-white shadow-sm card-hover"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-bold text-purple-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            The Cease-and-Desist
          </h2>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
            <p className="text-gray-800">
              The SCA Board sent a cease-and-desist when Nona tried to create this community
              resource. But the concept stands: <strong>owners deserve the information and
              tools to make informed decisions.</strong>
            </p>
            <p className="text-gray-700 mt-3">
              You can&apos;t silence an idea whose time has come. AI makes it possible for
              every homeowner to have the same access to information that management and
              attorneys have had for decades.
            </p>
          </div>
        </section>

        {/* Demo Link */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            See the Demo
          </h2>
          <div className="bg-purple-primary/5 rounded-2xl p-8 border border-purple-primary/10 text-center">
            <p className="text-gray-700 mb-6">
              A working prototype of the SCA Yahoo concept was built to demonstrate what&apos;s
              possible. It includes searchable HOA records, AI-powered Q&amp;A, and community
              tools.
            </p>
            <a
              href="https://www.perplexity.ai/computer/a/sun-city-anthem-yahoo-yHr42KSwTUi4T4QAaqhQBQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg"
            >
              Launch SCA Yahoo Demo &rarr;
            </a>
            <p className="text-sm text-gray-500 mt-3">
              Opens in a new tab. Built as a proof of concept.
            </p>
          </div>
        </section>

        <div className="text-center py-8">
          <Link
            href="/transparency"
            className="px-8 py-4 rounded-full border border-purple-primary text-purple-primary font-bold text-lg hover:bg-purple-primary/5 transition-all inline-block"
          >
            &larr; Back to Transparency Platform
          </Link>
        </div>
      </article>
    </>
  );
}
