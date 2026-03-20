export default function ProposalSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="pb-6 border-b border-white/5">
        <div className="shimmer-line h-7 w-40 mb-2" />
        <div className="shimmer-line h-3 w-24" />
      </div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="shimmer-line h-3 w-6" />
            <div className="shimmer-line h-5 w-36" />
          </div>
          <div className="pl-8 space-y-2">
            <div className="shimmer-line h-3 w-full" />
            <div className="shimmer-line h-3 w-5/6" />
            <div className="shimmer-line h-3 w-4/6" />
          </div>
        </div>
      ))}
    </div>
  );
}
