"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Download, Eye, Trash2, Upload } from "lucide-react"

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
  project_lead_name?: string
  documents?: Document[]
}

interface User {
  id: number
  name: string
  email: string
  role: string
}

export function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [showAddProject, setShowAddProject] = useState(false)
  const [showAddUser, setShowAddUser] = useState(false)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")
  const [selectedProjectLead, setSelectedProjectLead] = useState("")
  const [selectedUploadProject, setSelectedUploadProject] = useState<number | null>(null)

  // Create refs for the forms
  const projectFormRef = useRef<HTMLFormElement>(null)
  const userFormRef = useRef<HTMLFormElement>(null)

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
      const [projectsRes, usersRes] = await Promise.all([fetch("/api/projects"), fetch("/api/users")])

      const projectsData = await projectsRes.json()
      const usersData = await usersRes.json()

      // Fetch documents for each project
      const projectsWithDocuments = await Promise.all(
        projectsData.map(async (project: Project) => {
          try {
            const docRes = await fetch(`/api/projects/${project.id}`)
            if (docRes.ok) {
              const projectDetails = await docRes.json()
              return { ...project, documents: projectDetails.documents || [] }
            }
            return { ...project, documents: [] }
          } catch (error) {
            console.error(`Error fetching documents for project ${project.id}:`, error)
            return { ...project, documents: [] }
          }
        }),
      )

      setProjects(projectsWithDocuments)
      setUsers(usersData)
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const projectData = {
      name: formData.get("name"),
      description: formData.get("description"),
      deadline: formData.get("deadline"),
      project_lead_id: selectedProjectLead,
    }

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectData),
      })

      const result = await response.json()

      if (response.ok) {
        setMessage("Project added successfully")
        setShowAddProject(false)
        setSelectedProjectLead("")
        fetchData()

        if (projectFormRef.current) {
          projectFormRef.current.reset()
        }
      } else {
        setMessage(result.error || "Error adding project")
      }
    } catch (error) {
      setMessage("Error adding project")
    }
  }

  const handleAddUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
          role: formData.get("role"),
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setMessage("User added successfully")
        setShowAddUser(false)
        fetchData()

        if (userFormRef.current) {
          userFormRef.current.reset()
        }
      } else {
        setMessage(result.error || "Error adding user")
      }
    } catch (error) {
      setMessage("Error adding user")
    }
  }

  const markProjectComplete = async (projectId: number) => {
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "completed" }),
      })

      if (response.ok) {
        setMessage("Project marked as completed")
        fetchData()
      } else {
        setMessage("Error updating project")
      }
    } catch (error) {
      setMessage("Error updating project")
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
        form.reset()
        setSelectedUploadProject(null)
        fetchData()
      } else {
        setMessage(result.error || "Error uploading document")
      }
    } catch (error) {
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

  if (loading) return <div>Loading...</div>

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Projects</CardTitle>
            <Button onClick={() => setShowAddProject(!showAddProject)}>Add Project</Button>
          </CardHeader>
          <CardContent>
            {showAddProject && (
              <form ref={projectFormRef} onSubmit={handleAddProject} className="space-y-4 mb-4 p-4 border rounded">
                <div>
                  <Label htmlFor="name">Project Name</Label>
                  <Input id="name" name="name" required />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" />
                </div>
                <div>
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input id="deadline" name="deadline" type="date" />
                </div>
                <div>
                  <Label htmlFor="project_lead_id">Project Lead</Label>
                  <Select value={selectedProjectLead} onValueChange={setSelectedProjectLead}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project lead" />
                    </SelectTrigger>
                    <SelectContent>
                      {users
                        .filter((u) => u.role === "project_lead")
                        .map((user) => (
                          <SelectItem key={user.id} value={user.id.toString()}>
                            {user.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button type="submit">Add Project</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddProject(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="border rounded p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-medium">
                        <a href={`/projects/${project.id}`} className="text-blue-600 hover:underline">
                          {project.name}
                        </a>
                      </h3>
                      <p className="text-sm text-gray-600">{project.description}</p>
                      <p className="text-xs text-gray-500">
                        Lead: {project.project_lead_name} | Deadline: {project.deadline}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={project.status === "active" ? "default" : "secondary"}>{project.status}</Badge>
                      {project.status === "active" && (
                        <Button size="sm" variant="outline" onClick={() => markProjectComplete(project.id)}>
                          Complete
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-800"
                        title="Delete project"
                        onClick={async () => {
                          if (window.confirm(`Are you sure you want to delete project '${project.name}'? This will also delete all assignments and documents for this project.`)) {
                            try {
                              const res = await fetch(`/api/projects/${project.id}`, { method: "DELETE" })
                              const result = await res.json()
                              if (res.ok) {
                                setMessage("Project deleted successfully")
                                fetchData()
                              } else {
                                setMessage(result.error || "Failed to delete project")
                              }
                            } catch (err) {
                              setMessage("Failed to delete project")
                            }
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Documents Section */}
                  {project.documents && project.documents.length > 0 && (
                    <div className="mt-3 mb-3">
                      <p className="text-sm font-medium mb-2">Documents:</p>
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

                  {/* Upload Section */}
                  <div className="flex items-center space-x-2 mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedUploadProject(selectedUploadProject === project.id ? null : project.id)}
                    >
                      <Upload className="h-4 w-4 mr-1" />
                      Upload Document
                    </Button>
                  </div>

                  {selectedUploadProject === project.id && (
                    <form onSubmit={handleFileUpload} className="mt-3 p-3 border rounded bg-gray-50">
                      <input type="hidden" name="projectId" value={project.id} />
                      <div className="space-y-2">
                        <Label htmlFor={`document-${project.id}`}>Select Document</Label>
                        <Input id={`document-${project.id}`} name="document" type="file" required />
                      </div>
                      <div className="flex space-x-2 mt-3">
                        <Button type="submit" size="sm">
                          Upload
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedUploadProject(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Users</CardTitle>
            <Button onClick={() => setShowAddUser(!showAddUser)}>Add User</Button>
          </CardHeader>
          <CardContent>
            {showAddUser && (
              <form ref={userFormRef} onSubmit={handleAddUser} className="space-y-4 mb-4 p-4 border rounded">
                <div>
                  <Label htmlFor="user-name">Name</Label>
                  <Input id="user-name" name="name" required />
                </div>
                <div>
                  <Label htmlFor="user-email">Email</Label>
                  <Input id="user-email" name="email" type="email" required />
                </div>
                <div>
                  <Label htmlFor="user-password">Password</Label>
                  <Input id="user-password" name="password" type="password" required />
                </div>
                <div>
                  <Label htmlFor="user-role">Role</Label>
                  <Select name="role">
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="project_lead">Project Lead</SelectItem>
                      <SelectItem value="developer">Developer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button type="submit">Add User</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddUser(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            <div className="space-y-2">
              {users.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <h3 className="font-medium">{user.name}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge>{user.role}</Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:text-red-800"
                      title="Delete user"
                      onClick={async () => {
                        if (window.confirm(`Are you sure you want to delete user '${user.name}'?`)) {
                          try {
                            const res = await fetch(`/api/users/${user.id}`, { method: "DELETE" })
                            const result = await res.json()
                            if (res.ok) {
                              setMessage("User deleted successfully")
                              fetchData()
                            } else {
                              setMessage(result.error || "Failed to delete user")
                            }
                          } catch (err) {
                            setMessage("Failed to delete user")
                          }
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
