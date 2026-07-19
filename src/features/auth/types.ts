export type LoginResult =
  | { ok: true }
  | { ok: false; reason?: 'email_not_verified'; message: string }

export type RegisterResult =
  | { ok: true }
  | { ok: false; message: string }

export type FormState = 'idle' | 'loading' | 'error'

export interface UserResponse {
  id: string
  firebase_uid: string
  email: string
  restaurant_name: string
  email_verified_at: string | null
  created_at: string
}
