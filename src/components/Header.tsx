"use client";

import Link from "next/link";
import { useState } from "react";
import { SearchDialog } from "./SearchDialog";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/million-dollar-offer", label: "$1M Offer" },
  { href: "/fitness", label: "Fitness" },
  { href: "/transparency", label: "Transparency" },
  { href: "/mediation", label: "Mediation" },
  { href: "/evidence", label: "Evidence" },
  { href: "/sca-yahoo", label: "SCA Yahoo" },
  { href: "/about", label: "About" },
  { href: "/vote", label: "Vote", highlight: true },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-purple-primary/10 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-purple-primary">SCA</span>
            <span className="text-2xl font-bold text-gold">Strong</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  link.highlight
                    ? "ml-2 px-4 py-2 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors text-sm"
                    : "px-3 py-2 text-sm font-medium text-charcoal hover:text-purple-primary transition-colors"
                }
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-2">
              <SearchDialog />
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-md text-charcoal"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-purple-primary/10">
            <div className="flex flex-col gap-1 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    link.highlight
                      ? "px-4 py-3 rounded-lg bg-purple-primary text-white font-semibold text-center"
                      : "px-4 py-3 text-charcoal hover:bg-warm-gray rounded-lg font-medium"
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
