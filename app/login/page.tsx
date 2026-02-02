"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Leaf, Mail, Lock, LogIn, Shield, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useAuth, getDashboardUrl } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [loginType, setLoginType] = useState<"user" | "admin">("user")
  const [error, setError] = useState<string | null>(null)
  const [googleError, setGoogleError] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()
  const { login, loginWithGoogle, user, userRole, emailVerified, profileCompleted, resendVerificationEmail } = useAuth()

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (!profileCompleted) {
        router.push("/onboarding")
      } else {
        const dashboardUrl = getDashboardUrl(userRole)
        router.push(dashboardUrl)
      }
    }
  }, [user, userRole, profileCompleted, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const result = await login(email, password)
      
      if (result.success) {
        toast({
          title: "Success",
          description: loginType === "admin" ? "Admin logged in successfully" : "Logged in successfully",
        })
        // The useEffect will handle redirect
      } else {
        setError(result.error || "Failed to login")
        toast({
          title: "Error",
          description: result.error || "Failed to login",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      setError(error.message || "Failed to login")
      toast({
        title: "Error",
        description: error.message || "Failed to login",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    setGoogleError(null) // Declare setGoogleError variable
    
    try {
      const result = await loginWithGoogle()
      
      if (result.success) {
        toast({
          title: "Success",
          description: "Logged in with Google",
        })
        // Auth state listener will handle the redirect
      } else {
        setGoogleError(result.error || "Failed to sign in with Google") // Use setGoogleError
        toast({
          title: "Error",
          description: result.error || "Failed to sign in with Google",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      setGoogleError(error.message || "Failed to sign in with Google") // Use setGoogleError
      toast({
          title: "Error",
          description: error.message || "Failed to sign in with Google",
          variant: "destructive",
        })
    } finally {
      setIsLoading(false)
    }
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
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Sign in to your AgroRent account</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6 grid grid-cols-2 gap-3">
              {[
                { value: "user", label: "User Login", icon: Leaf },
                { value: "admin", label: "Admin Login", icon: Shield },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setLoginType(option.value as "user" | "admin")
                    setEmail("")
                    setPassword("")
                    setGoogleError(null) // Use setGoogleError
                  }}
                  className={`p-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                    loginType === option.value
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {option.icon === Shield ? <Shield className="w-4 h-4" /> : <Leaf className="w-4 h-4" />}
                  <span className="text-sm font-medium">{option.label}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder={loginType === "admin" ? "admin@agrorent.com" : "you@example.com"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {loginType === "admin" && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-sm">
                  <p className="text-blue-900 dark:text-blue-300">
                    <strong>Demo Admin Credentials:</strong>
                  </p>
                  <p className="text-blue-800 dark:text-blue-400 text-xs mt-1">Email: admin@agrorent.com</p>
                  <p className="text-blue-800 dark:text-blue-400 text-xs">Password: Admin@123456</p>
                </div>
              )}

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 flex gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                {isLoading ? (
                  "Signing in..."
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign In
                  </>
                )}
              </Button>
            </form>

            {loginType === "user" && (
              <>
                <div className="mt-6 space-y-4">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-card text-muted-foreground">Or continue with</span>
                    </div>
                  </div>

                  {googleError && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 flex gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-700 dark:text-red-300">{googleError}</p>
                    </div>
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>
                </div>

                <p className="text-center text-sm text-muted-foreground mt-6">
                  Don't have an account?{" "}
                  <Link href="/signup" className="text-primary hover:underline font-semibold">
                    Sign up
                  </Link>
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
