export default function RegisterLoading() {
  return (
    <main className="min-h-screen bg-bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-border rounded-2xl shadow-sm p-8 animate-pulse">
        <div className="h-8 bg-gray-100 rounded-lg w-1/3 mx-auto mb-8" />
        <div className="space-y-4">
          <div className="h-10 bg-gray-100 rounded-xl" />
          <div className="h-10 bg-gray-100 rounded-xl" />
          <div className="h-10 bg-gray-100 rounded-xl" />
          <div className="h-10 bg-gray-100 rounded-xl" />
        </div>
      </div>
    </main>
  )
}
