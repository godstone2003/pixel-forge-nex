import { redirect } from "next/navigation"
import { getSession } from "@/lib/server-auth"
import { AdminDashboard } from "@/components/admin-dashboard"
import { ProjectLeadDashboard } from "@/components/project-lead-dashboard"
import { DeveloperDashboard } from "@/components/developer-dashboard"
import { DatabaseError } from "@/components/database-error"
import { SignoutButton } from "@/components/signout-button"

export default async function DashboardPage() {
  //console.log("=== DASHBOARD PAGE DEBUG ===")
  //console.log("DATABASE_URL available:", !!process.env.DATABASE_URL)

  // Check if database is available (server-side only)
  if (!process.env.DATABASE_URL) {
    return <DatabaseError />
  }

  let session
  try {
    //console.log("Attempting to get session...")
    session = await getSession()
    //console.log("Session result:", session ? `User: ${session.user.email}` : "No session")
  } catch (error) {
    //console.error("Dashboard session error:", error)
    return <DatabaseError />
  }

  if (!session) {
    //console.log("No session found, redirecting to signin")
    redirect("/auth/signin")
  }

  const { user } = session
  //console.log("Dashboard loaded for user:", user.email, "role:", user.role)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">PixelForge Nexus</h1>
              <p className="text-sm text-gray-600">
                Welcome, {user.name} ({user.role})
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/account" className="text-blue-600 hover:text-blue-800">
                Account Settings
              </a>
              <SignoutButton className="text-red-600 hover:text-red-800" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {user.role === "admin" && <AdminDashboard />}
        {user.role === "project_lead" && <ProjectLeadDashboard />}
        {user.role === "developer" && <DeveloperDashboard />}
      </main>
    </div>
  )
}
