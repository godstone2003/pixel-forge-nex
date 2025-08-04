import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"

export async function GET() {
  try {
    await requireRole(["admin", "project_lead", "developer"])

    if (!sql) {
      return NextResponse.json({ error: "Database connection error" }, { status: 500 })
    }

    const projects = await sql`
      SELECT p.*, u.name as project_lead_name 
      FROM projects p
      LEFT JOIN users u ON p.project_lead_id = u.id
      ORDER BY p.created_at DESC
    `

    return NextResponse.json(projects)
  } catch (error) {
    console.error("Projects GET error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireRole(["admin"])
    const { name, description, deadline, project_lead_id } = await request.json()

    if (!sql) {
      return NextResponse.json({ error: "Database connection error" }, { status: 500 })
    }

    const result = await sql`
      INSERT INTO projects (name, description, deadline, project_lead_id, created_by)
      VALUES (${name}, ${description}, ${deadline}, ${project_lead_id}, ${session.user.id})
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Projects POST error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
