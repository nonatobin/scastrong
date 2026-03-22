import type { Metadata } from "next";
import Link from "next/link";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

export const metadata: Metadata = {
  title: "The Board Never Approved the Sale — Critical Evidence",
  description:
    "The sale of 2763 White Sage Drive is voidable because the SCA Board never authorized it in compliance with NRS 116.31083 and NRS 116.31085. Full legal analysis with NRS citations.",
};

export default function BoardNeverApprovedPage() {
  return (
    <>
      <section className="bg-red-700 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1 bg-red-900 text-red-200 text-sm font-bold rounded-full mb-4">
            CRITICAL EVIDENCE
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Board Never Approved the Sale
          </h1>
          <p className="text-xl text-red-200 font-semibold">
            2763 White Sage Drive — The Sale Is Voidable
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="mb-8 text-sm">
          <Link href="/evidence" className="text-purple-primary hover:underline">
            &larr; Back to Evidence
          </Link>
        </nav>

        {/* Core Argument */}
        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg mb-12">
          <h2 className="text-xl font-bold text-red-800 mb-3">Core Legal Argument</h2>
          <p className="text-gray-800 text-lg">
            The sale of 2763 White Sage Drive is <strong>voidable</strong> because the Board
            never authorized it in compliance with <strong>NRS 116.31083</strong> and{" "}
            <strong>NRS 116.31085</strong>. No compliant agenda, no compliant minutes, no
            compliant vote.
          </p>
        </div>

        {/* No Compliant Agenda */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            No Compliant Agenda
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              No agenda for any Board meeting announced an intent to foreclose on 2763 White
              Sage Drive. NRS 116.31083 requires that meeting agendas be made available to
              homeowners and that actions taken must be within the scope of the agenda.
            </p>
            <p>
              If it wasn&apos;t on the agenda, the Board cannot legally authorize it.
            </p>
          </div>
        </section>

        {/* No Minutes */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            No Minutes Document Board Authorization
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              No minutes of any Board meeting document a Board action authorizing the sale. The
              Board voted in closed meetings to impose sanctions without notice or hearing — a
              direct violation of NRS 116.31085.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <p className="text-gray-800">
                <strong>Key Document:</strong> CAM Lori Martin&apos;s June 1, 2016 email refusing
                a minutes request: &ldquo;Those minutes are Executive Session minutes and not privy
                to anyone except the Board.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* Due Process Violation */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Due Process Violation
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              NRS 116.31031 requires <strong>30-day written notice</strong> and a{" "}
              <strong>hearing opportunity</strong> before any sanction can be imposed on a
              homeowner. No such notice or hearing was provided before the sale of 2763 White
              Sage Drive.
            </p>
          </div>
        </section>

        {/* Clarkson Admission */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Adam Clarkson&apos;s Own Admission
          </h2>
          <div className="bg-purple-primary/5 p-6 rounded-xl border border-purple-primary/10">
            <p className="text-gray-800 text-lg">
              In his own <strong>May 12, 2017 opinion</strong>, Adam Clarkson admitted that
              the SCA Board did not comply with NRS 116 meeting laws regarding the foreclosure
              process. The HOA&apos;s own attorney confirmed the Board acted outside the law.
            </p>
          </div>
        </section>

        {/* Falsified Evidence */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Falsified Evidence: R-05-120513
          </h2>
          <div className="bg-red-50 border-2 border-red-300 p-6 rounded-xl">
            <p className="text-gray-800 mb-4">
              Falsified evidence was used to trick the court into believing that{" "}
              <strong>R-05-120513</strong> was the Board&apos;s approval of the sale at the
              December 5, 2013 Board session. This document was fabricated.
            </p>
            <p className="text-gray-800 mb-4">
              The Red Rock Foreclosure File (RRFS 001-425) was released by SCA as if they were
              SCA&apos;s official records in SCA176-643. These discovery documents have been
              preserved permanently.
            </p>
            <div className="mt-4">
              <Link
                href="/docs/RRFS-001-425-SCA176-643.pdf"
                className="inline-block px-6 py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors"
              >
                View Discovery Documents (PDF, 16.4 MB)
              </Link>
              <p className="text-sm text-gray-500 mt-2">
                Permanently hosted on scastrong.com — no Google Drive dependency.
              </p>
            </div>
          </div>
        </section>

        {/* NRS Citations */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            NRS Citations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { code: "NRS 116.3102(m)", desc: "Board fiduciary duty to homeowners" },
              { code: "NRS 116.31031", desc: "Due process — 30-day notice and hearing before sanctions" },
              { code: "NRS 116.31083", desc: "Meeting agenda requirements" },
              { code: "NRS 116.31085", desc: "Meeting minutes requirements" },
              { code: "NRS 116.3108(4)", desc: "Foreclosure sale compliance" },
            ].map((nrs) => (
              <div
                key={nrs.code}
                className="p-4 rounded-lg bg-warm-gray border border-purple-primary/10"
              >
                <p className="font-bold text-purple-primary">{nrs.code}</p>
                <p className="text-sm text-gray-600">{nrs.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Video Evidence */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-charcoal mb-6">Video Evidence</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">
                $1M Gift — Evidence Walkthrough
              </h3>
              <YouTubeEmbed videoId="ZKTFIP-CyFg" title="$1M Gift Evidence Walkthrough" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">
                2020 Sworn Declaration (10:51)
              </h3>
              <YouTubeEmbed videoId="HrHYlmlIEI8" title="Nona Tobin 2020 Sworn Declaration" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">
                Complaint to NV Commission on Judicial Discipline (7:38)
              </h3>
              <YouTubeEmbed
                videoId="Hl9pM2XFd80"
                title="Complaint to NV Commission on Judicial Discipline"
              />
            </div>
          </div>
        </section>

        {/* Legal Standard */}
        <div className="bg-charcoal text-white rounded-2xl p-8 text-center mb-10">
          <h3 className="text-2xl font-bold mb-3 text-gold-light">
            Fraud on the Court Has NO Statute of Limitations
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            When falsified documents are used to deceive a court, the resulting judgment can be
            challenged at any time. The evidence shows R-05-120513 was fabricated. This fight
            is not over.
          </p>
        </div>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="/evidence/timeline"
            className="px-6 py-3 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors"
          >
            Next: The Paper Heist Timeline &rarr;
          </Link>
          <Link
            href="/evidence/attorney"
            className="px-6 py-3 rounded-full border border-purple-primary text-purple-primary font-semibold hover:bg-purple-primary/5 transition-colors"
          >
            &larr; Attorney Corruption
          </Link>
        </div>
      </article>
    </>
  );
}
