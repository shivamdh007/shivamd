import { NextRequest, NextResponse } from "next/server"
import { sendVerificationEmail, isEmailConfigured } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, userId, resend } = body

    if (!email || !name || !userId) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      )
    }

    if (!isEmailConfigured()) {
      // Return success but indicate email wasn't sent (for development)
      console.log("[Email] SMTP not configured. Would have sent verification email to:", email)
      return NextResponse.json({
        success: true,
        message: "Email configuration not found. Verification email not sent.",
        devMode: true,
      })
    }

    const result = await sendVerificationEmail(email, name, userId)

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: resend ? "Verification email resent successfully" : "Verification email sent successfully",
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error("[Email API] Error sending verification email:", error)
    return NextResponse.json(
      { success: false, error: "Failed to send verification email" },
      { status: 500 }
    )
  }
}
