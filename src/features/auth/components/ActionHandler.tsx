'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { applyActionCode, confirmPasswordReset } from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'
import { Logo } from '@/components/ui/Logo'
import type { FormState } from '../types'

interface Props {
  mode: string
  oobCode: string
}

export function ActionHandler({ mode, oobCode }: Props) {
  const router = useRouter()

  // --- Email verification ---
  if (mode === 'verifyEmail') {
    return <VerifyEmailHandler oobCode={oobCode} router={router} />
  }

  // --- Password reset ---
  if (mode === 'resetPassword') {
    return <ResetPasswordHandler oobCode={oobCode} router={router} />
  }

  return (
    <ActionCard>
      <p className="text-muted text-sm text-center">Acción no reconocida.</p>
    </ActionCard>
  )
}

function VerifyEmailHandler({
  oobCode,
  router,
}: {
  oobCode: string
  router: ReturnType<typeof useRouter>
}) {
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying')

  useEffect(() => {
    async function verify() {
      try {
        const auth = getFirebaseAuth()
        await applyActionCode(auth, oobCode)
        setStatus('success')
        setTimeout(() => router.push('/login'), 3000)
      } catch {
        setStatus('error')
      }
    }
    verify()
  }, [oobCode, router])

  return (
    <ActionCard>
      {status === 'verifying' && (
        <p className="text-muted text-sm text-center">Verificando tu correo…</p>
      )}
      {status === 'success' && (
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-text-primary font-semibold mb-1">¡Correo verificado!</p>
          <p className="text-muted text-sm">Serás redirigido al inicio de sesión en unos segundos…</p>
        </div>
      )}
      {status === 'error' && (
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-1">El enlace no es válido o ha expirado.</p>
          <button
            onClick={() => router.push('/login')}
            className="mt-4 text-accent-text hover:text-accent text-sm font-medium"
          >
            Volver al inicio de sesión
          </button>
        </div>
      )}
    </ActionCard>
  )
}

function ResetPasswordHandler({
  oobCode,
  router,
}: {
  oobCode: string
  router: ReturnType<typeof useRouter>
}) {
  const [formState, setFormState] = useState<FormState>('idle')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('loading')
    setError(null)

    const data = new FormData(e.currentTarget)
    const password = data.get('password') as string
    const confirm = data.get('confirm') as string

    if (password !== confirm) {
      setError('Las contraseñas no coinciden.')
      setFormState('error')
      return
    }

    try {
      const auth = getFirebaseAuth()
      await confirmPasswordReset(auth, oobCode, password)
      setDone(true)
      setTimeout(() => router.push('/login'), 3000)
    } catch {
      setError('El enlace no es válido o ha expirado. Solicita uno nuevo.')
      setFormState('error')
    }
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-border bg-white text-text-primary placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent text-sm transition-colors'

  return (
    <ActionCard>
      {done ? (
        <div className="text-center">
          <p className="text-text-primary font-semibold mb-1">¡Contraseña actualizada!</p>
          <p className="text-muted text-sm">Serás redirigido al inicio de sesión…</p>
        </div>
      ) : (
        <>
          <h2 className="text-text-primary text-xl font-bold text-center mb-4">
            Nueva contraseña
          </h2>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1.5">
                Nueva contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Mínimo 6 caracteres"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="confirm" className="block text-sm font-medium text-text-primary mb-1.5">
                Confirmar contraseña
              </label>
              <input
                id="confirm"
                name="confirm"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Repite la contraseña"
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              disabled={formState === 'loading'}
              className="w-full py-2.5 px-4 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {formState === 'loading' ? 'Guardando…' : 'Guardar contraseña'}
            </button>
          </form>
        </>
      )}
    </ActionCard>
  )
}

function ActionCard({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-border rounded-2xl shadow-sm p-8">
        <div className="flex justify-center mb-8">
          <Logo size="md" variant="dark" />
        </div>
        {children}
      </div>
    </main>
  )
}
