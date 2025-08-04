"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download, Eye, Trash2 } from "lucide-react"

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
  assigned_developers?: string[]
  documents?: Document[]
}

interface User {
  id: number
  name: string
  role: string
}

export function ProjectLeadDashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [developers, setDevelopers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  // Auto-dismiss messages after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("")
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [message])

  const fetchData = async () => {
    try {
      setError("")
      const [projectsRes, usersRes] = await Promise.all([
        fetch("/api/projects/my-projects"),
        fetch("/api/users?role=developer"),
      ])

      console.log("Projects response status:", projectsRes.status)
      console.log("Users response status:", usersRes.status)

      if (!projectsRes.ok) {
        throw new Error(`Projects API error: ${projectsRes.status}`)
      }
      if (!usersRes.ok) {
        throw new Error(`Users API error: ${usersRes.status}`)
      }

      const projectsData = await projectsRes.json()
      const usersData = await usersRes.json()

      console.log("Projects data:", projectsData)
      console.log("Users data:", usersData)

      // Ensure we have arrays
      setProjects(Array.isArray(projectsData) ? projectsData : [])
      setDevelopers(Array.isArray(usersData) ? usersData : [])
    } catch (error) {
      console.error("Error fetching data:", error)
      setError(error instanceof Error ? error.message : "Failed to load data")
      setProjects([])
      setDevelopers([])
    } finally {
      setLoading(false)
    }
  }

  const assignDeveloper = async (projectId: number, developerId: number) => {
    try {
      const response = await fetch("/api/projects/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, developerId }),
      })

      if (response.ok) {
        setMessage("Developer assigned successfully")
        fetchData()
      } else {
        setMessage("Error assigning developer")
      }
    } catch (error) {
      setMessage("Error assigning developer")
    }
  }

  const handleFileUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)
    const file = formData.get("document") as File
    const projectId = formData.get("projectId")

    if (!file) {
      setMessage("Please select a file to upload")
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("File size must be less than 10MB")
      return
    }

    try {
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (response.ok) {
        setMessage("Document uploaded successfully")

        try {
          form.reset()
        } catch (resetError) {
          console.log("Form reset not needed or failed:", resetError)
        }

        setSelectedProject(null)
        fetchData()
      } else {
        console.error("Upload failed:", result)
        setMessage(result.error || "Error uploading document")
      }
    } catch (error) {
      console.error("Frontend upload error:", error)
      setMessage("Network error - please try again")
    }
  }

  const deleteDocument = async (documentId: number) => {
    if (!confirm("Are you sure you want to delete this document?")) {
      return
    }

    try {
      const response = await fetch(`/api/documents/${documentId}`, {
        method: "DELETE",
      })

      const result = await response.json()

      if (response.ok) {
        setMessage("Document deleted successfully")
        fetchData()
      } else {
        setMessage(result.error || "Error deleting document")
      }
    } catch (error) {
      setMessage("Error deleting document")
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
                fetchData()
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
      {message && (
        <Alert className="relative">
          <AlertDescription className="pr-8">
            {message}
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
              onClick={() => setMessage("")}
            >
              ×
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>My Projects</CardTitle>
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

                    {project.assigned_developers && project.assigned_developers.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-medium">Assigned Developers:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.assigned_developers.map((dev, idx) => (
                            <Badge key={idx} variant="outline">
                              {dev}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Documents Section */}
                    {project.documents && project.documents.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium mb-2">Project Documents:</p>
                        <div className="space-y-2">
                          {project.documents.map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <div className="flex-1">
                                <p className="text-sm font-medium">{doc.original_name}</p>
                                <p className="text-xs text-gray-500">
                                  {(doc.file_size / 1024).toFixed(1)} KB • Uploaded by {doc.uploaded_by_name}
                                  <br />
                                  {formatTimestamp(doc.uploaded_at)}
                                </p>
                              </div>
                              <div className="flex space-x-1">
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
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => deleteDocument(doc.id)}
                                  title="Delete document"
                                  className="text-red-600 hover:text-red-800"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <Select onValueChange={(value) => assignDeveloper(project.id, Number.parseInt(value))}>
                        <SelectTrigger className="w-48">
                          <SelectValue placeholder="Assign developer" />
                        </SelectTrigger>
                        <SelectContent>
                          {developers.map((dev) => (
                            <SelectItem key={dev.id} value={dev.id.toString()}>
                              {dev.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Button
                        variant="outline"
                        onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                      >
                        Upload Document
                      </Button>
                    </div>

                    {selectedProject === project.id && (
                      <form onSubmit={handleFileUpload} className="mt-4 p-3 border rounded bg-gray-50">
                        <input type="hidden" name="projectId" value={project.id} />
                        <div className="space-y-2">
                          <Label htmlFor={`document-${project.id}`}>Select Document</Label>
                          <Input id={`document-${project.id}`} name="document" type="file" required />
                        </div>
                        <div className="flex space-x-2 mt-3">
                          <Button type="submit" size="sm">
                            Upload
                          </Button>
                          <Button type="button" variant="outline" size="sm" onClick={() => setSelectedProject(null)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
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
