import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"
import { put } from "@vercel/blob"

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await requireRole(["admin", "project_lead"])

    // Parse form data
    const formData = await request.formData()
    const file = formData.get("document") as File
    const projectId = Number.parseInt(formData.get("projectId") as string)

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (!projectId || isNaN(projectId)) {
      return NextResponse.json({ error: "Invalid project ID" }, { status: 400 })
    }

    // Verify project access for project leads
    if (session.user.role === "project_lead") {
      const projects = await sql`
        SELECT id FROM projects 
        WHERE id = ${projectId} AND project_lead_id = ${session.user.id}
      `

      if (projects.length === 0) {
        return NextResponse.json({ error: "Project not found or access denied" }, { status: 404 })
      }
    }

    // File type and size validation
    const allowedTypes = [
      "image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml",
      "application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/plain"
    ];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Only images and common document types are allowed." }, { status: 400 })
    }
    if (file.size > maxSize) {
      return NextResponse.json({ error: "File size exceeds 10MB limit." }, { status: 400 })
    }

    // Check Vercel Blob environment
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json({ error: "File storage not configured" }, { status: 500 })
    }

    // Upload to Vercel Blob
    const blob = await put(file.name, file, {
      access: "public",
      addRandomSuffix: true,
    })

    // Save to database
    const result = await sql`
      INSERT INTO documents (project_id, filename, original_name, file_path, file_size, mime_type, uploaded_by)
      VALUES (${projectId}, ${blob.pathname}, ${file.name}, ${blob.url}, ${file.size}, ${file.type}, ${session.user.id})
      RETURNING *
    `

    return NextResponse.json({
      ...result[0],
      download_url: blob.url,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json(
      {
        error: "Upload failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
