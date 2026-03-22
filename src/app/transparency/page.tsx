import type { Metadata } from "next";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Transparency Platform",
  description:
    "Owners Should Always Come First — Nona Tobin's 2026 platform for AI-powered governance, radical transparency, and owner control at Sun City Anthem.",
};

export default function TransparencyPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Transparency Platform
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            Owners Should Always Come First
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-purple-primary/5 rounded-2xl p-8 mb-12 border border-purple-primary/10">
          <h2 className="text-2xl font-bold text-charcoal mb-4 text-center">My View on the Challenges We Face</h2>
          <p className="text-lg text-charcoal text-center">
            Our money must always go to benefit the owners, never be ignored by staff.
          </p>
        </div>

        <div className="space-y-10 mb-12">
          {/* Facilities & Capital Spending */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-purple-primary/10">
            <h3 className="text-xl font-bold text-purple-primary mb-4">
              Facilities &amp; Capital Spending must be controlled solely by the owners.
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="flex items-start gap-2">
                <span className="text-red-600 font-bold text-lg flex-shrink-0">✘</span>
                <span><strong>NO:</strong> Spending capital funds to build staff offices or bumping resident volunteer groups (like SCA TV and the Foundation Assisting Seniors) from our jointly owned facilities.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-green-600 font-bold text-lg flex-shrink-0">✔</span>
                <span><strong>YES:</strong> Investing in technological infrastructure focused on solving resident pain points, like an efficient AI-powered room reservation system and a searchable database of HOA records.</span>
              </p>
            </div>
          </div>

          {/* Management Control */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-purple-primary/10">
            <h3 className="text-xl font-bold text-purple-primary mb-4">
              Unnecessary Management Control &amp; Bureaucracy must be cut.
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="flex items-start gap-2">
                <span className="text-red-600 font-bold text-lg flex-shrink-0">✘</span>
                <span><strong>NO:</strong> Allowing staff to operate with an unlawful level of authority, creating unnecessary paperwork and friction that ruins the fun for our clubs.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-green-600 font-bold text-lg flex-shrink-0">✔</span>
                <span><strong>YES:</strong> Enforcing &ldquo;radical transparency&rdquo; to put management back in its proper place—serving the owners, not ruling them. Facility priority must always be: Owners first, the Board second, and staff last.</span>
              </p>
            </div>
          </div>

          {/* HOA Efficiency */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-purple-primary/10">
            <h3 className="text-xl font-bold text-purple-primary mb-4">
              HOA Efficiency &amp; Operations can only improve with AI-powered systems.
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="flex items-start gap-2">
                <span className="text-red-600 font-bold text-lg flex-shrink-0">✘</span>
                <span><strong>NO:</strong> Wasting money on outdated, failed compliance software (like Global North Star) or subsidizing failing restaurant models that ignore consultant advice.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-green-600 font-bold text-lg flex-shrink-0">✔</span>
                <span><strong>YES:</strong> Harnessing modern AI tools—like a secure phone app for financial transactions and reservations, and virtual board meeting &ldquo;watch parties&rdquo; with online polling prior to Board votes—to eliminate inefficiencies and secret meetings, making true self-governance a reality.</span>
              </p>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Watch: Transparency Vision
          </h2>
          <YouTubeEmbed videoId="n0Bwgd3okLE" title="Nona Tobin Transparency" />
        </section>

        <div className="text-center py-8">
          <Link
            href="/sca-yahoo"
            className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
          >
            See the SCA Yahoo Vision
          </Link>
        </div>
      </article>
    </>
  );
}
