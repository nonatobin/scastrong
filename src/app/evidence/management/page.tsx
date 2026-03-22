import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Evidence: Management Overreach",
  description:
    "How FirstService Residential and Red Rock Financial Services abused their power at Sun City Anthem.",
};

export default function ManagementPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Management Overreach
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            FirstService Residential / Red Rock Financial Services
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
            Secret Foreclosure Sales
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Managing agents at FirstService Residential, operating as Red Rock Financial
              Services, secretly conducted foreclosure sales of SCA homeowners&apos; properties
              — including the sale of 2763 White Sage Drive for just $63,000, a fraction of
              its $310K-$395K market value.
            </p>
            <p>
              These sales were conducted without notice to the homeowners, their agents, or
              the general SCA membership. The Board was told approving these sales in closed
              session was necessary to &ldquo;protect privacy&rdquo; — but in reality, it
              concealed what was happening from the people who were paying the bills.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            General Manager Overpaid $100K+
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              The General Manager was paid more than $100,000 above comparable market rates.
              This wasn&apos;t a reward for exceptional performance — it was a symptom of a
              management structure with no effective oversight.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Unnecessary Second Manager (CAM)
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              SCA employed a second Community Association Manager (CAM) whose role was
              supposed to protect homeowners but who instead served as another layer of
              management insulation. More managers didn&apos;t mean more protection — it meant
              more cost and less accountability.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Budget Controlled Without Owner Input
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Management controlled the budget process without giving unit owners meaningful
              access to financial information. Staff had more power over how your dues were
              spent than the homeowners who paid them.
            </p>
            <p>
              When residents asked questions, they were stonewalled. When Board members asked
              questions, they were told management &ldquo;had it handled.&rdquo;
            </p>
          </div>
        </section>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="/evidence/board"
            className="px-6 py-3 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors"
          >
            Next: Board Abdication &rarr;
          </Link>
          <Link
            href="/evidence"
            className="px-6 py-3 rounded-full border border-purple-primary text-purple-primary font-semibold hover:bg-purple-primary/5 transition-colors"
          >
            All Evidence
          </Link>
        </div>
      </article>
    </>
  );
}
