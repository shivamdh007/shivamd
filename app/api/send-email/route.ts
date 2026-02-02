import { NextRequest, NextResponse } from "next/server"
import { sendConfirmationEmail } from "@/lib/email-service"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { email, name, role, phone } = body

    // Validate required fields
    if (!email || !name || !role) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      )
    }

    console.log("[v0] API: Sending confirmation email to:", email)

    // Send the confirmation email
    const result = await sendConfirmationEmail({
      email,
      name,
      role: role as "farmer" | "provider",
      phone,
    })

    if (result.success) {
      console.log("[v0] API: Email sent successfully")
      return NextResponse.json({
        success: true,
        message: "Confirmation email sent successfully",
      })
    } else {
      console.error("[v0] API: Email sending failed:", result.error)
      return NextResponse.json(
        {
          success: false,
          error: result.error || "Failed to send email",
        },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error("[v0] API: Error in send-email route:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 }
    )
  }
}
