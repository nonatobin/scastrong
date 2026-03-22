"use client";

import { useRef, useState } from "react";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)
      .value;

    const subject = encodeURIComponent(`SCA Strong Contact: ${name}`);
    const body = encodeURIComponent(
      `From: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:nona@SCAstrong.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <section className="hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Nona
          </h1>
          <p className="text-xl text-gold-light font-semibold">
            Questions? Ideas? Support? Let&apos;s talk.
          </p>
        </div>
      </section>

      <article className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-purple-primary/10 p-8">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">&#10004;</div>
              <h2 className="text-2xl font-bold text-charcoal mb-2">
                Opening your email client...
              </h2>
              <p className="text-gray-600 mb-4">
                If it didn&apos;t open automatically, email Nona directly at{" "}
                <a
                  href="mailto:nona@SCAstrong.com"
                  className="text-purple-primary font-semibold hover:underline"
                >
                  nona@SCAstrong.com
                </a>
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-purple-primary font-semibold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-primary focus:outline-none focus:ring-2 focus:ring-purple-primary/20 text-base"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-primary focus:outline-none focus:ring-2 focus:ring-purple-primary/20 text-base"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-primary focus:outline-none focus:ring-2 focus:ring-purple-primary/20 text-base resize-y"
                  placeholder="What's on your mind?"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors text-lg"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 text-center space-y-4">
          <div className="p-6 rounded-xl bg-warm-gray">
            <h3 className="font-bold text-charcoal mb-2">Direct Email</h3>
            <a
              href="mailto:nona@SCAstrong.com"
              className="text-purple-primary font-semibold text-lg hover:underline"
            >
              nona@SCAstrong.com
            </a>
          </div>
          <div className="p-6 rounded-xl bg-warm-gray">
            <h3 className="font-bold text-charcoal mb-2">Location</h3>
            <p className="text-gray-700">Sun City Anthem, Henderson, Nevada</p>
          </div>
        </div>
      </article>
    </>
  );
}
