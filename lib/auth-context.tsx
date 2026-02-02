"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { mockUsers } from "./mock-data"

// Types (no external imports)
interface AuthUser {
  id: string
  email: string
  name: string
  phone: string
  role: "farmer" | "provider" | "admin"
  emailVerified: boolean
  profileCompleted: boolean
  location?: string
  avatar?: string
  bio?: string
}

interface SignupData {
  name: string
  email: string
  phone: string
  password: string
  role: "farmer" | "provider"
}

interface AuthContextType {
  user: AuthUser | null
  firebaseUser: any | null
  userRole: string | null
  profileCompleted: boolean
  emailVerified: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  updateProfile: (data: Partial<AuthUser>) => Promise<void>
  resendVerificationEmail: () => Promise<{ success: boolean; error?: string }>
  checkEmailVerification: () => Promise<{ verified: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Storage key for persisting auth state
const AUTH_STORAGE_KEY = "agrorent_auth_user"

// Check if Firebase is configured (inline to avoid imports)
function checkFirebaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  )
}

// Map Firebase error codes to user-friendly messages
function getAuthErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case "auth/email-already-in-use":
      return "This email is already registered. Try signing in instead."
    case "auth/invalid-email":
      return "Please enter a valid email address."
    case "auth/weak-password":
      return "Password must be at least 6 characters."
    case "auth/user-not-found":
      return "No account found with this email address."
    case "auth/wrong-password":
      return "Incorrect password. Please try again."
    case "auth/invalid-credential":
      return "Invalid email or password. Please try again."
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a few minutes."
    case "auth/network-request-failed":
      return "Network error. Please check your connection."
    case "auth/popup-closed-by-user":
      return "Sign-in cancelled. Please try again."
    case "auth/account-exists-with-different-credential":
      return "Account exists with a different sign-in method."
    default:
      return "An error occurred. Please try again."
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [firebaseUser, setFirebaseUser] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const [useFirebase, setUseFirebase] = useState(false)

  // Initialize auth state
  useEffect(() => {
    let unsubscribe: (() => void) | undefined

    async function initAuth() {
      // Only run in browser
      if (typeof window === "undefined") {
        setLoading(false)
        return
      }

      // Check if Firebase is configured
      const isFirebaseConfigured = checkFirebaseConfigured()

      if (isFirebaseConfigured) {
        try {
          // Dynamically import Firebase modules
          const { initializeApp, getApps, getApp } = await import("firebase/app")
          const { getAuth, onAuthStateChanged } = await import("firebase/auth")
          const { getFirestore, doc, getDoc, updateDoc, serverTimestamp } = await import("firebase/firestore")

          const firebaseConfig = {
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
            messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
            appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
          }

          const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
          const auth = getAuth(app)
          const db = getFirestore(app)

          setUseFirebase(true)

          unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
            if (fbUser) {
              setFirebaseUser(fbUser)

              try {
                const userRef = doc(db, "users", fbUser.uid)
                const userSnap = await getDoc(userRef)

                if (userSnap.exists()) {
                  const userProfile = userSnap.data()

                  // Sync email verification status
                  if (fbUser.emailVerified !== userProfile.emailVerified) {
                    await updateDoc(userRef, {
                      emailVerified: fbUser.emailVerified,
                      updatedAt: serverTimestamp(),
                    })
                  }

                  setUser({
                    id: fbUser.uid,
                    email: fbUser.email || userProfile.email,
                    name: userProfile.name,
                    phone: userProfile.phone,
                    role: userProfile.role,
                    emailVerified: fbUser.emailVerified,
                    profileCompleted: userProfile.profileCompleted,
                    location: userProfile.location,
                    avatar: userProfile.avatar,
                    bio: userProfile.bio,
                  })
                } else {
                  setUser({
                    id: fbUser.uid,
                    email: fbUser.email || "",
                    name: fbUser.displayName || "",
                    phone: "",
                    role: "farmer",
                    emailVerified: fbUser.emailVerified,
                    profileCompleted: false,
                  })
                }
              } catch (error) {
                console.error("Error fetching user profile:", error)
                setUser(null)
              }
            } else {
              setFirebaseUser(null)
              setUser(null)
            }
            setLoading(false)
          })

          return
        } catch (error) {
          console.error("Firebase initialization error:", error)
        }
      }

      // Fallback: Use localStorage for mock auth
      const stored = localStorage.getItem(AUTH_STORAGE_KEY)
      if (stored) {
        try {
          const parsedUser = JSON.parse(stored)
          setUser(parsedUser)
        } catch (e) {
          localStorage.removeItem(AUTH_STORAGE_KEY)
        }
      }
      setLoading(false)
    }

    initAuth()

    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [])

  // Persist user to localStorage when in mock mode
  useEffect(() => {
    if (typeof window === "undefined") return

    if (!useFirebase) {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    }
  }, [user, useFirebase])

  // Login with email and password
  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (useFirebase) {
      try {
        const { getAuth, signInWithEmailAndPassword } = await import("firebase/auth")
        const { getApps, getApp } = await import("firebase/app")
        const app = getApps()[0] || getApp()
        const auth = getAuth(app)
        await signInWithEmailAndPassword(auth, email, password)
        return { success: true }
      } catch (error: any) {
        return { success: false, error: getAuthErrorMessage(error.code || "unknown") }
      }
    }

    // Mock login fallback
    const mockUser = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (mockUser) {
      const authUser: AuthUser = {
        id: mockUser.id,
        email: mockUser.email,
        name: mockUser.name,
        phone: mockUser.phone,
        role: mockUser.role,
        emailVerified: true,
        profileCompleted: true,
        location: mockUser.location,
      }
      setUser(authUser)
      return { success: true }
    }

    return { success: false, error: "Invalid email or password" }
  }, [useFirebase])

  // Login with Google
  const loginWithGoogle = useCallback(async (): Promise<{ success: boolean; error?: string }> => {
    if (!useFirebase) {
      return { success: false, error: "Google sign-in requires Firebase configuration" }
    }

    try {
      const { getAuth, GoogleAuthProvider, signInWithPopup } = await import("firebase/auth")
      const { getApps, getApp } = await import("firebase/app")
      const { getFirestore, doc, getDoc, setDoc, serverTimestamp } = await import("firebase/firestore")

      const app = getApps()[0] || getApp()
      const auth = getAuth(app)
      const db = getFirestore(app)

      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      const fbUser = result.user

      // Check if user profile exists
      const userRef = doc(db, "users", fbUser.uid)
      const userSnap = await getDoc(userRef)

      if (!userSnap.exists()) {
        // Create new user profile
        await setDoc(userRef, {
          id: fbUser.uid,
          email: fbUser.email || "",
          name: fbUser.displayName || "",
          phone: fbUser.phoneNumber || "",
          role: "farmer",
          emailVerified: fbUser.emailVerified,
          profileCompleted: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        })

        // Send welcome email
        try {
          await fetch("/api/email/welcome", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: fbUser.email,
              name: fbUser.displayName,
            }),
          })
        } catch (e) {
          // Continue even if email fails
        }
      }

      return { success: true }
    } catch (error: any) {
      return { success: false, error: getAuthErrorMessage(error.code || "unknown") }
    }
  }, [useFirebase])

  // Signup with email and password
  const signup = useCallback(async (data: SignupData): Promise<{ success: boolean; error?: string }> => {
    if (useFirebase) {
      try {
        const { getAuth, createUserWithEmailAndPassword, sendEmailVerification } = await import("firebase/auth")
        const { getApps, getApp } = await import("firebase/app")
        const { getFirestore, doc, setDoc, serverTimestamp } = await import("firebase/firestore")

        const app = getApps()[0] || getApp()
        const auth = getAuth(app)
        const db = getFirestore(app)

        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password)
        const fbUser = userCredential.user

        // Send Firebase email verification
        await sendEmailVerification(fbUser)

        // Create user profile in Firestore
        const userRef = doc(db, "users", fbUser.uid)
        await setDoc(userRef, {
          id: fbUser.uid,
          email: data.email,
          name: data.name,
          phone: data.phone,
          role: data.role,
          emailVerified: false,
          profileCompleted: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        })

        // Send custom verification email via Nodemailer
        try {
          await fetch("/api/email/verification", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: data.email,
              name: data.name,
              userId: fbUser.uid,
            }),
          })
        } catch (e) {
          // Continue even if custom email fails
        }

        return { success: true }
      } catch (error: any) {
        return { success: false, error: getAuthErrorMessage(error.code || "unknown") }
      }
    }

    // Mock signup fallback
    const existingUser = mockUsers.find((u) => u.email.toLowerCase() === data.email.toLowerCase())
    if (existingUser) {
      return { success: false, error: "This email is already registered" }
    }

    const newUser: AuthUser = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: data.role,
      emailVerified: false,
      profileCompleted: false,
    }

    setUser(newUser)

    // Send confirmation email
    try {
      await fetch("/api/email/verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          name: data.name,
          userId: newUser.id,
        }),
      })
    } catch (e) {
      // Continue even if email fails
    }

    return { success: true }
  }, [useFirebase])

  // Logout
  const logout = useCallback(async () => {
    if (useFirebase) {
      try {
        const { getAuth, signOut } = await import("firebase/auth")
        const { getApps, getApp } = await import("firebase/app")
        const app = getApps()[0] || getApp()
        const auth = getAuth(app)
        await signOut(auth)
      } catch (error) {
        console.error("Error signing out:", error)
      }
    }

    setUser(null)
    setFirebaseUser(null)

    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_STORAGE_KEY)
      window.location.href = "/"
    }
  }, [useFirebase])

  // Update user profile
  const updateProfile = useCallback(async (data: Partial<AuthUser>) => {
    if (!user) return

    if (useFirebase) {
      try {
        const { getApps, getApp } = await import("firebase/app")
        const { getFirestore, doc, updateDoc, serverTimestamp } = await import("firebase/firestore")

        const app = getApps()[0] || getApp()
        const db = getFirestore(app)

        const userRef = doc(db, "users", user.id)
        await updateDoc(userRef, {
          ...data,
          profileCompleted: true,
          updatedAt: serverTimestamp(),
        })
      } catch (error) {
        console.error("Error updating profile:", error)
        throw error
      }
    }

    setUser((prev) => prev ? { ...prev, ...data, profileCompleted: true } : null)
  }, [user, useFirebase])

  // Resend verification email
  const resendVerificationEmail = useCallback(async (): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "No user signed in" }
    }

    if (user.emailVerified) {
      return { success: false, error: "Email is already verified" }
    }

    if (useFirebase && firebaseUser) {
      try {
        const { sendEmailVerification } = await import("firebase/auth")
        await sendEmailVerification(firebaseUser)
      } catch (error: any) {
        if (error.code === "auth/too-many-requests") {
          return { success: false, error: "Too many attempts. Please wait a few minutes." }
        }
      }
    }

    // Also send custom email via Nodemailer
    try {
      await fetch("/api/email/verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: user.name,
          userId: user.id,
          resend: true,
        }),
      })
      return { success: true }
    } catch (error) {
      return { success: false, error: "Failed to send verification email" }
    }
  }, [user, firebaseUser, useFirebase])

  // Check email verification status
  const checkEmailVerification = useCallback(async (): Promise<{ verified: boolean; error?: string }> => {
    if (!user) {
      return { verified: false, error: "No user signed in" }
    }

    if (useFirebase && firebaseUser) {
      try {
        const { reload } = await import("firebase/auth")
        await reload(firebaseUser)

        const isVerified = firebaseUser.emailVerified

        if (isVerified) {
          setUser((prev) => prev ? { ...prev, emailVerified: true } : null)

          try {
            const { getApps, getApp } = await import("firebase/app")
            const { getFirestore, doc, updateDoc, serverTimestamp } = await import("firebase/firestore")

            const app = getApps()[0] || getApp()
            const db = getFirestore(app)

            const userRef = doc(db, "users", firebaseUser.uid)
            await updateDoc(userRef, {
              emailVerified: true,
              updatedAt: serverTimestamp(),
            })

            // Send welcome email
            await fetch("/api/email/welcome", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: user.email,
                name: user.name,
              }),
            })
          } catch (e) {
            // Continue even if these fail
          }
        }

        return { verified: isVerified }
      } catch (error) {
        return { verified: false, error: "Failed to check verification status" }
      }
    }

    // Mock mode - check via API
    try {
      const response = await fetch(`/api/email/verify-status?userId=${user.id}`)
      const data = await response.json()

      if (data.verified) {
        setUser((prev) => prev ? { ...prev, emailVerified: true } : null)
      }

      return { verified: data.verified }
    } catch (error) {
      return { verified: false, error: "Failed to check verification status" }
    }
  }, [user, firebaseUser, useFirebase])

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        userRole: user?.role || null,
        profileCompleted: user?.profileCompleted || false,
        emailVerified: user?.emailVerified || false,
        loading,
        login,
        loginWithGoogle,
        signup,
        logout,
        updateProfile,
        resendVerificationEmail,
        checkEmailVerification,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function getDashboardUrl(role: string | null): string {
  switch (role) {
    case "provider":
      return "/dashboard/my-equipment"
    case "admin":
      return "/admin"
    case "farmer":
    default:
      return "/dashboard"
  }
}
