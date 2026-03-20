"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-accent font-display text-xl font-medium tracking-wide">
            Quick<span className="text-ash">Proposal</span>
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/#features"
            className="text-sm text-ash/60 hover:text-ash transition-colors hidden sm:block"
          >
            Features
          </Link>
          <Link
            href="/generate"
            className="text-sm px-4 py-2 bg-accent text-ink font-medium rounded-sm hover:bg-accent/90 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
