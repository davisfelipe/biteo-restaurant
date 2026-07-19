'use client'

import { useState } from 'react'
import Link from 'next/link'
import { sendPasswordResetEmail } from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'
import { Logo } from '@/components/ui/Logo'
import type { FormState } from '../types'

export function PasswordResetForm() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('loading')

    const data = new FormData(e.currentTarget)
    const email = (data.get('email') as string).trim()

    try {
      const auth = getFirebaseAuth()
      await sendPasswordResetEmail(auth, email)
    } catch {
      // Always show the same message to prevent email enumeration (CWE-204)
    } finally {
      setSent(true)
      setFormState('idle')
    }
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-border bg-white text-text-primary placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent text-sm transition-colors'

  return (
    <main className="min-h-screen bg-bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-border rounded-2xl shadow-sm p-8">
        <div className="flex justify-center mb-8">
          <Logo size="md" variant="dark" />
        </div>

        <h1 className="text-text-primary text-2xl font-bold text-center mb-1">
          Recupera tu contraseña
        </h1>
        <p className="text-muted text-sm text-center mb-6">
          Te enviaremos un enlace para restablecer tu contraseña.
        </p>

        {sent ? (
          <div className="px-4 py-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm text-center mb-6">
            Si existe una cuenta con ese correo, recibirás un enlace en breve.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-primary mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="correo@ejemplo.com"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={formState === 'loading'}
              className="w-full py-2.5 px-4 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {formState === 'loading' ? 'Enviando…' : 'Enviar enlace'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/login" className="text-accent-text hover:text-accent font-medium">
            Volver al inicio de sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
