import { redirect } from "next/navigation"
import { getSession } from "@/lib/server-auth"
import { SignInForm } from "@/components/signin-form"
import { DatabaseError } from "@/components/database-error"

export default async function SignInPage() {
  // Check if database is available (server-side only)
  if (!process.env.DATABASE_URL) {
    return <DatabaseError />
  }

  // Try to get session, but handle errors gracefully
  let session = null
  try {
    session = await getSession()
  } catch (error) {
    console.error("Session check error:", error)
    // Continue to show signin form if session check fails
  }

  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">PixelForge Nexus</h2>
          <p className="mt-2 text-center text-sm text-gray-600">Sign in to your account</p>
        </div>
        <SignInForm />
      </div>
    </div>
  )
}
