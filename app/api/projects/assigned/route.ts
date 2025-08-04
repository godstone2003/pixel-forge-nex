import { NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"

export async function GET() {
  try {
    //console.log("=== ASSIGNED PROJECTS API DEBUG ===")
    const session = await requireRole(["developer"])
    //console.log("Session user:", session.user.email, "ID:", session.user.id)

    if (!sql) {
      console.error("SQL client not available")
      return NextResponse.json({ error: "Database connection error" }, { status: 500 })
    }

    //console.log("Executing assigned projects query...")

    // Fixed query - removed DISTINCT from JSON_AGG
    const projects = await sql`
      SELECT p.*, 
        JSON_AGG(
          JSON_BUILD_OBJECT(
            'id', d.id,
            'original_name', d.original_name,
            'file_path', d.file_path,
            'file_size', d.file_size,
            'mime_type', d.mime_type,
            'uploaded_at', d.uploaded_at,
            'uploaded_by_name', du.name
          )
        ) FILTER (WHERE d.id IS NOT NULL) as documents
      FROM projects p
      JOIN project_assignments pa ON p.id = pa.project_id
      LEFT JOIN documents d ON p.id = d.project_id
      LEFT JOIN users du ON d.uploaded_by = du.id
      WHERE pa.user_id = ${session.user.id}
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `

    console.log("Query result:", projects)
    console.log("Projects count:", projects.length)

    // Ensure we return an array
    const result = Array.isArray(projects) ? projects : []
    console.log("Returning projects:", result.length)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Assigned projects API error:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch assigned projects",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
