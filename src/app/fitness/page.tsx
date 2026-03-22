import type { Metadata } from "next";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fitness Program Proposal",
  description:
    "Bring back unlimited fitness classes, become a SilverSneakers affiliate, and ensure facilities serve owners first at Sun City Anthem.",
};

export default function FitnessPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Fitness Program Proposal
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            Affordable, Accessible Fitness for Every Resident
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-blue-50 border-l-4 border-blue-accent p-6 rounded-r-lg mb-12">
          <p className="text-lg text-gray-800">
            <strong>The bottom line:</strong> Sun City Anthem can offer free fitness classes
            to all residents while actually <em>generating revenue</em> through
            SilverSneakers reimbursements. This isn&apos;t a cost — it&apos;s an investment
            in our community&apos;s health that pays for itself.
          </p>
        </div>

        {/* Facilities — 2026 Platform ✘/✔ Format */}
        <section className="mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-purple-primary/10">
            <h2 className="text-2xl font-bold text-purple-primary mb-4">
              Facilities &amp; Capital Spending must be controlled solely by the owners.
            </h2>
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
        </section>

        {/* SilverSneakers Proposals */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-charcoal mb-6">SilverSneakers &amp; Fitness Proposals</h2>
          <div className="grid gap-6">
            {[
              {
                title: "Bring Back the Unlimited Class Pass",
                desc: "Before 2019, residents could buy an unlimited class pass for $25/month or 45 classes for $45. We need to restore this affordable option that kept our community active and healthy.",
                icon: "🏋️",
              },
              {
                title: "Become a SilverSneakers Affiliate",
                desc: "The majority of SCA members are eligible for SilverSneakers through Medicare Advantage plans. As an affiliate, SCA would receive $3/visit reimbursement up to $30/month per member. This GENERATES revenue instead of costing money.",
                icon: "🥇",
              },
              {
                title: "Make Group Classes Free for All Residents",
                desc: "Using SilverSneakers revenue plus the restored 20% Board subsidy, we can eliminate class fees entirely. Fitness shouldn't be a luxury — it's how we prevent injuries and delay degenerative diseases.",
                icon: "🎉",
              },
              {
                title: "Reactivate the Fitness Committee",
                desc: "An owner-led Fitness Committee should manage resources and expand offerings. The people who USE the facilities should have a voice in how they're run.",
                icon: "👥",
              },
              {
                title: "Automate Class Registration",
                desc: "Eliminate the manual registration process. Modern scheduling software reduces administrative burden and removes the need for an assistant fitness director position.",
                icon: "📱",
              },
              {
                title: "Fitness Director & Assistant Should Teach Classes",
                desc: "Before 2017, fitness staff taught classes as part of their duties. We're paying for their expertise — residents should benefit from it directly.",
                icon: "🎓",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="flex gap-4 p-6 rounded-xl border border-purple-primary/10 bg-white shadow-sm"
              >
                <div className="text-3xl flex-shrink-0">{p.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-purple-primary mb-2">
                    {p.title}
                  </h3>
                  <p className="text-gray-700">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Watch: Nona&apos;s Fitness Proposal
          </h2>
          <YouTubeEmbed videoId="DQu9EGWeH7Y" title="Nona Tobin Fitness Proposal" />
        </section>

        <div className="bg-warm-gray rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-charcoal mb-3">
            Focus: Injury Prevention &amp; Wellness
          </h3>
          <p className="text-gray-700 max-w-2xl mx-auto mb-6">
            At Sun City Anthem, our #1 health priority should be preventing injuries and
            delaying degenerative diseases. A strong fitness program isn&apos;t a perk — it&apos;s
            how we protect our quality of life as we age.
          </p>
          <Link
            href="/vote"
            className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
          >
            Vote for Better Fitness — Vote Nona
          </Link>
        </div>
      </article>
    </>
  );
}
