"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Mail, CheckCircle, Loader2, RefreshCw, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useAuth, getDashboardUrl } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

export default function VerifyEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const { user, emailVerified, resendVerificationEmail, firebaseUser, checkEmailVerification } = useAuth()
  const [isResending, setIsResending] = useState(false)
  const [isChecking, setIsChecking] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [verificationSuccess, setVerificationSuccess] = useState(false)
  const [verificationError, setVerificationError] = useState<string | null>(null)

  // Handle URL parameters from email verification link
  useEffect(() => {
    const success = searchParams.get("success")
    const error = searchParams.get("error")

    if (success === "true") {
      setVerificationSuccess(true)
      toast({
        title: "Email Verified!",
        description: "Your email has been verified successfully.",
      })
      // Redirect after showing success
      setTimeout(() => {
        const dashboardUrl = user ? getDashboardUrl(user.role) : "/dashboard"
        router.push(dashboardUrl)
      }, 2000)
    }

    if (error) {
      switch (error) {
        case "missing-token":
          setVerificationError("Verification link is invalid.")
          break
        case "invalid-token":
          setVerificationError("Verification link has expired or is invalid. Please request a new one.")
          break
        case "server-error":
          setVerificationError("Server error occurred. Please try again.")
          break
        default:
          setVerificationError("Verification failed. Please try again.")
      }
    }
  }, [searchParams, toast, router, user])

  // Redirect if verified
  useEffect(() => {
    if (user && emailVerified) {
      const dashboardUrl = getDashboardUrl(user.role)
      router.push(dashboardUrl)
    }
  }, [user, emailVerified, router])

  // Redirect if not logged in
  useEffect(() => {
    if (!user && !firebaseUser) {
      router.push("/login")
    }
  }, [user, firebaseUser, router])

  // Cooldown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCooldown])

  const handleResend = async () => {
    if (resendCooldown > 0) return

    setIsResending(true)
    try {
      const result = await resendVerificationEmail()
      if (result.success) {
        toast({
          title: "Email Sent!",
          description: "A new verification email has been sent to your inbox.",
        })
        setResendCooldown(60) // 60 second cooldown
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to send verification email",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send verification email",
        variant: "destructive",
      })
    } finally {
      setIsResending(false)
    }
  }

  const handleRefresh = async () => {
    setIsChecking(true)
    try {
      const result = await checkEmailVerification()
      
      if (result.verified) {
        toast({
          title: "Email Verified!",
          description: "Your email has been verified successfully. Redirecting...",
        })
        // Redirect after a short delay
        setTimeout(() => {
          const dashboardUrl = user ? getDashboardUrl(user.role) : "/dashboard"
          router.push(dashboardUrl)
        }, 1500)
      } else {
        toast({
          title: "Not Yet Verified",
          description: "Your email hasn't been verified yet. Please check your inbox and click the verification link.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to check verification status. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsChecking(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center px-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">AgroRent</span>
        </div>

        <Card className="border-border">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center mb-4">
              <div className={`rounded-full p-4 ${verificationSuccess ? "bg-green-100 dark:bg-green-900/20" : verificationError ? "bg-red-100 dark:bg-red-900/20" : "bg-primary/10"}`}>
                {verificationSuccess ? (
                  <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                ) : verificationError ? (
                  <AlertCircle className="w-12 h-12 text-red-600 dark:text-red-400" />
                ) : (
                  <Mail className="w-12 h-12 text-primary" />
                )}
              </div>
            </div>
            <CardTitle className="text-2xl">
              {verificationSuccess ? "Email Verified!" : verificationError ? "Verification Failed" : "Verify Your Email"}
            </CardTitle>
            <CardDescription>
              {verificationSuccess ? (
                "Your email has been verified successfully. Redirecting to dashboard..."
              ) : verificationError ? (
                verificationError
              ) : (
                <>We sent a verification email to <strong>{user.email}</strong></>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Check your email inbox for the verification link
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Click the link to verify your email address
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Return here and click refresh to continue
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <Button onClick={handleRefresh} disabled={isChecking} className="w-full">
                {isChecking ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    I've Verified My Email
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleResend}
                disabled={isResending || resendCooldown > 0}
                className="w-full"
              >
                {isResending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : resendCooldown > 0 ? (
                  `Resend in ${resendCooldown}s`
                ) : (
                  <>
                    <Mail className="w-4 h-4 mr-2" />
                    Resend Verification Email
                  </>
                )}
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">
                Didn't receive the email? Check your spam folder.
              </p>
              <Link href="/login" className="text-sm text-primary hover:underline">
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
