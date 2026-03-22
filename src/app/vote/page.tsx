import type { Metadata } from "next";
import Link from "next/link";
import { CountdownTimer } from "@/components/CountdownTimer";

export const metadata: Metadata = {
  title: "How to Vote — SCA Board Election 2026",
  description:
    "Vote Nona Tobin for SCA Board of Directors 2026. Ballots sent March 22, voting ends April 29 at 4 PM PT. Vote online at ivotehoa.com or by mail.",
};

export default function VotePage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How to Vote
          </h1>
          <p className="text-xl text-gold-light font-semibold mb-8">
            SCA Board of Directors Election 2026
          </p>
          <CountdownTimer />
          <p className="text-white/80 text-sm mt-3">
            Voting ends April 29, 2026 at 4:00 PM PT
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Key Dates */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">Key Dates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-green-50 border border-green-200 text-center">
              <div className="text-3xl mb-2">📬</div>
              <h3 className="font-bold text-green-800 text-lg">Ballots Sent</h3>
              <p className="text-green-700 text-2xl font-bold">March 22, 2026</p>
              <p className="text-green-600 text-sm mt-1">Check your mailbox!</p>
            </div>
            <div className="p-6 rounded-xl bg-blue-50 border border-blue-200 text-center">
              <div className="text-3xl mb-2">🗳️</div>
              <h3 className="font-bold text-blue-800 text-lg">Voting Period</h3>
              <p className="text-blue-700 text-2xl font-bold">Mar 22 — Apr 29</p>
              <p className="text-blue-600 text-sm mt-1">Vote anytime during this window</p>
            </div>
            <div className="p-6 rounded-xl bg-red-50 border border-red-200 text-center">
              <div className="text-3xl mb-2">⏰</div>
              <h3 className="font-bold text-red-800 text-lg">Deadline</h3>
              <p className="text-red-700 text-2xl font-bold">Apr 29 at 4 PM</p>
              <p className="text-red-600 text-sm mt-1">Pacific Time — don&apos;t miss it!</p>
            </div>
          </div>
        </section>

        {/* How to Vote */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">Two Ways to Vote</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-purple-primary/10 bg-white shadow-sm">
              <div className="text-3xl mb-3">💻</div>
              <h3 className="text-xl font-bold text-purple-primary mb-3">
                Vote Online
              </h3>
              <ol className="space-y-2 text-gray-700 list-decimal pl-5">
                <li>
                  Go to{" "}
                  <a
                    href="https://ivotehoa.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-primary font-semibold hover:underline"
                  >
                    ivotehoa.com
                  </a>
                </li>
                <li>Enter the credentials from your ballot packet</li>
                <li>Select <strong>Nona Tobin</strong></li>
                <li>Submit your ballot</li>
              </ol>
              <p className="text-sm text-gray-500 mt-3">
                Fastest and most convenient option.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-purple-primary/10 bg-white shadow-sm">
              <div className="text-3xl mb-3">✉️</div>
              <h3 className="text-xl font-bold text-purple-primary mb-3">
                Vote by Mail
              </h3>
              <ol className="space-y-2 text-gray-700 list-decimal pl-5">
                <li>Fill out the paper ballot from your packet</li>
                <li>Select <strong>Nona Tobin</strong></li>
                <li>Seal it in the provided envelope</li>
                <li>Mail it back OR drop it off at the designated location</li>
              </ol>
              <p className="text-sm text-gray-500 mt-3">
                Allow 5-7 days for mail delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Campaign Materials */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Campaign Materials
          </h2>
          <div className="bg-warm-gray rounded-2xl p-8">
            <div className="space-y-4">
              <a
                href="https://nonatobin.github.io/nonatobin-hub/campaign-materials/"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-lg bg-white border border-purple-primary/10 hover:border-purple-primary/30 transition-colors card-hover"
              >
                <h3 className="font-bold text-purple-primary mb-1">
                  Campaign Flyer &amp; Ballot Statement
                </h3>
                <p className="text-gray-600 text-sm">
                  Download the full campaign materials PDF — print and share with neighbors.
                </p>
              </a>
              <Link
                href="/million-dollar-offer"
                className="block p-4 rounded-lg bg-white border border-purple-primary/10 hover:border-purple-primary/30 transition-colors card-hover"
              >
                <h3 className="font-bold text-purple-primary mb-1">
                  The $1 Million Offer
                </h3>
                <p className="text-gray-600 text-sm">
                  My pledge to gift $1M of litigation proceeds to SCA homeowners.
                </p>
              </Link>
              <Link
                href="/fitness"
                className="block p-4 rounded-lg bg-white border border-purple-primary/10 hover:border-purple-primary/30 transition-colors card-hover"
              >
                <h3 className="font-bold text-purple-primary mb-1">
                  Fitness Program Proposal
                </h3>
                <p className="text-gray-600 text-sm">
                  Free classes for all residents through SilverSneakers.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Nona */}
        <div className="bg-purple-primary text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Why Vote for Nona?</h3>
          <ul className="space-y-2 text-white/90 max-w-xl mx-auto text-left">
            <li>&#10003; Elected in 2017 with the highest vote count (2,000+)</li>
            <li>&#10003; 12+ years of documented evidence of mismanagement</li>
            <li>&#10003; Professional mediation experience to reduce legal costs</li>
            <li>&#10003; $1 million pledge to SCA homeowners</li>
            <li>&#10003; AI-powered transparency tools for every resident</li>
            <li>&#10003; Free fitness classes through SilverSneakers</li>
          </ul>
          <p className="mt-6 text-gold-light font-semibold text-lg">
            &ldquo;I&apos;m not mad, I&apos;m documented.&rdquo;
          </p>
        </div>
      </article>
    </>
  );
}
