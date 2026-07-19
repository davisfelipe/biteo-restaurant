export type LoginResult =
  | { ok: true }
  | { ok: false; message: string }

export type FormState = 'idle' | 'loading' | 'error'
