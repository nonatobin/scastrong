import Link from "next/link";
import { CountdownTimer } from "@/components/CountdownTimer";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";

const sections = [
  {
    title: "$1 Million Offer",
    desc: "My pledge to gift $1M of litigation proceeds to SCA owners.",
    href: "/million-dollar-offer",
    icon: "💰",
  },
  {
    title: "Fitness Program",
    desc: "Bring back unlimited classes and SilverSneakers revenue.",
    href: "/fitness",
    icon: "💪",
  },
  {
    title: "Transparency",
    desc: "AI-powered tools for real-time governance visibility.",
    href: "/transparency",
    icon: "🔍",
  },
  {
    title: "Mediation & Harmony",
    desc: "Non-judicial dispute resolution for our community.",
    href: "/mediation",
    icon: "🤝",
  },
  {
    title: "The Evidence",
    desc: "A decade of documented misconduct — searchable and permanent.",
    href: "/evidence",
    icon: "📋",
  },
  {
    title: "SCA Yahoo",
    desc: "You Always Have Other Options — AI tools for homeowners.",
    href: "/sca-yahoo",
    icon: "🌐",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/paint-splash.svg')] bg-no-repeat bg-right-bottom opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              AI Grandma Nona&apos;s Strategy to Make<br />
              <span className="text-gold-light">Sun City Anthem</span> the<br />
              Premier HOA in the Nation
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              &ldquo;I&apos;m not mad, I&apos;m documented.&rdquo;
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/vote"
                className="px-8 py-4 rounded-full bg-gold text-white font-bold text-lg hover:bg-gold-light hover:text-charcoal transition-all shadow-lg"
              >
                How to Vote — Ballots Are Out Now
              </Link>
              <Link
                href="/million-dollar-offer"
                className="px-8 py-4 rounded-full bg-white/20 backdrop-blur-sm text-white font-bold text-lg hover:bg-white/30 transition-all border border-white/30"
              >
                See the $1 Million Offer
              </Link>
            </div>
            <div className="mb-4">
              <p className="text-white/80 text-sm mb-3 uppercase tracking-wider font-semibold">
                Voting Ends April 29, 2026 at 4:00 PM PT
              </p>
              <CountdownTimer />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Nav Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-charcoal text-center mb-12">
          What I&apos;m Fighting For
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="card-hover block p-6 rounded-xl border border-purple-primary/10 bg-white shadow-sm hover:border-purple-primary/30"
            >
              <div className="text-3xl mb-3">{section.icon}</div>
              <h3 className="text-xl font-bold text-purple-primary mb-2">
                {section.title}
              </h3>
              <p className="text-gray-600">{section.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Candidate Video */}
      <section className="bg-warm-gray py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-charcoal text-center mb-8">
            Meet Nona — 2 Minutes
          </h2>
          <YouTubeEmbed videoId="RdMefItMn_0" title="Nona Tobin Candidate Overview" />
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-charcoal mb-4">
          Subscribe to &ldquo;Owners Come First&rdquo; Newsletter
        </h2>
        <p className="text-gray-600 mb-6">
          Get updates on the campaign, evidence releases, and community proposals.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-primary focus:outline-none focus:ring-2 focus:ring-purple-primary/20 text-base"
          />
          <button className="px-6 py-3 rounded-lg bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors">
            Subscribe
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-3">
          No spam. Unsubscribe anytime. Your email is never shared.
        </p>
      </section>
    </>
  );
}
