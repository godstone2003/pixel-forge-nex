"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Eye } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface Document {
  id: number
  original_name: string
  file_path: string
  file_size: number
  mime_type: string
  uploaded_at: string
  uploaded_by_name: string
}

interface Project {
  id: number
  name: string
  description: string
  deadline: string
  status: string
  documents?: Document[]
}

export function DeveloperDashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      setError("")
      console.log("Fetching assigned projects...")
      const response = await fetch("/api/projects/assigned")

      console.log("Response status:", response.status)

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      console.log("Projects data:", data)

      // Ensure we have an array
      setProjects(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Error fetching projects:", error)
      setError(error instanceof Error ? error.message : "Failed to load projects")
      setProjects([])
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

  if (loading) return <div className="p-8">Loading...</div>
  if (error)
    return (
      <div className="p-8">
        <Alert variant="destructive">
          <AlertDescription>
            {error}
            <Button
              variant="outline"
              size="sm"
              className="ml-2 bg-transparent"
              onClick={() => {
                setError("")
                setLoading(true)
                fetchProjects()
              }}
            >
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>My Assigned Projects</CardTitle>
        </CardHeader>
        <CardContent>
          {Array.isArray(projects) && projects.length === 0 ? (
            <p className="text-gray-500">No projects assigned yet.</p>
          ) : (
            <div className="space-y-6">
              {Array.isArray(projects) &&
                projects.map((project) => (
                  <div key={project.id} className="border rounded p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-lg">{project.name}</h3>
                      <Badge variant={project.status === "active" ? "default" : "secondary"}>{project.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                    <p className="text-xs text-gray-500 mb-3">Deadline: {project.deadline}</p>

                    {project.documents && project.documents.length > 0 ? (
                      <div>
                        <p className="text-sm font-medium mb-2">Project Documents:</p>
                        <div className="space-y-2">
                          {project.documents.map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div className="flex-1">
                                <p className="text-sm font-medium">{doc.original_name}</p>
                                <p className="text-xs text-gray-500">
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
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => downloadDocument(doc.file_path, doc.original_name)}
                                  title="Download document"
                                >
                                  <Download className="h-4 w-4 mr-1" />
                                  Download
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-gray-50 rounded">
                        <p className="text-sm text-gray-500">No documents uploaded yet.</p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
