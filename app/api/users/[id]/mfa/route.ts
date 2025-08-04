import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireAuth } from "@/lib/auth"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await requireAuth()
    const userId = Number.parseInt(params.id)
    const { mfaEnabled } = await request.json()

    // Users can only modify their own MFA settings, or admins can modify anyone's
    if (session.user.id !== userId && session.user.role !== "admin") {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    await sql`
      UPDATE users 
      SET mfa_enabled = ${mfaEnabled}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${userId}
    `

    return NextResponse.json({
      success: true,
      message: `Multi-factor authentication ${mfaEnabled ? "enabled" : "disabled"}`,
    })
  } catch (error) {
    console.error("MFA toggle error:", error)
    return NextResponse.json({ error: "Failed to update MFA settings" }, { status: 500 })
  }
}
