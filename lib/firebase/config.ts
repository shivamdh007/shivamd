// Firebase configuration with safe initialization
// This module uses dynamic imports to prevent server-side initialization errors

import { isFirebaseConfigured } from "./is-configured"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
}

// Cache for initialized instances
let firebaseApp: any = null
let firebaseAuth: any = null
let firebaseDb: any = null
let initPromise: Promise<void> | null = null

// Async initialization function
async function initializeFirebase(): Promise<void> {
  if (typeof window === "undefined") {
    return
  }

  if (!isFirebaseConfigured()) {
    return
  }

  if (firebaseApp) {
    return
  }

  try {
    const { initializeApp, getApps, getApp } = await import("firebase/app")
    const { getAuth } = await import("firebase/auth")
    const { getFirestore } = await import("firebase/firestore")

    if (getApps().length > 0) {
      firebaseApp = getApp()
    } else {
      firebaseApp = initializeApp(firebaseConfig)
    }

    firebaseAuth = getAuth(firebaseApp)
    firebaseDb = getFirestore(firebaseApp)
  } catch (error) {
    console.error("Failed to initialize Firebase:", error)
  }
}

// Get Firebase Auth instance
export async function getFirebaseAuth(): Promise<any> {
  if (!initPromise) {
    initPromise = initializeFirebase()
  }
  await initPromise
  return firebaseAuth
}

// Get Firestore instance
export async function getFirebaseDb(): Promise<any> {
  if (!initPromise) {
    initPromise = initializeFirebase()
  }
  await initPromise
  return firebaseDb
}

// Get Firebase App instance
export async function getFirebaseAppInstance(): Promise<any> {
  if (!initPromise) {
    initPromise = initializeFirebase()
  }
  await initPromise
  return firebaseApp
}

export { firebaseConfig }
