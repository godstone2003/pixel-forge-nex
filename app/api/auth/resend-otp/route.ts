import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { generateOTP, createOTPSession } from "@/lib/otp"
import { sendEmail, generateOTPEmailHTML } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    //console.log("=== RESEND OTP API ===")

    const { otpSessionId } = await request.json()

    if (!otpSessionId) {
      return NextResponse.json({ error: "OTP session ID is required" }, { status: 400 })
    }

    // Get the original session to find the user
    const sessions = await sql`
      SELECT os.*, u.email, u.name 
      FROM otp_sessions os
      JOIN users u ON os.user_id = u.id
      WHERE os.id = ${otpSessionId}
      ORDER BY os.created_at DESC
      LIMIT 1
    `

    if (sessions.length === 0) {
      return NextResponse.json({ error: "Invalid session" }, { status: 400 })
    }

    const session = sessions[0]
    //console.log("Resending OTP for user:", session.email)

    // Generate new OTP and create new session
    const otp = generateOTP()
    const newOtpSessionId = await createOTPSession(session.user_id, otp)

    // Invalidate old session
    await sql`
      UPDATE otp_sessions 
      SET verified = true 
      WHERE id = ${otpSessionId}
    `

    // Send new OTP email
    const emailSent = await sendEmail({
      to: session.email,
      subject: "PixelForge Nexus - New Verification Code",
      html: generateOTPEmailHTML(otp, session.name),
    })

    if (!emailSent) {
      return NextResponse.json({ error: "Failed to send verification code" }, { status: 500 })
    }

    console.log("New OTP sent successfully")

    return NextResponse.json({
      success: true,
      otpSessionId: newOtpSessionId,
      message: "New verification code sent to your email",
    })
  } catch (error) {
    console.error("Resend OTP error:", error)
    return NextResponse.json(
      {
        error: "Failed to resend code",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
