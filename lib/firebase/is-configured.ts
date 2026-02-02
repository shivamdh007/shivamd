// Simple check if Firebase is configured - no dependencies on Firebase SDK
// This file can be safely imported anywhere without causing initialization errors

export function isFirebaseConfigured(): boolean {
  if (typeof window === "undefined") {
    // Server-side - check if env vars are set
    return Boolean(
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID
    )
  }
  
  // Client-side - check if env vars are available
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  )
}
