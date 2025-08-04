"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Eye } from "lucide-react"

interface Document {
  id: number
  original_name: string
  file_path: string
  file_size: number
  mime_type: string
  uploaded_at: string
  uploaded_by_name: string
}

interface ProjectDetails {
  id: number
  name: string
  description: string
  deadline: string
  status: string
  project_lead_name: string
  assigned_developers: Array<{ name: string; email: string }>
  documents: Document[]
}

interface ProjectDetailsProps {
  projectId: string
}

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const [project, setProject] = useState<ProjectDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchProject()
  }, [projectId])

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${projectId}`)
      if (response.ok) {
        const data = await response.json()
        setProject(data)
      } else {
        setError("Project not found or access denied")
      }
    } catch (error) {
      setError("Error loading project")
    } finally {
      setLoading(false)
    }
  }

  const viewDocument = (filePath: string) => {
    window.open(filePath, "_blank")
  }

  const downloadDocument = (filePath: string, fileName: string) => {
    const link = document.createElement("a")
    link.href = filePath
    link.download = fileName
    link.target = "_blank"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  if (loading) return <div className="p-8">Loading project details...</div>
  if (error) return <div className="p-8 text-red-600">{error}</div>
  if (!project) return <div className="p-8">Project not found</div>

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{project.name}</CardTitle>
            <Badge variant={project.status === "active" ? "default" : "secondary"}>{project.status}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Description</h3>
              <p className="text-gray-600">{project.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium">Project Lead</h3>
                <p className="text-gray-600">{project.project_lead_name}</p>
              </div>
              <div>
                <h3 className="font-medium">Deadline</h3>
                <p className="text-gray-600">{new Date(project.deadline).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            {project.assigned_developers.length === 0 ? (
              <p className="text-gray-500">No team members assigned yet.</p>
            ) : (
              <div className="space-y-2">
                {project.assigned_developers.map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 border rounded">
                    <span className="font-medium">{member.name}</span>
                    <span className="text-sm text-gray-600">{member.email}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Project Documents</CardTitle>
          </CardHeader>
          <CardContent>
            {project.documents.length === 0 ? (
              <p className="text-gray-500">No documents uploaded yet.</p>
            ) : (
              <div className="space-y-2">
                {project.documents.map((doc) => (
                  <div key={doc.id} className="p-3 border rounded">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{doc.original_name}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {(doc.file_size / 1024).toFixed(1)} KB • Uploaded by {doc.uploaded_by_name}
                          <br />
                          {formatTimestamp(doc.uploaded_at)}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => viewDocument(doc.file_path)}
                          title="View document"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadDocument(doc.file_path, doc.original_name)}
                          title="Download document"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
