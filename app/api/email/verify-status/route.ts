import { NextRequest, NextResponse } from "next/server"

// Simple in-memory store for verified users (shared with verify route)
// In production, use a database
const verifiedUsers = new Set<string>()

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        { verified: false, error: "Missing userId" },
        { status: 400 }
      )
    }

    // Check if user is in our verified set
    const isVerified = verifiedUsers.has(userId)

    // Also try to check Firestore if configured
    if (!isVerified) {
      try {
        const { isFirebaseConfigured } = await import("@/lib/firebase/config")
        if (isFirebaseConfigured()) {
          const { getUserDocument } = await import("@/lib/firebase/firestore")
          const userDoc = await getUserDocument(userId)
          if (userDoc?.emailVerified) {
            verifiedUsers.add(userId)
            return NextResponse.json({ verified: true })
          }
        }
      } catch (error) {
        // Continue with local check
      }
    }

    return NextResponse.json({ verified: isVerified })
  } catch (error: any) {
    console.error("[Verify Status API] Error:", error)
    return NextResponse.json(
      { verified: false, error: "Server error" },
      { status: 500 }
    )
  }
}

// Allow marking a user as verified (for testing/admin purposes)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, verified } = body

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Missing userId" },
        { status: 400 }
      )
    }

    if (verified) {
      verifiedUsers.add(userId)
    } else {
      verifiedUsers.delete(userId)
    }

    return NextResponse.json({ success: true, verified: verifiedUsers.has(userId) })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    )
  }
}
