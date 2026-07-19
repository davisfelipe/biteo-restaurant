'use client'

import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'
import { Logo } from '@/components/ui/Logo'
import { logoutAction } from '@/features/auth/actions'
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  LogOut,
  UtensilsCrossed,
  ClipboardList,
  Settings,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'pedidos',       icon: UtensilsCrossed, label: 'Pedidos',        disabled: true },
  { id: 'menu',          icon: ClipboardList,   label: 'Menú',           disabled: true },
  { id: 'configuracion', icon: Settings,        label: 'Configuración',  disabled: true },
] as const

function NavList({ collapsed }: { collapsed: boolean }) {
  return (
    <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Navegación principal">
      {NAV_ITEMS.map(({ id, icon: Icon, label, disabled }) => (
        <div
          key={id}
          title={collapsed ? label : undefined}
          className={[
            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
            disabled
              ? 'text-muted opacity-50 cursor-not-allowed select-none'
              : 'text-muted hover:bg-surface-hover hover:text-text-primary cursor-pointer',
          ].join(' ')}
          aria-label={`${label}${disabled ? ' — próximamente' : ''}`}
        >
          <Icon size={18} className="shrink-0" aria-hidden />
          {!collapsed && <span>{label}</span>}
          {!collapsed && disabled && (
            <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full bg-accent-dim border border-accent-border text-accent-text font-medium">
              Pronto
            </span>
          )}
        </div>
      ))}
    </nav>
  )
}

function ProfileSection({ collapsed, email }: { collapsed: boolean; email: string | null }) {
  const initial = email ? email[0].toUpperCase() : '·'

  return (
    <div className="border-t border-border px-3 py-4 space-y-1">
      <div
        className={['flex items-center gap-3 px-3 py-2 rounded-xl', collapsed ? 'justify-center' : ''].join(' ')}
        title={collapsed ? (email ?? undefined) : undefined}
      >
        <span className="w-8 h-8 rounded-full bg-accent/20 border border-accent-border flex items-center justify-center text-accent-text font-semibold text-sm shrink-0">
          {initial}
        </span>
        {!collapsed && email && (
          <p className="text-text-primary text-sm font-medium truncate min-w-0">{email}</p>
        )}
      </div>

      <form action={logoutAction}>
        <button
          type="submit"
          title={collapsed ? 'Cerrar sesión' : undefined}
          className={[
            'w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-muted',
            'hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer',
            collapsed ? 'justify-center' : '',
          ].join(' ')}
        >
          <LogOut size={16} className="shrink-0" aria-hidden />
          {!collapsed && <span>Cerrar sesión</span>}
        </button>
      </form>
    </div>
  )
}

export function Sidebar() {
  const [collapsed, setCollapsed]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [email, setEmail]           = useState<string | null>(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(getFirebaseAuth(), (user) => {
      setEmail(user?.email ?? null)
    })
    return unsub
  }, [])

  return (
    <>
      {/* ── Desktop sidebar ─────────────────────────────────── */}
      <aside
        className={[
          'hidden lg:flex flex-col bg-white border-r border-border h-screen sticky top-0 transition-all duration-200 shrink-0',
          collapsed ? 'w-16' : 'w-60',
        ].join(' ')}
      >
        <div
          className={[
            'flex border-b border-border h-16 px-3',
            collapsed
              ? 'flex-col items-center justify-center gap-1.5'
              : 'flex-row items-center justify-between',
          ].join(' ')}
        >
          {collapsed ? (
            <>
              <Logo size="sm" showWaves={false} variant="dark" mark />
              <button
                onClick={() => setCollapsed(false)}
                className="w-6 h-6 flex items-center justify-center rounded-md text-muted hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
                aria-label="Expandir menú"
              >
                <ChevronRight size={13} />
              </button>
            </>
          ) : (
            <>
              <div className="pl-1">
                <Logo size="sm" showWaves={false} variant="dark" />
              </div>
              <button
                onClick={() => setCollapsed(true)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer shrink-0"
                aria-label="Colapsar menú"
              >
                <ChevronLeft size={16} />
              </button>
            </>
          )}
        </div>

        <NavList collapsed={collapsed} />
        <ProfileSection collapsed={collapsed} email={email} />
      </aside>

      {/* ── Mobile top bar ──────────────────────────────────── */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-border h-14 flex items-center px-4 gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-muted hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
          aria-label="Abrir menú"
        >
          <Menu size={20} />
        </button>
        <Logo size="sm" showWaves={false} variant="dark" />
      </div>

      {/* ── Mobile overlay ──────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-30"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      {/* ── Mobile drawer ───────────────────────────────────── */}
      <aside
        className={[
          'lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-white z-40 flex flex-col shadow-xl transition-transform duration-200',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
        aria-label="Menú de navegación"
      >
        <div className="flex items-center justify-between border-b border-border h-14 px-4">
          <Logo size="sm" showWaves={false} variant="dark" />
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
            aria-label="Cerrar menú"
          >
            <X size={18} />
          </button>
        </div>
        <NavList collapsed={false} />
        <ProfileSection collapsed={false} email={email} />
      </aside>
    </>
  )
}
