import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await requireRole(["admin", "project_lead", "developer"])
    const projectId = Number.parseInt(params.id)

    // Check if user has access to this project
    let project
    if (session.user.role === "admin") {
      const projects = await sql`
        SELECT p.*, u.name as project_lead_name 
        FROM projects p
        LEFT JOIN users u ON p.project_lead_id = u.id
        WHERE p.id = ${projectId}
      `
      project = projects[0]
    } else if (session.user.role === "project_lead") {
      const projects = await sql`
        SELECT p.*, u.name as project_lead_name 
        FROM projects p
        LEFT JOIN users u ON p.project_lead_id = u.id
        WHERE p.id = ${projectId} AND p.project_lead_id = ${session.user.id}
      `
      project = projects[0]
    } else {
      const projects = await sql`
        SELECT p.*, u.name as project_lead_name 
        FROM projects p
        LEFT JOIN users u ON p.project_lead_id = u.id
        JOIN project_assignments pa ON p.id = pa.project_id
        WHERE p.id = ${projectId} AND pa.user_id = ${session.user.id}
      `
      project = projects[0]
    }

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 })
    }

    // Get assigned developers
    const assignments = await sql`
      SELECT u.name, u.email
      FROM project_assignments pa
      JOIN users u ON pa.user_id = u.id
      WHERE pa.project_id = ${projectId}
    `

    // Get documents
    const documents = await sql`
      SELECT d.*, u.name as uploaded_by_name
      FROM documents d
      JOIN users u ON d.uploaded_by = u.id
      WHERE d.project_id = ${projectId}
      ORDER BY d.uploaded_at DESC
    `

    return NextResponse.json({
      ...project,
      assigned_developers: assignments,
      documents,
    })
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireRole(["admin"])
    const projectId = Number.parseInt(params.id)
    const { status } = await request.json()

    const result = await sql`
      UPDATE projects 
      SET status = ${status}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${projectId}
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireRole(["admin"])
    const projectId = Number.parseInt(params.id)

    if (!projectId || isNaN(projectId)) {
      return NextResponse.json({ error: "Invalid project ID" }, { status: 400 })
    }

    // Check if project exists
    const projects = await sql`SELECT id FROM projects WHERE id = ${projectId}`
    if (projects.length === 0) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 })
    }

    // Optionally: delete related assignments and documents first (to maintain referential integrity)
    await sql`DELETE FROM project_assignments WHERE project_id = ${projectId}`
    await sql`DELETE FROM documents WHERE project_id = ${projectId}`

    // Delete the project
    await sql`DELETE FROM projects WHERE id = ${projectId}`

    return NextResponse.json({ success: true, message: "Project deleted successfully" })
  } catch (error) {
    console.error("Delete project error:", error)
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 })
  }
}
