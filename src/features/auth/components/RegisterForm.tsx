'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'
import { registerAction } from '../actions'
import { Logo } from '@/components/ui/Logo'
import type { FormState } from '../types'

const FIREBASE_ERRORS: Record<string, string> = {
  'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
  'auth/invalid-email': 'El correo no es válido.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
}

export function RegisterForm() {
  const router = useRouter()
  const [formState, setFormState] = useState<FormState>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('loading')
    setError(null)

    const data = new FormData(e.currentTarget)
    const email = (data.get('email') as string).trim()
    const password = data.get('password') as string
    const restaurantName = (data.get('restaurantName') as string).trim()

    try {
      const auth = getFirebaseAuth()
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      )

      const idToken = await credential.user.getIdToken()
      const result = await registerAction(idToken, restaurantName)

      if (!result.ok) {
        setError(result.message)
        setFormState('error')
        return
      }

      await sendEmailVerification(credential.user)
      router.push('/verificar-email')
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? ''
      setError(FIREBASE_ERRORS[code] ?? 'Error al crear la cuenta. Intenta de nuevo.')
      setFormState('error')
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
          Crea tu cuenta
        </h1>
        <p className="text-muted text-sm text-center mb-6">
          Empieza a gestionar tu restaurante
        </p>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="restaurantName"
              className="block text-sm font-medium text-text-primary mb-1.5"
            >
              Nombre del restaurante
            </label>
            <input
              id="restaurantName"
              name="restaurantName"
              type="text"
              required
              minLength={2}
              maxLength={80}
              placeholder="La Cocina de María"
              className={inputClass}
            />
          </div>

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

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-text-primary mb-1.5"
            >
              Contraseña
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

          <button
            type="submit"
            disabled={formState === 'loading'}
            className="w-full py-2.5 px-4 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {formState === 'loading' ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" className="text-accent-text hover:text-accent font-medium">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
