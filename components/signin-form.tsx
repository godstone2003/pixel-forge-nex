"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { OTPVerification } from "./otp-verification"

// SignInForm handles user login and OTP verification UI
export function SignInForm() {
  // State for form fields and UI
  const [email, setEmail] = useState("admin@pixelforge.com")
  const [password, setPassword] = useState("admin@123")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showOTP, setShowOTP] = useState(false)
  const [otpSessionId, setOtpSessionId] = useState("")
  const router = useRouter()

  // Handle form submission for login
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Send login request to API
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      // If login requires OTP, show OTP verification UI
      if (response.ok) {
        if (data.requiresOTP) {
          setOtpSessionId(data.otpSessionId)
          setShowOTP(true)
          setError("") // Clear any previous errors
        } else {
          // If login is successful, redirect to dashboard
          router.push("/dashboard")
          router.refresh()
        }
      } else {
        // Show error if login failed
        setError(data.error || "Sign in failed")
      }
    } catch (err) {
      // Handle network or unexpected errors
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  // Handler to go back to sign-in form from OTP UI
  const handleBackToSignIn = () => {
    setShowOTP(false)
    setOtpSessionId("")
    setError("")
  }

  // If OTP is required, show OTP verification component
  if (showOTP) {
    return <OTPVerification otpSessionId={otpSessionId} userEmail={email} onBack={handleBackToSignIn} />
  }

  // Render the sign-in form
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Show error alert if login fails */}
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Email input */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          {/* Password input */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Submit button */}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        {/* Info and test credentials */}
        <div className="mt-4 text-sm text-gray-600">
          <div className="p-3 bg-blue-50 rounded">
            <p className="font-medium text-blue-800 mb-2">🔐 Multi-Factor Authentication Enabled</p>
            <p className="text-blue-700 text-xs">
              After entering your password, you'll receive a verification code via email to complete the login process.
            </p>
          </div>

          <div className="mt-4">
            <p>
              <strong>Test Credentials:</strong>
            </p>
            <p>
              <strong>Admin:</strong> admin@pixelforge.com / admin@123
            </p>
            <p>
              <strong>Project Lead:</strong> john.lead@pixelforge.com / lead123
            </p>
            <p>
              <strong>Developer:</strong> alice.dev@pixelforge.com / dev123
            </p>
            {/* Note about using real email for OTP */}
            <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded">
              <p className="text-yellow-800 text-xs">
                <strong>📧 Note:</strong> For OTP verification, use a real email address that you can access. 
                The test emails above may not receive OTP codes.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
