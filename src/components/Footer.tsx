import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-purple-light">SCA</span>{" "}
              <span className="text-gold-light">Strong</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI Grandma Nona&apos;s strategy to make Sun City Anthem the premier HOA in the Nation.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gold-light">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/million-dollar-offer" className="text-gray-400 hover:text-white transition-colors">$1 Million Offer</Link></li>
              <li><Link href="/fitness" className="text-gray-400 hover:text-white transition-colors">Fitness Program</Link></li>
              <li><Link href="/evidence" className="text-gray-400 hover:text-white transition-colors">The Evidence</Link></li>
              <li><Link href="/vote" className="text-gray-400 hover:text-white transition-colors">How to Vote</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gold-light">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="mailto:nona@SCAstrong.com" className="hover:text-white transition-colors">
                  nona@SCAstrong.com
                </a>
              </li>
              <li>Sun City Anthem, Henderson, NV</li>
            </ul>
            <div className="mt-4">
              <Link
                href="/vote"
                className="inline-block px-6 py-2 rounded-full bg-purple-primary text-white font-semibold hover:bg-purple-dark transition-colors text-sm"
              >
                Vote Nona 2026
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} SCA Strong — Nona Tobin for SCA Board. All rights reserved.</p>
          <p className="mt-1">Paid for by Nona Tobin, candidate for SCA Board of Directors.</p>
        </div>
      </div>
    </footer>
  );
}
