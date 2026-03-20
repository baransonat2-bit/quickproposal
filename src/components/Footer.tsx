export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg text-accent/80">
          Quick<span className="text-ash/40">Proposal</span>
        </span>
        <p className="text-xs text-ash/30">
          © {new Date().getFullYear()} QuickProposal. Built to close deals faster.
        </p>
      </div>
    </footer>
  );
}
