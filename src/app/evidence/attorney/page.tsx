import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Evidence: Attorney Corruption",
  description:
    "How the Adam Clarkson law firm billed 3x budget, claimed authority over the Board, and used legal fees to silence whistleblowers at SCA.",
};

export default function AttorneyPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Attorney Corruption
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            When Your Lawyer Serves Themselves, Not You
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
            Billing 3x the Budget
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              The Adam Clarkson law firm billed SCA homeowners approximately three times the
              budgeted amount for legal services. This wasn&apos;t disclosed to homeowners in
              real-time — it was discovered after the fact, when the money had already been spent.
            </p>
            <p>
              Every dollar of legal fees comes directly from homeowner dues. When your attorney
              bills 3x what was budgeted, <em>you</em> are the one paying for it.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Claiming Authority Over the Board
          </h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <p className="text-gray-800">
              The HOA attorney claimed authority to tell the Board what to do and suggested that
              it was a fiduciary duty violation for Board members to act against counsel&apos;s
              advice. <strong>This is FALSE.</strong>
            </p>
            <p className="text-gray-800 mt-3">
              Under NRS 116, Board members are the fiduciaries — not the attorney. The attorney
              is an advisor. The Board is not legally obligated to follow attorney
              recommendations, and claiming otherwise is a form of coercion that benefits the
              attorney (who profits from the conflict) at the expense of homeowners.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Silencing Whistleblowers
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Legal fees were used as a weapon to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Silence homeowners who asked questions about governance</li>
              <li>Evict the Foundation Assisting Seniors from SCA</li>
              <li>Remove Nona Tobin from the Board after she was elected with 2,000+ votes</li>
              <li>Protect management from accountability</li>
            </ul>
            <p>
              In a properly functioning HOA, the attorney protects the community. At SCA, the
              attorney protected the status quo — and billed the community for the privilege.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            The Legal Standard
          </h2>
          <div className="bg-purple-primary/5 p-6 rounded-xl border border-purple-primary/10">
            <p className="text-gray-800 font-medium">
              NRS 116.3102(m): The association&apos;s Board has a fiduciary duty to homeowners.
            </p>
            <p className="text-gray-700 mt-2">
              The attorney serves at the pleasure of the Board. The Board serves the homeowners.
              When this hierarchy is inverted — when the attorney directs the Board — homeowners
              lose their voice and their money.
            </p>
          </div>
        </section>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="/evidence/board-never-approved-sale"
            className="px-6 py-3 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors"
          >
            Next: Board Never Approved the Sale &rarr;
          </Link>
          <Link
            href="/evidence/board"
            className="px-6 py-3 rounded-full border border-purple-primary text-purple-primary font-semibold hover:bg-purple-primary/5 transition-colors"
          >
            &larr; Board Abdication
          </Link>
        </div>
      </article>
    </>
  );
}
