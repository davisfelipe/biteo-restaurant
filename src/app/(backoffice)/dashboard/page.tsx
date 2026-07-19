import type { Metadata } from 'next'
import { NavGrid } from '@/features/dashboard/components/NavGrid'

export const metadata: Metadata = {
  title: 'Panel',
  robots: { index: false, follow: false },
}

export default function DashboardPage() {
  return (
    <main className="p-6 lg:p-10">
      <h1 className="text-text-primary text-2xl font-bold mb-2">
        Bienvenido a tu panel
      </h1>
      <p className="text-muted text-sm mb-8">
        Estas secciones estarán disponibles pronto.
      </p>
      <NavGrid />
    </main>
  )
}
