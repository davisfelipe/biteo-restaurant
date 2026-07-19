'use server'

import { redirect } from 'next/navigation'
import { setSession, clearSession } from '@/lib/session'
import type { LoginResult } from './types'

export async function loginAction(idToken: string): Promise<LoginResult> {
  // Validación de input (OWASP A03)
  if (!idToken || typeof idToken !== 'string' || idToken.trim().length === 0) {
    return { ok: false, message: 'Token de autenticación inválido.' }
  }

  // Límite razonable de longitud para un JWT de Firebase (~1200 chars típico)
  if (idToken.length > 4096) {
    return { ok: false, message: 'Token de autenticación inválido.' }
  }

  await setSession(idToken)
  // TODO: verificar idToken con Firebase Admin SDK antes de setear la cookie
  return { ok: true }
}

export async function logoutAction(): Promise<void> {
  await clearSession()
  redirect('/login')
}
