import { NextRequest, NextResponse } from "next/server"
import { decodeVerificationToken } from "@/lib/email"

// Simple in-memory store for verified users (in production, use a database)
const verifiedUsers = new Set<string>()

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const token = searchParams.get("token")

    if (!token) {
      return NextResponse.redirect(new URL("/verify-email?error=missing-token", request.url))
    }

    const decoded = decodeVerificationToken(token)

    if (!decoded) {
      return NextResponse.redirect(new URL("/verify-email?error=invalid-token", request.url))
    }

    // Mark user as verified
    verifiedUsers.add(decoded.userId)

    // Try to update Firestore if configured
    try {
      const { isFirebaseConfigured } = await import("@/lib/firebase/config")
      if (isFirebaseConfigured()) {
        const { updateUserDocument } = await import("@/lib/firebase/firestore")
        await updateUserDocument(decoded.userId, { emailVerified: true })
      }
    } catch (error) {
      console.error("[Verify] Error updating Firestore:", error)
      // Continue anyway - the user clicked the link
    }

    // Redirect to success page
    return NextResponse.redirect(new URL("/verify-email?success=true", request.url))
  } catch (error: any) {
    console.error("[Verify API] Error:", error)
    return NextResponse.redirect(new URL("/verify-email?error=server-error", request.url))
  }
}

// API to check if a user is verified (for mock mode)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId } = body

    if (!userId) {
      return NextResponse.json(
        { verified: false, error: "Missing userId" },
        { status: 400 }
      )
    }

    const isVerified = verifiedUsers.has(userId)
    return NextResponse.json({ verified: isVerified })
  } catch (error: any) {
    return NextResponse.json(
      { verified: false, error: "Server error" },
      { status: 500 }
    )
  }
}
