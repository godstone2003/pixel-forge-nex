import { sql } from "./db"
import { randomBytes } from "crypto"

export function generateOTP(): string {
  // Generate a 6-digit OTP
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function createOTPSession(userId: number, otp: string): Promise<string> {
  const sessionId = randomBytes(32).toString("hex")
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

  await sql`
    INSERT INTO otp_sessions (id, user_id, otp_code, expires_at, verified)
    VALUES (${sessionId}, ${userId}, ${otp}, ${expiresAt}, false)
  `

  return sessionId
}

export async function verifyOTP(sessionId: string, otp: string): Promise<{ success: boolean; userId?: number }> {
  try {
    const sessions = await sql`
      SELECT * FROM otp_sessions 
      WHERE id = ${sessionId} 
      AND otp_code = ${otp} 
      AND expires_at > NOW() 
      AND verified = false
    `

    if (sessions.length === 0) {
      return { success: false }
    }

    const session = sessions[0]

    // Mark as verified
    await sql`
      UPDATE otp_sessions 
      SET verified = true, verified_at = NOW()
      WHERE id = ${sessionId}
    `

    return { success: true, userId: session.user_id }
  } catch (error) {
    console.error("OTP verification error:", error)
    return { success: false }
  }
}

export async function cleanupExpiredOTPs(): Promise<void> {
  try {
    await sql`DELETE FROM otp_sessions WHERE expires_at < NOW()`
  } catch (error) {
    console.error("OTP cleanup error:", error)
  }
}
