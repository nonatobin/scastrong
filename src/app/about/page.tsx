import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Nona Tobin",
  description:
    "Nona Tobin — retired Director of Human Resources for the City of San Jose, PeopleSoft Executive Policy Committee Chair, SCA resident since 2004. Uniquely qualified to deliver AI-enabled HOA governance.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Nona Tobin
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            Resident. Advocate. Documented.
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Facts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "SCA Resident Since", value: "2004" },
            { label: "Elected to Board", value: "2017" },
            { label: "Votes Received", value: "2,000+" },
            { label: "Years Fighting", value: "12+" },
          ].map((fact) => (
            <div
              key={fact.label}
              className="text-center p-4 rounded-xl bg-purple-primary/5 border border-purple-primary/10"
            >
              <div className="text-2xl font-bold text-purple-primary">{fact.value}</div>
              <div className="text-sm text-gray-600">{fact.label}</div>
            </div>
          ))}
        </div>

        <section className="mb-10">
          <h2 className="text-3xl font-bold text-charcoal mb-6">My Story</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              I moved to Sun City Anthem in 2004 when I retired. This community — the people,
              the facilities, the desert beauty — became my home. My friends and neighbors here
              are my family.
            </p>
            <p>
              In 2012, my fianc&eacute; Bruce Hansen passed away. What happened next changed
              the course of my life: our managing agent secretly sold Bruce&apos;s home at
              2763 White Sage Drive for $63,000 — a fraction of its market value — in a
              bid-rigged deal, with no notice to me, my agent, or the community.
            </p>
            <p>
              When I discovered what happened and started asking questions, I was stonewalled.
              When I ran for the Board and won with the highest vote count (2,000+), I was
              removed in a secret session without a hearing or vote.
            </p>
            <p>
              That was nine years ago. I&apos;ve spent every day since then documenting,
              researching, filing, and fighting — not just for myself, but for every
              homeowner who has been harmed by management that answers to no one.
            </p>
          </div>
        </section>

        {/* 2026 Qualifications — From the Ballot Statement */}
        <section className="mb-10">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Why I Am Uniquely Qualified
          </h2>
          <div className="bg-gradient-to-br from-purple-primary/5 to-gold/5 rounded-2xl p-8 border border-purple-primary/10">
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Delivering an AI-enabled governance model that successfully puts management in its
                proper place requires deep operational and technological expertise.
              </p>
              <p>
                As the retired <strong>Director of Human Resources for the City of San Jose</strong>{" "}
                (managing an 8,000-employee civil service system) and the <strong>Chair of the
                Executive Policy Committee for the installation of PeopleSoft</strong> (a massive
                enterprise management software), I have a proven track record of using technology to
                streamline large bureaucracies and increase efficiency.
              </p>
              <p>
                Coupled with a decade of intensive legal research and forensic investigation
                uncovering SCA governance failures, caused by managers, agents and attorneys allowed
                an unlawful level of authority, and practical experience, such as a former restaurant
                owner and SCA Ladies Golf Club Treasurer, I possess the exact skill set needed to
                dismantle staff overreach and to implement the modern AI solutions required to
                permanently shift the balance of power so that owners are always in control.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Why I&apos;m Running Again
          </h2>
          <div className="bg-purple-primary/5 rounded-2xl p-8 border border-purple-primary/10">
            <div className="space-y-4 text-gray-700">
              <p>
                Because the problems I identified in 2017 haven&apos;t been fixed. Management
                still operates with minimal oversight. Legal fees still consume your dues.
                Homeowners still don&apos;t have access to the information they need.
              </p>
              <p>
                But now I have something I didn&apos;t have before:{" "}
                <strong>AI-powered tools</strong> that can give every homeowner the same
                access to information that management and attorneys have had for decades.
              </p>
              <p className="text-lg font-semibold text-purple-primary">
                I&apos;m not mad. I&apos;m documented. And I have a plan.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            The &ldquo;AI Grandma&rdquo; Thing
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Yes, I&apos;m 77 years old and I use AI every day. I built this website with it.
              I analyze legal documents with it. I create campaign materials with it. I use
              voice AI to make information accessible to everyone.
            </p>
            <p>
              If a grandmother in her late seventies can learn to use these tools to fight a
              decade-long legal battle, imagine what they could do for our entire community.
            </p>
            <p>
              That&apos;s not a gimmick. That&apos;s the future. And Sun City Anthem should be
              leading it.
            </p>
          </div>
        </section>

        <div className="text-center py-8">
          <Link
            href="/vote"
            className="px-8 py-4 rounded-full bg-purple-primary text-white font-bold text-lg hover:bg-purple-dark transition-all shadow-lg inline-block"
          >
            Vote Nona — Ballots Are Out Now
          </Link>
        </div>
      </article>
    </>
  );
}
