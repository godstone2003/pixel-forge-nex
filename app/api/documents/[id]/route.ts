import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { requireRole } from "@/lib/server-auth"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await requireRole(["admin", "project_lead"])
    const documentId = Number.parseInt(params.id)

    if (!documentId || isNaN(documentId)) {
      return NextResponse.json({ error: "Invalid document ID" }, { status: 400 })
    }

    // Get document details first
    const documents = await sql`
      SELECT d.*, p.project_lead_id 
      FROM documents d
      JOIN projects p ON d.project_id = p.id
      WHERE d.id = ${documentId}
    `

    if (documents.length === 0) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 })
    }

    const document = documents[0]

    // Check permissions - admin can delete any document, project lead can only delete from their projects
    if (session.user.role === "project_lead" && document.project_lead_id !== session.user.id) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Delete from database
    await sql`DELETE FROM documents WHERE id = ${documentId}`

    return NextResponse.json({
      success: true,
      message: "Document deleted successfully",
    })
  } catch (error) {
    console.error("Delete document error:", error)
    return NextResponse.json(
      {
        error: "Failed to delete document",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
