'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'
import { loginAction } from '../actions'
import { RippleButton } from '@/components/ui/RippleButton'
import { Logo } from '@/components/ui/Logo'
import type { FormState } from '../types'

const FIREBASE_ERRORS: Record<string, string> = {
  'auth/invalid-credential':      'Correo o contraseña incorrectos.',
  'auth/user-not-found':          'No existe una cuenta con ese correo.',
  'auth/wrong-password':          'Contraseña incorrecta. Verifica e intenta de nuevo.',
  'auth/invalid-email':           'El correo no tiene un formato válido.',
  'auth/user-disabled':           'Esta cuenta ha sido deshabilitada. Escríbenos a soporte.',
  'auth/too-many-requests':       'Demasiados intentos fallidos. Espera unos minutos.',
  'auth/network-request-failed':  'Sin conexión. Verifica tu internet e intenta de nuevo.',
}

function getErrorMessage(code: string): string {
  return FIREBASE_ERRORS[code] ?? 'Ocurrió un error inesperado. Intenta de nuevo.'
}

export function LoginForm() {
  const router = useRouter()
  const emailId = useId()
  const passwordId = useId()

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [state, setState]       = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const isLoading = state === 'loading'
  const hasError  = state === 'error'
  const canSubmit = email.trim().length > 0 && password.length > 0 && !isLoading

  function clearError() {
    if (state === 'error') setState('idle')
  }

  async function handleLogin() {
    if (!canSubmit) return

    setState('loading')
    setErrorMsg('')

    try {
      const credential = await signInWithEmailAndPassword(getFirebaseAuth(), email.trim(), password)
      const idToken = await credential.user.getIdToken()

      const result = await loginAction(idToken)

      if (!result.ok) {
        setState('error')
        setErrorMsg(result.message)
        return
      }

      router.replace('/dashboard')
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? ''
      setState('error')
      setErrorMsg(getErrorMessage(code))
    }
  }

  const inputClass = (error: boolean) =>
    [
      'w-full rounded-xl px-4 py-3 bg-bg-dark text-text-on-dark text-sm',
      'border placeholder:text-muted-on-dark/40',
      'focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
      'transition-colors duration-150',
      error ? 'border-red-500/60' : 'border-border-dark hover:border-white/20',
      isLoading ? 'opacity-60 cursor-not-allowed' : '',
    ].join(' ')

  return (
    <main className="min-h-screen bg-bg-dark flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <Logo size="md" showWaves variant="light" />
        </div>

        <div className="bg-surface-dark border border-border-dark rounded-2xl p-8 shadow-2xl">
          <h1 className="text-text-on-dark text-xl font-bold mb-1">
            Accede a tu panel
          </h1>
          <p className="text-muted-on-dark text-sm mb-6">
            Ingresa con el correo y contraseña de tu cuenta Biteo.
          </p>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor={emailId} className="block text-sm font-medium text-text-on-dark">
                Correo electrónico
              </label>
              <input
                id={emailId}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearError() }}
                disabled={isLoading}
                placeholder="tu@restaurante.com"
                className={inputClass(hasError)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={passwordId} className="block text-sm font-medium text-text-on-dark">
                Contraseña
              </label>
              <input
                id={passwordId}
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); clearError() }}
                disabled={isLoading}
                placeholder="••••••••"
                className={inputClass(hasError)}
              />
            </div>

            {hasError && errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl bg-red-500/10 border border-red-500/25 px-4 py-3"
              >
                <span className="text-red-400 shrink-0 mt-0.5" aria-hidden>⚠</span>
                <p className="text-red-400 text-sm leading-snug">{errorMsg}</p>
              </div>
            )}

            <RippleButton
              onClick={handleLogin}
              disabled={!canSubmit}
              className="w-full mt-2"
              aria-label="Iniciar sesión en Biteo"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-bg-dark/60 border-t-bg-dark animate-spin-slow" />
                  Ingresando…
                </span>
              ) : (
                'Ingresar'
              )}
            </RippleButton>
          </div>
        </div>

        <p className="text-center text-muted-on-dark text-xs mt-6">
          ¿Problemas para ingresar?{' '}
          <a
            href="mailto:soporte@biteo.com.co"
            className="text-accent hover:text-accent-bright transition-colors underline-offset-4 hover:underline"
          >
            Escríbenos
          </a>
        </p>
      </div>
    </main>
  )
}
