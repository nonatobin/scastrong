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

      {/* SCA YAHOO Section */}
      <section id="sca-yahoo" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #6B21A8 0%, #D97706 100%)" }}>
          {/* Hero Banner Placeholder */}
          <div className="relative h-48 md:h-64 flex items-center justify-center text-center px-6" style={{ background: "linear-gradient(135deg, #6B21A8 0%, #DB2777 40%, #D97706 100%)" }}>
            <div>
              <p className="text-white/80 text-sm uppercase tracking-widest mb-2">AI Grandma Nona — Phoenix Rising</p>
              <p className="text-3xl md:text-4xl font-bold text-white">🔥 From the ashes, a smarter HOA rises</p>
            </div>
          </div>

          <div className="px-6 md:px-10 py-10 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              🌐 Introducing SCA YAHOO — You Always Have Other Options
            </h2>

            <p className="text-xl md:text-2xl font-bold mb-6 text-gold-light">
              AI Grandma Nona&apos;s plan to make Sun City Anthem the premier HOA in the nation.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              What if every SCA owner could search any HOA record in seconds? What if Board meetings
              were streamed live with real-time polling so the Board knows how the community wants them
              to vote? What if every club had its own digital home, and every resident had a voice —
              not just once a year at election time, but every day?
            </p>

            <p className="text-lg leading-relaxed mb-6">
              <strong>That&apos;s not a fantasy. I built a working demo in one day using AI.</strong>{" "}
              It has all 62 SCA clubs with search and filters, searchable databases of governance
              documents, FAQs on NRS 116 owner rights, and the rescued David&apos;s Anthem Journal
              archive. This is what radical transparency looks like — and it&apos;s just the beginning.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              SCA YAHOO will be a Nevada LLC formed exclusively for the benefit of Sun City Anthem
              owners. It will operate the technology platform (searchable records, AI assistants,
              community chat, training), collect non-assessment revenue (like the $1/month community
              membership), and keep SCA compliant with IRS §528 by separating member and non-member
              income streams. The Board doesn&apos;t need permission to modernize — it needs a Board
              member who knows how.
            </p>

            <p className="text-base leading-relaxed mb-8 opacity-90">
              <em>
                I&apos;m not asking you to trust a promise. I&apos;m asking you to look at a demo I
                already built — and imagine what a Board member with these tools could do with a real
                budget and real authority.
              </em>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href="https://www.perplexity.ai/computer/a/sun-city-anthem-yahoo-d0JQMbxLRcKbY5TtoxjB1Q"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-white text-purple-primary font-bold text-xl rounded-lg text-center hover:bg-gray-100 transition-colors"
              >
                🔍 Explore the SCA YAHOO Demo →
              </a>
              <Link
                href="/sca-yahoo"
                className="inline-block px-8 py-4 bg-white/20 text-white font-bold text-lg rounded-lg text-center border-2 border-white hover:bg-white/30 transition-colors"
              >
                📖 Learn More About SCA YAHOO
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl mb-1">🏘️</div>
                <strong>62 Clubs</strong>
                <br />
                <span className="text-sm opacity-80">All listed, searchable, filterable</span>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl mb-1">📊</div>
                <strong>3 Searchable Databases</strong>
                <br />
                <span className="text-sm opacity-80">Governance, finances, community history</span>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl mb-1">🤖</div>
                <strong>AI-Powered</strong>
                <br />
                <span className="text-sm opacity-80">Voice assistant, instant answers</span>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl mb-1">💬</div>
                <strong>Community Chat</strong>
                <br />
                <span className="text-sm opacity-80">Coming via Skool ($1/month)</span>
              </div>
            </div>
          </div>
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
