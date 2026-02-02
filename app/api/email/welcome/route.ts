import { NextRequest, NextResponse } from "next/server"
import { sendWelcomeEmail, isEmailConfigured } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name } = body

    if (!email || !name) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      )
    }

    if (!isEmailConfigured()) {
      // Return success but indicate email wasn't sent (for development)
      console.log("[Email] SMTP not configured. Would have sent welcome email to:", email)
      return NextResponse.json({
        success: true,
        message: "Email configuration not found. Welcome email not sent.",
        devMode: true,
      })
    }

    const result = await sendWelcomeEmail(email, name)

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Welcome email sent successfully",
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error("[Email API] Error sending welcome email:", error)
    return NextResponse.json(
      { success: false, error: "Failed to send welcome email" },
      { status: 500 }
    )
  }
}
