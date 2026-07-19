'use client'

import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase-client'

export function UserBadge() {
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(getFirebaseAuth(), (user) => {
      setEmail(user?.email ?? null)
    })
    return unsub
  }, [])

  if (!email) return null

  return (
    <div className="flex items-center gap-3 mb-8">
      <span
        className="w-8 h-8 rounded-full bg-accent/20 border border-accent-border flex items-center justify-center text-accent"
        aria-hidden
      >
        ✓
      </span>
      <div>
        <p className="text-text-on-dark font-semibold text-sm">Usuario logueado</p>
        <p className="text-muted-on-dark text-xs">{email}</p>
      </div>
    </div>
  )
}
