import nodemailer from "nodemailer"

// Email configuration from environment variables
const smtpConfig = {
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
}

const fromEmail = process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER
const fromName = process.env.SMTP_FROM_NAME || "AgroRent"

// Check if email is configured
export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASSWORD
  )
}

// Create reusable transporter
function createTransporter() {
  if (!isEmailConfigured()) {
    throw new Error("Email is not configured. Please set SMTP environment variables.")
  }
  return nodemailer.createTransport(smtpConfig)
}

// Generate verification token (simple implementation)
export function generateVerificationToken(userId: string): string {
  const timestamp = Date.now()
  const token = Buffer.from(`${userId}:${timestamp}`).toString("base64")
  return token
}

// Decode verification token
export function decodeVerificationToken(token: string): { userId: string; timestamp: number } | null {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8")
    const [userId, timestampStr] = decoded.split(":")
    const timestamp = parseInt(timestampStr)
    
    // Token expires after 24 hours
    if (Date.now() - timestamp > 24 * 60 * 60 * 1000) {
      return null
    }
    
    return { userId, timestamp }
  } catch {
    return null
  }
}

// Email templates
function getVerificationEmailHtml(name: string, verificationUrl: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email - AgroRent</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f4f4f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <tr>
      <td style="background-color: #ffffff; border-radius: 12px; padding: 40px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <!-- Logo -->
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="text-align: center; padding-bottom: 30px;">
              <div style="display: inline-flex; align-items: center; gap: 8px;">
                <span style="font-size: 32px;">🌱</span>
                <span style="font-size: 24px; font-weight: 700; color: #16a34a;">AgroRent</span>
              </div>
            </td>
          </tr>
        </table>
        
        <!-- Content -->
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding-bottom: 20px;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #18181b; text-align: center;">
                Verify Your Email Address
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 30px;">
              <p style="margin: 0; font-size: 16px; color: #52525b; line-height: 1.6; text-align: center;">
                Hi ${name},<br><br>
                Thank you for signing up for AgroRent! Please verify your email address by clicking the button below.
              </p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; padding-bottom: 30px;">
              <a href="${verificationUrl}" 
                 style="display: inline-block; background-color: #16a34a; color: #ffffff; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 32px; border-radius: 8px;">
                Verify Email Address
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 20px;">
              <p style="margin: 0; font-size: 14px; color: #71717a; line-height: 1.6; text-align: center;">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p style="margin: 10px 0 0 0; font-size: 12px; color: #16a34a; word-break: break-all; text-align: center;">
                ${verificationUrl}
              </p>
            </td>
          </tr>
          <tr>
            <td style="border-top: 1px solid #e4e4e7; padding-top: 20px;">
              <p style="margin: 0; font-size: 12px; color: #a1a1aa; text-align: center;">
                This link will expire in 24 hours. If you didn't create an account with AgroRent, you can safely ignore this email.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding-top: 20px; text-align: center;">
        <p style="margin: 0; font-size: 12px; color: #a1a1aa;">
          &copy; ${new Date().getFullYear()} AgroRent. All rights reserved.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}

function getWelcomeEmailHtml(name: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to AgroRent</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f4f4f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <tr>
      <td style="background-color: #ffffff; border-radius: 12px; padding: 40px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <!-- Logo -->
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="text-align: center; padding-bottom: 30px;">
              <div style="display: inline-flex; align-items: center; gap: 8px;">
                <span style="font-size: 32px;">🌱</span>
                <span style="font-size: 24px; font-weight: 700; color: #16a34a;">AgroRent</span>
              </div>
            </td>
          </tr>
        </table>
        
        <!-- Content -->
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding-bottom: 20px;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #18181b; text-align: center;">
                Welcome to AgroRent! 🎉
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 30px;">
              <p style="margin: 0; font-size: 16px; color: #52525b; line-height: 1.6; text-align: center;">
                Hi ${name},<br><br>
                Your email has been verified and your account is now active! We're excited to have you as part of the AgroRent community.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f0fdf4; border-radius: 8px; padding: 24px; margin-bottom: 30px;">
              <h2 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 600; color: #166534;">
                What you can do with AgroRent:
              </h2>
              <ul style="margin: 0; padding-left: 20px; color: #166534; line-height: 1.8;">
                <li>Browse and rent agricultural equipment</li>
                <li>List your own equipment for rent</li>
                <li>Connect with farmers and providers in your area</li>
                <li>Track your bookings and transactions</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; padding: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://agrorent.vercel.app'}/dashboard" 
                 style="display: inline-block; background-color: #16a34a; color: #ffffff; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 32px; border-radius: 8px;">
                Go to Dashboard
              </a>
            </td>
          </tr>
          <tr>
            <td style="border-top: 1px solid #e4e4e7; padding-top: 20px;">
              <p style="margin: 0; font-size: 14px; color: #71717a; text-align: center;">
                If you have any questions, feel free to reply to this email or contact our support team.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding-top: 20px; text-align: center;">
        <p style="margin: 0; font-size: 12px; color: #a1a1aa;">
          &copy; ${new Date().getFullYear()} AgroRent. All rights reserved.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}

// Send verification email
export async function sendVerificationEmail(
  email: string,
  name: string,
  userId: string
): Promise<{ success: boolean; error?: string }> {
  if (!isEmailConfigured()) {
    return { success: false, error: "Email is not configured" }
  }

  try {
    const transporter = createTransporter()
    const token = generateVerificationToken(userId)
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://agrorent.vercel.app"
    const verificationUrl = `${baseUrl}/api/email/verify?token=${encodeURIComponent(token)}`

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: email,
      subject: "Verify your AgroRent account",
      html: getVerificationEmailHtml(name, verificationUrl),
      text: `Hi ${name},\n\nPlease verify your email by visiting: ${verificationUrl}\n\nThis link will expire in 24 hours.\n\nThank you,\nThe AgroRent Team`,
    })

    return { success: true }
  } catch (error: any) {
    console.error("Failed to send verification email:", error)
    return { success: false, error: error.message || "Failed to send email" }
  }
}

// Send welcome email
export async function sendWelcomeEmail(
  email: string,
  name: string
): Promise<{ success: boolean; error?: string }> {
  if (!isEmailConfigured()) {
    return { success: false, error: "Email is not configured" }
  }

  try {
    const transporter = createTransporter()

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: email,
      subject: "Welcome to AgroRent! 🎉",
      html: getWelcomeEmailHtml(name),
      text: `Hi ${name},\n\nWelcome to AgroRent! Your email has been verified and your account is now active.\n\nVisit your dashboard: ${process.env.NEXT_PUBLIC_APP_URL || 'https://agrorent.vercel.app'}/dashboard\n\nThank you for joining us!\n\nThe AgroRent Team`,
    })

    return { success: true }
  } catch (error: any) {
    console.error("Failed to send welcome email:", error)
    return { success: false, error: error.message || "Failed to send email" }
  }
}
