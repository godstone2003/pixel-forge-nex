import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireRole(["admin"])
    const userId = Number.parseInt(params.id)

    if (!userId || isNaN(userId)) {
      return NextResponse.json({ error: "Invalid user ID" }, { status: 400 })
    }

    // Prevent admin from deleting themselves (optional safety)
    // const session = await requireRole(["admin"])
    // if (session.user.id === userId) {
    //   return NextResponse.json({ error: "You cannot delete your own account." }, { status: 403 })
    // }

    // Check if user exists
    const users = await sql`SELECT id, role FROM users WHERE id = ${userId}`
    if (users.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Only allow deleting users or leads
    if (!["user", "developer", "project_lead", "lead"].includes(users[0].role)) {
      return NextResponse.json({ error: "Cannot delete this type of user" }, { status: 403 })
    }

    await sql`DELETE FROM users WHERE id = ${userId}`

    return NextResponse.json({ success: true, message: "User deleted successfully" })
  } catch (error) {
    console.error("Delete user error:", error)
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 })
  }
} 