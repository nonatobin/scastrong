import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Paper Heist Timeline",
  description:
    "A chronological walkthrough of the wrongful foreclosure of 2763 White Sage Drive — from Bruce Hansen's death in 2012 to a decade of litigation.",
};

const events = [
  { year: "2004", event: "Nona Tobin retires to Sun City Anthem, Henderson NV." },
  { year: "2012", event: "Bruce Hansen, Nona's fiancé, passes away. His home at 2763 White Sage Dr. is part of his estate." },
  { year: "2013", event: "Board allegedly authorizes foreclosure in closed session (Dec 5) — but no compliant agenda or minutes exist." },
  { year: "2014", event: "Red Rock Financial Services secretly sells 2763 White Sage Dr. for $63,000 — market value was $310K-$395K.", highlight: true },
  { year: "2014", event: "No notice given to Nona, her real estate agent, or any HOA member other than the Board." },
  { year: "2014", event: "Buyer is a realtor working for the broker who had an exclusive right-to-sell contract with Nona — a bid-rigged insider deal." },
  { year: "2014", event: "Fraudulent banks (BofA, Nationstar) obstructed four arms-length offers between $310K-$395K." },
  { year: "2014", event: "Board approved sale in closed session — no public minutes. SCA Board unwittingly approved a dozen similar sales the same way." },
  { year: "2017", event: "Nona elected to SCA Board with 2,000+ votes — the highest of any candidate.", highlight: true },
  { year: "2017", event: "Six Board members remove Nona from the Board in secret, without a hearing or membership vote." },
  { year: "2017", event: "Same six members evict the Foundation Assisting Seniors using the same secret process." },
  { year: "2017", event: "Adam Clarkson's own 5/12/17 opinion admits SCA Board did not comply with NRS 116 meeting laws." },
  { year: "2017–2026", event: "A decade of litigation. Nona represents herself (pro se) against well-funded HOA attorneys.", highlight: true },
  { year: "Key Fact", event: "UNLV & NV Realtors study: every HOA foreclosure reduces ALL unit values by 1.7%. None of the dozen SCA foreclosures appeared in the study." },
  { year: "Legal", event: "Fraud on the court has NO statute of limitations. The evidence shows falsified documents were used to deceive the court.", highlight: true },
];

export default function TimelinePage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Paper Heist Timeline
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            2012–2026: A Chronological Record
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="mb-8 text-sm">
          <Link href="/evidence" className="text-purple-primary hover:underline">
            &larr; Back to Evidence
          </Link>
        </nav>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] md:left-[120px] top-0 bottom-0 w-0.5 bg-purple-primary/20" />

          <div className="space-y-6">
            {events.map((e, i) => (
              <div key={i} className="relative flex gap-4 md:gap-8">
                {/* Year */}
                <div className="hidden md:block w-[100px] text-right flex-shrink-0 pt-1">
                  <span className={`text-sm font-bold ${e.highlight ? "text-red-600" : "text-purple-primary"}`}>
                    {e.year}
                  </span>
                </div>

                {/* Dot */}
                <div className="flex-shrink-0 relative">
                  <div
                    className={`w-4 h-4 rounded-full border-2 mt-1.5 ${
                      e.highlight
                        ? "bg-red-500 border-red-600"
                        : "bg-purple-primary border-purple-dark"
                    }`}
                  />
                </div>

                {/* Content */}
                <div
                  className={`flex-1 pb-6 ${
                    e.highlight
                      ? "bg-red-50 -mx-2 px-4 py-3 rounded-lg border border-red-200"
                      : ""
                  }`}
                >
                  <span className="md:hidden text-sm font-bold text-purple-primary block mb-1">
                    {e.year}
                  </span>
                  <p className={`text-gray-700 ${e.highlight ? "font-medium" : ""}`}>
                    {e.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex gap-4 flex-wrap">
          <Link
            href="/evidence/board-never-approved-sale"
            className="px-6 py-3 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors"
          >
            See the Critical Evidence
          </Link>
          <Link
            href="/million-dollar-offer"
            className="px-6 py-3 rounded-full border border-purple-primary text-purple-primary font-semibold hover:bg-purple-primary/5 transition-colors"
          >
            The $1 Million Offer
          </Link>
        </div>
      </article>
    </>
  );
}
