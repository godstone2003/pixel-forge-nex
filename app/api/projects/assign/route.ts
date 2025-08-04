import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"

export async function POST(request: NextRequest) {
  try {
    const session = await requireRole(["project_lead"])
    const { projectId, developerId } = await request.json()

    // Verify the project belongs to this project lead
    const projects = await sql`
      SELECT id FROM projects 
      WHERE id = ${projectId} AND project_lead_id = ${session.user.id}
    `

    if (projects.length === 0) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 })
    }

    // Insert assignment
    await sql`
      INSERT INTO project_assignments (project_id, user_id, assigned_by)
      VALUES (${projectId}, ${developerId}, ${session.user.id})
      ON CONFLICT (project_id, user_id) DO NOTHING
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
