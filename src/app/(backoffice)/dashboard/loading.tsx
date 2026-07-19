export default function DashboardLoading() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 rounded-full bg-border-dark animate-pulse" />
        <div className="space-y-1">
          <div className="h-4 w-28 bg-border-dark rounded animate-pulse" />
          <div className="h-3 w-40 bg-border-dark rounded animate-pulse" />
        </div>
      </div>
      <div className="h-7 w-56 bg-border-dark rounded animate-pulse mb-2" />
      <div className="h-4 w-72 bg-border-dark rounded animate-pulse mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-surface-dark border border-border-dark rounded-2xl p-6 h-44 animate-pulse" />
        ))}
      </div>
    </main>
  )
}
