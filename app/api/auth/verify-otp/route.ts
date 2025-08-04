import { type NextRequest, NextResponse } from "next/server"
import { verifyOTP, cleanupExpiredOTPs } from "@/lib/otp"
import { createSession } from "@/lib/server-auth"

export async function POST(request: NextRequest) {
  try {
    //console.log("=== OTP VERIFICATION API ===")

    const { otpSessionId, otp } = await request.json()

    if (!otpSessionId || !otp) {
      return NextResponse.json({ error: "OTP session ID and code are required" }, { status: 400 })
    }

    //console.log("Verifying OTP for session:", otpSessionId.substring(0, 10) + "...")
    //console.log("OTP code:", otp)

    // Clean up expired OTPs first
    await cleanupExpiredOTPs()

    // Verify the OTP
    const result = await verifyOTP(otpSessionId, otp)

    if (!result.success) {
      console.log("OTP verification failed")
      return NextResponse.json({ error: "Invalid or expired verification code" }, { status: 401 })
    }

    //console.log("OTP verified successfully for user:", result.userId)

    // Create the actual session
    await createSession(result.userId!)

    return NextResponse.json({
      success: true,
      message: "Login successful",
    })
  } catch (error) {
    console.error("OTP verification error:", error)
    return NextResponse.json(
      {
        error: "Verification failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
