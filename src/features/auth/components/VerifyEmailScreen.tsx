'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { sendEmailVerification } from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'
import { Logo } from '@/components/ui/Logo'

export function VerifyEmailScreen() {
  const router = useRouter()
  const [resent, setResent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)

  async function handleResend() {
    try {
      const auth = getFirebaseAuth()
      const user = auth.currentUser
      if (user) {
        await sendEmailVerification(user)
        setResent(true)
        setError(null)
      }
    } catch {
      setError('No se pudo reenviar el correo. Intenta de nuevo.')
    }
  }

  async function handleContinue() {
    setChecking(true)
    setError(null)
    try {
      const auth = getFirebaseAuth()
      const user = auth.currentUser
      if (!user) {
        router.push('/login')
        return
      }
      await user.reload()
      if (user.emailVerified) {
        router.push('/login')
      } else {
        setError('Tu correo aún no ha sido verificado. Revisa tu bandeja de entrada.')
        setChecking(false)
      }
    } catch {
      setError('Error al verificar. Intenta de nuevo.')
      setChecking(false)
    }
  }

  return (
    <main className="min-h-screen bg-bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-border rounded-2xl shadow-sm p-8 text-center">
        <div className="flex justify-center mb-8">
          <Logo size="md" variant="dark" />
        </div>

        <div className="w-14 h-14 rounded-full bg-accent-dim flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-7 h-7 text-accent-text"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h1 className="text-text-primary text-2xl font-bold mb-2">
          Verifica tu correo
        </h1>
        <p className="text-muted text-sm mb-6">
          Te enviamos un enlace de verificación. Revisa tu bandeja de entrada y
          haz clic en el enlace para activar tu cuenta.
        </p>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        {resent && !error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
            Correo reenviado correctamente.
          </div>
        )}

        <button
          onClick={handleContinue}
          disabled={checking}
          className="w-full py-2.5 px-4 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors mb-3"
        >
          {checking ? 'Verificando…' : 'Ya verifiqué mi correo'}
        </button>

        <button
          onClick={handleResend}
          className="w-full py-2.5 px-4 rounded-xl border border-border text-text-primary font-medium text-sm hover:bg-bg-secondary transition-colors"
        >
          Reenviar correo
        </button>
      </div>
    </main>
  )
}
