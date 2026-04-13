export function MenuSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="glass-panel animate-pulse overflow-hidden">
          <div className="h-56 bg-white/10" />
          <div className="space-y-4 p-6">
            <div className="h-4 w-2/3 rounded-full bg-white/10" />
            <div className="h-3 rounded-full bg-white/10" />
            <div className="h-3 w-5/6 rounded-full bg-white/10" />
            <div className="h-4 w-16 rounded-full bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
