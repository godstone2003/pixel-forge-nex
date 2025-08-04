import { neon } from "@neondatabase/serverless"

//console.log("DATABASE_URL available:", !!process.env.DATABASE_URL)
//console.log("Environment:", process.env.NODE_ENV)
//console.log("Window check:", typeof window)

// Check if we have DATABASE_URL
if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL environment variable is missing!")
  console.error(
    "Available env vars:",
    Object.keys(process.env).filter((key) => key.includes("DATABASE")),
  )
  throw new Error("DATABASE_URL environment variable is required. Please add the Neon integration.")
}

// Initialize the SQL client
const sql = neon(process.env.DATABASE_URL)

//console.log("SQL client initialized:", !!sql)

// Export the sql client
export { sql }

export interface User {
  id: number
  email: string
  password_hash: string
  name: string
  role: "admin" | "project_lead" | "developer"
  created_at: string
  updated_at: string
}

export interface Project {
  id: number
  name: string
  description: string
  deadline: string
  status: "active" | "completed"
  created_by: number
  project_lead_id: number
  created_at: string
  updated_at: string
}

export interface ProjectAssignment {
  id: number
  project_id: number
  user_id: number
  assigned_by: number
  assigned_at: string
}

export interface Document {
  id: number
  project_id: number
  filename: string
  original_name: string
  file_path: string
  file_size: number
  mime_type: string
  uploaded_by: number
  uploaded_at: string
}

export interface Session {
  id: string
  user_id: number
  expires_at: string
  created_at: string
}
