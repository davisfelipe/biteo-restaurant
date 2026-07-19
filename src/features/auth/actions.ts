'use server'

import { redirect } from 'next/navigation'
import { setSession, clearSession } from '@/lib/session'
import { apiGet, apiPost, ApiError } from '@/lib/api'
import type { LoginResult, RegisterResult, UserResponse } from './types'

function isValidIdToken(token: string): boolean {
  return (
    typeof token === 'string' &&
    token.trim().length > 0 &&
    token.length <= 4096
  )
}

export async function loginAction(idToken: string): Promise<LoginResult> {
  if (!isValidIdToken(idToken)) {
    return { ok: false, message: 'Token de autenticación inválido.' }
  }

  try {
    await apiGet<UserResponse>('/v1/users/me', idToken)
  } catch (err) {
    if (err instanceof ApiError) {
      if (err.status === 403 && err.code === 'email_not_verified') {
        return {
          ok: false,
          reason: 'email_not_verified',
          message: 'Debes verificar tu correo antes de continuar.',
        }
      }
      if (err.status === 401) {
        return { ok: false, message: 'Sesión inválida o expirada.' }
      }
    }
    return { ok: false, message: 'Error al iniciar sesión. Intenta de nuevo.' }
  }

  await setSession(idToken)
  return { ok: true }
}

export async function registerAction(
  idToken: string,
  restaurantName: string,
): Promise<RegisterResult> {
  if (!isValidIdToken(idToken)) {
    return { ok: false, message: 'Token de autenticación inválido.' }
  }

  const name = restaurantName?.trim() ?? ''
  if (name.length < 2 || name.length > 80) {
    return {
      ok: false,
      message: 'El nombre del restaurante debe tener entre 2 y 80 caracteres.',
    }
  }

  try {
    await apiPost<UserResponse>('/v1/users', idToken, { restaurantName: name })
  } catch (err) {
    if (err instanceof ApiError) {
      if (err.status === 409) {
        return { ok: false, message: 'Ya existe una cuenta con ese correo.' }
      }
      if (err.status === 401) {
        return { ok: false, message: 'Sesión inválida o expirada.' }
      }
    }
    return { ok: false, message: 'Error al crear la cuenta. Intenta de nuevo.' }
  }

  return { ok: true }
}

export async function logoutAction(): Promise<void> {
  await clearSession()
  redirect('/login')
}
