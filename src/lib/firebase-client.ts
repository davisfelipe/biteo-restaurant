import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'

let _app: FirebaseApp | null = null
let _auth: Auth | null = null

function getFirebaseApp(): FirebaseApp {
  if (_app) return _app

  const config = {
    apiKey:     process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId:  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId:      process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  }

  const missing = Object.entries(config)
    .filter(([, v]) => !v)
    .map(([k]) => k)

  if (missing.length > 0) {
    throw new Error(`Variables de entorno de Firebase faltantes: ${missing.join(', ')}. Revisa .env.local`)
  }

  _app = getApps().length > 0 ? getApps()[0] : initializeApp(config)
  return _app
}

// Lazy getter — solo se ejecuta en el browser cuando se llama por primera vez
export function getFirebaseAuth(): Auth {
  if (_auth) return _auth
  _auth = getAuth(getFirebaseApp())
  return _auth
}
