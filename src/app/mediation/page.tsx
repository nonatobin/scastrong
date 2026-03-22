import type { Metadata } from "next";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mediation & Harmony",
  description:
    "Nona Tobin's vision for non-judicial dispute resolution at Sun City Anthem. Professional mediation experience applied to HOA governance.",
};

export default function MediationPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mediation &amp; Harmony
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            Non-Judicial Dispute Resolution for Our Community
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-12">
          <p className="text-lg text-gray-800">
            <strong>The problem:</strong> SCA spends hundreds of thousands of dollars on legal
            fees every year — money that comes directly from your HOA dues. Most of these
            disputes could be resolved through mediation at a fraction of the cost, in a
            fraction of the time, with better outcomes for everyone.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Why Mediation Works Better
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-white border border-purple-primary/10 shadow-sm">
              <h3 className="font-bold text-red-600 mb-2">Current System</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Expensive attorneys ($300-500/hr)</li>
                <li>Takes months or years</li>
                <li>Creates adversarial relationships</li>
                <li>Win/lose outcomes</li>
                <li>Public record (embarrassing for community)</li>
                <li>Attorneys benefit from prolonging disputes</li>
              </ul>
            </div>
            <div className="p-6 rounded-xl bg-white border border-green-500/20 shadow-sm">
              <h3 className="font-bold text-green-600 mb-2">Mediation Model</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Fraction of the cost</li>
                <li>Resolved in days or weeks</li>
                <li>Preserves relationships</li>
                <li>Win/win outcomes possible</li>
                <li>Private and confidential</li>
                <li>Neutral mediator has no financial stake</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Nona&apos;s Qualifications
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Before retiring to Sun City Anthem, Nona spent decades in human resources,
              municipal management, and non-judicial dispute resolution. She knows how to
              bring people to the table, find common ground, and reach agreements that
              everyone can live with.
            </p>
            <p>
              This isn&apos;t theoretical. It&apos;s what Nona did professionally for years —
              and it&apos;s exactly what SCA needs instead of spending your dues on attorneys
              who profit from conflict.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">The Vision</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Step 1:</strong> Establish a formal mediation policy as the first step
              in any HOA dispute — before any attorney is engaged.
            </p>
            <p>
              <strong>Step 2:</strong> Train volunteer mediators from within the community
              (many SCA residents have professional mediation experience).
            </p>
            <p>
              <strong>Step 3:</strong> Create a transparent grievance process with defined
              timelines and accountability.
            </p>
            <p>
              <strong>Step 4:</strong> Reserve legal action for genuine emergencies — not as
              a tool to silence homeowners who ask questions.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Watch: Mediation &amp; Harmony
          </h2>
          <YouTubeEmbed
            videoId="Bij6ifvLBaU"
            title="Nona Tobin Mediation and Harmony"
          />
        </section>

        <div className="text-center py-8">
          <Link
            href="/vote"
            className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
          >
            Vote for Harmony — Vote Nona
          </Link>
        </div>
      </article>
    </>
  );
}
