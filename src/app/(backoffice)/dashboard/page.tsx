import type { Metadata } from 'next'
import { UserBadge } from '@/features/dashboard/components/UserBadge'
import { NavGrid } from '@/features/dashboard/components/NavGrid'

export const metadata: Metadata = {
  title: 'Panel',
  robots: { index: false, follow: false },
}

export default function DashboardPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <UserBadge />
      <h1 className="text-text-on-dark text-2xl font-bold mb-2">
        Bienvenido a tu panel
      </h1>
      <p className="text-muted-on-dark text-sm mb-8">
        Estas secciones estarán disponibles pronto.
      </p>
      <NavGrid />
    </main>
  )
}
