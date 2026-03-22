import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Evidence: Board Abdication",
  description:
    "How the SCA Board abdicated its fiduciary duties — secret sessions, rubber-stamping management, and removing elected members without due process.",
};

export default function BoardPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Board Abdication
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            When Elected Representatives Stop Representing
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="mb-8 text-sm">
          <Link href="/evidence" className="text-purple-primary hover:underline">
            &larr; Back to Evidence
          </Link>
        </nav>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            50%+ Decisions in Secret
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              More than half of all Board decisions were made in closed or executive sessions,
              hidden from the homeowners whose lives they affected. Nevada law (NRS 116) requires
              open meetings for most HOA business — but the Board routinely found excuses to
              go behind closed doors.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Rubber-Stamping Management
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Instead of providing independent oversight, the Board consistently rubber-stamped
              management recommendations without questioning costs, alternatives, or consequences.
              When management said &ldquo;approve this,&rdquo; the Board said yes.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            A Dozen Secret Home Sales
          </h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <p className="text-gray-800">
              The Board approved approximately a dozen foreclosure sales in closed meetings with
              no accessible agenda or minutes. Homeowners had no idea their neighbors&apos; homes
              were being sold at fire-sale prices — or that it was reducing the value of every
              home in the community.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Nona Removed Without Due Process
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              In 2017, Nona Tobin was elected to the SCA Board with over 2,000 votes — the
              highest vote count of any candidate. Six Board members then removed her in a
              secret session without a hearing or membership vote.
            </p>
            <p>
              The same six Board members used the same secret process to evict the Foundation
              Assisting Seniors, a charitable organization that served SCA residents.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Board Allowed Management to Control Budget
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              The Board abdicated its most fundamental duty — fiscal oversight — by allowing
              management to control the budget process with minimal Board review. The result:
              legal fees that exceeded budgets by 300%, management compensation above market
              rates, and homeowners left in the dark about where their money went.
            </p>
          </div>
        </section>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="/evidence/attorney"
            className="px-6 py-3 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors"
          >
            Next: Attorney Corruption &rarr;
          </Link>
          <Link
            href="/evidence/management"
            className="px-6 py-3 rounded-full border border-purple-primary text-purple-primary font-semibold hover:bg-purple-primary/5 transition-colors"
          >
            &larr; Management Overreach
          </Link>
        </div>
      </article>
    </>
  );
}
