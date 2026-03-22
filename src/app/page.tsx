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
      {/* Phoenix Rising Hero */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #6B21A8 0%, #DB2777 40%, #D97706 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="phoenix-glow" cx="50%" cy="60%" r="50%">
                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="400" cy="250" r="200" fill="url(#phoenix-glow)" />
            <path d="M400 80 Q380 150 350 200 Q320 250 300 320 Q350 280 400 260 Q450 280 500 320 Q480 250 450 200 Q420 150 400 80Z" fill="#FFD700" fillOpacity="0.15" />
            <path d="M400 120 Q350 180 320 260 Q360 230 400 220 Q440 230 480 260 Q450 180 400 120Z" fill="#FFA500" fillOpacity="0.12" />
            <path d="M300 320 Q250 300 200 310 Q260 280 300 250" stroke="#FFD700" strokeWidth="2" fill="none" strokeOpacity="0.2" />
            <path d="M500 320 Q550 300 600 310 Q540 280 500 250" stroke="#FFD700" strokeWidth="2" fill="none" strokeOpacity="0.2" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          <div className="text-center">
            <p className="text-white/80 text-sm uppercase tracking-widest mb-3 font-semibold">AI Grandma Nona — Phoenix Rising</p>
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

      {/* $1 Million Offer Section */}
      <section className="bg-gradient-to-br from-purple-primary/5 to-gold/10 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal text-center mb-4">
            💰 The $1 Million Offer
          </h2>
          <p className="text-center text-gray-600 mb-8 text-lg">
            This is the signature campaign promise. <Link href="/million-dollar-offer" className="text-purple-primary font-semibold hover:underline">Full details &rarr;</Link>
          </p>

          <div className="bg-gradient-to-br from-purple-primary/5 to-gold/5 rounded-2xl p-8 md:p-12 mb-10 border border-purple-primary/10">
            <blockquote className="text-xl md:text-2xl font-medium text-charcoal leading-relaxed text-center">
              &ldquo;I pledge to gift $1 million of my projected $6 million litigation proceeds,
              if I prevail, to a separate Sun City Anthem YAHOO entity that exists solely and
              exclusively for the benefit of Sun City Anthem owners and residents.&rdquo;
            </blockquote>
            <p className="mt-4 text-purple-primary font-semibold text-center">— Nona Tobin</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-center">$1M Gift — The Short Version</h3>
              <YouTubeEmbed videoId="olxeHFH-bEs" title="$1M Offer Short" isShort />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-center">Extended Evidence Walkthrough</h3>
              <YouTubeEmbed videoId="ZKTFIP-CyFg" title="$1M Gift Evidence Walkthrough" isShort />
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/million-dollar-offer"
              className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
            >
              See the Full $1 Million Offer &rarr;
            </Link>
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

      {/* 2026 Platform — Owners Should Always Come First */}
      <section className="bg-warm-gray py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal text-center mb-4">
            OWNERS SHOULD ALWAYS COME FIRST
          </h2>
          <p className="text-center text-gray-600 mb-10 text-lg">My View on the Challenges We Face</p>

          <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm border border-purple-primary/10">
            <p className="text-lg text-charcoal mb-6 font-medium">
              Our money must always go to benefit the owners, never be ignored by staff.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-purple-primary mb-3">Facilities &amp; Capital Spending must be controlled solely by the owners.</h3>
                <div className="space-y-2 text-gray-700">
                  <p className="flex items-start gap-2"><span className="text-red-600 font-bold text-lg">✘</span> <span><strong>NO:</strong> Spending capital funds to build staff offices or bumping resident volunteer groups (like SCA TV and the Foundation Assisting Seniors) from our jointly owned facilities.</span></p>
                  <p className="flex items-start gap-2"><span className="text-green-600 font-bold text-lg">✔</span> <span><strong>YES:</strong> Investing in technological infrastructure focused on solving resident pain points, like an efficient AI-powered room reservation system and a searchable database of HOA records.</span></p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-purple-primary mb-3">Unnecessary Management Control &amp; Bureaucracy must be cut.</h3>
                <div className="space-y-2 text-gray-700">
                  <p className="flex items-start gap-2"><span className="text-red-600 font-bold text-lg">✘</span> <span><strong>NO:</strong> Allowing staff to operate with an unlawful level of authority, creating unnecessary paperwork and friction that ruins the fun for our clubs.</span></p>
                  <p className="flex items-start gap-2"><span className="text-green-600 font-bold text-lg">✔</span> <span><strong>YES:</strong> Enforcing &ldquo;radical transparency&rdquo; to put management back in its proper place—serving the owners, not ruling them. Facility priority must always be: Owners first, the Board second, and staff last.</span></p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-purple-primary mb-3">HOA Efficiency &amp; Operations can only improve with AI-powered systems.</h3>
                <div className="space-y-2 text-gray-700">
                  <p className="flex items-start gap-2"><span className="text-red-600 font-bold text-lg">✘</span> <span><strong>NO:</strong> Wasting money on outdated, failed compliance software (like Global North Star) or subsidizing failing restaurant models that ignore consultant advice.</span></p>
                  <p className="flex items-start gap-2"><span className="text-green-600 font-bold text-lg">✔</span> <span><strong>YES:</strong> Harnessing modern AI tools—like a secure phone app for financial transactions and reservations, and virtual board meeting &ldquo;watch parties&rdquo; with online polling prior to Board votes—to eliminate inefficiencies and secret meetings, making true self-governance a reality.</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Candidate Video */}
      <section className="py-16">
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
          {/* Hero Banner */}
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
