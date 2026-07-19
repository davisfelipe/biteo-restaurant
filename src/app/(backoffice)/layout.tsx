import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { Sidebar } from '@/features/navigation/components/Sidebar'

export default async function BackofficeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  if (!session) redirect('/login')

  return (
    <div className="flex min-h-screen bg-bg-secondary">
      <Sidebar />
      <div className="flex-1 min-w-0 overflow-auto">
        {/* Spacer for mobile top bar */}
        <div className="lg:hidden h-14" />
        {children}
      </div>
    </div>
  )
}
