import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { Logo } from '@/components/ui/Logo'
import { logoutAction } from '@/features/auth/actions'

export default async function BackofficeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  if (!session) redirect('/login')

  return (
    <div className="min-h-screen bg-bg-dark">
      <header className="border-b border-border-dark bg-surface-dark sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="sm" showWaves={false} variant="light" />
          <form action={logoutAction}>
            <button
              type="submit"
              className="text-muted-on-dark text-sm font-medium hover:text-text-on-dark transition-colors cursor-pointer"
              aria-label="Cerrar sesión"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>
      {children}
    </div>
  )
}
