"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface OTPVerificationProps {
  otpSessionId: string
  userEmail: string
  onBack: () => void
}

export function OTPVerification({ otpSessionId, userEmail, onBack }: OTPVerificationProps) {
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [currentSessionId, setCurrentSessionId] = useState(otpSessionId)
  const router = useRouter()

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (otp.length !== 6) {
      setError("Please enter a 6-digit verification code")
      setLoading(false)
      return
    }

    try {
      console.log("Verifying OTP:", otp)
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          otpSessionId: currentSessionId,
          otp: otp.trim(),
        }),
      })

      const data = await response.json()
      console.log("OTP verification response:", data)

      if (response.ok) {
        console.log("OTP verified successfully, redirecting...")
        router.push("/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Invalid verification code")
      }
    } catch (err) {
      console.error("OTP verification error:", err)
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setResendLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otpSessionId: currentSessionId }),
      })

      const data = await response.json()

      if (response.ok) {
        setCurrentSessionId(data.otpSessionId)
        setCountdown(60) // 60 second cooldown
        setError("")
        // Show success message briefly
        setError("New verification code sent!")
        setTimeout(() => setError(""), 3000)
      } else {
        setError(data.error || "Failed to resend code")
      }
    } catch (err) {
      setError("Failed to resend code. Please try again.")
    } finally {
      setResendLoading(false)
    }
  }

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6) // Only digits, max 6
    setOtp(value)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Email Verification</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">We've sent a 6-digit verification code to:</p>
            <p className="font-medium text-blue-600">{userEmail}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant={error.includes("sent") ? "default" : "destructive"}>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="otp">Verification Code</Label>
              <Input
                id="otp"
                type="text"
                value={otp}
                onChange={handleOtpChange}
                placeholder="Enter 6-digit code"
                className="text-center text-2xl font-mono tracking-widest"
                maxLength={6}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading || otp.length !== 6}>
              {loading ? "Verifying..." : "Verify Code"}
            </Button>
          </form>

          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              className="w-full bg-transparent"
              onClick={handleResend}
              disabled={resendLoading || countdown > 0}
            >
              {resendLoading ? "Sending..." : countdown > 0 ? `Resend code in ${countdown}s` : "Resend Code"}
            </Button>

            <Button type="button" variant="ghost" className="w-full" onClick={onBack}>
              Back to Sign In
            </Button>
          </div>

          <div className="text-xs text-gray-500 text-center">
            <p>The verification code will expire in 10 minutes.</p>
            <p>Check your spam folder if you don't see the email.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
