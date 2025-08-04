import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { verifyPassword } from "@/lib/auth"
import { generateOTP, createOTPSession } from "@/lib/otp"
import { sendOTPEmail } from "@/lib/email"

// POST /api/auth/signin
// Handles user sign-in, password verification, and MFA (OTP) if enabled
export async function POST(request: NextRequest) {
  try {
    // Parse email and password from request body
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Ensure database connection is available
    if (!sql) {
      console.error("SQL client not initialized")
      return NextResponse.json({ error: "Database connection error" }, { status: 500 })
    }

    // Look up user by email
    const users = await sql`
      SELECT id, email, password_hash, name, role, created_at, updated_at, mfa_enabled 
      FROM users 
      WHERE email = ${email}
    `

    // If user not found, return error
    if (users.length === 0) {
      console.log("No user found with email:", email)
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const user = users[0]

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password_hash)

    if (!isValidPassword) {
      console.log("Invalid password for user:", email)
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // If MFA is enabled, generate OTP and send email
    if (user.mfa_enabled) {
      // Generate OTP and create OTP session
      const otp = generateOTP()
      const otpSessionId = await createOTPSession(user.id, otp)

      // Log OTP to server console for development/testing
      console.log("OTP Code:", otp)

      // Send OTP email to user
      const emailResult = await sendOTPEmail(user.email, user.name || "User", otp)

      if (!emailResult.success) {
        console.error("Failed to send OTP email:", emailResult.message)
        return NextResponse.json({ error: "Failed to send verification code" }, { status: 500 })
      }

      // Respond with OTP session info (no OTP code sent to client)
      return NextResponse.json({
        requiresOTP: true,
        otpSessionId,
        message: "Verification code sent to your email",
        user: { id: user.id, email: user.email, role: user.role },
      })
    } else {
      // If MFA is not enabled, create session and log in user
      console.log("MFA disabled - proceeding with normal login...")
      const { createSession } = await import("@/lib/server-auth")
      await createSession(user.id)

      // Respond with success and user info
      return NextResponse.json({
        success: true,
        user: { id: user.id, email: user.email, role: user.role },
      })
    }
  } catch (error) {
    // Handle unexpected errors
    console.error("Sign in error:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
