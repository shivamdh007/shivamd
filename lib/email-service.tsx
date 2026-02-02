export async function sendConfirmationEmail(
  email: string,
  name: string,
  role: "farmer" | "provider",
  phone: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.warn("[v0] RESEND_API_KEY not set, email will not be sent")
      return { success: true } // Don't fail signup if no API key
    }

    // Use Resend's default domain - no verification needed
    const fromEmail = "onboarding@resend.dev"

    const emailContent = generateEmailContent(name, role, phone)

    console.log("[v0] Sending email to:", email, "from:", fromEmail)

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: email,
        subject: emailContent.subject,
        html: emailContent.html,
      }),
    })

    const responseData = await response.json()

    if (!response.ok) {
      console.error("[v0] Email API error:", responseData)
      // Don't fail signup if email fails - it's not critical
      return { success: true }
    }

    console.log("[v0] Email sent successfully:", responseData)
    return { success: true }
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    // Don't fail signup if email fails
    return { success: true }
  }
}

function generateEmailContent(
  name: string,
  role: "farmer" | "provider",
  phone: string,
): { subject: string; html: string } {
  const roleTitle = role === "farmer" ? "Farmer" : "Equipment Provider"
  const welcomeMessage =
    role === "farmer"
      ? "You can now browse and book agricultural equipment from verified providers in your area."
      : "You can now list your equipment and connect with farmers looking to rent."

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2d5016 0%, #1a8917 100%); color: white; padding: 30px; text-align: center; border-radius: 8px; margin-bottom: 30px; }
          .content { background: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
          .details { background: white; padding: 15px; border-left: 4px solid #2d5016; margin: 15px 0; }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
          .button { display: inline-block; background: #2d5016; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to AgroRent, ${name}!</h1>
            <p>Your ${roleTitle} account has been created successfully</p>
          </div>

          <div class="content">
            <h2>Account Details</h2>
            <div class="details">
              <p><strong>Email:</strong> ${name}</p>
              <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
              <p><strong>Role:</strong> ${roleTitle}</p>
            </div>

            <h2>Getting Started</h2>
            <p>${welcomeMessage}</p>

            ${
              role === "farmer"
                ? `
              <h3>As a Farmer, you can:</h3>
              <ul>
                <li>Browse available equipment from verified providers</li>
                <li>View equipment details, pricing, and availability</li>
                <li>Book equipment for your agricultural needs</li>
                <li>Track your bookings and rental history</li>
                <li>Rate and review equipment and providers</li>
              </ul>
            `
                : `
              <h3>As an Equipment Provider, you can:</h3>
              <ul>
                <li>Add your agricultural equipment to your profile</li>
                <li>Set pricing and availability for each item</li>
                <li>Receive booking requests from farmers</li>
                <li>Manage your equipment and bookings</li>
                <li>Build your reputation through ratings and reviews</li>
              </ul>
            `
            }

            <a href="https://agrorent.vercel.app/dashboard" class="button">Go to Dashboard</a>
          </div>

          <div class="footer">
            <p>AgroRent - Connecting Farmers with Equipment Providers</p>
            <p>© 2026 AgroRent. All rights reserved.</p>
            <p>If you did not create this account, please ignore this email.</p>
          </div>
        </div>
      </body>
    </html>
  `

  return {
    subject: `Welcome to AgroRent, ${name}! Your ${roleTitle} Account is Ready`,
    html,
  }
}
