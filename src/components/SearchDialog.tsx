"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface SearchResult {
  title: string;
  href: string;
  snippet: string;
  keywords: string[];
}

const searchIndex: SearchResult[] = [
  {
    title: "The $1 Million Offer",
    href: "/million-dollar-offer",
    snippet: "Nona pledges to gift $1 million of projected $6 million litigation proceeds to SCA homeowners through a YAHOO entity.",
    keywords: ["million", "offer", "pledge", "gift", "litigation", "proceeds", "yahoo", "money", "$1m"],
  },
  {
    title: "Fitness Program Proposal",
    href: "/fitness",
    snippet: "Bring back unlimited classes, become SilverSneakers affiliate, make group classes free for all residents.",
    keywords: ["fitness", "silversneakers", "classes", "gym", "exercise", "health", "unlimited", "free"],
  },
  {
    title: "Transparency Platform",
    href: "/transparency",
    snippet: "AI-powered tools for real-time governance visibility, searchable databases, transparent voting records.",
    keywords: ["transparency", "governance", "voting", "records", "database", "ai", "open", "meetings"],
  },
  {
    title: "Mediation & Harmony",
    href: "/mediation",
    snippet: "Non-judicial dispute resolution to reduce legal costs and preserve community relationships.",
    keywords: ["mediation", "harmony", "dispute", "resolution", "legal", "costs", "community"],
  },
  {
    title: "Evidence: Management Overreach",
    href: "/evidence/management",
    snippet: "FirstService Residential and Red Rock Financial Services secretly conducting foreclosure sales, GM overpaid.",
    keywords: ["management", "firstservice", "red rock", "foreclosure", "gm", "overreach", "secret"],
  },
  {
    title: "Evidence: Board Abdication",
    href: "/evidence/board",
    snippet: "50%+ decisions in secret sessions, rubber-stamping management, removing elected members without due process.",
    keywords: ["board", "secret", "closed", "session", "rubber stamp", "abdication", "removed"],
  },
  {
    title: "Evidence: Attorney Corruption",
    href: "/evidence/attorney",
    snippet: "Adam Clarkson firm billing 3x budget, claiming authority over the Board, silencing whistleblowers.",
    keywords: ["attorney", "clarkson", "billing", "legal fees", "corruption", "whistleblower"],
  },
  {
    title: "Board Never Approved the Sale (CRITICAL)",
    href: "/evidence/board-never-approved-sale",
    snippet: "The sale of 2763 White Sage Drive is voidable — no compliant agenda, no minutes, no vote. NRS 116 violations.",
    keywords: ["board", "sale", "white sage", "2763", "voidable", "nrs 116", "agenda", "minutes", "falsified", "r-05"],
  },
  {
    title: "The Paper Heist Timeline",
    href: "/evidence/timeline",
    snippet: "2012-2026 chronological walkthrough: Bruce Hansen's death, secret sale, Nona's election, removal, decade of litigation.",
    keywords: ["timeline", "paper heist", "bruce", "hansen", "2012", "2014", "2017", "chronology"],
  },
  {
    title: "SCA Yahoo — You Always Have Other Options",
    href: "/sca-yahoo",
    snippet: "AI-powered searchable databases, voice tools, real-time governance visibility, community polling for homeowners.",
    keywords: ["yahoo", "options", "ai", "search", "database", "polling", "homeowners", "tools"],
  },
  {
    title: "About Nona Tobin",
    href: "/about",
    snippet: "SCA resident since 2004, elected to Board in 2017 with 2,000+ votes, HR and mediation professional.",
    keywords: ["about", "nona", "tobin", "resident", "elected", "background", "career", "hr"],
  },
  {
    title: "How to Vote",
    href: "/vote",
    snippet: "Vote Nona Tobin for SCA Board 2026. Online at ivotehoa.com or by mail. Voting ends April 29.",
    keywords: ["vote", "ballot", "election", "ivotehoa", "mail", "april", "2026", "how"],
  },
  {
    title: "Contact Nona",
    href: "/contact",
    snippet: "Get in touch with Nona Tobin. Email nona@SCAstrong.com.",
    keywords: ["contact", "email", "reach", "message"],
  },
];

export function SearchDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.length >= 2
    ? searchIndex.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          item.keywords.some((k) => k.includes(q))
        );
      })
    : [];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-500 hover:border-purple-primary/30 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden sm:inline text-xs bg-gray-100 px-1.5 py-0.5 rounded">⌘K</kbd>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative w-full max-w-lg mx-4 bg-white rounded-2xl shadow-2xl border border-purple-primary/20 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search evidence, proposals, pages..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full text-lg outline-none placeholder:text-gray-400"
              />
            </div>
            <div className="max-h-[50vh] overflow-y-auto">
              {query.length >= 2 && results.length === 0 && (
                <div className="p-6 text-center text-gray-500">
                  No results found for &ldquo;{query}&rdquo;
                </div>
              )}
              {results.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  onClick={() => { setIsOpen(false); setQuery(""); }}
                  className="block px-4 py-3 hover:bg-purple-primary/5 border-b border-gray-100 transition-colors"
                >
                  <div className="font-semibold text-purple-primary">{r.title}</div>
                  <div className="text-sm text-gray-600 line-clamp-2">{r.snippet}</div>
                </Link>
              ))}
              {query.length < 2 && (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Type at least 2 characters to search
                </div>
              )}
            </div>
            <div className="p-2 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs text-gray-400 px-2 py-1"
              >
                ESC to close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
