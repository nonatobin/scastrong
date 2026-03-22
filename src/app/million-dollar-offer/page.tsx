import type { Metadata } from "next";
import Image from "next/image";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The $1 Million Offer",
  description:
    "Nona Tobin pledges to gift $1 million of her projected litigation proceeds to a Sun City Anthem YAHOO entity for the benefit of all SCA owners.",
};

export default function MillionDollarOffer() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The $1 Million Offer
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            A Pledge to Sun City Anthem Homeowners
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* The Pledge */}
        <div className="bg-gradient-to-br from-purple-primary/5 to-gold/5 rounded-2xl p-8 md:p-12 mb-12 border border-purple-primary/10">
          <blockquote className="text-xl md:text-2xl font-medium text-charcoal leading-relaxed">
            &ldquo;I pledge to gift $1 million of my projected $6 million litigation proceeds,
            if I prevail, to a separate Sun City Anthem YAHOO entity that exists solely and
            exclusively for the benefit of Sun City Anthem owners and residents.&rdquo;
          </blockquote>
          <p className="mt-4 text-purple-primary font-semibold">— Nona Tobin</p>
        </div>

        {/* Why */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">Why?</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              I&apos;ve lived here since I retired 22 years ago. The people in this community are
              my friends and neighbors. My fight has never been against them. It has always been
              against the managers, agents, and attorneys who were supposed to be fiduciaries but
              weren&apos;t.
            </p>
            <p>
              I know that, with rare exception, the volunteers who served on our Boards were
              acting in good faith and in their best judgment, but they were extremely ill-advised
              by people we paid a lot of money to for management, legal, and other services.
            </p>
          </div>
        </section>

        {/* What Happened */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">What Happened</h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-6">
            <p className="text-gray-800 text-lg">
              In 2014, nearly two years after my fianc&eacute; Bruce Hansen died, our managing
              agent FirstService Residential dba Red Rock Financial Services{" "}
              <strong>secretly sold Bruce&apos;s home at 2763 White Sage Dr. for $63K</strong> to
              a realtor working for the broker with whom I had an exclusive right-to-sell
              contract — with no notice to me, my agent, or anybody in the HOA other than the
              Board.
            </p>
          </div>
          <div className="space-y-4 text-gray-700">
            <p>
              There was no Board vote in an open meeting because management told the Board it
              would violate people&apos;s privacy.
            </p>
            <p>
              SCA Board unwittingly approved a dozen of these sales in closed meetings with no
              accessible agenda or minutes.
            </p>
            <p className="font-semibold text-charcoal text-lg">
              Without even counting the loss of property value to ALL homeowners (UNLV estimated
              1.7% per foreclosure), I believe I can prove at least $1 million that SCA
              homeowners were wrongly forced to pay because of corrupt or ignorant management and
              attorneys.
            </p>
          </div>
        </section>

        {/* Video Evidence */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">Video Evidence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">$1M Gift — The Short Version</h3>
              <YouTubeEmbed videoId="olxeHFH-bEs" title="$1M Offer Short" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">
                Extended Evidence Walkthrough
              </h3>
              <YouTubeEmbed videoId="ZKTFIP-CyFg" title="$1M Gift Evidence Walkthrough" />
            </div>
          </div>
        </section>

        {/* QR Code to Evidence */}
        <section className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Scan to See the Proof
          </h2>
          <div className="inline-block bg-white p-6 rounded-2xl shadow-lg border border-purple-primary/20">
            <div className="bg-purple-primary/5 p-4 rounded-xl mb-4">
              <Image
                src="/images/qr-evidence.svg"
                alt="QR code linking to scastrong.com/evidence/board-never-approved-sale"
                width={192}
                height={192}
                className="mx-auto"
                priority
              />
            </div>
            <p className="text-sm text-gray-600">
              Points to:{" "}
              <Link
                href="/evidence/board-never-approved-sale"
                className="text-purple-primary font-semibold hover:underline"
              >
                The Board Never Approved the Sale
              </Link>
            </p>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Print version available at{" "}
            <code className="text-purple-primary">/images/qr-evidence.png</code>
          </p>
        </section>

        {/* CTA */}
        <div className="text-center py-8">
          <Link
            href="/evidence"
            className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
          >
            Explore All the Evidence
          </Link>
        </div>
      </article>
    </>
  );
}
