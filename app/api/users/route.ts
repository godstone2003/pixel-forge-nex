import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole} from "@/lib/server-auth"
import { hashPassword } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    await requireRole(["admin", "project_lead"])

    if (!sql) {
      return NextResponse.json({ error: "Database connection error" }, { status: 500 })
    }

    const { searchParams } = new URL(request.url)
    const role = searchParams.get("role")

    let users
    if (role) {
      users = await sql`
        SELECT id, name, email, role, created_at 
        FROM users 
        WHERE role = ${role}
        ORDER BY name
      `
    } else {
      users = await sql`
        SELECT id, name, email, role, created_at 
        FROM users 
        ORDER BY name
      `
    }

    return NextResponse.json(users)
  } catch (error) {
    console.error("Users GET error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireRole(["admin"])
    const { name, email, password, role } = await request.json()

    if (!sql) {
      return NextResponse.json({ error: "Database connection error" }, { status: 500 })
    }

    const passwordHash = await hashPassword(password)

    const result = await sql`
      INSERT INTO users (name, email, password_hash, role)
      VALUES (${name}, ${email}, ${passwordHash}, ${role})
      RETURNING id, name, email, role, created_at
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Users POST error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
