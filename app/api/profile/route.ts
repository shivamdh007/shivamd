import { NextRequest, NextResponse } from "next/server"

// In-memory store for profiles (in production, use Firestore/database)
const profileStore = new Map<string, any>()

// GET - Fetch user profile
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      )
    }

    // Check in-memory store first
    const profile = profileStore.get(userId)

    if (profile) {
      return NextResponse.json({ profile })
    }

    // If Firebase is configured, try to fetch from Firestore
    if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      try {
        const { initializeApp, getApps, cert } = await import("firebase-admin/app")
        const { getFirestore } = await import("firebase-admin/firestore")

        // Initialize admin SDK if not already
        if (getApps().length === 0) {
          initializeApp({
            credential: cert({
              projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
              clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
              privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            }),
          })
        }

        const db = getFirestore()
        const userDoc = await db.collection("users").doc(userId).get()

        if (userDoc.exists) {
          const userData = userDoc.data()
          return NextResponse.json({ profile: userData })
        }
      } catch (error) {
        console.error("Firestore fetch error:", error)
        // Fall through to return not found
      }
    }

    return NextResponse.json(
      { error: "Profile not found" },
      { status: 404 }
    )
  } catch (error) {
    console.error("Profile fetch error:", error)
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    )
  }
}

// PUT - Update user profile
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, ...profileData } = body

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      )
    }

    // Validate profile data
    const allowedFields = ["name", "phone", "location", "avatar", "bio", "profileCompleted"]
    const sanitizedData: Record<string, any> = {}

    for (const field of allowedFields) {
      if (profileData[field] !== undefined) {
        sanitizedData[field] = profileData[field]
      }
    }

    // Add timestamp
    sanitizedData.updatedAt = new Date().toISOString()

    // Update in-memory store
    const existingProfile = profileStore.get(userId) || {}
    const updatedProfile = { ...existingProfile, ...sanitizedData, id: userId }
    profileStore.set(userId, updatedProfile)

    // If Firebase is configured, update Firestore
    if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      try {
        const { initializeApp, getApps, cert } = await import("firebase-admin/app")
        const { getFirestore } = await import("firebase-admin/firestore")

        if (getApps().length === 0) {
          initializeApp({
            credential: cert({
              projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
              clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
              privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            }),
          })
        }

        const db = getFirestore()
        await db.collection("users").doc(userId).update({
          ...sanitizedData,
          updatedAt: new Date(),
        })
      } catch (error) {
        console.error("Firestore update error:", error)
        // Continue - local update succeeded
      }
    }

    return NextResponse.json({
      success: true,
      profile: updatedProfile,
    })
  } catch (error) {
    console.error("Profile update error:", error)
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    )
  }
}

// POST - Create user profile (used during signup)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, email, name, phone, role } = body

    if (!userId || !email) {
      return NextResponse.json(
        { error: "User ID and email are required" },
        { status: 400 }
      )
    }

    const newProfile = {
      id: userId,
      email,
      name: name || "",
      phone: phone || "",
      role: role || "farmer",
      emailVerified: false,
      profileCompleted: false,
      avatar: "",
      bio: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Store in memory
    profileStore.set(userId, newProfile)

    // If Firebase is configured, create in Firestore
    if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      try {
        const { initializeApp, getApps, cert } = await import("firebase-admin/app")
        const { getFirestore } = await import("firebase-admin/firestore")

        if (getApps().length === 0) {
          initializeApp({
            credential: cert({
              projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
              clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
              privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            }),
          })
        }

        const db = getFirestore()
        await db.collection("users").doc(userId).set({
          ...newProfile,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
      } catch (error) {
        console.error("Firestore create error:", error)
        // Continue - local creation succeeded
      }
    }

    return NextResponse.json({
      success: true,
      profile: newProfile,
    })
  } catch (error) {
    console.error("Profile create error:", error)
    return NextResponse.json(
      { error: "Failed to create profile" },
      { status: 500 }
    )
  }
}
