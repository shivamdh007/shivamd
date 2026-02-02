"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Mail, X, Loader2, RefreshCw } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

export function EmailVerificationBanner() {
  const { user, emailVerified, resendVerificationEmail, checkEmailVerification } = useAuth()
  const { toast } = useToast()
  const [isResending, setIsResending] = useState(false)
  const [isChecking, setIsChecking] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // Periodically check verification status every 30 seconds
  useEffect(() => {
    if (!user || emailVerified || dismissed) return

    const interval = setInterval(async () => {
      const result = await checkEmailVerification()
      if (result.verified) {
        toast({
          title: "Email Verified!",
          description: "Your email has been verified successfully.",
        })
      }
    }, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [user, emailVerified, dismissed, checkEmailVerification, toast])

  // Don't show if user is verified, not logged in, or banner dismissed
  if (!user || emailVerified || dismissed) {
    return null
  }

  const handleResend = async () => {
    setIsResending(true)
    try {
      const result = await resendVerificationEmail()
      if (result.success) {
        toast({
          title: "Verification Email Sent",
          description: "Please check your inbox and spam folder.",
        })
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

  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 dark:bg-amber-800/50 rounded-full p-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
                Email not verified
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-400">
                Please verify your email to access all features. Check your inbox for the verification link.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                setIsChecking(true)
                const result = await checkEmailVerification()
                setIsChecking(false)
                if (result.verified) {
                  toast({
                    title: "Email Verified!",
                    description: "Your email has been verified successfully.",
                  })
                } else {
                  toast({
                    title: "Not Yet Verified",
                    description: "Please click the link in your verification email.",
                    variant: "destructive",
                  })
                }
              }}
              disabled={isChecking}
              className="border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-800/50"
            >
              {isChecking ? (
                <>
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Check Status
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleResend}
              disabled={isResending}
              className="border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-800/50"
            >
              {isResending ? (
                <>
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="w-3 h-3 mr-1" />
                  Resend
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDismissed(true)}
              className="h-8 w-8 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-800/50"
            >
              <X className="w-4 h-4" />
              <span className="sr-only">Dismiss</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
