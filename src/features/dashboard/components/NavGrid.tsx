'use client'

const NAV_CARDS = [
  {
    id: 'pedidos',
    icon: '🍽',
    title: 'Pedidos',
    description: 'Recibe y gestiona pedidos en tiempo real.',
  },
  {
    id: 'menu',
    icon: '📋',
    title: 'Menú',
    description: 'Administra tus platos, precios y disponibilidad.',
  },
  {
    id: 'configuracion',
    icon: '⚙️',
    title: 'Configuración',
    description: 'Horarios, datos del restaurante y métodos de pago.',
  },
] as const

export function NavGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {NAV_CARDS.map((card) => (
        <div
          key={card.id}
          className="relative bg-surface-dark border border-border-dark rounded-2xl p-6 opacity-70 cursor-not-allowed select-none"
          aria-label={`${card.title} — próximamente`}
        >
          <span className="text-2xl mb-3 block" aria-hidden>{card.icon}</span>
          <h2 className="text-text-on-dark font-semibold text-base mb-1">{card.title}</h2>
          <p className="text-muted-on-dark text-sm leading-snug mb-4">{card.description}</p>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-dim border border-accent-border text-accent text-xs font-semibold">
            Próximamente
          </span>
        </div>
      ))}
    </div>
  )
}
