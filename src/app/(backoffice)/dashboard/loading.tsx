export default function DashboardLoading() {
  return (
    <main className="p-6 lg:p-10">
      <div className="h-7 w-56 bg-border rounded animate-pulse mb-2" />
      <div className="h-4 w-72 bg-border rounded animate-pulse mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-border rounded-2xl p-6 h-44 animate-pulse" />
        ))}
      </div>
    </main>
  )
}
