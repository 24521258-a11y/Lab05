import { getApps, initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export function createAuthSession() {
  if (!Object.values(config).every(Boolean)) return null
  const app = getApps().find(({ name }) => name === 'lab05-chat') ?? initializeApp(config, 'lab05-chat')
  const auth = getAuth(app)
  return {
    subscribe: (onUser, onError) => onAuthStateChanged(auth, onUser, onError),
    signIn: () => signInWithPopup(auth, new GoogleAuthProvider()),
    signOut: () => signOut(auth),
  }
}
