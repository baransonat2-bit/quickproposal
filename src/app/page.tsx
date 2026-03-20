import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  {
    icon: "⚡",
    title: "Instant Generation",
    desc: "Go from project brief to complete proposal in under 30 seconds.",
  },
  {
    icon: "✦",
    title: "Tailored to Your Project",
    desc: "AI that reads your context and writes something that actually sounds like you.",
  },
  {
    icon: "◈",
    title: "Three Professional Tones",
    desc: "Professional, friendly, or premium — choose the voice that matches your client.",
  },
  {
    icon: "▦",
    title: "Complete Structure",
    desc: "Intro, scope, timeline, pricing note, and a strong call to action — all covered.",
  },
  {
    icon: "⬡",
    title: "Copy & Send",
    desc: "One-click copy. Paste into email, Notion, or any document — ready to go.",
  },
  {
    icon: "◉",
    title: "No Account Needed",
    desc: "Jump in and generate. No signup, no friction, no wasted time.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-ash">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
          <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
          <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        </div>

        {/* Corner marks */}
        <div className="absolute top-24 left-6 w-6 h-6 border-l border-t border-accent/20" />
        <div className="absolute top-24 right-6 w-6 h-6 border-r border-t border-accent/20" />
        <div className="absolute bottom-12 left-6 w-6 h-6 border-l border-b border-accent/20" />
        <div className="absolute bottom-12 right-6 w-6 h-6 border-r border-b border-accent/20" />

        <div className="relative z-10 text-center max-w-4xl mx-auto pt-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-accent/20 bg-accent/5 rounded-full text-accent text-xs tracking-widest uppercase mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            AI-Powered Proposals
          </div>

          {/* Headline */}
          <h1 className="font-display font-light text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-8">
            Win clients with{" "}
            <span className="italic text-accent">proposals</span>
            <br />
            that close deals.
          </h1>

          {/* Sub */}
          <p className="text-ash/50 text-lg sm:text-xl max-w-xl mx-auto mb-12 leading-relaxed font-light">
            Fill in your project details. Get a polished, persuasive proposal in seconds — ready to send.
          </p>

          {/* CTA */}
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/generate"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-ink font-medium text-sm tracking-wide rounded-sm hover:bg-accent/90 transition-all"
            >
              Generate Your Proposal
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <a
              href="#features"
              className="text-sm text-ash/40 hover:text-ash/70 transition-colors"
            >
              See how it works
            </a>
          </div>

          {/* Social proof line */}
          <p className="mt-16 text-xs text-ash/20 tracking-widest uppercase">
            No signup · No credit card · Instant results
          </p>
        </div>
      </section>

      {/* Value prop strip */}
      <section className="border-y border-white/5 py-6 overflow-hidden">
        <div className="flex items-center gap-12 animate-[scroll_20s_linear_infinite] whitespace-nowrap">
          {["Professional Proposals", "Scope of Work", "Timeline Planning", "Pricing Notes", "Call to Action", "Three Tones", "Instant Copy"].map((item, i) => (
            <span key={i} className="flex items-center gap-3 text-ash/20 text-sm tracking-widest uppercase shrink-0">
              <span className="text-accent">✦</span> {item}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-accent/60 text-xs tracking-widest uppercase mb-4">How It Works</p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-ash/90">
              Everything you need.<br />
              <span className="italic text-ash/40">Nothing you don&rsquo;t.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-ink p-8 group hover:bg-ink-soft transition-colors"
              >
                <div className="text-2xl mb-5 text-accent/60 group-hover:text-accent transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-medium text-ash text-sm mb-2 tracking-wide">{f.title}</h3>
                <p className="text-ash/40 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative p-12 sm:p-16 border border-white/5 bg-ink-soft">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-px w-20 h-px bg-accent" />
            <p className="text-accent/60 text-xs tracking-widest uppercase mb-6">Ready?</p>
            <h2 className="font-display text-4xl sm:text-5xl font-light mb-6 text-ash/90">
              Your next proposal,<br />
              <span className="italic">done in 30 seconds.</span>
            </h2>
            <p className="text-ash/40 mb-10 text-sm leading-relaxed">
              Stop staring at a blank page. Describe your project and let AI do the heavy lifting.
            </p>
            <Link
              href="/generate"
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-ink font-medium text-sm tracking-wide rounded-sm hover:bg-accent/90 transition-all group"
            >
              Start Now — It&rsquo;s Free
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
